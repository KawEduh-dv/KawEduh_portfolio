import {test} from 'node:test';
import assert from 'node:assert/strict';
import {onRequestGet} from '../functions/api/ad-availability.js';

test('availability fails closed in Brazil, unknown locations and on privacy signals',async()=>{
 for(const [country,headers,available] of [
  ['BR',{},false],['XX',{},false],[undefined,{},false],['DE',{},true],['US',{},true],
  ['US',{'Sec-GPC':'1'},false],['US',{DNT:'1'},false],
 ]){
  const response=onRequestGet({request:{cf:{country},headers:new Headers(headers)}});
  assert.deepEqual(await response.json(),{available});
  assert.match(response.headers.get('cache-control'),/no-store/);
 }
});
