// Orthographic projection of the two skin layers. Each texture face is a
// parallelogram. Sample the original texel nearest each visible fragment.
export function model(canvas,tex,yaw=.43,pitch=.17,pose=.085,headTurn=0,frame=36){
 const W=canvas.width,H=canvas.height,V=H/frame,ctx=canvas.getContext('2d');
 const im=ctx.createImageData(W,H),out=im.data;
 const textureWidth=Math.sqrt(tex.length/4);
 const scale=textureWidth/64;
 const depth=new Float32Array(W*H).fill(-1000);
 const sa=Math.sin(yaw),ca=Math.cos(yaw),sb=Math.sin(pitch),cb=Math.cos(pitch);
 const sub=(a,b)=>a.map((v,i)=>v-b[i]);
 function face(a,b,c,u,v,w,h,shade,flipV=false){
   const A=sub(b,a),B=sub(c,a),det=A[0]*B[1]-A[1]*B[0];
   if(det<.0001) return;
   const x0=Math.max(0,Math.floor(a[0]+Math.min(0,A[0])+Math.min(0,B[0]))),
         y0=Math.max(0,Math.floor(a[1]+Math.min(0,A[1])+Math.min(0,B[1]))),
         x1=Math.min(W,Math.ceil(a[0]+Math.max(0,A[0])+Math.max(0,B[0]))),
         y1=Math.min(H,Math.ceil(a[1]+Math.max(0,A[1])+Math.max(0,B[1])));
   const a1=B[1]/det,a2=-B[0]/det,b1=-A[1]/det,b2=A[0]/det;
   for(let y=y0;y<y1;y++){
     const dy=y+.5-a[1];
     let i=(x0+.5-a[0])*a1+dy*a2, j=(x0+.5-a[0])*b1+dy*b2;
     for(let x=x0;x<x1;x++,i+=a1,j+=b1){
       if(i<0||i>=1||j<0||j>=1) continue;
       const p=y*W+x,z=a[2]+i*A[2]+j*B[2];
       if(depth[p]>=z) continue;
       const row=Math.floor(h*scale*j);
       const yTex=v*scale+(flipV?h*scale-1-row:row);
       const xTex=u*scale+Math.floor(w*scale*i);
       const q=(yTex*textureWidth+xTex)*4,opacity=tex[q+3];
       if(!opacity) continue;
       depth[p]=z;
       const t=p*4,alpha=opacity/255,rem=1-alpha;
       for(let k=0;k<3;k++)out[t+k]=tex[q+k]*shade*alpha+rem*out[t+k];
       out[t+3]=opacity+rem*out[t+3];
     }
   }
 }
 function box(x,y,w,h,d,u,v,grow,lean=0,twist=0,spread=0,flipBottomV=false){
   const ct=Math.cos(twist),st=Math.sin(twist),cl=Math.cos(lean),sl=Math.sin(lean),
         cs=Math.cos(spread),ss=Math.sin(spread);
   function at(l,r,f){
     const dx=l*(w/2+grow),dy=r*(h/2+grow)+h/2,dz=f*(d/2+grow);
     const xx=dx*ct+dz*st,zz=dz*ct-dx*st;
     const X=x+xx*cs+dy*ss,Y=y+(dy*cs-xx*ss)*cl-zz*sl,Z=zz*cl+(dy*cs-xx*ss)*sl;
     const t=Z*ca-X*sa;
     return [(X*ca+Z*sa)*V+W/2,(Y*cb+t*sb+.18)*V+H/2,t*cb-Y*sb];
   }
   const ltf=at(-1,-1,1),rtf=at(1,-1,1),lbf=at(-1,1,1),rbf=at(1,1,1),
         ltb=at(-1,-1,-1),rtb=at(1,-1,-1),lbb=at(-1,1,-1),rbb=at(1,1,-1);
   const angle=yaw+twist,bright=(t)=>.78+.22*Math.max(0,Math.cos(t-.18));
   face(ltf,rtf,lbf,u+d,v+d,w,h,bright(angle));
   face(rtb,ltb,rbb,u+2*d+w,v+d,w,h,bright(angle+Math.PI));
   face(ltb,ltf,lbb,u,v+d,d,h,bright(angle-Math.PI/2)*.93);
   face(rtf,rtb,rbf,u+d+w,v+d,d,h,bright(angle+Math.PI/2)*.93);
   face(ltb,rtb,ltf,u+d,v,w,d,1.08);
   face(lbf,rbf,lbb,u+d+w,v,w,d,.68,flipBottomV);
 }
 for(let layer=0;layer<2;layer++){
   const grow=layer*.25;
   box(0,-8,8,12,4,16,16+layer*16,grow);
   box(-2,4,4,12,4,0,16+layer*16,grow,pose);
   box(2,4,4,12,4,16-layer*16,48,grow,-pose);
   box(-5.5,-8,3,12,4,40,16+layer*16,grow,-pose,0,-Math.abs(pose)*.55);
   box(5.5,-8,3,12,4,32+layer*16,48,grow,pose,0,Math.abs(pose)*.55);
   // Both head layers use the same bottom UV orientation.
   box(0,-16,8,8,8,layer*32,0,grow*2,0,headTurn,0,true);
 }
 ctx.putImageData(im,0,0);
 return canvas;
}
