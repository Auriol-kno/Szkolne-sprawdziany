/* Zestawienie pod grami: najwięcej punktów i ostatnio grane (gry przedmiotów + Math Lab + Warsztat). */
import { describe, expect, test } from 'bun:test';
import { gameItems, gameBoard, agoTxt, ptsTxt } from '../src/core/topGames';
import { load, logPlay } from '../src/core/obwod';
import { MemoryKV } from '../src/infra/storage';

const SG = [{ key: 'd1/g1', subj: 'math', subjName: 'Matematyka', dz: 'd1', id: 'g1', name: 'Ułamki', icon: '🍕' },
  { key: 'd2/g2', subj: 'hist', subjName: 'Historia', dz: 'd2', id: 'g2', name: 'Oś czasu', icon: '⏳' },
  { key: 'd3/g3', subj: 'hist', subjName: 'Historia', dz: 'd3', id: 'g3', name: 'Nie grana', icon: '?' }];
const DAY = 864e5, NOW = Date.UTC(2026, 11, 6, 12);

describe('najwięcej punktów i ostatnio grane', () => {
  test('gry przedmiotów: suma punktów, a stare zapisy bez sumy liczą się od najlepszego wyniku', () => {
    const it = gameItems(SG, { 'd1/g1': { plays: 3, best: 90, last: 80, d: NOW - DAY, sum: 240 }, 'd2/g2': { plays: 2, best: 70, last: 70, d: NOW } }, null);
    expect(it.map(i => [i.go, i.pts])).toEqual([['sg|math|d1|g1', 240], ['sg|hist|d2|g2', 70]]);
    const [top, recent] = gameBoard(it);
    expect(top.map(i => i.name)).toEqual(['Ułamki', 'Oś czasu']); expect(recent.map(i => i.name)).toEqual(['Oś czasu', 'Ułamki']);
  });
  test('Math Lab i Warsztat: rundy z logPlay, starsze postępy jako punkt startowy (bez daty)', () => {
    const s = load(new MemoryKV()); s.best['mul-1'] = 120; s.stars['gear-1'] = 3;
    let [top, recent] = gameBoard(gameItems([], {}, s));
    expect(top.map(i => [i.go, i.pts])).toEqual([['ml|mul', 120], ['ws|gear', 100]]); expect(recent).toEqual([]);
    logPlay(s, 'mul', 300, NOW); logPlay(s, 'mul', 250, NOW + 1); logPlay(s, 'robot', 67, NOW + 2);
    [top, recent] = gameBoard(gameItems([], {}, s));
    expect(top[0]).toMatchObject({ go: 'ml|mul', pts: 550, plays: 2 }); expect(recent.map(i => i.go)).toEqual(['ws|robot', 'ml|mul']);
  });
  test('najwyżej 3 pozycje, bez gier z zerem punktów', () => {
    const g: any = {}; const sg = Array.from({ length: 5 }, (_, i) => ({ ...SG[0], key: 'k' + i, id: 'g' + i, name: 'G' + i }));
    sg.forEach((x, i) => { g[x.key] = { plays: 1, best: i * 10, last: 0, d: NOW + i }; });
    const [top, recent] = gameBoard(gameItems(sg, g, null));
    expect(top.map(i => i.name)).toEqual(['G4', 'G3', 'G2']); expect(recent.length).toBe(3);
  });
  test('teksty', () => {
    expect(agoTxt(NOW, NOW)).toBe('dziś'); expect(agoTxt(NOW - DAY, NOW)).toBe('wczoraj'); expect(agoTxt(NOW - 3 * DAY, NOW)).toBe('3 dni temu');
    expect(ptsTxt(12480)).toBe('12 480 pkt');
  });
});
