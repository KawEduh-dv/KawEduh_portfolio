import {test,expect} from '@playwright/test';

test.beforeEach(async({page})=>{
 await page.route('**/api/ad-availability',route=>route.fulfill({json:{available:true}}));
});

for(const width of [320,360,1280])test('Google manages the regional consent on '+width,async({page})=>{
 await page.setViewportSize({width,height:760});
 await page.route('https://pagead2.googlesyndication.com/**',route=>route.fulfill({
  contentType:'application/javascript',
  body:`
   window.__tcfapi=(cmd,v,cb)=>{window.signal=cb};
   window.googlefc.showRevocationMessage=()=>{window.revocationOpened=true};
   window.googlefc.callbackQueue[0].CONSENT_API_READY();
  `
 }));
 await page.goto('/');
 const ad=page.locator('[data-ad-unit]');
 await expect(page.locator('[data-ad-choice],dialog[open]')).toHaveCount(0);
 await page.waitForFunction(()=>window.signal);
 await expect(ad.locator('ins')).toBeHidden();
 await page.evaluate(()=>window.signal({gdprApplies:true,cmpStatus:'loaded',eventStatus:'useractioncomplete',tcString:'rejected'},true));
 expect(await page.evaluate(()=>window.adsbygoogle.length)).toBe(0);
 await page.locator('[data-cmp-open]').click();
 expect(await page.evaluate(()=>window.revocationOpened)).toBe(true);
 await page.evaluate(()=>window.signal({gdprApplies:true,cmpStatus:'loaded',eventStatus:'useractioncomplete',tcString:'granted',vendor:{consents:{755:true}},purpose:{consents:{1:true,2:true,7:true,9:true,10:true}}},true));
 await expect(ad.locator('ins')).toBeVisible();
 expect(await page.evaluate(()=>window.adsbygoogle.length)).toBe(1);
});
test('automatic banner only after explicit non-applicability outside the regional message',async({page})=>{
 await page.route('https://pagead2.googlesyndication.com/**',route=>route.fulfill({
  contentType:'application/javascript',
  body:`
   const fc=window.googlefc;
   fc.ConsentModePurposeStatusEnum={CONSENT_MODE_PURPOSE_STATUS_NOT_APPLICABLE:3};
   window.signalRegional=(storage,userData)=>{
    fc.getGoogleConsentModeValues=()=>({adStoragePurposeConsentStatus:storage,adUserDataPurposeConsentStatus:userData});
    fc.callbackQueue.find(entry=>entry.CONSENT_MODE_DATA_READY).CONSENT_MODE_DATA_READY();
   };
  `
 }));
 await page.goto('/en/');
 await page.waitForFunction(()=>window.signalRegional);
 for(const status of [[undefined,undefined],[3,2],[4,4]]){
  await page.evaluate(([storage,userData])=>window.signalRegional(storage,userData),status);
  expect(await page.evaluate(()=>window.adsbygoogle.length)).toBe(0);
 }
 await page.evaluate(()=>window.signalRegional(3,3));
 await expect(page.locator('[data-ad-unit] ins')).toBeVisible();
 await expect(page.locator('[data-cmp-open]')).toBeHidden();
});
test('legacy declines, privacy signals and unavailable regions skip Google',async({page})=>{
 let requests=0;
 await page.route('https://pagead2.googlesyndication.com/**',route=>{requests++;return route.abort();});
 await page.route('**/api/ad-availability',route=>route.fulfill({json:{available:false}}));
 await page.goto('/');
 await expect(page.locator('[data-ad-unit]')).toBeHidden();
 await page.unroute('**/api/ad-availability');
 await page.route('**/api/ad-availability',route=>route.fulfill({json:{available:true}}));
 await page.evaluate(()=>localStorage.setItem('kaweduh-ad-consent-v1','no'));
 await page.reload();
 await expect(page.locator('[data-ad-unit]')).toBeHidden();
 await page.evaluate(()=>localStorage.removeItem('kaweduh-ad-consent-v1'));
 await page.addInitScript(()=>Object.defineProperty(navigator,'globalPrivacyControl',{get:()=>true}));
 await page.reload();
 await expect(page.locator('[data-ad-unit]')).toBeHidden();
 expect(requests).toBe(0);
});
test('public content and standalone galleries have a manual slot away from controls',async({page})=>{
 await page.route('https://pagead2.googlesyndication.com/**',route=>route.abort());
 for(const path of ['/','/en/','/es/','/docs/quick-start/','/projetos/camera-plus/','/skins/devil-may-cry/','/skins/anime-rush/','/modelos/pokevox/','/bedrock-ui-manager/download/']){
  await page.goto(path);
  await expect(page.locator('[data-ad-unit]')).toHaveCount(1);
  expect(await page.locator('[data-ad-unit]').evaluate(el=>!el.closest('dialog'))).toBe(true);
 }
 await expect(page.locator('a[data-metrics-download]').first()).toBeVisible();
 for(const path of ['/privacidade/','/admin/']){
  await page.goto(path);
  await expect(page.locator('[data-ad-unit]')).toHaveCount(0);
 }
});
