import './addon-feedback.mjs';
import './addon-video.mjs';
import {formatJson} from './json-format.mjs';
import { calculateAnchor } from './geometry.mjs';

const html=document.documentElement;
const read=(key,store=localStorage)=>{try{return store.getItem(key);}catch{return null;}};
const write=(key,value,store=localStorage)=>{try{store.setItem(key,value);}catch{/* private storage unavailable */}};
const theme=document.querySelector('button[data-theme]');
theme?.setAttribute('aria-pressed',String(html.dataset.theme==='light'));
theme?.addEventListener('click',()=>{
 const next=html.dataset.theme==='light'?'dark':'light';
 html.dataset.theme=next;write('kaweduh-theme',next);
 theme.setAttribute('aria-pressed',String(next==='light'));
});
const mobile=document.querySelector('[data-menu]');
const nav=document.querySelector('#site-nav');
mobile?.addEventListener('click',()=>{
 const opened=nav.classList.toggle('is-open');
 mobile.setAttribute('aria-expanded',String(opened));
});
const lang=document.querySelector('.languages');
const syncLanguageLinks=()=>{
 if(html.dataset.notFound!==undefined)return;
 lang?.querySelectorAll('[data-language]').forEach(link=>{
  const target=new URL(link.href);
  target.search=location.search;
  target.hash=location.hash;
  link.href=target;
 });
};
syncLanguageLinks();
window.addEventListener('hashchange',syncLanguageLinks);
lang?.addEventListener('click',event=>{
 const selected=event.target.closest('[data-language]');
 if(selected&&!event.metaKey&&!event.ctrlKey&&!event.altKey&&!event.shiftKey){
  write('kaweduh-language',selected.dataset.language.toLowerCase().split('-')[0]);
 }
});
const motion=matchMedia('(prefers-reduced-motion: reduce)');
if(!motion.matches&&'IntersectionObserver' in window){
 const reveal=new IntersectionObserver((entries,observer)=>{
  for(const entry of entries){
   if(!entry.isIntersecting||entry.intersectionRatio<0.12)continue;
   entry.target.classList.add('entered');
   observer.unobserve(entry.target);
  }
 },{threshold:0.12});
 document.querySelectorAll('[data-reveal]').forEach(element=>reveal.observe(element));
}
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape'||event.defaultPrevented)return;
 if(lang?.open){lang.open=false;lang.querySelector('summary').focus();}
 else if(nav?.classList.contains('is-open')){
  nav.classList.remove('is-open');mobile.setAttribute('aria-expanded','false');mobile.focus();
 }
});
document.addEventListener('click',event=>{if(lang?.open&&!lang.contains(event.target))lang.open=false;});

const normalize=(s)=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
const locateFilter=()=>{
 const form=document.querySelector('[data-filter]');
 if(!form)return;
 const query=form.elements.q, category=form.elements.category;
 const entries=[...document.querySelectorAll('[data-entry]')].map(element=>({element,text:normalize(element.dataset.search||element.textContent),groups:element.dataset.categories?.split(' ')||[]}));
 const count=form.querySelector('output');
 const empty=document.querySelector('[data-empty]');
 const update=(changeUrl)=>{
  const text=normalize(query.value.trim()), group=category?.value||'';
  let found=0;
  for(const {element,text:content,groups} of entries){
   const visible=text.split(/\s+/).every(word=>content.includes(word))&&(!group||groups.includes(group));
   element.hidden=!visible;
   if(visible)found++;
  }
  empty.hidden=found>0;
  if(count){
   count.textContent=found+(found===1?' skin':' skins');
   for(const section of document.querySelectorAll('[data-skin-group]')) section.hidden=!section.querySelector('[data-entry]:not([hidden])');
  }
  if(changeUrl){
   const url=new URL(location.href);
   for(const [key,value] of [['q',query.value.trim()],['category',group]]){
    if(value)url.searchParams.set(key,value);else url.searchParams.delete(key);
   }
   history.replaceState(null,'',url);
   syncLanguageLinks();
  }
 };
 const params=new URLSearchParams(location.search);
 query.value=params.get('q')||'';
 if(category){category.value=params.get('category')||'';if(category.selectedIndex===-1)category.value='';}
 update(params.has('q')||params.has('category'));
 form.addEventListener('submit',event=>{event.preventDefault();update(true);});
 form.addEventListener('input',()=>update(true));
 form.addEventListener('reset',event=>{event.preventDefault();query.value='';if(category)category.value='';update(true);query.focus();});
};
locateFilter();
const pack=document.querySelector('[data-skin-pack]');
if(pack) import('./skin-gallery.mjs').then(({initGallery})=>initGallery(pack));

