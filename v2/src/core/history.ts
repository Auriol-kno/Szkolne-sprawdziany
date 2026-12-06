/* Historia aplikacji z ostatnich 7 dni: co zostało dodane (sprawdziany, prace domowe, karteczki, wiadomości rodzinne, dni wolne)
   i co zrobione (ćwiczenia, sprawdziany, gry). Klucz z prefiksem „sprawdziany-”, więc trafia do kopii zapasowej. */
import { kv } from '../infra/storage';

export const HIST_KEY = 'sprawdziany-history';
export type HKind = 'ex' | 'hw' | 'hwd' | 'note' | 'np' | 'off' | 'train' | 'test' | 'game' | 'ln';
export interface HEv { d: number; k: HKind; t: string }
export const H_LABEL: Record<HKind, [string, string]> = {
  ex: ['📅', 'Dodany sprawdzian'], hw: ['📝', 'Dodana praca domowa'], hwd: ['✅', 'Zrobiona praca domowa'], note: ['🟨', 'Karteczka'], np: ['👪', 'Komunikacja rodzinna'],
  off: ['🏡', 'Dzień wolny'], ln: ['📒', 'Notatka z lekcji'], train: ['💪', 'Ćwiczenie'], test: ['🧪', 'Sprawdzian'], game: ['🎮', 'Gra'] };
const WEEK = 7 * 864e5, MAX = 500;
export function loadHist(store = kv): HEv[] {
  try { const d = JSON.parse(store.getItem(HIST_KEY) || 'null'); if (d && d.v === 1 && Array.isArray(d.e)) return d.e.filter((x: any) => x && typeof x.d === 'number' && typeof x.t === 'string' && x.k in H_LABEL); } catch { /* */ }
  return [];
}
/** dopisuje zdarzenie i usuwa starsze niż tydzień */
export function logHist(k: HKind, t: string, now = Date.now(), store = kv) {
  const e = [{ d: now, k, t: t.trim().slice(0, 160) }, ...loadHist(store).filter(x => now - x.d < WEEK)].slice(0, MAX);
  try { store.setItem(HIST_KEY, JSON.stringify({ v: 1, e })); } catch { /* */ }
}
/** ostatnie 7 dni, od najnowszych */
export const histWeek = (now = Date.now(), store = kv) => loadHist(store).filter(x => now - x.d < WEEK).sort((a, b) => b.d - a.d);
const p2 = (n: number) => String(n).padStart(2, '0');
export const hDay = (d: number) => { const x = new Date(d); return `${x.getFullYear()}-${p2(x.getMonth() + 1)}-${p2(x.getDate())}`; };
export const hTime = (d: number) => { const x = new Date(d); return `${p2(x.getHours())}:${p2(x.getMinutes())}`; };
/** plik tekstowy z historią tygodnia */
export function histText(name: string, now = Date.now(), store = kv): string {
  const ev = histWeek(now, store); let day = '', out = `KlasaUp 4 – historia z ostatnich 7 dni${name ? ' (' + name + ')' : ''}\nZapisano: ${hDay(now)} ${hTime(now)}\n`;
  for (const e of ev) { const d = hDay(e.d); if (d !== day) { day = d; out += `\n${d}\n`; } out += `  ${hTime(e.d)}  ${H_LABEL[e.k][1]}: ${e.t}\n`; }
  return ev.length ? out : out + '\nBrak wpisów w tym tygodniu.\n';
}
