/* GRAMMA – silnik: walidacja zadań, sprawdzanie odpowiedzi, zapis postępów (cykle nauki), dobór zadań, XP i odznaki.
   Zapis: klucz 'sprawdziany-gramma' (prefiks „sprawdziany-” → trafia do kopii zapasowej i synchronizacji rodziny). */
import { kv, type KV } from '../infra/storage';
import type { DzId, GTask, Lvl, TType, VStatus } from '../../content/gramma/types';
import { DZIALY } from '../../content/gramma/dzialy';
import { LESSON } from '../../content/gramma/lessons';

export const G_KEY = 'sprawdziany-gramma';
/** do gry dopuszczamy tylko te statusy weryfikacji (pending / auto / rejected – nie) */
export const PLAYABLE: VStatus[] = ['ai', 'human'];

/* ---------------------------------------------------------- walidacja struktury (100% banku w testach) */
export function validateTask(t: GTask): string[] {
  const e: string[] = []; const need = (c: unknown, m: string) => { if (!c) e.push(m); };
  need(t.id && /^[a-z]+-[a-z]+-[0-9a-z]+$/.test(t.id), 'id'); need(t.v >= 1, 'wersja');
  need(DZIALY.some(d => d.id === t.d), 'dział'); need(DZIALY.find(d => d.id === t.d)?.sds.some(s => s[0] === t.sd), `poddział ${t.d}/${t.sd}`);
  need(t.lvl >= 1 && t.lvl <= 5, 'poziom'); need(t.kl[0] >= 4 && t.kl[1] <= 8 && t.kl[0] <= t.kl[1], 'klasy');
  need(t.cmd?.length > 5, 'polecenie'); need(t.ex?.length > 5, 'wyjaśnienie'); need(t.err?.length > 5, 'typowy błąd');
  need(LESSON[t.lesson], `lekcja ${t.lesson}`); need(t.src?.length > 5, 'źródło'); need(['pending', 'auto', 'ai', 'human', 'rejected'].includes(t.st), 'status');
  const uniq = (a: string[]) => new Set(a.map(x => x.toLowerCase())).size === a.length;
  switch (t.t) {
    case 'pick': need(t.words.length >= 2 && t.ok.length >= 1 && t.ok.every(i => i >= 0 && i < t.words.length), 'pick: indeksy');
      if (t.codes) need(t.codes.length === t.words.length && t.codes.every((c, i) => c || /^[.,!?]$/.test(t.words[i])), 'pick: każdy wyraz ma kod'); break;
    case 'sort': need(t.items.length >= 4 && t.items.length === t.ok.length && t.ok.every(c => c >= 0 && c < t.cats.length) && uniq(t.items), 'sort');
      need(t.cats.every((_, c) => t.ok.includes(c)), 'sort: pusta kategoria'); break;
    case 'choice': need(t.opts.length >= 2 && new Set(t.opts).size === t.opts.length && t.ok.length === 1 && t.ok.every(i => i >= 0 && i < t.opts.length), 'choice'); break;
    case 'build': need(t.parts.length >= 2 && t.wrong.length >= 1 && uniq([...t.parts, ...t.wrong]), 'build');
      need(!t.first || t.parts.includes(t.first), 'build: first'); break;
    case 'fix': need(t.bad >= 0 && t.bad < t.words.length && uniq(t.opts) && t.ok.length >= 1, 'fix');
      need(!t.ok.some(i => norm(t.opts[i]) === norm(t.words[t.bad])), 'fix: poprawka = błąd'); break;
    case 'map': need(t.units.every(u => u.trim()) && t.units.length === t.labels.length && t.labels.every(l => l >= -1 && l < t.cats.length) && t.labels.some(l => l === 1), 'map: brak orzeczenia'); break;
    case 'pairs': need(t.pairs.length >= 3 && uniq(t.pairs.map(p => p[0])) && uniq(t.pairs.map(p => p[1])), 'pairs'); break;
    case 'gap': need(t.text.includes('___') && t.ok.length >= 1, 'gap'); break;
  }
  return e;
}

