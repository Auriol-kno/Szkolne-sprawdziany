/* Święta i dni wolne od szkoły (Polska) + własne dni wolne (ferie, dni dyrektorskie, wycieczki).
   Święta państwowe z kalendarza (w tym Wigilia od 2025) i przerwy z rozporządzenia o organizacji roku szkolnego:
   zimowa przerwa świąteczna 23–31 XII, wiosenna od czwartku przed Wielkanocą do wtorku po niej,
   wakacje od dnia po zakończeniu roku (piątek po 20 czerwca) do 31 VIII. Ferie zimowe zależą od województwa – dodaje się je samemu. */
import { kv } from '../infra/storage';

export interface DayOff { name: string; kind: 'holiday' | 'break' | 'own' | 'weekend' }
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

/* ferie zimowe wg województw – terminy ogłoszone przez MEN (gov.pl/web/edukacja):
   2026/2027 (ogł. 16.05.2025) i 2027/2028 (ogł. 02.04.2026). Kolejne lata: dopisać, gdy MEN je ogłosi. */
export const VOIVS = ['dolnośląskie', 'kujawsko-pomorskie', 'lubelskie', 'lubuskie', 'łódzkie', 'małopolskie', 'mazowieckie', 'opolskie',
  'podkarpackie', 'podlaskie', 'pomorskie', 'śląskie', 'świętokrzyskie', 'warmińsko-mazurskie', 'wielkopolskie', 'zachodniopomorskie'];
export const FERIE: [string, string, string[]][] = [
  ['2027-01-18', '2027-01-31', ['podkarpackie', 'podlaskie', 'dolnośląskie', 'łódzkie', 'śląskie', 'opolskie']],
  ['2027-02-01', '2027-02-14', ['mazowieckie', 'pomorskie', 'świętokrzyskie', 'lubelskie']],
  ['2027-02-15', '2027-02-28', ['lubuskie', 'kujawsko-pomorskie', 'warmińsko-mazurskie', 'wielkopolskie', 'zachodniopomorskie', 'małopolskie']],
  ['2028-01-17', '2028-01-30', ['podlaskie', 'kujawsko-pomorskie', 'świętokrzyskie', 'wielkopolskie', 'zachodniopomorskie', 'lubuskie', 'pomorskie']],
  ['2028-01-31', '2028-02-13', ['mazowieckie', 'warmińsko-mazurskie', 'łódzkie', 'podkarpackie']],
  ['2028-02-14', '2028-02-27', ['opolskie', 'lubelskie', 'małopolskie', 'śląskie', 'dolnośląskie']]];
/** ferie dla województwa: [od, do] */
export const ferieOf = (w: string) => FERIE.filter(f => f[2].includes(w)).map(f => [f[0], f[1]] as [string, string]);

