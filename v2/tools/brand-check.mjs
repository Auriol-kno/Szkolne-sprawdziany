/* Kontrola spójności kolorów marki (docs/KOLORY.md): zieleń w ikonie = --lime motywu KlasaUp, ikona bez wtopionej ramki.
   node tools/brand-check.mjs  (z katalogu v2) – kod wyjścia 1 przy niezgodności */
import { createRequire } from 'node:module'; import { readFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const sharp = (() => { try { return require('sharp'); } catch { return require('/opt/npm-tools/node_modules/sharp'); } })();
const LIME = '#D4FF1F', hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
let bad = 0; const fail = m => { console.error('✗ ' + m); bad++; }, ok = m => console.log('✓ ' + m);
const themes = readFileSync('src/themes.ts', 'utf8');
const kl = themes.slice(themes.indexOf("id: 'klasaup'"), themes.indexOf("id: 'komiks'"));
const limes = kl.match(/'--lime': '(#[0-9A-F]{6})'/gi) || [];
limes.length && limes.every(m => m.includes(LIME)) ? ok(`motyw KlasaUp: --lime = ${LIME}`) : fail(`motyw KlasaUp: --lime różne od ${LIME}`);
for (const f of process.argv.slice(2).length ? process.argv.slice(2) : ['../ios-app/AppIcon-1024.png', '../icon-512.png', '../apple-touch-icon.png']) {
  const { data, info } = await sharp(f).removeAlpha().raw().toBuffer({ resolveWithObject: true }); const W = info.width, px = (x, y) => [...data.subarray((y * W + x) * 3, (y * W + x) * 3 + 3)];
  if (info.channels !== 3) fail(`${f}: ma kanał alfa`);
  const cnt = new Map(); for (let i = 0; i < data.length; i += 3) { const p = [data[i], data[i + 1], data[i + 2]]; if (p[1] > 200 && p[2] < 120 && p[0] < 235) { const k = p.join(); cnt.set(k, (cnt.get(k) || 0) + 1); } }
  // najczęstsze odcienie zieleni (jaśniejsza część słupków i napisu „UP” = kolor przycisku menu; ciemniejsza to cień)
  const tops = [...cnt.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(e => e[0].split(',').map(Number));
  const best = tops.sort((a, b) => d(a, hex(LIME)) - d(b, hex(LIME)))[0] || [0, 0, 0];
  d(best, hex(LIME)) <= 14 ? ok(`${f}: zieleń ${best} ≈ ${LIME}`) : fail(`${f}: zieleń ${best} ≠ ${LIME}`);
  // róg ikony i tło tuż w środku (po przekątnej) muszą mieć ten sam kolor – inaczej w grafice jest wtopiony zaokrąglony kwadrat
  const s = Math.round(W * 0.012), q = Math.round(W * 0.12), corner = px(s, s), inner = px(q, q);
  d(corner, inner) <= 9 ? ok(`${f}: róg = tło (bez ramki)`) : fail(`${f}: róg ${corner} ≠ tło ${inner} – w grafice jest ramka`);
}
process.exit(bad ? 1 : 0);
