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
 await expect(page.locator('[data-entry]:visible')).toHaveCount(6);
 await page.locator('.languages summary').click();
 await page.getByRole('link',{name:'Español'}).click();
 await expect(page).toHaveURL(/\/es\/proyectos\/$/);
 await page.goto('/es/docs/');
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
 await expect(page.getByRole('heading',{name:'Downloads',exact:true})).toBeVisible();
 await expect(page.locator('[data-metrics-download]')).toHaveCount(5);
 for (const platform of ['Windows x64','Linux x64','Android ARM64','macOS ARM64','Todas as plataformas']) {
  await expect(page.getByRole('link',{name:'Baixar '+platform,exact:true})).toHaveAttribute('href',/github\.com\/KawEduh-dv\/Bedrock-UI-Manager\/releases\/download\/beta-0\.1\/Bedrock-UI-Manager-v0\.8\.3-beta\.6-/);
 }
 await expect(page.getByRole('link',{name:'Baixar Android ARM64',exact:true})).toHaveAttribute('href',/android-arm64-v8a-r2\.apk$/);
 await expect(page.getByRole('link',{name:'Baixar Todas as plataformas',exact:true})).toHaveAttribute('href',/todas-as-plataformas-r2\.zip$/);
 await page.getByRole('link',{name:'Histórico de versões',exact:false}).last().click();
 await page.getByRole('link',{name:'0.8.3-beta.2',exact:true}).click();
 await expect(page.locator('[data-metrics-download]')).toHaveCount(4);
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
test('homepage follows browser languages and remembers a manual selection',async({browser})=>{
 const context=await browser.newContext({locale:'es-MX'});
 const page=await context.newPage();
 try{
  await page.goto('http://127.0.0.1:4321/?campaign=qa#main');
  await expect(page).toHaveURL(/\/es\/\?campaign=qa#main$/);
  await expect(page.locator('html')).toHaveAttribute('lang','es');
  await page.locator('.languages summary').click();
  await page.getByRole('link',{name:'Português (Brasil)'}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','pt-BR');
  await page.reload();
  await expect(page).toHaveURL('http://127.0.0.1:4321/?campaign=qa#main');
  await page.goto('http://127.0.0.1:4321/en/contact/');
  await expect(page.locator('html')).toHaveAttribute('lang','en');
 }finally{await context.close();}
});

test('portfolio gives contact priority and keeps evidence available with reduced motion',async({page})=>{
 await page.setViewportSize({width:1440,height:800});
 await page.goto('/');
 await expect(page.getByRole('heading',{name:'KawEduh',exact:true})).toBeVisible();
 await expect(page.getByRole('link',{name:'Fale comigo no Discord'})).toHaveAttribute('href','https://discord.com/users/1470777757406466092');
 const shot=page.locator('.work-shot');
 await shot.scrollIntoViewIfNeeded();
 await expect(shot).toHaveClass(/entered/);
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.reload();
 await expect(shot).not.toHaveClass(/entered/);
 await expect(shot).toHaveCSS('animation-name','none');
 await page.setViewportSize({width:390,height:844});
 await page.evaluate(()=>window.scrollTo(0,0));
 const support=page.getByRole('region',{name:'Apoiar os projetos'});
 await expect(support.getByRole('link',{name:'LivePix',exact:true})).toBeInViewport();
 await expect(support.getByRole('link',{name:'Buy Me a Coffee',exact:true})).toBeInViewport();
 await expect(shot.locator('img')).toHaveAttribute('alt',/Trail Atlas/);
});

test('CameraPlus uses the MCPEDL cover and contact lists social links',async({page})=>{
 await page.goto('/projetos/camera-plus/');
 const cover=page.locator('img[src$="/camera-plus.webp"]');
 await expect(cover).toHaveAttribute('width','520');
 await expect(page.locator('figcaption').first()).toContainText('MCPEDL');
 await page.goto('/contato/');
 await expect(page.locator('main .button.primary')).toHaveAttribute('href','https://discord.com/users/1470777757406466092');
 await expect(page.getByRole('link',{name:/Reportar um problema do site/})).toHaveAttribute('href','https://github.com/KawEduh-dv/KawEduh_portfolio/issues/new');
 const profiles=page.locator('main nav.profiles');
 for(const label of ['GitHub','Instagram','YouTube','TikTok','X','Discord','MCPEDL','CurseForge']){
  await expect(profiles.getByRole('link',{name:label})).toBeVisible();
  await expect(profiles.getByRole('link',{name:label}).locator('svg')).toHaveCount(1);
 }
 await expect(profiles.getByRole('link',{name:'Discord'})).toHaveAttribute('href','https://discord.com/users/1470777757406466092');
 await expect(profiles.getByRole('link',{name:'MCPEDL'})).toHaveAttribute('href','https://mcpedl.com/user/kaweduh/');
 await expect(page.getByRole('link',{name:/Buy Me a Coffee/})).toHaveAttribute('href','https://buymeacoffee.com/kawaeduardy');
 const livePix=page.getByRole('link',{name:'LivePix',exact:true});
 await expect(livePix).toHaveAttribute('href','https://livepix.gg/kaweduh');
 await expect(livePix.locator('svg')).toHaveCount(1);
});

test('project details, searches and sections follow the selected language',async({browser})=>{
 const context=await browser.newContext({locale:'es-MX'});
 const page=await context.newPage();
 try{
  await page.goto('http://127.0.0.1:4321/projetos/creative-secrets-catalog/?ref=qa#main');
  await expect(page).toHaveURL(/\/es\/proyectos\/creative-secrets-catalog\/\?ref=qa#main$/);
  await expect(page.getByRole('heading',{name:'El problema'})).toBeVisible();
  const cover=page.getByRole('img',{name:'Creative Secrets Catalog'});
  await expect.poll(()=>cover.evaluate(img=>img.naturalWidth)).toBe(960);
  await expect(page.getByRole('link',{name:/Archivos en CurseForge/})).toHaveAttribute('href','https://www.curseforge.com/minecraft-bedrock/addons/creative-secrets-catalog/files');
  await expect(page.locator('main').getByRole('link',{name:/MCPEDL/})).toHaveAttribute('href','https://mcpedl.com/creative-secrets-catalog/');
  await page.locator('.languages summary').click();
  await page.getByRole('link',{name:'English',exact:true}).click();
  await expect(page).toHaveURL(/\/en\/projects\/creative-secrets-catalog\/\?ref=qa#main$/);
  await expect(page.getByRole('heading',{name:'What I built'})).toBeVisible();
  await page.goto('http://127.0.0.1:4321/projetos/');
  await expect(page).toHaveURL(/\/en\/projects\/$/);
  await page.getByRole('searchbox').fill('creative');
  await page.locator('.languages summary').click();
  await page.getByRole('link',{name:'Português (Brasil)',exact:true}).click();
  await expect(page).toHaveURL(/\/projetos\/\?q=creative$/);
  await expect(page.locator('[data-entry]:visible')).toHaveCount(1);
  await expect(page.getByRole('heading',{name:'Creative Secrets Catalog'})).toBeVisible();
 }finally{await context.close();}
});

test('Ore controls show hover, keyboard focus, pressed and disabled states',async({page})=>{
 await page.goto('/ferramentas/');
 const button=page.getByRole('button',{name:'Formatar',exact:true});
 const state=()=>button.evaluate(element=>{
  const style=getComputedStyle(element);
  return {fill:style.backgroundColor,shadow:style.boxShadow,x:element.offsetLeft,y:element.offsetTop,height:element.offsetHeight};
 });
 const normal=await state();
 await button.hover();
 const hover=await state();
 expect(hover.fill).not.toBe(normal.fill);
 await page.mouse.down();
 try{
  const pressed=await state();
  expect(pressed.fill).not.toBe(hover.fill);
  expect(pressed.shadow).not.toBe(normal.shadow);
  expect([pressed.x,pressed.y,pressed.height]).toEqual([normal.x,normal.y,normal.height]);
 }finally{
  await page.mouse.move(0,0);
  await page.mouse.up();
 }
 await page.getByLabel('Conteúdo JSON').focus();
 await page.keyboard.press('Tab');
 await expect(button).toBeFocused();
 await expect(button).toHaveCSS('outline-style','solid');
 await page.goto('/pokevox/pokedex/venusaur/');
 const stop=page.getByRole('button',{name:'Parar',exact:true});
 await expect(stop).toBeDisabled();
 const disabledFill=await stop.evaluate(element=>getComputedStyle(element).backgroundColor);
 await stop.hover({force:true});
 await expect(stop).toHaveCSS('background-color',disabledFill);
});
