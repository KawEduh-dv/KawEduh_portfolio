import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {onRequest} from '../functions/api/downloads.js';
test('Only existing, listed files can increment their own aggregate',async()=>{
 const hits=[];
 const env={
  ASSETS:{fetch:async req=>{
   assert.ok(existsSync('public'+new URL(req.url).pathname));
   return new Response('body');
  }},
  METRICS:{prepare:()=>({all:async()=>({results:[{item:'pokevox',total:7},{item:'secret',total:1}]}),
   bind:key=>({run:async()=>hits.push(key)})})}
 };
 const call=(id,opts={})=>onRequest({env,waitUntil:()=>{},request:new Request('https://site.test/api/downloads'+(id?'?file='+id:''),opts)});
 const data=await (await call()).json();
 assert.equal(data.pokevox,7);
 assert.equal(data.secret,undefined);
 assert.equal(Object.keys(data).length,319);
 for(const id of Object.keys(data)){
  const res=await call(id);
  assert.match(res.headers.get('content-disposition'),/attachment; filename=.*\.(png|zip|mcpack)"/);
 }
 assert.deepEqual(hits,Object.keys(data));
 for(const options of [{method:'HEAD'},{headers:{range:'bytes=1-'}},{headers:{purpose:'prefetch'}},{headers:{'User-Agent':'ExampleBot'}}])await call('pokevox',options);
 assert.equal(hits.length,319);
 assert.equal((await call('../secret')).status,404);
 assert.equal((await call('pokevox',{method:'POST'})).status,405);
 delete env.METRICS;
 assert.equal((await call('pokevox')).status,200);
 assert.equal((await call()).status,503);
});
