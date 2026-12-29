import {test} from 'node:test';
import assert from 'node:assert/strict';
import {model} from '../src/scripts/skin-model.mjs';

test('the chin and back of the head use the correct bottom UV rows in both layers',()=>{
 for(const u of [16,48]){
  const texture=new Uint8ClampedArray(64*64*4);
  for(let v=0;v<8;v++){
   for(let x=u;x<u+8;x++){
    texture.set(v<4?[255,0,0,255]:[0,0,255,255],(v*64+x)*4);
   }
  }
  let pixels;
  const canvas={width:360,height:360,getContext:()=>({
   createImageData:(width,height)=>({data:new Uint8ClampedArray(width*height*4)}),
   putImageData:image=>{pixels=image.data;},
  })};
  model(canvas,texture,0,-Math.PI/4,0);
  const colorAt=y=>Array.from(pixels.slice((y*360+180)*4,(y*360+181)*4));
  assert.deepEqual(colorAt(110),[0,0,173,255],'front of head');
  assert.deepEqual(colorAt(140),[173,0,0,255],'back of head');
 }
});
