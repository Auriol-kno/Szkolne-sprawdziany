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
const BASE = `http://127.0.0.1:${srv.address().port}/`;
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
  'sprawdziany-lnotes': JSON.stringify({ v: 1, notes: { 'info-2026-12-07': 'strój na W-F', '0-1-mat': 'cyrkiel' } }),
  'sprawdziany-mode': 'light',
};
const openAll = p => p.evaluate(() => { for (const d of document.querySelectorAll('#main details')) d.open = true; });
const subj = n => async p => { await openAll(p); await p.evaluate(n => [...document.querySelectorAll('#main [data-act]')].find(x => (x.textContent || '').includes(n) && /subj/.test(x.dataset.act || ''))?.click(), n); };
const SCENES = [
  ['01-dzisiaj', 'hub', []],
  ['02-plan', 'plan', []],
  ['03-matematyka', 'memory', [subj('Matematyka')]],
  ['04-trening', 'memory', [subj('Matematyka'), p => p.locator('#main [data-act]', { hasText: 'Liczby i działania' }).first().click(), p => p.waitForFunction(() => document.querySelector('#math-host')?.shadowRoot?.querySelector('#main')?.textContent.length > 50)]],
  ['05-fiszki', 'memory', [openAll, p => p.click('#main .mm-panel [data-act="mem-start"]'), async p => { const b = p.locator('#main [data-act="mem-intro"]').first(); if (await b.count()) await b.click(); }]],
  ['06-math-adventure', 'memory', [openAll, p => p.click('#main [data-act*="adv"] >> nth=0')]],
  ['07-gry', 'memory', [openAll, p => p.click('#main [data-act="games-open"]')]],
];
await mkdir(OUT, { recursive: true });
const browser = await pw.chromium.launch();
for (const [name, tab, acts] of SCENES) {
  if (ONLY && !name.includes(ONLY)) continue;
  const ctx = await browser.newContext({ viewport: IPAD ? { width: 1032, height: 1376 } : { width: 440, height: 956 }, deviceScaleFactor: IPAD ? 2 : 3, colorScheme: 'light', locale: 'pl-PL', timezoneId: 'Europe/Warsaw' });
  await ctx.addInitScript(s => { if (sessionStorage.getItem('seed')) return; sessionStorage.setItem('seed', '1'); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); }, SEED);
  const page = await ctx.newPage(); await page.clock.setFixedTime(new Date('2026-12-07T09:30:00+01:00'));
  await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await page.goto(BASE); await page.waitForTimeout(800);
  await page.click(`#tabbar [data-v="${tab}"]`); await page.waitForTimeout(300);
  for (const a of acts) { await a(page); await page.waitForTimeout(400); }
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(200);
  const png = await page.screenshot({ animations: 'disabled' });
  await sharp(png).flatten({ background: '#ffffff' }).jpeg({ quality: 92 }).toFile(join(OUT, (IPAD ? 'ipad-' : '') + name + '.jpg'));
  console.log('✓', (IPAD ? 'ipad-' : '') + name); await ctx.close();
}
await browser.close(); srv.close();
