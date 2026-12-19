/* Kopia zapasowa i synchronizacja postępów.
   Wszystko zapisuje się automatycznie w przeglądarce (localStorage) i zostaje po aktualizacji aplikacji.
   Kopia (plik JSON albo tekst) służy do przeniesienia wyników na inne urządzenie/przeglądarkę lub do odtworzenia. */
import { kv } from '../infra/storage';
import { INSTALL_KEY } from '../infra/install';

export const APP_ID = 'szkolne-sprawdziany';
export const FORMAT = 2;
/** klucze starej wersji (moduł matematyki i stare przedmioty) – też trafiają do kopii */
const LEGACY_KEYS = ['gramma-kurier-v1', 'gramma-kurier-route2-v1', 'lid4-v1', 'hist4-v1', 'prz4-v1', 'ang4-v1', 'school-tests-v1', 'subj-order-v1', 'subj-order-v2', 'kontakt-v1'];
const PREFIX = 'sprawdziany-';
const PREV = 'sprawdziany-backup-prev';
const PLAN_KEY = 'sprawdziany-plan';
/** czy zapisany plan nie ma żadnej lekcji */
export function planEmpty(v: string | null): boolean { if (v == null) return false; try { const d = JSON.parse(v); return Array.isArray(d?.plan) && d.plan.every((x: unknown[]) => !Array.isArray(x) || !x.length); } catch { return false; } }

/** zdjęcie sprawdzianu z prywatnego archiwum (aplikacja iOS): strony jako JPEG base64 */
export interface ArchivePaper { id: string; name: string; subject: string; chapter: string; pages: string[] }
export interface Backup { app: string; format: number; date: string; data: Record<string, string>; /** czytelny raport dla rodzica (przy wczytywaniu pomijany) */ raport?: unknown; /** prywatne archiwum zdjęć (tylko z aplikacji iOS) */ archive?: ArchivePaper[] }
type Native = { nativePromise(plugin: string, method: string, options: Record<string, unknown>): Promise<any> };
/** natywne archiwum zdjęć jest tylko w aplikacji na iPhone (na Androidzie i w przeglądarce – brak) */
const native = (): Native | null => { const c = (globalThis as any).Capacitor; return c?.nativePromise && c?.isNativePlatform?.() !== false && c?.getPlatform?.() === 'ios' ? c : null; };
export const hasNativeArchive = () => !!native();
let REPORTER: (() => unknown) | null = null;
/** aplikacja podaje funkcję budującą czytelny raport – trafia do pliku kopii */
export const setReporter = (f: () => unknown) => { REPORTER = f; };

function ourKeys(): string[] {
  const out: string[] = [];
  try { for (let i = 0; i < kv.length; i++) { const k = kv.key(i)!; if ((k.startsWith(PREFIX) && k !== PREV) || LEGACY_KEYS.includes(k)) out.push(k); } } catch { /* */ }
  return out.sort();
}
export function makeBackup(withReport = false): Backup {
  const data: Record<string, string> = {};
  for (const k of ourKeys()) { const v = kv.getItem(k); if (v != null) data[k] = v; }
  const b: Backup = { app: APP_ID, format: FORMAT, date: new Date().toISOString(), data };
  if (withReport && REPORTER) { try { b.raport = REPORTER(); } catch { /* raport nie blokuje kopii */ } }
  return withReport ? { app: b.app, format: b.format, date: b.date, raport: b.raport, data: b.data } : b;
}
export const backupText = () => JSON.stringify(makeBackup());

