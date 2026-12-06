/* Komunikacja rodzinna (dawniej „Notatnik”) na dole strony Dzisiaj: wiadomości od taty, mamy albo własne, zostają aż do usunięcia.
   Nowe (jeszcze nieprzeczytane) są na górze z dużym „!”; „Przeczytane” zdejmuje znacznik.
   Każda notatka ma kolor i podpis (od taty, od mamy, osobista); kolejność zmienia się, przeciągając za uchwyt. */
import { kv } from '../infra/storage';

export const NP_KEY = 'sprawdziany-notepad';
export type Who = 'tata' | 'mama' | 'ja';
export interface NpItem { id: string; t: string; c: string; by: Who; d: number; /** przeczytana */ r?: boolean }
export const WHO: [Who, string][] = [['ja', 'Osobista'], ['tata', 'Od taty'], ['mama', 'Od mamy']];
export const whoTxt = (w: Who) => w === 'tata' ? 'Info od taty' : w === 'mama' ? 'Info od mamy' : 'Osobiste';
const COLORS = new Set(['y', 'r', 'b', 'g', 'o', 'v']);
export function loadNp(store = kv): NpItem[] {
  try { const d = JSON.parse(store.getItem(NP_KEY) || 'null'); if (d && d.v === 1 && Array.isArray(d.items))
    return d.items.filter((x: any) => x && typeof x.id === 'string' && typeof x.t === 'string' && x.t.trim()).map((x: any) => ({ id: x.id.slice(0, 20), t: x.t.slice(0, 200), c: COLORS.has(x.c) ? x.c : 'y', by: x.by === 'tata' || x.by === 'mama' ? x.by : 'ja', d: +x.d || 0, ...(x.r ? { r: true } : {}) })); } catch { /* */ }
  return [];
}
const saveNp = (l: NpItem[], store = kv) => { try { store.setItem(NP_KEY, JSON.stringify({ v: 1, items: l })); } catch { /* */ } };
export function addNp(t: string, c: string, by: Who, now = Date.now(), store = kv): NpItem | null {
  const x = t.trim().slice(0, 200); if (!x) return null; const l = loadNp(store);
  let id = now.toString(36); while (l.some(i => i.id === id)) id += 'x';
  const it: NpItem = { id, t: x, c: COLORS.has(c) ? c : 'y', by, d: now }; saveNp([it, ...l], store); return it;
}
/** oznacza wiadomość jako przeczytaną (albo znów nową) */
export function readNp(id: string, r = true, store = kv) { saveNp(loadNp(store).map(i => i.id === id ? (r ? { ...i, r: true } : { ...i, r: undefined }) : i), store); }
export function delNp(id: string, store = kv) { saveNp(loadNp(store).filter(i => i.id !== id), store); }
/** przenosi notatkę na pozycję `to` (0 = góra) */
export function moveNp(id: string, to: number, store = kv) {
  const l = loadNp(store), i = l.findIndex(x => x.id === id); if (i < 0) return;
  const [it] = l.splice(i, 1); l.splice(Math.max(0, Math.min(l.length, to)), 0, it); saveNp(l, store);
}
