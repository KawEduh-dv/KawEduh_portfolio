import {test} from 'node:test';
import assert from 'node:assert/strict';
import {onRequestGet} from '../functions/api/ad-availability.js';

test('Brazil requires local consent and unknown locations or privacy signals disable ads',async()=>{
 for(const [country,headers,available] of [
  ['BR',{},true],['BR',{'Sec-GPC':'1'},false],['XX',{},false],[undefined,{},false],['DE',{},true],['US',{},true],
  ['US',{'Sec-GPC':'1'},false],['US',{DNT:'1'},false],
 ]){
  const response=onRequestGet({request:{cf:{country},headers:new Headers(headers)}});
  assert.deepEqual(await response.json(),{available,requiresLocalConsent:available&&country==='BR'});
  assert.match(response.headers.get('cache-control'),/no-store/);
 }
});
