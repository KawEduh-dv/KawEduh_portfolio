import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';

test('Anime Rush preserves the gallery, filters and original downloads',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/');
 await page.getByRole('button',{name:'Menu',exact:true}).click();
 await page.getByRole('link',{name:'Skins',exact:true}).click();
 await page.getByRole('link',{name:'Ver galeria'}).click();
 const cards=page.locator('[data-entry]');
 await expect(cards).toHaveCount(64);
 await expect(page.locator('[data-skin-group]')).toHaveCount(16);
 await page.getByLabel('Filtrar por anime').selectOption({label:'Dragon Ball'});
 await expect(page.locator('[data-entry]:visible')).toHaveCount(4);
 await page.getByRole('searchbox').fill('Vegeta');
 await expect(page.locator('[data-entry]:visible')).toHaveCount(1);
 await page.getByRole('button',{name:'Limpar'}).click();
 await page.locator('[data-id=goku]').click();
 await page.keyboard.press('ArrowRight');
 await expect(page.locator('#focusname')).toHaveText('Vegeta');
 await expect(page.locator('#save')).toHaveAttribute('download','vegeta_slim.png');
 await page.keyboard.press('Escape');
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('a[download$=".mcpack"]').click()]);
 expect(await readFile(await download.path())).toEqual(await readFile('public/media/skins/anime-rush/Anime_Rush_64.mcpack'));
});
