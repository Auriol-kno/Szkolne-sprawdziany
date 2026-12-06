/* Warsztat: generatory 4 gier (poprawne odpowiedzi), plansze robota rozwiązywalne w limicie bloków, interpreter pętli. */
import { expect, test } from 'bun:test';
import { WLEVELS, wTask, robotTask, runProgram, expand, progLen, robotStars, lcm, wStars, type Cmd } from '../src/core/warsztat';
import { seededRandom } from '../src/core/mathEngine';

test('każdy poziom (bez robota): 300 zadań, odpowiedź spójna z treścią', () => {
  const rnd = seededRandom(5);
  for (const l of WLEVELS.filter(l => l.w !== 'robot')) for (let i = 0; i < 300; i++) {
    const t = wTask(l, rnd);
    expect(t.k === 'robot').toBe(false);
    if (t.k === 'num') { expect(Number.isInteger(t.ans)).toBe(true); expect(t.ans).toBeGreaterThan(0); expect(t.q.length).toBeGreaterThan(10); expect(t.hint.length).toBeGreaterThan(10); }
    if (t.k === 'choice') { expect(t.ans).toBeGreaterThanOrEqual(0); expect(new Set(t.opts).size).toBe(t.opts.length); expect(t.opts.length).toBeGreaterThanOrEqual(2); }
    if (t.k === 'steps') { expect(t.ans.length).toBe(8); }
    if (t.k === 'num' && t.vis?.t === 'gears' && l.id === 'gear-4') expect(t.ans).toBe(lcm(t.vis.teeth[0], t.vis.teeth[1]));
    if (t.k === 'num' && t.vis?.t === 'poly') expect(t.ans).toBe(lcm(t.vis.a, t.vis.b));
    if (t.k === 'num' && t.vis?.t === 'steps') expect(t.ans).toBe(parseInt(t.vis.bits.join(''), 2));
    if (t.k === 'choice' && t.vis?.t === 'notes') { const sum = t.vis.notes.reduce((s, v) => s + Math.abs(v), 0); expect(sum).toBe(4); }
    if (t.k === 'choice' && l.id === 'gear-2' && t.vis?.t === 'gears') expect(t.opts[t.ans]).toBe(t.vis.teeth.length % 2 ? 'w prawo ↻' : 'w lewo ↺');
  }
});

test('robot: wzorcowe programy zbierają wszystkie baterie w limicie bloków (3★)', () => {
  const sol: Cmd[][] = [
    ['P4', 'F', 'E'],
    ['F', 'F', 'L', 'F', 'F'],
    ['P4', 'F', 'F', 'R', 'E'],
    ['P3', 'F', 'L', 'F', 'R', 'E'],
    ['P4', 'F', 'E', 'R', 'F', 'R', 'P3', 'F', 'E'],
    ['P2', 'F', 'E', 'R', 'P3', 'F', 'E', 'L', 'F', 'R', 'P2', 'F', 'E', 'L', 'P2', 'F', 'E'],
  ];
  sol.forEach((p, i) => {
    const t = robotTask(i + 1); if (t.k !== 'robot') throw new Error();
    const s = runProgram(t.map, p);
    expect(s.crash).toBe(false); expect(s.done).toBe(true); expect(robotStars(progLen(p), t.par)).toBe(3);
  });
  expect(WLEVELS.filter(l => l.w === 'robot').length).toBe(sol.length);
});

test('robot: pętle zagnieżdżone, rozbicie o ścianę i krawędź', () => {
  expect(expand(['P2', 'F', 'P3', 'L', 'E', 'E']).join('')).toBe('FLLLFLLL');
  expect(expand(['P2', 'F']).join('')).toBe('FF');
  const t = robotTask(6); if (t.k !== 'robot') throw new Error();
  expect(runProgram(t.map, ['P3', 'F', 'E']).crash).toBe(true);           // ściana na (3,0)
  const t1 = robotTask(1); if (t1.k !== 'robot') throw new Error();
  expect(runProgram(t1.map, ['L', 'P5', 'F', 'E']).crash).toBe(true);     // wyjazd za planszę
  expect(wStars(0)).toBe(3); expect(wStars(3)).toBe(2); expect(wStars(6)).toBe(1);
});
