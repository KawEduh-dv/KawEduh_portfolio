import {test,expect} from '@playwright/test';
import {onRequest} from '../functions/api/downloads.js';
for(const width of [320,360,768,1366])test('Downloads and counters '+width,async({page})=>{
 await page.setViewportSize({width,height:820});
 const totals=await onRequest({env:{METRICS:{prepare:()=>({all:async()=>({results:[]})})}},request:new Request('https://site.test/api/downloads')});
 const body=await totals.text();
 await page.route('**/api/downloads',route=>route.fulfill({contentType:'application/json',body}));
 for(const path of ['/','/projetos/','/skins/anime-rush/','/skins/devil-may-cry/','/modelos/pokevox/']){
  await page.goto(path);
  if(path==='/projetos/'){
   await expect(page.locator('.addon-tile a[href$="/files"]')).toHaveCount(6);
   await expect(page.locator('.file-total')).toHaveCount(6);
  }else await expect(page.locator('[data-download-count]').first()).toHaveText('↓ 0 downloads');
  if(path.startsWith('/skins/')){
   await page.locator('[data-entry]').first().click();
   await expect(page.locator('#save')).toHaveAttribute('href',/api\/downloads\?file=.*%2F/);
   await expect(page.locator('#viewer .file-total')).toHaveText('↓ 0 downloads');
  }
  if(path.includes('pokevox')){
   await page.locator('#random').click();
   for(const selector of ['main .rating-stars','#viewer .rating-stars']){
    const rects=await page.locator(selector+' button').evaluateAll(items=>items.map(el=>el.getBoundingClientRect().toJSON()));
    expect(rects.length).toBe(5);
    expect(new Set(rects.map(r=>r.top)).size).toBe(1);
    expect(rects.every(r=>r.width>=24 && r.left>=0 && r.right<=width)).toBeTruthy();
    const summary=await page.locator(selector+' + output').boundingBox();
    expect(summary.y).toBeGreaterThanOrEqual(rects[0].bottom);
   }
   await expect(page.locator('#model-zip')).toHaveAttribute('href',/pokevox%2Fm\d+-\d+/);
   await expect(page.locator('#viewer .file-total')).toHaveText('↓ 0 downloads');
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth),path).toBeLessThanOrEqual(width+1);
 }
});
