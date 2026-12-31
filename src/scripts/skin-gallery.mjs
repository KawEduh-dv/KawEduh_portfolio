import {model} from './skin-model.mjs';
import {initSuggestions} from './skin-suggestions.mjs';

import {setupRatings} from './item-ratings.mjs';

export function initGallery(root){
 initSuggestions(root.querySelector("[data-skin-suggestion]"));
 const viewer=root.querySelector('#viewer');
 const canvas=root.querySelector('#large');
 const save=root.querySelector('#save');
 const cards=[...root.querySelectorAll('[data-entry]')];
 const textures=new Map();
 let active,texture,drag,yaw,pitch;
 const zoom=root.querySelector('[data-zoom]');
 if(zoom) zoom.oninput=draw;
 const updateRatings=setupRatings(root,()=>active?.dataset.id);
 for(const group of root.querySelectorAll('[data-skin-group]')) group.style.setProperty('--accent',group.dataset.color);

 function draw(){
  if(texture) model(canvas,texture,yaw,pitch,0,0,36/(zoom?.valueAsNumber||1));
 }
 async function show(card){
  active=card;
  const {file,number,series}=card.dataset;
  const visible=cards.filter(item=>!item.hidden);
  viewer.style.setProperty('--accent',card.closest('[data-skin-group]').dataset.color);
  root.querySelector('#anime').textContent='#'+number+' / '+series;
  root.querySelector('#focusname').textContent=card.querySelector('.name').textContent;
  root.querySelector('#position').textContent=(visible.indexOf(card)+1)+' / '+visible.length;
  root.querySelector('.nav').hidden=visible.length<2;
  const path='/media/skins/'+root.dataset.skinPack+'/'+file;
  const counter=viewer.querySelector('[data-download-count]');
  save.href=path;
  if(counter){
   counter.dataset.downloadCount=root.dataset.skinPack+'/'+card.dataset.id;
   save.href='/api/downloads?file='+encodeURIComponent(counter.dataset.downloadCount);
  }
  save.download=file;
  if(zoom)zoom.value=1;
  yaw=.43;
  pitch=.17;
  texture=drag=null;
  canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height);
  updateRatings();
  if(!viewer.open) viewer.showModal();
  try{
   if(!textures.has(file)){
    const img=new Image();
    img.src=path;
    await img.decode();
    const buffer=document.createElement('canvas');
    buffer.width=img.naturalWidth;
    buffer.height=img.naturalHeight;
    const ctx=buffer.getContext('2d');
    ctx.drawImage(img,0,0);
    textures.set(file,ctx.getImageData(0,0,buffer.width,buffer.height).data);
   }
   if(active===card){
    texture=textures.get(file);
    draw();
   }
  }catch{
   if(active===card) root.querySelector('#anime').textContent=series+' · PNG indisponível';
  }
 }
 function move(delta){
  const visible=cards.filter(item=>!item.hidden);
  if(visible.length>1) show(visible[(visible.indexOf(active)+delta+visible.length)%visible.length]);
 }
 for(const card of cards) card.addEventListener('click',()=>show(card));
 root.querySelector('#close').onclick=()=>viewer.close();
 root.querySelector('#prevSkin').onclick=()=>move(-1);
 root.querySelector('#nextSkin').onclick=()=>move(1);
 root.querySelector('#front').onclick=()=>{yaw=pitch=0;draw();};
 root.querySelector('#back').onclick=()=>{yaw=Math.PI;pitch=0;draw();};
 root.querySelector('#turn').onclick=()=>{yaw+=Math.PI/4;draw();};
 viewer.addEventListener('keydown',event=>{
  if(event.target===zoom)return;
  if(['ArrowLeft','ArrowRight'].includes(event.key)){
   event.preventDefault();
   move(event.key==='ArrowRight'?1:-1);
  }
 });
 viewer.addEventListener('click',event=>{if(event.target===viewer) viewer.close();});
 viewer.addEventListener('close',()=>active.focus());
 canvas.onpointerdown=event=>{
  canvas.setPointerCapture(event.pointerId);
  drag={x:event.clientX,y:event.clientY,yaw,pitch};
 };
 canvas.onpointermove=event=>{
  if(!drag) return;
  yaw=drag.yaw+(event.clientX-drag.x)*.023;
  pitch=Math.max(-.84,Math.min(.84,drag.pitch+(event.clientY-drag.y)*.008));
  draw();
 };
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;};
}
