// Po zbudowaniu aplikacji: node tools/smart-subjects.mjs
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
try {
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  await page.addInitScript(()=>localStorage.setItem('klasaup-install-v1','old'));
  await page.goto(new URL('../../app/index.html',import.meta.url).href);
  const click=(a,v)=>page.locator('[data-act="'+a+'"]'+(v?'[data-v="'+v+'"]':'')).first().click();
  await page.locator('[data-v=memory]').first().click();
  assert.equal(await page.locator('.learn-banner.lb-5').count(),1);
  await page.locator('.learn-banner').click();
  await click('smart-subject','math');
  await click('smart-select','mat-c2');
  await page.locator('.sm-map summary').click();
  assert.equal(await page.locator('.sm-item').count(),10);
  for(const look of ['obecny','klasaup','komiks','aqua','sumie','zeszyt','czysty']){
    for(const mode of ['light','dark']){
      await page.evaluate(([look,mode])=>{
        Object.assign(document.documentElement.dataset,{look,scheme:mode,theme:mode});
      },[look,mode]);
      for(const width of [320,375,440]){
        await page.setViewportSize({width,height:840});
        const failures=await page.locator('.sm-item').evaluateAll(rows=>rows.filter(row=>{
          const name=row.querySelector('.sm-topic span:last-child');
          const a=name.getBoundingClientRect(),b=row.lastElementChild.getBoundingClientRect();
          return a.width<130 || (a.right>b.left+1 && a.bottom>b.top+1) || b.right>innerWidth || name.scrollWidth>name.clientWidth+1;
        }).map(row=>row.innerText));
        assert.deepEqual(failures,[],[look,mode,width].join('/'));
      }
    }
  }
  await click('smart-closed');
  for(const id of ['english','hist','przyroda','polski']){
    await click('smart-subject',id);
    await click('smart-select');
    await click('smart-next');
    assert.ok([2,3].includes(await page.locator('.task').count()));
    await click('hand');await click('handok');
    await page.locator('.sq-res [data-act=back]').click();
    assert.match(await page.locator('.smart').innerText(),/Diagnoza/);
    await click('smart-next');
    assert.match(await page.locator('#main').innerText(),/Najpierw przykład/);
    await page.locator('#back').click();
    await click('smart-mock');
    await click('hand');await click('handok');
    await page.locator('.sq-res [data-act=back]').click();
    assert.match(await page.locator('.smart').innerText(),/Ostatnia próba/);
    await click('smart-closed');
  }
  await page.locator('[data-home-fold=mem-games] > summary').click();
  const panel=page.locator('details.ogarniacz');
  assert.equal(await panel.locator('.og-icons svg').count(),5);
  assert.equal(await panel.locator('.subject-choices').isVisible(),false);
  await panel.locator('summary').click();
  assert.ok(await panel.locator('.subject-choices').isVisible());
  for(const id of ['math','english','hist','przyroda','polski']){
    await click('games-open',id);
    assert.ok(await page.locator('.sg-dz').count()>0);
    assert.ok(await panel.locator('.sg-sec').isVisible());
    await panel.locator('summary').click();
    assert.equal(await panel.locator('.sg-sec').isVisible(),false);
    await panel.locator('summary').click();
    await page.locator('#back').click();
  }
  assert.deepEqual(errors,[]);
  console.log('42 layouts, 4 subject flows, 5 game lists OK');
} finally { await browser.close(); }
