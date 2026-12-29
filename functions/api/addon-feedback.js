import {readSubmission, networkKey} from '../feedback-utils.mjs';
import projects from '../../src/data/projects.json' with {type:'json'};

const addons = new Set(projects.map(({slug}) => slug));
const visitorPattern = /^[0-9a-f-]{36}$/;
const headers = {'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const cookieName = '__Host-kaweduh-feedback';

export async function onRequest({request,env}) {
 const reply = (result,status=200,extra={}) => Response.json(result,{status,headers:{...headers,...extra}});
 const url = new URL(request.url);
 const addon = url.searchParams.get('addon');
 const db = env.COMMUNITY;
 if (request.method==='GET' && url.searchParams.get('summary')==='ratings') {
  if (!db) return reply({error:'unavailable'},503);
  try {
   const {results}=await db.prepare(
    'SELECT addon, COUNT(*) AS count, AVG(score) AS average FROM addon_ratings GROUP BY addon'
   ).all();
   const ratings=Object.fromEntries(results.filter(row=>addons.has(row.addon)).map(({addon,count,average})=>[addon,{count,average}]));
   return reply({ratings});
  } catch {
   return reply({error:'unavailable'},503);
  }
 }
 if (!addons.has(addon)) return reply({error:'addon'},404);
 if (!db) return reply({error:'unavailable'},503);
 const rawCookie = request.headers.get('Cookie')?.split(';').map(item=>item.trim()).find(item=>item.startsWith(cookieName+'='))?.slice(cookieName.length+1);
 const visitor = visitorPattern.test(rawCookie || '') ? rawCookie : null;
 if (request.method === 'GET') {
  try {
   const [rating,comments] = await db.batch([
    db.prepare('SELECT COUNT(*) AS count, AVG(score) AS average, MAX(CASE WHEN visitor=? THEN score END) AS own FROM addon_ratings WHERE addon=?').bind(visitor,addon),
    db.prepare("SELECT display_name AS name, body, created_at AS date FROM addon_comments WHERE addon=? AND status='approved' ORDER BY id DESC LIMIT 30").bind(addon)
   ]);
   return reply({rating:rating.results[0],comments:comments.results});
  } catch {
   return reply({error:'unavailable'},503);
  }
 }
 if (request.method !== 'POST') return reply({error:'method'},405,{Allow:'GET, POST'});
 if (request.headers.get('Origin')!==url.origin || request.headers.get('Content-Type')?.split(';')[0]!=='application/json') return reply({error:'origin'},403);
 if (!env.COMMUNITY_RATE_SECRET) return reply({error:'unavailable'},503);
 let data;
 try { data=await readSubmission(request); } catch { return reply({error:'invalid'},400); }
 if (!data || typeof data!=='object') return reply({error:'invalid'},400);
 const {score} = data;
 const name = typeof data.name==='string' ? data.name.trim() : '';
 const body = typeof data.body==='string' ? data.body.trim() : '';
 if ((score!==null && (!Number.isInteger(score)||score<1||score>5)) ||
     (!score&&!body) || (body&&(body.length<5||body.length>1000||name.length<2||name.length>40))) return reply({error:'invalid'},400);
 const id = visitor || crypto.randomUUID();
 try {
  const bucket = new Date().toISOString().slice(0,13);
  const network = await networkKey(env.COMMUNITY_RATE_SECRET,request.headers.get('CF-Connecting-IP')||'unknown',bucket);
  const [usage] = await db.batch([
   db.prepare('INSERT INTO addon_feedback_limits (bucket,network,attempts) VALUES (?,?,1) ON CONFLICT(bucket,network) DO UPDATE SET attempts=MIN(attempts+1,21) RETURNING attempts').bind(bucket,network),
   db.prepare('DELETE FROM addon_feedback_limits WHERE bucket < ?').bind(bucket)
  ]);
  if (usage.results[0].attempts>20) return reply({error:'rate'},429);
  const statements=[];
  if (score) statements.push(db.prepare('INSERT INTO addon_ratings (addon,visitor,score) VALUES (?,?,?) ON CONFLICT(addon,visitor) DO UPDATE SET score=excluded.score').bind(addon,id,score));
  if (body) statements.push(db.prepare('INSERT INTO addon_comments (addon,visitor,display_name,body) VALUES (?,?,?,?) ON CONFLICT(addon,visitor,body) DO NOTHING').bind(addon,id,name,body));
  await db.batch(statements);
  const cookie = cookieName+'='+id+'; Path=/; Max-Age=31536000; Secure; HttpOnly; SameSite=Lax';
  return reply({rated:Boolean(score),pending:Boolean(body)},201,{'Set-Cookie':cookie});
 } catch {
  return reply({error:'unavailable'},503);
 }
}
