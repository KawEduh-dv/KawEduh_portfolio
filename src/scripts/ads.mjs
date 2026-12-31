const googleVendor=755;
const key='kaweduh-ad-consent-v1';

export function adConsent(tc,allowed){
 if(!allowed||!tc)return false;
 if(tc.gdprApplies===false)return true;
 return Boolean(tc.gdprApplies===true&&tc.cmpStatus==='loaded'&&tc.tcString&&
 ['tcloaded','useractioncomplete'].includes(tc.eventStatus)&&
 tc.vendor?.consents?.[googleVendor]&&tc.purpose?.consents?.[1]&&
 [2,7,9,10].every(p=>tc.purpose.consents[p]||tc.purpose.legitimateInterests?.[p]));
}

export function initAds(html){
 const slots=[...document.querySelectorAll('[data-ad-unit]')];
 const choices=document.querySelectorAll('[data-ad-choice]');
 const renew=document.querySelector('[data-cmp-open]');
 const blocked=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1';
 if(blocked){
  document.querySelector('[data-ad-prefs]')?.setAttribute('hidden','');
  return;
 }
 let choice,loaded=false,permission=false;
 try{choice=localStorage.getItem(key);}catch{}
 const activated=new WeakSet();
 function fill(slot){
  const unit=slot.querySelector('ins');
  if(!permission||activated.has(slot)||!unit?.offsetWidth)return;
  activated.add(slot);
  slot.classList.add('ad-visible');
  unit.classList.add('adsbygoogle');
  try{window.adsbygoogle.push({});}catch{slot.classList.remove('ad-visible');}
 }
 const resize=new ResizeObserver(entries=>{for(const {target} of entries)fill(target);});
 function load(){
  if(loaded||!slots.length||choice!=='yes')return;
  loaded=true;
  const fc=window.googlefc??={};
  fc.callbackQueue??=[];
  fc.callbackQueue.push({CONSENT_API_READY:()=>{
   window.__tcfapi?.('addEventListener',0,(tc,ok)=>{
    if(renew)renew.hidden=!(ok&&tc?.gdprApplies===true);
    const was=permission;
    permission=adConsent(tc,ok&&choice==='yes');
    if(permission)slots.forEach(fill);
    else if(was)location.reload();
   });
  }});
  for(const slot of slots)resize.observe(slot);
  (window.adsbygoogle??=[]).requestNonPersonalizedAds=1;
  const tag=document.createElement('script');
  tag.async=true;tag.crossOrigin='anonymous';
  tag.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-'+html.dataset.ads;
  document.head.append(tag);
 }
 function render(){
  for(const button of choices)button.setAttribute('aria-pressed',String(choice===button.dataset.adChoice));
  for(const box of document.querySelectorAll('.ad-options'))box.hidden=Boolean(choice);
  if(choice==='yes')load();
  else if(loaded)location.reload();
 }
 for(const button of choices)button.addEventListener('click',()=>{
  choice=button.dataset.adChoice;
  try{localStorage.setItem(key,choice);}catch{}
  document.querySelector('[data-privacy]')?.close();
  render();
 });
 for(const button of document.querySelectorAll('[data-ad-options]')){
  button.addEventListener('click',()=>document.querySelector('[data-privacy-open]')?.click());
 }
 renew?.addEventListener('click',()=>{
  document.querySelector('[data-privacy]')?.close();
  window.googlefc?.showRevocationMessage?.();
 });
 window.addEventListener('storage',event=>{
  if(event.key===key||event.key===null){choice=event.newValue;render();}
 });
 render();
}
