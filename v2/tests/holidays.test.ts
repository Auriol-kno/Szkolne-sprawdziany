/* Święta i dni wolne od szkoły. */
import { afterAll, describe, expect, test } from 'bun:test';
import { easter, schoolYearEnd, schoolYearStart, officialDaysOff, dayOff, setOwnOff, loadOwn, OWN, setOffCfg, setSchoolDays, ranges, FERIE, VOIVS, ferieOf, SCHOOL, offWithoutSchool } from '../src/core/holidays';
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
  test('ferie wg województwa: każde województwo raz w roku, po 14 dni', () => {
    for (const y of ['2027', '2028']) { const l = FERIE.filter(f => f[0].startsWith(y)); expect(l.flatMap(f => f[2]).sort()).toEqual([...VOIVS].sort());
      for (const [a, b] of l) expect((Date.parse(b) - Date.parse(a)) / 864e5).toBe(13); }
    expect(ferieOf('mazowieckie')).toEqual([['2027-02-01', '2027-02-14'], ['2028-01-31', '2028-02-13']]);
  });
  test('ustawienia rodzica: województwo, kalendarz MEN, dni nauki mimo przerwy', () => {
    const kv = new MemoryKV(); setKV(kv); loadOwn();
    expect(dayOff('2027-02-03')).toBeNull(); setOffCfg({ voiv: 'mazowieckie' }); expect(dayOff('2027-02-03')).toEqual({ name: 'Ferie zimowe', kind: 'break' });
    expect(dayOff('2027-03-26')?.kind).toBe('break'); setOffCfg({ men: false }); expect(dayOff('2027-03-26')).toBeNull(); expect(dayOff('2027-03-29')?.name).toBe('Poniedziałek Wielkanocny');
    setOffCfg({ men: true }); setSchoolDays('2027-02-01', '2027-02-05', true); expect(dayOff('2027-02-03')).toBeNull(); expect(offWithoutSchool('2027-02-03')).toBe(true);
    expect(dayOff('2027-02-08')?.name).toBe('Ferie zimowe'); setSchoolDays('2027-01-06', '', true); expect(dayOff('2027-01-06')?.name).toBe('Trzech Króli');
    loadOwn(); expect(Object.keys(SCHOOL).length).toBe(6); expect(dayOff('2027-02-02')).toBeNull();
    setOwnOff('2027-02-02', '', 'Wycieczka'); expect(dayOff('2027-02-02')?.name).toBe('Wycieczka'); expect(SCHOOL['2027-02-02']).toBeUndefined();
    expect(ranges({ '2027-01-04': 'A', '2027-01-05': 'A', '2027-01-07': 'A', '2027-01-08': 'B' })).toEqual([['2027-01-04', '2027-01-05', 'A'], ['2027-01-07', '2027-01-07', 'A'], ['2027-01-08', '2027-01-08', 'B']]);
  });
  test('weekend: sobota i niedziela wolne, święto w weekend zostaje świętem', () => {
    loadOwn(); expect(dayOff('2027-01-09')).toEqual({ name: 'Weekend', kind: 'weekend' }); expect(dayOff('2027-01-10')?.kind).toBe('weekend');
    expect(dayOff('2027-05-01')?.name).toBe('Święto Pracy'); expect(offWithoutSchool('2027-01-09')).toBe(false);
  });
});
