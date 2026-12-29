import {model} from './skin-model.mjs';
import {initSuggestions} from './skin-suggestions.mjs';

function setupRatings(root, currentSkin){
 const labels=JSON.parse(root.dataset.labels);
 const url='/api/skin-ratings?pack='+encodeURIComponent(root.dataset.skinPack);
 const number=new Intl.NumberFormat(document.documentElement.lang,{maximumFractionDigits:2});
 const panels=[...root.querySelectorAll('[data-rating]')];
 let ratings=null;
 let busy=false;

 function summary(stats){
  if(!stats?.count) return labels.empty;
  return '★ '+number.format(stats.average)+'/5 · '+stats.count+' '+(stats.count===1?labels.vote:labels.votes);
 }
 function render(){
  for(const panel of panels){
   const target=panel.dataset.rating==='pack'?'pack':currentSkin();
   const stats=ratings?.[target];
   const fieldset=panel.querySelector('fieldset');
   fieldset.disabled=busy||!ratings;
   if(ratings) fieldset.querySelector('output').textContent=summary(stats);
   for(const button of fieldset.querySelectorAll('button')){
    const score=Number(button.dataset.score);
    button.classList.toggle('filled',score<=stats?.own);
    button.setAttribute('aria-pressed',String(score===stats?.own));
   }
  }
  for(const label of root.querySelectorAll('[data-summary]')){
   const stats=ratings?.[label.dataset.summary];
   label.textContent=stats?.count?'★ '+number.format(stats.average)+' ('+stats.count+')':'';
  }
 }
 for(const panel of panels){
  const template=root.querySelector('[data-rating-template="'+panel.dataset.rating+'"]');
  panel.append(template.content.cloneNode(true));
  const status=panel.querySelector('[role=status]');
  panel.addEventListener('click',async event=>{
   const button=event.target.closest('[data-score]');
   if(!button||busy||!ratings) return;
   const target=panel.dataset.rating==='pack'?'pack':currentSkin();
   busy=true;
   status.textContent='';
   render();
   try{
    const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({target,score:Number(button.dataset.score)})});
    if(!response.ok) throw new Error(response.status===429?'rate':'error');
    ratings=(await response.json()).ratings;
    if(target==='pack'||target===currentSkin()) status.textContent=labels.saved;
   }catch(error){
    status.textContent=error.message==='rate'?labels.rate:labels.error;
   }finally{
    busy=false;
    render();
   }
  });
 }
 fetch(url).then(async response=>{
  if(!response.ok) throw new Error();
  ratings=(await response.json()).ratings;
  render();
 }).catch(()=>{
  for(const panel of panels) panel.querySelector('output').textContent=labels.error;
 });
 return ()=>{
  root.querySelector('[data-rating="skin"] [role=status]').textContent='';
  render();
 };
}

export function initGallery(root){
 initSuggestions(root.querySelector("[data-skin-suggestion]"));
 const viewer=root.querySelector('#viewer');
 const canvas=root.querySelector('#large');
 const save=root.querySelector('#save');
 const cards=[...root.querySelectorAll('[data-entry]')];
 const textures=new Map();
 let active,texture,drag,yaw,pitch;
 const updateRatings=setupRatings(root,()=>active?.dataset.id);
 for(const group of root.querySelectorAll('[data-skin-group]')) group.style.setProperty('--accent',group.dataset.color);

 function draw(){
  if(texture) model(canvas,texture,yaw,pitch,0);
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
  save.href='/media/skins/'+root.dataset.skinPack+'/'+file;
  save.download=file;
  yaw=.43;
  pitch=.17;
  texture=drag=null;
  canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height);
  updateRatings();
  if(!viewer.open) viewer.showModal();
  try{
   if(!textures.has(file)){
    const img=new Image();
    img.src=save.href;
    await img.decode();
    const buffer=document.createElement('canvas');
    buffer.width=buffer.height=64;
    const ctx=buffer.getContext('2d');
    ctx.drawImage(img,0,0);
    textures.set(file,ctx.getImageData(0,0,64,64).data);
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
