import {previewGame, archiveGame} from '../src/core/parentGames';
import {test, expect} from 'bun:test';
import {mergeFlagami, mergeScores, FLAGAMI_KEY, FLAGAMI_DRAFT, FLAGAMI_SCORES, freshFlagami, freshBook, mergeConfig, FLAGAMI_CONFIG} from '../src/core/flagami';
import {tracked, reconcile, hash, mergeable} from '../src/core/sync';
import {MemoryKV} from '../src/infra/storage';

const prog = (o: object = {}) => ({version: 3, unlocked: 1, runs: {}, best: {}, album: [], stats: {}, review: {}, names: ['', ''], ...o});
const A = prog({unlocked: 4, runs: {1: 3, 2: 1}, best: {1: 5}, album: ['pl', 'jp'], stats: {'pl-flag': [3, 1, 50], x: [1, 0, 9]}, review: {q: {b: 2, due: 90, t: 40}, r: {b: 1, due: 5, t: 7}}, names: ['Ala', '']});
const B = prog({unlocked: 2, runs: {1: 5, 3: 1}, best: {1: 2, 2: 4}, album: ['se', 'pl'], stats: {'pl-flag': [1, 4, 60]}, review: {q: {b: 0, due: 60, t: 60}, r: {b: 0, due: 5, t: 7}, z: {b: 4, due: 0, t: 1}}, names: ['Ola', 'Jan']});
const content = (p: any) => ({...p, album: [...p.album].sort(), names: 0});
const score = (id: string, at: number) => ({id, at, n: 1, mode: 'human', p: [{name: 'Ala', pts: 1, pairs: 1, quiz: 0}, {name: 'Jan', pts: 3, pairs: 1, quiz: 1}]});
const book = (list: any[] = [], del: string[] = []) => ({v: 1, list, del});

test('postęp i wyniki trafiają do bazy rodziny, rozpoczęte rozdanie zostaje na urządzeniu', () => {
  expect([FLAGAMI_KEY, FLAGAMI_SCORES].every(k => tracked(k) && mergeable(k))).toBe(true);
  expect(tracked(FLAGAMI_DRAFT)).toBe(false);
});
test('dwa urządzenia: wyniki obu graczy spotykają się w bazie bez pytania o konflikt', () => {
  const mk = (p: any, s: any) => new MemoryKV({[FLAGAMI_KEY]: JSON.stringify(p), [FLAGAMI_SCORES]: JSON.stringify(book([s])), [FLAGAMI_DRAFT]: '{}'});
  const phone = mk(A, score('a', 5)), web = mk(B, score('b', 9)), meta = (base = {}) => ({fam: 'f', role: 'child' as const, base, last: 0, rev: 0});
  const one = reconcile(phone, meta(), {keys: {}}, 'child', 1);
  const two = reconcile(web, meta(), one.out, 'child', 2);
  expect(two.conflicts).toEqual([]);
  expect(JSON.parse(two.out.keys[FLAGAMI_SCORES].v).list.map((x: any) => x.id)).toEqual(['b', 'a']);
  const base = Object.fromEntries(Object.entries(one.out.keys).map(([k, x]) => [k, hash(x.v)]));
  const back = reconcile(phone, meta(base), two.out, 'child', 3);
  expect(JSON.parse(back.local[FLAGAMI_SCORES]!).list.length).toBe(2);
  expect(JSON.parse(back.local[FLAGAMI_KEY]!).unlocked).toBe(4);
  expect(FLAGAMI_DRAFT in two.out.keys).toBe(false);
});
test('postęp: maksima, suma albumu, nowsza powtórka, imiona lokalne', () => {
  expect(mergeFlagami(A, B)).toEqual(prog({
    unlocked: 4, runs: {1: 5, 2: 1, 3: 1}, best: {1: 5, 2: 4}, album: ['pl', 'jp', 'se'],
    stats: {'pl-flag': [3, 4, 60], x: [1, 0, 9]},
    review: {q: {b: 0, due: 60, t: 60}, r: {b: 0, due: 5, t: 7}, z: {b: 4, due: 0, t: 1}}, names: ['Ala', 'Jan'],
  }));
});
test('postęp: przemienne co do treści, idempotentne, łączne, bez zmiany argumentów', () => {
  const C = prog({album: ['fr'], review: {q: {b: 3, due: 1, t: 60}}}), before = JSON.stringify([A, B]);
  const m = mergeFlagami(A, B);
  expect(content(mergeFlagami(B, A))).toEqual(content(m));
  expect(mergeFlagami(A, A)).toEqual(A);
  expect(mergeFlagami(m, B)).toEqual(m);
  expect(content(mergeFlagami(mergeFlagami(A, B), C))).toEqual(content(mergeFlagami(A, mergeFlagami(B, C))));
  expect(JSON.stringify([A, B])).toBe(before);
});
test('brak jednej strony i nieznane pola nie gubią danych', () => {
  expect(mergeFlagami(null, B)).toBe(B);
  expect(mergeFlagami(A, undefined)).toBe(A);
  expect(mergeFlagami({...A, nowe: 1}, {...B, inne: 2})).toMatchObject({nowe: 1, inne: 2});
  expect(mergeScores(null, book())).toEqual(book());
});
test('wyniki: suma po id, usunięte nie wracają, od najnowszych', () => {
  const a = book([score('c', 30), score('a', 10)], ['d']), b = book([score('d', 40), score('b', 20), score('a', 10)], ['x']);
  const m = mergeScores(a, b);
  expect(m.list.map((s: any) => s.id)).toEqual(['c', 'b', 'a']);
  expect(m.del).toEqual(['d', 'x']);
  expect(mergeScores(b, a)).toEqual(m);
  expect(mergeScores(m, m)).toEqual(m);
  expect(mergeScores(m, b)).toEqual(m);
});
test('wyniki: limit 500 najnowszych i 500 usunięć niezależnie od strony', () => {
  const a = book(Array.from({length: 400}, (_, i) => score('a' + i, i * 2)).reverse(), Array.from({length: 400}, (_, i) => 'x' + (1000 + i)));
  const b = book(Array.from({length: 400}, (_, i) => score('b' + i, i * 2)).reverse(), Array.from({length: 400}, (_, i) => 'x' + (1300 + i)));
  const m = mergeScores(a, b);
  expect(m.list.length).toBe(500); expect(m.del.length).toBe(500);
  expect(m.list.at(-1).at).toBe(300);
  expect(m.del).toContain('x1699');
  expect(mergeScores(b, a)).toEqual(m);
  expect(mergeScores(m, a)).toEqual(m);
});

