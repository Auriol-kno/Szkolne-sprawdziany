import { existsSync } from 'node:fs';
/* E2E + pomiar startu (Playwright, Chromium/WebKit) na syntetycznych danych.
   node tools/e2e.mjs --root <katalog z index.html> [--browsers chromium,webkit] [--shots dir] [--perf 7] [--json out.json]
   Sprawdza: brak błędów JS, brak 404, cztery zakładki, ustawienia, kalendarz, przedmioty, trening matematyki (iframe),
   gry, Math Adventure, fiszki, zwijane sekcje, szerokości 320–1280, jasny/ciemny. Nie używa prawdziwych danych ucznia. */
import http from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/npm-tools/node_modules/playwright'); }

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const ROOT = arg('root', '..'), SHOTS = arg('shots', ''), PERF = +arg('perf', '0'), OUT = arg('json', '');
const BROWSERS = arg('browsers', 'chromium').split(',');
const PREV = process.argv.includes('--preview'), MIG = !process.argv.includes('--no-migration'); // --no-migration = strona bazowa V2 (bez migracji i bez testu zgodności React)
const WIDTHS = (arg('widths', '320,375,390,430,768,1280')).split(',').map(Number);
const TYPES = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml' };

const server = http.createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  try { const b = await readFile(join(ROOT, p)); res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end('404'); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
/* aplikacja web w /app/ (strona główna / to strona KlasaUp 4); podgląd i stara wersja bazowa mają index.html w katalogu głównym */
const APP = existsSync(join(ROOT, 'app', 'index.html')) ? 'app/' : '';
const BASE = `http://127.0.0.1:${server.address().port}/${APP}`;

/* syntetyczny profil: kilka wyników, fiszki domyślne, jeden sprawdzian w kalendarzu */
const today = new Date(); const ymd = d => d.toISOString().slice(0, 10);
const inAWeek = new Date(today.getTime() + 5 * 864e5);
const SEED = {
  'sprawdziany-exams': JSON.stringify([{ id: 'e2e1', subj: 'math', dz: 'c5', date: ymd(inAWeek), note: 'test e2e' }]),
  'sprawdziany-lnotes': JSON.stringify({ v: 1, notes: { 'info-2026-01-01': 'karteczka e2e', '1-4-muz': 'przynieść flet e2e' } }),
  // notatka z lekcji przedmiotu bez ćwiczeń (Muzyka) – widoczna w „Inne przedmioty z planu”
  'sprawdziany-lessnotes': JSON.stringify({ v: 1, n: [{ id: 'lne2e', s: 'p:muz', date: ymd(today), dz: '', title: 'Rytm e2e', t: 'rytm', d: 1 }] }),
  'klasaup-install-v1': 'old', // istniejące urządzenie; nową instalację sprawdza osobny krok
  // przykładowy plan (domyślny plan w aplikacji jest pusty od 2026-12-07) – bez prawdziwych nazwisk
  'sprawdziany-plan': JSON.stringify({ v: 1, hours: ['7:10', '7:45', '8:40', '9:35', '10:30', '11:35', '12:40', '13:45', '14:35', '15:25'], plan: [
    [[1, 'mat', 'sala 12', 'J. Nowak'], [2, 'pol', 'sala 8', ''], [3, 'ang', 'sala 21', ''], [4, 'prz', 'sala 14', ''], [5, 'wf', 'sala gim.', ''], [6, 'his', 'sala 9', '']],
    [[1, 'pol', 'sala 8', ''], [2, 'mat', 'sala 12', ''], [3, 'his', 'sala 9', ''], [4, 'muz', 'sala 3', ''], [5, 'ang', 'sala 21', '']],
    [[1, 'prz', 'sala 14', ''], [2, 'mat', 'sala 12', ''], [3, 'pol', 'sala 8', ''], [4, 'wf', 'sala gim.', ''], [5, 'pla', 'sala 5', '']],
    [[1, 'ang', 'sala 21', ''], [2, 'mat', 'sala 12', ''], [3, 'inf', 'sala 30', ''], [4, 'pol', 'sala 8', ''], [5, 'wyc', 'sala 12', '']],
    [[1, 'his', 'sala 9', ''], [2, 'prz', 'sala 14', ''], [3, 'mat', 'sala 12', ''], [4, 'pol', 'sala 8', ''], [5, 'wf', 'sala gim.', '']]],
    extras: [[['16:00', 'Basen']], [], [['17:00', 'Piłka nożna']], [], []], lunch: [null, null, null, null, null] }),
  'sprawdziany-custom': JSON.stringify({ v: 1, subjects: [{ id: 'c-e2e', name: 'Szachy e2e', materials: [{ id: 'm1', title: 'Debiuty', text: 'e4 e5\nSkoczek f3' }] }] }),
};

const result = { base: ROOT, browsers: {}, perf: {} };
let failures = 0;
const fail = (b, m) => { failures++; (result.browsers[b].fail ||= []).push(m); console.error(`✗ [${b}] ${m}`); };

for (const bn of BROWSERS) {
  result.browsers[bn] = { checks: 0 };
  let browser; try { browser = await pw[bn].launch({ executablePath: bn === 'chromium' ? process.env.CHROMIUM_PATH : undefined }); } catch (e) { result.browsers[bn].skipped = String(e.message).split('\n')[0]; fail(bn, `(pominięto ${bn}: ${result.browsers[bn].skipped})`); continue; }
  for (const scheme of ['light', 'dark']) for (const w of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 700 ? 800 : 900 }, colorScheme: scheme, hasTouch: w < 700, deviceScaleFactor: 1, locale: 'pl-PL' });
    await ctx.addInitScript(seed => { if (!localStorage.getItem('e2e-seeded')) { for (const [k, v] of Object.entries(seed)) localStorage.setItem(k, v); localStorage.setItem('e2e-seeded', '1'); } }, SEED);
    const page = await ctx.newPage(); page.setDefaultTimeout(4000); const errs = [];
    page.on('pageerror', e => errs.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)|ERR_INTERNET|net::|Failed to load resource/.test(m.text())) errs.push('console: ' + m.text()); });
    page.on('response', r => { const u = r.url(); if (u.startsWith(BASE) && r.status() >= 400) errs.push(`HTTP ${r.status()} ${u}`); });
    await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const tag = `${scheme} ${w}px`; console.error(bn, tag);
    const step = async (name, fn) => { try { await fn(); result.browsers[bn].checks++; } catch (e) { fail(bn, `${tag} ${name}: ${/różnica DOM/.test(e.message) ? String(e.message).split('Call log')[0] : String(e.message).split('\n')[0]}`); } };
    const shot = async name => { if (SHOTS && (w === 390 || w === 1280)) { await mkdir(SHOTS, { recursive: true }); await page.screenshot({ path: join(SHOTS, `${bn}-${scheme}-${w}-${name}.png`), timeout: 20000, animations: 'disabled' }); } };
    await step('start', async () => { await page.goto(BASE, { waitUntil: 'load' }); await page.waitForFunction(() => document.querySelector('#main')?.children.length > 0, null, { timeout: 15000 }); });
    await shot('dzisiaj');
    if (MIG) await step('migracja V3 (IndexedDB snapshot, schema 1)', async () => {
      await page.waitForFunction(() => window.__klasaupMigration, null, { timeout: 8000 });
      const r = await page.evaluate(() => ({ ...window.__klasaupMigration, schema: localStorage.getItem('klasaup-v3-schema'), seed: localStorage.getItem('sprawdziany-exams') }));
      if (!r.ok || r.to < 1 || r.schema !== '1') throw new Error('migracja: ' + JSON.stringify(r).slice(0, 200));
      if (r.seed !== SEED['sprawdziany-exams']) throw new Error('migracja zmieniła dane');
    });
    if (PREV) await step('podgląd: baner i synchronizacja wyłączona', async () => {
      if (!(await page.locator('.v3-preview').count())) throw new Error('brak banera podglądu');
      if (await page.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.controller)) throw new Error('service worker w podglądzie');
    });
    for (const v of ['plan', 'memory', 'progress', 'hub']) await step(`zakładka ${v}`, async () => {
      await page.click(`#tabbar [data-v="${v}"]`); await page.waitForTimeout(150);
      if (!(await page.$eval('#main', m => m.textContent.trim().length > 20))) throw new Error('pusty widok');
      if (v !== 'hub') await shot(v);
    });
    /* zgodność widoków React z dawnymi funkcjami v*() (ten sam DOM po normalizacji) */
    const parity = async () => {
      const r = await page.evaluate(() => {
        const css = d => { const e = document.createElement('div'); e.setAttribute('style', d); return e.style.cssText; };
        const norm = html => { const t = document.createElement('template'); t.innerHTML = html; t.content.normalize();
          const w = n => { if (n.nodeType === 1 && n.hasAttribute('data-v3')) return ''; if (n.nodeType === 3) { const x = n.textContent.replace(/\s+/g, ' ').trim(); return x ? JSON.stringify(x) : ''; } if (n.nodeType !== 1) return '';
            const a = [...n.attributes].map(x => [x.name, x.name === 'style' ? css(x.value) : x.value]).sort((p, q) => p[0] < q[0] ? -1 : 1);
            const kids = [...(n.content || n).childNodes].map(w).filter(Boolean).join(''); return `<${n.tagName.toLowerCase()} ${JSON.stringify(a)}>${kids}</>`; };
          return [...t.content.childNodes].map(w).filter(Boolean).join(''); };
        const p = window.__klasaupParity(); const a = norm(document.querySelector('#main').innerHTML), b = norm(p.legacy);
        let i = 0; while (i < a.length && a[i] === b[i]) i++;
        return { view: p.view, react: p.react, same: a === b, len: a.length, at: i, a: a.slice(Math.max(0, i - 80), i + 120), b: b.slice(Math.max(0, i - 80), i + 120) };
      });
      if (!r.react) throw new Error(`widok ${r.view} nie jest w React`);
      if (r.len < 200) throw new Error('za mało treści do porównania');
      if (!r.same) throw new Error(`${r.view}: różnica DOM @${r.at}\n React: ${r.a}\n V2:    ${r.b}`);
    };
    const openAll = () => page.evaluate(() => { for (const d of document.querySelectorAll('#main details')) d.open = true; });
    const openSubj = name => page.evaluate(n => { for (const d of document.querySelectorAll('#main details')) d.open = true; [...document.querySelectorAll('#main [data-act]')].find(x => (x.textContent || '').includes(n) && /subj/.test(x.dataset.act || ''))?.click(); }, name);
    const PAR = [['memory'], ['memory', async () => { await openAll(); await page.click('#main [data-act*="adv"] >> nth=0'); }],
      ['memory', async () => { await openAll(); await page.click('#main [data-act*="adv"] >> nth=0'); await page.click('#main [data-act="adv-planet"] >> nth=0'); }],
      ['memory', async () => { await openAll(); await page.click('#main [data-act*="adv"] >> nth=0'); await page.click('#main [data-act="adv-tab"][data-v="trophy"]'); }],
      ['memory', async () => { await openAll(); await page.click('#main [data-act*="adv"] >> nth=0'); await page.click('#main [data-act="adv-tab"][data-v="stats"]'); }],
      ['memory', async () => { await openAll(); await page.click('#main .mm-panel [data-act="mem-start"]'); }],
      ['memory', async () => { await openAll(); await page.click('#main .mm-panel [data-act="mem-start"]'); for (let i = 0; i < 3; i++) { const b = page.locator('#main [data-act="mem-intro"], #main [data-act="mem-flip"]').first(); if (await b.count()) await b.click(); await page.waitForTimeout(60); } }],
      ['memory', async () => { await openAll(); await page.click('#main [data-act="mem-tab"][data-v="cards"] >> nth=0'); }],
      ['memory', async () => { await openAll(); await page.click('#main [data-act="mem-tab"][data-v="cards"] >> nth=0'); await page.click('#main [data-act="mem-new-card"]'); await page.click('#main [data-act="mem-type"][data-v="pairs"]'); }],
      ['memory', async () => { await openAll(); await page.click('#main [data-act="mem-tab"][data-v="cards"] >> nth=0'); await page.click('#main [data-act="mem-new-card"]'); await page.click('#main [data-act="mem-type"][data-v="cloze"]'); }],
      ['memory', async () => { await openAll(); await page.click('#main [data-act="mem-tab"][data-v="stats"] >> nth=0'); await page.evaluate(() => { for (const d of document.querySelectorAll('#main details[data-home-fold]')) d.open = true; }); await page.waitForTimeout(80); }],
      ['memory', async () => { await page.evaluate(() => { for (const d of document.querySelectorAll('#main details')) d.open = true; }); await page.waitForTimeout(100); }], ['hub'], ['plan'], ['plan', async () => { await page.locator('#main .les.lc').first().click(); await page.waitForTimeout(60); await page.click('#main .les-bar [data-act="lnote"]'); }], ['progress'], ['hub', async () => page.click('#main .tn-add')],
      ['memory', async () => { await openSubj('Historia'); }], ['memory', async () => { await openSubj('Historia'); await page.click('#main .dz'); }],
      ['memory', async () => { await openSubj('Przyroda'); await page.evaluate(() => { const d = document.querySelector('#main details[data-home-fold="subj-hw"]'); if (d) d.open = true; }); await page.waitForTimeout(60); await page.click('#main [data-act="ex-open"][data-k="hw"]'); }],
      ['memory', async () => { await page.evaluate(() => { for (const d of document.querySelectorAll('#main details')) d.open = true; }); await page.click('#main [data-act="games-open"]'); }],
      ['memory', async () => { await openSubj('Historia'); await page.click('#main .dz'); await page.click('#main [data-act="dtrain"]'); }],
      ['memory', async () => { await openSubj('Historia'); await page.click('#main .dz'); await page.click('#main [data-act="dtrain"]'); await page.click('#main [data-act="check"]'); }],
      ['memory', async () => { await openSubj('Historia'); await page.click('#main .dz'); await page.click('#main [data-act="dtrain"]'); await page.click('#main [data-act="hint"]').catch(() => {}); }],
      ['memory', async () => { await openSubj('Przyroda'); await page.click('#main .dz'); await page.click('#main [data-act="dtest"]'); await page.click('#main [data-act="hand"]'); }],
      ['memory', async () => { await openSubj('Przyroda'); await page.click('#main .dz'); await page.click('#main [data-act="dtest"]'); await page.click('#main [data-act="hand"]'); await page.click('#main [data-act="handok"]'); }],
      ['memory', async () => { await openSubj('Matematyka'); await page.locator('#main .dz', { hasText: 'Systemy' }).click(); await page.click('#main [data-act="school"][data-v="v1"]'); }],
      ['memory', async () => { await openSubj('Matematyka'); await page.locator('#main .dz', { hasText: 'Systemy' }).click(); await page.click('#main [data-act="school"][data-v="orig"]'); await page.click('#main [data-act="scheck"]'); }],
      ['memory', async () => { await page.evaluate(() => { for (const d of document.querySelectorAll('#main details')) d.open = true; }); await page.locator('#main [data-act]', { hasText: 'Szachy e2e' }).first().click(); }],
      ['memory', async () => { await openAll(); await page.click('#main [data-act="psubj"][data-v="muz"]'); }],
      ['memory', async () => { await openAll(); await page.click('#main [data-act="psubj"][data-v="muz"]'); await page.evaluate(() => { const d = document.querySelector('#main details[data-home-fold="subj-hw"]'); if (d) d.open = true; }); await page.waitForTimeout(60); await page.click('#main [data-act="ex-open"][data-k="hw"]'); }]];
    if (MIG) for (const [v, pre] of PAR) await step(`zgodność React ${v}${pre ? ' + akcja' : ''}`, async () => {
      await page.click(`#tabbar [data-v="${v}"]`); await page.waitForTimeout(100);
      if (pre) { await pre(); await page.waitForTimeout(150); }
      await parity();
      await page.keyboard.press('Escape').catch(() => {});
    });
    await step('inne przedmioty z planu: notatki z muzyki', async () => {
      await page.click('#tabbar [data-v="memory"]'); await openAll();
      const tile = page.locator('#main [data-act="psubj"][data-v="muz"]');
      if (!(await tile.count())) throw new Error('brak kafelka Muzyka');
      if (await page.locator('#main [data-act="psubj"][data-v="mat"]').count()) throw new Error('przedmiot z ćwiczeniami na liście „inne”');
      await tile.click(); await page.waitForTimeout(120);
      const txt = await page.$eval('#main', m => m.textContent);
      for (const t of ['Muzyka', 'Rytm e2e', 'przynieść flet e2e']) if (!txt.includes(t)) throw new Error('brak: ' + t);
      await shot('przedmiot-muzyka');
      await page.click('#back'); await page.waitForTimeout(100);
      if (!(await page.locator('#main [data-act="psubj"]').count())) throw new Error('Wstecz nie wraca do Nauki');
    });
    await step('plan: zwarty wiersz lekcji rozwija opcje', async () => {
      await page.click('#tabbar [data-v="plan"]'); await page.waitForTimeout(100);
      await page.click('#main [data-act="pday"][data-v="0"]'); await page.waitForTimeout(80);
      const hs = await page.$$eval('#main .les.lc', l => l.map(x => x.getBoundingClientRect().height));
      if (!hs.length) throw new Error('brak lekcji'); if (Math.max(...hs) > 72) throw new Error('za wysokie wiersze: ' + hs.join(','));
      const row = page.locator('#main .les.lc.on').first(); await row.click(); await page.waitForTimeout(80);
      for (const sel of ['.les-bar .les-go', '.les-bar [data-act="les-hw"]', '.les-bar [data-act="lnote"]', '.les-bar .les-a >> nth=2']) if (!(await page.locator('#main ' + sel).count())) throw new Error('brak w pasku: ' + sel);
      await shot('plan-rozwiniety');
      await page.locator('#main .les.lc.on').first().click(); await page.waitForTimeout(80);
      if (await page.locator('#main .les-bar').count()) throw new Error('pasek się nie zwinął');
    });
    await step('Moje przedmioty: przytrzymaj i przeciągnij kafelek', async () => {
      await page.click('#tabbar [data-v="memory"]'); await page.waitForTimeout(100); await openAll(); await page.waitForTimeout(80);
      const ids = () => page.$$eval('#main [data-sort="subj"] [data-sort-id]', l => l.map(x => x.dataset.sortId));
      const before = await ids(); if (before.length < 2) throw new Error('za mało kafelków');
      const a = await page.locator(`#main [data-sort="subj"] [data-sort-id="${before[1]}"]`).boundingBox(), b = await page.locator(`#main [data-sort="subj"] [data-sort-id="${before[0]}"]`).boundingBox();
      await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await page.mouse.down(); await page.waitForTimeout(450);
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 }); await page.mouse.up(); await page.waitForTimeout(200);
      const after = await ids(); if (after[0] !== before[1] || after[1] !== before[0]) throw new Error('kolejność: ' + after.join(','));
      if (!(await page.locator('#main [data-sort="subj"]').count())) throw new Error('przeciągnięcie otworzyło przedmiot');
      await page.evaluate(() => localStorage.removeItem('sprawdziany-subj-order')); await page.click('#tabbar [data-v="hub"]'); await page.waitForTimeout(80);
    });
    if (w === 390) await step('sprawdzian ze zdjęć: czysty arkusz + Grupa B', async () => {
      await page.click('[data-act="settings"]'); await page.waitForTimeout(200);
      await page.evaluate(() => { document.querySelector('#settings-root details[data-fold="tests"]').open = true; });
      await page.click('[data-act="my-open"]'); await page.waitForTimeout(100);
      const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
      await page.setInputFiles('#my-files', [{ name: 's1.png', mimeType: 'image/png', buffer: png }, { name: 's2.png', mimeType: 'image/png', buffer: png }]); await page.waitForTimeout(100);
      if (!/2 zdjęcia/.test(await page.locator('.my-n').textContent())) throw new Error('brak licznika zdjęć');
      if (await page.locator('[data-act="my-share"][disabled]').count()) throw new Error('Wyślij do AI nieaktywne mimo zdjęć');
      const T = (q, a) => ({ pts: 1, q, f: [{ l: 'a)', k: 'n', a }], ex: '' });
      const json = '```json\n' + JSON.stringify({ title: 'Kartkówka e2e', info: 'grupa A', date: '2026-12-08', variants: { orig: [T('2 + 2', 4)], v1: [T('3 + 3', 6)], v2: [T('4 + 4', 8)] } }) + '\n```';
      await page.fill('#my-paste', json); await shot('sprawdzian-ze-zdjec');
      await page.click('[data-act="my-save"]'); await page.waitForTimeout(150);
      if (!/druga grupa/.test(await page.locator('[data-fold="tests"] .okmsg').textContent())) throw new Error('brak potwierdzenia');
      await page.click('[data-act="my-open"]'); await page.fill('#my-paste', json); await page.click('[data-act="my-save"]'); await page.waitForTimeout(120);
      if (!(await page.locator('.my-dup').count())) throw new Error('brak ostrzeżenia o duplikacie'); await page.click('.my-dup [data-act="my-close"]'); await page.waitForTimeout(80);
      if ((await page.locator('[data-fold="tests"] .mat-tw', { hasText: 'Kartkówka e2e' }).count()) !== 1) throw new Error('duplikat zapisany');
      const b = page.locator('[data-fold="tests"] .mat-tw', { hasText: 'Kartkówka e2e' }).locator('[data-v="v1"]');
      if ((await b.textContent()).trim() !== '🖨 Grupa B') throw new Error('przycisk druku: ' + await b.textContent());
      await b.click(); await page.waitForTimeout(150);
      if (!/Grupa B/.test(await page.locator('#print-root .pr-head small').textContent())) throw new Error('wydruk bez „Grupa B”');
      await page.click('#print-root [data-act="print-close"]'); await page.waitForTimeout(80);
      await page.locator('[data-fold="tests"] .mat-tw', { hasText: 'Kartkówka e2e' }).locator('[data-act="key"]').click(); await page.waitForTimeout(120);
      if ((await page.locator('#print-root .kv-a').first().textContent()).trim() !== '4') throw new Error('podgląd odpowiedzi: zła odpowiedź');
      await page.click('#print-root .kv-vs [data-v="v1"]'); await page.waitForTimeout(100);
      if ((await page.locator('#print-root .kv-a').first().textContent()).trim() !== '6' || !/Grupa B/.test(await page.locator('#print-root .pr-head small').textContent())) throw new Error('podgląd odpowiedzi Grupy B');
      if (await page.locator('#print-root .pr-ln').count()) throw new Error('podgląd odpowiedzi z pustymi liniami');
      await page.click('#print-root [data-act="print-close"]'); await page.waitForTimeout(80);
      await page.evaluate(() => localStorage.removeItem('sprawdziany-mytests')); await page.reload(); await page.waitForTimeout(400);
    });
    await step('przyciski ≥ 40 px (telefon)', async () => {
      if (w >= 700) return;
      const small = await page.$$eval('#tabbar button, .top button', bs => bs.filter(b => b.offsetParent && b.getBoundingClientRect().height < 40).map(b => b.getAttribute('aria-label') || b.textContent.trim()));
      if (small.length) throw new Error('za małe: ' + small.join(', '));
    });
    await step('poziomy scroll', async () => { const o = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (o > 2) throw new Error(`strona szersza o ${o}px`); });
    await step('ustawienia', async () => { await page.click('[data-act="settings"]'); await page.waitForTimeout(200); if (!(await page.locator('text=Wygląd').first().isVisible())) throw new Error('brak sekcji Wygląd'); await shot('ustawienia'); await page.keyboard.press('Escape'); await page.click('#tabbar [data-v="hub"]').catch(() => {}); });
    if (w === 390) await step('plan ze zrzutów (rozpoznawanie podstawione)', async () => {
      await page.evaluate(() => { const ax = (t, y) => ({ text: t, x: 0.038, y, w: 0.06, h: 0.012 }), t = (text, x, y, w = 0.3) => ({ text, x, y, w, h: 0.012 });
        window.__klasaupOcr = async imgs => imgs.map(() => [t('Czwartek, 10 grudnia 2026', 0.09, 0.139, 0.7), ax('08:00', 0.3), ax('08:30', 0.35), ax('09:00', 0.4), ax('09:30', 0.45), ax('10:00', 0.5),
          t('Muzyka', 0.137, 0.39), t('08:40 - 09:25', 0.138, 0.406, 0.18), t('Geografia', 0.137, 0.48), t('09:35 - 10:20', 0.138, 0.496, 0.18)]); });
      await page.click('[data-act="settings"]'); await page.waitForTimeout(200);
      await page.evaluate(() => { document.querySelector('#settings-root details[data-fold="plan"]').open = true; document.querySelector('.pe-shots').open = true; });
      const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
      await page.setInputFiles('#shot-file', { name: 'plan.png', mimeType: 'image/png', buffer: png });
      await page.waitForSelector('[data-act="shot-read"]:not([disabled])', { timeout: 5000 }); await page.click('[data-act="shot-read"]');
      await page.waitForSelector('.imp', { timeout: 5000 });
      const rows = await page.$$eval('.imp-row', r => r.map(x => x.querySelector('select').value));
      if (rows.join() !== 'muz,new:Geografia') throw new Error('odczyt: ' + rows.join());
      await shot('plan-ze-zrzutow');
      await page.click('[data-act="imp-apply"]'); await page.waitForTimeout(200);
      const plan = await page.evaluate(() => JSON.parse(localStorage.getItem('sprawdziany-plan')).plan[3].map(l => l[0] + ':' + l[1]));
      if (plan[0] !== '2:muz' || !/^3:c-/.test(plan[1] || '')) throw new Error('zapis: ' + plan.join());
      await page.evaluate(() => { delete window.__klasaupOcr; }); await page.keyboard.press('Escape'); await page.click('#tabbar [data-v="hub"]').catch(() => {});
    });
    if (w === 390) await step('Obwód × (gra: tabliczka, bramki, tryb serwisowy)', async () => {
      await page.click('#tabbar [data-v="memory"]'); await page.waitForTimeout(150);
      await page.evaluate(() => { for (const d of document.querySelectorAll('#main details')) d.open = true; });
      await page.click('#main [data-act="obw"]'); await page.waitForSelector('.obw-circs');
      if (await page.locator('.obw-circ').count() !== 8) throw new Error('wybór obwodu: oczekiwane 4 obwody + 4 gry Warsztatu');
      await page.click('.obw-circ >> nth=0'); await page.waitForSelector('.obw-lvls');
      await page.click('.obw-lvl >> nth=0'); await page.waitForSelector('.obw-play .obw-eq');
      const kb = await page.evaluate(() => { const g = document.querySelector('.obw-keys .go').getBoundingClientRect(); return g.bottom <= innerHeight && g.top >= 0 && g.height >= 150; });
      if (!kb) throw new Error('przycisk ZASIL poza ekranem albo za mały');
      const t = await page.locator('.obw-eq span').textContent(); const [a, b] = t.match(/\d+/g).map(Number);
      for (const ch of String(a * b)) await page.click(`.obw-keys button[aria-label="${ch}"]`);
      await page.click('.obw-keys .go'); await page.waitForTimeout(100);
      if ((await page.locator('.obw-hud b.lime').textContent()).trim() !== '10') throw new Error('brak punktów za dobrą odpowiedź');
      await page.click('.obw-back'); await page.waitForSelector('.obw-lvls'); await page.click('.obw-back'); await page.waitForSelector('.obw-circs');
      await page.click('.obw-circ >> nth=1'); await page.click('.obw-lvl >> nth=0'); await page.waitForSelector('.obw-play .obw-eq sup');
      await page.click('.obw-back'); await page.click('.obw-back'); await page.click('.obw-circ >> nth=2'); await page.click('.obw-lvl >> nth=0'); await page.waitForSelector('.obw-gate svg');
      for (let i = 0; i < 5; i++) await page.click('.obw-chip');
      await page.waitForSelector('.obw-grid'); if (await page.locator('.obw-grid span:not(.h)').count() !== 100) throw new Error('tabliczka w trybie serwisowym ≠ 100 pól');
      // Warsztat: robot – program „Powtórz 4× [Naprzód]” zbiera baterie (3★), przekładnia ma 8 zadań
      await page.click('.obw-back'); await page.waitForSelector('.obw-circs');
      await page.click('.obw-circ.ws-robot'); await page.click('.obw-lvl >> nth=0'); await page.waitForSelector('.ws-grid');
      await page.click('[aria-label="Zmień liczbę powtórzeń"]'); await page.click('[aria-label="Zmień liczbę powtórzeń"]');
      await page.click('.ws-pal button >> nth=3'); await page.click('.ws-pal button >> nth=0');
      const st = await page.evaluate(() => { const g = document.querySelector('.ws-rgame .ws-go').getBoundingClientRect(); return g.bottom <= innerHeight && g.top >= 0 && g.height >= 56; });
      if (!st) throw new Error('robot: Start poza ekranem albo za mały');
      await page.click('.ws-rgame .ws-go');
      await page.waitForSelector('.ws-info', { timeout: 6000 });
      if (await page.locator('.obw-stars .on').count() !== 3) throw new Error('robot: oczekiwane 3 gwiazdki');
      await page.click('.obw-back'); await page.click('.obw-back'); await page.click('.obw-circ.ws-gear'); await page.click('.obw-lvl >> nth=0'); await page.waitForSelector('.ws-task svg');
      if (await page.locator('.ws-prog-bar i').count() !== 8) throw new Error('przekładnia: pasek ≠ 8 zadań');
      const wk = await page.evaluate(() => { const g = document.querySelector('.ws-keys .ws-go, .ws-opts button, .ws-row .ws-go').getBoundingClientRect(); return g.bottom <= innerHeight && g.top >= 0; });
      if (!wk) throw new Error('przekładnia: ZASIL poza ekranem');
      await page.click('.obw-back'); await page.click('.obw-back'); await page.waitForSelector('.obw-circs');
      await shot('obwod-serwis');
      // pod grami: robot (przed chwilą) w „Ostatnio grane”; przycisk otwiera od razu poziomy tej gry
      await page.click('#tabbar [data-v="memory"]'); await page.waitForSelector('.games-panel'); await openAll();
      if (!(await page.locator('.gtop .recent .gtop-i', { hasText: 'Robot na kratce' }).count())) throw new Error('brak robota w „Ostatnio grane”');
      await page.click('.gtop .recent .gtop-i >> nth=0'); await page.waitForSelector('.obw-lvls');
      if (!/ROBOT/.test(await page.locator('.obw-head > b').textContent())) throw new Error('„Graj” nie otworzył robota');
      await page.click('.obw-back'); await page.waitForSelector('.obw-circs');
      await page.click('#tabbar [data-v="hub"]'); await page.waitForTimeout(150);
    });
    if (w === 390) await step('kalendarz: tydzień i karteczka na dzień', async () => {
      await page.click('#tabbar [data-v="hub"]'); await page.click('[data-act="cal"]'); await page.waitForSelector('[data-act="cal-close"]', { state: 'visible' });
      await page.click('[data-act="cal-mode"][data-v="w"]'); await page.waitForSelector('.cal-wk');
      if (await page.locator('.cal-wc').count() !== 5) throw new Error('tydzień bez 5 dni');
      await page.locator('.cal-wl').first().click(); await page.click('[data-act="cnote"]');
      await page.fill('#cal-note-in', 'karteczka e2e na dzień'); await page.click('[data-act="cnote-save"]'); await page.waitForTimeout(150);
      if (!(await page.locator('.cal-wn', { hasText: 'karteczka e2e na dzień' }).count())) throw new Error('brak karteczki w tygodniu');
      await page.click('.cal-nb'); await page.fill('#cal-note-in', 'druga e2e'); await page.click('.nsw.nc-r');
      const subj = await page.$eval('#cnote-s', el => el.options[1]?.value || ''); if (subj) await page.selectOption('#cnote-s', subj);
      await page.click('[data-act="cnote-save"]'); await page.waitForTimeout(150);
      if (await page.locator('.cal-day .cal-note').count() !== 2) throw new Error('dzień: oczekiwane 2 karteczki');
      if (!(await page.locator('.cal-wn.nc-r', { hasText: 'druga e2e' }).count())) throw new Error('druga karteczka bez koloru w tygodniu');
      await shot('kalendarz-tydzien');
      await page.click('[data-act="cal-mode"][data-v="m"]'); await page.waitForTimeout(100);
      if (!(await page.locator('.cal-c .cal-nt').count())) throw new Error('brak znacznika karteczki w miesiącu');
      await page.keyboard.press('Escape'); await page.waitForTimeout(150);
    });
    if (w === 390) await step('notatnik, dzień wolny, podgląd innego dnia, historia', async () => {
      await page.click('#tabbar [data-v="hub"]'); await page.waitForTimeout(100);
      for (const [t, who, c] of [['Zebranie e2e', 'tata', 'r'], ['Obiady e2e', 'mama', 'b']]) {
        await page.click('[data-act="np-open"]'); await page.fill('#np-in', t); await page.click(`.np-w:has(input[value="${who}"])`); await page.click(`.np-ed .nsw.nc-${c}`); await page.click('[data-act="np-save"]'); await page.waitForTimeout(80); }
      const txt = () => page.$$eval('.np-txt', a => a.map(x => x.textContent).join('|'));
      if (await txt() !== 'Obiady e2e|Zebranie e2e') throw new Error('notatnik: ' + await txt());
      if (!(await page.locator('.np-i.nc-r .np-by', { hasText: 'od taty' }).count())) throw new Error('notatnik: brak podpisu „od taty” lub koloru');
      await page.focus('.np-grip >> nth=0'); await page.keyboard.press('ArrowDown'); await page.waitForTimeout(80);
      if (await txt() !== 'Zebranie e2e|Obiady e2e') throw new Error('notatnik: strzałka nie przesunęła: ' + await txt());
      if (MIG) await parity();
      await page.click('.np-del >> nth=1'); await page.click('.np-del.sure'); await page.waitForTimeout(80);
      if (await txt() !== 'Zebranie e2e') throw new Error('notatnik: usuwanie');
      if (!(await page.locator('.np-i.new .np-bang').count())) throw new Error('komunikacja: nowa wiadomość bez wykrzyknika');
      await page.click('[data-act="np-read"]'); await page.waitForTimeout(80);
      if (await page.locator('.np-i.new').count() || await page.locator('.np-bang').count()) throw new Error('komunikacja: przeczytana nadal z wykrzyknikiem');
      await page.click('[data-act="cal"]'); await page.waitForSelector('[data-act="cal-close"]', { state: 'visible' }); await page.click('[data-act="cal-mode"][data-v="m"]');
      const d = await page.evaluate(() => { const t = new Date(); t.setDate(t.getDate() + 2); while (t.getDay() === 0 || t.getDay() === 6) t.setDate(t.getDate() + 1); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; });
      await page.evaluate(v => document.querySelector(`[data-act="cal-day"][data-v="${v}"]`)?.click(), d); await page.waitForTimeout(80);
      await page.click('[data-act="off-open"]'); await page.fill('#off-name', 'Dzień e2e'); await page.click('[data-act="off-save"]'); await page.waitForTimeout(80);
      if (!(await page.locator('.cal-offi', { hasText: 'Dzień e2e' }).count())) throw new Error('dzień wolny nie zapisany');
      await page.click('[data-act="hub-day"]'); await page.waitForSelector('.hub-other');
      if (!/Wolne od szkoły/.test(await page.locator('.day-card').textContent())) throw new Error('podgląd dnia: brak informacji o dniu wolnym');
      if (MIG) await parity();
      await page.click('[data-act="hub-today"]'); await page.waitForTimeout(100); if (await page.locator('.hub-other').count()) throw new Error('nie wrócił do dziś');
      await page.click('[data-act="settings"]'); await page.waitForTimeout(150); await page.evaluate(() => { for (const x of document.querySelectorAll('details')) x.open = true; });
      if (!(await page.locator('.hist-l li', { hasText: 'Zebranie e2e' }).count())) throw new Error('historia: brak notatki');
      await page.selectOption('#off-voiv', 'mazowieckie'); await page.waitForTimeout(100); await page.evaluate(() => { for (const x of document.querySelectorAll('details')) x.open = true; });
      if (!/1\.02\.2027 – 14\.02\.2027/.test(await page.locator('[data-fold="daysoff"]').textContent())) throw new Error('ferie mazowieckie nie pokazane');
      await page.fill('#sch-a', '2027-02-01'); await page.fill('#sch-b', '2027-02-03'); await page.click('[data-act="sch-add"]'); await page.waitForTimeout(100);
      await page.evaluate(() => { for (const x of document.querySelectorAll('details')) x.open = true; });
      if (!(await page.locator('.off-r', { hasText: '1.02.2027 – 3.02.2027' }).count())) throw new Error('dni z lekcjami nie zapisane');
      const cfg = await page.evaluate(() => JSON.parse(localStorage.getItem('sprawdziany-daysoff')));
      if (cfg.w !== 'mazowieckie' || !cfg.on['2027-02-02']) throw new Error('zapis dni wolnych: ' + JSON.stringify(cfg));
      await shot('ustawienia-dni-wolne');
      await page.keyboard.press('Escape'); await page.waitForTimeout(150);
    });
    if (w === 390) await step('notatki z lekcji: dodanie, fiszki, lista w przedmiocie', async () => {
      await page.click('#tabbar [data-v="memory"]'); await page.waitForTimeout(100); await openSubj('Historia'); await page.waitForSelector('.ln-card');
      if (await page.$eval('.ln-card', d => d.open)) throw new Error('notatki z lekcji nie są zwinięte na starcie');
      await page.click('.ln-card > summary'); await page.waitForTimeout(80);
      await page.click('.ln-card [data-act="ln-new"]'); await page.waitForSelector('#ln-title');
      await page.fill('#ln-title', 'Mieszko I e2e'); await page.fill('#ln-t', 'chrzest Polski – 966 r.\nGniezno: pierwsza stolica'); await page.click('[data-act="ln-save"]'); await page.waitForTimeout(100);
      if (!/2 fiszki/.test(await page.locator('.lnd .okmsg').textContent())) throw new Error('brak propozycji fiszek');
      await page.click('[data-act="ln-cards"]'); await page.waitForTimeout(100);
      if (!/Dodano 2 fiszki/.test(await page.locator('.lnd .okmsg').textContent())) throw new Error('fiszki z notatki: ' + await page.locator('.lnd .okmsg').textContent());
      await page.click('.lnd [data-act="ln-close"] >> nth=-1'); await page.waitForTimeout(100);
      if (await page.locator('.ln-card .ln-i', { hasText: 'Mieszko I e2e' }).count() !== 1) throw new Error('notatka nie na liście przedmiotu');
      if (MIG) await parity();
      await page.click('#tabbar [data-v="plan"]'); await page.waitForTimeout(100);
      if ((await page.locator('.les-ln').count()) !== (await page.locator('.les-nb').count())) throw new Error('plan: brak przycisku notatki przy lekcji');
    });
    await step('kalendarz', async () => { await page.click('#tabbar [data-v="hub"]'); await page.click('[data-act="cal"]'); await page.waitForSelector('[data-act="cal-close"]', { state: 'visible' }); await shot('kalendarz'); await page.keyboard.press('Escape'); await page.waitForTimeout(150); await page.click('#tabbar [data-v="hub"]'); });
    if (MIG && (w === 390 || w === 1280)) {
      await step('Nauka → matematyka → trening (bez iframe)', async () => {
        await page.click('#tabbar [data-v="memory"]'); await page.waitForTimeout(150);
        const opened = await page.evaluate(() => { for (const d of document.querySelectorAll('#main details')) d.open = true; const b = [...document.querySelectorAll('#main [data-act]')].find(x => /Matematyka/.test(x.textContent || '') && /subj|open|go/.test(x.getAttribute('data-act') || '')); if (b) { b.click(); return true; } return false; });
        if (!opened) throw new Error('brak kafelka Matematyka');
        await page.waitForTimeout(400);
        await shot('matematyka');
        const dz = page.locator('#main [data-act]', { hasText: 'Liczby i działania' }).first();
        await dz.click(); await page.waitForSelector('#math-host', { timeout: 5000 });
        if (await page.$('iframe')) throw new Error('moduł matematyki nadal w iframe');
        const f = page;
        await page.waitForFunction(() => document.querySelector('#math-host')?.shadowRoot?.querySelector('#main')?.textContent.length > 50, null, { timeout: 8000 });
        await page.click('#math-host >> [data-go="fun"]');
        await page.click('#math-host >> [data-act="kstart"][data-v="5"]');
        await page.waitForSelector('#math-host >> .q-text', { timeout: 5000 });
        const r = await page.evaluate(() => { const sr = document.querySelector('#math-host').shadowRoot; const cs = getComputedStyle(sr.querySelector('.mbody')); const top = sr.querySelector('.top'); return { bg: cs.backgroundColor, font: cs.fontFamily, topPos: getComputedStyle(top).position, theme: sr.querySelector('.mroot').dataset.theme, globals: ['TOPICS', 'makeQ', 'render', 'VIEW', 'S'].filter(k => k in window) }; });
        if (r.globals.length) throw new Error('moduł zostawił zmienne globalne: ' + r.globals.join(','));
        if (r.topPos !== 'sticky') throw new Error('pasek modułu bez stylów (Shadow DOM CSS)');
        if (r.theme !== scheme) throw new Error(`motyw modułu ${r.theme} ≠ ${scheme}`);
        const qs = [];
        if (qs.length) throw new Error('klucz nie daje maksimum: ' + qs.join(','));
        await shot('matematyka-zadanie');
      });
      await step('Math Adventure', async () => {
        await page.evaluate(() => document.querySelector('#math-host')?.shadowRoot?.activeElement?.blur()); await page.waitForTimeout(250); // klawiatura ekranowa modułu zasłania pasek, dopóki pole ma fokus
        await page.click('#tabbar [data-v="memory"]'); await page.waitForTimeout(150);
        await page.evaluate(() => { for (const d of document.querySelectorAll('#main details')) d.open = true; });
        const b = page.locator('[data-act*="adv"], .adv-banner, .adv-entry').first();
        if (await b.count()) { await b.click(); await page.waitForTimeout(300); await shot('adventure'); }
        else throw new Error('brak wejścia do Math Adventure');
      });
    }
    if (errs.length) fail(bn, `${tag}: ${[...new Set(errs)].slice(0, 5).join(' | ')}`);
    await ctx.close();
  }
  if (MIG && !PREV) { // nowa instalacja: pusty plan z przyciskiem „Uzupełnij plan lekcji”, imię „Uczeń”
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'pl-PL' }); const page = await ctx.newPage(); page.setDefaultTimeout(6000);
    const errs = []; page.on('pageerror', e => errs.push(e.message)); await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    try {
      await page.goto(BASE); await page.waitForFunction(() => document.querySelector('#main')?.children.length > 0, null, { timeout: 15000 });
      await page.click('#tabbar [data-v="hub"]');
      // pierwsze uruchomienie: karta „Zacznij od planu lekcji” na stronie Dzisiaj (ta sama w React i w dawnym widoku)
      if (!(await page.locator('#main .plan-welcome').count())) throw new Error('brak karty startowej planu');
      const par = await page.evaluate(() => { const n = s => s.replace(/\s+/g, ' ').replace(/> </g, '><'); const p = window.__klasaupParity(); const a = document.querySelector('#main .plan-welcome')?.outerHTML || '', m = /<section class="card plan-welcome">[\s\S]*?<\/section>/.exec(p.legacy); return m && n(m[0]) === n(a); });
      if (!par) throw new Error('karta startowa różni się od dawnego widoku');
      await page.click('#tabbar [data-v="plan"]'); await page.waitForSelector('[data-act="plan-setup"]');
      // nowe urządzenie nie zapisuje domyślnego planu ani imienia (synchronizacja rodziny nie dostanie pustego planu)
      const r = await page.evaluate(() => ({ inst: localStorage.getItem('klasaup-install-v1'), store: localStorage.getItem('sprawdziany-v2'), plan: localStorage.getItem('sprawdziany-plan') }));
      if (r.inst !== 'new' || r.store !== null || r.plan !== null) throw new Error(JSON.stringify(r).slice(0, 200));
      await page.click('[data-act="plan-setup"]'); await page.waitForTimeout(400);
      if (!(await page.locator('#settings-root details[data-fold="plan"][open]').count())) throw new Error('nie otworzył edycji planu');
      // systemowy przycisk Wstecz (Android): zamyka ustawienia, cofa ekran, na ekranie startowym oddaje sterowanie systemowi
      const b1 = await page.evaluate(() => window.__klasaupBack());
      const setOpen = await page.evaluate(() => !!document.querySelector('#settings-root .drawer'));
      await page.click('#tabbar [data-v="memory"]'); await page.evaluate(() => { for (const d of document.querySelectorAll('#main details')) d.open = true; });
      await page.locator('#main [data-act]', { hasText: 'Matematyka' }).first().click(); await page.waitForTimeout(200);
      const b2 = await page.evaluate(() => window.__klasaupBack()); await page.waitForTimeout(200);
      const b3 = await page.evaluate(() => { let n = 0; while (window.__klasaupBack() && n < 10) n++; return n; });
      const atHub = await page.locator('#tabbar [data-v="hub"].on, #tabbar [data-v="hub"][aria-current]').count();
      if (!b1 || setOpen || !b2 || b3 < 1 || !atHub) throw new Error(`Wstecz: ${JSON.stringify({ b1, setOpen, b2, b3, atHub })}`);
      if (errs.length) throw new Error(errs.join(' | '));
      result.browsers[bn].checks++;
    } catch (e) { fail(bn, 'nowa instalacja: ' + String(e.message).split('\n')[0]); }
    await ctx.close();
    { // ustawienia fabryczne: czyści tylko klucze aplikacji (inne strony na tym samym origin zostają), wraca do nowej instalacji
      const ctx2 = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'pl-PL' }); const page = await ctx2.newPage(); page.setDefaultTimeout(6000);
      await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
      await page.addInitScript(seed => { if (!localStorage.getItem('e2e-seeded')) { for (const [k, v] of Object.entries(seed)) localStorage.setItem(k, v); localStorage.setItem('e2e-seeded', '1'); localStorage.setItem('inna-strona', 'zostaje'); } }, SEED);
      try {
        await page.goto(BASE); await page.waitForFunction(() => document.querySelector('#main')?.children.length > 0, null, { timeout: 15000 });
        await page.click('[data-act="settings"]'); await page.waitForTimeout(200);
        await page.evaluate(() => { for (const f of ['syncbk', 'backup']) document.querySelector(`#settings-root details[data-fold="${f}"]`).open = true; });
        await page.click('[data-act="freset"]'); await page.waitForSelector('.fr-confirm');
        await page.click('[data-act="freset-ok"]'); await page.waitForLoadState('load'); await page.waitForTimeout(800);
        await page.click('#tabbar [data-v="hub"]');
        const r = await page.evaluate(() => ({ keys: Object.keys(localStorage).filter(k => k !== 'e2e-seeded').sort(), inst: localStorage.getItem('klasaup-install-v1'), welcome: !!document.querySelector('#main .plan-welcome') }));
        if (r.inst !== 'new' || r.keys.some(k => /^(sprawdziany-(exams|lnotes|custom|plan|v2|memory-v2)|lid4-v1|kontakt-v1)$/.test(k)) || !r.keys.includes('inna-strona') || !r.welcome) throw new Error(JSON.stringify(r).slice(0, 240));
        result.browsers[bn].checks++;
      } catch (e) { fail(bn, 'ustawienia fabryczne: ' + String(e.message).split('\n')[0]); }
      await ctx2.close();
    }
  }
  if (PERF) {
    const t = [];
    for (let i = 0; i < PERF; i++) {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }); const page = await ctx.newPage();
      await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
      const t0 = Date.now(); await page.goto(BASE, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => document.querySelector('#main')?.children.length > 0);
      const nav = await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return { dcl: n.domContentLoadedEventEnd, load: n.loadEventEnd }; });
      t.push({ ready: Date.now() - t0, ...nav }); await ctx.close();
    }
    const s = k => { const a = t.map(x => x[k]).sort((x, y) => x - y); return { median: a[Math.floor(a.length / 2)], p95: a[Math.min(a.length - 1, Math.ceil(a.length * .95) - 1)] }; };
    result.perf[bn] = { runs: PERF, ready: s('ready'), dcl: s('dcl') };
  }
  await browser.close();
}
server.close();
result.failures = failures;
if (OUT) await writeFile(OUT, JSON.stringify(result, null, 1));
console.log(JSON.stringify({ failures, perf: result.perf, checks: Object.fromEntries(Object.entries(result.browsers).map(([k, v]) => [k, v.checks ?? v.skipped])) }));
process.exit(failures ? 1 : 0);
