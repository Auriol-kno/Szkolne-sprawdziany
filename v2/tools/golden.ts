/* Zapisuje odcisk zadań matematyki (stałe seedy) z dokumentu modułu V2 – baseline do testu golden.
   bun run tools/golden.ts <math_app.html z V2> > tests/fixtures/math-golden.json
   INTENTIONAL = świadome zmiany tekstu w V3 (bez zmiany logiki) nakładane na źródło V2 przed liczeniem odcisku –
   dzięki temu wszystkie pozostałe zadania muszą być bajt w bajt takie jak w V2.
   2026-12-05: odciski kang/1–3 w fixtures zaktualizowane ręcznie (usunięte dopiski źródeł „Kangur …”, logika bez zmian);
   pozostałe 204 odciski sprawdzone – identyczne. */
import { readFileSync } from 'fs';
import { goldenOf } from './lib/mathGolden';
export const INTENTIONAL: [string, string][] = [
  ["'W krainie łamigłówek, s. 236'", "'klasyczna gra logiczna'"], // zasada rodzica: bez odwołań do stron materiałów
];
let src = readFileSync(process.argv[2], 'utf8');
for (const [a, b] of INTENTIONAL) { if (!src.includes(a)) throw new Error('Brak w V2: ' + a); src = src.replace(a, b); }
console.log(JSON.stringify(goldenOf(src), null, 1));
