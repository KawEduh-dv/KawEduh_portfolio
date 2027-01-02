import {test,expect} from '@playwright/test';

test('the admin separates full-pack downloads from individual skins',async({page})=>{
 await page.route('**/api/admin/comments?**',route=>route.fulfill({json:{entries:[],next:null}}));
 await page.route('**/api/downloads',route=>route.fulfill({json:{
  'devil-may-cry':7,
  'devil-may-cry/dante_dmc5':2,
  'anime-rush':4
 }}));
 await page.goto('/admin/');
 await page.getByRole('button',{name:'Downloads de skins'}).click();
 const output=page.locator('[data-admin-comments]');
 await expect(output).toContainText('Pacote completo (.mcpack) · 7');
 await expect(output).toContainText('Downloads de PNGs individuais · 2');
 await expect(output.getByRole('listitem')).toHaveText('Dante · Devil May Cry 5 · 2');
 await page.locator('[data-admin-pack]').selectOption('anime-rush');
 await expect(output).toContainText('Pacote completo (.mcpack) · 4');
 await expect(output).toContainText('Nenhuma skin individual recebeu download registrado.');
 await expect(output.getByRole('listitem')).toHaveCount(0);
});
