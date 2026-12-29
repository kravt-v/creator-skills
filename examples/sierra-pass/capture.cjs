// Run from this directory. Requires Playwright and its Chromium browser.
const {chromium} = require(process.argv[2] || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const url = name => pathToFileURL(path.resolve(__dirname,name+'.html')).href;
const out = name => path.resolve(__dirname,'shots',name+'.jpg');
fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true});
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
 const page=await browser.newPage();
 const errors=[];
 page.on('pageerror',err=>errors.push(err.message));
 page.on('requestfailed',req=>errors.push(req.url()));
 const go=async name=>{await page.goto(url(name),{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready)};
 const shot=async name=>page.screenshot({path:out(name),type:'jpeg',quality:90});
 const dims=async()=>page.evaluate(()=>[innerWidth,document.documentElement.scrollWidth,innerHeight,document.documentElement.scrollHeight]);
 for (const [width,height] of [[1440,810],[390,844],[320,640],[768,1024],[1280,720],[2560,1080]]){
   await page.setViewportSize({width,height});
   await go('index');
   const menu=page.getByRole('button',{name:'Menu',exact:true});
   const mobile=width<=760||width/height<=.8;
   assert.equal(await menu.isVisible(), mobile);
   if(width===1440)await shot('11-landing');
   if(width===390)await shot('mobile');
   if(mobile){
    await menu.click();
    assert.equal(await page.getByRole('button',{name:'Close',exact:true}).getAttribute('aria-expanded'), 'true');
    assert(await page.getByText('Driver view',{exact:true}).isVisible());
    if(width===390)await shot('open');
    await page.keyboard.press('Escape');
    assert(await menu.isVisible());
    assert(await menu.evaluate(el=>document.activeElement===el));
    await menu.click();
   }
   await page.getByRole('link',{name:'Design notes'}).click();
   await page.waitForURL(url('style'));
   await page.evaluate(()=>document.fonts.ready);
   if(width===1440)await shot('12-style');
   let sizes=await dims();assert.equal(sizes[0],sizes[1],'style overflows at '+width);
   await page.getByRole('link',{name:/Gravel Journal/}).click();
   await page.waitForURL(url('index'));
   sizes=await dims();assert.equal(sizes[0],sizes[1],'landing overflows at '+width);
   if(mobile)await menu.click();
   await page.getByRole('link',{name:'Driver view'}).click();
   await page.waitForURL(url('hud'));
   await page.evaluate(()=>document.fonts.ready);
   sizes=await dims();assert.equal(sizes[0],sizes[1],'HUD overflows at '+width);
   if(width===1440)await shot('13-hud');
   if(width===390)await shot('hud-mobile');
   await page.getByRole('link',{name:'Back to the journal'}).click();
   await page.waitForURL(url('index'));
   console.log(width+'×'+height+' navigation, return path and widths OK');
 }
 assert.deepEqual(errors,[]);
 if(fs.existsSync(path.join(__dirname,'review.html'))){
   await page.setViewportSize({width:1440,height:810});
   await go('review');await shot('14-test');
 }
 } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
