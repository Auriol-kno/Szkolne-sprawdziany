/* StoragePort i migracje V2 → V3 na syntetycznej kopii danych V2 (bez prawdziwych danych ucznia). */
import { describe, expect, test, beforeEach, afterEach } from 'bun:test';
import { MemoryKV, setKV, kv } from '../src/infra/storage';
import { runMigrations, MemorySnapshots, checksum, snapshotOf, SCHEMA_KEY, JOURNAL_KEY, MIGRATIONS, restoreSnapshot, type Migration } from '../src/infra/migrate';
import { makeBackup, restore, undoRestore, APP_ID, FORMAT } from '../src/core/backup';
import { tracked } from '../src/core/sync';

/** syntetyczny profil V2 – wszystkie rodzaje kluczy z docs/V3_BASELINE.md */
const V2 = (): Record<string, string> => ({
  'sprawdziany-v2': JSON.stringify({ v: 2, skills: { 'hist/rok': { att: 3, ok: 2.5, recent: [1, 1, .5], lvl: 2 } }, sessions: [{ d: 1764000000000, mode: 'train', label: 'Test', pts: 3, max: 4 }], school: {}, games: { 'math/c2/karty': { n: 2, best: 90, last: 80 } } }),
  'sprawdziany-memory-v2': JSON.stringify({ v: 2, notes: [{ id: 'n1', subject: 'math', type: 'basic', front: '2+2', back: '4', created: 1 }], cards: [], days: {}, log: [], xp: 12 }),
  'sprawdziany-exams': JSON.stringify([{ id: 'e1', subj: 'math', dz: 'c5', date: '2026-12-10' }, { id: 'h1', kind: 'hw', subj: 'p:pol', date: '2026-12-05', done: false }]),
  'sprawdziany-mytests': '[]',
  'sprawdziany-plan': JSON.stringify({ v: 1, hours: ['8:00'], plan: [[], [], [], [], []], extras: [[], [], [], [], []], lunch: [[3, '12:30'], null, null, null, null] }),
  'sprawdziany-lnotes': JSON.stringify({ v: 1, notes: { '0-1-mat': 'linijka' } }),
  'sprawdziany-custom': JSON.stringify({ v: 1, subjects: [{ id: 'c-szachy', name: 'Szachy' }] }),
  'sprawdziany-look': 'komiks', 'sprawdziany-mode': 'dark', 'sprawdziany-look-ident-v1': '1',
  'sprawdziany-draft': JSON.stringify({ kind: 'run', subj: 'hist' }),
  'sprawdziany-last-backup': '2026-12-01T10:00:00.000Z', 'sprawdziany-migrated-legacy': '2026-11-27',
  'lid4-v1': JSON.stringify({ v: 1, name: 'Uczeń', topics: {}, levels: {}, sessions: [], days: [], daily: {}, count: 0 }),
  'school-tests-v1': '{}', 'kontakt-v1': '{"mail":"rodzic@example.com"}', 'hist4-v1': '{}',
  'klasaup-sync-auth': '{"access_token":"SYNTH","refresh_token":"SYNTH"}', 'klasaup-sync-meta': '{"rev":3}',
  'obcy-klucz': 'x',
});

let store: MemoryKV;
beforeEach(() => { store = new MemoryKV(V2()); setKV(store); });
afterEach(() => setKV(null));

describe('StoragePort', () => {
  test('kod aplikacji czyta i pisze przez kv (adapter podmieniony)', () => {
    kv.setItem('sprawdziany-mode', 'light');
    expect(store.getItem('sprawdziany-mode')).toBe('light');
    expect(kv.length).toBe(store.length);
  });
  test('kopia JSON zgodna z V2 (app, FORMAT 2, te same klucze, bez tokenu i metadanych V3)', async () => {
    await runMigrations({ store, snaps: new MemorySnapshots() });
    const b = makeBackup();
    expect(b.app).toBe(APP_ID); expect(FORMAT).toBe(2);
    expect(Object.keys(b.data)).not.toContain('klasaup-sync-auth');
    expect(Object.keys(b.data).some(k => k.startsWith('klasaup-v3-'))).toBe(false);
    expect(b.data['sprawdziany-v2']).toBe(V2()['sprawdziany-v2']);
    expect(b.data['lid4-v1']).toBe(V2()['lid4-v1']);
  });
  test('kopia → wczytanie na czystym urządzeniu → Cofnij', () => {
    const text = JSON.stringify(makeBackup());
    const fresh = new MemoryKV(); setKV(fresh);
    const r = restore(text); expect(r.ok).toBe(true);
    for (const [k, v] of Object.entries(V2())) if (k.startsWith('sprawdziany-') || ['lid4-v1', 'school-tests-v1', 'kontakt-v1', 'hist4-v1'].includes(k)) expect(fresh.getItem(k)).toBe(v);
    expect(undoRestore()).toBe(true);
    expect(fresh.getItem('sprawdziany-v2')).toBeNull();
  });
  test('metadane migracji nie są synchronizowane', () => { expect(tracked(SCHEMA_KEY)).toBe(false); expect(tracked(JOURNAL_KEY)).toBe(false); });
});

