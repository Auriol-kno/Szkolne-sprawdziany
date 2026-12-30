/* Migracje danych V2 → V3 – bez „Big Bang”.
   - wersja schematu w 'klasaup-v3-schema' (poza kopią JSON i synchronizacją – prefiks inny niż 'sprawdziany-')
   - przed każdą migracją: snapshot wszystkich kluczy aplikacji (IndexedDB) + odczyt kontrolny + suma kanoniczna
   - kroki idempotentne; błąd albo nieudana weryfikacja → przywrócenie snapshotu, wersja bez zmian
   - przerwanie (zamknięcie aplikacji w trakcie) → przy następnym starcie powrót do snapshotu i ponowienie
   - stare klucze nigdy nie są kasowane; przywracanie usuwa tylko klucze dodane przez nieudaną migrację */
import { kv, type KV } from './storage';

export const SCHEMA_KEY = 'klasaup-v3-schema';
export const JOURNAL_KEY = 'klasaup-v3-migration';
const META = /^klasaup-v3-/;
/** nie trafia do snapshotu: token logowania (zostaje tylko tam, gdzie był) */
const NO_SNAP = new Set(['klasaup-sync-auth','ku-parent-web-device','ku-web-minutes-v1','ku-web-pair-v1','ku-web-plus-v1','ku-web-open-v1']);

export interface SnapshotStore {
  put(id: string, data: Record<string, string>): Promise<void>;
  get(id: string): Promise<Record<string, string> | null>;
  list(): Promise<string[]>;
  del(id: string): Promise<void>;
}
export interface Migration { to: number; name: string; up(store: KV): void; verify?(before: Record<string, string>, store: KV): string | null }
export interface Journal { from: number; to: number; snap: string; sum: string; t: number; status: 'running' | 'done' | 'failed'; error?: string }
export interface MigReport { ok: boolean; from: number; to: number; steps: string[]; sumBefore?: string; sumAfter?: string; restored?: boolean; error?: string }

/** wszystkie klucze danych aplikacji (bez metadanych migracji i tokenu) */
export function dataKeys(store: KV = kv): string[] {
  const out: string[] = [];
  for (let i = 0; i < store.length; i++) { const k = store.key(i); if (k != null && !META.test(k) && !NO_SNAP.has(k)) out.push(k); }
  return out.sort();
}
export function snapshotOf(store: KV = kv): Record<string, string> {
  const d: Record<string, string> = {};
  for (const k of dataKeys(store)) { const v = store.getItem(k); if (v != null) d[k] = v; }
  return d;
}
/** suma kanoniczna (posortowane klucze, cyrb53) – niezależna od kolejności zapisu */
export function checksum(data: Record<string, string>): string {
  const s = JSON.stringify(Object.keys(data).sort().map(k => [k, data[k]]));
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16) + ':' + Object.keys(data).length;
}
/** przywraca stan ze snapshotu: zapisuje wszystkie klucze, usuwa tylko te, których w snapshocie nie było */
export function restoreSnapshot(data: Record<string, string>, store: KV = kv) {
  for (const k of dataKeys(store)) if (!(k in data)) store.removeItem(k);
  for (const [k, v] of Object.entries(data)) if (store.getItem(k) !== v) store.setItem(k, v);
}

/* ---------- magazyny snapshotów ---------- */
export class MemorySnapshots implements SnapshotStore {
  m = new Map<string, string>(); failPut = false;
  async put(id: string, d: Record<string, string>) { if (this.failPut) throw new Error('brak miejsca'); this.m.set(id, JSON.stringify(d)); }
  async get(id: string) { const s = this.m.get(id); return s ? JSON.parse(s) : null; }
  async list() { return [...this.m.keys()].sort(); }
  async del(id: string) { this.m.delete(id); }
}
export class IdbSnapshots implements SnapshotStore {
  private db(): Promise<IDBDatabase> {
    return new Promise((ok, no) => {
      const r = indexedDB.open('klasaup-v3-snapshots', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('snap');
      r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
    });
  }
  private async tx<T>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest): Promise<T> {
    const db = await this.db();
    return new Promise((ok, no) => { const t = db.transaction('snap', mode); const q = f(t.objectStore('snap')); t.oncomplete = () => { db.close(); ok(q.result as T); }; t.onerror = t.onabort = () => { db.close(); no(t.error); }; });
  }
  put(id: string, d: Record<string, string>) { return this.tx<void>('readwrite', s => s.put(JSON.stringify(d), id)); }
  async get(id: string) { const s = await this.tx<string | undefined>('readonly', s => s.get(id)); return s ? JSON.parse(s) : null; }
  async list() { return ((await this.tx<IDBValidKey[]>('readonly', s => s.getAllKeys())) || []).map(String).sort(); }
  del(id: string) { return this.tx<void>('readwrite', s => s.delete(id)); }
}

/* ---------- lista migracji ---------- */
export const MIGRATIONS: Migration[] = [
  {
    to: 1, name: 'V3: rejestracja danych V2 (format bez zmian, snapshot i suma kontrolna)',
    up: () => { /* świadomie bez zmian danych – V2 nadal czyta wszystko po powrocie */ },
    verify: (before, store) => checksum(before) === checksum(snapshotOf(store)) ? null : 'dane zmieniły się w migracji 1',
  },
  {
    to: 2, name: 'Misja Wiedza 1.2 · punkt przywracania przed rozszerzeniem GRAMMY',
    up: () => { /* nowe trasy mają osobne klucze, zachowujemy zapis bez konwersji */ },
    verify: (before, store) => checksum(before) === checksum(snapshotOf(store)) ? null : 'dane zmieniły się podczas aktualizacji',
  },
];

