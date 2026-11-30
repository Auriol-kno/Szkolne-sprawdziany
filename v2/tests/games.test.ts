import { describe, expect, test } from 'bun:test';
const store: Record<string, string> = {}; (globalThis as any).localStorage = { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v; } };
import { SUBJECTS } from '../content/index';
import { makeEngine } from '../src/core/games';

/* każda gra w każdym dziale: start, kilka losowych akcji, brak NaN/undefined w HTML */
describe('gry', () => {
  const all = SUBJECTS.flatMap(s => s.dzialy.flatMap(d => (d.games || []).map(g => ({ s, d, g }))));
  test('są gry w każdym przedmiocie', () => { for (const s of SUBJECTS) expect(s.dzialy.some(d => d.games?.length)).toBe(true); expect(all.length).toBeGreaterThan(40); });
  for (const { s, d, g } of all) test(`${s.id}/${d.id}/${g.id}`, () => {
    for (let run = 0; run < 15; run++) {
      const e = makeEngine(g, d);
      expect(e.total).toBeGreaterThan(0);
      for (let step = 0; step < 400 && !e.over; step++) {
        const html = e.view();
        expect(/NaN|undefined|\[object/.test(html)).toBe(false);
        const acts = [...html.matchAll(/data-g="([^"]+)" data-v="([^"]*)"(?![^>]*disabled)/g)].map(m => [m[1], m[2]]);
        if (!acts.length) break;
        const pref = acts.find(a => a[0] === 'next') || acts.find(a => a[0] === 'check' || a[0] === 'ok') && Math.random() < 0.3 && acts.find(a => a[0] === 'check' || a[0] === 'ok') || acts[Math.floor(Math.random() * acts.length)];
        e.on(pref[0], pref[1].replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"'));
        e.tick?.();
      }
      expect(e.score).toBeGreaterThanOrEqual(0);
    }
  });
});
