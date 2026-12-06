/* „Obwód ×” – gra na czas: tabliczka mnożenia (i dzielenie), bramki logiczne, systemy dwójkowy ↔ dziesiątkowy.
   Czysta logika (bez DOM): poziomy, zadania, punkty (napięcie = combo, reaktor → TURBO), opanowanie tabliczki,
   tablica rekordów z ksywką. Zapis: localStorage 'sprawdziany-obwod' (trafia do kopii zapasowej). Widok: src/obwod.tsx. */
import { kv } from '../infra/storage';

export type Circ = 'mul' | 'pow' | 'gate' | 'bin';
export type Gate = 'AND' | 'OR' | 'NOT' | 'XOR' | 'NAND' | 'NOR';
export interface Lvl { id: string; c: Circ; n: number; name: string; sub: string; challenge?: boolean; stars: [number, number, number] }
export const ROUND_MS = 60000, TURBO_MS = 10000, WRONG_MS = 3000, REACTOR = 10;

const S_POW: [number, number, number] = [8, 14, 20], S_MUL: [number, number, number] = [10, 18, 26], S_GATE: [number, number, number] = [8, 14, 20], S_BIN: [number, number, number] = [5, 9, 13];
export const LEVELS: Lvl[] = [
  { id: 'mul-1', c: 'mul', n: 1, name: '×1 ×2 ×10', sub: 'rozgrzewka', stars: S_MUL },
  { id: 'mul-2', c: 'mul', n: 2, name: '×3 ×4 ×5', sub: 'prosty obwód', stars: S_MUL },
  { id: 'mul-3', c: 'mul', n: 3, name: '×6 ×7', sub: 'równoległy', stars: S_MUL },
  { id: 'mul-4', c: 'mul', n: 4, name: '×8 ×9', sub: 'wysokie napięcie', stars: S_MUL },
  { id: 'mul-5', c: 'mul', n: 5, name: 'Cała tabliczka', sub: 'do 10 × 10', stars: S_MUL },
  { id: 'mul-6', c: 'mul', n: 6, name: 'Dzielenie', sub: 'tabliczka od tyłu', stars: S_MUL },
  { id: 'mul-ch', c: 'mul', n: 7, name: 'CHALLENGE 60 s', sub: 'tablica rekordów', challenge: true, stars: S_MUL },
  { id: 'pow-1', c: 'pow', n: 1, name: 'Kwadraty', sub: '1² … 10² = 100', stars: S_POW },
  { id: 'pow-2', c: 'pow', n: 2, name: 'Pierwiastki', sub: '√1 … √100', stars: S_POW },
  { id: 'pow-3', c: 'pow', n: 3, name: 'Potęgi 2 i 3', sub: '2⁶ = 64 · 3⁴ = 81 · sześciany', stars: S_POW },
  { id: 'pow-4', c: 'pow', n: 4, name: 'Mieszanka', sub: 'potęgi i pierwiastki (też ∛)', stars: S_POW },
  { id: 'pow-ch', c: 'pow', n: 5, name: 'CHALLENGE 60 s', sub: 'tablica rekordów', challenge: true, stars: S_POW },
  { id: 'gate-1', c: 'gate', n: 1, name: 'NOT i AND', sub: 'nie · i', stars: S_GATE },
  { id: 'gate-2', c: 'gate', n: 2, name: 'OR i XOR', sub: 'lub · albo', stars: S_GATE },
  { id: 'gate-3', c: 'gate', n: 3, name: 'NAND i NOR', sub: 'odwrócone', stars: S_GATE },
  { id: 'gate-4', c: 'gate', n: 4, name: 'Dwie bramki', sub: 'układ z 3 wejściami', stars: S_GATE },
  { id: 'gate-ch', c: 'gate', n: 5, name: 'CHALLENGE 60 s', sub: 'tablica rekordów', challenge: true, stars: S_GATE },
  { id: 'bin-1', c: 'bin', n: 1, name: '0101 → 5', sub: 'dwójkowy → dziesiątkowy, 4 bity', stars: S_BIN },
  { id: 'bin-2', c: 'bin', n: 2, name: '5 → 0101', sub: 'dziesiątkowy → dwójkowy, 4 bity', stars: S_BIN },
  { id: 'bin-3', c: 'bin', n: 3, name: '8 bitów → liczba', sub: 'dwójkowy → dziesiątkowy', stars: S_BIN },
  { id: 'bin-4', c: 'bin', n: 4, name: 'Liczba → 8 bitów', sub: 'dziesiątkowy → dwójkowy', stars: S_BIN },
  { id: 'bin-ch', c: 'bin', n: 5, name: 'CHALLENGE 60 s', sub: 'tablica rekordów', challenge: true, stars: S_BIN },
];
export const CIRCS: { id: Circ; name: string; short: string; desc: string }[] = [
  { id: 'mul', name: 'Tabliczka mnożenia', short: 'Tabliczka ×', desc: 'Mnożenie i dzielenie do 100 na czas' },
  { id: 'pow', name: 'Potęgi i pierwiastki', short: 'Potęgi √', desc: 'Kwadraty, sześciany, 2ⁿ i pierwiastki do 100' },
  { id: 'gate', name: 'Bramki logiczne', short: 'Bramki', desc: 'AND, OR, NOT, XOR – jak myśli procesor' },
  { id: 'bin', name: 'Systemy 0/1', short: 'Systemy 0/1', desc: 'Liczby dwójkowe ↔ dziesiątkowe' }];
