const googleVendor=755;

// Only load ads after an affirmative CMP decision. This site does not serve limited or personalized ads.
export function adConsent(tc,marketing){
 if(!marketing||tc?.cmpId!==134||tc.cmpStatus!=='loaded')return false;
 return tc.gdprApplies===false||Boolean(tc.gdprApplies===true&&tc.tcString&&
 ['tcloaded','useractioncomplete'].includes(tc.eventStatus)&&
 tc.vendor?.consents?.[googleVendor]&&tc.purpose?.consents?.[1]&&
 [2,7,9,10].every(p=>tc.purpose.consents[p]||tc.purpose.legitimateInterests?.[p]));
}

export function initAds(html){
 const slots=[...document.querySelectorAll('[data-ad-unit]')];
 const publisher=html.dataset.ads;
 let subscribed=false, loaded=false, permission=false;
 const activated=new WeakSet();
 function fill(slot){
  const unit=slot.querySelector('ins');
  if(!permission||activated.has(slot)||!unit?.offsetWidth)return;
  activated.add(slot);
  slot.classList.add('ad-visible');
  unit.dataset.adClient='ca-'+publisher;
  unit.dataset.adSlot=slot.dataset.adUnit;
  (window.adsbygoogle??=[]).push({});
 }
 const resize=new ResizeObserver(entries=>{for(const {target} of entries)fill(target);});
 const evaluate=(tc)=>{
  const wasPermitted=permission;
  permission=adConsent(tc,window.Cookiebot?.consent?.marketing) &&
   navigator.globalPrivacyControl!==true && navigator.doNotTrack!=='1';
  if(!permission){
   if(wasPermitted&&loaded)location.reload();
   return;
  }
  if(!slots.length)return;
  if(!loaded){
   loaded=true;
   (window.adsbygoogle??=[]).requestNonPersonalizedAds=1;
   const tag=document.createElement('script');
   tag.async=true;tag.crossOrigin='anonymous';
   tag.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-'+publisher;
   document.head.append(tag);
   for(const slot of slots)resize.observe(slot);
  }
  slots.forEach(fill);
 };
 let lastTc;
 const subscribe=()=>{
  if(subscribed||typeof window.__tcfapi!=='function')return;
  subscribed=true;
  window.__tcfapi('addEventListener',2,(data,ok)=>{if(ok){lastTc=data;evaluate(data);}});
 };
 subscribe();
 for(const event of ['CookiebotOnConsentReady','CookiebotOnAccept','CookiebotOnDecline']){
  window.addEventListener(event,()=>{subscribe();if(lastTc)evaluate(lastTc);});
 }
 document.querySelector('[data-cmp-open]')?.addEventListener('click',()=>{
  if(typeof window.Cookiebot?.renew==='function'){
   document.querySelector('[data-privacy]')?.close();
   window.Cookiebot.renew();
  }
 });
}