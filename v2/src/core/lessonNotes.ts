/* Notatki z lekcji: przedmiot (id jak w sprawdzianach: przedmiot aplikacji albo „p:<przedmiot z planu>”), data, temat,
   opcjonalnie dział, treść. Z linijek „pojęcie – wyjaśnienie” robią się fiszki. Klucz z prefiksem „sprawdziany-” → kopia zapasowa. */
import { kv } from '../infra/storage';

export const LN_KEY = 'sprawdziany-lessnotes';
export interface LNote { id: string; s: string; date: string; dz: string; title: string; t: string; d: number }
const isYmd = (k: string) => /^\d{4}-\d{2}-\d{2}$/.test(k);
export function loadLn(store = kv): LNote[] {
  try { const d = JSON.parse(store.getItem(LN_KEY) || 'null'); if (d && d.v === 1 && Array.isArray(d.n))
    return d.n.filter((x: any) => x && typeof x.id === 'string' && typeof x.s === 'string' && isYmd(x.date) && (typeof x.t === 'string' || typeof x.title === 'string'))
      .map((x: any) => ({ id: x.id.slice(0, 24), s: x.s.slice(0, 40), date: x.date, dz: typeof x.dz === 'string' ? x.dz.slice(0, 40) : '', title: String(x.title || '').slice(0, 120), t: String(x.t || '').slice(0, 4000), d: +x.d || 0 })); } catch { /* */ }
  return [];
}
const saveLn = (l: LNote[], store = kv) => { try { store.setItem(LN_KEY, JSON.stringify({ v: 1, n: l })); return true; } catch { return false; } };
/** zapis nowej albo zmienionej notatki (id puste = nowa); zwraca notatkę albo komunikat błędu */
export function putLn(x: Omit<LNote, 'id' | 'd'> & { id?: string }, now = Date.now(), store = kv): LNote | string {
  const title = x.title.trim().slice(0, 120), t = x.t.trim().slice(0, 4000);
  if (!title && !t) return 'Wpisz temat lekcji albo treść notatki.';
  if (!isYmd(x.date)) return 'Wybierz datę lekcji.'; if (!x.s) return 'Wybierz przedmiot.';
  const l = loadLn(store), i = x.id ? l.findIndex(n => n.id === x.id) : -1;
  const n: LNote = { id: i >= 0 ? l[i].id : now.toString(36) + Math.random().toString(36).slice(2, 5), s: x.s, date: x.date, dz: x.dz || '', title, t, d: i >= 0 ? l[i].d : now };
  if (i >= 0) l[i] = n; else l.push(n);
  return saveLn(l, store) ? n : 'Nie udało się zapisać – brak miejsca w pamięci telefonu.';
}
export function delLn(id: string, store = kv) { saveLn(loadLn(store).filter(n => n.id !== id), store); }
/** notatki przedmiotu (opcjonalnie działu i wyszukiwania), od najnowszej lekcji */
export function lnOf(s: string, o: { dz?: string; q?: string } = {}, store = kv): LNote[] {
  const q = (o.q || '').trim().toLowerCase();
  return loadLn(store).filter(n => n.s === s && (!o.dz || n.dz === o.dz) && (!q || (n.title + ' ' + n.t).toLowerCase().includes(q)))
    .sort((a, b) => b.date.localeCompare(a.date) || b.d - a.d);
}
export const lnOn = (date: string, store = kv) => loadLn(store).filter(n => n.date === date).sort((a, b) => a.d - b.d);
/** fiszki z notatki: linijki „pojęcie – wyjaśnienie”, „pojęcie: wyjaśnienie” albo „pojęcie = wyjaśnienie” */
export function lnPairs(t: string): [string, string][] {
  const out: [string, string][] = [];
  for (const raw of t.split(/\r?\n/)) { const line = raw.replace(/^\s*[-•*\d.)]+\s*/, '').trim(); if (!line) continue;
    const m = line.match(/^(.{1,120}?)\s+[–—-]\s+(.+)$/) || line.match(/^([^:=]{1,120}?)\s*[:=]\s*(.+)$/);
    if (m && m[1].trim() && m[2].trim()) out.push([m[1].trim(), m[2].trim().slice(0, 300)]); }
  return out.slice(0, 30);
}