test('reset rodzica nie cofa się po synchronizacji, a nowe wyniki zostają', () => {
  const zero = freshFlagami(A, 100);
  expect(mergeFlagami(A, zero)).toEqual(zero);
  expect(mergeFlagami(zero, B)).toEqual(zero);
  const old = {...score('a', 5), at: 50}, later = {...score('b', 9), at: 150};
  expect(mergeScores(book([old, later]), freshBook(100)).list.map((x: any) => x.id)).toEqual(['b']);
  expect(mergeScores(freshBook(100), book([old])).list).toEqual([]);
});
test('ustawienia rodzica: wygrywa nowsza zmiana', () => {
  const a = {v: 1, ai: 1, pace: 2, time: 3, t: 5}, b = {...a, ai: 5, t: 9};
  expect(mergeConfig(a, b)).toEqual(b); expect(mergeConfig(b, a)).toEqual(b); expect(mergeConfig(null, b)).toEqual(b);
  expect(tracked(FLAGAMI_CONFIG) && mergeable(FLAGAMI_CONFIG)).toBe(true);
});
test('panel rodzica: podgląd, archiwum i reset postępu oraz rankingu', () => {
  const kv = new MemoryKV({[FLAGAMI_KEY]: JSON.stringify(A), [FLAGAMI_SCORES]: JSON.stringify(book([score('a', 5)]))});
  for (const game of ['flagami', 'flagamiRank'] as const) {
    const p = previewGame(kv, game)!; expect(p.text.length).toBeGreaterThan(20);
    expect(archiveGame(kv, game, p, game)).toBe(true); expect(previewGame(kv, game)).toBe(null);
  }
  expect(JSON.parse(kv.getItem(FLAGAMI_KEY)!).names).toEqual(A.names);
  expect(JSON.parse(kv.getItem('sprawdziany-game-archive')!).length).toBe(2);
});
