import skinPacks from '../data/skin-packs.json' with {type:'json'};

const endpoint='/api/admin/comments';
const statusLine=document.querySelector('[data-admin-status]');
const loginPanel=document.querySelector('[data-admin-login]');
const loginForm=document.querySelector('[data-admin-login-form]');
const dashboard=document.querySelector('[data-admin-dashboard]');
const packFilter=document.querySelector('[data-admin-pack-filter]');
const packSelect=document.querySelector('[data-admin-pack]');
const skinQueues=new Set(['suggestions','future-skins','ready-skins']);
let selectedPack='';
const list=document.querySelector('[data-admin-comments]');
const filters=[...document.querySelectorAll('[data-status-filter]')];
const loadMore=document.querySelector('[data-admin-next]');
const logout=document.querySelector('[data-admin-logout]');
const confirmDialog=document.querySelector('[data-admin-confirm]');
const date=new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'short'});
const errors={
 credentials:'Senha incorreta.',
 rate:'Muitas tentativas. Aguarde e tente novamente.',
 changed:'Este item já mudou. A lista foi atualizada.',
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
 const isModel=!skinQueues.has(selected);
 const packName=entry.packName||[...packSelect.options].find(option=>option.value===entry.pack)?.textContent||entry.pack;
 const title=isModel?entry.character:entry.character?entry.anime+' / '+entry.character:entry.anime;
 element.append(textElement('h3',title),textElement('small',packName+' · '+date.format(created)));
 if(entry.notes)element.append(textElement('p',entry.notes));
 const labels=isModel?{new:'Novo pedido',seen:'Visto',accepted:'Aprovado para o catálogo',ready:'Feito'}
  :{new:'Nova',seen:'Vista',accepted:'Aprovada para o pacote',ready:'Feita'};
 element.append(textElement('p',labels[entry.status]));
 const controls=document.createElement('div');
 controls.className='actions';
 const approve=isModel?'Aprovar para próximos modelos':'Aprovar para futuras skins';
 const complete=isModel?'Marcar como feito':'Marcar como feita';
 const reopen=isModel?'Voltar para próximos modelos':'Voltar para futuras skins';
 const inbox=isModel?'Voltar para pedidos':'Voltar para sugestões';
 const options={
  new:[['seen','Marcar como visto'],['accepted',approve],['ready',complete]],
  seen:[['new','Marcar como não visto'],['accepted',approve],['ready',complete]],
  accepted:[['seen',inbox],['ready',complete]],
  ready:[['accepted',reopen],['seen',inbox]]
 };
 for(const [status,label] of options[entry.status]){
  const button=textElement('button',label);
  button.type='button';
  button.className=status==='accepted'&&entry.status!=='ready'?'button primary':'button';
  button.addEventListener('click',()=>perform(async ()=>{
   const result=await send(endpoint,{action:'suggestion-progress',id:entry.id,from:entry.status,status});
   if(result.error==='session')return loggedOut('Sua sessão expirou. Entre novamente.',true);
   if(result.ok||result.error==='changed'){
    const messages={new:'Sugestão marcada como nova.',seen:'Sugestão movida para a fila de vistas.',accepted:isModel?'Modelo adicionado à lista do PokéVox.':'Sugestão adicionada à lista do pacote.',ready:isModel?'Modelo marcado como feito e arquivado.':'Skin marcada como feita e arquivada.'};
    if(await refresh())statusLine.textContent=result.ok?messages[status]:errors.changed;
    requestAnimationFrame(()=>filters.find(filter=>filter.dataset.statusFilter===selected)?.focus());
   }else statusLine.textContent=errors[result.error]||errors.unavailable;
  }));
  controls.append(button);
 }
 element.append(controls);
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

async function refreshSkinDownloads(pack){
 let counts;
 try{
  const response=await fetch('/api/downloads',{credentials:'omit',cache:'no-store'});
  if(!response.ok)throw new Error('Counts unavailable');
  counts=await response.json();
 }catch{
  statusLine.textContent='Não foi possível carregar a contagem de downloads.';
  return false;
 }
 selected='skin-downloads';
 selectedPack=pack;
 packSelect.value=pack;
 packFilter.hidden=false;
 for(const filter of filters)filter.setAttribute('aria-pressed',String(filter.dataset.statusFilter===selected));
 dashboard.querySelector('h2').textContent='Downloads de skins';
 const quantity=new Intl.NumberFormat('pt-BR');
 const countFor=id=>Number.isSafeInteger(counts?.[id])&&counts[id]>0?counts[id]:0;
 const sections=skinPacks.filter(item=>!pack||item.slug===pack).map(item=>{
  const section=document.createElement('section');
  section.className='admin-comment';
  const rows=item.skins.map(skin=>({...skin,total:countFor(item.slug+'/'+skin.id)}))
   .filter(skin=>skin.total>0)
   .sort((a,b)=>b.total-a.total||a.name.localeCompare(b.name,'pt-BR'));
  section.append(
   textElement('h3',item.name),
   textElement('p','Pacote completo (.mcpack) · '+quantity.format(countFor(item.slug))),
   textElement('p','Downloads de PNGs individuais · '+quantity.format(rows.reduce((sum,skin)=>sum+skin.total,0)))
  );
  if(!rows.length)section.append(textElement('p','Nenhuma skin individual recebeu download registrado.'));
  else{
   const entries=document.createElement('ul');
   for(const skin of rows)entries.append(textElement('li',skin.name+' · '+skin.series+' · '+quantity.format(skin.total)));
   section.append(entries);
  }
  return section;
 });
 list.replaceChildren(...sections);
 loadMore.hidden=true;
 next=null;
 statusLine.textContent='';
 return true;
}

async function refresh(append=false,status=selected,pack=selectedPack) {
 if(status==='skin-downloads')return refreshSkinDownloads(pack);
 const query=new URLSearchParams({status});
 if(skinQueues.has(status)&&pack)query.set('pack',pack);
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
 selectedPack=pack;
 packSelect.value=selectedPack;
 packFilter.hidden=!skinQueues.has(status);
 for(const filter of filters) filter.setAttribute('aria-pressed',String(filter.dataset.statusFilter===selected));
 if(!append) list.replaceChildren();
 const titles={suggestions:'Sugestões de skins','model-requests':'Pedidos de modelos','future-skins':'Futuras skins','ready-skins':'Skins prontas','future-models':'Próximos modelos','ready-models':'Modelos feitos'};
 const isSuggestion=Object.hasOwn(titles,status);
 dashboard.querySelector('h2').textContent=titles[status]||'Comentários dos addons';
 if(result.entries.length) list.append(...result.entries.map(isSuggestion?suggestionCard:card));
 else if(!append){
  const empty=textElement('p',isSuggestion?'Nenhuma sugestão nesta fila.':'Nenhum comentário nesta fila.');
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
 packSelect.disabled=true;
 try { await work(); } finally {
  packSelect.disabled=false;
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
packSelect.addEventListener('change',()=>{
 const pack=packSelect.value;
 packSelect.value=selectedPack;
 perform(()=>refresh(false,selected,pack));
});
loadMore.addEventListener('click',()=>perform(()=>refresh(true)));
logout.addEventListener('click',()=>perform(async ()=>{
 const result=await send(endpoint,{action:'logout'});
 if(result.ok || result.error==='session') loggedOut('Sessão encerrada.',true);
 else statusLine.textContent=errors[result.error]||errors.unavailable;
}));
refresh();
