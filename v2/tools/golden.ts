/* Zapisuje odcisk zadań matematyki (stałe seedy) z podanego dokumentu modułu – baseline V2.
   bun run tools/golden.ts <math_app.html z V2> > tests/fixtures/math-golden.json */
import { readFileSync } from 'fs';
import { goldenOf } from './lib/mathGolden';
console.log(JSON.stringify(goldenOf(readFileSync(process.argv[2], 'utf8')), null, 1));