const gallery=document.querySelector('[data-gallery-dialog]');
if(gallery){
 const triggers=[...document.querySelectorAll('[data-gallery]')];
 const img=gallery.querySelector('[data-gallery-image]'), caption=gallery.querySelector('[data-gallery-caption]');
 const position=gallery.querySelector('[data-gallery-position]');
 let index=0,opener;
 const render=(n)=>{
  index=(n+triggers.length)%triggers.length;
  const target=triggers[index];img.src=target.href;img.alt=target.querySelector('img').alt;caption.textContent=target.dataset.caption;
  position.textContent=(index+1)+' / '+triggers.length;
 };
 gallery.querySelector('[data-gallery-controls]').hidden=triggers.length<2;
 const move=(delta)=>{if(triggers.length>1)render(index+delta);};
 triggers.forEach((item,i)=>item.addEventListener('click',event=>{
  if(event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
  event.preventDefault();opener=item;render(i);gallery.showModal();
 }));
 gallery.querySelector('[data-gallery-prev]').addEventListener('click',()=>move(-1));
 gallery.querySelector('[data-gallery-next]').addEventListener('click',()=>move(1));
 gallery.addEventListener('keydown',event=>{
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowRight'?1:-1);}
 });
 gallery.addEventListener('close',()=>opener?.focus());
}

const json=document.querySelector('[data-json]');
if(json){
 const input=json.elements.json, status=json.querySelector('[data-result]');
 const format=()=>{
  try{input.value=formatJson(input.value);status.textContent=json.dataset.ok;}
  catch{status.textContent=json.dataset.bad;}
 };
 json.addEventListener('submit',event=>{event.preventDefault();format();});
 json.querySelector('[data-format]').addEventListener('click',format);
 json.querySelector('[data-copy]').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(input.value);status.textContent=json.dataset.copyOk;}
  catch{input.select();status.textContent=json.dataset.copyBad;}
 });
}
const geometry=document.querySelector('[data-anchor]');
if(geometry){
 const result=geometry.querySelector('[data-result]');
 const render=()=>{
  if(!geometry.checkValidity())return;
  const format=new Intl.NumberFormat(html.lang,{maximumFractionDigits:4});
  const [x,y]=calculateAnchor(Object.fromEntries(new FormData(geometry)));
  result.textContent='X: '+format.format(x)+' · Y: '+format.format(y);
 };
 geometry.addEventListener('submit',event=>{event.preventDefault();render();});render();
}

const consentKey='kaweduh-analytics-v1';
const sessionKey='kaweduh-counted-tab-v1';
const analytics=html.dataset.analytics==='on';
const trackingAllowed=()=>analytics&&read(consentKey)==='yes'&&navigator.globalPrivacyControl!==true&&navigator.doNotTrack!=='1';
function send(kind,id){
 if(!trackingAllowed())return;
 fetch('/api/metrics',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,id}),keepalive:true,credentials:'omit'}).catch(()=>{});
}
let viewed=false;
function view(){
 if(!trackingAllowed()||viewed)return;
 viewed=true;
 if(!read(sessionKey,sessionStorage)){send('visit','site');write(sessionKey,'yes',sessionStorage);}
 send('page',html.dataset.metricsPage);
}
view();
document.addEventListener('click',event=>{
 const asset=event.target.closest?.('[data-metrics-download]');
 if(asset)send('file',asset.dataset.metricsDownload);
});
const privacy=document.querySelector('[data-privacy]');
const privacyButton=document.querySelector('[data-privacy-open]');
let privacyOpener;
function openPrivacy(){
 if(privacy.open)return;
 privacyOpener=document.activeElement;privacy.showModal();
}
privacyButton?.addEventListener('click',openPrivacy);
privacy?.addEventListener('close',()=>privacyOpener?.focus());
for(const button of document.querySelectorAll('[data-measure]')){
 button.addEventListener('click',()=>{write(consentKey,button.dataset.measure);privacy.close();view();});
}
if(analytics&&!read(consentKey)&&navigator.globalPrivacyControl!==true&&navigator.doNotTrack!=='1'){
 const consentBar=document.querySelector('[data-consent-bar]');
 if(consentBar)consentBar.hidden=false;
 consentBar?.querySelector('[data-consent-manage]')?.addEventListener('click',openPrivacy);
 privacy?.addEventListener('close',()=>{if(read(consentKey)&&consentBar)consentBar.hidden=true;});
}

if(html.dataset.ads){
 import('./ads.mjs').then(({initAds})=>initAds(html)).catch(()=>{});
}
