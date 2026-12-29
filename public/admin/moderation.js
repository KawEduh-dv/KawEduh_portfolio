const endpoint='/api/admin/comments';
const statusLine=document.querySelector('[data-admin-status]');
const loginPanel=document.querySelector('[data-admin-login]');
const loginForm=document.querySelector('[data-admin-login-form]');
const dashboard=document.querySelector('[data-admin-dashboard]');
const list=document.querySelector('[data-admin-comments]');
const filters=[...document.querySelectorAll('[data-status-filter]')];
const loadMore=document.querySelector('[data-admin-next]');
const logout=document.querySelector('[data-admin-logout]');
const confirmDialog=document.querySelector('[data-admin-confirm]');
const date=new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'short'});
const errors={
 credentials:'Senha incorreta.',
 rate:'Muitas tentativas. Aguarde e tente novamente.',
 changed:'Este comentário já mudou. A lista foi atualizada.',
 unavailable:'O painel está indisponível no momento. Tente novamente.',
 invalid:'Confira os dados e tente novamente.',
};
const actions=[
 ['approve','Aprovar','approved','Comentário aprovado.'],
 ['reject','Rejeitar','rejected','Comentário rejeitado.'],
 ['delete','Apagar',null,'Comentário apagado.'],
];
let selected='pending';
let next=null;
let busy=false;

async function send(url,body) {
 try {
  const options=body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{};
  const response=await fetch(url,options);
  return await response.json();
 } catch {
  return {error:'unavailable'};
 }
}

function loggedOut(message='',focus=false) {
 dashboard.hidden=true;
 list.replaceChildren();
 loginPanel.hidden=false;
 statusLine.textContent=message;
 if(focus) loginForm.elements.password.focus();
}

function textElement(tag,copy) {
 const element=document.createElement(tag);
 element.textContent=copy;
 return element;
}

function suggestionCard(entry) {
 const element=document.createElement('article');
 element.className='admin-comment';
 const created=new Date(entry.createdAt.replace(' ','T')+'Z');
 element.append(textElement('h3',entry.character?entry.anime+' / '+entry.character:entry.anime),
  textElement('small',entry.pack+' · '+date.format(created)));
 if(entry.notes)element.append(textElement('p',entry.notes));
 return element;
}

function card(entry) {
 const element=document.createElement('article');
 element.className='admin-comment';
 const controls=document.createElement('div');
 controls.className='actions';
 for(const [action,label,finalState,success] of actions){
  if(entry.status===finalState) continue;
  const control=textElement('button',label);
  control.type='button';
  control.className=action==='approve'?'button primary':'button';
  control.addEventListener('click',async ()=>{
   if(action==='delete'){
    confirmDialog.returnValue='cancel';
    confirmDialog.showModal();
    const choice=await new Promise(resolve=>confirmDialog.addEventListener('close',()=>resolve(confirmDialog.returnValue),{once:true}));
    if(choice!=='delete') return;
   }
   await perform(async ()=>{
    const result=await send(endpoint,{action,id:entry.id,version:entry.version});
    if(result.error==='session') return loggedOut('Sua sessão expirou. Entre novamente.',true);
    if(result.ok || result.error==='changed'){
     await refresh();
     statusLine.textContent=result.ok?success:errors.changed;
     requestAnimationFrame(()=>filters.find(button=>button.dataset.statusFilter===selected)?.focus());
    }else statusLine.textContent=errors[result.error]||errors.unavailable;
   });
  });
  controls.append(control);
 }
 const created=new Date(entry.createdAt.replace(' ','T')+'Z');
 const metadata=entry.addon+' · '+(Number.isNaN(created.getTime())?entry.createdAt:date.format(created));
 element.append(textElement('h3',entry.name),textElement('small',metadata),textElement('p',entry.body),controls);
 return element;
}

async function refresh(append=false,status=selected) {
 const query=new URLSearchParams({status});
 if(append&&next) query.set('before',next);
 const result=await send(endpoint+'?'+query);
 if(result.error==='session') {
  loggedOut();
  return false;
 }
 if(result.error){
  statusLine.textContent=errors[result.error]||errors.unavailable;
  return false;
 }
 selected=status;
 for(const filter of filters) filter.setAttribute('aria-pressed',String(filter.dataset.statusFilter===selected));
 if(!append) list.replaceChildren();
 dashboard.querySelector('h2').textContent=status==='suggestions'?'Sugestões de skins':'Comentários dos addons';
 if(result.entries.length) list.append(...result.entries.map(status==='suggestions'?suggestionCard:card));
 else if(!append){
  const empty=textElement('p',status==='suggestions'?'Nenhuma sugestão recebida.':'Nenhum comentário nesta fila.');
  empty.className='admin-empty';
  list.append(empty);
 }
 next=result.next;
 loadMore.hidden=!next;
 loginPanel.hidden=true;
 dashboard.hidden=false;
 statusLine.textContent='';
 return true;
}

async function perform(work) {
 if(busy) return;
 busy=true;
 const buttons=[...document.querySelectorAll('main button:not(dialog button)')];
 for(const button of buttons) button.disabled=true;
 try { await work(); } finally {
  for(const button of buttons) button.disabled=false;
  busy=false;
 }
}

loginForm.addEventListener('submit',event=>{
 event.preventDefault();
 return perform(async ()=>{
  const input=loginForm.elements.password;
  const result=await send(endpoint,{action:'login',password:input.value});
  input.value='';
  if(result.ok){
   if(await refresh()) document.querySelector('[data-admin-dashboard] h2').scrollIntoView({block:'nearest'});
  }else{
   statusLine.textContent=errors[result.error]||errors.unavailable;
   input.focus();
  }
 });
});
for(const filter of filters){
 filter.addEventListener('click',()=>perform(()=>refresh(false,filter.dataset.statusFilter)));
}
loadMore.addEventListener('click',()=>perform(()=>refresh(true)));
logout.addEventListener('click',()=>perform(async ()=>{
 const result=await send(endpoint,{action:'logout'});
 if(result.ok || result.error==='session') loggedOut('Sessão encerrada.',true);
 else statusLine.textContent=errors[result.error]||errors.unavailable;
}));
refresh();
