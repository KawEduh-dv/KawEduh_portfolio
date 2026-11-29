"""Offline rasterizer for PokéVox documentation. Exports only rendered WebP media."""
import json
import math
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image

ANGLES = {'front': (0, 0), 'right': (90, 0), 'back': (180, 0), 'left': (-90, 0),
          'three-quarter': (-36, 22), 'top': (0, 90), 'bottom': (0, -90)}

def read(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))

def rotation(angles):
    x, y, z = np.radians(angles)
    cx,cy,cz = np.cos((x,y,z))
    sx,sy,sz = np.sin((x,y,z))
    return np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]]) @ np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]]) @ np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])

def vector(value, fallback):
    if isinstance(value, (float,int)): return np.full(3,value,dtype=float)
    if isinstance(value,list) and len(value)==3 and all(isinstance(v,(float,int)) for v in value):
        return np.array(value,dtype=float)
    return np.array(fallback,dtype=float)

def channel(data, time, fallback):
    if not isinstance(data, dict): return vector(data, fallback)
    frames = sorted((float(key),value) for key,value in data.items() if key.replace('.','',1).isdigit())
    if not frames: return vector(data.get('post',data.get('pre')),fallback)
    def side(value,key):
        return vector(value.get(key,value.get('post',value.get('pre'))) if isinstance(value,dict) else value,fallback)
    if time<=frames[0][0]: return side(frames[0][1],'pre')
    for idx in range(1,len(frames)):
        right,b = frames[idx]
        left,a = frames[idx-1]
        if time<=right:
            step = (time-left)/(right-left)
            return side(a,'post')*(1-step)+side(b,'pre')*step
    return side(frames[-1][1],'post')

def surfaces(cube):
    x,y,z = cube['origin']
    w,h,d = cube['size']
    inflate = cube.get('inflate',0)
    l,b,n = x-inflate,y-inflate,z-inflate
    r,t,f = x+w+inflate,y+h+inflate,z+d+inflate
    quads = {
      'north':((r,t,n),(l,t,n),(r,b,n)), 'south':((l,t,f),(r,t,f),(l,b,f)),
      'west':((l,t,n),(l,t,f),(l,b,n)), 'east':((r,t,f),(r,t,n),(r,b,f)),
      'up':((r,t,f),(l,t,f),(r,t,n)), 'down':((r,b,n),(l,b,n),(r,b,f)),
    }
    uv = cube.get('uv',[0,0])
    if not isinstance(uv,dict):
        u,v = uv
        rects={'north':(u+d,v+d,w,h),'south':(u+d+w+d,v+d,w,h),
               'west':(u+d+w,v+d,d,h),'east':(u,v+d,d,h),
               'up':(u+d,v,w,d),'down':(u+d+w,v,w,d)}
    else:
        rects={key:(*face['uv'],*face.get('uv_size',{'north':(w,h),'south':(w,h),'east':(d,h),'west':(d,h),'up':(w,d),'down':(w,d)}[key])) for key,face in uv.items() if key in quads}
    for key,rect in rects.items():
        u,v,uw,vh=rect
        if not uw or not vh: continue
        if cube.get('mirror'): u,uw=u+uw,-uw
        yield np.array(quads[key]), (u,v,uw,vh)

def prepare(geometry):
    result=[]
    for bone in geometry['bones']:
        faces=[]
        for cube in bone.get('cubes',[]):
            pivot=np.array(cube.get('pivot',[0,0,0]))
            rot=rotation(cube.get('rotation',[0,0,0]))
            faces.extend(((p-pivot)@rot.T+pivot,rect) for p,rect in surfaces(cube))
        result.append((bone,faces))
    return result

