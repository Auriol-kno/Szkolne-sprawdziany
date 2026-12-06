/* Święta i dni wolne od szkoły (Polska) + własne dni wolne (ferie, dni dyrektorskie, wycieczki).
   Święta państwowe z kalendarza (w tym Wigilia od 2025) i przerwy z rozporządzenia o organizacji roku szkolnego:
   zimowa przerwa świąteczna 23–31 XII, wiosenna od czwartku przed Wielkanocą do wtorku po niej,
   wakacje od dnia po zakończeniu roku (piątek po 20 czerwca) do 31 VIII. Ferie zimowe zależą od województwa – dodaje się je samemu. */
import { kv } from '../infra/storage';

export interface DayOff { name: string; kind: 'holiday' | 'break' | 'own' }
const p2 = (n: number) => String(n).padStart(2, '0');
const ymdOf = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const add = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
/** Wielkanoc (algorytm Meeusa/Jonesa/Butchera) */
export function easter(y: number): Date {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, mo - 1, da);
}
/** koniec roku szkolnego: pierwszy piątek po 20 czerwca */
export function schoolYearEnd(y: number): Date { const d = new Date(y, 5, 21); while (d.getDay() !== 5) d.setDate(d.getDate() + 1); return d; }
/** początek roku szkolnego: 1 IX, a gdy wypada w piątek lub sobotę – najbliższy poniedziałek */
export function schoolYearStart(y: number): Date { const d = new Date(y, 8, 1); if (d.getDay() === 5 || d.getDay() === 6) while (d.getDay() !== 1) d.setDate(d.getDate() + 1); return d; }

const cache = new Map<number, Map<string, DayOff>>();
export function officialDaysOff(y: number): Map<string, DayOff> {
  const hit = cache.get(y); if (hit) return hit;
  const m = new Map<string, DayOff>();
  const put = (d: Date, name: string, kind: DayOff['kind']) => { const k = ymdOf(d); if (!m.has(k) || kind === 'holiday') m.set(k, { name, kind }); };
  const brk = (from: Date, to: Date, name: string) => { for (let d = new Date(from); d <= to; d = add(d, 1)) put(d, name, 'break'); };
  const e = easter(y);
  brk(add(e, -3), add(e, 2), 'Wiosenna przerwa świąteczna');
  brk(add(schoolYearEnd(y), 1), new Date(y, 7, 31), 'Wakacje');
  const st = schoolYearStart(y); if (st.getDate() !== 1) brk(new Date(y, 8, 1), add(st, -1), 'Wakacje');
  brk(new Date(y, 11, 23), new Date(y, 11, 31), 'Zimowa przerwa świąteczna');
  const H: [number, number, string][] = [[0, 1, 'Nowy Rok'], [0, 6, 'Trzech Króli'], [4, 1, 'Święto Pracy'], [4, 3, 'Święto Konstytucji 3 Maja'], [7, 15, 'Wniebowzięcie NMP'],
    [10, 1, 'Wszystkich Świętych'], [10, 11, 'Święto Niepodległości'], [11, 24, 'Wigilia'], [11, 25, 'Boże Narodzenie'], [11, 26, 'Drugi dzień Bożego Narodzenia']];
  for (const [mo, d, n] of H) put(new Date(y, mo, d), n, 'holiday');
  put(e, 'Wielkanoc', 'holiday'); put(add(e, 1), 'Poniedziałek Wielkanocny', 'holiday');
  put(add(e, 49), 'Zielone Świątki', 'holiday'); put(add(e, 60), 'Boże Ciało', 'holiday');
  cache.set(y, m); return m;
}

/* własne dni wolne */
export const OFF_KEY = 'sprawdziany-daysoff';
export let OWN: Record<string, string> = {};
export function loadOwn(store = kv) {
  try { const d = JSON.parse(store.getItem(OFF_KEY) || 'null'); OWN = {}; if (d && d.v === 1 && d.d && typeof d.d === 'object') for (const [k, v] of Object.entries(d.d)) if (/^\d{4}-\d{2}-\d{2}$/.test(k) && typeof v === 'string') OWN[k] = v.slice(0, 40); } catch { OWN = {}; }
}
const saveOwn = (store = kv) => { try { store.setItem(OFF_KEY, JSON.stringify({ v: 1, d: OWN })); } catch { /* */ } };
/** dni wolne od–do (włącznie, najwyżej 60 dni); pusty opis = usunięcie */
export function setOwnOff(from: string, to: string, name: string, store = kv): number {
  const a = new Date(from + 'T12:00'), b = new Date((to || from) + 'T12:00'); if (isNaN(+a) || isNaN(+b)) return 0;
  const [s, e] = a <= b ? [a, b] : [b, a]; let n = 0;
  for (let d = s; d <= e && n < 60; d = add(d, 1), n++) { const k = ymdOf(d); if (name.trim()) OWN[k] = name.trim().slice(0, 40); else delete OWN[k]; }
  saveOwn(store); return n;
}
/** dzień wolny od szkoły (własny ma pierwszeństwo przed przerwą; święto zawsze widać) */
export function dayOff(ymd: string): DayOff | null {
  const y = +ymd.slice(0, 4); const o = officialDaysOff(y).get(ymd);
  if (OWN[ymd] && (!o || o.kind !== 'holiday')) return { name: OWN[ymd], kind: 'own' };
  return o || null;
}
