/* Notatki z lekcji. */
import { describe, expect, test } from 'bun:test';
import { putLn, loadLn, delLn, lnOf, lnOn, lnPairs } from '../src/core/lessonNotes';
import { MemoryKV } from '../src/infra/storage';
describe('notatki z lekcji', () => {
  test('dodawanie, zmiana, usuwanie, kolejność od najnowszej lekcji', () => {
    const kv = new MemoryKV();
    expect(putLn({ s: 'hist', date: '2026-12-07', dz: '', title: '', t: ' ' }, 1, kv)).toBe('Wpisz temat lekcji albo treść notatki.');
    const a = putLn({ s: 'hist', date: '2026-12-01', dz: 'piastowie', title: 'Mieszko I', t: 'chrzest – 966 r.' }, 1, kv) as any;
    const b = putLn({ s: 'hist', date: '2026-12-08', dz: '', title: 'Bolesław Chrobry', t: '' }, 2, kv) as any;
    putLn({ s: 'p:pol', date: '2026-12-08', dz: '', title: 'Rzeczownik', t: '' }, 3, kv);
    expect(lnOf('hist', {}, kv).map(n => n.title)).toEqual(['Bolesław Chrobry', 'Mieszko I']);
    expect(lnOf('hist', { dz: 'piastowie' }, kv).length).toBe(1); expect(lnOf('hist', { q: '966' }, kv)[0].id).toBe(a.id);
    expect(lnOn('2026-12-08', kv).map(n => n.s)).toEqual(['hist', 'p:pol']);
    const b2 = putLn({ id: b.id, s: 'hist', date: '2026-12-08', dz: '', title: 'Bolesław Chrobry – koronacja', t: '1025' }, 9, kv) as any;
    expect(b2.id).toBe(b.id); expect(b2.d).toBe(2); expect(loadLn(kv).length).toBe(3);
    delLn(a.id, kv); expect(lnOf('hist', {}, kv).length).toBe(1);
  });
  test('fiszki z linijek „pojęcie – wyjaśnienie”', () => {
    expect(lnPairs('Pojęcia:\n- chrzest Polski – 966 r.\n• Gniezno: pierwsza stolica\n1. 7 × 8 = 56\nzwykłe zdanie bez wyjaśnienia\nbez-myślnika')).toEqual([
      ['chrzest Polski', '966 r.'], ['Gniezno', 'pierwsza stolica'], ['7 × 8', '56']]);
  });
});
