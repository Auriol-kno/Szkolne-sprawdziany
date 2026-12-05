/* Świadoma zmiana treści zadań: przelicza odcisk wskazanych tematów z bieżącego silnika (V3) i zapisuje w fixtures.
   bun run tools/golden-update.ts kang   – pozostałe tematy zostają bez zmian (nadal muszą zgadzać się z V2). */
import { readFileSync, writeFileSync } from 'fs';
import { mathEngineJs } from './lib/mathSource';
import { goldenOf } from './lib/mathGolden';
const ids = new Set(process.argv.slice(2));
if (!ids.size) throw new Error('Podaj id tematów, np. kang');
const p = new URL('../tests/fixtures/math-golden.json', import.meta.url).pathname;
const want = JSON.parse(readFileSync(p, 'utf8')) as Record<string, string>;
const got = goldenOf(mathEngineJs());
for (const k of Object.keys(got)) if (ids.has(k.split('/')[0])) want[k] = got[k];
writeFileSync(p, JSON.stringify(want, null, 1) + '\n');
console.log([...ids].join(', ') + ' – zaktualizowano');
