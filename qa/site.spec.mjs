import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const paths=['/','/bedrock-ui-manager/','/bedrock-ui-manager/download/','/projetos/','/projetos/camera-plus/','/docs/','/ferramentas/'];
const themes=['dark','light'];
const sizes=[320,360,390,768,1024,1280,1440,1920];
const languages=[['/','pt-BR'],['/en/','en'],['/es/','es']];
for(const [route,locale] of languages)for(const theme of themes)test('reflow '+locale+' '+theme,async({page})=>{
 await page.addInitScript(theme=>localStorage.setItem('kaweduh-theme',theme),theme);
 await page.goto(route);
 expect(await page.locator('html').getAttribute('lang')).toBe(locale);
 const external=[],errors=[];
 page.on('request',req=>{if(new URL(req.url()).hostname!=='127.0.0.1')external.push(req.url());});
 page.on('pageerror',err=>errors.push(err.message));
 for(const width of sizes){
  await page.setViewportSize({width,height:900});
  await page.goto(route);
  await expect(page.locator('h1')).toHaveCount(1);
  const measured=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,screen:innerWidth,broken:[...document.images].filter(i=>i.hasAttribute('src')&&i.complete&&!i.naturalWidth).map(i=>i.src)}));
  const overflow=measured.scroll>measured.screen?await page.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,10).map(e=>[e.tagName,e.className,e.parentElement.className,e.getBoundingClientRect().right,e.textContent.trim().slice(0,45)].join(':'))):[];
  expect(measured.scroll,route+' '+width+' '+overflow.join(', ')).toBeLessThanOrEqual(measured.screen);
  expect(measured.broken).toEqual([]);
 }
 expect(external).toEqual([]);expect(errors).toEqual([]);
});
test('catalog, search, filters, localized URLs and menu focus',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/projetos/');
 await page.getByRole('button',{name:'Menu'}).click();
 await expect(page.getByRole('navigation',{name:'Navegação principal'})).toBeVisible();
 await page.keyboard.press('Escape');
 await expect(page.getByRole('button',{name:'Menu'})).toBeFocused();
 const input=page.getByRole('searchbox');
 await input.fill('camera');
 await expect(page.locator('[data-entry]:visible')).toHaveCount(1);
 await expect(page).toHaveURL(/\?q=camera$/);
 await page.getByLabel('Categoria').selectOption('ui');
 await expect(page.getByRole('status')).toBeVisible();
 await page.getByRole('button',{name:'Limpar'}).click();
 await expect(page.locator('[data-entry]:visible')).toHaveCount(5);
 await page.locator('.languages summary').click();
 await page.getByRole('link',{name:'Español'}).click();
 await expect(page).toHaveURL(/\/es\/proyectos\/$/);
 await page.goto('/docs/');
 await page.getByRole('searchbox').fill('diagnostico');
 await expect(page.locator('[data-entry]:visible')).toHaveCount(1);
});
test('gallery, contrast toggle, free release state and browser-only tools',async({page})=>{
 await page.goto('/bedrock-ui-manager/');
 const launcher=page.getByRole('link',{name:'Ampliar captura'}).first();
 await launcher.focus();await page.keyboard.press('Enter');
 const dialog=page.getByRole('dialog');
 await expect(dialog).toBeVisible();
 await page.keyboard.press('ArrowRight');
 await expect(dialog.locator('img')).toHaveAttribute('src',/split\.webp/);
 await page.keyboard.press('Escape');await expect(launcher).toBeFocused();
 await page.getByRole('button',{name:'Tema claro'}).click();
 await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme','light');
 await page.goto('/bedrock-ui-manager/download/');
 await expect(page.locator('main')).toContainText(/4 de dezembro de 2026|arquivo público ainda/i);
 await expect(page.locator('[data-metrics-download]')).toHaveCount(0);
 await expect(page.locator('[data-ad-unit]')).toHaveCount(0);
 await page.goto('/ferramentas/');
 const input=page.getByLabel('Conteúdo JSON');
 await input.fill('{"a": { "b": 1}}');await page.getByRole('button',{name:'Formatar'}).click();
 await expect(input).toHaveValue('{\n  "a": {\n    "b": 1\n  }\n}');
 await input.fill('{"a":');await page.getByRole('button',{name:'Formatar'}).click();
 await expect(page.getByText('JSON inválido.',{exact:false})).toBeVisible();
 await page.getByLabel('anchor_from').selectOption('bottom_right');
 await page.getByRole('button',{name:'Calcular'}).click();
 await expect(page.locator('[data-anchor] output')).toHaveText('X: 328 · Y: 212');
});
test('representative page captures, assets and WCAG rules',async({page})=>{
 for(const theme of themes){
  await page.addInitScript(theme=>localStorage.setItem('kaweduh-theme',theme),theme);
  for(const width of [390,1440]){
   await page.setViewportSize({width,height:width===390?844:900});
   for(const route of paths){
    await page.goto(route);
    await page.locator('main').waitFor();
    await page.evaluate(()=>document.fonts.ready);
    const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    expect(result.violations.map(v=>[v.id,v.nodes.map(n=>[n.target,n.failureSummary,n.html.slice(0,175)])]),route+' '+width+' '+theme).toEqual([]);
    const name=route.split('/').filter(Boolean).join('-')||'home';
    await page.screenshot({path:'qa/evidence/site/'+theme+'-'+width+'-'+name+'.png',fullPage:true,animations:'disabled'});
   }
  }
 }
});
test('200% effective reflow and error recovery',async({page})=>{
 const cdp=await page.context().newCDPSession(page);
 await cdp.send('Emulation.setDeviceMetricsOverride',{width:320,height:450,deviceScaleFactor:2,mobile:false,screenWidth:640,screenHeight:900});
 await page.goto('/en/');
 expect(await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,dpr:devicePixelRatio}))).toEqual({width:320,scroll:320,dpr:2});
 const response=await page.goto('/definitely-missing/');
 expect(response.status()).toBe(404);
 await expect(page.getByRole('link',{name:'Voltar ao início'})).toBeVisible();
});