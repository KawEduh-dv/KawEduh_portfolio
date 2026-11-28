const fs=require('node:fs');
const path=require('node:path');
const { chromium }=require(process.env.SITE_PLAYWRIGHT || 'playwright');
const entries=require('./references.json');
const out=path.join(__dirname,'evidence','references');
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 const selected=new Set([0,1,2,3,8,9,10,14,15,20,24,26]);
 const results=[];
 const queue=entries.map((row,index)=>({row,index}));
 await Promise.all(Array.from({length:7},async()=>{
 const page=await browser.newPage();
 for(let item; item=queue.shift();){
  const {row,index}=item; const [,name,url]=row; const result={index,name,url,shots:[]};
  try{
   await page.setViewportSize({width:1440,height:900});
   const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:17000});
   result.status=response?.status(); result.final=page.url();
   const headings=await page.locator('h1,h2,h3').allTextContents(); result.headings=headings.map(x=>x.trim().replace(/\s+/g,' ')).filter(Boolean).slice(0,11);
   result.title=await page.title();
   if(selected.has(index)&&result.status<400){
    for(const [width,height] of [[1440,900],[390,844]]){
     await page.setViewportSize({width,height});
     const shot=String(index+1).padStart(2,'0')+'-'+width+'.png';
     await page.screenshot({path:path.join(out,shot),timeout:12000,animations:'disabled'});
     result.shots.push(shot);
    }
   }
  }catch(error){result.error=error.message.split('\n')[0];}
  results.push(result);
 }
 await page.close();
 }));
 await browser.close();
 fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(results.sort((a,b)=>a.index-b.index),null,2));
 console.log(results.length+' references, '+results.filter(r=>r.shots.length===2).length+' complete pairs');
})().catch(error=>{console.error(error);process.exitCode=1;});