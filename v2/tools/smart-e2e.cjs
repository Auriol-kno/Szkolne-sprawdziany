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
  const open=async()=>{
    await click('.gear');
    await p.locator('[data-fold=syncbk] + [data-fold=class] + [data-fold=parent]').waitFor();
    await click('[data-fold=class]>summary');
  };
  const check=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
  await p.goto('http://localhost/index.html');await p.waitForSelector('.setup');
  await check();
  if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/setup'+width+'.png'});
  if(!image){

    await p.getByText('Rozpocznij bez konta').click();
    await p.evaluate(()=>{
      localStorage.setItem('sprawdziany-plan',JSON.stringify({v:1,hours:[],plan:[[[1,'mat','42','Teacher']],[],[],[],[]],extras:[[['16:00','private']],[],[],[],[]]}));
      localStorage.setItem('klasaup-language','en');
    });
    await p.reload();await p.waitForSelector('.home');
    assert.equal(await p.locator('.setup').count(),0);
    await open();
    if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/startqr.png'});
    assert.equal(await p.locator('.smart .qr-options').evaluate(el=>el.open),false);
    await p.getByText('Wygeneruj QR mojego planu').click();
    await p.waitForSelector('.smart img');
    await p.locator('.smart .ghost').click();
    await click('.smart .qr-options>summary');
    await p.getByPlaceholder('np. 4F').fill('Kl4f');
    await p.getByText('+ Wspólne zajęcia').click();
    await p.getByText('+ Wspólne zajęcia').click();
    await p.locator('.qr-club select').first().selectOption('4');
    await p.getByText('Utwórz kod z tymi opcjami').click();
    assert(!/Teacher|private/.test(await p.locator('.smart').innerText()));
    await p.getByText(/Plan klasy 4F/).first().waitFor();
    await p.waitForSelector('.smart img');
    if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/code.png'});
    image=Buffer.from((await p.locator('.smart img').getAttribute('src')).split(',')[1],'base64');
    await click('[data-act=settings-close].soft');
    await click('#tabbar [data-v=progress]');assert.equal(await p.locator('#main [data-act=parent-games]').count(),0);
    await click('.gear');await click('[data-fold=parent]>summary');await click('[data-act=parent-games]');
    await p.getByText('Czas gry na tym urządzeniu').waitFor();
  }else{
    await p.context().setOffline(true);
    const file={name:'qr.png',mimeType:'image/png',buffer:image};
    await p.locator('.setup input').nth(1).setInputFiles(file);
    await p.getByText('Potwierdź import').waitFor();await check();
    assert.equal(await p.evaluate(()=>localStorage.getItem('sprawdziany-plan')),null);
    await p.getByText('Potwierdź import').click();await p.waitForSelector('.plan-sec');
    await check();await open();
    await p.locator('.smart input[type=file]').nth(1).setInputFiles(file);
    await p.getByText('Potwierdź import').click();await p.waitForSelector('.plan-sec');
    const current=await p.evaluate(()=>JSON.parse(localStorage.getItem('sprawdziany-plan')));
    assert.deepEqual(current.plan[0],[[1,'mat','42','']]);
    await open();await click('.qr-other summary');await p.locator('.smart input[type=file]').nth(4).setInputFiles({name:'bad.ku1',mimeType:'text/plain',buffer:Buffer.from('KU1:invalid')});
    await p.waitForFunction(()=>document.querySelector('.smart [role=status]').textContent.length>15);
    assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('sprawdziany-plan'))),current);
    if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/drawer'+width+'.png'});
    if(width===768){
      await p.getByText('Wygeneruj QR mojego planu').click();
      await p.waitForSelector('.smart img');
      await p.locator('.smart img').scrollIntoViewIfNeeded();
      image=await p.screenshot();
    }else{
      p.once('dialog',d=>d.accept());
      await p.getByText('Cofnij ostatni import').click();
      await p.waitForSelector('.plan-empty');
      await open();await p.locator('.smart [data-act=plan-setup]').click();await p.waitForSelector('[data-fold=plan][open]');
      assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('sprawdziany-plan')).plan),[[],[],[],[],[]]);
    }
  }
  assert.deepEqual(errors,[]);console.log(width,locale,colorScheme,'OK');await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
