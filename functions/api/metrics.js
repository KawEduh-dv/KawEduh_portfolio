import { allRoutes } from '../../src/data/routes.mjs';
import projects from '../../src/data/projects.json' with {type:'json'};
import { publicReleases } from '../../src/data/config.mjs';
const heads={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const pages=new Set(allRoutes().map(({path})=>path?'/'+path+'/':'/'));
import packs from '../../src/data/skin-packs.json' with {type:'json'};
const files=new Set([...packs.map(p=>p.slug),...projects.map(p=>p.slug),...publicReleases().map(r=>r.version)]);
export function validMetric({kind,id}={}){
 return (kind==='visit'&&id==='site')||(kind==='page'&&pages.has(id))||(kind==='file'&&files.has(id));
}
export async function onRequest({request,env}){
 const respond=(status)=>new Response(null,{status,headers:heads});
 if(request.method!=='POST')return respond(405);
 if(env.SITE_ANALYTICS!=='true'||!env.METRICS)return respond(503);
 const type=request.headers.get('Content-Type')?.split(';')[0];
 if(type!=='application/json'||request.headers.get('Origin')!==new URL(request.url).origin||
    (request.headers.has('Sec-Fetch-Site')&&request.headers.get('Sec-Fetch-Site')!=='same-origin'))return respond(403);
 if(request.headers.get('Sec-GPC')==='1'||request.headers.get('DNT')==='1')return respond(204);
 try{
  const reader=request.body?.getReader();
  if(!reader)return respond(400);
  const bytes=new Uint8Array(360);
  let size=0;
  for(;;){
   const {done,value}=await reader.read();
   if(done)break;
   if(size+value.length>bytes.length){await reader.cancel();return respond(413);}
   bytes.set(value,size);size+=value.length;
  }
  let metric;
  try{metric=JSON.parse(new TextDecoder().decode(bytes.subarray(0,size)));}catch{return respond(400);}
  if(!metric||typeof metric!=='object'||Object.keys(metric).length!==2||!validMetric(metric))return respond(400);
  const day=new Date().toISOString().slice(0,10);
  await env.METRICS.batch([
   env.METRICS.prepare('INSERT INTO metrics (day,kind,item) VALUES (?,?,?) ON CONFLICT(day,kind,item) DO UPDATE SET count=count+1').bind(day,metric.kind,metric.id),
   env.METRICS.prepare("DELETE FROM metrics WHERE day < date(?, '-89 days')").bind(day),
  ]);
  return respond(204);
 }catch{return respond(503);}
}
