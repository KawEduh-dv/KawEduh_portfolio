import packs from '../../src/data/skin-packs.json' with {type:'json'};
import models from '../../src/data/model-packs.json' with {type:'json'};
import {readSubmission,networkKey} from '../feedback-utils.mjs';

const packIds=new Set([...packs,...models].map(({slug})=>slug));
const modelIds=new Set(models.map(({slug})=>slug));
const reply=(data,status,extra={})=>Response.json(data,{status,headers:{'Cache-Control':'no-store',...extra}});
const tidy=value=>value.normalize('NFKC').trim().replace(/\s+/gu,' ');
const normalize=value=>value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();

export async function onRequest({request,env}){
 const url=new URL(request.url);
 if(request.method!=='POST')return reply({error:'method'},405,{Allow:'POST'});
 if(request.headers.get('Origin')!==url.origin||request.headers.get('Content-Type')?.split(';')[0]!=='application/json'){
  return reply({error:'origin'},403);
 }
 const pack=url.searchParams.get('pack');
 if(!packIds.has(pack))return reply({error:'pack'},404);
 const db=env.COMMUNITY;
 const secret=env.COMMUNITY_RATE_SECRET;
 if(!db||!secret)return reply({error:'unavailable'},503);
 const data=await readSubmission(request).catch(()=>null);
 if(!data||typeof data.anime!=='string'||typeof data.character!=='string'||typeof data.notes!=='string'){
  return reply({error:'invalid'},400);
 }
 const isModelRequest=modelIds.has(pack);
 const anime=isModelRequest?'Pokémon':tidy(data.anime);
 const character=tidy(data.character), notes=tidy(data.notes);
 if(!anime||(isModelRequest&&!character)||anime.length>100||character.length>100||notes.length>350||/[\p{Cc}\p{Cf}]/u.test(anime+character+notes)){
  return reply({error:'invalid'},400);
 }
 try{
  const bucket=new Date().toISOString().slice(0,13);
  const ip=request.headers.get('CF-Connecting-IP')||'unknown';
  const network=await networkKey(secret,ip,'suggestions:'+bucket);
  const fingerprint=await networkKey(secret,JSON.stringify([normalize(anime),normalize(character)]),'suggestion');
  const [usage]=await db.batch([
   db.prepare('INSERT INTO addon_feedback_limits (bucket,network,attempts) VALUES (?,?,1) ON CONFLICT(bucket,network) DO UPDATE SET attempts=MIN(attempts+1,7) RETURNING attempts').bind(bucket,network),
   db.prepare('DELETE FROM addon_feedback_limits WHERE bucket<?').bind(bucket)
  ]);
  if(usage.results[0].attempts>6)return reply({error:'rate'},429);
  const result=await db.prepare('INSERT INTO skin_suggestions (pack,anime,character,notes,fingerprint) VALUES (?,?,?,?,?) ON CONFLICT(pack,fingerprint) DO NOTHING')
   .bind(pack,anime,character,notes,fingerprint).run();
  return reply({duplicate:result.meta.changes===0},result.meta.changes===0?200:201);
 }catch{
  return reply({error:'unavailable'},503);
 }
}
