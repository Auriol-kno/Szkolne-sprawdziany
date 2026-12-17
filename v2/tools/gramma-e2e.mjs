// Uruchom po kompilacji, w v2. Test izolowany od usług sieciowych.
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const html = await readFile('../app/index.html','utf8');
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
try {
  for (const scheme of ['light','dark']) {
    const page = await browser.newPage({viewport:{width:scheme==='light'?320:390,height:810},colorScheme:scheme,serviceWorkers:'block'});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.setDefaultTimeout(4500);
    await page.route('**/*', route => {
      const req = route.request(), url = new URL(req.url());
      if (req.isNavigationRequest()) return route.fulfill({contentType:'text/html',body:html});
      const json = url.pathname === '/auth/v1/token' ?
        (req.postDataJSON().password === 'test-only' ? {access_token:'mock',refresh_token:'mock',user:{id:'parent',email:'parent@example.invalid'}} : {}) :
        url.pathname === '/rest/v1/family_members' ? [{role:url.searchParams.get('user_id')==='eq.parent'?'owner':'child'}] : null;
      if (json) return route.fulfill({json,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'GET,POST,OPTIONS'}});
      return route.abort();
    });
    await page.goto('http://localhost/app/');
    await page.locator('.setup select').selectOption('pl'); await page.getByText('Rozpocznij bez konta').click();
    await page.click('[data-act="home-go"][data-v="games"]');
    await page.click('[data-act="gramma"]');
    await page.click('.gr-nauka');
    await page.getByRole('searchbox').fill('Wielki test');
    await page.click('.gr-row');
    await page.getByText('Ćwicz to',{exact:false}).last().click();
    const card = page.locator('.gr-play');
    await card.waitFor();
    assert.equal(await page.locator('html').getAttribute('data-scheme'),scheme);
    const button = page.getByRole('button',{name:'Sprawdź',exact:true});
    assert(await button.isDisabled());
    const contrast = await button.evaluate(b=>{
      const lum = c => c.match(/\d+/g).slice(0,3).reduce((a,v,i)=>{
        const x=+v/255;
        return a+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
      },0);
      const s=getComputedStyle(b), a=lum(s.color), d=lum(s.backgroundColor);
      return s.opacity==='1' && b.offsetHeight>=44 ? (Math.max(a,d)+.05)/(Math.min(a,d)+.05) : 0;
    });
    assert(contrast>=4.5);
    assert.match(await card.ariaSnapshot(),/Postęp rundy/);
    // Opcjonalny pakiet przeglądarkowy Guidepup z eksportem window.reader.
    if(process.env.SCREEN_READER) {
      await page.addScriptTag({path:process.env.SCREEN_READER});
      const words=await page.evaluate(async () => {
        const v=window.reader;
        await v.start({container:document.querySelector('.gr-play')});
        for(let i=0;i<80 && await v.lastSpokenPhrase()!=='end of document';i++) await v.next();
        const log=await v.spokenPhraseLog(); await v.stop(); return log.join(' ');
      });
      assert.match(words,/Zadanie 1 z 10/);
      assert.match(words,/Sprawdź, disabled/);
    }
    for(let i=0;i<10;i++) {
      if(await card.locator('input').count()) await card.locator('input').fill('próba');
      else {
        if(await card.locator('.gr-w').count()) await card.locator('.gr-w').first().click();
        await card.locator('.gr-opt').first().click();
      }
      await button.click();
      await card.getByRole('status').waitFor();
      await card.getByRole('button',{name:/Dalej|Zakończ/}).click();
    }
    await page.locator('.gr-sum').waitFor();
    await page.click('#tabbar [data-v="progress"]');
    await page.click('.gear'); await page.click('[data-fold=parent] summary');
    await page.click('[data-act="parent-games"]');
    await page.getByText('Nowy cykl nauki (cały moduł)').click();
    await page.getByText(/Ta czynność wymaga połączenia/).waitFor();
    await page.getByText('Anuluj',{exact:true}).click();
    await page.evaluate(()=>{
      localStorage.setItem('klasaup-sync-auth',JSON.stringify({user:'child',access:'device',anon:true,exp:Date.now()+60000}));
      localStorage.setItem('klasaup-sync-meta',JSON.stringify({fam:'f',role:'child'}));
      localStorage.setItem('sprawdziany-konstelacja',JSON.stringify({v:1,done:{a:{p:1,m:1,d:1}}}));
    });
    const cycle = () => page.evaluate(()=>JSON.parse(localStorage.getItem('sprawdziany-gramma')).cycle);
    await page.getByText('Nowy cykl nauki (cały moduł)').click();
    const confirm = async pw => {
      await page.getByLabel('E-mail rodzica',{exact:true}).fill('parent@example.invalid');
      await page.getByLabel('Hasło rodzica',{exact:true}).fill(pw);
      await page.locator('.parent-confirm .primary').click();
    };
    await confirm('bad');
    await page.getByText(/Nie potwierdzono/).waitFor();
    assert.equal(await cycle(),1);
    await confirm('test-only');
    await page.getByText('Archiwum',{exact:true}).waitFor();
    assert.equal(await cycle(),2);
    await page.getByRole('button',{name:'Konstelacja',exact:true}).click();
    await confirm('test-only');
    await page.getByText(/wyniki przeniesione/).waitFor();
    await page.getByLabel("Minuty dziennie").fill("15"); await page.getByText("Ustaw limit",{exact:true}).click();
    await confirm("bad"); await page.getByText(/Nie potwierdzono/).waitFor();
    assert.equal(await page.evaluate(()=>localStorage.getItem("chrono-minutes")),null);
    await confirm("test-only"); await page.getByText(/Zapisano limit/).waitFor();
    assert.equal(await page.evaluate(()=>localStorage.getItem("chrono-minutes")),"15");
    assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('klasaup-sync-auth')).user),'child');
    assert.deepEqual(errors,[]);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    console.log(scheme, 'OK, kontrast',contrast.toFixed(2));
    await page.close();
  }
} finally { await browser.close(); }
