/* Silnik matematyki bez iframe: każdy generator × poziom 150 losowań (seed), klucz daje maksimum,
   brak NaN/undefined; golden – te same seedy dają identyczne zadania jak w wersji V2 (fixtures/math-golden.json). */
import { describe, expect, test } from 'bun:test';
import { readFileSync, existsSync } from 'fs';
import { loadMathEngine, seededRandom, correctValues, type MathQ } from '../src/core/mathEngine';
import { mathHtml, mathEngineJs } from '../tools/lib/mathSource';
import { goldenOf, GOLDEN_NOW as NOW } from '../tools/lib/mathGolden';

const html = mathEngineJs();

test('moduł matematyki składa się z szablonu i silnika', () => {
  const h = mathHtml();
  expect(h.includes('/*@@MATH_ENGINE@@*/')).toBe(false);
  expect(h.includes(html)).toBe(true);
  expect(/<\/script/i.test(html)).toBe(false);
});
const N = 150;

function clean(q: MathQ) {
  const bad = /\bundefined\b|\bNaN\b|\[object Object\]/;
  expect(typeof q.html).toBe('string');
  expect(q.html.length).toBeGreaterThan(0);
  expect(bad.test(q.html)).toBe(false);
  expect(Array.isArray(q.fields) && q.fields.length > 0).toBe(true);
  for (const fd of q.fields) {
    expect(fd.ans === undefined || fd.ans === null).toBe(false);
    if (typeof fd.ans === 'number') expect(Number.isFinite(fd.ans)).toBe(true);
    if (fd.kind === 'sel') expect((fd.opts || []).some(o => o[0] === fd.ans)).toBe(true);
    if (fd.kind === 'frac') expect((fd.ans as number[]).every(Number.isFinite)).toBe(true);
    if (fd.label) expect(bad.test(fd.label)).toBe(false);
  }
}

describe('silnik matematyki', () => {
  const E = loadMathEngine(html, { random: seededRandom(1), now: NOW });
  test('każdy temat ma generator i dział', () => {
    const ch = new Set(E.CH.map(c => c.id));
    for (const t of E.TOPICS) { expect(typeof E.G[t.id]).toBe('function'); expect(ch.has(t.ch)).toBe(true); }
  });
  for (const t of E.TOPICS) for (const L of [1, 2, 3]) test(`${t.id} poziom ${L}: ${N} losowań, klucz = maksimum`, () => {
    const e = loadMathEngine(html, { random: seededRandom(L * 7919 + t.id.length), now: NOW });
    for (let i = 0; i < N; i++) {
      const q = e.makeQ(t.id, L, undefined, true);
      clean(q);
      const g = e.gradeQ(q, correctValues(q));
      if (g.pts !== g.max) throw new Error(`${t.id} L${L} #${i}: klucz daje ${g.pts}/${g.max} – ${q.html.slice(0, 160)}`);
      const wrong = e.gradeQ(q, q.fields.map(() => '___'));
      expect(wrong.pts).toBe(0);
    }
  });
  test('ułamki równoważne i przecinek/kropka', () => {
    expect(E.chkField({ kind: 'frac', ans: [0, 1, 2] }, ['', '2', '4'])).toBe(true);
    expect(E.chkField({ kind: 'frac', ans: [0, 1, 2], exact: true }, ['', '2', '4'])).toBe(false);
    expect(E.chkField({ kind: 'frac', ans: [1, 1, 2], form: 'mixed' }, ['', '3', '2'])).toBe(false);
    expect(E.chkField({ kind: 'frac', ans: [1, 1, 2] }, ['', '3', '2'])).toBe(true);
    expect(E.chkField({ kind: 'dec', ans: 0.5 }, '0,5')).toBe(true);
    expect(E.chkField({ kind: 'dec', ans: 0.5 }, '0.50')).toBe(true);
    expect(E.chkField({ kind: 'dec', ans: 0.5 }, '0,6')).toBe(false);
    expect(E.chkField({ ans: 1200 }, '1 200')).toBe(true);
    expect(E.chkField({ ans: -3 }, '−3')).toBe(true);
  });
  test('ciekawostki nie podają stron materiału', () => {
    for (const f of E.FUN) expect(/\bs\.\s*\d/.test(f.pg)).toBe(false);
  });
});

describe('golden V2 ↔ V3', () => {
  const p = new URL('./fixtures/math-golden.json', import.meta.url).pathname;
  test('te same seedy dają te same zadania co w V2', () => {
    expect(existsSync(p)).toBe(true);
    const want = JSON.parse(readFileSync(p, 'utf8')) as Record<string, string>;
    const got = goldenOf(html);
    expect(Object.keys(got).sort()).toEqual(Object.keys(want).sort());
    for (const k of Object.keys(want)) expect(`${k}:${got[k]}`).toBe(`${k}:${want[k]}`);
  });
});
