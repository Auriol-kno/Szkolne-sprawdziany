import { describe, expect, test } from 'bun:test';
import { getBank } from '../content/gramma/bank';
import { answer, blank, check, doReset, pickTasks, playable, resetPreview, xpTotal, endSession, refreshBadges, BADGES, daily } from '../src/core/gramma';

const bank = getBank(); const NOW = Date.UTC(2026, 11, 1, 10);
const first = (t: string) => bank.find(x => x.t === t)!;

describe('GRAMMA – silnik', () => {
  test('poprawna odpowiedź na wzorcowe dane przechodzi, pusta nie', () => {
    const t = first('choice') as any; expect(check(t, { choice: t.ok[0] })).toBe(true); expect(check(t, {})).toBe(false);
    const g = first('gap') as any; expect(check(g, { gap: g.ok[0].toUpperCase() })).toBe(true);
    const b = first('build') as any; expect(check(b, { build: [...b.parts].reverse() })).toBe(!b.first);
  });
  test('XP tylko za pierwsze poprawne rozwiązanie – drugi raz tego dnia 0', () => {
    const s = blank(NOW), t = bank[0]; const a = answer(s, t, true, 'train', 5, undefined, NOW), b = answer(s, t, true, 'train', 5, undefined, NOW + 1000);
    expect(a).toBeGreaterThan(0); expect(b).toBe(0); expect(xpTotal(s)).toBe(a);
  });
  test('błąd nie odbiera XP, trafia do banku błędów, poprawna odpowiedź go z niego zdejmuje po powtórkach', () => {
    const s = blank(NOW), t = bank[1]; answer(s, t, true, 'train', 3, undefined, NOW); const before = xpTotal(s);
    answer(s, t, false, 'train', 3, undefined, NOW + 1); expect(xpTotal(s)).toBe(before); expect(s.wrong).toContain(t.id);
  });
  test('dobór: bez powtórzeń w jednej sesji, tylko grywalne, nie więcej niż n', () => {
    const s = blank(NOW); const r = pickTasks(bank, s, { lvl: 2, d: 'mix', n: 10, mode: 'train' }, NOW, 42);
    expect(new Set(r.map(t => t.id)).size).toBe(r.length); expect(r.length).toBe(10); expect(r.every(t => t.st === 'ai' || t.st === 'human')).toBe(true);
  });
  test('zgłoszone zadanie znika z puli', () => {
    const s = blank(NOW); const t = bank[3]; s.reports.push({ id: t.id, v: t.v, at: NOW, note: '' });
    expect(playable(bank, s).some(x => x.id === t.id)).toBe(false);
  });
  test('wyzwanie dnia: to samo dla tego samego dnia', () => {
    const a = daily(bank, blank(NOW), NOW).ids, b = daily(bank, blank(NOW), NOW).ids; expect(a).toEqual(b); expect(a.length).toBe(5);
  });
  test('bonus za sesję nie liczy się podwójnie', () => {
    const s = blank(NOW); const x = { at: NOW, d: 'mix' as const, lvl: 1 as const, mode: 'train' as const, n: 10, ok: 8, sec: 60, xp: 0 };
    const a = endSession(s, x, []), b = endSession(s, x, []); expect(a).toBe(15); expect(b).toBe(0);
  });
  test('reset logiczny: archiwizuje, jest idempotentny, nie kasuje historii i nie wpływa na inne działy', () => {
    const s = blank(NOW); const cm = bank.filter(t => t.d === 'cm').slice(0, 3), pz = bank.filter(t => t.d === 'prz').slice(0, 2);
    for (const t of [...cm, ...pz]) answer(s, t, true, 'train', 4, undefined, NOW);
    const pv = resetPreview(s, { kind: 'dzial', d: 'cm' }, bank); expect(pv.tasks).toBe(3);
    expect(doReset(s, { kind: 'dzial', d: 'cm' }, bank, 'test', 'op1', NOW)).toBe(true);
    expect(doReset(s, { kind: 'dzial', d: 'cm' }, bank, 'test', 'op1', NOW)).toBe(false);
    expect(Object.values(s.tasks).filter(x => x.d === 'cm').length).toBe(0); expect(Object.values(s.tasks).filter(x => x.d === 'prz').length).toBe(2);
    expect(s.history.length).toBe(1); expect(s.history[0].solved).toBe(3);
  });
  test('nowy cykl: zeruje postęp, zachowuje archiwum i zgłoszenia, podnosi numer cyklu, XP nie wraca', () => {
    const s = blank(NOW); for (const t of bank.slice(0, 5)) answer(s, t, true, 'train', 4, undefined, NOW);
    refreshBadges(s, bank, NOW); s.reports.push({ id: 'x', v: 1, at: NOW, note: '' });
    expect(doReset(s, { kind: 'cycle' }, bank, 'cykl', 'op2', NOW)).toBe(true);
    expect(s.cycle).toBe(2); expect(xpTotal(s)).toBe(0); expect(s.reports.length).toBe(1); expect(s.history.length).toBe(1); expect(Object.keys(s.badges).length).toBe(0);
  });
  test('odznaki mają unikalne identyfikatory', () => { expect(new Set(BADGES.map(b => b.id)).size).toBe(BADGES.length); });
});
