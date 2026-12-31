/* Flagami: klucze zapisu i łączenie danych z dwóch urządzeń.
   Reguły gry są w tools/flagami/src/engine.js. Tu tylko postęp (wersja 3) i wspólna tabela wyników.
   Kolejność argumentów wpływa jedynie na kolejność albumu i na imiona graczy (pierwszeństwo ma a = lokalne). */
export const FLAGAMI_KEY = 'sprawdziany-flagami';
export const FLAGAMI_DRAFT = 'sprawdziany-flagami-draft';
export const FLAGAMI_SCORES = 'sprawdziany-flagami-wyniki';
/** ustawienia rodzica: siła Aero, tempo, czas na odpowiedź (1–5); wygrywa nowsza zmiana */
export const FLAGAMI_CONFIG = 'sprawdziany-flagami-rodzic';
export interface FlagamiConfig { v: 1; ai: number; pace: number; time: number; t: number }
export const FLAGAMI_DEFAULT: FlagamiConfig = { v: 1, ai: 2, pace: 2, time: 3, t: 0 };
export const mergeConfig = (a: any, b: any): any => (b?.t || 0) > (a?.t || 0) ? b : a;
/** nowy początek: znacznik resetu nie pozwala starym wynikom wrócić z drugiego urządzenia */
export const freshFlagami = (old: any, at: number) => ({ version: 3, unlocked: 1, runs: {}, best: {}, passes: {}, album: [], stats: {}, review: {}, names: old?.names || ['', ''], reset: at });
export const freshBook = (at: number) => ({ v: 1, list: [], del: [], reset: at });
const LIMIT = 500;

type Dict<T> = Record<string, T>;
export interface FlagamiReview { b: number; due: number; t: number }
export interface FlagamiProgress { version: number; unlocked: number; runs: Dict<number>; best: Dict<number>; album: string[]; stats: Dict<number[]>; review: Dict<FlagamiReview>; names: string[] }
export interface FlagamiPlayer { name: string; pts: number; pairs: number; quiz: number }
export interface FlagamiScore { id: string; at: number; n: number; mode: 'cpu' | 'human'; p: FlagamiPlayer[] }
export interface FlagamiBook { v: number; list: FlagamiScore[]; del: string[] }

const isObj = (x: unknown): x is Dict<any> => x !== null && typeof x === 'object' && !Array.isArray(x);
const arr = (x: unknown): any[] => Array.isArray(x) ? x : [];
/** suma dwóch map; gdy klucz jest w obu, o wartości decyduje pick */
function join<T>(a: unknown, b: unknown, pick: (x: T, y: T) => T): Dict<T> {
  const m = new Map<string, T>(Object.entries(isObj(a) ? a : {}));
  for (const [k, y] of Object.entries<T>(isObj(b) ? b : {})) m.set(k, m.has(k) ? pick(m.get(k)!, y) : y);
  return Object.fromEntries(m);
}
const max = (x: number, y: number) => Math.max(x || 0, y || 0);
const later = (x: FlagamiReview, y: FlagamiReview) => (y.t - x.t || x.b - y.b || x.due - y.due) > 0 ? y : x;

export function mergeFlagami(a: any, b: any): any {
  if (!isObj(a)) return b; if (!isObj(b)) return a;
  if ((a.reset || 0) !== (b.reset || 0)) return (a.reset || 0) > (b.reset || 0) ? a : b;
  return {
    ...b, ...a, ...(a.passes || b.passes ? { passes: join(a.passes, b.passes, max) } : {}),
    version: max(a.version, b.version), unlocked: Math.max(1, max(a.unlocked, b.unlocked)),
    runs: join(a.runs, b.runs, max), best: join(a.best, b.best, max),
    album: [...new Set([...arr(a.album), ...arr(b.album)])],
    stats: join<number[]>(a.stats, b.stats, (x, y) => [0, 1, 2].map(i => max(x?.[i], y?.[i]))),
    review: join<FlagamiReview>(a.review, b.review, (x, y) => !isObj(x) ? y : !isObj(y) ? x : later(x, y)),
    names: [0, 1].map(i => arr(a.names)[i] || arr(b.names)[i] || ''),
  };
}

const text = (x: unknown) => JSON.stringify(x);
export function mergeScores(a: any, b: any): any {
  if (!isObj(a)) return b; if (!isObj(b)) return a;
  // Identyfikator zaczyna się od czasu, więc po sortowaniu zostają najnowsze usunięcia niezależnie od kolejności argumentów.
  const gone = new Set<string>([...arr(a.del), ...arr(b.del)]);
  const reset = max(a.reset, b.reset);
  const all = new Map<string, FlagamiScore>();
  for (const s of [...arr(a.list), ...arr(b.list)] as FlagamiScore[]) {
    if (!isObj(s) || gone.has(s.id) || s.at <= reset) continue;
    const o = all.get(s.id);
    if (!o || s.at > o.at || (s.at === o.at && text(s) > text(o))) all.set(s.id, s);
  }
  return {
    ...b, ...a, v: max(a.v, b.v), ...(reset ? { reset } : {}),
    list: [...all.values()].sort((x, y) => y.at - x.at || (x.id < y.id ? 1 : -1)).slice(0, LIMIT),
    del: [...gone].sort().slice(-LIMIT),
  };
}
