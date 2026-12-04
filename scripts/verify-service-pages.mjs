import puppeteer from '../.tools/performance/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import {spawn} from 'node:child_process';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import sharp from 'sharp';

const baseline=process.argv.includes('--baseline');
const directory=process.argv.find(arg=>arg.startsWith('--directory='))?.slice(12)??'.cache/qa/service-design';
const hotWaterOnly=process.argv.includes('--hot-water-only');
const category=process.argv.find(arg=>arg.startsWith('--category='))?.slice(11)??(hotWaterOnly?'hot-water':undefined);
const imageFormat=process.argv.find(arg=>arg.startsWith('--image-format='))?.slice(15);
const allInner=process.argv.includes('--all-inner');
await mkdir(directory,{recursive:true});
const allPages=JSON.parse(await readFile('src/lib/content/document-pages.json','utf8')).pages;
const focused=process.argv.find(arg=>arg.startsWith('--pages='))?.slice(8).split(',');
const pages=focused?allPages.filter(page=>focused.includes(page.slug||'home')):allPages;
const serviceGroups=['plumbing','hot-water','gas','maintenance'];
const server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port','3116'],{stdio:'ignore',windowsHide:true});
const hash=value=>createHash('sha256').update(value).digest('hex');
let browser;
const results=[];
const homeVisualComparisons=[];
try {
 for(let i=0;i<80;i++){try{if((await fetch('http://127.0.0.1:3116/')).ok)break;}catch{/* Wait for the owned loopback server. */}await new Promise(r=>setTimeout(r,250));}
 browser=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,userDataDir:`${directory}/browser`,args:['--no-first-run','--disable-background-networking','--disable-gpu','--force-color-profile=srgb']});
 const errors=[];
 for(const page of pages){
  const service=serviceGroups.includes(page.group);
  for(const width of baseline?[390,768,1440]:allInner?(page.slug?[320,390,768,1024,1440]:[390,768,1440]):category?(page.group===category?[320,390,768,1024,1280,1440]:[390,768,1440]):service?[320,390,768,1440]:[390,768,1440]){
   const context=await browser.createBrowserContext();
   const tab=await context.newPage();
   await tab.setCacheEnabled(false);
   await tab.setRequestInterception(true);
   tab.on('request',request=>{
    if(!request.url().startsWith('http://127.0.0.1:3116')&&!request.url().startsWith('data:'))return request.abort();
    return imageFormat==='webp'&&request.resourceType()==='image'?request.continue({headers:{...request.headers(),accept:'image/webp'}}):request.continue();
   });
   tab.on('pageerror',e=>errors.push(e.message));
   await tab.setViewport({width,height:1000,deviceScaleFactor:1});
   const response=await tab.goto(`http://127.0.0.1:3116/${page.slug?page.slug+'/':''}`,{waitUntil:'networkidle0'});
   assert.equal(response.status(),200,page.slug);
   await tab.addStyleTag({content:'html{scroll-behavior:auto!important}main .document-section,main .quote,.site-footer{content-visibility:visible!important}'});
   await tab.evaluate(async()=>{await document.fonts.ready;for(const img of document.querySelectorAll('img[loading="lazy"]'))img.loading='eager';});
   await tab.evaluate(async()=>{await Promise.all([...document.images].map(i=>i.complete?Promise.resolve():new Promise(r=>{i.onload=r;i.onerror=r;})));});
   await tab.evaluate(async()=>{await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});
   const snapshot=await tab.evaluate(()=>({
    main:document.querySelector('main').innerHTML,
    text:document.querySelector('main').textContent,
    header:document.querySelector('header').outerHTML,
    footer:document.querySelector('footer').outerHTML,
    map:document.querySelector('.service-area-map').outerHTML,
    seo:[...document.querySelectorAll('title,meta[name="description"],meta[name="robots"],meta[property^="og:"],meta[name^="twitter:"],link[rel="canonical"],script[type="application/ld+json"]')].map(e=>e.outerHTML),
    ids:[...document.querySelectorAll('[id]')].map(e=>e.id),
    links:[...document.querySelectorAll('a[href]')].map(e=>e.getAttribute('href')),
    images:[...document.querySelectorAll('main img')].map(e=>({src:new URL(e.src).searchParams.get('url')??e.getAttribute('src'),alt:e.alt,loaded:e.complete&&e.naturalWidth>0})),
    overflow:document.documentElement.scrollWidth>innerWidth,
    layouts:[...document.querySelectorAll('[data-service-layout]')].map(e=>e.dataset.serviceLayout),
    hero:document.querySelector('[data-service-hero]')?.dataset.serviceHero,
    heroImages:[...document.querySelectorAll('main [data-service-hero] img,main .hero img,main .source-page-intro img')].map(e=>new URL(e.src).searchParams.get('url')??e.getAttribute('src')),
    geometry:[...document.querySelectorAll('main section,main section .container,main h1,main h2,main figure,main .contact-actions')].map(e=>{const r=e.getBoundingClientRect();return{x:Math.round(r.x*100)/100,y:Math.round((r.y+scrollY)*100)/100,width:Math.round(r.width*100)/100,height:Math.round(r.height*100)/100};}),
   }));
   assert.equal(snapshot.overflow,false,`${page.slug}:${width} overflow`);
   assert.ok(snapshot.images.every(i=>i.loaded),`${page.slug}:${width} image failure`);
   const file=`${directory}/${page.slug||'home'}-${width}`;
   if(baseline)await writeFile(`${file}-before.json`,JSON.stringify(snapshot,null,2));
   else {
    const before=JSON.parse(await readFile(`${directory}/${page.slug||'home'}-${[390,768,1440].includes(width)?width:width===320?390:1440}-before.json`,'utf8'));
    assert.deepEqual(snapshot.seo,before.seo,`${page.slug}:${width} SEO changed`);
    assert.equal(snapshot.header,before.header,`${page.slug}:${width} header changed`);
    assert.equal(snapshot.footer,before.footer,`${page.slug}:${width} footer changed`);
    assert.equal(snapshot.map,before.map,`${page.slug}:${width} map changed`);
    if(!page.slug){assert.equal(snapshot.main,before.main,`Home markup changed at ${width}`);}
    if(category&&page.group!==category){
     assert.equal(snapshot.main,before.main,`${page.slug||'Home'} protected markup changed`);
     assert.deepEqual(snapshot.geometry,before.geometry,`${page.slug||'Home'} protected geometry changed`);
    }
    if(page.slug&&allInner){
     const normal=s=>s.toLowerCase().replace(/\b\d+\.\s*/g,'').replace(/[^a-z0-9]/g,'');
     const text=normal(snapshot.text);
     assert.equal(await tab.$$eval('main h1',es=>es.length),1,`${page.slug} H1 count`);
     for(const id of before.ids)assert.ok(snapshot.ids.includes(id),`${page.slug} missing anchor ${id}`);
     assert.equal(new Set(snapshot.ids).size,snapshot.ids.length,`${page.slug} duplicate IDs`);
     for(const section of page.sections)for(const block of section.blocks.filter(b=>b.kind!=='action'))assert.ok(text.includes(normal(block.text)),`${page.slug} missing copy: ${block.text}`);
     assert.deepEqual(snapshot.links,before.links,`${page.slug}:${width} links changed`);
     assert.equal(await tab.$$eval('main ul',es=>es.filter(e=>!e.closest('nav')&&!e.hasAttribute('data-point-cards')).length),0,`${page.slug} unstyled point list`);
     assert.ok(await tab.$$eval('[data-point-density="compact"] p',es=>es.every(e=>{const card=e.closest('article'),style=getComputedStyle(card);return card.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)-parseFloat(style.columnGap)-card.firstElementChild.getBoundingClientRect().width>=100;})),`${page.slug}:${width} cramped hero card text`);
     if(width<768)assert.ok(await tab.$$eval('main [data-image-box]',es=>es.every(e=>e.getBoundingClientRect().width>=e.closest('.container').getBoundingClientRect().width-1)),`${page.slug}:${width} undersized mobile image box`);
     for(const section of page.sections.filter(s=>s.kind==='process'||s.kind==='faq')){
      const expected=section.kind==='process'?'home-process':'home-faq';
      assert.ok(snapshot.layouts.includes(expected),`${page.slug} missing ${expected}`);
     }
     if(width===768||width===1440){
      const columns=await tab.$$eval('[data-service-layout="home-process"] .document-process-list',es=>es.map(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length));
      assert.ok(columns.every(n=>n===(width===768?2:5)),`${page.slug} Home process responsive columns`);
     }
    }
    if(service){
     assert.equal(await tab.$$eval('main h1',es=>es.length),1,`${page.slug} H1 count`);
     assert.equal(await tab.$('.source-related'),null,`${page.slug} redundant CTA row`);
     assert.equal(await tab.$$eval('.service-page .contact-actions',e=>e.length),2,`${page.slug} CTA pairs`);
     assert.ok(await tab.$$eval('.service-page .contact-actions .button',es=>es.every(e=>e.getBoundingClientRect().height<=60)),`${page.slug}:${width} crowded action label`);
     for(const id of before.ids)assert.ok(snapshot.ids.includes(id),`${page.slug} missing anchor ${id}`);
     assert.equal(new Set(snapshot.ids).size,snapshot.ids.length,`${page.slug} duplicate IDs`);
     const normal=s=>s.toLowerCase().replace(/\b\d+\.\s*/g,'').replace(/[^a-z0-9]/g,'');
     const text=normal(snapshot.text);
     for(const s of page.sections){for(const b of s.blocks.filter(b=>b.kind!=='action'))assert.ok(text.includes(normal(b.text)),`${page.slug} missing copy: ${b.text}`);}
     assert.ok(text.includes(normal(page.heading))&&text.includes(normal(page.introduction)),`${page.slug} hero text`);
     for(const fact of page.facts)assert.ok(text.includes(normal(fact)),`${page.slug} missing fact: ${fact}`);
     if(['hot-water','gas'].includes(page.group)){
      assert.deepEqual(snapshot.links,before.links,`${page.slug}:${width} links changed`);
      const boxes=await tab.$$eval('.hot-water-page section,.gas-page section',es=>es.map(e=>{const r=e.getBoundingClientRect();return{top:r.top,bottom:r.bottom};}));
      assert.ok(boxes.every((box,i)=>!i||box.top>=boxes[i-1].bottom-1),`${page.slug}:${width} overlapping sections`);
     }
     assert.equal(snapshot.images.filter(i=>!i.src.includes('/decorations/')).length,new Set(snapshot.images.filter(i=>!i.src.includes('/decorations/')).map(i=>i.src)).size,`${page.slug} repeated image`);
     const faqs=await tab.$$('.service-faq details');
     if(faqs.length){
      await(await faqs[0].$('summary')).focus();await tab.keyboard.press('Enter');assert.equal(await faqs[0].evaluate(e=>e.open),true);
      await(await faqs[1].$('summary')).focus();await tab.keyboard.press('Enter');assert.equal(await faqs[1].evaluate(e=>e.open),true);assert.equal(await faqs[0].evaluate(e=>e.open),false);
      await tab.keyboard.press('Enter');await tab.evaluate(()=>document.activeElement.blur());
     }
    } else if(page.slug&&!allInner){
     const stripImages=s=>s.replace(/<img\b[^>]*>/g,'');
     assert.equal(stripImages(snapshot.main),stripImages(before.main),`${page.slug} unrelated markup changed`);
    }
   }
   if(!page.slug||(!baseline&&[390,1440].includes(width))){
    await tab.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    await tab.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    const screenshot=await(await tab.$('main')).screenshot({path:`${file}-${baseline?'before':'after'}.png`});
    if(!baseline&&!page.slug){
     const original=await readFile(`${file}-before.png`);
     const comparison={width,exact:hash(screenshot)===hash(original),before:hash(original),after:hash(screenshot)};
     if(!comparison.exact){
      const a=await sharp(original).ensureAlpha().raw().toBuffer({resolveWithObject:true});
      const b=await sharp(screenshot).ensureAlpha().raw().toBuffer({resolveWithObject:true});
      assert.deepEqual(a.info,b.info,'Home screenshot geometry changed');
      let changed=0,changedBeyondRounding=0,maximum=0;
      for(let i=0;i<a.data.length;i+=4){let difference=0;for(let c=0;c<3;c++)difference=Math.max(difference,Math.abs(a.data[i+c]-b.data[i+c]));if(difference)changed++;if(difference>1)changedBeyondRounding++;maximum=Math.max(maximum,difference);}
      Object.assign(comparison,{changed,changedBeyondRounding,maximum,pixels:a.info.width*a.info.height});
      // SwiftShader can round translucent SVG pixels differently across runs.
      // Allow only isolated antialiasing pixels; DOM/source equality is separate.
      assert.ok(changedBeyondRounding/(a.info.width*a.info.height)<0.00002&&maximum<=64,`Home visible pixels changed at ${width}: ${JSON.stringify(comparison)}`);
     }
     homeVisualComparisons.push(comparison);
    }
   }
   if(!baseline&&page.slug==='drainlaying-drainage'&&[390,1440].includes(width)){
    for(const layout of ['icon-image-cards','home-process','benefit-icon-cards','home-faq']){
     const sections=await tab.$$(`[data-service-layout="${layout}"]`);
     for(let index=0;index<sections.length;index++)await sections[index].screenshot({path:`${directory}/drain-${layout}-${index}-${width}.png`});
    }
   }
   results.push({slug:page.slug||'/',group:page.group,width,images:snapshot.images,layouts:snapshot.layouts,hero:snapshot.hero,heroImages:snapshot.heroImages,status:response.status()});
   await context.close();
  }
  console.log(`${baseline?'Baseline':'Verified'} ${page.slug||'Home'}`);
 }
 assert.deepEqual(errors,[]);
 if(!baseline&&!focused){
  const inventory=new Map();
  for(const r of results.filter(r=>r.width===1440))for(const i of r.images.filter(i=>!i.src.includes('/decorations/'))){const uses=inventory.get(i.src)??[];uses.push(r.slug);inventory.set(i.src,uses);}
  for(const [src,uses]of inventory)assert.ok(uses.length<=3,`${src} used ${uses.length} times`);
  const files=new Map();
  for(const [src,uses]of inventory){const digest=hash(await readFile(`public${src}`));const existing=files.get(digest)??{paths:[],uses:[]};existing.paths.push(src);existing.uses.push(...uses);files.set(digest,existing);}
  for(const image of files.values())assert.ok(image.uses.length<=3,`Identical image file used ${image.uses.length} times: ${image.paths.join(', ')}`);
  const heroes=results.filter(r=>r.width===1440&&serviceGroups.includes(r.group)).map(r=>r.images[0].src);
  assert.equal(new Set(heroes).size,31,'Hero uniqueness');
  const heroFiles=await Promise.all(heroes.map(async src=>hash(await readFile(`public${src}`))));
  assert.equal(new Set(heroFiles).size,31,'Hero image-file uniqueness');
  const heroUses=results.filter(r=>r.width===1440).flatMap(r=>r.heroImages.map(src=>({slug:r.slug,src})));
  for(const result of results.filter(r=>r.width===1440&&['hot-water','gas'].includes(r.group))){
   const digest=hash(await readFile(`public${result.images[0].src}`));
   const matches=await Promise.all(heroUses.map(async hero=>({slug:hero.slug,digest:hash(await readFile(`public${hero.src}`))})));
   assert.deepEqual(matches.filter(hero=>hero.digest===digest).map(hero=>hero.slug),[result.slug],`${result.slug} hero reused in another hero`);
  }
  await writeFile(`${directory}/image-inventory.json`,JSON.stringify(Object.fromEntries(inventory),null,2));
  await writeFile(`${directory}/image-file-inventory.json`,JSON.stringify(Object.fromEntries(files),null,2));
 }
 await writeFile(`${directory}/${baseline?focused?'baseline-focused':'baseline':focused?'verification-focused':'verification'}.json`,JSON.stringify({cases:results.length,imageFormat:imageFormat??'browser default',errors,homeVisualComparisons,results},null,2));
 console.log(JSON.stringify({cases:results.length,errors,baseline}));
} finally {await browser?.close();server.kill();}
