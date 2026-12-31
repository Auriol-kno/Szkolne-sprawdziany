import {test, expect} from 'bun:test';
import {readFileSync} from 'fs';
import {flagamiSource} from '../tools/lib/flagamiSource';
import {flagamiHTML} from '../src/flagami/payload';
import {flagamiEntry} from '../src/flagami/entry';
import {dailyTime} from '../src/core/playTime';
import {MemoryKV} from '../src/infra/storage';

test('payload Flagami odpowiada źródłom w tools/flagami', () => {
  expect(flagamiHTML() === flagamiSource()).toBe(true);
});
test('gra nie ładuje niczego z sieci', () => {
  const html = flagamiHTML();
  expect(html).not.toMatch(/(?:src|href)=["']?https?:|url\(["']?https?:|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|@import/);
});
test('kafel ma podpis, a limit 0 blokuje grę', () => {
  expect(flagamiEntry.act).toBe('flagami');
  expect(flagamiEntry.html).toContain('196 krajów · Sam lub we dwoje');
  const kv = new MemoryKV({'flagami-minutes': '0'});
  expect(dailyTime('flagami', 0, kv).remaining).toBe(0);
});
test('każdy kraj ma własną ilustrację, bez skryptów, tekstu i adresów', () => {
  const dir = new URL('../tools/flagami/', import.meta.url).pathname;
  const ids: string[] = JSON.parse(readFileSync(dir + 'src/countries.json', 'utf8')).map((c: any) => c.id);
  const all = ids.map(id => readFileSync(dir + 'scenes/' + id + '.svg', 'utf8'));
  expect(ids.length).toBe(196);
  expect(new Set(all).size).toBe(196);
  for (const svg of all) { expect(svg).not.toMatch(/<(script|text|image|style|foreignObject)|https?:|\son\w+=|\sid=/); expect(svg.length).toBeLessThan(5000); }
});
test('druga znana nazwa jest w nawiasie', () => {
  const c = JSON.parse(readFileSync(new URL('../tools/flagami/src/countries.json', import.meta.url).pathname, 'utf8'));
  expect(c.find((x: any) => x.id === 'mm').name).toBe('Mjanma (Birma)');
});