describe('migracje V2 → V3', () => {
  test('migracje 1–2: schema=2, dane V2 bajt w bajt bez zmian, snapshot zapisany', async () => {
    const before = snapshotOf(store), snaps = new MemorySnapshots();
    const r = await runMigrations({ store, snaps, now: 1 });
    expect(r.ok).toBe(true); expect(r.from).toBe(0); expect(r.to).toBe(2);
    expect(store.getItem(SCHEMA_KEY)).toBe('2');
    expect(snapshotOf(store)).toEqual(before);
    expect(r.sumBefore).toBe(r.sumAfter!);
    const ids = await snaps.list(); expect(ids.length).toBe(2);
    const snap = (await snaps.get(ids[0]))!;
    expect(snap['klasaup-sync-auth']).toBeUndefined();
    expect(checksum(snap)).toBe(checksum(before));
    expect(JSON.parse(store.getItem(JOURNAL_KEY)!).status).toBe('done');
  });
  test('idempotencja: drugie uruchomienie nic nie robi', async () => {
    const snaps = new MemorySnapshots();
    await runMigrations({ store, snaps });
    const r2 = await runMigrations({ store, snaps });
    expect(r2.steps.length).toBe(0); expect(r2.to).toBe(2); expect((await snaps.list()).length).toBe(2);
  });
  test('błąd w trakcie kroku → przywrócenie danych, wersja bez zmian', async () => {
    const before = snapshotOf(store);
    const bad: Migration = { to: 1, name: 'zły krok', up: s => { s.setItem('sprawdziany-v2', 'ZEPSUTE'); s.setItem('sprawdziany-nowy', 'x'); s.removeItem('lid4-v1'); throw new Error('awaria w połowie'); } };
    const r = await runMigrations({ store, snaps: new MemorySnapshots(), migrations: [bad] });
    expect(r.ok).toBe(false); expect(r.restored).toBe(true);
    expect(snapshotOf(store)).toEqual(before);
    expect(store.getItem(SCHEMA_KEY)).toBeNull();
    expect(JSON.parse(store.getItem(JOURNAL_KEY)!).status).toBe('failed');
  });
  test('nieudana weryfikacja (częściowy zapis) → przywrócenie', async () => {
    const before = snapshotOf(store);
    const partial: Migration = { to: 1, name: 'częściowy', up: s => s.setItem('sprawdziany-exams', '[]'), verify: () => 'liczniki się nie zgadzają' };
    const r = await runMigrations({ store, snaps: new MemorySnapshots(), migrations: [partial] });
    expect(r.ok).toBe(false); expect(snapshotOf(store)).toEqual(before);
  });
  test('przerwanie (zamknięcie aplikacji) → następny start przywraca snapshot i kończy migrację', async () => {
    const before = snapshotOf(store), snaps = new MemorySnapshots();
    const sum = checksum(before); await snaps.put('s1', before);
    store.setItem(JOURNAL_KEY, JSON.stringify({ from: 0, to: 1, snap: 's1', sum, t: 1, status: 'running' }));
    store.setItem('sprawdziany-v2', 'POŁOWA ZAPISU');
    const r = await runMigrations({ store, snaps });
    expect(r.restored).toBe(true); expect(r.ok).toBe(true); expect(r.to).toBe(2);
    expect(snapshotOf(store)).toEqual(before);
  });
  test('brak miejsca na snapshot → migracja odłożona, dane bez zmian', async () => {
    const before = snapshotOf(store), snaps = new MemorySnapshots(); snaps.failPut = true;
    const r = await runMigrations({ store, snaps });
    expect(r.ok).toBe(false); expect(store.getItem(SCHEMA_KEY)).toBeNull(); expect(snapshotOf(store)).toEqual(before);
  });
  test('ręczny powrót do snapshotu (rollback przed przełączeniem)', async () => {
    const snaps = new MemorySnapshots();
    await runMigrations({ store, snaps });
    const snap = (await snaps.get((await snaps.list())[0]))!;
    store.setItem('sprawdziany-look', 'zeszyt'); store.setItem('sprawdziany-zupelnie-nowy', '1');
    restoreSnapshot(snap, store);
    expect(store.getItem('sprawdziany-look')).toBe('komiks'); expect(store.getItem('sprawdziany-zupelnie-nowy')).toBeNull();
    expect(store.getItem('klasaup-sync-auth')).not.toBeNull();
  });
  test('zapis aplikacji w trakcie snapshotu → migracja odłożona, zapis NIE jest cofany', async () => {
    const snaps = new MemorySnapshots(); const put = snaps.put.bind(snaps);
    snaps.put = async (id, d) => { await put(id, d); store.setItem('sprawdziany-mode', 'light'); };
    const r = await runMigrations({ store, snaps });
    expect(r.ok).toBe(false); expect(store.getItem('sprawdziany-mode')).toBe('light'); expect(store.getItem(SCHEMA_KEY)).toBeNull();
    const r2 = await runMigrations({ store, snaps: new MemorySnapshots() });
    expect(r2.ok).toBe(true); expect(store.getItem('sprawdziany-mode')).toBe('light');
  });
  test('IndexedDB nie odpowiada → po limicie czasu start bez migracji, dane bez zmian', async () => {
    const before = snapshotOf(store), snaps = new MemorySnapshots();
    snaps.put = () => new Promise(() => {});
    const r = await runMigrations({ store, snaps, ms: 30 });
    expect(r.ok).toBe(false); expect(r.error).toContain('przekroczony czas'); expect(snapshotOf(store)).toEqual(before);
  });
  test('suma kanoniczna nie zależy od kolejności kluczy', () => {
    expect(checksum({ a: '1', b: '2' })).toBe(checksum({ b: '2', a: '1' }));
    expect(checksum({ a: '1' })).not.toBe(checksum({ a: '2' }));
  });
  test('lista migracji rosnąca i unikalna', () => {
    const t = MIGRATIONS.map(m => m.to); expect(t).toEqual([...t].sort((a, b) => a - b)); expect(new Set(t).size).toBe(t.length);
  });
  test('trzymane są tylko ostatnie snapshoty', async () => {
    const snaps = new MemorySnapshots();
    const ms: Migration[] = [1, 2, 3, 4, 5].map(n => ({ to: n, name: 'k' + n, up: () => {} }));
    await runMigrations({ store, snaps, migrations: ms, keep: 3 });
    expect((await snaps.list()).length).toBe(3); expect(store.getItem(SCHEMA_KEY)).toBe('5');
  });
});

