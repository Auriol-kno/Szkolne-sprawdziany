import { existsSync } from 'node:fs';
/* Zrzuty ekranu do App Store (iPhone 6,9": 1320 × 2868, JPEG bez kanału alfa) na danych przykładowych.
   node tools/appstore-shots.mjs <katalog z index.html> <katalog wyjściowy> [--only nazwa] */
import http from 'node:http'; import { readFile, mkdir } from 'node:fs/promises'; import { join, extname } from 'node:path';
import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);
const pw = (() => { try { return require('playwright'); } catch { return require('/opt/npm-tools/node_modules/playwright'); } })();
const sharp = (() => { try { return require('sharp'); } catch { return require('/opt/npm-tools/node_modules/sharp'); } })();
const [ROOT = '..', OUT = '/tmp/appstore-shots'] = process.argv.slice(2);
const IPAD = process.argv.includes('--ipad'); // iPad 13": 1032×1376 @2x = 2064 × 2752
const ONLY = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : '';
const TYPES = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.js': 'text/javascript' };
const srv = http.createServer(async (q, w) => { let p = new URL(q.url, 'http://x').pathname; if (p.endsWith('/')) p += 'index.html';
  try { const b = await readFile(join(ROOT, p)); w.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }); w.end(b); } catch { w.writeHead(404); w.end(); } });
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${srv.address().port}/${existsSync(join(ROOT, 'app', 'index.html')) ? 'app/' : ''}`; // aplikacja web w /app/
/* dane przykładowe (bez prawdziwego planu i nazwisk): nowe urządzenie + przykładowy plan, sprawdzian, praca domowa, karteczki */
const HOURS = ['7:10', '7:45', '8:40', '9:35', '10:30', '11:35', '12:40', '13:45', '14:35', '15:25'];
const PLAN = [
  [[1, 'mat', 'sala 12', ''], [2, 'pol', 'sala 8', ''], [3, 'ang', 'sala 21', ''], [4, 'prz', 'sala 14', ''], [5, 'wf', 'sala gim.', ''], [6, 'his', 'sala 9', '']],
  [[1, 'pol', 'sala 8', ''], [2, 'mat', 'sala 12', ''], [3, 'his', 'sala 9', ''], [4, 'muz', 'sala 3', ''], [5, 'ang', 'sala 21', '']],
  [[1, 'prz', 'sala 14', ''], [2, 'mat', 'sala 12', ''], [3, 'pol', 'sala 8', ''], [4, 'wf', 'sala gim.', ''], [5, 'pla', 'sala 5', '']],
  [[1, 'ang', 'sala 21', ''], [2, 'mat', 'sala 12', ''], [3, 'inf', 'sala 30', ''], [4, 'pol', 'sala 8', ''], [5, 'wyc', 'sala 12', '']],
  [[1, 'his', 'sala 9', ''], [2, 'prz', 'sala 14', ''], [3, 'mat', 'sala 12', ''], [4, 'pol', 'sala 8', ''], [5, 'wf', 'sala gim.', '']],
];
const SEED = {
  'klasaup-install-v1': 'new',
  'sprawdziany-plan': JSON.stringify({ v: 1, hours: HOURS, plan: PLAN, extras: [[['16:00', 'Basen']], [], [['17:00', 'Piłka nożna']], [], []], lunch: [null, null, null, null, null] }),
  'sprawdziany-exams': JSON.stringify([{ id: 'e1', subj: 'math', dz: 'c5', date: '2026-12-09', note: 'ułamki dziesiętne' }, { id: 'h1', kind: 'hw', subj: 'hist', date: '2026-12-08', done: false, note: 'zad. 3' }]),
  'sprawdziany-lnotes': JSON.stringify({ v: 1, notes: { 'info-2026-12-07': 'strój na W-F', 'info-2026-12-07~a1': 'oddać książkę do biblioteki', 'info-2026-12-10': 'wycieczka – 20 zł', '0-1-mat': 'cyrkiel' },
    meta: { 'info-2026-12-07~a1': { s: 'pol', c: 'b' }, 'info-2026-12-10': { c: 'g' } } }),
  'sprawdziany-notepad': JSON.stringify({ v: 1, items: [
    { id: 'n1', t: 'Odbiorę Cię dziś o 15:30 spod szkoły', c: 'o', by: 'mama', d: Date.parse('2026-12-07T07:10:00+01:00') },
    { id: 'n2', t: 'Zebranie z rodzicami we wtorek o 18:00', c: 'b', by: 'tata', d: Date.parse('2026-12-05T19:00:00+01:00'), r: true },
    { id: 'n3', t: 'Spakować strój na basen', c: 'y', by: 'ja', d: Date.parse('2026-12-04T20:00:00+01:00'), r: true }] }),
  'sprawdziany-daysoff': JSON.stringify({ v: 1, d: { '2026-12-11': 'Dzień dyrektorski' }, on: {}, w: 'mazowieckie', men: true }),
  'sprawdziany-lessnotes': JSON.stringify({ v: 1, n: [{ id: 'l1', s: 'hist', date: '2026-12-04', dz: '', title: 'Mieszko I i chrzest Polski', t: 'chrzest Polski – 966 r.\nGniezno – pierwsza stolica', d: 1 }] }),
  'sprawdziany-obwod': JSON.stringify({ v: 1, stars: { 'mul-1': 3, 'mul-2': 2, 'robot-1': 3, 'gear-1': 2 }, best: { 'mul-1': 640, 'mul-2': 420 }, lb: {}, pairs: {}, gates: {}, bin: {}, pw: {}, nick: '',
    pl: { mul: [6, 3120, Date.parse('2026-12-06T17:00:00+01:00')], robot: [2, 200, Date.parse('2026-12-05T18:00:00+01:00')], gear: [1, 67, Date.parse('2026-12-04T18:00:00+01:00')] } }),
  'sprawdziany-mode': 'light',
};
const openAll = p => p.evaluate(() => { for (const d of document.querySelectorAll('#main details')) d.open = true; });
const subj = n => async p => { await openAll(p); await p.evaluate(n => [...document.querySelectorAll('#main [data-act]')].find(x => (x.textContent || '').includes(n) && /subj/.test(x.dataset.act || ''))?.click(), n); };
const SCENES = [
  ['01-dzisiaj', 'hub', []],
  ['02-plan', 'plan', [p => p.locator('#main .les.lc.on').nth(1).click()]],
  ['03-kalendarz', 'hub', [p => p.click('[data-act="cal"]'), p => p.click('[data-act="cal-mode"][data-v="m"]'), p => p.click('[data-act="cal-day"][data-v="2026-12-09"]')]],
  ['04-komunikacja', 'hub', [p => p.locator('.np').evaluate(e => { e.scrollIntoView({ block: 'start' }); scrollBy(0, -110); })], true],
  ['05-matematyka', 'memory', [subj('Matematyka')]],
  ['06-trening', 'memory', [subj('Matematyka'), p => p.locator('#main [data-act]', { hasText: 'Liczby i działania' }).first().click(), p => p.waitForFunction(() => document.querySelector('#math-host')?.shadowRoot?.querySelector('#main')?.textContent.length > 50)]],
  ['07-fiszki', 'memory', [openAll, p => p.click('#main .mm-panel [data-act="mem-start"]'), async p => { const b = p.locator('#main [data-act="mem-intro"]').first(); if (await b.count()) await b.click(); }]],
  ['08-math-lab', 'memory', [openAll, p => p.click('#main [data-act="obw"]'), p => p.click('.obw-circ >> nth=0'), p => p.click('.obw-lvl >> nth=1'),
    ...[0, 1, 2].map(k => async p => { const q = await p.locator('.obw-eq span').first().textContent(); const m = q.match(/(\d+)\s*[×x·]\s*(\d+)/) || q.match(/(\d+)\s*:\s*(\d+)/);
      const ans = !m ? '' : /:/.test(q) && !/×/.test(q) ? String(+m[1] / +m[2]) : String(+m[1] * +m[2]);
      for (const ch of ans) await p.click(`.obw-keys button[aria-label="${ch}"]`); if (k < 2) await p.click('.obw-keys .go'); })]],
  ['09-math-adventure', 'memory', [openAll, p => p.click('#main [data-act*="adv"] >> nth=0')]],
  ['10-gry', 'memory', [openAll, p => p.locator('.gtop').evaluate(e => e.scrollIntoView({ block: 'center' }))], true],
];
await mkdir(OUT, { recursive: true });
const browser = await pw.chromium.launch();
for (const [name, tab, acts, keepScroll] of SCENES) {
  if (ONLY && !name.includes(ONLY)) continue;
  const ctx = await browser.newContext({ viewport: IPAD ? { width: 1032, height: 1376 } : { width: 440, height: 956 }, deviceScaleFactor: IPAD ? 2 : 3, colorScheme: 'light', locale: 'pl-PL', timezoneId: 'Europe/Warsaw' });
  await ctx.addInitScript(s => { if (sessionStorage.getItem('seed')) return; sessionStorage.setItem('seed', '1'); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); }, SEED);
  const page = await ctx.newPage(); await page.clock.setFixedTime(new Date('2026-12-07T09:30:00+01:00'));
  await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await page.goto(BASE); await page.waitForTimeout(800);
  await page.click(`#tabbar [data-v="${tab}"]`); await page.waitForTimeout(300);
  for (const a of acts) { await a(page); await page.waitForTimeout(400); }
  if (!keepScroll) await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(200);
  const png = await page.screenshot({ animations: 'disabled' });
  await sharp(png).flatten({ background: '#ffffff' }).jpeg({ quality: 92 }).toFile(join(OUT, (IPAD ? 'ipad-' : '') + name + '.jpg'));
  console.log('✓', (IPAD ? 'ipad-' : '') + name); await ctx.close();
}
await browser.close(); srv.close();
