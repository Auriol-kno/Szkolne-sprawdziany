import {test, expect} from 'bun:test';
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
