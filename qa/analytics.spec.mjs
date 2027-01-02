import {test,expect} from '@playwright/test';
test('analytics waits for permission, counts a tab once and honors withdrawal',async({page})=>{
 test.skip(process.env.SITE_ANALYTICS!=='true','Enable analytics in the fixture build to exercise its UI.');
 const posted=[];
 await page.route('**/api/metrics',route=>{
  posted.push(route.request().postDataJSON());
  return route.fulfill({status:204});
 });
 await page.goto('/projetos/camera-plus/');
 expect(posted).toHaveLength(0);
 await page.getByRole('button',{name:'Preferências de privacidade'}).click();
 await page.getByRole('button',{name:'Recusar medição'}).click();
 expect(posted).toHaveLength(0);
 await page.getByRole('button',{name:'Preferências de privacidade'}).click();
 await page.getByRole('button',{name:'Permitir medição'}).click();
 await expect.poll(()=>posted.length).toBe(2);
 expect(posted).toEqual([{kind:'visit',id:'site'},{kind:'page',id:'/projetos/camera-plus/'}]);
 await page.route('https://www.curseforge.com/**',route=>route.fulfill({body:'external-test'}));
 await page.getByRole('link',{name:'Arquivos no CurseForge'}).click();
 await expect.poll(()=>posted.length).toBe(3);
 expect(posted[2]).toEqual({kind:'file',id:'camera-plus'});
 await page.goBack();await page.getByRole('button',{name:'Preferências de privacidade'}).click();
 await page.getByRole('button',{name:'Recusar medição'}).click();
 await page.goto('/docs/');
 expect(posted.filter(event=>event.kind==='visit')).toHaveLength(1);
 expect(posted.some(event=>event.id==='/docs/')).toBe(false);
});
