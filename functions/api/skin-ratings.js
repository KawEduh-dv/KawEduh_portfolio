import packs from '../../src/data/skin-packs.json' with {type:'json'};
import models from '../../src/data/model-packs.json' with {type:'json'};
import {networkKey,readSubmission} from '../feedback-utils.mjs';

const targets=new Map(packs.map(pack=>[pack.slug,new Set(['pack',...pack.skins.map(skin=>skin.id)])]));
for(const {slug,models:items} of models)targets.set(slug,new Set(['pack',...items]));
const cookieName='__Host-kaweduh-skins';
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'};
const reply=(data,status=200,extra={})=>Response.json(data,{status,headers:{...headers,...extra}});

async function visitorId(request,secret){
 const cookie=request.headers.get('Cookie')?.split(';').map(c=>c.trim()).find(c=>c.startsWith(cookieName+'='));
 const value=cookie?.slice(cookieName.length+1);
 if(!value || !/^[a-f0-9-]{36}\.[a-f0-9]{64}$/.test(value)) return null;
 const [id,signature]=value.split('.');
 return signature===await networkKey(secret,id,'skin-cookie')?id:null;
}

async function ratings(db,pack,visitor){
 const {results}=await db.prepare(
  'SELECT target, COUNT(*) AS count, AVG(score) AS average, MAX(CASE WHEN visitor=? THEN score END) AS own FROM skin_ratings WHERE pack=? GROUP BY target'
 ).bind(visitor,pack).all();
 return Object.fromEntries(results.map(({target,...stats})=>[target,stats]));
}

export async function onRequest({request,env}){
 const url=new URL(request.url);
 const pack=url.searchParams.get('pack');
 if(!targets.has(pack)) return reply({error:'pack'},404);
 const db=env.COMMUNITY, secret=env.COMMUNITY_RATE_SECRET;
 if(!db||!secret) return reply({error:'unavailable'},503);
 if(request.method!=='GET'&&request.method!=='POST') return reply({error:'method'},405,{Allow:'GET, POST'});
 try{
  const id=await visitorId(request,secret);
  if(request.method==='GET') return reply({ratings:await ratings(db,pack,id)});
  if(request.headers.get('Origin')!==url.origin || request.headers.get('Content-Type')?.split(';')[0]!=='application/json' ||
     (request.headers.has('Sec-Fetch-Site')&&request.headers.get('Sec-Fetch-Site')!=='same-origin')) return reply({error:'origin'},403);
  const data=await readSubmission(request).catch(()=>null);
  if(!data||typeof data!=='object'||Object.keys(data).length!==2||!targets.get(pack).has(data.target)||
     !Number.isInteger(data.score)||data.score<1||data.score>5) return reply({error:'invalid'},400);
  const bucket=new Date().toISOString().slice(0,13);
  const ip=request.headers.get('CF-Connecting-IP')||'unknown';
  const network=await networkKey(secret,ip,'skins:'+bucket);
  const [usage]=await db.batch([
   db.prepare('INSERT INTO addon_feedback_limits (bucket,network,attempts) VALUES (?,?,1) ON CONFLICT(bucket,network) DO UPDATE SET attempts=MIN(attempts+1,31) RETURNING attempts').bind(bucket,network),
   db.prepare('DELETE FROM addon_feedback_limits WHERE bucket<?').bind(bucket)
  ]);
  if(usage.results[0].attempts>30) return reply({error:'rate'},429);
  const visitor=id||crypto.randomUUID();
  const signature=await networkKey(secret,visitor,'skin-cookie');
  const cookie=cookieName+'='+visitor+'.'+signature+'; Path=/; Max-Age=31536000; Secure; HttpOnly; SameSite=Lax';
  await db.prepare('INSERT INTO skin_ratings (pack,target,visitor,score) VALUES (?,?,?,?) ON CONFLICT(pack,target,visitor) DO UPDATE SET score=excluded.score')
   .bind(pack,data.target,visitor,data.score).run();
  return reply({ratings:await ratings(db,pack,visitor)},200,{'Set-Cookie':cookie});
 }catch{
  return reply({error:'unavailable'},503);
 }
}
