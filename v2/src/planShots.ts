/* Zrzuty ekranu planu lekcji (np. z Librusa) – tylko na tym urządzeniu (IndexedDB 'klasaup-plan-shots'),
   poza kopią zapasową i synchronizacją. Odczyt tekstu: aplikacja iOS (SchoolTools.readText, Apple Vision);
   testy E2E podstawiają window.__klasaupOcr. Logika planu: src/core/planOcr.ts. */
import type { OcrLine } from './core/planOcr';

export interface Shot { id: string; pick: number | null; img: string }
export let SHOTS: Shot[] = [];
const DB = 'klasaup-plan-shots', ST = 'shots';

function db(): Promise<IDBDatabase> {
  return new Promise((ok, no) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(ST);
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  });
}
async function put(list: Shot[]) {
  const d = await db();
  await new Promise<void>((ok, no) => { const t = d.transaction(ST, 'readwrite'); t.objectStore(ST).put(list, 'list'); t.oncomplete = () => ok(); t.onerror = t.onabort = () => no(t.error); });
  d.close();
}
export async function loadShots(): Promise<void> {
  try {
    const d = await db();
    const v = await new Promise<unknown>((ok, no) => { const q = d.transaction(ST, 'readonly').objectStore(ST).get('list'); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); });
    d.close();
    SHOTS = Array.isArray(v) ? (v as Shot[]).filter(s => s && typeof s.img === 'string' && typeof s.id === 'string') : [];
  } catch { SHOTS = []; }
}
const save = () => put(SHOTS).catch(() => { /* bez IndexedDB zrzuty zostają do zamknięcia aplikacji */ });

/** zdjęcie → JPEG (dłuższy bok ≤ 2400 px – czytelne dla rozpoznawania, mało miejsca) */
function shrink(f: File): Promise<string> {
  return new Promise((ok, no) => {
    const url = URL.createObjectURL(f), im = new Image();
    im.onload = () => {
      const k = Math.min(1, 2400 / Math.max(im.naturalWidth, im.naturalHeight));
      const c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
      const g = c.getContext('2d'); if (!g) { URL.revokeObjectURL(url); no(new Error('canvas')); return; }
      g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', 0.88));
    };
    im.onerror = () => { URL.revokeObjectURL(url); no(new Error('obraz')); };
    im.src = url;
  });
}
export async function addFiles(files: FileList | File[]): Promise<number> {
  let n = 0;
  for (const f of Array.from(files).slice(0, 12)) {
    if (SHOTS.length >= 12) break;
    try { SHOTS.push({ id: 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), pick: null, img: await shrink(f) }); n++; } catch { /* pomijamy plik, którego nie da się otworzyć */ }
  }
  await save(); return n;
}
export function setPick(id: string, v: string) { const s = SHOTS.find(x => x.id === id); if (!s) return; s.pick = v === 'a' ? null : Math.max(0, Math.min(5, +v)); save(); }
export function delShot(id: string) { SHOTS = SHOTS.filter(s => s.id !== id); save(); }

type Ocr = (images: string[]) => Promise<OcrLine[][]>;
type Cap = { getPlatform?: () => string; nativePromise?: (p: string, m: string, o: unknown) => Promise<{ pages?: OcrLine[][] }> };
function engine(): Ocr | null {
  const w = window as Window & { __klasaupOcr?: Ocr; Capacitor?: Cap };
  if (typeof w.__klasaupOcr === 'function') return w.__klasaupOcr;
  const cap = w.Capacitor;
  if (cap?.nativePromise && cap.getPlatform?.() === 'ios') return async images => (await cap.nativePromise!('SchoolTools', 'readText', { images })).pages || [];
  return null;
}
export const ocrAvailable = () => engine() != null;
/** tekst ze wszystkich zrzutów (w kolejności SHOTS) */
export async function readShots(): Promise<OcrLine[][]> {
  const f = engine(); if (!f) throw new Error('brak rozpoznawania tekstu');
  const pages = await f(SHOTS.map(s => s.img));
  return SHOTS.map((_, i) => (pages[i] || []).filter(l => l && typeof l.text === 'string' && [l.x, l.y, l.w, l.h].every(v => typeof v === 'number' && isFinite(v))));
}
