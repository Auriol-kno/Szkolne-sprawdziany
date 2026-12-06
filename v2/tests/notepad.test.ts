/* Notatnik na stronie Dzisiaj. */
import { describe, expect, test } from 'bun:test';
import { addNp, delNp, loadNp, moveNp, readNp } from '../src/core/notepad';
import { MemoryKV } from '../src/infra/storage';
describe('notatnik', () => {
  test('dodawanie (nowe na górze), podpis i kolor, usuwanie', () => {
    const kv = new MemoryKV();
    addNp('Zebranie we wtorek 18:00', 'r', 'tata', 1, kv); addNp('  ', 'y', 'ja', 2, kv); addNp('Basen – czepek', 'zły', 'mama', 3, kv);
    expect(loadNp(kv).map(i => [i.t, i.c, i.by])).toEqual([['Basen – czepek', 'y', 'mama'], ['Zebranie we wtorek 18:00', 'r', 'tata']]);
    delNp(loadNp(kv)[0].id, kv); expect(loadNp(kv).length).toBe(1);
  });
  test('przenoszenie w górę i w dół, poza zakres = brzeg listy', () => {
    const kv = new MemoryKV(); for (const [i, t] of ['a', 'b', 'c', 'd'].entries()) addNp(t, 'y', 'ja', i + 1, kv);
    const ids = () => loadNp(kv).map(i => i.t).join('');
    expect(ids()).toBe('dcba'); moveNp(loadNp(kv)[0].id, 2, kv); expect(ids()).toBe('cbda');
    moveNp(loadNp(kv)[3].id, 0, kv); expect(ids()).toBe('acbd'); moveNp(loadNp(kv)[0].id, 99, kv); expect(ids()).toBe('cbda');
  });
  test('przeczytane: znacznik zostaje po wczytaniu, można cofnąć', () => {
    const kv = new MemoryKV(); const a = addNp('Wiadomość', 'y', 'mama', 1, kv)!; expect(loadNp(kv)[0].r).toBeUndefined();
    readNp(a.id, true, kv); expect(loadNp(kv)[0].r).toBe(true); readNp(a.id, false, kv); expect(loadNp(kv)[0].r).toBeUndefined();
  });
});
