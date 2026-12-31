import {test,expect} from '@playwright/test';
for(const width of [360,1280])test('manual ads only after opt-in '+width,async({page})=>{
 await page.setViewportSize({width,height:760});
 let requests=0;
 await page.route('https://pagead2.googlesyndication.com/**',route=>{
  requests++;
  return route.fulfill({contentType:'application/javascript',body:`
   window.__tcfapi=(cmd,v,listener)=>{window.signal=listener};
   window.googlefc.callbackQueue[0].CONSENT_API_READY();
  `});
 });
 await page.goto('/projetos/camera-plus/');
 const ad=page.locator('[data-ad-unit]');
 await expect(ad).toHaveAttribute('data-ad-unit','9945576967');
 await page.locator('[data-ad-options]').click();
 await page.locator('[data-ad-choice=no]').click();
 await expect(page.locator('[data-ad-options]')).toBeHidden();
 expect(requests).toBe(0);
 await page.locator('[data-privacy-open]').click();
 await page.locator('[data-ad-choice=yes]').click();
 await page.waitForFunction(()=>window.signal);
 await page.evaluate(()=>window.signal({gdprApplies:true,cmpStatus:'loaded',eventStatus:'useractioncomplete',tcString:'test'},true));
 await expect(ad.locator('ins')).toBeHidden();
 const top=(await ad.boundingBox()).y;
 await page.evaluate(()=>window.signal({gdprApplies:true,cmpStatus:'loaded',eventStatus:'useractioncomplete',tcString:'test',vendor:{consents:{755:true}},purpose:{consents:{1:true,2:true,7:true,9:true,10:true}}},true));
 await expect(ad.locator('ins')).toBeVisible();
 expect((await ad.boundingBox()).y).toBe(top);
 expect(await page.evaluate(()=>window.adsbygoogle.length)).toBe(1);
 await page.goto('/docs/quick-start/');
 await expect(ad).toHaveAttribute('data-ad-unit','5734869216');
 await page.waitForFunction(()=>window.signal);
 await page.evaluate(()=>window.signal({gdprApplies:false},true));
 await expect(ad.locator('ins')).toBeVisible();
 await page.locator('[data-privacy-open]').click();
 await Promise.all([page.waitForEvent('load'),page.locator('[data-ad-choice=no]').click()]);
 await expect(ad.locator('ins')).toBeHidden();
 expect(requests).toBe(2);
});
test('blocked ads leave downloads usable',async({page})=>{
 await page.route('https://pagead2.googlesyndication.com/**',r=>r.abort());
 await page.goto('/projetos/camera-plus/');
 await page.locator('[data-ad-options]').click();
 await page.locator('[data-ad-choice=yes]').click();
 await expect(page.locator('a[href*="curseforge.com/minecraft-bedrock/"][href$="/files"]')).toBeVisible();
 await page.goto('/bedrock-ui-manager/download/');
 await expect(page.locator('[data-ad-unit],script[src*="googlesyndication"]')).toHaveCount(0);
});
