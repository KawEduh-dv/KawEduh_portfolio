import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import pokevox from '../src/data/pokevox.json' with {type:'json'};
import {allRoutes} from '../src/data/routes.mjs';
import {adsEnabled,site,manifest,verifiedRelease} from '../src/data/config.mjs';
import {href,languageTags,locales} from '../src/data/i18n.mjs';
const dist=new URL('../dist/',import.meta.url);
const siteUrl=process.env.SITE_URL||'https://kaweduh-portfolio.pages.dev';
const read=(relative)=>fs.readFileSync(new URL(relative,dist),'utf8');
const files=fs.readdirSync(dist,{recursive:true,withFileTypes:true}).filter(f=>f.isFile());
const gradient=/(?:linear|radial|conic)-gradient\s*\(|<(?:linear|radial)gradient\b/i;
for(const file of files){
 const full=path.join(file.parentPath,file.name);
 if(/\.(css|html|svg)$/i.test(file.name))assert(!gradient.test(fs.readFileSync(full,'utf8')),'Gradient in '+full);
}
for(const {locale,path,pageKey,slug} of allRoutes()){
 const html=read(path?path+'/index.html':'index.html');
 assert.equal((html.match(/<h1[ >]/g)||[]).length,1,path);
 const canonical=new URL(href(locale,pageKey,slug),siteUrl).href;
 assert(html.includes('<html lang="'+languageTags[locales.indexOf(locale)]+'"'),path);
 assert(html.includes('rel="canonical" href="'+canonical+'"'),path);
 for(const [i,code] of [...locales,'x-default'].entries()){
  const tag=languageTags[i]||code;
  const alternate=new URL(href(code==='x-default'?'pt-br':code,pageKey,slug),siteUrl).href;
  assert(html.includes('rel="alternate" hreflang="'+tag+'" href="'+alternate+'"'),path+' alternate '+tag);
 }
 for(const [i,code] of locales.entries()){
  assert(html.includes('data-language="'+languageTags[i]+'"'),path+' language selector');
  assert(html.includes('href="'+href(code,pageKey,slug)+'"'),path+' language link');
 }
 if(!adsEnabled())assert(!/data-ad-unit|googlesyndication|consent\.cookiebot\.com/.test(html),'Ad slot active before approval');
 for(const m of html.matchAll(/(?:href|src)="(\/(?!\/)[^"#?]*)"/g)){
  const relative=m[1].slice(1);
  const target=relative===''||relative.endsWith('/')?relative+'index.html':relative;
  assert(fs.existsSync(new URL(target,dist)),path+' → '+m[1]);
 }
}
for(const [locale,tag] of locales.map((locale,i)=>[locale,languageTags[i]])){
 const html=read(locale==='pt-br'?'404.html':locale+'/404.html');
 assert(html.includes('<html lang="'+tag+'"')&&html.includes('content="noindex"'),locale+' 404');
}
const views=['three-quarter','front','right','back','left','top','bottom'];
for(const species of pokevox){
 assert(fs.existsSync(new URL('pokevox-media/'+species.slug+'/icon.webp',dist)),species.slug+' icon');
 for(const variant of species.variants){
  for(const view of views)assert(fs.existsSync(new URL('pokevox-media/'+species.slug+'/'+variant.key+'-'+view+'.webp',dist)),species.slug+' '+variant.key+' '+view);
 }
 for(const clip of species.animations)assert(fs.existsSync(new URL('pokevox-media/'+clip.media+'.webp',dist)),clip.id);
}
for(const file of files.filter(f=>f.parentPath.includes('pokevox-media')))assert(file.name.endsWith('.webp'),'Only rendered media can be included in the public wiki');
for(const release of manifest.releases)if(!release.revoked)assert(verifiedRelease(release),'Invalid release '+release.version);
const seen=new Set();
for(const release of manifest.releases){
 const id=[release.version,release.os,release.arch,release.filename].join(':');
 assert(!seen.has(id),'Duplicate download '+id);
 seen.add(id);
}
for(const url of [site.github,site.curseforge,site.contact,...Object.values(site.socials),...site.supportLinks.map(item=>item.url)]){
 const u=new URL(url);assert(u.protocol==='https:'&&!u.username&&!u.password,'Invalid public link');
}
assert(read('_headers').includes('Content-Security-Policy:'));
assert(read('robots.txt').includes('Sitemap:'));
for(const route of allRoutes())assert(read('sitemap.xml').includes(href(route.locale,route.pageKey,route.slug)));
console.log(allRoutes().length+' localized routes, internal links, assets, SEO, ads and gradient audit OK');
