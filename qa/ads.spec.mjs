import {test,expect} from '@playwright/test';
for(const width of [320,360,1280])test('manual ads only after opt-in '+width,async({page})=>{
 await page.setViewportSize({width,height:760});
 let requests=0;
 await page.route('https://pagead2.googlesyndication.com/**',route=>{
  requests++;
  return route.fulfill({contentType:'application/javascript',body:`
   window.__tcfapi=(cmd,v,listener)=>{window.signal=listener};
   window.googlefc.callbackQueue[0].CONSENT_API_READY();
  `});
 });
 await page.goto('/');
 const ad=page.locator('[data-ad-unit]');
 await expect(ad).toHaveAttribute('data-ad-unit','5734869216');
 await expect(page.locator('[data-privacy]')).toBeHidden();
 await page.locator('.ad-options [data-ad-choice=no]').click();
 await expect(page.locator('.ad-options')).toBeHidden();
 await expect(page.locator('[data-privacy]')).toBeHidden();
 expect(requests).toBe(0);
 await page.locator('[data-privacy-open]').click();
 await page.locator('[data-privacy] [data-ad-choice=yes]').click();
 await page.waitForFunction(()=>window.signal);
 await page.evaluate(()=>window.signal({gdprApplies:true,cmpStatus:'loaded',eventStatus:'useractioncomplete',tcString:'test'},true));
 await expect(ad.locator('ins')).toBeHidden();
 await page.evaluate(()=>window.signal({gdprApplies:false},false));
 await expect(ad.locator('ins')).toBeHidden();
 expect(await page.evaluate(()=>window.adsbygoogle.length)).toBe(0);
 const top=(await ad.boundingBox()).y;
 await page.evaluate(()=>window.signal({gdprApplies:true,cmpStatus:'loaded',eventStatus:'useractioncomplete',tcString:'test',vendor:{consents:{755:true}},purpose:{consents:{1:true,2:true,7:true,9:true,10:true}}},true));
 await expect(ad.locator('ins')).toBeVisible();
 expect((await ad.boundingBox()).y).toBe(top);
 expect(await page.evaluate(()=>window.adsbygoogle.length)).toBe(1);
 await page.goto('/en/');
 await expect(ad).toHaveAttribute('data-ad-unit','5734869216');
 await page.waitForFunction(()=>window.signal);
 await page.evaluate(()=>window.signal({gdprApplies:false},true));
 await expect(ad.locator('ins')).toBeVisible();
 await page.locator('[data-privacy-open]').click();
 await Promise.all([page.waitForEvent('load'),page.locator('[data-privacy] [data-ad-choice=no]').click()]);
 await expect(ad.locator('ins')).toBeHidden();
 expect(requests).toBe(2);
});
test('blocked ads leave downloads usable',async({page})=>{
 await page.route('https://pagead2.googlesyndication.com/**',r=>r.abort());
 await page.goto('/');
 await page.locator('.ad-options [data-ad-choice=yes]').click();
 await expect(page.locator('[data-privacy]')).toBeHidden();
 await page.goto('/projetos/camera-plus/');
 await expect(page.locator('a[href*="curseforge.com/minecraft-bedrock/"][href$="/files"]')).toBeVisible();
 await expect(page.locator('[data-ad-unit]')).toHaveCount(0);
 await page.goto('/bedrock-ui-manager/download/');
 await expect(page.locator('[data-ad-unit]')).toHaveAttribute('data-ad-unit','9945576967');
 await expect(page.locator('.release-assets a[data-metrics-download]').first()).toBeVisible();
 expect(await page.locator('.release-assets').first().evaluate(el=>
  Boolean(el.compareDocumentPosition(document.querySelector('[data-ad-unit]'))&Node.DOCUMENT_POSITION_FOLLOWING)
 )).toBe(true);
});

test('a blocked script can be retried by choosing Allow again',async({page})=>{
 let attempts=0;
 await page.route('https://pagead2.googlesyndication.com/**',route=>{
  attempts++;
  return route.abort();
 });
 await page.goto('/');
 await page.locator('.ad-options [data-ad-choice=yes]').click();
 await expect(page.locator('[data-privacy]')).toBeHidden();
 await expect.poll(()=>attempts).toBe(1);
 await page.locator('[data-privacy-open]').click();
 await page.locator('[data-privacy] [data-ad-choice=yes]').click();
 await expect.poll(()=>attempts).toBe(2);
});

test('explicit non-applicability enables a manual ad without a TCF response',async({page})=>{
 let requests=0;
 await page.route('https://pagead2.googlesyndication.com/**',route=>{
  requests++;
  return route.fulfill({contentType:'application/javascript',body:`
   const fc=window.googlefc;
   fc.ConsentModePurposeStatusEnum={CONSENT_MODE_PURPOSE_STATUS_NOT_APPLICABLE:3};
   window.signalRegional=(storage,userData)=>{
    fc.getGoogleConsentModeValues=()=>({
     adStoragePurposeConsentStatus:storage,adUserDataPurposeConsentStatus:userData
    });
    fc.callbackQueue.find(entry=>entry.CONSENT_MODE_DATA_READY).CONSENT_MODE_DATA_READY();
   };
  `});
 });
 await page.goto('/');
 expect(requests).toBe(0);
 await page.locator('.ad-options [data-ad-choice=yes]').click();
 await expect(page.locator('[data-privacy]')).toBeHidden();
 await page.waitForFunction(()=>window.signalRegional);
 for(const status of [[undefined,undefined],[3,2],[4,4]]){
  await page.evaluate(([storage,userData])=>window.signalRegional(storage,userData),status);
  expect(await page.evaluate(()=>window.adsbygoogle.length)).toBe(0);
 }
 await page.evaluate(()=>window.signalRegional(3,3));
 await expect(page.locator('[data-ad-unit] ins')).toBeVisible();
 expect(await page.evaluate(()=>window.adsbygoogle.length)).toBe(1);
});

test('one manual slot at the end of each localized home',async({page})=>{
 for(const path of ['/','/en/','/es/']){
  await page.goto(path);
  await expect(page.locator('[data-ad-unit]')).toHaveCount(1);
  await expect(page.locator('main > [data-ad-unit]:nth-last-child(1 of :not(dialog))')).toHaveCount(1);
 }
 for(const path of ['/docs/quick-start/','/projetos/camera-plus/','/skins/devil-may-cry/']){
  await page.goto(path);
  await expect(page.locator('[data-ad-unit]')).toHaveCount(0);
 }
});
