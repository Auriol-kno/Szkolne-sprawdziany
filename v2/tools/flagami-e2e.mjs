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
const URL0 = `http://127.0.0.1:${server.address().port}/`, KEY = 'sprawdziany-flagami', DRAFT = KEY + '-draft', SCORES = KEY + '-wyniki', CONFIG = KEY + '-rodzic';
const browser = await pw[NAME].launch({executablePath: NAME === 'chromium' ? process.env.CHROMIUM_PATH : undefined});
const errors = [];
const progressOf = x => JSON.stringify({version: 3, unlocked: 1, runs: {}, best: {}, album: [], stats: {}, review: {}, names: ['', ''], ...x});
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
const saved = (p, k = KEY) => p.evaluate(k => JSON.parse(localStorage.getItem(k)), k);
const shot = async (p, n) => { if (SHOTS) { await p.waitForTimeout(450); await p.screenshot({path: `${SHOTS}/${n}.png`}); } };
const step = async (name, fn) => { await fn(); console.log('✓ ' + name); };
/* memory do końca: pary zbiera `owner` (2 = na zmianę), dalej pięć kart krajów */
async function pairs(f, owner) {
  await f.evaluate(owner => {
    clearTimeout(job);
    while (g.stage === 'board') {
      const ks = [...new Set(g.deck)].filter(k => !(k in g.taken)), k = ks[0];
      g.turn = owner === 2 ? ks.length % 2 : owner; g.opened = []; openCard(g, g.deck.indexOf(k)); openCard(g, g.deck.lastIndexOf(k)); settle(g);
    } save(); play();
  }, owner);
}
const choose = (f, ok) => f.evaluate(ok => { const q = byQ[g.pending.id]; document.querySelectorAll('.answers button')[g.pending.choices.indexOf(ok ? q.answer : q.wrong[0])].click(); }, ok);
/* runda do końca: `right` trafień gracza 1 i `other` trafień gracza 2 albo Aero */
async function finish(f, owner, right, other) {
  await pairs(f, owner);
  for (let i = 0; i < 5; i++) await tap(f, 'next');
  for (let i = 0; i < 5; i++) {
    await f.evaluate(ok => { if (g.mode === 'cpu') { const q = byQ[g.pending.id]; g.pending.bot = ok ? q.answer : q.wrong[0]; } }, i < other);
    await choose(f, i < right);
    if (await f.evaluate("g.stage==='pass'")) { await tap(f, 'ready'); await choose(f, i < other); }
    await tap(f, 'continue');
  }
  return f.evaluate(() => ({me: points(g, 0), aero: points(g, 1), ok: correct(g, 0), unlocked: progress.unlocked, head: root.querySelector('h1').textContent, card: document.querySelector('canvas').dataset.k, last: g.last, adv: !!document.querySelector('[data-a=advance]')}));
}

