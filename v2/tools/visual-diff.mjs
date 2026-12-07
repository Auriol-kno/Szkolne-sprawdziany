/* Porównanie wizualne V2 ↔ V3 (te same dane i czas): node tools/visual-diff.mjs <katalog V2> <katalog V3> [out]
   Zrzuty zakładek Dzisiaj/Plan/Nauka/Postępy, 390 px, jasny i ciemny; liczy piksele różniące się > 8/255. */
import { existsSync } from 'node:fs'; import http from 'node:http'; import { readFile, mkdir } from 'node:fs/promises'; import { join, extname } from 'node:path';
import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);
const pw = (() => { try { return require('playwright'); } catch { return require('/opt/npm-tools/node_modules/playwright'); } })();
const sharp = (() => { try { return require('sharp'); } catch { return require('/opt/npm-tools/node_modules/sharp'); } })();
const [A, B, OUT = '/tmp/vdiff'] = process.argv.slice(2);
const serve = root => new Promise(r => { const s = http.createServer(async (q, w) => { let p = new URL(q.url, 'http://x').pathname; if (p.endsWith('/')) p += 'index.html'; try { const b = await readFile(join(root, p)); w.writeHead(200, { 'content-type': extname(p) === '.html' ? 'text/html; charset=utf-8' : 'image/png' }); w.end(b); } catch { w.writeHead(404); w.end(); } }); s.listen(0, '127.0.0.1', () => r(s)); });
const SEED = { 'sprawdziany-exams': JSON.stringify([{ id: 'e1', subj: 'math', dz: 'c5', date: '2026-12-09', note: 'test' }, { id: 'h1', kind: 'hw', subj: 'hist', date: '2026-12-08', done: false, note: 'zad. 3' }]), 'sprawdziany-lnotes': JSON.stringify({ v: 1, notes: { 'info-2026-12-07': 'strój na W-F', '0-1-mat': 'cyrkiel' } }), 'sprawdziany-mode': 'light', 'klasaup-install-v1': 'old' };
await mkdir(OUT, { recursive: true });
const browser = await pw.chromium.launch(); let bad = 0;
const openSubj = n => `for (const d of document.querySelectorAll('#main details')) d.open = true; [...document.querySelectorAll('#main [data-act]')].find(x => (x.textContent || '').includes('${n}') && /subj/.test(x.dataset.act || ''))?.click();`;
const SC = [['hub', 'hub'], ['plan', 'plan'], ['memory', 'memory'], ['progress', 'progress'], ['memory', 'przedmiot-historia', openSubj('Historia')],
  ['memory', 'dzial-historia', openSubj('Historia'), "document.querySelector('#main .dz').click()"], ['memory', 'przedmiot-matematyka', openSubj('Matematyka')],
  ['memory', 'gry', "for (const d of document.querySelectorAll('#main details')) d.open = true; document.querySelector('#main [data-act=\"games-open\"]').click()"]];
for (const scheme of ['light', 'dark']) for (const [v, name, ...acts] of SC) {
  const shots = [];
  for (const root of [A, B]) {
    const srv = await serve(root); const ctx = await browser.newContext({ viewport: { width: 390, height: 1400 }, colorScheme: scheme, locale: 'pl-PL', timezoneId: 'Europe/Warsaw' });
    await ctx.addInitScript(s => { for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); localStorage.setItem('sprawdziany-mode', 'system'); }, SEED);
    const page = await ctx.newPage(); await page.clock.setFixedTime(new Date('2026-12-07T09:30:00+01:00'));
    await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
    await page.goto(`http://127.0.0.1:${srv.address().port}/${existsSync(join(root, 'app', 'index.html')) ? 'app/' : ''}`); await page.waitForTimeout(600);
    await page.click(`#tabbar [data-v="${v}"]`); await page.waitForTimeout(300);
    for (const a of acts) { await page.evaluate(a); await page.waitForTimeout(250); }
    shots.push(await page.locator('#main').screenshot({ animations: 'disabled' })); // tylko treść widoku (bez nagłówka) await ctx.close(); srv.close();
  }
  const [x, y] = await Promise.all(shots.map(b => sharp(b).raw().toBuffer({ resolveWithObject: true })));
  let diff = 0; const n = Math.min(x.data.length, y.data.length);
  for (let i = 0; i < n; i += x.info.channels) if (Math.abs(x.data[i] - y.data[i]) > 8 || Math.abs(x.data[i + 1] - y.data[i + 1]) > 8 || Math.abs(x.data[i + 2] - y.data[i + 2]) > 8) diff++;
  const same = x.info.width === y.info.width && x.info.height === y.info.height;
  console.log(`${scheme} ${name}: ${diff} różnych pikseli${same ? '' : ' (inny rozmiar!)'}`);
  if (diff || !same) { bad++; await sharp(shots[0]).toFile(join(OUT, `${scheme}-${name}-v2.png`)); await sharp(shots[1]).toFile(join(OUT, `${scheme}-${name}-v3.png`)); }
}
await browser.close(); process.exit(bad ? 1 : 0);
