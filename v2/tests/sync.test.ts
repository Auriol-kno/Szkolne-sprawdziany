import { test, expect } from 'bun:test';
import { plError, Cloud, mergeMem, mergeStore, reconcile, hash, tracked, type KV, MEM_KEY, STORE_KEY } from '../src/core/sync';
import { fakeSupabase } from './fake-supabase';

/** localStorage w pamięci – jedno „urządzenie” */
class Mem implements KV {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.has(k) ? this.m.get(k)! : null; }
  setItem(k: string, v: string) { this.m.set(k, String(v)); }
  removeItem(k: string) { this.m.delete(k); }
  key(i: number) { return [...this.m.keys()][i] ?? null; }
  get length() { return this.m.size; }
}

const mem = (cards: [string, number][], extra: any = {}) => JSON.stringify({ v: 2, notes: cards.map(([id]) => ({ id: 'n' + id })), cards: cards.map(([id, last]) => ({ id, note: 'n' + id, ord: 0, f: { last, reps: 1 } })), log: cards.map(([id, last]) => ({ t: last, c: id, r: 3, st: 1, s: 'math' })), days: {}, xp: 10, ach: {}, cnt: {}, del: [], starter: 3, set: { newPerDay: 10 }, ...extra });

test('które klucze trafiają do chmury', () => {
  expect(tracked('sprawdziany-plan')).toBe(true); expect(tracked('lid4-v1')).toBe(true);
  expect(tracked('sprawdziany-draft')).toBe(false); expect(tracked('klasaup-sync-auth')).toBe(false); expect(tracked('inne')).toBe(false);
  expect(hash('abc')).toBe(hash('abc')); expect(hash('abc')).not.toBe(hash('abd')); expect(hash(null)).toBe('');
});

test('fiszki: nowsza ocena karty wygrywa, nic nie ginie', () => {
  const a = JSON.parse(mem([['c1', 100], ['c2', 300]])), b = JSON.parse(mem([['c1', 200], ['c3', 50]]));
  const m = mergeMem(a, b);
  expect(m.cards.map((c: any) => c.id).sort()).toEqual(['c1', 'c2', 'c3']);
  expect(m.cards.find((c: any) => c.id === 'c1').f.last).toBe(200);
  expect(m.log.length).toBe(4);
  const d = mergeMem({ ...a, del: ['nc2'] }, b); expect(d.cards.some((c: any) => c.id === 'c2')).toBe(false);
});

test('wyniki: sesje z dwóch urządzeń się sumują', () => {
  const a = { v: 2, name: 'Franek', skills: { 'math/a': { n: 5 } }, sessions: [{ d: 2, label: 'x' }], days: ['2026-12-01'], school: { t: 50 }, games: { g: { plays: 2, best: 70, last: 70, d: 5 } } };
  const b = { v: 2, name: 'Franek', skills: { 'math/a': { n: 9 } }, sessions: [{ d: 1, label: 'y' }, { d: 2, label: 'x' }], days: ['2026-12-02'], school: { t: 80 }, games: { g: { plays: 3, best: 60, last: 60, d: 9 } } };
  const m = mergeStore(a, b);
  expect(m.sessions.length).toBe(2); expect(m.skills['math/a'].n).toBe(9); expect(m.school.t).toBe(80);
  expect(m.games.g).toEqual({ plays: 3, best: 70, last: 60, d: 9 }); expect(m.days).toEqual(['2026-12-01', '2026-12-02']);
});