/** sprawdza i wczytuje kopię; poprzedni stan zostaje w 'sprawdziany-backup-prev' (można cofnąć) */
export function restore(text: string): { ok: true; keys: number; date: string } | { ok: false; error: string } {
  let b: Backup;
  try { b = JSON.parse(text.trim()); } catch { return { ok: false, error: 'To nie jest plik kopii (zły format).' }; }
  if (!b || b.app !== APP_ID || typeof b.data !== 'object') return { ok: false, error: 'To nie jest kopia tej aplikacji.' };
  if (b.format > FORMAT) return { ok: false, error: 'Kopia pochodzi z nowszej wersji aplikacji – najpierw odśwież aplikację.' };
  const keys = Object.keys(b.data).filter(k => (k.startsWith(PREFIX) && k !== PREV) || LEGACY_KEYS.includes(k));
  try {
    kv.setItem(PREV, backupText());
    for (const k of keys) kv.setItem(k, b.data[k]);
    // kopia = istniejące urządzenie rodziny: wracają domyślne ustawienia rodziny (plan, imię), a nie neutralne „nowe urządzenie”;
    // pusty plan (np. z nowego urządzenia przez synchronizację) ustępuje planowi domyślnemu, gdy kopia nie ma własnego planu
    kv.setItem(INSTALL_KEY, 'old');
    if (!keys.includes(PLAN_KEY) && planEmpty(kv.getItem(PLAN_KEY))) kv.removeItem(PLAN_KEY);
  } catch { return { ok: false, error: 'Nie udało się zapisać (brak miejsca albo tryb prywatny).' }; }
  return { ok: true, keys: keys.length, date: b.date };
}
export const hasPrev = () => { try { return !!kv.getItem(PREV); } catch { return false; } };
export function undoRestore(): boolean {
  try { const t = kv.getItem(PREV); if (!t) return false; const b = JSON.parse(t) as Backup; for (const k of ourKeys()) kv.removeItem(k); for (const [k, v] of Object.entries(b.data)) kv.setItem(k, v); kv.removeItem(PREV); return true; } catch { return false; }
}
const fileName = () => `klasaup4-kopia-${new Date().toISOString().slice(0, 10)}.json`;
/** pełna kopia profilu: postępy, ustawienia, plan, fiszki (z obrazkami) i – w aplikacji iOS – prywatne archiwum zdjęć */
export async function fullBackup(): Promise<{ blob: Blob; name: string; photos: number; note: string }> {
  const b: Backup = makeBackup(true); let photos = 0, note = '';
  const n = native();
  if (n) {
    try { const r = await n.nativePromise('SchoolTools', 'archiveExport', {}); const papers: ArchivePaper[] = Array.isArray(r?.papers) ? r.papers : []; if (papers.length) { b.archive = papers; photos = papers.length; } }
    catch (e: any) { note = 'Bez zdjęć z archiwum: ' + (e?.message || 'brak dostępu') + '.'; }
  } else note = 'Archiwum zdjęć jest tylko w aplikacji na iPhonie – ta kopia ma wszystko poza zdjęciami.';
  return { blob: new Blob([JSON.stringify(b)], { type: 'application/json' }), name: fileName(), photos, note };
}
/** wczytuje zdjęcia z kopii do archiwum (aplikacja iOS); istniejące zostają */
export async function restoreArchive(text: string): Promise<string> {
  let b: Backup; try { b = JSON.parse(text); } catch { return ''; }
  if (!b.archive?.length) return '';
  const n = native(); if (!n) return ` Kopia zawiera ${b.archive.length} zdjęć sprawdzianów – wczytasz je w aplikacji na iPhonie.`;
  try { const r = await n.nativePromise('SchoolTools', 'archiveImport', { papers: b.archive }); return ` Archiwum zdjęć: dodano ${r?.added ?? 0}.`; } catch (e: any) { return ' Nie udało się wczytać zdjęć: ' + (e?.message || 'błąd') + '.'; }
}
const mark = () => { try { kv.setItem('sprawdziany-last-backup', new Date().toISOString()); } catch { /* */ } };
export async function download(): Promise<string> {
  const f = await fullBackup(); saveBlob(f.blob, f.name); mark();
  return `Zapisano ${f.name}${f.photos ? ` (ze zdjęciami: ${f.photos})` : ''}. ${f.note}`.trim();
}
/** aplikacja na Androidzie: WebView nie pobiera plików i nie ma navigator.share – robi to natywny mostek AndroidFiles */
type AndroidNative = { nativePromise(plugin: string, method: string, options: Record<string, unknown>): Promise<unknown> };
export const androidNative = (): AndroidNative | null => { const c = (globalThis as any).Capacitor; return c?.nativePromise && c?.getPlatform?.() === 'android' ? c : null; };
async function base64(blob: Blob): Promise<string> {
  const b = new Uint8Array(await blob.arrayBuffer()); let s = '';
  for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
  return btoa(s);
}
async function androidShare(n: AndroidNative, blob: Blob, name: string, title?: string, text?: string) {
  await n.nativePromise('AndroidFiles', 'share', { name, mime: blob.type || 'application/octet-stream', data: await base64(blob), title, text });
}
/** czy telefon umie wysłać plik (np. e-mailem jako załącznik) */
export function canShareFile(): boolean {
  if (androidNative()) return true;
  try { return typeof navigator.canShare === 'function' && navigator.canShare({ files: [new File(['{}'], 'x.json', { type: 'application/json' })] }); } catch { return false; }
}
/** zapisuje dowolny plik na urządzeniu */
export function saveBlob(blob: Blob, name: string) {
  const n = androidNative(); if (n) { androidShare(n, blob, name, name).catch(() => alert('Nie udało się zapisać pliku.')); return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
/** otwiera systemowe „Udostępnij” z plikiem (np. e-mail z załącznikiem); gdy się nie da – pobiera plik */
export async function shareBlob(blob: Blob, name: string, title: string, text: string): Promise<'ok' | 'cancel' | 'fallback'> {
  const n = androidNative(); if (n) { try { await androidShare(n, blob, name, title, text); return 'ok'; } catch { return 'cancel'; } }
  const f = new File([blob], name, { type: blob.type });
  try { if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title, text }); return 'ok'; } }
  catch (e: any) { if (e && e.name === 'AbortError') return 'cancel'; }
  saveBlob(blob, name); return 'fallback';
}
export async function shareFile(title: string, text: string): Promise<{ r: 'ok' | 'cancel' | 'fallback'; photos: number; note: string }> {
  const f = await fullBackup(); const r = await shareBlob(f.blob, f.name, title, text); if (r !== 'cancel') mark(); return { r, photos: f.photos, note: f.note };
}
export const lastBackup = () => { try { return kv.getItem('sprawdziany-last-backup'); } catch { return null; } };