const readJournal = (store: KV): Journal | null => { try { return JSON.parse(store.getItem(JOURNAL_KEY) || 'null'); } catch { return null; } };
const writeJournal = (store: KV, j: Journal) => { try { store.setItem(JOURNAL_KEY, JSON.stringify(j)); } catch { /* dziennik nie blokuje */ } };
export const schemaVersion = (store: KV = kv) => { const n = Number(store.getItem(SCHEMA_KEY) || 0); return Number.isFinite(n) ? n : 0; };
let RUNNING: Promise<MigReport> | null = null;
/** IndexedDB potrafi nie odpowiadać (np. starsze iOS) – nic przed zmianą danych nie może czekać w nieskończoność */
export const withTimeout = <T>(p: Promise<T>, ms: number): Promise<T> => new Promise((ok, no) => { const t = setTimeout(() => no(new Error('przekroczony czas')), ms); p.then(v => { clearTimeout(t); ok(v); }, e => { clearTimeout(t); no(e); }); });

/** uruchamia brakujące migracje; bezpieczne do wielokrotnego wołania (idempotentne) */
export function runMigrations(o: { store?: KV; snaps?: SnapshotStore; migrations?: Migration[]; now?: number; keep?: number; ms?: number } = {}): Promise<MigReport> {
  if (!o.store && RUNNING) return RUNNING;
  const p = run(o); if (!o.store) RUNNING = p.finally(() => { RUNNING = null; });
  return p;
}
async function run({ store = kv, snaps, migrations = MIGRATIONS, now = Date.now(), keep = 3, ms = 1500 }: { store?: KV; snaps?: SnapshotStore; migrations?: Migration[]; now?: number; keep?: number; ms?: number }): Promise<MigReport> {
  let from = 0;
  try { from = schemaVersion(store); } catch (e: any) { return { ok: false, from: 0, to: 0, steps: [], error: 'brak dostępu do danych: ' + e?.message }; }
  const rep: MigReport = { ok: true, from, to: from, steps: [] };
  const S = snaps ?? (typeof indexedDB !== 'undefined' ? new IdbSnapshots() : null);
  /* przerwana poprzednio migracja → powrót do jej snapshotu */
  const j = readJournal(store);
  if (j?.status === 'running') {
    const d = S ? await withTimeout(S.get(j.snap), ms).catch(() => null) : null;
    if (d && checksum(d) === j.sum) { restoreSnapshot(d, store); rep.restored = true; rep.steps.push(`przywrócono snapshot ${j.snap} po przerwanej migracji ${j.to}`); }
    writeJournal(store, { ...j, status: 'failed', error: 'przerwana' + (d ? '' : ' (brak snapshotu – dane bez zmian)') });
  }
  const todo = migrations.filter(m => m.to > from).sort((a, b) => a.to - b.to);
  if (!todo.length) return rep;
  if (!S) return { ...rep, ok: false, error: 'brak IndexedDB – migracja odłożona (dane V2 działają bez zmian)' };
  for (const m of todo) {
    const before = snapshotOf(store), sum = checksum(before), id = `${new Date(now).toISOString()}#${m.to}`;
    rep.sumBefore ??= sum;
    try {
      await withTimeout(S.put(id, before), ms);
      const back = await withTimeout(S.get(id), ms);
      if (!back || checksum(back) !== sum) throw new Error('snapshot nieczytelny');
    } catch (e: any) { return { ...rep, ok: false, error: `snapshot nieudany (${e?.message}) – migracja ${m.to} odłożona, dane bez zmian` }; }
    /* od tej chwili bez await aż do końca kroku: nic nie może zapisać danych między sprawdzeniem a migracją */
    if (checksum(snapshotOf(store)) !== sum) return { ...rep, ok: false, error: `dane zmieniły się w trakcie snapshotu – migracja ${m.to} odłożona` };
    writeJournal(store, { from: rep.to, to: m.to, snap: id, sum, t: now, status: 'running' });
    try {
      m.up(store);
      const err = m.verify?.(before, store); if (err) throw new Error(err);
      store.setItem(SCHEMA_KEY, String(m.to));
    } catch (e: any) {
      try { restoreSnapshot(before, store); } catch { /* zostaje snapshot w IndexedDB */ }
      writeJournal(store, { from: rep.to, to: m.to, snap: id, sum, t: now, status: 'failed', error: String(e?.message || e) });
      return { ...rep, ok: false, restored: true, error: `migracja ${m.to} cofnięta: ${e?.message || e}` };
    }
    writeJournal(store, { from: rep.to, to: m.to, snap: id, sum, t: now, status: 'done' });
    rep.to = m.to; rep.steps.push(m.name);
  }
  rep.sumAfter = checksum(snapshotOf(store));
  try { const ids = await S.list(); for (const id of ids.slice(0, Math.max(0, ids.length - keep))) await S.del(id); } catch { /* sprzątanie nie jest krytyczne */ }
  return rep;
}
