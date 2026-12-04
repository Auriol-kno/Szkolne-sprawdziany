/* Porównanie startu V2 (baseline) i V3: node tools/perf-compare.mjs base.json v3.json
   Mediana gotowego widoku: > +10 % = ostrzeżenie, > +25 % = błąd (szum CI; potwierdź ponownym pomiarem). */
import { readFileSync, statSync } from 'node:fs';
const [a, b] = process.argv.slice(2).map(p => JSON.parse(readFileSync(p, 'utf8')));
let code = 0; const rows = [];
for (const br of Object.keys(b.perf || {})) {
  const x = a.perf?.[br], y = b.perf[br]; if (!x) continue;
  const d = (y.ready.median - x.ready.median) / x.ready.median * 100;
  rows.push(`${br}: V2 mediana ${x.ready.median} ms (p95 ${x.ready.p95}) → V3 ${y.ready.median} ms (p95 ${y.ready.p95}) = ${d >= 0 ? '+' : ''}${d.toFixed(1)} %`);
  if (d > 25) { code = 1; rows.push(`::error::${br}: regresja startu ${d.toFixed(1)} %`); } else if (d > 10) rows.push(`::warning::${br}: start wolniejszy o ${d.toFixed(1)} %`);
}
console.log(rows.join('\n') || 'brak danych do porównania');
process.exit(code);