test('rodzic, urządzenie dziecka i podgląd – pełny obieg', async () => {
  const sb = fakeSupabase();
  // rodzic (przeglądarka): ma plan i fiszki
  const A = new Mem(); A.setItem('sprawdziany-plan', 'PLAN-A'); A.setItem(MEM_KEY, mem([['c1', 100]])); A.setItem('sprawdziany-draft', 'tylko-tu');
  const ca = new Cloud(A, sb.f);
  await ca.sendCode('rodzic@example.com'); await ca.verifyCode('rodzic@example.com', '123 456'); await ca.createFamily();
  let r = await ca.sync(1000); expect(r.pushed).toBe(true);
  const fam = ca.meta.fam!; expect(Object.keys(sb.fams.get(fam)!.state.keys).sort()).toEqual([MEM_KEY, 'sprawdziany-plan']);
  // iPhone dziecka: własne fiszki, dołącza kodem bez e-maila
  const B = new Mem(); B.setItem(MEM_KEY, mem([['c2', 200]])); B.setItem(STORE_KEY, JSON.stringify({ v: 2, sessions: [{ d: 7, label: 'z' }], skills: {}, school: {}, games: {}, days: [] }));
  const cb = new Cloud(B, sb.f); const code = await ca.makeInvite('child');
  await cb.anonymous(); await cb.joinFamily(code); expect(cb.meta.role).toBe('child');
  r = await cb.sync(2000);
  expect(B.getItem('sprawdziany-plan')).toBe('PLAN-A');
  expect(JSON.parse(B.getItem(MEM_KEY)!).cards.map((c: any) => c.id).sort()).toEqual(['c1', 'c2']);
  // rodzic pobiera połączone dane
  r = await ca.sync(3000); expect(r.pulled.sort()).toEqual([MEM_KEY, STORE_KEY]);
  expect(JSON.parse(A.getItem(MEM_KEY)!).cards.length).toBe(2); expect(A.getItem('sprawdziany-draft')).toBe('tylko-tu');
  // zmiana tylko po jednej stronie: dziecko zmienia plan → rodzic dostaje
  B.setItem('sprawdziany-plan', 'PLAN-B'); await cb.sync(4000); await ca.sync(5000); expect(A.getItem('sprawdziany-plan')).toBe('PLAN-B');
  // bez zmian – nic nie wysyła
  r = await ca.sync(6000); expect(r.pushed).toBe(false); expect(r.pulled).toEqual([]);
  // podgląd: pobiera, ale nic nie zmienia w chmurze
  const C = new Mem(); const cc = new Cloud(C, sb.f); const vcode = await ca.makeInvite('viewer');
  await cc.anonymous(); await cc.joinFamily(vcode); await cc.sync(7000);
  expect(C.getItem('sprawdziany-plan')).toBe('PLAN-B');
  C.setItem('sprawdziany-plan', 'ZMIANA-PODGLĄDU'); r = await cc.sync(8000);
  expect(r.pushed).toBe(false); expect(C.getItem('sprawdziany-plan')).toBe('PLAN-B');
  expect(sb.fams.get(fam)!.state.keys['sprawdziany-plan'].v).toBe('PLAN-B');
  // kod jednorazowy
  const C2 = new Cloud(new Mem(), sb.f); await C2.anonymous(); await expect(C2.joinFamily(vcode)).rejects.toThrow('wygasł');
  // usunięcie lokalnie u dziecka → znika też w chmurze i u rodzica
  B.removeItem('sprawdziany-plan'); await cb.sync(9000); await ca.sync(9500); expect(A.getItem('sprawdziany-plan')).toBe(null);
  // rodzic usuwa dane z chmury
  await ca.deleteCloud(); expect(sb.fams.has(fam)).toBe(false); expect(ca.session).toBe(null);
});

test('zapis w tym samym momencie z dwóch urządzeń – nic nie ginie', async () => {
  const sb = fakeSupabase();
  const A = new Mem(), B = new Mem(); const ca = new Cloud(A, sb.f), cb = new Cloud(B, sb.f);
  await ca.sendCode('r@x.pl'); await ca.verifyCode('r@x.pl', '123456'); await ca.createFamily(); await ca.sync(1);
  await cb.anonymous(); await cb.joinFamily(await ca.makeInvite('child')); await cb.sync(2);
  A.setItem(MEM_KEY, mem([['a', 10]])); B.setItem(MEM_KEY, mem([['b', 20]]));
  // B zapisuje między odczytem a zapisem A: wymuszamy konflikt wersji
  const realF = sb.f; let once = true;
  const ca2 = new Cloud(A, async (url, init) => { if (once && init?.method === 'PATCH') { once = false; await cb.sync(3); } return realF(url, init); });
  await ca2.sync(4);
  await cb.sync(5);
  for (const s of [A, B]) expect(JSON.parse(s.getItem(MEM_KEY)!).cards.map((c: any) => c.id).sort()).toEqual(['a', 'b']);
});

