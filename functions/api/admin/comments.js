import projects from '../../../src/data/projects.json' with {type:'json'};

const encoder = new TextEncoder();
const cookieName = '__Host-kaweduh-admin';
const lifetime = 8 * 60 * 60;
const pageSize = 30;
const statuses = ['pending','approved','rejected','suggestions'];
const changes = new Map([['approve','approved'],['reject','rejected']]);
const projectNames = new Map(projects.map(({slug,name})=>[slug,name]));
const cookieOptions = '; Path=/; Secure; HttpOnly; SameSite=Strict';
const responseHeaders = {
 'Cache-Control':'private, no-store',
 'X-Content-Type-Options':'nosniff',
 'X-Robots-Tag':'noindex, nofollow',
};
const hex = bytes => Array.from(new Uint8Array(bytes),byte=>byte.toString(16).padStart(2,'0')).join('');
const unhex = value => Uint8Array.from(value.match(/../g),octet=>parseInt(octet,16));
const digest = async value => hex(await crypto.subtle.digest('SHA-256',encoder.encode(value)));
const reply = (payload,status=200,headers={}) => Response.json(payload,{status,headers:{...responseHeaders,...headers}});

async function readPayload(request) {
 const stream = request.body?.getReader();
 if (!stream) return null;
 const decoder = new TextDecoder();
 let body='', size=0;
 while (true) {
  const {done,value}=await stream.read();
  if (done) break;
  size+=value.length;
  if (size>2048) {
   await stream.cancel();
   return null;
  }
  body+=decoder.decode(value,{stream:true});
 }
 try { return JSON.parse(body+decoder.decode()); } catch { return null; }
}

