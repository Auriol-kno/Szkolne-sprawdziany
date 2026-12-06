/* Warsztat (część Obwodu ×): 4 gry bez limitu czasu – Przekładnia (mechanika), Zapal diodę (elektronika),
   Robot na kratce (programowanie), Sekwencer rytmu (muzyka). Czysta logika i generatory (testy: tests/warsztat.test.ts).
   Poziom = 8 zadań (robot: jedna plansza); gwiazdki za pomyłki (robot: za długość programu). Wyniki w ObwSave.stars. */

export type Ws = 'gear' | 'ohm' | 'robot' | 'beat';
export const WS: { id: Ws; name: string; desc: string; icon: string }[] = [
  { id: 'gear', name: 'Przekładnia', desc: 'Zębatki: obroty, kierunki, przełożenia', icon: '⚙' },
  { id: 'ohm', name: 'Zapal diodę', desc: 'Napięcie, prąd i opór – prawo Ohma', icon: '⚡' },
  { id: 'robot', name: 'Robot na kratce', desc: 'Programowanie: polecenia i pętle', icon: '▶' },
  { id: 'beat', name: 'Sekwencer rytmu', desc: 'Nuty jako ułamki, polirytmy, rytm w 0/1', icon: '♪' },
];
export interface WLvl { id: string; w: Ws; n: number; name: string; sub: string }
export const WLEVELS: WLvl[] = [
  { id: 'gear-1', w: 'gear', n: 1, name: 'Obroty', sub: 'duże koło ↔ małe koło' },
  { id: 'gear-2', w: 'gear', n: 2, name: 'Kierunek', sub: 'łańcuch zębatek ↻ ↺' },
  { id: 'gear-3', w: 'gear', n: 3, name: 'Przełożenie', sub: 'dobierz zębatkę' },
  { id: 'gear-4', w: 'gear', n: 4, name: 'Znaczniki', sub: 'kiedy znów się spotkają' },
  { id: 'ohm-1', w: 'ohm', n: 1, name: 'U = I · R', sub: 'napięcie, prąd, opór' },
  { id: 'ohm-2', w: 'ohm', n: 2, name: 'Szeregowo', sub: 'opory się dodają' },
  { id: 'ohm-3', w: 'ohm', n: 3, name: 'Równolegle', sub: 'prąd się dzieli' },
  { id: 'ohm-4', w: 'ohm', n: 4, name: 'Zapal diodę', sub: 'dobierz rezystor' },
  { id: 'robot-1', w: 'robot', n: 1, name: 'Prosto', sub: 'pierwszy program' },
  { id: 'robot-2', w: 'robot', n: 2, name: 'Zakręt', sub: 'obroty w lewo i w prawo' },
  { id: 'robot-3', w: 'robot', n: 3, name: 'Kwadrat', sub: 'pętla „powtórz”' },
  { id: 'robot-4', w: 'robot', n: 4, name: 'Schody', sub: 'pętla z 4 poleceniami' },
  { id: 'robot-5', w: 'robot', n: 5, name: 'Wąż', sub: 'dwie pętle' },
  { id: 'robot-6', w: 'robot', n: 6, name: 'Labirynt', sub: 'omiń ściany' },
  { id: 'beat-1', w: 'beat', n: 1, name: 'Takt 4/4', sub: 'brakująca nuta' },
  { id: 'beat-2', w: 'beat', n: 2, name: 'Ułamki nut', sub: 'ile się mieści' },
  { id: 'beat-3', w: 'beat', n: 3, name: 'Polirytm', sub: 'kiedy zagrają razem' },
  { id: 'beat-4', w: 'beat', n: 4, name: 'Rytm w 0/1', sub: 'rytm jako liczba' },
];
export const wLvl = (id: string) => WLEVELS.find(l => l.id === id);
export const TASKS_PER_LEVEL = 8;
/** gwiazdki za pomyłki w poziomie (8 zadań) */
export const wStars = (mistakes: number) => mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;

/* ---------- zadania ---------- */
export type Vis =
  | { t: 'gears'; teeth: number[]; dirs?: boolean }
  | { t: 'circuit'; u: number; rs: (number | null)[]; par?: boolean; led?: boolean }
  | { t: 'notes'; notes: number[]; gap?: boolean }       // wartości w ćwierćnutach (4 = cała, 0.5 = ósemka)
  | { t: 'poly'; a: number; b: number; len: number }
  | { t: 'steps'; bits: number[] };