test('reconcile: podgląd zawsze przyjmuje chmurę', () => {
  const s = new Mem(); s.setItem('sprawdziany-plan', 'LOKALNY');
  const r = reconcile(s, { fam: 'f', role: 'viewer', base: {}, last: 0, rev: 0 }, { keys: { 'sprawdziany-plan': { v: 'CHMURA', t: 1 } } }, 'viewer');
  expect(r.local['sprawdziany-plan']).toBe('CHMURA'); expect(r.pushed).toBe(false);
});

test('pierwsze połączenie: różny plan – aplikacja pyta, fiszki łączy sama', async () => {
  const sb = fakeSupabase();
  const A = new Mem(); A.setItem('sprawdziany-plan', 'PLAN-RODZINY'); A.setItem(MEM_KEY, mem([['a', 10]]));
  const ca = new Cloud(A, sb.f); await ca.sendCode('r@x.pl'); await ca.verifyCode('r@x.pl', '123456'); await ca.createFamily(); await ca.sync(1);
  const B = new Mem(); B.setItem('sprawdziany-plan', 'PLAN-Z-IPHONE'); B.setItem(MEM_KEY, mem([['b', 20]]));
  const cb = new Cloud(B, sb.f); await cb.anonymous(); await cb.joinFamily(await ca.makeInvite('child'));
  const r1 = await cb.sync(2); expect(r1.conflicts).toEqual(['sprawdziany-plan']); expect(B.getItem('sprawdziany-plan')).toBe('PLAN-Z-IPHONE');
  const r2 = await cb.sync(3, 'local'); expect(r2.conflicts).toEqual([]);
  expect(JSON.parse(B.getItem(MEM_KEY)!).cards.length).toBe(2);
  await ca.sync(4); expect(A.getItem('sprawdziany-plan')).toBe('PLAN-Z-IPHONE');
  // dalej już bez pytań: zmiana u rodzica trafia do dziecka
  A.setItem('sprawdziany-plan', 'NOWY'); await ca.sync(5); expect((await cb.sync(6)).conflicts).toEqual([]); expect(B.getItem('sprawdziany-plan')).toBe('NOWY');
});

test('logowanie linkiem z e-maila (domyślny szablon Supabase)', async () => {
  const sb = fakeSupabase(); const A = new Mem(); const ca = new Cloud(A, sb.f);
  await ca.sendLink('mama@example.com', 'https://auriol-kno.github.io/Szkolne-sprawdziany/');
  expect(ca.fromHash('#error_description=Email+link+is+invalid')).toBe(false);
  expect(ca.fromHash(sb.magic('mama@example.com'))).toBe(true);
  expect(ca.session!.email).toBe('mama@example.com'); expect(ca.session!.anon).toBe(false);
  expect(await ca.findFamily()).toBe(null); await ca.createFamily(); expect((await ca.sync(1)).conflicts).toEqual([]);
});

test('własna baza innej rodziny', async () => {
  const sb = fakeSupabase(); const A = new Mem(); const urls: string[] = [];
  const ca = new Cloud(A, (u, i) => { urls.push(u); return sb.f(u, i); });
  expect(ca.server.custom).toBe(false); expect(ca.server.url).toContain('eoqpnqwhwafzanrhorib');
  expect(() => ca.setServer('http://zly', 'x')).toThrow();
  ca.setServer('https://abcdefgh.supabase.co/', 'sb_publishable_abcdefghijklmnop');
  expect(ca.server).toEqual({ url: 'https://abcdefgh.supabase.co', key: 'sb_publishable_abcdefghijklmnop', custom: true });
  await ca.sendLink('a@b.pl', 'https://x/'); expect(urls[0].startsWith('https://abcdefgh.supabase.co/auth/v1/otp')).toBe(true);
  expect(tracked('klasaup-sync-server')).toBe(false);
  ca.resetServer(); expect(ca.server.custom).toBe(false);
});

