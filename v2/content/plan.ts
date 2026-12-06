/* Plan lekcji – domyślny plan z karteczkami „poza szkołą”.
   `subj` = id przedmiotu z aplikacji (content/index.ts) → lekcja jest „aktywna” (ma ćwiczenia).
   Nauczyciele i sale zapisane tak jak na planie (ze skrótami). */
import { kv } from '../src/infra/storage';
import { isNewInstall } from '../src/infra/install';

/** ikony przedmiotów: ścieżki SVG 24×24 rysowane konturem */
export const ICONS: Record<string, string> = {
  math: 'M4 7h6M7 4v6M14 7h6M14 15h6M14 19h6M4 15l5 5M9 15l-5 5',
  hist: 'M3 21h18M3 9l9-5 9 5zM6 10v8M10 10v8M14 10v8M18 10v8',
  przyroda: 'M5 19c0-8 6-14 15-14 0 9-6 15-14 15M5 19l8-8',
  english: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5',
  pol: 'M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2v14',
  wf: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 8l4 3-1.5 4.5h-5L8 11z',
  muz: 'M9 18V5l10-2v13M9 18a3 3 0 1 1-6 0a3 3 0 1 1 6 0M19 16a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
  pla: 'M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8M8 11h.01M10 7h.01M15 7h.01',
  inf: 'M3 4h18v12H3zM8 20h8M12 16v4',
  rel: 'M12 3v18M7 8h10',
  zpt: 'M5 20l8-8M12 5l6 6-3 3-6-6z',
  zdr: 'M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11',
  wyc: 'M9 11a3 3 0 1 0 0-6a3 3 0 1 0 0 6M3 20c0-3 3-5 6-5s6 2 6 5M16 5a3 3 0 0 1 0 6M18 15c2 .5 3 2.5 3 5',
  jud: 'M4 10h16v4H4zM10 14l-2 6M14 14l2 6',
};

/** przedmioty z planu; `subj` – id przedmiotu w aplikacji (wtedy są ćwiczenia) */
export const PSUBJ: Record<string, { name: string; icon: string; subj?: string }> = {
  mat: { name: 'Matematyka', icon: ICONS.math, subj: 'math' },
  his: { name: 'Historia', icon: ICONS.hist, subj: 'hist' },
  prz: { name: 'Przyroda', icon: ICONS.przyroda, subj: 'przyroda' },
  ang: { name: 'Angielski', icon: ICONS.english, subj: 'english' },
  pol: { name: 'Język polski', icon: ICONS.pol },
  wf: { name: 'W-F', icon: ICONS.wf },
  muz: { name: 'Muzyka', icon: ICONS.muz },
  pla: { name: 'Plastyka', icon: ICONS.pla },
  inf: { name: 'Informatyka', icon: ICONS.inf },
  rel: { name: 'Religia', icon: ICONS.rel },
  zpt: { name: 'ZPT', icon: ICONS.zpt },
  zdr: { name: 'Edukacja zdrowotna', icon: ICONS.zdr },
  wyc: { name: 'Zajęcia z wychowawcą', icon: ICONS.wyc },
  jud: { name: 'Judo', icon: ICONS.jud },
};

/** godziny rozpoczęcia lekcji 0–9 */
const DEF_HOURS = ['7:10', '7:45', '8:40', '9:35', '10:30', '11:35', '12:40', '13:45', '14:35', '15:25'];
export const DAYS = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek'];
export const DAYS_SHORT = ['Pn', 'Wt', 'Śr', 'Czw', 'Pt'];

/** [nr lekcji, przedmiot, sala, nauczyciel] */
export type Lesson = [number, string, string, string];
const DEF_PLAN: Lesson[][] = [
  [[4, 'prz', 'sala 105', 'Kamińska'], [5, 'ang', 'sala 103', 'Markow.'], [6, 'mat', 'sala 103', 'Sagata'], [7, 'pol', 'sala 105', 'Salomon'], [8, 'jud', 's.judo', 'Tuszyń.']],
  [[1, 'zpt', 'sala 105', 'Gałec.'], [2, 'zpt', 'sala 105', 'Gałec.'], [3, 'pol', 'sala 105', 'Salomon'], [4, 'his', 'sala 111', 'Baczkowski'], [5, 'wf', 'Orlik 1', 'Fałtyn'], [6, 'ang', 'sala 103', 'Markow.']],
  [[1, 'wyc', '', 'Markow.'], [2, 'muz', 'sala 02', 'Biniek'], [3, 'wf', 's.lus.', 'Fałtyn'], [4, 'ang', 'sala 103', 'Markow.'], [5, 'pla', 'sala 217', 'Bek']],
  [[2, 'mat', 'sala 105', 'Sagata'], [3, 'zdr', 'sala 105', 'Lewandowska'], [4, 'wf', 'sił 2', 'Fałtyn'], [5, 'prz', 'sala 105', 'Kamińska'], [6, 'prz', 'sala 105', 'Kamińska'], [7, 'pol', 'sala 104', 'Salomon']],
  [[3, 'rel', 'sala 03', 'Kloch-Mizerska'], [4, 'inf', 'sala 208', 'Gałec.'], [5, 'pol', 'sala 104', 'Salomon'], [6, 'pol', 'sala 104', 'Salomon'], [7, 'mat', 'sala 105', 'Sagata'], [8, 'mat', 'sala 105', 'Sagata']],
];

