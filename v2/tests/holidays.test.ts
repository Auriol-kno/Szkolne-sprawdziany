/* Święta i dni wolne od szkoły. */
import { afterAll, describe, expect, test } from 'bun:test';
import { easter, schoolYearEnd, schoolYearStart, officialDaysOff, dayOff, setOwnOff, loadOwn, OWN } from '../src/core/holidays';
import { MemoryKV, setKV } from '../src/infra/storage';
afterAll(() => setKV(null));
describe('święta i dni wolne', () => {
  test('Wielkanoc', () => {
    expect([2025, 2026, 2027, 2028].map(y => { const e = easter(y); return `${e.getMonth() + 1}-${e.getDate()}`; })).toEqual(['4-20', '4-5', '3-28', '4-16']);
  });
  test('rok szkolny: koniec w piątek po 20 VI, początek 1 IX albo poniedziałek', () => {
    expect(schoolYearEnd(2027).getDate()).toBe(25); expect(schoolYearEnd(2026).getDate()).toBe(26);
    expect(schoolYearStart(2026).getDate()).toBe(1); expect(schoolYearStart(2028).getDate()).toBe(4); // 1.09.2028 to piątek
  });
  test('święta państwowe i przerwy', () => {
    const m = officialDaysOff(2027);
    expect(m.get('2027-01-06')?.name).toBe('Trzech Króli'); expect(m.get('2027-12-24')?.kind).toBe('holiday');
    expect(m.get('2027-05-27')?.name).toBe('Boże Ciało'); expect(m.get('2027-03-25')?.kind).toBe('break'); expect(m.get('2027-03-30')?.kind).toBe('break');
    expect(m.get('2027-03-31')).toBeUndefined(); expect(m.get('2027-07-15')?.name).toBe('Wakacje'); expect(m.get('2027-06-25')).toBeUndefined();
    expect(m.get('2026-12-23')).toBeUndefined(); expect(officialDaysOff(2026).get('2026-12-23')?.name).toBe('Zimowa przerwa świąteczna');
    expect(m.get('2027-12-07')).toBeUndefined();
  });
  test('własne dni wolne: zakres, usuwanie, święto ma pierwszeństwo', () => {
    const kv = new MemoryKV(); setKV(kv); loadOwn();
    expect(setOwnOff('2027-01-18', '2027-01-22', 'Ferie zimowe')).toBe(5);
    expect(dayOff('2027-01-20')).toEqual({ name: 'Ferie zimowe', kind: 'own' });
    setOwnOff('2027-01-06', '', 'Coś'); expect(dayOff('2027-01-06')?.name).toBe('Trzech Króli');
    loadOwn(); expect(Object.keys(OWN).length).toBe(6);
    setOwnOff('2027-01-22', '2027-01-18', ''); expect(dayOff('2027-01-20')).toBeNull();
  });
});
