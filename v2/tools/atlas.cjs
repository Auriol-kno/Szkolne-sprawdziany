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
 const topics=JSON.parse(require('node:child_process').execFileSync('bun',['-e',"import {topics} from './src/core/atlas';console.log(JSON.stringify(topics))"],{cwd:path.join(__dirname,'..'),encoding:'utf8'}))
 const key='sprawdziany-konstelacja'
 await p.evaluate(([key,ids])=>localStorage.setItem(key,JSON.stringify({v:1,done:Object.fromEntries(ids.map(id=>[id,{d:1,p:4,m:5}]))})),[key,topics.slice(0,75).map(t=>t.id)])
 await p.tap('[data-act=home-go][data-v=games]');await p.tap('[data-act=konst]')
 const btn=(name)=>p.getByRole('button',{name}).first()
 await btn(/Misja dnia/).tap()
 await p.waitForSelector('#node-atlas-math1')
 const fits=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
 await fits()
 const exact=name=>p.locator('.atlas').getByRole('button',{name,exact:true}).first()
 for(const [a,b] of topics[75].pairs){
  if(await p.locator('#node-atlas-math1').count())await p.tap('#node-atlas-math1')
  await exact(a).tap()
  if(a===topics[75].pairs[0][0])await exact(topics[75].pairs[1][1]).tap()
  await exact(b).tap()
 }
 await exact('Sprawdź').waitFor()
 assert.equal(await p.evaluate(k=>Object.keys(JSON.parse(localStorage.getItem(k)).done).length,key),75)
 for(let i=0;i<3;i++){
  const q=await p.locator('.atlas h2').innerText()
  await exact(topics[75].pairs.find(x=>x[1]===q)[0]).tap()
  await exact('Sprawdź').tap()
 }
 await exact('Wróć do mapy').tap()
 await p.waitForSelector('#node-atlas-math6')
 assert.equal(await p.evaluate(k=>Object.keys(JSON.parse(localStorage.getItem(k)).done).length,key),76)
 await btn(/Specjalista/).tap()
 await btn(/Astronomia/).tap()
 await p.tap('#node-atlas-astro1')
 for(const [a,b] of topics.find(t=>t.id==='atlas-astro1').pairs){await exact(a).tap();await exact(b).tap()}
 await exact('Otwórz planetarium').tap()
 await p.waitForSelector('.luna')
 await fits()
 assert.deepEqual(errors,[])
 console.log('OK · 75 → 77, poziom 2, astronomia, planetarium')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
