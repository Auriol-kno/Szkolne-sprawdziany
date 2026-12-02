/* FSRS-5 (Free Spaced Repetition Scheduler) – lokalna implementacja bez zależności.
   Model DSR: D – trudność (1–10), S – stabilność (dni, po których szansa przypomnienia spada do 90%), R – szansa przypomnienia.
   Domyślne wagi FSRS-5 (open-spaced-repetition). Krótkie kroki nauki w minutach, powtórki zaokrąglane do początku dnia. */
export type Rating = 1 | 2 | 3 | 4; // Nie pamiętam, Trudne, Umiem, Bardzo łatwe
/** 0 nowa, 1 nauka, 2 powtórki, 3 ponowna nauka */
export type CardState = 0 | 1 | 2 | 3;
export interface FState { due: number; stab: number; diff: number; reps: number; lapses: number; state: CardState; last: number }

export const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
const DECAY = -0.5, FACTOR = 19 / 81, MIN = 60_000, DAY = 86_400_000;
export interface FParams { retention: number; maxIvl: number }
export const DEFAULT_PARAMS: FParams = { retention: 0.9, maxIvl: 365 };

export const newState = (): FState => ({ due: 0, stab: 0, diff: 0, reps: 0, lapses: 0, state: 0, last: 0 });
/** szansa przypomnienia po t dniach przy stabilności S */
export const retrievability = (t: number, s: number) => s > 0 ? Math.pow(1 + FACTOR * Math.max(0, t) / s, DECAY) : 0;
/** odstęp (dni), po którym szansa spadnie do zadanej retencji */
export function interval(s: number, p: FParams = DEFAULT_PARAMS): number {
  const i = s / FACTOR * (Math.pow(p.retention, 1 / DECAY) - 1);
  return Math.min(p.maxIvl, Math.max(1, Math.round(i)));
}
const clampD = (d: number) => Math.min(10, Math.max(1, d));
const initS = (g: Rating) => Math.max(W[g - 1], 0.1);
const initDRaw = (g: Rating) => W[4] - Math.exp(W[5] * (g - 1)) + 1;
const initD = (g: Rating) => clampD(initDRaw(g));
/** FSRS-5: liniowe tłumienie + powrót do średniej */
export const nextD = (d: number, g: Rating) => { const d1 = d + (-W[6] * (g - 3)) * (10 - d) / 9; return clampD(W[7] * initDRaw(4) + (1 - W[7]) * d1); };
const sRecall = (d: number, s: number, r: number, g: Rating) =>
  s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp((1 - r) * W[10]) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
const sForget = (d: number, s: number, r: number) =>
  Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp((1 - r) * W[14]));
/** powtórka tego samego dnia */
const sShort = (s: number, g: Rating) => Math.max(0.1, s * Math.exp(W[17] * (g - 3 + W[18])));

/** początek dnia (czas lokalny) przesunięty o n dni */
export function dayStart(t: number, n = 0): number { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d.getTime(); }
export const elapsedDays = (from: number, to: number) => from ? Math.max(0, Math.round((dayStart(to) - dayStart(from)) / DAY)) : 0;

/** Ocena karty. Zwraca nowy stan (oryginał nie jest zmieniany). */
export function review(c: FState, g: Rating, now = Date.now(), p: FParams = DEFAULT_PARAMS): FState {
  const n: FState = { ...c, reps: c.reps + 1, last: now };
  const toReview = (s: number, days: number) => { n.state = 2; n.stab = s; n.due = dayStart(now, days); };
  if (c.state === 0) {
    n.diff = initD(g); n.stab = initS(g);
    if (g === 4) toReview(n.stab, interval(n.stab, p));
    else { n.state = 1; n.due = now + (g === 1 ? 1 : g === 2 ? 5 : 10) * MIN; }
    return n;
  }
  const t = elapsedDays(c.last, now);
  n.diff = nextD(c.diff, g);
  if (c.state === 1 || c.state === 3) {
    const s = sShort(c.stab, g);
    if (g === 1) { n.stab = s; n.due = now + 5 * MIN; }
    else if (g === 2) { n.stab = s; n.due = now + 10 * MIN; }
    else if (g === 3) toReview(s, interval(s, p));
    else toReview(s, Math.max(interval(s, p), interval(sShort(c.stab, 3), p) + 1));
    return n;
  }
  // powtórka (state 2)
  const r = retrievability(t, c.stab);
  if (g === 1) { n.lapses = c.lapses + 1; n.state = 3; n.stab = t < 1 ? sShort(c.stab, 1) : sForget(c.diff, c.stab, r); n.due = now + 10 * MIN; return n; }
  const S = (x: Rating) => t < 1 ? sShort(c.stab, x) : sRecall(n.diff, c.stab, r, x);
  const sh = S(2), sg = S(3), se = S(4);
  let ih = interval(sh, p), ig = interval(sg, p), ie = interval(se, p);
  ih = Math.min(ih, ig); ig = Math.max(ig, ih + 1); ie = Math.max(ie, ig + 1);
  if (g === 2) toReview(sh, ih); else if (g === 3) toReview(sg, Math.min(ig, p.maxIvl)); else toReview(se, Math.min(ie, p.maxIvl));
  return n;
}
/** podgląd odstępów dla czterech przycisków (np. „10 min”, „3 dni”) */
export function preview(c: FState, now = Date.now(), p: FParams = DEFAULT_PARAMS): string[] {
  return ([1, 2, 3, 4] as Rating[]).map(g => { const d = review(c, g, now, p).due - now; return d < 3_600_000 ? `${Math.max(1, Math.round(d / MIN))} min` : d < DAY * 1.5 && review(c, g, now, p).state !== 2 ? `${Math.round(d / 3_600_000)} godz.` : (() => { const k = Math.max(1, Math.round((dayStart(now + d) - dayStart(now)) / DAY)); return k === 1 ? 'jutro' : k < 31 ? `${k} dni` : k < 365 ? `${Math.round(k / 30)} mies.` : `${Math.round(k / 365)} r.`; })(); });
}
/** szansa przypomnienia karty w chwili `at` */
export const cardR = (c: FState, at = Date.now()) => c.state === 0 ? 0 : retrievability(elapsedDays(c.last, at), c.stab);