export const lvlById = (id: string) => LEVELS.find(l => l.id === id);

/* ---------- zadania ---------- */
export type Task =
  | { k: 'mul'; a: number; b: number; ans: number }
  | { k: 'div'; a: number; b: number; ans: number }                      // a : b = ans (b × ans = a)
  | { k: 'gate'; g: Gate; ins: number[]; ans: number; g2?: Gate }        // g2: (A g B) g2 C
  | { k: 'pow'; a: number; e: number; ans: number }                     // a^e
  | { k: 'root'; x: number; n: number; ans: number }                    // n-ty pierwiastek z x
  | { k: 'b2d' | 'd2b'; bits: number; v: number; ans: number };
export const gateOut = (g: Gate, a: number, b = 0): number => {
  switch (g) { case 'AND': return a & b; case 'OR': return a | b; case 'XOR': return a ^ b; case 'NAND': return 1 - (a & b); case 'NOR': return 1 - (a | b); default: return 1 - a; }
};
export const GATE_TXT: Record<Gate, string> = {
  AND: 'AND (i): 1 tylko wtedy, gdy oba wejścia to 1.', OR: 'OR (lub): 1, gdy choć jedno wejście to 1.', XOR: 'XOR (albo): 1, gdy wejścia są różne.',
  NOT: 'NOT (nie): odwraca – 1 zmienia w 0, a 0 w 1.', NAND: 'NAND: odwrotność AND – 0 tylko wtedy, gdy oba wejścia to 1.', NOR: 'NOR: odwrotność OR – 1 tylko wtedy, gdy oba wejścia to 0.' };

export interface Stat { pairs: Record<string, [number, number]>; gates: Record<string, [number, number]>; bin: Record<string, [number, number]>; pw: Record<string, [number, number]> }
const pk = (a: number, b: number) => `${a}x${b}`;
const MUL_SETS: Record<string, number[]> = { 'mul-1': [1, 2, 10], 'mul-2': [3, 4, 5], 'mul-3': [6, 7], 'mul-4': [8, 9] };
const R = (rnd: () => number, a: number, b: number) => a + Math.floor(rnd() * (b - a + 1));
const pick = <T,>(rnd: () => number, xs: T[]) => xs[Math.floor(rnd() * xs.length)];
/** słabość pary 0..1 (do częstszego losowania i listy „do naprawy”) */
function weak(st: Stat, a: number, b: number) { const s = st.pairs[pk(a, b)]; if (!s || !s[1]) return 0.5; return 1 - s[0] / s[1]; }

