const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
 let image;
 for(const [width,locale,colorScheme] of [[390,'pl-PL','light'],[320,'en-GB','dark'],[768,'en-GB','light'],[1024,'pl-PL','dark']]){
  const p=await b.newPage({viewport:{width,height:900},locale,colorScheme,serviceWorkers:'block'});
  p.setDefaultTimeout(5000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',r=>{
   const u=new URL(r.request().url());if(u.host!=='localhost')return r.abort();
   return r.fulfill({path:path.join(__dirname,'../../app',u.pathname)}).catch(()=>r.abort());
  });
  const click=s=>p.locator(s).first().click();
  const open=async()=>{await click('.gear');await click('[data-fold=class]>summary')};
  const check=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
  await p.goto('http://localhost/index.html');await p.waitForSelector('.setup');
  await check();
  if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/setup'+width+'.png'});
  if(!image){
    await p.locator('.setup select').selectOption('en');
    await p.getByText('Continue without an account').click();
    await p.evaluate(()=>{
      localStorage.setItem('sprawdziany-plan',JSON.stringify({v:1,hours:[],plan:[[[1,'mat','42','Teacher']],[],[],[],[]],extras:[[['16:00','private']],[],[],[],[]]}));
      localStorage.setItem('klasaup-language','pl');
    });
    await p.reload();await p.waitForSelector('.home');
    assert.equal(await p.locator('.setup').count(),0);
    await open();await click('.smart details>summary');
    await p.getByText('Podgląd przed udostępnieniem').click();
    assert(!/Teacher|private/.test(await p.locator('.smart').innerText()));
    await p.getByText('Wygeneruj kod QR').click();
    await p.waitForSelector('.smart img');
    image=Buffer.from((await p.locator('.smart img').getAttribute('src')).split(',')[1],'base64');
    await click('[data-act=settings-close].soft');
    await click('#tabbar [data-v=progress]');assert.equal(await p.locator('#main [data-act=parent-games]').count(),0);
    await click('.gear');await click('[data-fold=parent]>summary');await click('[data-act=parent-games]');
    await p.getByText('Czas gry na tym urządzeniu').waitFor();
  }else{
    await p.context().setOffline(true);
    const file={name:'qr.png',mimeType:'image/png',buffer:image};
    await p.locator('.setup input').nth(1).setInputFiles(file);
    await p.waitForSelector('.smart button.primary');await check();
    assert.equal(await p.evaluate(()=>localStorage.getItem('sprawdziany-plan')),null);
    await click('.smart button.primary');await p.waitForSelector('.plan-sec');
    await check();await open();
    await p.locator('.smart input[type=file]').nth(1).setInputFiles(file);
    await click('.smart button.primary');await p.waitForSelector('.plan-sec');
    const current=await p.evaluate(()=>JSON.parse(localStorage.getItem('sprawdziany-plan')));
    assert.deepEqual(current.plan[0],[[1,'mat','42','']]);
    await open();await p.locator('.smart input[type=file]').nth(4).setInputFiles({name:'bad.ku1',mimeType:'text/plain',buffer:Buffer.from('KU1:invalid')});
    await p.waitForFunction(()=>document.querySelector('.smart [role=status]').textContent.length>15);
    assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('sprawdziany-plan'))),current);
    if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/drawer'+width+'.png'});
    if(width===768){
      await click('.smart details>summary');
      await p.getByText('Preview before sharing').click();
      await p.getByText('Generate QR code').click();
      await p.waitForSelector('.smart img');
      await p.locator('.smart img').scrollIntoViewIfNeeded();
      image=await p.screenshot();
    }else{
      p.once('dialog',d=>d.accept());
      await p.getByText(locale==='pl-PL'?'Cofnij ostatni import':'Undo last import').click();
      await p.waitForSelector('.plan-empty');
      assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('sprawdziany-plan')).plan),[[],[],[],[],[]]);
    }
  }
  assert.deepEqual(errors,[]);console.log(width,locale,colorScheme,'OK');await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