/** zajęcia poza szkołą (karteczki na planie): [godzina, co] */
const DEF_EXTRAS: [string, string][][] = [
  [['8:20', 'Angielski – Branickiego']],
  [['14:15', 'Hiszpański'], ['15:20', 'Trening kompetencji motywacji'], ['17:10', 'Judo']],
  [['13:10', 'Angielski – Branickiego']],
  [['17:10', 'Judo']],
  [],
];

/* ---------- plan edytowany w Ustawieniach (localStorage, trafia do kopii zapasowej) ---------- */
const PLAN_KEY = 'sprawdziany-plan';
const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x));
/** aktualny plan: zapisany przez użytkownika albo domyślny */
/** nowe urządzenie zaczyna od pustego planu (uzupełnia go w Ustawieniach); dotychczasowe – od planu domyślnego */
const defPlan = (): Lesson[][] => isNewInstall() ? [[], [], [], [], []] : clone(DEF_PLAN);
const defExtras = (): [string, string][][] => isNewInstall() ? [[], [], [], [], []] : clone(DEF_EXTRAS);
export let HOURS: string[] = clone(DEF_HOURS);
/** koniec lekcji 0–9 ('' = początek + 45 min) */
export let ENDS: string[] = DEF_HOURS.map(() => '');
const tmin = (s: string) => { const m = /^(\d{1,2})[:.](\d{2})$/.exec((s || '').trim()); return m ? +m[1] * 60 + +m[2] : NaN; };
/** minuta końca lekcji nr n (z dzwonków; domyślnie 45 min) */
export const endMin = (n: number) => { const e = tmin(ENDS[n]), s = tmin(HOURS[n]); return e > s ? e : s + 45; };
/** nowe dzwonki (np. z planu odczytanego ze zrzutów) */
export function setBells(h: string[], e: string[]) { HOURS = DEF_HOURS.map((x, i) => h[i] ?? x); ENDS = DEF_HOURS.map((_, i) => e[i] ?? ''); }
export let PLAN: Lesson[][] = defPlan();
export let EXTRAS: [string, string][][] = defExtras();
/** przerwa obiadowa na dany dzień: [po lekcji nr, godzina] albo null */
export type Lunch = [number, string] | null;
export let LUNCH: Lunch[] = [null, null, null, null, null];
export function loadPlan() {
  try {
    const d = JSON.parse(kv.getItem(PLAN_KEY) || 'null');
    if (d && d.v === 1 && Array.isArray(d.plan) && d.plan.length === 5 && Array.isArray(d.extras) && Array.isArray(d.hours)) {
      HOURS = DEF_HOURS.map((h, i) => typeof d.hours[i] === 'string' ? d.hours[i] : h);
      ENDS = DEF_HOURS.map((_, i) => Array.isArray(d.ends) && typeof d.ends[i] === 'string' ? d.ends[i] : '');
      PLAN = d.plan.map((day: any[]) => day.filter(l => Array.isArray(l) && PSUBJ[l[1]]).map(l => [Math.max(0, Math.min(9, +l[0] || 0)), l[1], String(l[2] ?? ''), String(l[3] ?? '')] as Lesson));
      EXTRAS = d.extras.slice(0, 5).map((day: any[]) => (day || []).map(x => [String(x[0] ?? ''), String(x[1] ?? '')] as [string, string]));
      while (EXTRAS.length < 5) EXTRAS.push([]);
      LUNCH = [0, 1, 2, 3, 4].map(i => { const x = Array.isArray(d.lunch) ? d.lunch[i] : null; return Array.isArray(x) ? [Math.max(0, Math.min(9, +x[0] || 0)), String(x[1] ?? '')] as Lunch : null; });
    }
  } catch { /* zostaje plan domyślny */ }
  // Krok 1 prywatności: utrwal plan w telefonie, zanim domyślny plan zniknie z publicznego kodu.
  // Nowe urządzenie nie zapisuje pustego planu: przy połączeniu z rodziną pobierze plan z chmury, zamiast go nadpisać.
  try { if (kv.getItem(PLAN_KEY) == null && !isNewInstall()) savePlan(); } catch { /* */ }
}
export function savePlan() {
  PLAN.forEach(day => day.sort((a, b) => a[0] - b[0]));
  try { kv.setItem(PLAN_KEY, JSON.stringify({ v: 1, hours: HOURS, ends: ENDS, plan: PLAN, extras: EXTRAS, lunch: LUNCH })); } catch { /* */ }
}
export function resetPlan() {
  HOURS = clone(DEF_HOURS); ENDS = DEF_HOURS.map(() => ''); PLAN = defPlan(); EXTRAS = defExtras(); LUNCH = [null, null, null, null, null];
  try { kv.removeItem(PLAN_KEY); } catch { /* */ }
}
export const planEdited = () => { try { return kv.getItem(PLAN_KEY) != null; } catch { return false; } };

