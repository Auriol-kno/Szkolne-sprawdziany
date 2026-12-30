/* Flagami w pełnej aplikacji (podgląd): node tools/flagami-e2e.mjs [--browser webkit] [--shots katalog]
   Wcześniej: bun run build.ts --preview. Tylko syntetyczne dane. */
import http from 'node:http';
import assert from 'node:assert/strict';
import {readFile, mkdir} from 'node:fs/promises';
import {join, extname} from 'node:path';
import {createRequire} from 'node:module';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/npm-tools/node_modules/playwright'); }
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const NAME = arg('browser', 'chromium'), SHOTS = arg('shots', ''), ROOT = new URL('../dist-preview/', import.meta.url).pathname;
if (SHOTS) await mkdir(SHOTS, {recursive: true});
const T = {'.html': 'text/html; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg'};
const server = http.createServer(async (q, r) => {
  let p = new URL(q.url, 'http://x').pathname; if (p.endsWith('/')) p += 'index.html';
  try { const b = await readFile(join(ROOT, p)); r.writeHead(200, {'content-type': T[extname(p)] || 'application/octet-stream'}); r.end(b); } catch { r.writeHead(404); r.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://127.0.0.1:${server.address().port}/`, KEY = 'flagami.web.v2';
const browser = await pw[NAME].launch({executablePath: NAME === 'chromium' ? process.env.CHROMIUM_PATH : undefined});
const errors = [];
const day = "[new Date().getFullYear(),new Date().getMonth()+1,new Date().getDate()].join('-')";
async function open({seed = {}, w = 390, h = 844, url = URL0, native = false, fast = true} = {}) {
  const ctx = await browser.newContext({viewport: {width: w, height: h}, hasTouch: w < 900, locale: 'pl-PL', serviceWorkers: 'block'});
  await ctx.addInitScript(({seed, native, fast}) => {
    if (window === top) {
      if (native) window.Capacitor = {isNativePlatform: () => true, getPlatform: () => 'ios'};
      if (!localStorage.getItem('fl-seeded')) { localStorage.setItem('klasaup-install-v1', 'old'); localStorage.setItem('fl-seeded', '1'); for (const k in seed) localStorage.setItem(k, seed[k]); }
    } else if (fast) { const t = window.setTimeout.bind(window); window.setTimeout = (f, ms, ...a) => t(f, ms === 700 || ms === 950 ? 15 : ms, ...a); }
  }, {seed, native, fast});
  const page = await ctx.newPage(); page.setDefaultTimeout(6000);
  page.requests = [];
  page.on('request', r => page.requests.push([r.url(), r.frame() !== page.mainFrame()]));
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(url);
  await page.locator('.home, .play-closed, dialog.time-gate').first().waitFor();
  return page;
}
async function games(page) { await page.locator('.home [data-v=games]').first().click(); await page.locator('.ent-row').first().waitFor(); }
async function game(page) {
  if (!await page.locator('.flagami-frame').count()) { if (!await page.locator('.flagami-entry').count()) await games(page); await page.locator('.flagami-entry').first().click(); }
  await page.locator('.flagami-frame').waitFor();
  const f = await (await page.locator('.flagami-frame').elementHandle()).contentFrame();
  await f.waitForFunction("typeof g!=='undefined'&&document.querySelector('[data-a=start]')");
  return f;
}
const tap = (f, a) => f.evaluate(a => { const b = document.querySelector(`[data-a="${a}"]`); if (!b || b.disabled) throw Error('brak ' + a); b.click(); }, a);
const saved = p => p.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
const step = async (name, fn) => { await fn(); console.log('✓ ' + name); };
/* rozdanie do końca: pary zbiera `owner`, w quizie `right` trafień gracza i `bot` trafień Aero */
async function finish(f, owner, right, bot) {
  await f.evaluate(async owner => {
    while (g.stage === 'board') {
      clearTimeout(job); const ks = [...new Set(g.deck)].filter(k => !(k in g.taken)); const k = ks[0];
      g.turn = owner === 2 ? ks.length % 2 : owner; g.opened = []; openCard(g, g.deck.indexOf(k)); openCard(g, g.deck.lastIndexOf(k)); settle(g);
    } save(); play();
  }, owner);
  for (let i = 0; i < 5; i++) await tap(f, 'next');
  for (let i = 0; i < 5; i++) {
    await f.evaluate(([me, aero]) => { const q = byQ[g.pending.id]; g.pending.bot = aero ? q.answer : q.wrong[0]; document.querySelectorAll('.answers button')[g.pending.choices.indexOf(me ? q.answer : q.wrong[0])].click(); }, [i < right, i < bot]);
    await tap(f, 'continue');
  }
  return f.evaluate(() => ({me: points(g, 0), aero: points(g, 1), ok: correct(g), unlocked: progress.unlocked, head: root.querySelector('h2').textContent, card: document.querySelector('canvas').dataset.k, last: g.last, adv: !!document.querySelector('[data-a=advance]')}));
}

await step('kafel, wejście, wznowienie tego samego rozdania, powrót', async () => {
  const other = JSON.stringify({v: 1, done: {a: {p: 1, m: 1, d: 1}}});
  const p = await open({seed: {'sprawdziany-konstelacja': other}});
  await games(p); assert.match(await p.locator('.flagami-entry').innerText(), /Flagami\s+50 krajów · Memory i quiz/);
  if (SHOTS) await p.screenshot({path: SHOTS + '/kafel.png', fullPage: true});
  let f = await game(p); if (SHOTS) await p.screenshot({path: SHOTS + '/start.png'});
  await tap(f, 'start'); await f.locator('[data-a=flip-0]').tap(); const deck = await f.evaluate('g.deck.join()');
  if (SHOTS) { await p.waitForTimeout(500); await p.screenshot({path: SHOTS + '/plansza.png'}); }
  await p.reload(); await p.locator('.home').waitFor(); f = await game(p); await tap(f, 'start');
  assert.equal(await f.evaluate('g.deck.join()'), deck); assert.deepEqual(await f.evaluate('g.opened'), [0]);
  await p.locator('#back').click(); await p.locator('.flagami-entry').first().waitFor();
  assert.equal((await saved(p)).g.deck.join(), deck);
  const spent = () => p.evaluate(() => localStorage.getItem('flagami-spent')); const s = await spent(); await p.waitForTimeout(1300); assert.equal(await spent(), s, 'czas nalicza się po wyjściu');
  f = await game(p); await f.locator('[data-a=exit]').click(); await p.locator('.flagami-entry').first().waitFor();
  assert.equal(await p.evaluate(() => localStorage.getItem('sprawdziany-konstelacja')), other);
  assert.deepEqual(p.requests.filter(([u, sub]) => sub && /^https?:/.test(u)), []);
  await p.context().close();
});
await step('limit rodzica: 0 blokuje, koniec czasu w pytaniu zapisuje, odpowiedź Aero bez zmian', async () => {
  let p = await open({seed: {'flagami-minutes': '0'}});
  await games(p); await p.locator('.flagami-entry').first().click(); await p.locator('.play-closed').waitFor(); assert.equal(await p.locator('.flagami-frame').count(), 0);
  await p.evaluate(() => localStorage.setItem('flagami-minutes', '5'));
  await p.locator('.play-closed button').click(); let f = await game(p); assert.match(await p.locator('.play-clock').innerText(), /Pozostało/);
  await tap(f, 'start');
  await f.evaluate(() => { for (const k of new Set(g.deck)) g.taken[k] = 0; g.last = [g.deck[0], null]; g.stage = 'review'; save(); play(); });
  for (let i = 0; i < 5; i++) await tap(f, 'next');
  await p.waitForTimeout(700); const before = await f.evaluate('JSON.stringify([g.pending.id,g.pending.choices,g.pending.bot])');
  await p.evaluate(d => localStorage.setItem('flagami-spent', JSON.stringify({day: eval(d), used: 299900})), day);
  await p.locator('.play-closed').waitFor();
  const s = (await saved(p)).g; assert.equal(s.stage, 'ask'); assert.ok(s.pending.ms < 30000 && s.pending.ms > 20000);
  await p.evaluate(() => localStorage.setItem('flagami-minutes', '60'));
  await p.locator('.play-closed button').click(); f = await game(p); await tap(f, 'start');
  assert.equal(await f.evaluate('JSON.stringify([g.pending.id,g.pending.choices,g.pending.bot])'), before);
  await p.context().close();
});
await step('limit web w trakcie pytania: zapis, zły kod, kod 00000, wznowienie, bez limitu do północy', async () => {
  const p = await open(); let f = await game(p); await tap(f, 'start');
  await f.evaluate(() => { for (const k of new Set(g.deck)) g.taken[k] = 0; g.last = [g.deck[0], null]; g.stage = 'review'; save(); play(); });
  for (let i = 0; i < 5; i++) await tap(f, 'next');
  const before = await f.evaluate('JSON.stringify([g.pending.id,g.pending.bot])');
  await p.evaluate(() => { const d = new Date(); localStorage.setItem('ku-web-minutes-v1', JSON.stringify({day: new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(), used: 899900, until: Date.now()})); });
  const gate = p.locator('dialog.time-gate'); await gate.waitFor(); if (SHOTS) await p.screenshot({path: SHOTS + '/blokada.png'});
  const ms = (await saved(p)).g.pending.ms; await p.waitForTimeout(1200); assert.equal((await saved(p)).g.pending.ms, ms, 'quiz biegnie pod blokadą');
  await gate.locator('input').fill('12345'); await gate.locator('button').click(); assert.match(await gate.innerText(), /Nieprawidłowy kod/);
  await gate.locator('input').fill('00000'); await gate.locator('button').click(); await gate.waitFor({state: 'detached'});
  f = await game(p); await tap(f, 'start'); assert.equal(await f.evaluate('JSON.stringify([g.pending.id,g.pending.bot])'), before);
  await p.reload(); await p.locator('.home').waitFor(); assert.equal(await gate.count(), 0); assert.match(await p.locator('.ku-clock').innerText(), /bez limitu/);
  await p.context().close();
});
await step('przegrana 2/5, remis i ostatnia para, wygrana 3/5, album, mapa, ponowna gra', async () => {
  const p = await open(); const f = await game(p); await tap(f, 'start');
  let r = await finish(f, 1, 2, 5); assert.match(r.head, /Wygrywa Aero · Quiz 2\/5/); assert.equal(r.adv, false); assert.equal(r.unlocked, 1); assert.equal(r.card, r.last[1]);
  await tap(f, 'repeat'); r = await finish(f, 2, 2, 2); assert.equal(r.me, r.aero); assert.match(r.head, /Remis/); assert.equal(r.card, r.last[0]);
  await tap(f, 'repeat'); r = await finish(f, 1, 3, 5); assert.match(r.head, /Wygrywa Aero · Quiz 3\/5/); assert.equal(r.unlocked, 2, 'zaliczenie quizu niezależne od pojedynku'); assert.equal(r.adv, true);
  if (SHOTS) { await p.waitForTimeout(400); await p.screenshot({path: SHOTS + '/wynik.png'}); }
  await tap(f, 'scale'); assert.equal(await f.evaluate('world'), true); await tap(f, 'album'); if (SHOTS) await p.screenshot({path: SHOTS + '/album.png'});
  await tap(f, 'return'); assert.equal(await f.evaluate('screen'), 'result');
  await tap(f, 'advance'); assert.equal(await f.evaluate('g.n'), 2);
  await p.context().close();
});
await step('10 etapów do końca kampanii, album 50/50, trwały zapis', async () => {
  const p = await open(); let f = await game(p); await tap(f, 'start');
  for (let n = 1; n <= 10; n++) { const r = await finish(f, 0, 5, 1); if (n < 10) await tap(f, 'advance'); else assert.equal(r.adv, false); }
  assert.match(await f.evaluate('root.innerText'), /KAMPANIA UKOŃCZONA/); await tap(f, 'repeat'); assert.equal(await f.evaluate('g.n'), 10);
  await p.reload(); await p.locator('.home').waitFor(); f = await game(p); assert.deepEqual(await f.evaluate('[progress.unlocked,progress.album.length,progress.best[10]]'), [10, 50, 5]);
  await p.context().close();
});
await step('profil zwykły i demo mają osobne zapisy; uszkodzony zapis zostaje nienaruszony', async () => {
  const bad = '{"version":2,"unlocked":1,"album":[],"g":{"n":1}}';
  const p = await open({seed: {[KEY]: JSON.stringify({version: 2, unlocked: 4, runs: {}, best: {1: 5, 2: 4, 3: 3}, album: ['pl'], g: null})}});
  await p.goto(URL0 + '?demo=1'); await p.locator('.home').waitFor(); let f = await game(p); assert.deepEqual(await f.evaluate('[progress.unlocked,progress.album.length]'), [1, 0]);
  await tap(f, 'start'); assert.equal((await saved(p)).unlocked, 4); assert.ok(await p.evaluate(k => localStorage.getItem('ku-demo:' + k), KEY));
  await p.goto(URL0); await p.locator('.home').waitFor(); f = await game(p); assert.deepEqual(await f.evaluate('[progress.unlocked,progress.album]'), [4, ['pl']]);
  await p.locator('#back').click(); await p.evaluate(([k, b]) => localStorage.setItem(k, b), [KEY, bad]); f = await game(p); await tap(f, 'start'); await p.locator('#back').click();
  assert.equal(await p.evaluate(k => localStorage.getItem(k), KEY), bad);
  await p.context().close();
});
await step('klawiatura i naturalne tempo: tura gracza, ruch Aero', async () => {
  const p = await open({w: 1280, h: 800, fast: false}); const f = await game(p); if (SHOTS) await p.screenshot({path: SHOTS + '/komputer.png'});
  await f.locator('[data-a=start]').focus(); await p.keyboard.press('Enter');
  await f.locator('[data-a=flip-0]').focus(); await p.keyboard.press('Space');
  const i = await f.evaluate('g.deck.findIndex(k=>k!==g.deck[0])'); await f.locator(`[data-a=flip-${i}]`).focus(); await p.keyboard.press('Enter');
  await f.waitForFunction('g.turn===1'); await f.waitForFunction('g.moves>=2'); if (SHOTS) await p.screenshot({path: SHOTS + '/komputer-plansza.png'});
  await p.context().close();
});
await step('szerokości 320–1024 bez przewijania w bok; aplikacja natywna bez kafla', async () => {
  for (const [w, h] of [[320, 568], [390, 844], [844, 390], [1024, 768]]) {
    const p = await open({w, h}); const f = await game(p);
    const over = async n => assert.ok(await f.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1) && await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${n} ${w}px`);
    await over('start'); await tap(f, 'start'); await over('plansza'); if (SHOTS) { await p.waitForTimeout(300); await p.screenshot({path: `${SHOTS}/w${w}.png`}); }
    await p.context().close();
  }
  const p = await open({native: true}); await games(p); assert.equal(await p.locator('.flagami-entry').count(), 0); assert.ok(await p.locator('.kst-entry').count()); await p.context().close();
});
assert.deepEqual(errors, []);
const p = await open(); await games(p); const t0 = Date.now(); await game(p); console.log('otwarcie gry:', Date.now() - t0, 'ms');
await browser.close(); server.close(); console.log('OK', NAME);