/* ustawienia rodzica: województwo (ferie), kalendarz MEN (przerwy, wakacje) wł./wył., własne dni wolne i dni nauki mimo przerwy */
export const OFF_KEY = 'sprawdziany-daysoff';
export let OWN: Record<string, string> = {};
/** dni nauki mimo przerwy/ferii (szkoły prywatne, specjalne) */
export let SCHOOL: Record<string, 1> = {};
export const OFFCFG = { voiv: '', men: true };
const isYmd = (k: string) => /^\d{4}-\d{2}-\d{2}$/.test(k);
export function loadOwn(store = kv) {
  OWN = {}; SCHOOL = {}; OFFCFG.voiv = ''; OFFCFG.men = true;
  try { const d = JSON.parse(store.getItem(OFF_KEY) || 'null'); if (!d || d.v !== 1) return;
    if (d.d && typeof d.d === 'object') for (const [k, v] of Object.entries(d.d)) if (isYmd(k) && typeof v === 'string' && v.trim()) OWN[k] = v.slice(0, 40);
    if (d.on && typeof d.on === 'object') for (const k of Object.keys(d.on)) if (isYmd(k)) SCHOOL[k] = 1;
    if (typeof d.w === 'string' && VOIVS.includes(d.w)) OFFCFG.voiv = d.w; if (d.men === false) OFFCFG.men = false; } catch { /* */ }
}
const saveOwn = (store = kv) => { try { store.setItem(OFF_KEY, JSON.stringify({ v: 1, d: OWN, on: SCHOOL, w: OFFCFG.voiv, men: OFFCFG.men })); } catch { /* */ } };
export function setOffCfg(c: { voiv?: string; men?: boolean }, store = kv) {
  if (c.voiv != null) OFFCFG.voiv = VOIVS.includes(c.voiv) ? c.voiv : ''; if (c.men != null) OFFCFG.men = c.men; saveOwn(store);
}
const range = (from: string, to: string, f: (k: string) => void): number => {
  const a = new Date(from + 'T12:00'), b = new Date((to || from) + 'T12:00'); if (isNaN(+a) || isNaN(+b)) return 0;
  const [s, e] = a <= b ? [a, b] : [b, a]; let n = 0; for (let d = s; d <= e && n < 120; d = add(d, 1), n++) f(ymdOf(d)); return n;
};
/** własne dni wolne od–do (włącznie); pusty opis = usunięcie */
export function setOwnOff(from: string, to: string, name: string, store = kv): number {
  const n = range(from, to, k => { if (name.trim()) { OWN[k] = name.trim().slice(0, 40); delete SCHOOL[k]; } else delete OWN[k]; }); saveOwn(store); return n;
}
/** dni nauki od–do (mimo przerwy, ferii lub własnego wolnego); on=false – przywraca */
export function setSchoolDays(from: string, to: string, on: boolean, store = kv): number {
  const n = range(from, to, k => { if (on) { SCHOOL[k] = 1; delete OWN[k]; } else delete SCHOOL[k]; }); saveOwn(store); return n;
}
/** zwarte zakresy dni (do listy w Ustawieniach): [od, do, opis] */
export function ranges(days: Record<string, string | 1>): [string, string, string][] {
  const out: [string, string, string][] = [];
  for (const k of Object.keys(days).sort()) { const v = String(days[k]), last = out[out.length - 1];
    if (last && last[2] === v && ymdOf(add(new Date(last[1] + 'T12:00'), 1)) === k) last[1] = k; else out.push([k, k, v]); }
  return out;
}
/** wolne z kalendarza (bez własnych ustawień): święto, ferie województwa, przerwa MEN */
function base(ymd: string): DayOff | null {
  const o = officialDaysOff(+ymd.slice(0, 4)).get(ymd);
  if (o?.kind === 'holiday') return o;
  if (OFFCFG.voiv && FERIE.some(f => f[2].includes(OFFCFG.voiv) && ymd >= f[0] && ymd <= f[1])) return { name: 'Ferie zimowe', kind: 'break' };
  return OFFCFG.men && o ? o : null;
}
/** dzień wolny od szkoły: święto zawsze; sobota i niedziela – weekend; potem dzień nauki ustawiony przez rodzica, własny dzień wolny, ferie, przerwy MEN */
export function dayOff(ymd: string): DayOff | null {
  const b = base(ymd); if (b?.kind === 'holiday') return b;
  const wd = new Date(ymd + 'T12:00').getDay(); if (wd === 0 || wd === 6) return { name: 'Weekend', kind: 'weekend' };
  if (SCHOOL[ymd]) return null;
  if (OWN[ymd]) return { name: OWN[ymd], kind: 'own' };
  return b;
}
/** czy dzień byłby wolny bez wyjątku „dzień nauki” (do przycisku w kalendarzu) */
export const offWithoutSchool = (ymd: string) => { const wd = new Date(ymd + 'T12:00').getDay(); return wd !== 0 && wd !== 6 && !!(OWN[ymd] || base(ymd)); };
