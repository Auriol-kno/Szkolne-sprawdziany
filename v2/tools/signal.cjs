const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const path=require('node:path')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH})
 try{
 const p=await b.newPage({viewport:{width:375,height:812},hasTouch:true,isMobile:true,serviceWorkers:'block'})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 p.setDefaultTimeout(4000)
 await p.route('**/*',r=>{
  const u=new URL(r.request().url())
  if(u.host!=='localhost'||!u.pathname.startsWith('/app/'))return r.abort()
  return r.fulfill({path:path.join(__dirname,'../..',u.pathname)}).catch(()=>r.abort())
 })
 const click=id=>p.locator('[data-id="'+id+'"]').first().tap()
 const open=async()=>{await p.goto('http://localhost/app/index.html');await p.tap('[data-act=home-go][data-v=games]');await p.tap('[data-act=signal]')}
 await open()
 await click('play0');await click('go');await click('long');await click('check')
 await click('short');await click('check')
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage['signal-v1']).rounds[0]),1)
 await click('pause');await click('resume');await click('home')
 await click('secret');await p.locator('#text').fill('SOS DOM');await click('send')
 assert.equal(await p.locator('.packet').innerText(),'... --- ... / -.. --- --')
 await p.locator('#text').fill('sos dom');await click('verify');await click('home')
 await open();await click('play0');await click('go')
 const tasks=JSON.parse(require('node:child_process').execFileSync('bun',['-e',"import {missions,answer} from './src/core/signal';console.log(JSON.stringify(missions.map(m=>m.tasks.map(t=>({...t,a:answer(t)})))))"],{cwd:path.join(__dirname,'..')}))
 const result=await p.evaluate(tasks=>{
  const root=document.querySelector('#signal>div').shadowRoot
  const get=id=>root.querySelector('[data-id="'+id+'"]')
  const hit=id=>{if(!get(id))throw Error(id+' '+root.querySelector('main').innerText.slice(0,120));get(id).click()}
  for(let n=0;n<45;n++){
   if(n){
    hit('play'+n)
    const dial=root.getElementById('dial')
    if(dial){hit('go');dial.value=n%8+2;dial.dispatchEvent(new Event('input',{bubbles:true}))}
    hit('go')
   }
   for(let i=n?0:1;i<tasks[n].length;i++){
    const {w,a,read,robot}=tasks[n][i]
    if(read||w===1){
     const b=[...root.querySelectorAll('#desk button')].find(b=>robot?b.textContent.includes(a==='L'?'Lewo':'Prawo'):b.textContent.toUpperCase()===a.toUpperCase())
     if(!b)throw Error('Missing answer '+n+' '+i+' '+a)
     b.click()
    }else{
     if(w===0)for(const x of a)hit(x==='.'?'short':'long')
     if(w===2)[...a].forEach((v,j)=>{if(v==='1')hit('bit'+j)})
     if(w===3)for(const d of a)hit('dot'+d)
     hit('check')
    }
    hit(i===tasks[n].length-1?'done':'next')
   }
  }
  return JSON.parse(localStorage['signal-v1']).best
 },tasks)
 assert.equal(result,45)
 await p.evaluate(()=>localStorage['signal-minutes']='0')
 await open();await p.getByText('Przerwa do jutra').waitFor()
 await click('close')
 // Wywołanie modułu w izolacji po autoryzacji, bez rzeczywistego konta.
 const snapshot=()=>p.evaluate(()=>[localStorage['signal-spent'],localStorage['signal-v1']])
 const before=await snapshot()
 const moduleCode=require('node:child_process').execFileSync('bun',['build','src/signal.ts','--target=browser'],{cwd:path.join(__dirname,'..')}).toString()
 await p.addScriptTag({type:'module',content:moduleCode+'\nwindow.SignalTest={openSignal}'})
 await p.waitForFunction(()=>window.SignalTest)
 await p.evaluate(()=>SignalTest.openSignal(true))
 await p.locator('details').last().locator('summary').tap()
 await click('play44');await click('go')
 await p.locator('#desk button').first().tap()
 await click('close')
 assert.deepEqual(await snapshot(),before)
 assert.deepEqual(errors,[])
 console.log('SIGNAL OK',result,tasks.flat().length)
 }finally{await b.close()}
})()
