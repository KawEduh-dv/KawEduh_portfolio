const root=document.querySelector('.pv-entry');
if(root){
 const species=root.dataset.species;
 const model=root.querySelector('[data-pv-variant]');
 const angles=[...root.querySelectorAll('[data-pv-angle]')];
 const player=root.querySelector('[data-pv-animation]');
 const clip=root.querySelector('[data-pv-clip]');
 const play=root.querySelector('[data-pv-play]');
 const stop=root.querySelector('[data-pv-stop]');
 const clipId=root.querySelector('[data-pv-clip-id]');
 const staticNote=root.querySelector('[data-pv-static]');
 const path=(value)=>'/pokevox-media/'+value+'.webp';
 const poster=()=>path(species+'/'+model.value+'-three-quarter');
 const pause=()=>{
  if(!player)return;
  player.src=poster();
  stop.disabled=true;
  play.disabled=false;
 };
 model.addEventListener('change',()=>{
  const variant=model.selectedOptions[0].textContent;
  for(const a of angles){
   const img=a.querySelector('img');
   a.href=path(species+'/'+model.value+'-'+a.dataset.pvAngle);
   img.src=a.href;
   img.alt=root.dataset.name+' · '+variant+' · '+a.dataset.previewLabel;
  }
  pause();
 });
 clip?.addEventListener('change',()=>{
  const option=clip.selectedOptions[0];
  clipId.textContent=option.dataset.id;
  staticNote.hidden=option.dataset.static!=='yes';
  pause();
 });
 play?.addEventListener('click',()=>{
  player.loading='eager';
  player.src=path(clip.value);play.disabled=true;stop.disabled=false;
 });
 stop?.addEventListener('click',pause);
 const dialog=document.querySelector('[data-pv-dialog]');
 let trigger;
 for(const a of angles)a.addEventListener('click',event=>{
  if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||!dialog?.showModal)return;
  event.preventDefault();trigger=a;
  const img=dialog.querySelector('img');
  img.src=a.href;img.alt=a.querySelector('img').alt;
  dialog.querySelector('p').textContent=img.alt;
  dialog.showModal();
 });
 dialog?.addEventListener('close',()=>trigger?.focus());
}
