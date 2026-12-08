import { test, expect, beforeEach, afterAll } from 'bun:test';
import { MemoryKV, setKV } from '../src/infra/storage';
import { aiPrompt, importAI, loadMy, toSchoolTest, printHTML } from '../src/core/mytests';
import { vName } from '../src/core/school';
import { SUBJECTS } from '../content/index';

const T = (n: number, x: number) => ({ pts: 2, q: `Oblicz ${x} + ${n}`, f: [{ l: 'a)', k: 'n', a: x + n }], ex: 'Dodaj.' });
const reply = (b = 2) => '```json\n' + JSON.stringify({ title: 'Ułamki', info: 'grupa A, 2 zadania', date: '2026-12-08', variants: {
  orig: [T(1, 10), T(2, 20)], v1: Array.from({ length: b }, (_, i) => T(i + 5, 30)), v2: [T(1, 40), T(2, 50)] } }) + '\n```';

beforeEach(() => setKV(new MemoryKV()));
afterAll(() => setKV(null));

test('polecenie: tylko druk, bez pisma odręcznego, Grupa B jako v1', () => {
  const s = SUBJECTS[0], p = aiPrompt(s, s.dzialy[0], 'to grupa A');
  expect(p).toContain('tylko tekst DRUKOWANY'); expect(p).toContain('pismo odręczne'); expect(p).toContain('DRUGĄ GRUPĘ jako "v1"'); expect(p).toContain('Uwagi: to grupa A');
});

test('import: Grupa B ma nazwę na liście, w ćwiczeniu i na wydruku', () => {
  const s = SUBJECTS[0], t = importAI(reply(), s, s.dzialy[0]);
  expect(t.names).toEqual({ v1: 'Grupa B' }); expect(loadMy()).toHaveLength(1);
  const st = toSchoolTest(t);
  expect(vName(st, 'v1')).toBe('Grupa B'); expect(vName(st, 'v2')).toBe('Wariant 2'); expect(vName(st, 'orig')).toBe('Grupa A (oryginał)');
  expect(st.info).toBe('2 zadania, 4 p. · ze zdjęć'); expect(st.title).toBe('Ułamki');
  expect(printHTML(t, 'v1', true, '')).toContain('<small>Grupa B</small>');
  expect(printHTML(t, 'orig', false, '')).toContain('Grupa A (oryginał)');
  expect(st.build('v1').tasks[0].q).toBe('Oblicz 30 + 5');
});

test('Grupa B z inną liczbą zadań – czytelny błąd, nic nie zapisane', () => {
  const s = SUBJECTS[0];
  expect(() => importAI(reply(3), s, s.dzialy[0])).toThrow('Grupa B ma 3 zadań');
  expect(loadMy()).toHaveLength(0);
});

test('oryginał ze zdjęcia to grupa B → druga grupa to Grupa A', () => {
  const s = SUBJECTS[0];
  const t = importAI(reply().replace('grupa A, 2 zadania', 'Oryginał ze zdjęć oznaczony jako grupa B. Warianty v1–v5 …'), s, s.dzialy[0]);
  const st = toSchoolTest(t);
  expect(vName(st, 'v1')).toBe('Grupa A'); expect(vName(st, 'orig')).toBe('Grupa B (oryginał)');
  expect(st.info).toBe('2 zadania, 4 p. · ze zdjęć');
  const t2 = importAI(reply().replace('"date"', '"grupa":"B","date"'), s, s.dzialy[0], false);
  expect(t2.group).toBe('B'); expect(loadMy()).toHaveLength(1);
});

test('wbudowany sprawdzian „Systemy zapisywania liczb”: tylko prawdziwe grupy A i B', async () => {
  const { systemyLiczb: t } = await import('../content/math/sprawdziany/systemy-zapisywania-liczb');
  expect(t.vars).toEqual(['orig', 'v1']); expect(vName(t, 'orig')).toBe('Grupa A'); expect(vName(t, 'v1')).toBe('Grupa B');
  const A = t.build('orig').tasks, B = t.build('v1').tasks;
  expect(A[0].f[0].a).toBe(34108); expect(B[0].f[0].a).toBe(73403);
  expect(B[3].f.map(f => f.a)).toEqual([3, 3075, 4321, 210, 400, 57]);
  expect(B[9].f.map(f => f.a)).toEqual(['LXVIII', 'XCIX', 'XIII']);
  expect(B[10].f[0].a).toBe(13 * 60 + 25); expect(B[11].f[0].a).toEqual([3, 60]);
  expect(B.reduce((s, q) => s + q.pts, 0)).toBe(25);
  expect(printHTML(t, 'v1', false, '')).toContain('<small>Grupa B</small>');
});