def pose(model, clip, time):
    transforms={}
    def transform(bone):
        name=bone['name']
        if name in transforms: return transforms[name]
        piv=np.array(bone.get('pivot',[0,0,0]))
        anim=clip.get('bones',{}).get(name,{})
        rot=rotation(vector(bone.get('rotation'),[0,0,0])+channel(anim.get('rotation'),time,[0,0,0]))
        mat=rot @ np.diag(channel(anim.get('scale'),time,[1,1,1]))
        offset=piv-mat@piv+channel(anim.get('position'),time,[0,0,0])
        if bone.get('parent') in bones:
            parent,base=transform(bones[bone['parent']])
            mat,offset=parent@mat,parent@offset+base
        transforms[name]=(mat,offset)
        return mat,offset
    bones={bone['name']:bone for bone,_ in model}
    result=[]
    for bone,faces in model:
        mat,off=transform(bone)
        result.extend((p@mat.T+off,rect) for p,rect in faces)
    return result

def project(faces, angle):
    yaw,pitch=np.radians(angle)
    right=np.array([-np.cos(yaw),0,-np.sin(yaw)])
    toward=np.array([np.sin(yaw),0,-np.cos(yaw)])
    up=np.array([0,np.cos(pitch),0])-toward*np.sin(pitch)
    view=toward*np.cos(pitch)+np.array([0,np.sin(pitch),0])
    mat=np.array([right,-up,view])
    return [(face@mat.T,rect) for face,rect in faces]

def frame_box(faces):
    points=np.concatenate([np.vstack([p,p[1]+p[2]-p[0]]) for p,_ in faces])
    lo,hi=points.min(axis=0),points.max(axis=0)
    return (lo+hi)/2,max(float((hi-lo)[:2].max()),1)

def raster(faces, texture, size, framing, uv_scale):
    center,extent=framing
    scale=size*.82/extent
    depth=np.full((size,size),-np.inf)
    rgba=np.zeros((size,size,4),dtype=np.uint8)
    for coords,(u,v,uw,vh) in faces:
        a,b,c=coords.copy()
        p=(np.vstack([a,b,c,b+c-a])[:,:2]-center[:2])*scale+size/2
        lo=np.maximum(np.floor(p.min(axis=0)).astype(int),0)
        hi=np.minimum(np.ceil(p.max(axis=0)).astype(int),size)
        if np.any(hi<=lo):continue
        basis=(p[1:3]-p[0]).T
        determinant=np.linalg.det(basis)
        if abs(determinant)<1e-5:continue
        yy,xx=np.mgrid[lo[1]:hi[1],lo[0]:hi[0]]
        inv=np.linalg.inv(basis)
        s=inv[0,0]*(xx+.5-p[0,0])+inv[0,1]*(yy+.5-p[0,1])
        t=inv[1,0]*(xx+.5-p[0,0])+inv[1,1]*(yy+.5-p[0,1])
        z=a[2]+(b[2]-a[2])*s+(c[2]-a[2])*t
        grid=depth[yy,xx]
        mask=(s>=0)&(s<1)&(t>=0)&(t<1)&(z>=grid-1e-7)
        if not mask.any():continue
        tx=np.clip(np.floor((u+s[mask]*uw)*uv_scale[0]).astype(int),0,texture.shape[1]-1)
        ty=np.clip(np.floor((v+t[mask]*vh)*uv_scale[1]).astype(int),0,texture.shape[0]-1)
        pixels=texture[ty,tx].copy()
        solid=pixels[:,3]>100
        y,x=yy[mask][solid],xx[mask][solid]
        normal=np.cross(b-a,c-a)
        length=np.linalg.norm(normal)
        if length>0:
            normal=normal/length
            if normal[2]<0:normal=-normal
            light=.82+.16*max(0,float(normal@np.array([-.26,-.87,.42])))
            pixels[:,:3]=(pixels[:,:3]*light).astype(np.uint8)
        rgba[y,x]=pixels[solid]
        depth[y,x]=z[mask][solid]
    return Image.fromarray(rgba)