await step('kafel, wejście, wznowienie tego samego rozdania, powrót, brak żądań sieciowych gry', async () => {
  const other = JSON.stringify({v: 1, done: {a: {p: 1, m: 1, d: 1}}});
  const p = await open({seed: {'sprawdziany-konstelacja': other}});
  await games(p); assert.match(await p.locator('.flagami-entry').innerText(), /Flagami\s+196 krajów/); await shot(p, 'kafel');
  let f = await game(p); await shot(p, 'start');
  await tap(f, 'start'); await f.locator('[data-a=flip-0]').tap(); const deck = await f.evaluate('g.deck.join()'); await shot(p, 'plansza');
  await p.reload(); await p.locator('.home').waitFor(); f = await game(p); await tap(f, 'start');
  assert.equal(await f.evaluate('g.deck.join()'), deck); assert.deepEqual(await f.evaluate('g.opened'), [0]);
  await p.locator('#back').click(); await p.locator('.flagami-entry').first().waitFor(); assert.equal((await saved(p, DRAFT)).deck.join(), deck);
  const spent = () => p.evaluate(() => localStorage.getItem('flagami-spent')), s = await spent(); await p.waitForTimeout(1300); assert.equal(await spent(), s, 'czas nalicza się po wyjściu');
  f = await game(p); await f.locator('[data-a=exit]').click(); await p.locator('.flagami-entry').first().waitFor();
  assert.equal(await p.evaluate(() => localStorage.getItem('sprawdziany-konstelacja')), other);
  assert.deepEqual(p.requests.filter(([u, sub]) => sub && /^https?:/.test(u)), []);
  await p.context().close();
});
await step('limit rodzica: 0 blokuje, koniec czasu w pytaniu zapisuje, odpowiedź Aero bez zmian', async () => {
  const p = await open({seed: {'flagami-minutes': '0'}});
  await games(p); await p.locator('.flagami-entry').first().click(); await p.locator('.play-closed').waitFor(); assert.equal(await p.locator('.flagami-frame').count(), 0);
  await p.evaluate(() => localStorage.setItem('flagami-minutes', '5'));
  await p.locator('.play-closed button').click(); let f = await game(p); assert.match(await p.locator('.play-clock').innerText(), /Pozostało/);
  await tap(f, 'start'); await pairs(f, 0); await shot(p, 'karta'); for (let i = 0; i < 5; i++) await tap(f, 'next');
  await p.waitForTimeout(700); await shot(p, 'pytanie'); const before = await f.evaluate('JSON.stringify([g.pending.id,g.pending.choices,g.pending.bot])');
  await p.evaluate(d => localStorage.setItem('flagami-spent', JSON.stringify({day: eval(d), used: 299900})), day);
  await p.locator('.play-closed').waitFor();
  const s = await saved(p, DRAFT); assert.equal(s.stage, 'ask'); assert.ok(s.pending.ms < 40000 && s.pending.ms > 30000);
  await p.evaluate(() => localStorage.setItem('flagami-minutes', '60'));
  await p.locator('.play-closed button').click(); f = await game(p); await tap(f, 'start');
  assert.equal(await f.evaluate('JSON.stringify([g.pending.id,g.pending.choices,g.pending.bot])'), before);
  await p.context().close();
});
await step('limit web w trakcie pytania: zapis, zły kod, kod 00000, wznowienie, bez limitu do północy', async () => {
  const p = await open(); let f = await game(p); await tap(f, 'start'); await pairs(f, 0); for (let i = 0; i < 5; i++) await tap(f, 'next');
  const before = await f.evaluate('JSON.stringify([g.pending.id,g.pending.bot])');
  await p.evaluate(() => { const d = new Date(); localStorage.setItem('ku-web-minutes-v1', JSON.stringify({day: new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(), used: 899900, until: Date.now()})); });
  const gate = p.locator('dialog.time-gate'); await gate.waitFor();
  const ms = (await saved(p, DRAFT)).pending.ms; await p.waitForTimeout(1200); assert.equal((await saved(p, DRAFT)).pending.ms, ms, 'quiz biegnie pod blokadą');
  await gate.locator('input').fill('12345'); await gate.locator('button').click(); assert.match(await gate.innerText(), /Nieprawidłowy kod/);
  await gate.locator('input').fill('00000'); await gate.locator('button').click(); await gate.waitFor({state: 'detached'});
  f = await game(p); await tap(f, 'start'); assert.equal(await f.evaluate('JSON.stringify([g.pending.id,g.pending.bot])'), before);
  await p.reload(); await p.locator('.home').waitFor(); assert.equal(await gate.count(), 0); assert.match(await p.locator('.ku-clock').innerText(), /bez limitu/);
  await p.context().close();
});
await step('z Aero: przegrana 2/5, remis, 3/5 mimo przegranej, zapis wyniku, album, mapa', async () => {
  const p = await open(); const f = await game(p); await tap(f, 'start');
  let r = await finish(f, 1, 2, 5); assert.match(r.head, /Wygrywa Aero/); assert.equal(r.adv, false); assert.equal(r.unlocked, 1); assert.equal(r.card, r.last[1]);
  await tap(f, 'repeat'); r = await finish(f, 2, 2, 2); assert.equal(r.me, r.aero); assert.match(r.head, /Remis/); assert.equal(r.card, r.last[0]);
  await tap(f, 'repeat'); r = await finish(f, 1, 3, 5); assert.match(r.head, /Wygrywa Aero/); assert.equal(r.unlocked, 1); assert.equal(r.adv, false); assert.match(await f.locator('.final').innerText(), /RUNDA ZALICZONA · 1 Z 2/);
  await tap(f, 'repeat'); r = await finish(f, 1, 3, 5); assert.equal(r.unlocked, 2, 'zaliczenie quizu niezależne od pojedynku'); assert.equal(r.adv, true);
  await shot(p, 'wynik'); await tap(f, 'savescore'); assert.match(await f.locator('#formMsg').innerText(), /Wpisz pseudonim/);
  await f.locator('#name0').fill('<b>Ola</b>'); await f.locator('#name0').press('Enter'); await f.locator('.saved').waitFor();
  assert.equal((await saved(p, SCORES)).list.length, 1); assert.equal(await f.locator('.big b b').count(), 0);
  await tap(f, 'scale'); assert.equal(await f.evaluate('world'), true); await tap(f, 'album'); await shot(p, 'album');
  await tap(f, 'return'); assert.equal(await f.evaluate('screen'), 'result'); await tap(f, 'advance'); assert.equal(await f.evaluate('g.n'), 2);
  await p.context().close();
});
await step('z człowiekiem: pseudonimy, dwie odpowiedzi, wynik w bazie rodziny, ranking, usunięcie', async () => {
  const p = await open(); let f = await game(p); await tap(f, 'mode-human'); await tap(f, 'start');
  await f.locator('#name0').fill('Ola'); await f.locator('#name1').fill('ola'); await tap(f, 'duel'); assert.match(await f.locator('#duelMsg').innerText(), /różne/); await f.locator('#name1').fill('Staś'); await shot(p, 'kto-gra'); await tap(f, 'duel');
  await f.waitForFunction("g&&g.stage==='board'&&!modal.open"); assert.match(await f.locator('#turn').innerText(), /Ola/);
  const i = await f.evaluate('g.deck.findIndex(k=>k!==g.deck[0])'); await tap(f, 'flip-0'); await tap(f, 'flip-' + i);
  await f.waitForFunction('g.turn===1&&g.opened.length===0'); assert.match(await f.locator('#turn').innerText(), /Staś/); await p.waitForTimeout(300); assert.equal(await f.evaluate('g.opened.length'), 0, 'Aero gra w trybie dwóch osób');
  await pairs(f, 2); for (let k = 0; k < 5; k++) await tap(f, 'next'); await choose(f, true); assert.equal(await f.evaluate('g.stage'), 'pass'); await shot(p, 'przekaz');
  await p.reload(); await p.locator('.home').waitFor(); f = await game(p); await tap(f, 'start'); assert.equal(await f.evaluate('g.stage'), 'pass'); await tap(f, 'ready'); await choose(f, false); await shot(p, 'odpowiedz'); await tap(f, 'continue');
  for (let k = 1; k < 5; k++) { await choose(f, true); await tap(f, 'ready'); await choose(f, false); await tap(f, 'continue'); }
  assert.match(await f.locator('h1').first().innerText(), /Wygrywa Ola/); await tap(f, 'savescore'); await f.locator('.saved').waitFor();
  await p.reload(); await p.locator('.home').waitFor(); f = await game(p); await tap(f, 'scores'); assert.match(await f.locator('.rank').innerText(), /Ola[\s\S]*1 wygrana[\s\S]*Staś/); await shot(p, 'ranking');
  await tap(f, 'tab-cpu'); assert.equal(await f.locator('.rank').count(), 0); await tap(f, 'tab-human');
  await f.locator('.games .x').click(); await f.locator('.games .danger').click(); const b = await saved(p, SCORES); assert.equal(b.list.length, 0); assert.equal(b.del.length, 1);
  await p.context().close();
});
await step('powtórki: błąd wraca od razu, potem po dniu', async () => {
  const p = await open(); const f = await game(p); await tap(f, 'start'); await finish(f, 0, 3, 0); await tap(f, 'home');
  assert.match(await f.locator('[data-a=repeats]').innerText(), /2 pytania czekają/); await tap(f, 'repeats'); await shot(p, 'powtorka');
  const reply = ok => f.evaluate(ok => { const {q, choices} = reviewQuestion(rep); tapN(choices.indexOf(ok ? q.answer : q.wrong[0])); function tapN(n) { document.querySelector(`[data-a="rep-${n}"]`).click(); } }, ok);
  await reply(false); assert.match(await f.locator('.again').innerText(), /na końcu/); await tap(f, 'repnext');
  await reply(true); assert.match(await f.locator('.again').innerText(), /jutro/); await tap(f, 'repnext'); await reply(true); await tap(f, 'repdone'); await tap(f, 'home');
  assert.match(await f.locator('[data-a=repeats]').innerText(), /Dziś nic nie czeka/);
  await f.evaluate(() => { const d = Date.now; Date.now = () => d() + 864e5 * 1.5; home(); }); assert.match(await f.locator('[data-a=repeats]').innerText(), /2 pytania/);
  await p.context().close();
});
await step('20 etapów do końca wyprawy i trwały zapis', async () => {
  const p = await open({seed: {[CONFIG]: JSON.stringify({v: 1, ai: 5, pace: 5, time: 1, t: 1})}}); let f = await game(p); await tap(f, 'start');
  for (let n = 1; n <= 20; n++) { const r = await finish(f, 0, 5, 1); assert.equal(await f.evaluate('g.n'), n); if (n < 20) await tap(f, 'advance'); else assert.equal(r.adv, false); }
  assert.match(await f.evaluate('root.innerText'), /WYPRAWA UKOŃCZONA/); await tap(f, 'repeat'); assert.equal(await f.evaluate('g.n'), 20);
  await p.reload(); await p.locator('.home').waitFor(); f = await game(p); assert.deepEqual(await f.evaluate('[progress.unlocked,progress.best[20]]'), [20, 5]); assert.ok(await f.evaluate('progress.album.length') >= 100); await shot(p, 'trasa20');
  await p.context().close();
});
await step('plansza: rozsuwanie palców, przesuwanie, lupa; dolny pasek zawsze widoczny; jedno przewijanie', async () => {
  const p = await open({fast: false}); const f = await game(p); await tap(f, 'start');
  const touch = (type, pts) => f.evaluate(([type, pts]) => { const z = $('zoom'), r = z.getBoundingClientRect(); for (const [id, x, y] of pts) z.dispatchEvent(new PointerEvent(type, {pointerId: id, pointerType: 'touch', clientX: r.left + x, clientY: r.top + y, bubbles: true})); }, [type, pts]);
  await touch('pointerdown', [[1, 100, 100], [2, 160, 100]]); await touch('pointermove', [[1, 60, 100], [2, 200, 100]]); await touch('pointerup', [[1, 60, 100], [2, 200, 100]]);
  assert.ok(await f.evaluate('zoom.s') > 2); const x = await f.evaluate('zoom.x'); await touch('pointerdown', [[3, 200, 100]]); await touch('pointermove', [[3, 150, 90]]); await touch('pointerup', [[3, 150, 90]]);
  assert.ok(await f.evaluate('zoom.x') < x); await f.evaluate(() => document.querySelector('.card').click()); assert.equal(await f.evaluate('g.opened.length'), 0, 'przesunięcie odkrywa kartę');
  await shot(p, 'lupa'); await tap(f, 'zoom'); assert.equal(await f.evaluate('zoom.s'), 1); await p.waitForTimeout(400); await tap(f, 'flip-0'); assert.equal(await f.evaluate('g.opened.length'), 1);
  await p.waitForTimeout(300); await f.evaluate(() => { clearTimeout(job); g.opened = []; g.turn = 0; const k = g.deck[0]; openCard(g, g.deck.indexOf(k)); openCard(g, g.deck.lastIndexOf(k)); settle(g); g.recent = k; updateBoard(); }); assert.equal(await f.locator('#last canvas').count(), 1); assert.ok(await f.evaluate(async () => { await new Promise(r => setTimeout(r, 400)); return [...document.querySelectorAll('.card')].every(c => { const o = c.classList.contains('open'); return getComputedStyle(c.querySelector('.face')).visibility === (o ? 'visible' : 'hidden') && getComputedStyle(c.querySelector('.back')).visibility === (o ? 'hidden' : 'visible'); }); }), 'zakryta karta pokazuje flagę'); await shot(p, 'para');
  await pairs(f, 0); await p.waitForTimeout(200);
  const m = await f.evaluate(() => { const b = root.querySelector('.body'), d = root.querySelector('.dock').getBoundingClientRect(); return [b.scrollHeight > b.clientHeight, d.bottom <= innerHeight + 1 && d.top > innerHeight - 160, root.querySelector('.more').classList.contains('on')]; }); assert.deepEqual(m, [true, true, true]);
  const box = await p.locator('.flagami-frame').boundingBox(); assert.ok(Math.abs(box.y + box.height - 844) < 2, 'ramka do dołu ekranu'); assert.equal(await p.evaluate(() => { scrollTo(0, 500); return scrollY; }), 0);
  await f.evaluate(() => { const b = root.querySelector('.body'); b.scrollTop = 1e5; }); await p.waitForTimeout(200); await shot(p, 'karta-dol'); assert.equal(await f.evaluate("root.querySelector('.more').classList.contains('on')"), false);
  await p.context().close();
});
await step('ustawienia i reset rodzica działają od następnej rundy', async () => {
  const p = await open({seed: {[KEY]: progressOf({unlocked: 9, album: ['pl'], names: ['Ola', '']})}}); let f = await game(p); await tap(f, 'select-9'); await tap(f, 'start'); await p.locator('#back').click();
  await p.evaluate(([c, k]) => { localStorage.setItem(c, JSON.stringify({v: 1, ai: 5, pace: 5, time: 1, t: 9})); const o = JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify({...o, unlocked: 1, best: {}, album: [], stats: {}, review: {}, reset: 77})); }, [CONFIG, KEY]);
  f = await game(p); assert.match(await f.locator('.modes').innerText(), /mistrz/); assert.deepEqual(await f.evaluate('[progress.unlocked,progress.album.length,g,progress.names[0],levels[0].sec]'), [1, 0, null, 'Ola', 20]);
  await p.context().close();
});
await step('dopisany w trakcie gry postęp z drugiego urządzenia nie ginie', async () => {
  const p = await open(); const f = await game(p); await tap(f, 'start');
  await p.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, progressOf({unlocked: 7, best: {6: 4}, album: ['fj']})]);
  await finish(f, 0, 5, 0); const s = await saved(p); assert.equal(s.unlocked, 7); assert.ok(s.album.includes('fj') && s.album.length > 5); assert.equal(s.best[1], 5);
  await p.context().close();
});
await step('profil zwykły i demo osobno; uszkodzony zapis postępów zostaje nienaruszony', async () => {
  const bad = '{"version":3,"unlocked":"x"}';
  const p = await open({seed: {[KEY]: progressOf({unlocked: 4, best: {1: 5, 2: 4, 3: 3}, album: ['pl']})}});
  await p.goto(URL0 + '?demo=1'); await p.locator('.home').waitFor(); let f = await game(p); assert.deepEqual(await f.evaluate('[progress.unlocked,progress.album.length]'), [1, 0]);
  await tap(f, 'start'); assert.equal((await saved(p)).unlocked, 4); assert.ok(await p.evaluate(k => localStorage.getItem('ku-demo:' + k), KEY));
  await p.goto(URL0); await p.locator('.home').waitFor(); f = await game(p); assert.deepEqual(await f.evaluate('[progress.unlocked,progress.album]'), [4, ['pl']]);
  await p.locator('#back').click(); await p.evaluate(([k, b]) => localStorage.setItem(k, b), [KEY, bad]); f = await game(p); await tap(f, 'start'); await p.locator('#back').click();
  assert.equal(await p.evaluate(k => localStorage.getItem(k), KEY), bad);
  await p.context().close();
});
await step('klawiatura i naturalne tempo: tura gracza, ruch Aero', async () => {
  const p = await open({w: 1280, h: 800, fast: false}); const f = await game(p); await shot(p, 'komputer');
  await f.locator('[data-a=start]').focus(); await p.keyboard.press('Enter'); await f.locator('[data-a=flip-0]').focus(); await p.keyboard.press('Space');
  const i = await f.evaluate('g.deck.findIndex(k=>k!==g.deck[0])'); await f.locator(`[data-a=flip-${i}]`).focus(); await p.keyboard.press('Enter');
  await f.waitForFunction('g.turn===1'); await f.waitForFunction('g.moves>=2'); await f.evaluate(() => { clearTimeout(job); g.opened = []; g.turn = 0; const k = 'jp'; if (!g.deck.includes(k)) { const x = g.deck.find(d => !g.focus.includes(d)) || g.deck[0]; g.focus = g.focus.map(d => d === x ? k : d); g.deck = g.deck.map(d => d === x ? k : d); } openCard(g, g.deck.indexOf(k)); openCard(g, g.deck.lastIndexOf(k)); settle(g); g.recent = k; board(); clearTimeout(job); }); await shot(p, 'komputer-para'); 
  await p.context().close();
});
await step('szerokości 320–1024: każdy kraj i pytanie bez przewijania w bok', async () => {
  for (const [w, h] of [[320, 568], [390, 844], [844, 390], [1024, 768]]) {
    const p = await open({w, h, seed: {[KEY]: progressOf({unlocked: 20, names: ['WWWWWWWWWWWWWWWW', 'MMMMMMMMMMMMMMMM']})}}); const f = await game(p);
    const over = await f.evaluate(() => {
      const bad = [], check = k => { const b = root.querySelector('.body'); if (document.documentElement.scrollWidth > innerWidth + 1 || b.scrollWidth > b.clientWidth + 1 || document.documentElement.scrollHeight > innerHeight + 1) bad.push(k); };
      for (const l of levels) { selected = l.id; home(); check('trasa ' + l.id); for (const m of ['cpu', 'human']) { g = startRound(l.id, progress, m, Date.now()); board(); check('plansza ' + l.id + m); const z = $('zoom').getBoundingClientRect(); if ([...root.querySelectorAll('.card')].some(c => { const r = c.getBoundingClientRect(); return r.left < z.left - 1 || r.right > z.right + 1 || r.top < z.top - 1 || r.bottom > z.bottom + 1 || r.bottom > innerHeight || r.width < 40 || r.height < 30; })) bad.push('karty poza ekranem ' + l.id + m); stop(); } }
      for (const c of countries) { setPage('study', topbar(btn('home', 'Wróć')) + country(c.id)); check(c.name); }
      for (const q of questions) { setPage('x', questionView(q) + answers([q.answer, ...q.wrong], 'answer')); check(q.id); }
      for (const l of levels) { bookPage = l.id - 1; progress.album = countries.map(c => c.id); album(); check('album ' + l.id); }
      return bad;
    });
    assert.deepEqual(over, [], w + ' px'); assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await f.evaluate(() => { g = null; selected = 20; mode = 'human'; home(); }); await shot(p, 'w' + w);
    await tap(f, 'start'); await tap(f, 'duel'); await finish(f, 2, 3, 2); assert.deepEqual(await f.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1 ? [] : [...root.querySelectorAll('*')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).map(e => e.outerHTML.slice(0, 120)).slice(0, 4)), [], 'wynik ' + w); await shot(p, 'wynik' + w);
    await p.context().close();
  }
});
await step('aplikacja natywna: kafel i gra działają', async () => {
  const p = await open({native: true}); const f = await game(p); await tap(f, 'start'); await finish(f, 0, 5, 0); assert.equal((await saved(p)).best[1], 5); await p.context().close();
});
assert.deepEqual(errors, []);
const p = await open(); await games(p); const t0 = Date.now(); await game(p); console.log('otwarcie gry:', Date.now() - t0, 'ms');
await browser.close(); server.close(); console.log('OK', NAME);
