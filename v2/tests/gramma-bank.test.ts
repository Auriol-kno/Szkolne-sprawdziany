import { describe, expect, test } from 'bun:test';
import { getBank } from '../content/gramma/bank';
import { validateTask, check, PLAYABLE } from '../src/core/gramma';
import { DZIALY } from '../content/gramma/dzialy';

const bank = getBank();
describe('bank GRAMMA – struktura', () => {
  test('każde zadanie przechodzi walidator struktury', () => {
    const bad = bank.map(t => [t.id, validateTask(t)] as const).filter(([, e]) => e.length);
    expect(bad).toEqual([]);
  });
  test('identyfikatory są unikalne', () => { expect(new Set(bank.map(t => t.id)).size).toBe(bank.length); });
  test('żadne zadanie nie jest oznaczone jako zweryfikowane przez człowieka', () => { expect(bank.filter(t => t.st === 'human').length).toBe(0); });
  test('grywalne są tylko dozwolone statusy', () => { expect(bank.every(t => PLAYABLE.includes(t.st) || t.st === 'pending' || t.st === 'rejected')).toBe(true); });
  test('brak duplikatów treści w obrębie sekcji i typu', () => {
    const seen = new Set<string>(); const dup: string[] = [];
    for (const t of bank) { const a = t as any, k = `${t.d}|${t.t}|${t.cmd}|${JSON.stringify(a.words ?? a.items ?? a.text ?? a.parts ?? a.units ?? a.pairs)}|${JSON.stringify(a.opts ?? null)}`; if (seen.has(k)) dup.push(t.id); seen.add(k); }
    expect(dup.length).toBe(0);
  });
  test('sekcje w zadaniach istnieją w spisie działów', () => { const ids = new Set(DZIALY.map(d => d.id)); expect(bank.every(t => ids.has(t.d))).toBe(true); });
  test('funkcja check odrzuca pustą odpowiedź', () => { expect(bank.slice(0, 50).every(t => check(t, {}) === false)).toBe(true); });
});
