import { test, expect } from 'bun:test';
import { Cloud, mergeStore, STORE_KEY } from '../src/core/sync';
import { MemoryKV } from '../src/infra/storage';
import { archiveGame, previewGame, reviewGroups } from '../src/core/parentGames';
import { answer, blank, check } from '../src/core/gramma';
import { fakeSupabase } from './fake-supabase';
import { getBank } from '../content/gramma/bank';
import { LESSON } from '../content/gramma/lessons';

test('hasło rodzica jednej rodziny, bez podmiany sesji dziecka', async () => {
  const { f } = fakeSupabase(), store = new MemoryKV();
  const owner = new Cloud(new MemoryKV(), f), child = new Cloud(store, f);
  const email = 'parent@example.invalid', pw = 'syntetyczne-test';
  await owner.signUpPassword(email, pw); await owner.createFamily();
  await child.anonymous(); await child.joinFamily(await owner.makeInvite('child'));
  const before = store.dump();
  expect(await child.verifyParent(email, pw)).toBe(true);
  await expect(child.verifyParent(email, 'bledne')).rejects.toThrow();
  expect(store.dump()).toEqual(before);
  const other = new Cloud(new MemoryKV(), f);
  await other.signUpPassword('other@example.invalid', pw); await other.createFamily();
  expect(await other.verifyParent(email,pw).catch(() => false)).toBe(false);
  const viewer = new Cloud(new MemoryKV(), f);
  await viewer.anonymous(); await viewer.joinFamily(await owner.makeInvite('viewer'));
  expect(await viewer.verifyParent(email,pw)).toBe(false);
  expect(await new Cloud(new MemoryKV(), f).verifyParent(email,pw)).toBe(false);
  const second = new Cloud(new MemoryKV(), f);
  await second.signUpPassword('second@example.invalid', pw);
  await second.joinFamily(await owner.makeInvite('parent'));
  expect(await child.verifyParent('second@example.invalid', pw)).toBe(true);
});

test('Adventure – reset i konflikt z kopią sprzed resetu', () => {
  const old = { v: 2, sessions: [], games: { 'mat-c2/boss': { best: 90 }, gramma: { best: 70 }, 'his-r1/x': { best: 15 } } };
  const kv = new MemoryKV({[STORE_KEY]: JSON.stringify(old)});
  const p = previewGame(kv,'adventure')!;
  expect(archiveGame(kv,'adventure',p,'1')).toBe(true);
  expect(archiveGame(kv,'adventure',p,'1')).toBe(false);
  const next = JSON.parse(kv.getItem(STORE_KEY)!);
  for (const merged of [mergeStore(old,next), mergeStore(next,old)]) {
    expect(Object.keys(merged.games).sort()).toEqual(['gramma','his-r1/x']);
  }
  expect(previewGame(kv,'adventure')).toBeNull();
});

test('Konstelacja i Math Lab – ograniczony zakres, ochrona zmian i brak miejsca', () => {
  const k = 'sprawdziany-konstelacja', l = 'sprawdziany-obwod';
  const kv = new MemoryKV({[k]: JSON.stringify({v:1,done:{a:1}}),[l]:JSON.stringify({v:1,stars:{x:1},lb:{mul:[]},nick:'test'})});
  const p = previewGame(kv,'stars')!, q = previewGame(kv,'lab')!;
  archiveGame(kv,'lab',q,'2');
  expect(JSON.parse(kv.getItem(l)!).nick).toBe('test');
  expect(previewGame(kv,'lab')).toBeNull();
  const orig = kv.setItem.bind(kv);
  kv.setItem = (key,v) => { if (key === k) throw Error(); orig(key,v); };
  const before = kv.dump();
  expect(() => archiveGame(kv,'stars',p,'3')).toThrow();
  expect(kv.dump()).toEqual(before);
  kv.setItem = orig; orig(k,p.raw + ' ');
  expect(() => archiveGame(kv,'stars',p,'3')).toThrow();
  archiveGame(kv,'stars',previewGame(kv,'stars')!,'4');
  expect(previewGame(kv,'stars')).toBeNull();
});

test('zaległość i błąd liczone tylko raz', () => {
  const s = blank(), t = getBank()[0];
  answer(s,t,false,'train',12);
  expect(reviewGroups(s)).toEqual([{d:t.d,lvl:t.lvl,n:1}]);
});

test('pełny bank – klucz działa, brak pustych odpowiedzi, lekcja zgodna z Wielkim testem', () => {
  for (const t of getBank()) {
    if (t.d === 'test') expect(LESSON[t.lesson].d).toBe('test');
    expect(check(t,{})).toBe(false);
    const a = t.t === 'choice' ? {choice:t.ok[0]} : t.t === 'gap' ? {gap:t.ok[0]} :
      t.t === 'fix' ? {fix:{word:t.bad,opt:t.ok[0]}} : t.t === 'build' ? {build:t.parts} :
      t.t === 'map' ? {map:t.labels} : t.t === 'pairs' ? {pairs:t.pairs.map((_,i)=>i)} :
      t.t === 'pick' ? {pick:t.ok} : {sort:t.ok};
    expect(check(t,a)).toBe(true);
  }
});

test('mapa nie gubi przyimków i zachowuje identyfikatory sprzed poprawki', () => {
  const maps = getBank().filter(t=>t.t==='map');
  expect(maps.filter(t=>t.v===2)).toHaveLength(10);
  expect(maps.find(t=>t.id==='cs-map-ysdjkp')?.units).toEqual(['Po lekcjach','dzieci','pobiegły','na boisko']);
  expect(maps.flatMap(t=>t.units.filter((_,i)=>t.labels[i]<0))).toEqual(['i']);
});

test('pytanie z tym samym kluczem nie wraca po zmianie pozostałych opcji', () => {
  const seen = new Set<string>();
  const nums:Record<string,string> = {jedną:'1',dwie:'2',trzy:'3',cztery:'4',pięć:'5'};
  for(const t of getBank()) if(t.t==='choice') {
    const ans=t.opts[t.ok[0]].toLowerCase().replace(/[!.]+$/, '');
    const key=t.text+'|'+(t.text.startsWith('Ile ')?nums[ans]??ans:ans);
    expect(seen.has(key)).toBe(false); seen.add(key);
  }
});
