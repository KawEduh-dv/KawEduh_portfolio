import assert from 'node:assert/strict';
import test from 'node:test';
import {formatJson} from '../src/scripts/json-format.mjs';
import {calculateAnchor} from '../src/scripts/geometry.mjs';
import {adsEnabled,verifiedRelease,publicReleases} from '../src/data/config.mjs';
import {adConsent} from '../src/scripts/ads.mjs';
import {validMetric,onRequest} from '../functions/api/metrics.js';

test('formatter preserves exact numbers, escaped literals and duplicate keys',()=>{
 assert.equal(formatJson('{"x":9007199254740993,"x":[{"n":"ok\\n"}]}'),'{\n  "x": 9007199254740993,\n  "x": [\n    {\n      "n": "ok\\n"\n    }\n  ]\n}');
 assert.throws(()=>formatJson('[1,]'));
 assert.throws(()=>formatJson('['.repeat(122)+']'.repeat(122)),RangeError);
});
test('anchors project two independent points and explicit offsets',()=>{
 const values={parentW:320,parentH:200,childW:80,childH:40,offsetX:8,offsetY:-12,anchor_from:'bottom_right',anchor_to:'center'};
 assert.deepEqual(calculateAnchor(values),[288,168]);
 assert.throws(()=>calculateAnchor({...values,anchor_from:'toString'}),TypeError);
});
const snapshotDate='2026-12-04';
const allowed=['https://github.com/KawEduh-dv/public-distribution/releases/download/'];
const asset={version:'1.0.0',date:snapshotDate,channel:'stable',os:'Windows',arch:'x64',kind:'installer',signature:'unsigned',bytes:9000,filename:'setup.exe',url:allowed[0]+'v1.0.0/setup.exe',sha256:'1'.repeat(64),notes:['a','b','c'],requirements:['a','b','c']};
test('release waits for São Paulo date and a valid public artifact',()=>{
 const manifest={publicFrom:snapshotDate,allowedSources:allowed,releases:[asset]};
 assert.equal(verifiedRelease(asset,allowed),true);
 for(const value of [{url:'http://example.com/setup.exe'},{url:asset.url+'?rewrite=1'},{url:asset.url.replace('public-distribution','bedrock-ui-studio')},{url:asset.url+'%zz'},{date:'2026-11-31'},{sha256:'123'},{revoked:true}]) assert.equal(verifiedRelease({...asset,...value},allowed),false);
 assert.equal(publicReleases(new Date('2026-12-04T02:59:59Z'),manifest).length,0);
 assert.equal(publicReleases(new Date('2026-12-04T03:00:00Z'),manifest).length,1);
 assert.equal(publicReleases(new Date('2026-12-20'),{...manifest,releases:[]}).length,0);
});
test('ads require approval, exact configuration, explicit permission and valid TCF',()=>{
 const settings={enabled:true,approved:true,publisher:'pub-1234567890123456',cmp:'google',slots:{home:'1234567890',download:'1234567891'}};
 assert.equal(adsEnabled(settings),true);
 assert.equal(adsEnabled({...settings,approved:false}),false);
 assert.equal(adsEnabled({...settings,cmp:''}),false);
 const good={gdprApplies:true,tcString:'tc',cmpStatus:'loaded',eventStatus:'tcloaded',vendor:{consents:{755:true}},purpose:{consents:{1:true,2:true,7:true,9:true,10:true}}};
 assert.equal(adConsent(good,true),true);
 assert.equal(adConsent(good,false),false);
 assert.equal(adConsent({...good,vendor:{consents:{}}},true),false);
 assert.equal(adConsent({...good,gdprApplies:undefined},true),false);
});
test('metrics accepts allowlisted references, bounds input and excludes opt-outs',async()=>{
 assert.equal(validMetric({kind:'file',id:'camera-plus'}),true);
 assert.equal(validMetric({kind:'page',id:'/en/docs/?secret=1'}),false);
 const send=(body,headers={})=>new Request('https://example.net/api/metrics',{method:'POST',headers:{Origin:'https://example.net','Content-Type':'application/json',...headers},body});
 const calls=[];
 const env={SITE_ANALYTICS:'true',METRICS:{prepare:(query)=>({bind:(...params)=>({query,params})}),batch:async queries=>calls.push(queries)}};
 const visit=JSON.stringify({kind:'visit',id:'site'});
 assert.equal((await onRequest({request:send(visit),env})).status,204);
 assert.equal(calls[0][0].params[2],'site');
 assert.equal((await onRequest({request:send(visit,{'Sec-GPC':'1'}),env})).status,204);
 assert.equal((await onRequest({request:send(visit,{Origin:'https://other.example'}),env})).status,403);
 assert.equal((await onRequest({request:send('x'.repeat(361)),env})).status,413);
 assert.equal((await onRequest({request:send('null'),env})).status,400);
 assert.equal((await onRequest({request:send(visit),env:{}})).status,503);
 assert.equal(calls.length,1);
});