const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const path=require('node:path')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH})
 try{
 const p=await b.newPage({viewport:{width:375,height:812},hasTouch:true,isMobile:true,serviceWorkers:'block'})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 p.setDefaultTimeout(4500)
 await p.route('**/*',r=>{
  const u=new URL(r.request().url())
  if(u.host!=='localhost'||!u.pathname.startsWith('/app/'))return r.abort()
  return r.fulfill({path:path.join(__dirname,'../..',u.pathname)}).catch(()=>r.abort())
 })
 await p.goto('http://localhost/app/index.html')
 await p.locator('.setup select').selectOption('pl'); await p.getByText('Rozpocznij bez konta').click()
 const markers={gramma:'.ink-book',kurier:'.post-town',adv:'.adv-isle',signal:'.radar',obw:'.lab-core',chrono:'#chrono-frame'}
 for(const width of [320,390]){
 await p.setViewportSize({width,height:width===320?640:844})
 await p.emulateMedia({reducedMotion:width===320?'reduce':'no-preference'})
 for (let a of ['gramma','kurier','adv','signal','obw','chrono']){
 await p.reload()
 await p.tap('[data-act=home-go][data-v=games]')
 await p.tap('[data-act='+(a==='kurier'?'gramma':a)+']')
 if(a==='kurier')await p.tap('.deliveryStart')
 await p.locator(markers[a]).first().waitFor({state:'attached'})
 if(['gramma','kurier','adv'].includes(a)){
   await p.evaluate(async()=>{const image=new Image();image.src='./chrono/realms.webp';await image.decode()})
 }
 if(a==='chrono')await p.frameLocator('#chrono-frame').locator('article[data-view=intro]').waitFor()
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width,a)
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+a+width+'.png'})
 }
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