/* ---------------------------------------------------------- sprawdzanie odpowiedzi */
export const norm = (s: string) => s.normalize('NFC').toLowerCase().replace(/[„”"'.!?,;:]/g, '').replace(/\s+/g, ' ').trim();
export type Answer = { pick?: number[]; sort?: number[]; choice?: number; build?: string[]; fix?: { word: number; opt: number }; map?: number[]; pairs?: number[]; gap?: string };
export function check(t: GTask, a: Answer): boolean {
  switch (t.t) {
    case 'pick': { const s = new Set(a.pick || []); return s.size === t.ok.length && t.ok.every(i => s.has(i)); }
    case 'sort': return !!a.sort && a.sort.length === t.ok.length && t.ok.every((c, i) => a.sort![i] === c);
    case 'choice': return a.choice != null && t.ok.includes(a.choice);
    case 'build': { const b = a.build || []; if (b.length !== t.parts.length) return false;
      if (t.first && norm(b[0]) !== norm(t.first)) return false;
      const want = t.parts.map(norm).sort().join('|'); return b.map(norm).sort().join('|') === want; }
    case 'fix': return !!a.fix && a.fix.word === t.bad && t.ok.includes(a.fix.opt);
    case 'map': return !!a.map && t.labels.every((l, i) => l < 0 || a.map![i] === l);
    case 'pairs': return !!a.pairs && t.pairs.every((_, i) => a.pairs![i] === i);
    case 'gap': return a.gap != null && t.ok.some(o => norm(o) === norm(a.gap!));
  }
}
/** zdanie z cząstek konstruktora: pierwsza wielką literą + znak końcowy */
export const buildSentence = (parts: string[], end: string) => { const s = parts.join(' '); return s ? s.charAt(0).toUpperCase() + s.slice(1) + end : ''; };

/* ---------------------------------------------------------- mechaniki (A–J) */
export type Mech = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J';
export const MECHS: { id: Mech; name: string; desc: string; types?: TType[] }[] = [
  { id: 'A', name: 'Rozkoduj zdanie', desc: 'Dotknij wskazanych wyrazów w zdaniu.', types: ['pick'] },
  { id: 'B', name: 'Sortowanie wyrazów', desc: 'Przypisz wyrazy do grup – dotykiem.', types: ['sort'] },
  { id: 'C', name: 'Wybór odpowiedzi i przypadki', desc: 'Przypadki w kontekście i poprawne formy.' },
  { id: 'D', name: 'Konstruktor zdań', desc: 'Wybierz poprawne cząstki i ułóż zdanie.', types: ['build'] },
  { id: 'E', name: 'Detektyw gramatyczny', desc: 'Znajdź błąd i popraw go.', types: ['fix'] },
  { id: 'F', name: 'Pojedynek', desc: 'Seria o rosnącej trudności, opcjonalny czasomierz.' },
  { id: 'G', name: 'Mapa zdania', desc: 'Nazwij części zdania.', types: ['map'] },
  { id: 'H', name: 'Dopasuj pary', desc: 'Łącz pojęcia, pytania i przykłady.', types: ['pairs'] },
  { id: 'I', name: 'Uzupełnij lukę', desc: 'Wpisz poprawną formę samodzielnie.', types: ['gap'] },
  { id: 'J', name: 'Mistrz gramatyki', desc: 'Wielopoziomowe wyzwanie ze wszystkich typów.' },
];
export const isCaseLab = (t: GTask) => t.d === 'prz' && (t.t === 'choice' || t.t === 'gap');
export function mechOf(t: GTask, mode: Mode): Mech {
  if (mode === 'duel') return 'F'; if (mode === 'master') return 'J';
  if (isCaseLab(t)) return 'C';
  return (MECHS.find(m => m.types?.includes(t.t))?.id || 'C') as Mech;
}

/* ---------------------------------------------------------- zapis */
export interface TStat { n: number; ok: number; first: 0 | 1; box: number; due: number; last: number; xp: number; d: DzId; lvl: Lvl; t: TType; streak: number }
export interface GSession { at: number; d: DzId | 'mix'; lvl: Lvl; mode: Mode; n: number; ok: number; sec: number; xp: number; mech?: Mech }
export interface Bonus { k: string; xp: number; d?: DzId }
export interface Archive { at: number; kind: 'cycle' | 'dzial' | 'level' | 'mech'; key: string; cycle: number; label: string; solved: number; acc: number; xp: number; sec: number; data?: Record<string, TStat> }
export interface GSave {
  v: 1; cycle: number; cycleStart: number;
  tasks: Record<string, TStat>; bonus: Bonus[]; wrong: string[]; conf: Record<string, number>;
  mech: Partial<Record<Mech, { n: number; ok: number; sec: number }>>;
  sessions: GSession[]; days: string[]; badges: Record<string, number>;
  last?: { d: DzId; lesson?: string; at: number }; saved: string[]; reports: { id: string; v: number; at: number; note: string }[];
  daily?: { day: string; ids: string[]; done: boolean }; timer: boolean; recent: string[];
  history: Archive[]; ops: Record<string, number>;
}
export const blank = (now = Date.now()): GSave => ({ v: 1, cycle: 1, cycleStart: now, tasks: {}, bonus: [], wrong: [], conf: {}, mech: {}, sessions: [], days: [], badges: {}, saved: [], reports: [], timer: false, recent: [], history: [], ops: {} });
export function gLoad(store: KV = kv): GSave {
  try { const d = JSON.parse(store.getItem(G_KEY) || 'null'); if (d && d.v === 1 && d.tasks) return { ...blank(d.cycleStart), ...d }; } catch { /* uszkodzony zapis – nie nadpisujemy do pierwszej zmiany */ }
  return blank();
}
export function gStore(s: GSave, store: KV = kv) { try { store.setItem(G_KEY, JSON.stringify(s)); } catch { /* tryb prywatny / brak miejsca */ } }
export const ymd = (t: number) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

/* ---------------------------------------------------------- powtórki rozłożone w czasie (pudełka Leitnera) */
const DAY = 86_400_000;
export const BOX_DAYS = [0, 1, 3, 7, 14, 30];
export const taskXp = (lvl: Lvl, firstTry: boolean) => firstTry ? 10 + (lvl - 1) * 3 : 3;

/** zapisuje odpowiedź; zwraca zdobyte XP. Zadanie rozwiązane drugi raz tego samego dnia nie podnosi pudełka (powtórka musi być rozłożona w czasie). */
export function answer(s: GSave, t: GTask, ok: boolean, mode: Mode, sec: number, picked?: string, now = Date.now()): number {
  const p = s.tasks[t.id]; const first = !p;
  const st: TStat = p ? { ...p } : { n: 0, ok: 0, first: ok ? 1 : 0, box: 0, due: now, last: 0, xp: 0, d: t.d, lvl: t.lvl, t: t.t, streak: 0 };
  const sameDay = p && ymd(p.last) === ymd(now);
  st.n++; let gained = 0;
  if (ok) {
    st.ok++; st.streak++;
    if (!sameDay || first) st.box = Math.min(5, st.box + 1);
    st.due = now + BOX_DAYS[st.box] * DAY;
    // XP tylko za pierwsze poprawne rozwiązanie w cyklu i za powtórkę w terminie (nie za klikanie w kółko)
    if (first) gained = taskXp(t.lvl, true); else if (!sameDay && p!.due <= now) gained = taskXp(t.lvl, false);
    if (st.box >= 2) s.wrong = s.wrong.filter(x => x !== t.id);
  } else {
    st.streak = 0; st.box = 0; st.due = now;
    if (!s.wrong.includes(t.id)) s.wrong = [t.id, ...s.wrong].slice(0, 200);
    // pomyłki między odpowiedziami (np. biernik ↔ dopełniacz): liczymy obie strony, żeby dobierać zadania pokazujące różnicę
    if (picked && t.t === 'choice') for (const k of [picked, ...t.ok.map(i => t.opts[i])]) s.conf[`${t.d}:${k}`] = (s.conf[`${t.d}:${k}`] || 0) + 1;
  }
  st.last = now; st.xp += gained; s.tasks[t.id] = st;
  const m = mechOf(t, mode); const ms = s.mech[m] || { n: 0, ok: 0, sec: 0 }; s.mech[m] = { n: ms.n + 1, ok: ms.ok + (ok ? 1 : 0), sec: ms.sec + Math.min(120, sec) };
  const day = ymd(now); if (!s.days.includes(day)) s.days = [...s.days, day].slice(-400);
  return gained;
}
export const xpTotal = (s: GSave) => Object.values(s.tasks).reduce((a, x) => a + x.xp, 0) + s.bonus.reduce((a, b) => a + b.xp, 0);
/** bonus z kluczem (nagroda raz na klucz w cyklu – nie nalicza się podwójnie) */
export function addBonus(s: GSave, k: string, xp: number, d?: DzId): number { if (s.bonus.some(b => b.k === k)) return 0; s.bonus.push({ k, xp, ...(d ? { d } : {}) }); return xp; }
export const levelOf = (xp: number) => { let lv = 1, need = 100, rest = xp; while (rest >= need) { rest -= need; lv++; need = Math.round(need * 1.25); } return { lv, rest, need }; };

/* ---------------------------------------------------------- opanowanie (nie tylko XP) */
export interface Mastery { pct: number; seen: number; total: number; acc1: number; mem: number; due: number }
/** opanowanie = pokrycie × (½ pamięć z powtórek + ½ poprawność pierwszej odpowiedzi); pokrycie liczone do 30 zadań */
export function mastery(s: GSave, pool: GTask[], now = Date.now()): Mastery {
  const st = pool.map(t => s.tasks[t.id]).filter(Boolean) as TStat[];
  if (!st.length) return { pct: 0, seen: 0, total: pool.length, acc1: 0, mem: 0, due: 0 };
  const acc1 = st.filter(x => x.first).length / st.length, mem = st.reduce((a, x) => a + x.box, 0) / st.length / 5;
  const days = new Set(st.map(x => ymd(x.last))).size; const spread = Math.min(1, days / 3);
  const cov = Math.min(1, st.length / Math.min(pool.length, 30));
  return { pct: Math.round(100 * cov * (0.45 * mem + 0.4 * acc1 + 0.15 * spread)), seen: st.length, total: pool.length, acc1, mem, due: st.filter(x => x.due <= now && x.box > 0).length };
}
/** sugerowany poziom: na podstawie ostatnich odpowiedzi na każdym poziomie */
export function suggestLevel(s: GSave): Lvl {
  let best: Lvl = 1;
  for (let l = 1 as Lvl; l <= 5; l = (l + 1) as Lvl) {
    const st = Object.values(s.tasks).filter(x => x.lvl === l).sort((a, b) => b.last - a.last).slice(0, 15);
    if (st.length >= 6 && st.filter(x => x.streak > 0).length / st.length >= 0.75) best = Math.min(5, l + 1) as Lvl; else if (st.length) { best = Math.max(best, l) as Lvl; break; } else break;
  }
  return best;
}

/* ---------------------------------------------------------- dobór zadań */
export type Mode = 'train' | 'review' | 'wrong' | 'daily' | 'duel' | 'master' | 'exam';
export interface Pick { lvl: Lvl; d: DzId | 'mix'; sd?: string; mech?: Mech; n: number; mode: Mode }
export const playable = (bank: GTask[], s?: GSave) => { const rep = new Set((s?.reports || []).map(r => r.id)); return bank.filter(t => PLAYABLE.includes(t.st) && !rep.has(t.id) && validateTask(t).length === 0); };
const rnd = (seed: number) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
/** wybór ważony bez powtórzeń: zaległe powtórki i bank błędów > nowe > już opanowane; zadania z ostatnich sesji pomijane;
    gdy uczeń myli przypadki (np. biernik z dopełniaczem), dokładamy zadania z tymi przypadkami; mechaniki przemieszane */
export function pickTasks(bank: GTask[], s: GSave, o: Pick, now = Date.now(), seed = now): GTask[] {
  const R = rnd(seed); let pool = playable(bank, s);
  if (o.d !== 'mix') pool = pool.filter(t => t.d === o.d); if (o.sd) pool = pool.filter(t => t.sd === o.sd);
  if (o.mech && o.mech !== 'F' && o.mech !== 'J') pool = pool.filter(t => mechOf(t, 'train') === o.mech);
  if (o.mode === 'wrong') pool = pool.filter(t => s.wrong.includes(t.id));
  if (o.mode === 'review') pool = pool.filter(t => { const x = s.tasks[t.id]; return x && x.due <= now; });
  const lvOk = (t: GTask) => o.mode === 'duel' || o.mode === 'master' ? Math.abs(t.lvl - o.lvl) <= 2 : o.mode === 'wrong' || o.mode === 'review' ? true : t.lvl === o.lvl || t.lvl === o.lvl - 1;
  let cand = pool.filter(lvOk);
  if (cand.length < o.n) cand = pool; // mało zadań na tym poziomie – bierzemy sąsiednie, żeby sesja się nie urwała
  const recent = new Set(s.recent); const fresh = cand.filter(t => !recent.has(t.id)); if (fresh.length >= Math.min(o.n, cand.length)) cand = fresh;
  const confused = new Set(Object.entries(s.conf).filter(([, v]) => v >= 2).map(([k]) => k.split(':')[1]));
  const w = (t: GTask) => {
    const x = s.tasks[t.id]; let v = !x ? 3 : x.due <= now ? 4 + Math.min(3, (now - x.due) / DAY) : 0.6;
    if (s.wrong.includes(t.id)) v += 3; if (t.lvl === o.lvl) v *= 1.6;
    if (t.t === 'choice' && confused.size && t.ok.some(i => confused.has(t.opts[i]))) v += 2.5;
    return v;
  };
  const out: GTask[] = []; const typeCount: Record<string, number> = {};
  while (out.length < o.n && cand.length) {
    const ws = cand.map(t => w(t) * ((typeCount[t.t] || 0) >= Math.ceil(o.n * 0.5) ? 0.15 : 1));
    let r = R() * ws.reduce((a, b) => a + b, 0), i = 0; while (i < ws.length - 1 && (r -= ws[i]) > 0) i++;
    const t = cand[i]; out.push(t); typeCount[t.t] = (typeCount[t.t] || 0) + 1; cand = cand.filter((_, j) => j !== i);
  }
  if (o.mode === 'duel' || o.mode === 'master') out.sort((a, b) => a.lvl - b.lvl);
  return out;
}
/** codzienne wyzwanie: 5 zadań wylosowanych stałym ziarnem dnia */
export function daily(bank: GTask[], s: GSave, now = Date.now()) {
  const day = ymd(now); if (s.daily?.day === day && (s.daily.done || s.daily.ids.every(id => bank.some(t => t.id === id)))) return s.daily;
  const seed = +day.replace(/-/g, ''); const ids = pickTasks(bank, { ...s, recent: [] }, { lvl: suggestLevel(s), d: 'mix', n: 5, mode: 'daily' }, now, seed).map(t => t.id);
  s.daily = { day, ids, done: false }; return s.daily;
}
export function endSession(s: GSave, x: GSession, ids: string[]): number {
  s.sessions = [x, ...s.sessions].slice(0, 120); s.recent = [...ids, ...s.recent].slice(0, 40);
  let xp = 0; if (x.n >= 5) xp += addBonus(s, `sesja:${x.at}`, 15, x.d === 'mix' ? undefined : x.d);
  if (x.mode === 'daily' && s.daily && !s.daily.done) { s.daily.done = true; xp += addBonus(s, `dzien:${s.daily.day}`, 50); }
  return xp;
}

/* ---------------------------------------------------------- odznaki (liczone ze stanu, więc reset ich nie dubluje) */
export interface Badge { id: string; name: string; desc: string; ok: (s: GSave, bank: GTask[]) => boolean }
const solvedIn = (s: GSave, d: DzId) => Object.values(s.tasks).filter(x => x.d === d && x.ok > 0).length;
const bestStreakDays = (days: string[]) => { let best = 0, cur = 0, prev = ''; for (const d of [...days].sort()) { const p = new Date(d); p.setDate(p.getDate() - 1); cur = prev && ymd(+p) === prev ? cur + 1 : 1; best = Math.max(best, cur); prev = d; } return best; };
export const streakNow = (s: GSave, now = Date.now()) => { const set = new Set(s.days); const d = new Date(now); if (!set.has(ymd(+d))) d.setDate(d.getDate() - 1); let n = 0; while (set.has(ymd(+d))) { n++; d.setDate(d.getDate() - 1); } return n; };
export const BADGES: Badge[] = [
  { id: 'start', name: 'Pierwszy krok', desc: 'Rozwiąż pierwsze zadanie.', ok: s => Object.keys(s.tasks).length > 0 },
  { id: 'cm', name: 'Znawca części mowy', desc: '20 zadań z części mowy rozwiązanych poprawnie.', ok: s => solvedIn(s, 'cm') >= 20 },
  { id: 'prz', name: 'Mistrz przypadków', desc: '30 zadań z przypadków rozwiązanych poprawnie.', ok: s => solvedIn(s, 'prz') >= 30 },
  { id: 'cs', name: 'Architekt zdań', desc: '15 zadań z części zdania rozwiązanych poprawnie.', ok: s => solvedIn(s, 'cs') >= 15 },
  { id: 'det', name: 'Detektyw', desc: '10 błędów znalezionych i poprawionych.', ok: s => Object.values(s.tasks).filter(x => x.t === 'fix' && x.ok > 0).length >= 10 },
  { id: 'days3', name: 'Trzy dni z rzędu', desc: 'Ćwicz 3 dni pod rząd.', ok: s => bestStreakDays(s.days) >= 3 },
  { id: 'days7', name: 'Tydzień nauki', desc: 'Ćwicz 7 dni pod rząd.', ok: s => bestStreakDays(s.days) >= 7 },
  { id: 'rev', name: 'Powracający', desc: '10 powtórek w terminie zakończonych sukcesem.', ok: s => Object.values(s.tasks).filter(x => x.box >= 3).length >= 10 },
  { id: 'all', name: 'Odkrywca', desc: 'Zadania z 10 różnych działów.', ok: s => new Set(Object.values(s.tasks).map(x => x.d)).size >= 10 },
  { id: 'l5', name: 'Mistrz gramatyki', desc: '10 zadań z poziomu 5 rozwiązanych za pierwszym razem.', ok: s => Object.values(s.tasks).filter(x => x.lvl === 5 && x.first).length >= 10 },
];
/** odznaki zdobyte teraz (z datą pierwszego zdobycia w tym cyklu) */
export function refreshBadges(s: GSave, bank: GTask[], now = Date.now()): string[] {
  const neu: string[] = []; for (const b of BADGES) if (b.ok(s, bank) && !s.badges[b.id]) { s.badges[b.id] = now; neu.push(b.id); } return neu;
}

/* ---------------------------------------------------------- reset logiczny (rodzic) */
const sumOf = (st: TStat[]) => ({ solved: st.filter(x => x.ok > 0).length, acc: st.length ? Math.round(100 * st.reduce((a, x) => a + x.ok, 0) / Math.max(1, st.reduce((a, x) => a + x.n, 0))) : 0, xp: st.reduce((a, x) => a + x.xp, 0) });
export type ResetScope = { kind: 'cycle' } | { kind: 'dzial'; d: DzId } | { kind: 'level'; lvl: Lvl } | { kind: 'mech'; m: Mech };
/** opis tego, czego dotyczy reset – pokazywany rodzicowi PRZED wykonaniem */
export function resetPreview(s: GSave, sc: ResetScope, bank: GTask[]) {
  const byId = new Map(bank.map(t => [t.id, t]));
  const hit = (id: string, x: TStat) => sc.kind === 'cycle' || (sc.kind === 'dzial' && x.d === sc.d) || (sc.kind === 'level' && x.lvl === sc.lvl) || (sc.kind === 'mech' && (() => { const t = byId.get(id); return !!t && mechOf(t, 'train') === sc.m; })());
  const ids = Object.entries(s.tasks).filter(([id, x]) => hit(id, x)).map(([id]) => id);
  const bonusXp = sc.kind === 'cycle' ? s.bonus.reduce((a, b) => a + b.xp, 0) : sc.kind === 'dzial' ? s.bonus.filter(b => b.d === sc.d).reduce((a, b) => a + b.xp, 0) : 0;
  const st = ids.map(id => s.tasks[id]); const sm = sumOf(st);
  return { ids, tasks: ids.length, solved: sm.solved, xp: sm.xp + bonusXp, wrong: s.wrong.filter(id => ids.includes(id)).length, sessions: sc.kind === 'cycle' ? s.sessions.length : 0, mechStats: sc.kind === 'cycle' || sc.kind === 'mech' };
}
/** reset bez kasowania historii: usuwane dane trafiają do archiwum (history); idempotentny po opId (podwójne stuknięcie nic nie psuje) */
export function doReset(s: GSave, sc: ResetScope, bank: GTask[], label: string, opId: string, now = Date.now()): boolean {
  if (s.ops[opId]) return false;
  const pv = resetPreview(s, sc, bank); const data: Record<string, TStat> = {}; for (const id of pv.ids) data[id] = s.tasks[id];
  const st = Object.values(data); const sm = sumOf(st); const sec = sc.kind === 'cycle' ? s.sessions.reduce((a, x) => a + x.sec, 0) : 0;
  const key = sc.kind === 'cycle' ? `cykl ${s.cycle}` : sc.kind === 'dzial' ? sc.d : sc.kind === 'level' ? `poziom ${sc.lvl}` : `mechanika ${sc.m}`;
  s.history = [{ at: now, kind: sc.kind, key, cycle: s.cycle, label, solved: sm.solved, acc: sm.acc, xp: pv.xp, sec, data }, ...s.history].slice(0, 30);
  for (const id of pv.ids) delete s.tasks[id];
  s.wrong = s.wrong.filter(id => !pv.ids.includes(id)); s.recent = s.recent.filter(id => !pv.ids.includes(id));
  if (sc.kind === 'cycle') { const keep = { saved: s.saved, reports: s.reports, timer: s.timer, history: s.history, ops: s.ops, last: s.last }; Object.assign(s, blank(now), keep, { cycle: s.cycle + 1, cycleStart: now }); }
  if (sc.kind === 'dzial') s.bonus = s.bonus.filter(b => b.d !== sc.d);
  if (sc.kind === 'mech') delete s.mech[sc.m];
  // odznaki przeliczane od nowa ze stanu – po resecie nie da się zdobyć tej samej nagrody dwa razy w jednym cyklu „na zapas”
  for (const b of BADGES) if (s.badges[b.id] && !b.ok(s, bank)) delete s.badges[b.id];
  s.ops = { ...Object.fromEntries(Object.entries(s.ops).filter(([, t]) => now - t < 7 * DAY)), [opId]: now };
  return true;
}
export const timeTotal = (s: GSave) => s.sessions.reduce((a, x) => a + x.sec, 0);