export function nextTask(lvl: Lvl | 'fix', st: Stat, rnd: () => number = Math.random, prev?: Task): Task {
  for (let tries = 0; tries < 20; tries++) {
    const t = makeTask(lvl, st, rnd);
    if (!prev || JSON.stringify(t) !== JSON.stringify(prev)) return t;
  }
  return makeTask(lvl, st, rnd);
}
function mulPair(id: string, st: Stat, rnd: () => number): [number, number] {
  const set = MUL_SETS[id], cands: [number, number, number][] = [];
  for (let a = 1; a <= 10; a++) for (let b = 1; b <= 10; b++) {
    if (set ? !set.includes(a) : (a < 2 || b < 2)) continue;
    cands.push([a, b, 1 + 3 * weak(st, a, b)]);
  }
  let r = rnd() * cands.reduce((s, c) => s + c[2], 0);
  for (const c of cands) { r -= c[2]; if (r <= 0) return rnd() < 0.5 || !set ? [c[0], c[1]] : [c[1], c[0]]; }
  const c = cands[cands.length - 1]; return [c[0], c[1]];
}
function makeTask(lvl: Lvl | 'fix', st: Stat, rnd: () => number): Task {
  if (lvl === 'fix') {
    const w = weakPairs(st, 12); const [a, b] = w.length ? pick(rnd, w) : [R(rnd, 6, 9), R(rnd, 6, 9)];
    return { k: 'mul', a, b, ans: a * b };
  }
  if (lvl.c === 'mul') {
    if (lvl.id === 'mul-6' || (lvl.challenge && rnd() < 0.25)) { const [b, q] = mulPair('mul-5', st, rnd); return { k: 'div', a: b * q, b, ans: q }; }
    const [a, b] = mulPair(lvl.id, st, rnd); return { k: 'mul', a, b, ans: a * b };
  }
  if (lvl.c === 'pow') {
    const n = lvl.challenge ? R(rnd, 1, 4) : lvl.n, mode = n === 4 ? R(rnd, 1, 4) : n;
    if (mode === 1) { const a = R(rnd, 1, 10); return { k: 'pow', a, e: 2, ans: a * a }; }
    if (mode === 2) { const a = R(rnd, 1, 10); return { k: 'root', x: a * a, n: 2, ans: a }; }
    if (mode === 3) { const [a, e] = pick(rnd, POW3); return { k: 'pow', a, e, ans: a ** e }; }
    const a = R(rnd, 1, 4); return { k: 'root', x: a ** 3, n: 3, ans: a };
  }
  if (lvl.c === 'gate') {
    const n = lvl.challenge ? R(rnd, 1, 4) : lvl.n;
    if (n === 4) { const g = pick(rnd, ['AND', 'OR', 'XOR'] as Gate[]), g2 = pick(rnd, ['AND', 'OR'] as Gate[]); const ins = [R(rnd, 0, 1), R(rnd, 0, 1), R(rnd, 0, 1)];
      return { k: 'gate', g, g2, ins, ans: gateOut(g2, gateOut(g, ins[0], ins[1]), ins[2]) }; }
    const g = pick(rnd, (n === 1 ? ['NOT', 'AND'] : n === 2 ? ['OR', 'XOR'] : lvl.challenge ? ['AND', 'OR', 'XOR', 'NAND', 'NOR', 'NOT'] : ['NAND', 'NOR']) as Gate[]);
    const ins = g === 'NOT' ? [R(rnd, 0, 1)] : [R(rnd, 0, 1), R(rnd, 0, 1)];
    return { k: 'gate', g, ins, ans: gateOut(g, ins[0], ins[1]) };
  }
  const n = lvl.challenge ? R(rnd, 1, 4) : lvl.n, bits = lvl.challenge ? R(rnd, 4, 6) : n <= 2 ? 4 : 8;
  const v = bits === 4 ? R(rnd, 1, 15) : R(rnd, 2 ** (bits - 2), 2 ** bits - 1);
  return { k: n % 2 === 1 ? 'b2d' : 'd2b', bits, v, ans: v };
}
/** potęgi o wyniku ≤ 100 (poza kwadratami) */
const POW3: [number, number][] = [[2, 3], [2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [4, 3], [10, 2], [2, 2], [3, 2], [1, 5], [10, 1], [7, 1]];
export const toBits = (v: number, n: number) => Array.from({ length: n }, (_, i) => (v >> (n - 1 - i)) & 1);
export const sup = (n: number) => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
export const fromBits = (bits: number[]) => bits.reduce((s, b) => s * 2 + (b ? 1 : 0), 0);

/** podpowiedź „Skaner” */
export function hintOf(t: Task): string {
  if (t.k === 'mul' || t.k === 'div') {
    const [a, b] = t.k === 'mul' ? [t.a, t.b] : [t.b, t.ans];
    const pre = t.k === 'div' ? `${t.a} : ${t.b} = ? to pytanie: ${t.b} × ? = ${t.a}. ` : '';
    if (t.k === 'div') return pre + `Szukaj w tabliczce ${t.b}: ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(x => t.b * x).filter(x => Math.abs(x - t.a) <= 2 * t.b).join(', ')}…`;
    if (b === 10 || a === 10) return `Razy 10: dopisz zero na końcu.`;
    if (b === 9) return `${a} × 9 = ${a} × 10 − ${a} = ${a * 10} − ${a}.`;
    if (b === 5) return `${a} × 5 to połowa z ${a} × 10 = ${a * 10}.`;
    const x = Math.floor(b / 2), y = b - x; return `${a} × ${b} = ${a} × ${x} + ${a} × ${y} = ${a * x} + ${a * y}.`;
  }
  if (t.k === 'pow') return t.e === 1 ? `Potęga 1: liczba zostaje bez zmian.` : `${t.a}${sup(t.e)} = ${Array(t.e).fill(t.a).join(' × ')}${t.e > 2 ? ` – mnóż po kolei: ${Array.from({ length: t.e }, (_, i) => t.a ** (i + 1)).join(' → ')}` : ''}.`;
  if (t.k === 'root') return t.n === 2 ? `√${t.x}: jaka liczba pomnożona przez siebie daje ${t.x}? Kwadraty: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.` : `∛${t.x}: jaka liczba × ta sama × ta sama daje ${t.x}? Sześciany: 1, 8, 27, 64.`;
  if (t.k === 'gate') return t.g2 ? `Najpierw pierwsza bramka: ${t.ins[0]} ${t.g} ${t.ins[1]} = ${gateOut(t.g, t.ins[0], t.ins[1])}. Potem ten wynik i C (${t.ins[2]}) idą do ${t.g2}.` : GATE_TXT[t.g];
  const w = Array.from({ length: t.bits }, (_, i) => 2 ** (t.bits - 1 - i));
  return t.k === 'b2d' ? `Wagi bitów: ${w.join(' · ')}. Dodaj wagi tam, gdzie świeci 1.` : `Wagi bitów: ${w.join(' · ')}. Zaczynaj od największej wagi, która mieści się w ${t.v}.`;
}

/* ---------- runda: punkty, napięcie, reaktor, TURBO ---------- */
export interface Run { lvl: string; end: number; score: number; streak: number; ok: number; bad: number; reactor: number; turboUntil: number; maxVolt: number; turbos: number; hints: number }
export const newRun = (lvl: string, now: number): Run => ({ lvl, end: now + ROUND_MS, score: 0, streak: 0, ok: 0, bad: 0, reactor: 0, turboUntil: 0, maxVolt: 1, turbos: 0, hints: 0 });
export const volt = (streak: number) => Math.min(5, 1 + Math.floor(streak / 3));
export const turboOn = (r: Run, now: number) => r.turboUntil > now;
/** wynik odpowiedzi; zwraca zdobyte punkty */
export function answer(r: Run, ok: boolean, now: number): number {
  if (!ok) { r.bad++; r.streak = 0; r.end -= WRONG_MS; r.reactor = Math.max(0, r.reactor - 2); return 0; }
  const pts = 10 * volt(r.streak) * (turboOn(r, now) ? 2 : 1);
  r.ok++; r.score += pts; r.streak++; r.maxVolt = Math.max(r.maxVolt, volt(r.streak));
  if (!turboOn(r, now)) { r.reactor++; if (r.reactor >= REACTOR) { r.reactor = 0; r.turboUntil = now + TURBO_MS; r.turbos++; } }
  return pts;
}
export function takeHint(r: Run) { r.hints++; r.reactor = Math.max(0, r.reactor - 1); }
export const starsOf = (l: Lvl, ok: number) => ok >= l.stars[2] ? 3 : ok >= l.stars[1] ? 2 : ok >= l.stars[0] ? 1 : 0;

/* ---------- zapis ---------- */
export interface Rec { n: string; p: number; d: string }
export interface ObwSave extends Stat { v: 1; stars: Record<string, number>; best: Record<string, number>; lb: Record<Circ, Rec[]>; nick: string; /** rozegrane: obwód lub gra Warsztatu → [razy, suma punktów, kiedy ostatnio (ms)] */ pl?: Record<string, [number, number, number]> }
export const KEY = 'sprawdziany-obwod';
const blank = (): ObwSave => ({ v: 1, stars: {}, best: {}, lb: { mul: [], pow: [], gate: [], bin: [] }, pairs: {}, gates: {}, bin: {}, pw: {}, nick: '' });
export function load(store = kv): ObwSave {
  try { const d = JSON.parse(store.getItem(KEY) || 'null'); if (d && d.v === 1) { const b = blank(); return { ...b, ...d, lb: { ...b.lb, ...(d.lb || {}) } }; } } catch { /* */ }
  return blank();
}
/** zapis rozgrywki do zestawienia „najwięcej punktów / ostatnio grane” */
export function logPlay(s: ObwSave, key: string, pts: number, now = Date.now()) {
  const o = s.pl?.[key] || [0, 0, 0]; s.pl = { ...(s.pl || {}), [key]: [o[0] + 1, o[1] + Math.max(0, Math.round(pts)), now] };
}
export function save(s: ObwSave, store = kv) { try { store.setItem(KEY, JSON.stringify(s)); } catch { /* */ } }
const bump = (m: Record<string, [number, number]>, k: string, ok: boolean) => { const v = m[k] || [0, 0]; m[k] = [v[0] + (ok ? 1 : 0), v[1] + 1]; };
export function recordTask(s: Stat, t: Task, ok: boolean) {
  if (t.k === 'mul') bump(s.pairs, pk(t.a, t.b), ok);
  else if (t.k === 'div') bump(s.pairs, pk(t.b, t.ans), ok);
  else if (t.k === 'pow') bump(s.pw, t.e === 2 ? 'kwadraty' : 'potęgi', ok);
  else if (t.k === 'root') bump(s.pw, t.n === 2 ? 'pierwiastki' : 'pierwiastki ∛', ok);
  else if (t.k === 'gate') bump(s.gates, t.g2 ? `${t.g}+${t.g2}` : t.g, ok);
  else bump(s.bin, `${t.k}-${t.bits}`, ok);
}
/** 2 = opanowane (≥3 dobre i ≥80%), 1 = ćwiczone, 0 = jeszcze nie */
export function mastery(s: Stat, a: number, b: number): 0 | 1 | 2 {
  const x = s.pairs[pk(a, b)], y = a !== b ? s.pairs[pk(b, a)] : undefined;
  const ok = (x?.[0] || 0) + (y?.[0] || 0), n = (x?.[1] || 0) + (y?.[1] || 0);
  return !n ? 0 : ok >= 3 && ok / n >= 0.8 ? 2 : 1;
}
/** pary do naprawy: ćwiczone, ale z błędami (najgorsze najpierw) */
export function weakPairs(s: Stat, max = 6): [number, number][] {
  const out: [number, number, number][] = [];
  for (let a = 1; a <= 10; a++) for (let b = a; b <= 10; b++) {
    const x = s.pairs[pk(a, b)], y = a !== b ? s.pairs[pk(b, a)] : undefined;
    const ok = (x?.[0] || 0) + (y?.[0] || 0), n = (x?.[1] || 0) + (y?.[1] || 0);
    if (n && ok / n < 0.8) out.push([a, b, (n - ok) / n + (n - ok) * 0.1]);
  }
  return out.sort((p, q) => q[2] - p[2]).slice(0, max).map(p => [p[0], p[1]]);
}
/** miejsce na tablicy rekordów (0..4) albo -1 */
export function rankOf(s: ObwSave, c: Circ, p: number): number {
  if (p <= 0) return -1; const l = s.lb[c]; const i = l.findIndex(r => p > r.p); return i >= 0 ? i : l.length < 5 ? l.length : -1;
}
export const cleanNick = (n: string) => n.toUpperCase().replace(/[^A-ZĄĆĘŁŃÓŚŹŻ0-9 _-]/g, '').trim().slice(0, 8);
export function addRecord(s: ObwSave, c: Circ, nick: string, p: number, date: string): number {
  const n = cleanNick(nick) || 'GRACZ', i = rankOf(s, c, p); if (i < 0) return -1;
  s.lb[c].splice(i, 0, { n, p, d: date }); s.lb[c] = s.lb[c].slice(0, 5); s.nick = n; return i;
}
/** poziom otwarty: pierwszy w obwodzie, CHALLENGE zawsze, pozostałe po ≥1★ na poprzednim */
export function unlocked(s: ObwSave, l: Lvl): boolean {
  if (l.n === 1 || l.challenge) return true;
  const prev = LEVELS.find(x => x.c === l.c && x.n === l.n - 1); return !prev || (s.stars[prev.id] || 0) >= 1;
}