async function login({request,db,verifier,password,now,existing}) {
 if (typeof password!=='string' || !password || password.length>128) return reply({error:'invalid'},400);
 const bucket=Math.floor(now/900);
 const ip=request.headers.get('CF-Connecting-IP')||'unknown';
 const networkKey=await digest(verifier+'|'+bucket+'|'+ip);
 const [usage]=await db.batch([
  db.prepare('INSERT INTO addon_admin_throttle (bucket,network,attempts) VALUES (?,?,1) ON CONFLICT(bucket,network) DO UPDATE SET attempts=MIN(9,attempts+1) RETURNING attempts').bind(bucket,networkKey),
  db.prepare('DELETE FROM addon_admin_throttle WHERE bucket<?').bind(bucket-1),
 ]);
 if (usage.results[0].attempts>8) return reply({error:'rate'},429,{'Retry-After':String((bucket+1)*900-now)});
 const [salt,expected]=verifier.split(':');
 // The setup script generates a random 256-bit access key for this single account.
 const key=await crypto.subtle.importKey('raw',unhex(salt),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 const actual=await crypto.subtle.sign('HMAC',key,encoder.encode(password));
 if (!crypto.subtle.timingSafeEqual(actual,unhex(expected))) return reply({error:'credentials'},401);

 const token=hex(crypto.getRandomValues(new Uint8Array(32)));
 const tokenHash=await digest(verifier+'|'+token);
 await db.batch([
  db.prepare('INSERT INTO addon_admin_sessions (token_hash,expires) VALUES (?,?)').bind(tokenHash,now+lifetime),
  db.prepare('DELETE FROM addon_admin_sessions WHERE expires<=? OR token_hash=?').bind(now,existing),
  db.prepare('DELETE FROM addon_admin_throttle WHERE bucket<? OR (bucket=? AND network=?)').bind(bucket-1,bucket,networkKey),
 ]);
 return reply({ok:true},200,{'Set-Cookie':cookieName+'='+token+cookieOptions+'; Max-Age='+lifetime});
}

async function version(row) {
 return digest(JSON.stringify([row.id,row.visitor,row.display_name,row.body,row.created_at,row.status]));
}

async function list(db,url) {
 const status=url.searchParams.get('status')||'pending';
 const before=url.searchParams.get('before');
 if (!statuses.includes(status) || (before!==null && (!Number.isSafeInteger(Number(before)) || Number(before)<1))) {
  return reply({error:'invalid'},400);
 }
 if(status==='suggestions'){
  const {results}=await db.prepare(
   'SELECT id,pack,anime,character,notes,created_at AS createdAt FROM skin_suggestions WHERE id<? ORDER BY id DESC LIMIT ?'
  ).bind(before===null?Number.MAX_SAFE_INTEGER:Number(before),pageSize+1).all();
  const entries=results.slice(0,pageSize);
  return reply({entries,next:results.length>pageSize?entries.at(-1).id:null});
 }
 const {results}=await db.prepare(
  'SELECT id,addon,visitor,display_name,body,created_at,status FROM addon_comments WHERE status=? AND id<? ORDER BY id DESC LIMIT ?'
 ).bind(status,before===null?Number.MAX_SAFE_INTEGER:Number(before),pageSize+1).all();
 const entries=await Promise.all(results.slice(0,pageSize).map(async row=>({
  id:row.id, addon:projectNames.get(row.addon)||row.addon, name:row.display_name, body:row.body,
  createdAt:row.created_at, status:row.status, version:await version(row),
 })));
 return reply({entries,next:results.length>pageSize?entries.at(-1).id:null});
}

async function moderate(db,{action,id,version:seen}) {
 const state = changes.get(action);
 if ((!state&&action!=='delete') || !Number.isSafeInteger(id) || id<1 || typeof seen!=='string' || !/^[a-f0-9]{64}$/.test(seen)) {
  return reply({error:'invalid'},400);
 }
 const row=await db.prepare('SELECT id,visitor,display_name,body,created_at,status FROM addon_comments WHERE id=?').bind(id).first();
 if (!row || await version(row)!==seen) return reply({error:'changed'},409);
 const match=' WHERE id=? AND visitor=? AND created_at=? AND status=? AND display_name=? AND body=?';
 const args=[row.id,row.visitor,row.created_at,row.status,row.display_name,row.body];
 const statement=action==='delete'
  ? db.prepare('DELETE FROM addon_comments'+match).bind(...args)
  : db.prepare('UPDATE addon_comments SET status=?'+match).bind(state,...args);
 const result=await statement.run();
 return result.meta.changes===1?reply({ok:true}):reply({error:'changed'},409);
}

export async function onRequest({request,env}) {
 const url=new URL(request.url);
 const db=env.COMMUNITY;
 const verifier=env.ADDON_ADMIN_VERIFIER;
 if (!db || !/^[a-f0-9]{32}:[a-f0-9]{64}$/.test(verifier||'')) return reply({error:'unavailable'},503);

 const token=request.headers.get('Cookie')?.match(new RegExp('(?:^|;\\s*)'+cookieName+'=([a-f0-9]{64})(?=;|$)'))?.[1];
 const now=Math.floor(Date.now()/1000);
 let payload;
 if (request.method==='POST') {
  if (request.headers.get('Origin')!==url.origin || request.headers.get('Content-Type')?.split(';')[0]!=='application/json') {
   return reply({error:'origin'},403);
  }
  payload=await readPayload(request);
  if (!payload || typeof payload!=='object') return reply({error:'invalid'},400);
 } else if (request.method!=='GET') {
  return reply({error:'method'},405,{Allow:'GET, POST'});
 }

 try {
  const tokenHash=token?await digest(verifier+'|'+token):null;
  if (payload?.action==='login') return await login({request,db,verifier,password:payload.password,now,existing:tokenHash});
  if (!tokenHash || !await db.prepare('SELECT expires FROM addon_admin_sessions WHERE token_hash=? AND expires>?').bind(tokenHash,now).first()) {
   return reply({error:'session'},401);
  }
  if (request.method==='GET') return await list(db,url);
  if (payload.action==='logout') {
   await db.prepare('DELETE FROM addon_admin_sessions WHERE token_hash=?').bind(tokenHash).run();
   return reply({ok:true},200,{'Set-Cookie':cookieName+'='+cookieOptions+'; Max-Age=0'});
  }
  return await moderate(db,payload);
 } catch {
  return reply({error:'unavailable'},503);
 }
}