/** dzień do pokazania na starcie: dziś (pn–pt), w weekend poniedziałek */
export const todayIdx = (d = new Date()) => { const w = d.getDay(); return w >= 1 && w <= 5 ? w - 1 : 0; };
export const isWeekend = (d = new Date()) => d.getDay() === 0 || d.getDay() === 6;

/** najbliższy dzień (od jutra; w weekend od poniedziałku), w którym jest lekcja przedmiotu aplikacji */
export function nextLessonDay(subj: string, d = new Date()): number | null {
  const start = isWeekend(d) ? 0 : d.getDay();
  for (let i = 0; i < 5; i++) { const di = (start + i) % 5; if (PLAN[di].some(l => PSUBJ[l[1]].subj === subj)) return di; }
  return null;
}

/* ---------- karteczki ucznia przy lekcjach („nie zapomnij…”) ---------- */
const NOTES_KEY = 'sprawdziany-lnotes';
/** klucz lekcji: dzień-numer-przedmiot (gdy w planie zmieni się przedmiot, karteczka nie przechodzi na inny) */
export const lessonKey = (day: number, l: Lesson) => `${day}-${l[0]}-${l[1]}`;
export let LNOTES: Record<string, string> = {};
export interface NoteMeta { s?: string; c?: string }
/** dodatki karteczek dnia: przedmiot i kolor (klucz jak w LNOTES) */
export let NMETA: Record<string, NoteMeta> = {};
/** kolory karteczek: [kod, nazwa] – pierwszy to domyślny żółty */
export const NOTE_COLORS: [string, string][] = [['y', 'żółta'], ['r', 'różowa'], ['b', 'niebieska'], ['g', 'zielona'], ['o', 'pomarańczowa'], ['v', 'fioletowa']];
const NC = new Set(NOTE_COLORS.map(c => c[0]));
const cleanMeta = (m: any): NoteMeta | null => { if (!m || typeof m !== 'object') return null; const o: NoteMeta = {};
  if (typeof m.s === 'string' && /^[\w-]{1,24}$/.test(m.s)) o.s = m.s; if (typeof m.c === 'string' && NC.has(m.c) && m.c !== 'y') o.c = m.c; return o.s || o.c ? o : null; };
export function loadNotes() {
  try { const d = JSON.parse(kv.getItem(NOTES_KEY) || 'null'); if (d && d.v === 1 && d.notes && typeof d.notes === 'object') {
    LNOTES = Object.fromEntries(Object.entries(d.notes).filter(([, t]) => typeof t === 'string' && (t as string).trim()) as [string, string][]);
    NMETA = {}; for (const [k, m] of Object.entries(d.meta && typeof d.meta === 'object' ? d.meta : {})) { const c = cleanMeta(m); if (c && LNOTES[k]) NMETA[k] = c; } } } catch { /* */ }
}
const saveNotes = () => { try { kv.setItem(NOTES_KEY, JSON.stringify(Object.keys(NMETA).length ? { v: 1, notes: LNOTES, meta: NMETA } : { v: 1, notes: LNOTES })); } catch { /* */ } };
export function setNote(key: string, text: string, meta?: NoteMeta) {
  const t = text.trim().slice(0, 300);
  if (t) LNOTES[key] = t; else delete LNOTES[key];
  if (!t) delete NMETA[key]; else if (meta) { const c = cleanMeta(meta); if (c) NMETA[key] = c; else delete NMETA[key]; }
  saveNotes();
}
/** karteczki dnia (`info-RRRR-MM-DD` i dodatkowe `info-RRRR-MM-DD~id`), w kolejności dodania */
export function dayNoteKeys(ymd: string): string[] {
  const k0 = 'info-' + ymd;
  return Object.keys(LNOTES).filter(k => k === k0 || k.startsWith(k0 + '~')).sort((a, b) => a === k0 ? -1 : b === k0 ? 1 : a.length - b.length || (a < b ? -1 : 1));
}
/** klucz nowej karteczki na dzień: pierwsza ma klucz dnia (zgodność ze starszymi wersjami), kolejne – z dopiskiem */
export function newDayNoteKey(ymd: string, now = Date.now()): string {
  const k0 = 'info-' + ymd; if (!LNOTES[k0]) return k0;
  let n = now; while (LNOTES[k0 + '~' + n.toString(36)]) n++; return k0 + '~' + n.toString(36);
}
export const isDayNote = (k: string) => /^info-\d{4}-\d{2}-\d{2}(~[a-z0-9]+)?$/.test(k);
export const noteColor = (k: string) => NMETA[k]?.c || 'y';
/** karteczki, które pasują do obecnego planu: [dzień, lekcja, tekst] */
export const notesInPlan = (): [number, Lesson, string][] => PLAN.flatMap((day, di) => day.filter(l => LNOTES[lessonKey(di, l)]).map(l => [di, l, LNOTES[lessonKey(di, l)]] as [number, Lesson, string]));
