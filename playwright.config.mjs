import { defineConfig } from '@playwright/test';
export default defineConfig({
 testDir:'./qa',testMatch:'*.spec.mjs',workers:3,reporter:'list',timeout:100000,
 use:{baseURL:'http://127.0.0.1:4321',channel:process.env.SITE_BROWSER||'msedge',headless:true,locale:'pt-BR'},
 webServer:{command:'npm run preview -- --host 127.0.0.1',url:'http://127.0.0.1:4321',reuseExistingServer:!process.env.CI,timeout:30000}
});