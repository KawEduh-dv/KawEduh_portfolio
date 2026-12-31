import packs from '../../src/data/skin-packs.json' with {type:'json'};
import models from '../../src/data/model-packs.json' with {type:'json'};

const assets=new Map();
for(const pack of packs){
 const base='/media/skins/'+pack.slug+'/';
 assets.set(pack.slug,base+pack.file);
 for(const s of pack.skins)assets.set(pack.slug+'/'+s.id,base+s.file);
}
const base='/media/models/pokevox/downloads/';
assets.set('pokevox',base+'PokeVox.zip');
for(const id of models.find(p=>p.slug==='pokevox').models)assets.set('pokevox/'+id,base+id+'.zip');

export async function onRequest({request,env,waitUntil}){
 const url=new URL(request.url);
 const id=url.searchParams.get('file');
 if(!['HEAD','GET'].includes(request.method))return new Response(null,{status:405});
 if(id===null){
  try{
   const {results}=await env.METRICS.prepare('SELECT item,total FROM download_counts').all();
   const counts=Object.fromEntries([...assets.keys()].map(k=>[k,0]));
   for(const {item,total} of results)if(assets.has(item))counts[item]=total;
   return Response.json(counts,{headers:{'Cache-Control':'public, max-age=30'}});
  }catch{return new Response(null,{status:503});}
 }
 const path=assets.get(id);
 if(!path)return new Response(null,{status:404});
 const target=new URL(path,url);
 const headers=new Headers();
 if(request.headers.has('range'))headers.set('range',request.headers.get('range'));
 const asset=await env.ASSETS.fetch(new Request(target,{method:request.method,headers})).catch(()=>null);
 if(!asset?.ok||asset.headers.get('content-type')?.includes('text/html'))return Response.redirect(target.href,302);
 const out=new Headers(asset.headers);
 out.set('Content-Disposition','attachment; filename="'+path.split('/').pop()+'"');
 out.set('Cache-Control','private, no-store');
 const purpose=request.headers.get('sec-purpose')||request.headers.get('purpose')||'';
 if(env.METRICS && request.method==='GET' && asset.status===200 && !headers.has('range') &&
   !/prefetch|prerender/i.test(purpose) && !/bot|crawler|spider|preview/i.test(request.headers.get('user-agent')||'') &&
   request.headers.get('sec-fetch-site')!=='cross-site'){
  waitUntil(env.METRICS.prepare('INSERT INTO download_counts(item,total) VALUES (?,1) ON CONFLICT(item) DO UPDATE SET total=total+1').bind(id).run().catch(()=>{}));
 }
 return new Response(asset.body,{status:asset.status,headers:out});
}
