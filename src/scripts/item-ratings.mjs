export function setupRatings(root, currentSkin){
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