test('komunikaty Supabase po polsku', () => {
  expect(plError('email rate limit exceeded', 429)).toContain('za dużo e-maili'.replace('za', 'za'));
  expect(plError('Anonymous sign-ins are disabled', 422)).toContain('Allow anonymous sign-ins');
  expect(plError('coś innego', 400)).toBe('coś innego');
});

test('konto rodzica: e-mail i hasło (aplikacja iOS)', async () => {
  const sb = fakeSupabase(); const ca = new Cloud(new Mem(), sb.f);
  await expect(ca.signUpPassword('tata@x.pl', 'krotkie')).rejects.toThrow('co najmniej 8');
  expect(await ca.signUpPassword('tata@x.pl', 'dlugiehaslo1')).toBe('ok'); await ca.createFamily();
  const cb = new Cloud(new Mem(), sb.f);
  await expect(cb.signInPassword('tata@x.pl', 'zle-haslo')).rejects.toThrow('Zły e-mail albo hasło');
  await cb.signInPassword('tata@x.pl', 'dlugiehaslo1'); expect(await cb.findFamily()).toBe(ca.meta.fam); expect(cb.meta.role).toBe('owner');
  await expect(cb.signUpPassword('tata@x.pl', 'innehaslo123')).rejects.toThrow('już istnieje');
  await cb.recover('tata@x.pl', 'https://auriol-kno.github.io/Szkolne-sprawdziany/');
  // z potwierdzeniem e-maila: konto czeka na kliknięcie linku
  const sc = fakeSupabase({ confirm: true }); const cc = new Cloud(new Mem(), sc.f);
  expect(await cc.signUpPassword('mama@x.pl', 'dlugiehaslo1')).toBe('confirm');
  await expect(cc.signInPassword('mama@x.pl', 'dlugiehaslo1')).rejects.toThrow('potwierdź');
  sc.confirm('mama@x.pl'); await cc.signInPassword('mama@x.pl', 'dlugiehaslo1'); expect(cc.session!.email).toBe('mama@x.pl');
  // konto z linku: ustawienie hasła
  const cd = new Cloud(new Mem(), sb.f); cd.fromHash(sb.magic('babcia@x.pl')); await cd.setPassword('haslo-babci-1');
  const ce = new Cloud(new Mem(), sb.f); await ce.signInPassword('babcia@x.pl', 'haslo-babci-1'); expect(ce.session!.email).toBe('babcia@x.pl');
});

test('usuwanie konta: dziecko usuwa tylko swoje konto, rodzic – konto i dane rodziny; dane w telefonach zostają', async () => {
  const sb = fakeSupabase();
  const A = new Mem(), B = new Mem(); const ca = new Cloud(A, sb.f), cb = new Cloud(B, sb.f);
  await ca.sendCode('r@x.pl'); await ca.verifyCode('r@x.pl', '123456'); const fam = await ca.createFamily();
  A.setItem('sprawdziany-plan', 'PLAN'); await ca.sync(1);
  const code = await ca.makeInvite('child'); await cb.anonymous(); await cb.joinFamily(code); await cb.sync(2);
  const child = cb.session!.user;
  await cb.deleteAccount();
  expect(cb.session).toBe(null); expect(sb.users.has(child)).toBe(false);
  expect(sb.fams.get(fam)!.members.has(child)).toBe(false); expect(B.getItem('sprawdziany-plan')).toBe('PLAN');
  const parent = ca.session!.user;
  await ca.deleteAccount();
  expect(ca.session).toBe(null); expect(sb.fams.has(fam)).toBe(false); expect(sb.users.has(parent)).toBe(false);
  expect(A.getItem('sprawdziany-plan')).toBe('PLAN');
});

test('komunikaty: za dużo danych i baza bez funkcji usuwania konta', () => {
  expect(plError('KLASAUP_TOO_BIG', 400)).toContain('obrazki');
  expect(plError('Could not find the function public.delete_my_account without parameters in the schema cache', 404)).toContain('schema.sql');
});