describe('nowe urządzenie i kopia zapasowa (plan lekcji)', () => {
  const empty = JSON.stringify({ v: 1, hours: [], plan: [[], [], [], [], []], extras: [[], [], [], [], []], lunch: [null, null, null, null, null] });
  const full = JSON.stringify({ v: 1, hours: [], plan: [[[1, 'mat', 's1', '']], [], [], [], []], extras: [[], [], [], [], []], lunch: [null, null, null, null, null] });
  const backup = (data: Record<string, string>) => JSON.stringify({ app: APP_ID, format: FORMAT, date: '2026-12-01T10:00:00Z', data });
  test('kopia bez planu: pusty plan (np. z synchronizacji z nowego urządzenia) znika, urządzenie = rodzina („old”)', () => {
    const s = new MemoryKV(); setKV(s); s.setItem('klasaup-install-v1', 'new'); s.setItem('sprawdziany-plan', empty);
    expect(restore(backup({ 'sprawdziany-v2': '{"name":"Franek"}' })).ok).toBe(true);
    expect(s.getItem('klasaup-install-v1')).toBe('old');
    expect(s.getItem('sprawdziany-plan')).toBe(null); // po przeładowaniu wraca plan domyślny i zapisuje się (i synchronizuje)
  });
  test('kopia bez planu nie rusza planu wpisanego na urządzeniu', () => {
    const s = new MemoryKV(); setKV(s); s.setItem('sprawdziany-plan', full);
    expect(restore(backup({ 'sprawdziany-v2': '{}' })).ok).toBe(true);
    expect(s.getItem('sprawdziany-plan')).toBe(full);
  });
  test('kopia z planem – plan z kopii', () => {
    const s = new MemoryKV(); setKV(s); s.setItem('sprawdziany-plan', empty);
    expect(restore(backup({ 'sprawdziany-plan': full })).ok).toBe(true);
    expect(s.getItem('sprawdziany-plan')).toBe(full);
  });
});
