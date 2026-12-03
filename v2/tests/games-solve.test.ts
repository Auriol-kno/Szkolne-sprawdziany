import { describe, expect, test } from 'bun:test';
const store: Record<string, string> = {}; (globalThis as any).localStorage = { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v; } };
import { SUBJECTS } from '../content/index';
import { makeEngine, timeEn } from '../src/core/games';

/* gra „idealnym graczem”: każda poprawna odpowiedź musi być uznana – wynik 100% */
const SYM = ['○', '△', '◇', '☆', '□'];
function solve(engine: string, e: any) {
  const type = (s: string) => { for (const ch of [...s]) e.on('k', ch); e.on('ok', ''); };
  const next = () => { if (!e.over) e.on('next', ''); };
  switch (engine) {
    case 'cards': { if (e.mode === 'dec') e.on('pick', String(e.t)); else { const bits = e.lit.length; for (let i = 0; i < bits; i++) if (e.t & 2 ** (bits - 1 - i)) e.on('flip', String(i)); e.on('check', ''); } next(); break; }
    case 'duel': type(e.mode === 'dec' ? String(e.t) : e.t.toString(2)); next(); break;
    case 'pizza': if (e.kind === 'left') e.on('pick', `${e.b - e.a}/${e.b}`); else { for (let i = 0; i < e.a + e.c; i++) e.on('sl', String(i)); e.on('check', ''); } next(); break;
    case 'garden': if (e.kind === 'paint') { for (let y = 0; y < e.h; y++) for (let x = 0; x < e.w; x++) e.on('cell', String(y * 8 + x)); e.on('check', ''); } else type(String(e.kind === 'area' ? e.w * e.h : 2 * (e.w + e.h))); next(); break;
    case 'shop': type(`${Math.floor(e.want / 100)},${String(e.want % 100).padStart(2, '0')}`); next(); break;
    case 'machine': if (e.kind === 'build') { let g = 0; while (e.box.some((x: number) => x >= e.b) && g++ < 500) { const i = e.box.findIndex((x: number, k: number) => k > 0 && x >= e.b); e.on('ex', String(i)); } type(e.n.toString(e.b)); } else type(String(e.n)); next(); break;
    case 'ownsys': if (e.kind === 'read') e.on('pick', String(e.n)); else type(e.n.toString(e.b).split('').map((d: string) => SYM[+d]).join('')); next(); break;
    case 'quiz': e.on('pick', e.cur.ok); next(); break;
    case 'mathq': if (e.opts.length) e.on('pick', e.cur.ok); else type(e.cur.ok.replace(/\s/g, '')); next(); break;
    case 'order': for (let i = 0; i < e.cur.steps.length; i++) e.on('put', String(i)); e.on('check', ''); next(); break;
    case 'hangman': for (const ch of new Set(e.w[0].toLowerCase().replace(/[^a-z]/g, ''))) e.on('l', ch as string); next(); break;
    case 'clock': if (e.kind === 'read') e.on('pick', timeEn(e.h, e.m)); else { while (e.sh % 12 !== e.h % 12) e.on('h', '1'); while (e.sm !== e.m) e.on('m', '5'); e.on('check', ''); } next(); break;
    case 'bingo': e.on('b', String(e.call[e.done])); break;
  }
}
describe('gry – idealny gracz ma 100%', () => {
  const all = SUBJECTS.flatMap(s => s.dzialy.flatMap(d => (d.games || []).map(g => ({ s, d, g }))));
  for (const { s, d, g } of all) {
    if (g.engine === 'sort' || g.engine === 'memory') continue; // sortownia i memory: brak stanu do podejrzenia – pokrywa games.test.ts
    test(`${s.id}/${d.id}/${g.id}`, () => {
      for (let run = 0; run < 25; run++) {
        const e: any = makeEngine(g, d);
        if (g.cfg?.skin === 'race') { for (let i = 0; i < 12; i++) solve('quiz', e); for (let i = 0; i < 70; i++) e.tick(); expect(e.over).toBe(true); expect(e.score).toBe(10); continue; }
        let guard = 0; while (!e.over && guard++ < 200) solve(g.engine, e);
        expect(e.over).toBe(true);
        expect(`${e.score}/${e.total}`).toBe(`${e.total}/${e.total}`);
      }
    });
  }
});
