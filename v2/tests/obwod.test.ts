/* Obwód ×: zadania (poprawne odpowiedzi, zakres poziomów), punkty, opanowanie tabliczki, tablica rekordów. */
import { expect, test } from 'bun:test';
import { LEVELS, nextTask, gateOut, answer, newRun, volt, starsOf, recordTask, mastery, weakPairs, rankOf, addRecord, load, save, unlocked, toBits, fromBits, hintOf, KEY, REACTOR, type Task, type ObwSave } from '../src/core/obwod';
import { seededRandom } from '../src/core/mathEngine';

class Mem { m = new Map<string, string>(); get length() { return this.m.size; } key(i: number) { return [...this.m.keys()][i] ?? null; } getItem(k: string) { return this.m.get(k) ?? null; } setItem(k: string, v: string) { this.m.set(k, v); } removeItem(k: string) { this.m.delete(k); } clear() { this.m.clear(); } }
const blank = (): ObwSave => load(new Mem() as any);

test('każdy poziom: 300 zadań z poprawną odpowiedzią i w zakresie poziomu', () => {
  const rnd = seededRandom(11);
  for (const l of LEVELS) {
    let prev: Task | undefined;
    for (let i = 0; i < 300; i++) {
      const t = nextTask(l, blank(), rnd, prev); prev = t;
      if (t.k === 'mul') { expect(t.ans).toBe(t.a * t.b); if (l.id === 'mul-3') expect([6, 7].includes(t.a) || [6, 7].includes(t.b)).toBe(true); expect(t.a).toBeLessThanOrEqual(10); }
      else if (t.k === 'div') { expect(t.b * t.ans).toBe(t.a); expect(t.b).toBeGreaterThan(0); }
      else if (t.k === 'pow') { expect(t.ans).toBe(t.a ** t.e); expect(t.ans).toBeLessThanOrEqual(100); }
      else if (t.k === 'root') { expect(t.ans ** t.n).toBe(t.x); expect(t.x).toBeLessThanOrEqual(100); }
      else if (t.k === 'gate') { const v = t.g2 ? gateOut(t.g2, gateOut(t.g, t.ins[0], t.ins[1]), t.ins[2]) : gateOut(t.g, t.ins[0], t.ins[1]); expect(t.ans).toBe(v); expect([0, 1]).toContain(t.ans); if (l.id === 'gate-1') expect(['NOT', 'AND']).toContain(t.g); }
      else { expect(t.ans).toBe(t.v); expect(t.v).toBeLessThan(2 ** t.bits); expect(t.v).toBeGreaterThan(0); expect(fromBits(toBits(t.v, t.bits))).toBe(t.v); }
      expect(hintOf(t).length).toBeGreaterThan(10);
    }
  }
});

test('bramki: tablice prawdy', () => {
  const tt = (g: any) => [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => gateOut(g, a, b)).join('');
  expect(tt('AND')).toBe('0001'); expect(tt('OR')).toBe('0111'); expect(tt('XOR')).toBe('0110'); expect(tt('NAND')).toBe('1110'); expect(tt('NOR')).toBe('1000');
  expect(gateOut('NOT', 0)).toBe(1); expect(gateOut('NOT', 1)).toBe(0);
});

test('punkty: napięcie co 3 trafienia, reaktor → TURBO ×2, błąd = −3 s i napięcie ×1', () => {
  const r = newRun('mul-1', 0);
  for (let i = 0; i < 3; i++) answer(r, true, 1000);
  expect(volt(r.streak)).toBe(2); expect(r.score).toBe(30);
  for (let i = 3; i < REACTOR; i++) answer(r, true, 1000);
  expect(r.turbos).toBe(1); expect(r.turboUntil).toBeGreaterThan(1000);
  const before = r.score; answer(r, true, 2000); expect(r.score - before).toBe(10 * volt(10) * 2);
  const end = r.end; answer(r, false, 3000); expect(r.end).toBe(end - 3000); expect(r.streak).toBe(0);
  expect(starsOf(LEVELS[0], 9)).toBe(0); expect(starsOf(LEVELS[0], 10)).toBe(1); expect(starsOf(LEVELS[0], 30)).toBe(3);
});

test('opanowanie tabliczki i pary do naprawy', () => {
  const s = blank();
  for (let i = 0; i < 3; i++) recordTask(s, { k: 'mul', a: 3, b: 4, ans: 12 }, true);
  recordTask(s, { k: 'mul', a: 7, b: 8, ans: 56 }, false); recordTask(s, { k: 'div', a: 56, b: 8, ans: 7 }, true);
  expect(mastery(s, 3, 4)).toBe(2); expect(mastery(s, 4, 3)).toBe(2);
  expect(mastery(s, 7, 8)).toBe(1); expect(mastery(s, 9, 9)).toBe(0);
  expect(weakPairs(s)).toEqual([[7, 8]]);
  const fix = nextTask('fix', s, seededRandom(1)); expect(fix.k === 'mul' && [fix.a, fix.b].sort().join()).toBe('7,8');
});

test('tablica rekordów: top 5, ksywka do 8 znaków, zapis i odczyt', () => {
  const s = blank(), st = new Mem();
  for (const p of [500, 900, 300, 700, 100]) addRecord(s, 'mul', 'gracz', p, '2026-12-06');
  expect(s.lb.mul.map(r => r.p)).toEqual([900, 700, 500, 300, 100]);
  expect(rankOf(s, 'mul', 50)).toBe(-1); expect(rankOf(s, 'mul', 800)).toBe(1);
  expect(addRecord(s, 'mul', 'superdługa ksywka!', 1000, '2026-12-06')).toBe(0);
  expect(s.lb.mul[0].n).toBe('SUPERDŁU'); expect(s.lb.mul.length).toBe(5);
  s.stars['mul-1'] = 2; save(s, st as any);
  const b = load(st as any); expect(b.lb.mul[0].p).toBe(1000); expect(b.stars['mul-1']).toBe(2); expect(JSON.parse(st.getItem(KEY)!).v).toBe(1);
  expect(unlocked(b, LEVELS.find(l => l.id === 'mul-2')!)).toBe(true); expect(unlocked(b, LEVELS.find(l => l.id === 'mul-3')!)).toBe(false);
  expect(unlocked(b, LEVELS.find(l => l.id === 'gate-ch')!)).toBe(true);
});