def render(job):
    rp,out,spec,geo_index,anim_index=job
    folder=out/spec['slug']
    folder.mkdir(parents=True,exist_ok=True)
    models={}
    for variant in spec['variants']:
        gid=variant['geometry']
        if gid not in models:
            model=next(v for v in read(rp/geo_index[gid])['minecraft:geometry'] if v['description']['identifier']==gid)
            models[gid]=(prepare(model),model['description'])
        bones,desc=models[gid]
        texture=np.asarray(Image.open(rp/(variant['texture']+'.png')).convert('RGBA'))
        uv_scale=(texture.shape[1]/desc['texture_width'],texture.shape[0]/desc['texture_height'])
        neutral=pose(bones,{},0)
        for key,angle in ANGLES.items():
            faces=project(neutral,angle)
            raster(faces,texture,272,frame_box(faces),uv_scale).save(folder/f"{variant['key']}-{key}.webp",quality=88,method=3)
    base=spec['variants'][0]
    icon=next((rp/v for v in spec['icons'] if (rp/v).is_file()),None)
    if icon:
        im=Image.open(icon).convert('RGBA')
        im.thumbnail((80,80),Image.Resampling.NEAREST)
    else:
        im=Image.open(folder/f"{base['key']}-three-quarter.webp")
        im.thumbnail((80,80),Image.Resampling.LANCZOS)
    im.save(folder/'icon.webp',lossless=True)
    for anim in spec['animations']:
        asset=anim.get('media',spec['slug']+'/'+anim['key'])
        if asset.split('/')[0]!=spec['slug']:continue
        target=out/(asset+'.webp')
        if target.exists():continue
        variant=next((v for v in spec['variants'] if v['key']=='female' and anim['key'].endswith('_female')),base)
        bones,desc=models[variant['geometry']]
        texture=np.asarray(Image.open(rp/(variant['texture']+'.png')).convert('RGBA'))
        uv_scale=(texture.shape[1]/desc['texture_width'],texture.shape[0]/desc['texture_height'])
        clip=read(rp/anim_index[anim['id']])['animations'][anim['id']]
        duration=max(.45,min(float(clip.get('animation_length') or .9),12))
        count=max(5,min(44,math.ceil(duration*9)))
        angle=ANGLES['three-quarter']
        poses=[project(pose(bones,clip,duration*i/(count-1)),angle) for i in range(count)]
        framing=frame_box(poses[0]+poses[count//2]+poses[-1]+project(pose(bones,{},0),angle))
        frames=[raster(p,texture,176,framing,uv_scale) for p in poses]
        frames[0].save(target,save_all=True,append_images=frames[1:],duration=round(1000*duration/count),loop=0,quality=78,method=0)
    return spec['slug'],len(spec['variants']),len(spec['animations'])

def main():
    rp,out,index=map(Path,sys.argv[1:4])
    specs=read(index)
    geo_index={}
    anim_index={}
    for p in sorted((rp/'models/entity').rglob('*.json')):
        try:
            for geo in read(p).get('minecraft:geometry',[]):
                geo_index.setdefault(geo['description']['identifier'],p.relative_to(rp))
        except (ValueError,KeyError):continue
    for p in sorted((rp/'animations').rglob('*.json')):
        try:
            for key in read(p).get('animations',{}):
                anim_index.setdefault(key,p.relative_to(rp))
        except ValueError:continue
    for spec in specs:
        spec['variants']=[x for x in spec['variants'] if x['geometry'] in geo_index and (rp/(x['texture']+'.png')).is_file()]
        spec['animations']=[a for a in spec['animations'] if a['id'] in anim_index]
        if not spec['variants']:raise ValueError('Missing model or texture: '+spec['slug'])
    index.write_text(json.dumps(specs,ensure_ascii=False,indent=2),encoding='utf-8')
    with ProcessPoolExecutor(max_workers=5) as pool:
        for result in pool.map(render,((rp,out,s,geo_index,anim_index) for s in specs if len(sys.argv)==4 or s['slug'] in sys.argv[4:])):
            print(*result,flush=True)

if __name__=='__main__':
    main()
