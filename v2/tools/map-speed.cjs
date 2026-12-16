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
 await p.evaluate(([key,ids])=>localStorage.setItem(key,JSON.stringify({v:1,done:Object.fromEntries(ids.map(id=>[id,{d:1,p:4,m:5}]))})),[key,topics.map(t=>t.id)])
 await p.tap('[data-act=home-go][data-v=games]');await p.tap('[data-act=konst]')
 const map=p.locator('.kst-map')
 await p.getByRole('button',{name:'Cała mapa'}).tap()
 await p.waitForTimeout(600)
 await map.scrollIntoViewIfNeeded()
 const result=await map.evaluate(async el=>{
 const rect=el.getBoundingClientRect()
 const send=(type,x)=>el.dispatchEvent(new PointerEvent(type,{bubbles:true,clientX:rect.left+x,clientY:rect.top+150,pointerId:100}))
 const frame=()=>new Promise(r=>requestAnimationFrame(r))
 const times=[]
 await frame()
 // Real touch is exercised separately. Disable capture for synthetic events.
 el.setPointerCapture=()=>{}
 send('pointerdown',100)
 for(let i=0;i<61;i++){send('pointermove',100+Math.sin(i/9)*80);times.push(await frame())}
 send('pointerup',100)
 return {ms:Math.round(times[60]-times[0]),nodes:el.querySelectorAll('*').length}
 })
 await p.waitForTimeout(1350)
 const camera=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('level4-map-view-v1')))
 const before=await camera()
 assert.ok(before.z<.05&&Math.abs(before.x)>10)
 await p.reload()
 await p.tap('[data-act=home-go][data-v=games]');await p.tap('[data-act=konst]')
 await p.waitForTimeout(450)
 assert.equal(await map.count(),1)
 await p.getByRole('button',{name:'Przybliż',exact:true}).tap()
 await p.waitForTimeout(800)
 const after=await camera()
 const cdp=await p.context().newCDPSession(p)
 const touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points.map((x,i)=>({x,y:430,id:i}))})
 await touch('touchStart',[140,230])
 for(let i=1;i<=5;i++)await touch('touchMove',[140-12*i,230+12*i])
 await touch('touchEnd',[])
 await p.waitForTimeout(500)
 assert.ok((await camera()).z>after.z*1.7)
 assert.ok(Math.abs(after.x-before.x)<1&&after.z>before.z)
 assert.equal(await p.evaluate(k=>Object.keys(JSON.parse(localStorage.getItem(k)).done).length,key),1000)
 console.log(result,errors)
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
