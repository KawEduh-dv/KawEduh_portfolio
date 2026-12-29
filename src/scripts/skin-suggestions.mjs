export function initSuggestions(form){
 const copy=JSON.parse(form.dataset.copy);
 const button=form.querySelector('button');
 const status=form.querySelector('[role=status]');
 button.disabled=false;
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(button.disabled)return;
  button.disabled=true;
  status.textContent='';
  try{
   const response=await fetch('/api/skin-suggestions?pack='+encodeURIComponent(form.dataset.skinSuggestion),{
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
