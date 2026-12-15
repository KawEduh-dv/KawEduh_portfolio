import { defineConfig } from 'astro/config';
import { copyFile, writeFile } from 'node:fs/promises';
import { cloudflareHeaders } from './src/data/headers.mjs';
import { locales } from './src/data/i18n.mjs';
const site = process.env.SITE_URL || 'https://kaweduh-portfolio.pages.dev';
export default defineConfig({
 site, output:'static',trailingSlash:'always',build:{inlineStylesheets:'never'},
 integrations:[{name:'cloudflare-pages-headers',hooks:{
  'astro:build:done':async({dir})=>{
   await Promise.all([
    writeFile(new URL('_headers',dir),cloudflareHeaders()),
    ...locales.filter(locale=>locale!=='pt-br').map(locale=>copyFile(new URL(locale+'/404/index.html',dir),new URL(locale+'/404.html',dir))),
   ]);
  },
 }}],
});