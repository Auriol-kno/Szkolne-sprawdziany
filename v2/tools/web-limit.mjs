// Po zbudowaniu aplikacji: node tools/web-limit.mjs
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
try{
  const page=await browser.newPage({serviceWorkers:'block'});
  page.setDefaultTimeout(6000);
  const url='https://test.invalid/app/';
  await page.route('**/*',r=>r.request().isNavigationRequest()
    ?r.fulfill({path:fileURLToPath(new URL('../../app/index.html',import.meta.url))}):r.abort());
  await page.addInitScript(()=>{
    window.now=new Date(2026,11,18,9).getTime();
    Date.now=()=>window.now;
    window.hideTab=value=>{
      Object.defineProperty(document,'hidden',{value,configurable:true});
      document.dispatchEvent(new Event('visibilitychange'));
    };
  });
  const demo=url+'?demo=1';
  await page.goto(demo);
  await page.locator('[data-v=memory]').first().click();
  await page.locator('.learn-banner').click();
  const math=page.locator('[data-act=smart-subject][data-v=math]').first();
  await math.click();
  await page.locator('[data-act=smart-select][data-v=mat-c2]').first().click();
  await page.evaluate(()=>{window.now+=300000;window.hideTab(true);window.now+=3600000;window.hideTab(false)});
  const used=()=>page.evaluate(()=>JSON.parse(localStorage['ku-web-minutes-v1']).used);
  assert.equal(await used(),300000);
  await page.evaluate(()=>{window.now+=600000;window.hideTab(false)});
  const gate=page.locator('dialog.time-gate');
  await gate.waitFor();
  await page.keyboard.press('Escape');
  assert.ok(await gate.isVisible());
  await page.goto(url);
  await gate.waitFor();
  await page.goto(demo);
  await gate.waitFor();
  await page.evaluate(()=>{window.now+=86400000;window.hideTab(false)});
  await page.locator('.home').waitFor();
  assert.equal(await used(),0);
  await page.locator('[data-v=memory]').first().click();
  if(!await page.locator('.learn-fold[open]').count())await page.locator('.learn-banner').click();
  assert.match(await math.innerText(),/Kontynuuj · Systemy zapisywania liczb/);
  console.log('OK: limit, ukrycie karty, blokada, wspólny czas, kolejny dzień i powrót do działu');
}finally{await browser.close()}
