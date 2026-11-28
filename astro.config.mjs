import { defineConfig } from 'astro/config';
import { writeFile } from 'node:fs/promises';
import { cloudflareHeaders } from './src/data/headers.mjs';
const site = process.env.SITE_URL || 'https://kaweduh-portfolio.pages.dev';
export default defineConfig({
 site, output:'static',trailingSlash:'always',build:{inlineStylesheets:'never'},
 integrations:[{name:'cloudflare-pages-headers',hooks:{
  'astro:build:done':async({dir})=>writeFile(new URL('_headers',dir),cloudflareHeaders()),
 }}],
});