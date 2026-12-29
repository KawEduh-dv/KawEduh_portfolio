export function initSuggestions(form){
 const copy=JSON.parse(form.dataset.copy);
 const button=form.querySelector('button');
 const status=form.querySelector('[role=status]');
 const endpoint='/api/skin-suggestions?pack='+encodeURIComponent(form.dataset.skinSuggestion);
 const upcoming=form.parentElement.querySelector('[data-upcoming]');
 if(upcoming)loadUpcoming(upcoming,endpoint,copy);
 button.disabled=false;
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(button.disabled)return;
  button.disabled=true;
  status.textContent='';
  try{
   const response=await fetch(endpoint,{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify(Object.fromEntries(new FormData(form)))
   });
   if(!response.ok){
    status.textContent=response.status===429?copy.rate:copy.error;
    return;
   }
   const {duplicate}=await response.json();
   form.reset();
   status.textContent=duplicate?copy.duplicate:copy.sent;
  }catch{
   status.textContent=copy.error;
  }finally{
   button.disabled=false;
  }
 });
}

function loadUpcoming(section,endpoint,copy){
 const list=section.querySelector('ul');
 const status=section.querySelector('[role=status]');
 const more=section.querySelector('button');
 let next=null;
 async function load(){
  more.disabled=true;
  try{
   const response=await fetch(next===null?endpoint:endpoint+'&before='+next);
   if(!response.ok)throw new Error('Could not load upcoming skins');
   const payload=await response.json();
   for(const {anime,character} of payload.entries){
    const item=document.createElement('li');
    const title=document.createElement('strong');
    title.textContent=character||anime;
    item.append(title);
    if(character&&anime){
     const series=document.createElement('span');
     series.textContent=anime;
     item.append(series);
    }
    list.append(item);
   }
   next=payload.next;
   list.hidden=!list.children.length;
   status.textContent=list.hidden?copy.upcomingEmpty:'';
   more.hidden=next===null;
  }catch{
   status.textContent=copy.upcomingError;
  }finally{
   more.disabled=false;
  }
 }
 more.addEventListener('click',load);
 load();
}