export type WTask =
  | { k: 'num'; q: string; ans: number; unit?: string; hint: string; vis?: Vis }
  | { k: 'choice'; q: string; opts: string[]; ans: number; hint: string; vis?: Vis; why?: string[] }
  | { k: 'steps'; q: string; ans: number[]; hint: string }
  | { k: 'robot'; map: RMap; par: number; hint: string };

const R = (rnd: () => number, a: number, b: number) => a + Math.floor(rnd() * (b - a + 1));
const pick = <T,>(rnd: () => number, xs: T[]) => xs[Math.floor(rnd() * xs.length)];
const shuffle = <T,>(rnd: () => number, xs: T[]) => { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;
export const lcm = (a: number, b: number) => a / gcd(a, b) * b;
/** pytanie wyboru: poprawna + błędne, przetasowane */
function choice(rnd: () => number, q: string, ok: string, bad: string[], hint: string, vis?: Vis): WTask {
  const opts = shuffle(rnd, [ok, ...[...new Set(bad)].filter(b => b !== ok).slice(0, 3)]);
  return { k: 'choice', q, opts, ans: opts.indexOf(ok), hint, vis };
}
export const NOTE: Record<string, string> = { '4': 'cała nuta', '2': 'półnuta', '1': 'ćwierćnuta', '0.5': 'ósemka', '0.25': 'szesnastka' };
const NOTE_GEN: Record<string, string> = { '4': 'całej nucie', '2': 'półnucie', '1': 'ćwierćnucie', '0.5': 'ósemce' };
const NOTE_PL: Record<string, string> = { '2': 'półnut', '1': 'ćwierćnut', '0.5': 'ósemek', '0.25': 'szesnastek' };

export function wTask(l: WLvl, rnd: () => number = Math.random): WTask {
  switch (l.id) {
    case 'gear-1': { const a = pick(rnd, [8, 10, 12]), k = R(rnd, 2, 4), b = a * k, n = R(rnd, 1, 4);
      return rnd() < 0.5
        ? { k: 'num', q: `Duże koło (${b} zębów) robi ${n} ${n === 1 ? 'obrót' : n < 5 ? 'obroty' : 'obrotów'}. Ile obrotów zrobi małe koło (${a} zębów)?`, ans: n * k, hint: `Duże koło przesuwa ${b} · ${n} = ${b * n} zębów. Małe ma ${a} zębów: ${b * n} : ${a}.`, vis: { t: 'gears', teeth: [b, a] } }
        : { k: 'num', q: `Małe koło (${a} zębów) robi ${n * k} obrotów. Ile obrotów zrobi duże koło (${b} zębów)?`, ans: n, hint: `Małe koło przesuwa ${a} · ${n * k} = ${a * n * k} zębów. Duże ma ${b}: ${a * n * k} : ${b}.`, vis: { t: 'gears', teeth: [a, b] } }; }
    case 'gear-2': { const n = R(rnd, 2, 6), right = n % 2 === 1, teeth = Array.from({ length: n }, () => pick(rnd, [8, 10, 12, 16]));
      return choice(rnd, `Pierwsze koło kręci się w prawo ↻. W którą stronę kręci się ostatnie, ${n}. koło?`, right ? 'w prawo ↻' : 'w lewo ↺', [right ? 'w lewo ↺' : 'w prawo ↻'],
        'Dwie zazębione zębatki zawsze kręcą się w przeciwne strony. Licz: prawo, lewo, prawo, lewo…', { t: 'gears', teeth, dirs: true }); }
    case 'gear-3': { const a = pick(rnd, [12, 24, 36]), k = pick(rnd, a === 36 ? [2, 3, 4] : [2, 3, 4]), b = a / k;
      return choice(rnd, `Silnik ma koło z ${a} zębami. Ile zębów musi mieć koło na wyjściu, żeby kręciło się ${k} razy szybciej?`, String(b), [String(a * k), String(a), String(a + k), String(Math.max(2, b - 2))],
        `Mniejsze koło kręci się szybciej. ${k} razy szybciej = ${k} razy mniej zębów: ${a} : ${k}.`, { t: 'gears', teeth: [a, 0] }); }
    case 'gear-4': { let a = 0, b = 0; do { a = pick(rnd, [4, 6, 8, 9, 10, 12, 15]); b = pick(rnd, [4, 6, 8, 9, 10, 12, 15]); } while (a === b || lcm(a, b) > 60 || lcm(a, b) === Math.max(a, b));
      return { k: 'num', q: `Na kołach z ${a} i ${b} zębami zaznaczono stykające się zęby. Po ilu przeskokach zębów znaczniki znów się spotkają?`, ans: lcm(a, b),
        hint: `Szukaj najmniejszej liczby, która dzieli się i przez ${a}, i przez ${b} (NWW). Wielokrotności ${Math.max(a, b)}: ${[1, 2, 3, 4, 5].map(x => x * Math.max(a, b)).join(', ')}…`, vis: { t: 'gears', teeth: [a, b] } }; }
    case 'ohm-1': { const i = R(rnd, 1, 5), r = R(rnd, 2, 6), u = i * r, m = R(rnd, 1, 3);
      return m === 1 ? { k: 'num', q: `Bateria ${u} V, rezystor ${r} Ω. Jaki prąd płynie w obwodzie?`, ans: i, unit: 'A', hint: `Prąd = napięcie : opór, czyli I = U : R = ${u} : ${r}.`, vis: { t: 'circuit', u, rs: [r] } }
        : m === 2 ? { k: 'num', q: `Przez rezystor ${r} Ω płynie prąd ${i} A. Jakie jest napięcie baterii?`, ans: u, unit: 'V', hint: `Napięcie = prąd × opór, czyli U = I · R = ${i} · ${r}.`, vis: { t: 'circuit', u: 0, rs: [r] } }
        : { k: 'num', q: `Bateria ${u} V, płynie prąd ${i} A. Jaki opór ma rezystor?`, ans: r, unit: 'Ω', hint: `Opór = napięcie : prąd, czyli R = U : I = ${u} : ${i}.`, vis: { t: 'circuit', u, rs: [null] } }; }
    case 'ohm-2': { const r1 = R(rnd, 1, 5), r2 = R(rnd, 1, 5), i = R(rnd, 1, 4), u = i * (r1 + r2);
      return rnd() < 0.6 ? { k: 'num', q: `Dwa rezystory szeregowo: ${r1} Ω i ${r2} Ω, bateria ${u} V. Jaki prąd płynie?`, ans: i, unit: 'A', hint: `Szeregowo opory się dodają: ${r1} + ${r2} = ${r1 + r2} Ω. Potem I = ${u} : ${r1 + r2}.`, vis: { t: 'circuit', u, rs: [r1, r2] } }
        : { k: 'num', q: `Dwa rezystory szeregowo: ${r1} Ω i ${r2} Ω. Jaki jest ich opór razem?`, ans: r1 + r2, unit: 'Ω', hint: 'Połączone jeden za drugim – opory się dodają.', vis: { t: 'circuit', u: 0, rs: [r1, r2] } }; }
    case 'ohm-3': { const n = R(rnd, 2, 4), rt = R(rnd, 1, 4), r = rt * n, i = R(rnd, 1, 3), u = i * rt;
      return rnd() < 0.5 ? { k: 'num', q: `${n} jednakowe rezystory po ${r} Ω połączono równolegle. Jaki mają opór razem?`, ans: rt, unit: 'Ω', hint: `Równolegle prąd ma ${n} drogi, więc opór maleje ${n} razy: ${r} : ${n}.`, vis: { t: 'circuit', u: 0, rs: Array(n).fill(r), par: true } }
        : { k: 'num', q: `Bateria ${u} V i ${n} rezystory po ${r} Ω równolegle. Jaki prąd płynie z baterii?`, ans: u * n / r, unit: 'A', hint: `Opór razem: ${r} : ${n} = ${rt} Ω. Prąd: ${u} : ${rt}.`, vis: { t: 'circuit', u, rs: Array(n).fill(r), par: true } }; }
    case 'ohm-4': { const i = R(rnd, 1, 3), r = R(rnd, 2, 6), u = i * r;
      const c = choice(rnd, `Dioda świeci dobrze przy prądzie ${i} A. Bateria ma ${u} V. Który rezystor wybrać?`, `${r} Ω`, [`${Math.max(1, r - 1)} Ω`, `${r + 2} Ω`, `${u} Ω`, `${r * 2} Ω`, '1 Ω'],
        `Potrzebny opór R = U : I = ${u} : ${i}. Za mały opór – za duży prąd i dioda się spali.`, { t: 'circuit', u, rs: [null], led: true });
      if (c.k === 'choice') c.why = c.opts.map(o => { const x = parseInt(o, 10); return x === r ? 'Dioda świeci!' : x < r ? `Za mały opór: prąd ${(u / x).toFixed(1).replace('.0', '')} A – dioda się spaliła!` : `Za duży opór: prąd ${(u / x).toFixed(1).replace('.0', '')} A – dioda ledwo świeci.`; });
      return c; }
    case 'beat-1': { let notes: number[] = [], miss = 1;
      for (let t = 0; t < 50; t++) { miss = pick(rnd, [2, 1, 0.5]); const rest = 4 - miss; notes = []; let s = 0; while (s < rest) { const v = pick(rnd, [2, 1, 1, 0.5].filter(x => s + x <= rest)); notes.push(v); s += v; } if (notes.length >= 2 && notes.length <= 6) break; }
      const pos = R(rnd, 0, notes.length); const all = [...notes.slice(0, pos), -miss, ...notes.slice(pos)];
      return choice(rnd, 'Takt 4/4 mieści 4 ćwierćnuty. Jakiej nuty brakuje w miejscu „?”', NOTE[String(miss)], [NOTE['2'], NOTE['1'], NOTE['0.5'], NOTE['4']],
        `Policz w ćwierćnutach: półnuta = 2, ćwierćnuta = 1, ósemka = ½. Do 4 brakuje ${miss === 0.5 ? '½' : miss}.`, { t: 'notes', notes: all, gap: true }); }
    case 'beat-2': { const vals = [4, 2, 1, 0.5, 0.25]; let big = 0, small = 0; do { big = pick(rnd, vals.slice(0, 3)); small = pick(rnd, vals); } while (small >= big);
      return { k: 'num', q: `Ile ${NOTE_PL[String(small)]} mieści się w ${NOTE_GEN[String(big)]}?`, ans: big / small, hint: 'Każda krótsza nuta to połowa poprzedniej: cała → półnuta → ćwierćnuta → ósemka → szesnastka.', vis: { t: 'notes', notes: [big] } }; }
    case 'beat-3': { let a = 0, b = 0; do { a = R(rnd, 2, 6); b = R(rnd, 2, 6); } while (a === b || lcm(a, b) > 30 || lcm(a, b) === Math.max(a, b));
      return { k: 'num', q: `Bęben gra co ${a} uderzenia, talerz co ${b}. Startują razem. Po ilu uderzeniach znów zagrają razem?`, ans: lcm(a, b), hint: `To NWW(${a}, ${b}) – najmniejsza wspólna wielokrotność. Wielokrotności ${a}: ${[1, 2, 3, 4, 5, 6].map(x => x * a).join(', ')}…`, vis: { t: 'poly', a, b, len: Math.min(16, lcm(a, b) - 1) } }; }
    case 'beat-4': { let v = 0; do { v = R(rnd, 17, 255); } while (v.toString(2).split('').filter(c => c === '1').length < 3);
      const bits = v.toString(2).padStart(8, '0').split('').map(Number);
      return rnd() < 0.5 ? { k: 'num', q: 'Każdy krok rytmu ma wagę: 128, 64, 32, 16, 8, 4, 2, 1. Uderzenie = 1, cisza = 0. Jaką liczbę zapisuje ten rytm?', ans: v, hint: 'Dodaj wagi kroków, w których jest uderzenie.', vis: { t: 'steps', bits } }
        : { k: 'steps', q: `Ułóż rytm liczby ${v} (8 kroków, wagi 128 … 1).`, ans: bits, hint: `Zaczynaj od największej wagi, która mieści się w ${v}.` }; }
  }
  return robotTask(l.n);
}

/* ---------- robot ---------- */
export type Dir = 0 | 1 | 2 | 3;   // 0 = góra, 1 = prawo, 2 = dół, 3 = lewo
export interface RMap { w: number; h: number; x: number; y: number; d: Dir; bat: [number, number][]; wall: [number, number][] }
export type Cmd = 'F' | 'L' | 'R' | `P${number}` | 'E';   // P2..P4 = początek pętli, E = koniec pętli
/** plansze: '#' ściana, '*' bateria, ^ > v < robot */
const MAPS: [string[], number][] = [
  [['......', '......', '>****.', '......', '......', '......'], 2],
  [['......', '......', '..*...', '..*...', '>**...', '......'], 5],
  [['......', '.>**..', '.*.*..', '.***..', '......', '......'], 4],
  [['......', '...*..', '..*...', '.*....', '>.....', '......'], 5],
  [['>****.', '.****.', '......', '......', '......', '......'], 7],
  [['>**#..', '.#*#..', '..*...', '#.**#.', '..#*..', '.....*'], 13],
];
export function parseMap(rows: string[]): RMap {
  const m: RMap = { w: rows[0].length, h: rows.length, x: 0, y: 0, d: 1, bat: [], wall: [] };
  rows.forEach((r, y) => [...r].forEach((c, x) => { if (c === '*') m.bat.push([x, y]); else if (c === '#') m.wall.push([x, y]); else if ('^>v<'.includes(c)) { m.x = x; m.y = y; m.d = '^>v<'.indexOf(c) as Dir; } }));
  return m;
}
export function robotTask(n: number): WTask {
  const [rows, par] = MAPS[Math.max(0, Math.min(MAPS.length - 1, n - 1))];
  return { k: 'robot', map: parseMap(rows), par, hint: n === 1 ? 'Użyj „Powtórz” zamiast wielu „Naprzód”: Powtórz 4× [Naprzód].' : n === 3 ? 'Kwadrat to 4 razy to samo: 2 kroki i obrót.' : n === 4 ? 'Schodek: naprzód, w lewo, naprzód, w prawo – i tak 3 razy.' : 'Najpierw przejdź trasę palcem po planszy, potem ułóż polecenia.' };
}
/** program → lista ruchów (pętle mogą być zagnieżdżone; brakujący koniec pętli = do końca programu) */
export function expand(prog: Cmd[]): ('F' | 'L' | 'R')[] {
  let i = 0;
  const block = (): ('F' | 'L' | 'R')[] => {
    const out: ('F' | 'L' | 'R')[] = [];
    while (i < prog.length) {
      const c = prog[i++];
      if (c === 'E') return out;
      if (c[0] === 'P') { const n = +c.slice(1), body = block(); for (let k = 0; k < n; k++) out.push(...body); }
      else out.push(c as 'F' | 'L' | 'R');
    }
    return out;
  };
  return block().slice(0, 400);
}
export interface RState { x: number; y: number; d: Dir; got: string[]; crash: boolean; done: boolean }
export const rStart = (m: RMap): RState => ({ x: m.x, y: m.y, d: m.d, got: [], crash: false, done: false });
export function rStep(m: RMap, s: RState, c: 'F' | 'L' | 'R'): RState {
  const n = { ...s, got: [...s.got] };
  if (c === 'L') n.d = ((s.d + 3) % 4) as Dir; else if (c === 'R') n.d = ((s.d + 1) % 4) as Dir;
  else {
    const x = s.x + [0, 1, 0, -1][s.d], y = s.y + [-1, 0, 1, 0][s.d];
    if (x < 0 || y < 0 || x >= m.w || y >= m.h || m.wall.some(([a, b]) => a === x && b === y)) { n.crash = true; return n; }
    n.x = x; n.y = y; const k = `${x},${y}`;
    if (m.bat.some(([a, b]) => a === x && b === y) && !n.got.includes(k)) n.got.push(k);
  }
  n.done = n.got.length === m.bat.length;
  return n;
}
/** wynik programu: zebrane wszystkie baterie, rozbicie albo za mało */
export function runProgram(m: RMap, prog: Cmd[]): RState {
  let s = rStart(m);
  for (const c of expand(prog)) { s = rStep(m, s, c); if (s.crash || s.done) break; }
  return s;
}
export const progLen = (prog: Cmd[]) => prog.filter(c => c !== 'E').length;
export const robotStars = (len: number, par: number) => len <= par ? 3 : len <= par + 3 ? 2 : 1;
