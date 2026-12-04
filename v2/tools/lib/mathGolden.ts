/* Odcisk (golden) zadań matematyki dla stałych seedów – porównanie V2 ↔ V3 (tylko testy / narzędzia). */
import { createHash } from 'crypto';
import { loadMathEngine, seededRandom } from '../../src/core/mathEngine';
export const GOLDEN_NOW = Date.UTC(2026, 10, 25, 10, 0, 0);
export function goldenOf(src: string): Record<string, string> {
  const out: Record<string, string> = {};
  const E0 = loadMathEngine(src, { now: GOLDEN_NOW });
  for (const t of E0.TOPICS) for (const L of [1, 2, 3]) {
    const e = loadMathEngine(src, { random: seededRandom(1000 + L), now: GOLDEN_NOW });
    const h = createHash('sha256');
    for (let i = 0; i < 20; i++) { const q = e.makeQ(t.id, L, undefined, true); h.update(JSON.stringify([q.html, q.fields])); }
    out[`${t.id}/${L}`] = h.digest('hex').slice(0, 16);
  }
  return out;
}
