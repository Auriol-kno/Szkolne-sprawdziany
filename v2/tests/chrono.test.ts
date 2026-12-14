import { test, expect } from 'bun:test';
import { MemoryKV } from '../src/infra/storage';
import { previewGame, archiveGame } from '../src/core/parentGames';
test('CHRONO – zapis rundy, archiwum i idempotencja resetu', () => {
 const kv = new MemoryKV(), key = 'impuls-campaign-v1';
 kv.setItem(key,JSON.stringify({rounds:[{elapsed:4}]}));
 const first=previewGame(kv,'chrono')!;
 kv.setItem(key,JSON.stringify({v:1,rank:[['Kruk',380]],easy:true}));
 expect(()=>archiveGame(kv,'chrono',first,'op')).toThrow();
 const p=previewGame(kv,'chrono')!;
 expect(archiveGame(kv,'chrono',p,'op')).toBe(true);
 expect(archiveGame(kv,'chrono',p,'op')).toBe(false);
 expect(previewGame(kv,'chrono')).toBeNull();
 expect(JSON.parse(kv.getItem('sprawdziany-game-archive')!)[0].data.rank).toEqual([['Kruk',380]]);
 expect(JSON.parse(kv.getItem(key)!).easy).toBe(true);
});
