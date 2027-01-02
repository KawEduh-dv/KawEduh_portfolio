const googleVendor=755;
const legacyKey='kaweduh-ad-consent-v1';

export function adConsent(tc,valid){
 if(!valid||!tc)return false;
 if(tc.gdprApplies===false)return true;
 return Boolean(tc.gdprApplies===true&&tc.cmpStatus==='loaded'&&tc.tcString&&
 ['tcloaded','useractioncomplete'].includes(tc.eventStatus)&&
 tc.vendor?.consents?.[googleVendor]&&tc.purpose?.consents?.[1]&&
 [2,7,9,10].every(p=>tc.purpose.consents[p]||tc.purpose.legitimateInterests?.[p]));
}

function previouslyDeclined(){
 try{return localStorage.getItem(legacyKey)==='no';}
 catch{return true;}
}

export async function initAds(html){
 const slots=[...document.querySelectorAll('[data-ad-unit]')];
 if(!slots.length||previouslyDeclined()||navigator.globalPrivacyControl===true||navigator.doNotTrack==='1')return;
 try{
  const response=await fetch('/api/ad-availability',{credentials:'omit'});
  if(!response.ok||(await response.json()).available!==true)return;
 }catch{return;}
 if(previouslyDeclined())return;

 const renew=document.querySelector('[data-cmp-open]');
 const activated=new WeakSet();
 let permission=false;
 let hasRegionalResponse=false;
 function fill(slot){
  const unit=slot.querySelector('ins');
  if(!permission||activated.has(slot)||!unit.offsetWidth)return;
  activated.add(slot);
  slot.classList.add('ad-visible');
  unit.classList.add('adsbygoogle');
  try{window.adsbygoogle.push({});}catch{slot.classList.remove('ad-visible');}
 }
 function updatePermission(next){
  const wasPermitted=permission;
  permission=next&&!previouslyDeclined();
  if(permission)slots.forEach(fill);
  else if(wasPermitted)location.reload();
 }
 const resize=new ResizeObserver(entries=>{for(const {target} of entries)fill(target);});
 for(const slot of slots){
  slot.hidden=false;
  resize.observe(slot);
 }
 const fc=window.googlefc??={};
 fc.callbackQueue??=[];
 fc.callbackQueue.push({CONSENT_API_READY:()=>{
  window.__tcfapi?.('addEventListener',0,(tc,ok)=>{
   hasRegionalResponse=true;
   if(renew)renew.hidden=!(ok&&tc?.gdprApplies===true);
   updatePermission(adConsent(tc,ok));
  });
 }});
 fc.callbackQueue.push({CONSENT_MODE_DATA_READY:()=>{
  if(hasRegionalResponse)return;
  const status=fc.getGoogleConsentModeValues?.();
  const notApplicable=fc.ConsentModePurposeStatusEnum?.CONSENT_MODE_PURPOSE_STATUS_NOT_APPLICABLE;
  updatePermission(notApplicable!==undefined&&
   status?.adStoragePurposeConsentStatus===notApplicable&&
   status?.adUserDataPurposeConsentStatus===notApplicable);
 }});
 renew?.addEventListener('click',()=>window.googlefc?.showRevocationMessage?.());
 window.addEventListener('storage',event=>{
  if(event.key===legacyKey&&event.newValue==='no')location.reload();
 });
 (window.adsbygoogle??=[]).requestNonPersonalizedAds=1;
 const tag=document.createElement('script');
 tag.async=true;
 tag.crossOrigin='anonymous';
 tag.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-'+html.dataset.ads;
 tag.addEventListener('error',()=>{
  resize.disconnect();
  for(const slot of slots)slot.hidden=true;
 },{once:true});
 document.head.append(tag);
}