/** klucze aplikacji do wyczyszczenia przy ustawieniach fabrycznych – tylko nasze (na GitHub Pages origin dzielą inne strony) */
export function appKeys(store: { length: number; key(i: number): string | null } = kv): string[] {
  const out: string[] = [];
  try { for (let i = 0; i < store.length; i++) { const k = store.key(i); if (k && (k.startsWith(PREFIX) || k.startsWith('klasaup-') || k.startsWith('lvl4-') || LEGACY_KEYS.includes(k))) out.push(k); } } catch { /* */ }
  return out;
}
/** ustawienia fabryczne: iPhone – archiwum zdjęć, alarmy (natywnie, z Face ID gdy archiwum zablokowane);
    wszędzie – dane aplikacji w localStorage i IndexedDB. Urządzenie wraca do stanu nowej instalacji (pusty plan, imię „Uczeń”).
    Zwraca '' albo opis błędu (wtedy nic nie zostało usunięte). */
export async function factoryReset(): Promise<string> {
  const n = native();
  if (n) { try { await n.nativePromise('SchoolTools', 'factoryReset', {}); } catch (e) { const m = String((e as Error)?.message || e); return /not implemented|unimplemented/i.test(m) ? '' : m || 'Nie udało się wyczyścić archiwum.'; } }
  for (const k of appKeys()) { try { kv.removeItem(k); } catch { /* */ } }
  try { kv.setItem(INSTALL_KEY, 'new'); } catch { /* */ }
  if (typeof indexedDB !== 'undefined') for (const db of ['klasaup-plan-shots', 'klasaup-v3-snapshots']) { try { indexedDB.deleteDatabase(db); } catch { /* */ } }
  return '';
}
