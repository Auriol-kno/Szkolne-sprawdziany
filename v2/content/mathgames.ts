/* Gry matematyczne dla działów c1, c3–c8 (po 4 na dział).
   Każdy generator zwraca zadanie {q, a, opts?, ex}; silnik „mathq” (src/core/games.ts) rysuje je jako
   klawiaturę (pad), wybór odpowiedzi (opts) albo wyścig z czasem (skin: 'race').
   Te same generatory posłużą później dużej planszówce z całej matematyki. */
import type { GameDef } from '../src/core/games';

export interface MItem { q: string; a: string; opts?: string[]; ex: string; keys?: string; unit?: string }
type Gen = () => MItem;

const R = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const P = <T>(a: T[]): T => a[Math.floor(Math.random() * a.length)];
const shuffle = <T>(a: T[]): T[] => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** liczba po polsku: spacja co 3 cyfry, przecinek dziesiętny */
export const fmt = (x: number, d = 0) => {
  const [i, f] = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).split('.');
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (f ? ',' + f : '');
};
/** 4 różne odpowiedzi liczbowe wokół poprawnej */
const near = (a: number, d = 0, steps = [1, -1, 2, -2, 10, -10]): string[] => {
  const s = new Set([fmt(a, d)]); let g = 0;
  while (s.size < 4 && g++ < 100) { const v = a + P(steps); if (v >= 0) s.add(fmt(v, d)); }
  return [...s];
};
const it = (q: string, a: number | string, ex: string, more: Partial<MItem> = {}): MItem => ({ q, a: typeof a === 'number' ? fmt(a) : a, ex, ...more });
/** ile miejsc po przecinku potrzeba (1 albo 2) – odporne na błędy zaokrągleń */
const decs = (v: number) => Math.abs(v * 10 - Math.round(v * 10)) > 1e-9 ? 2 : 1;
/** liczba bez zbędnych zer: 3 → „3”, 0,3 → „0,3”, 0,25 → „0,25” */
const fd = (v: number) => Math.abs(v - Math.round(v)) < 1e-9 ? fmt(Math.round(v)) : fmt(v, decs(v));
const big = (t: string) => `<div class="g-big">${t}</div>`;
const col = (rows: string[], op: string) => `<div class="g-col" aria-label="Działanie pisemne"><span>${rows[0]}</span><span><i>${op}</i>${rows[1]}</span></div>`;

/* ---------- c1 Liczby i działania ---------- */
const c1race: Gen = () => {
  const k = R(0, 3);
  if (k === 0) { const a = R(12, 89), b = R(11, 99 - a > 11 ? 99 - a : 11); return it(big(`${a} + ${b}`), a + b, `${a} + ${b} = ${a + b}`, { opts: near(a + b) }); }
  if (k === 1) { const a = R(40, 99), b = R(11, a - 5); return it(big(`${a} − ${b}`), a - b, `${a} − ${b} = ${a - b}`, { opts: near(a - b) }); }
  if (k === 2) { const a = R(3, 9), b = R(3, 9); return it(big(`${a} · ${b}`), a * b, `${a} · ${b} = ${a * b}`, { opts: near(a * b, 0, [a, -a, b, -b, 1]) }); }
  const b = R(3, 9), c = R(3, 9); return it(big(`${b * c} : ${b}`), c, `${b * c} : ${b} = ${c}, bo ${b} · ${c} = ${b * c}`, { opts: near(c) });
};
const c1miss: Gen = () => {
  const k = R(0, 3), box = '<b class="g-box">?</b>';
  if (k === 0) { const a = R(3, 9), b = R(3, 9); return it(big(`${a} · ${box} = ${a * b}`), b, `${a * b} : ${a} = ${b}`); }
  if (k === 1) { const a = R(15, 85), s = 100; return it(big(`${box} + ${a} = ${s}`), s - a, `${s} − ${a} = ${s - a}`); }
  if (k === 2) { const a = R(110, 190), b = R(20, 90); return it(big(`${a} − ${box} = ${a - b}`), b, `${a} − ${a - b} = ${b}`); }
  const b = R(3, 9), c = R(4, 12); return it(big(`${box} : ${b} = ${c}`), b * c, `${c} · ${b} = ${b * c}`);
};
const bigNums = Array.from({ length: 40 }, () => { const v = R(1, 4) === 1 ? R(100, 999) : R(1, 3) === 1 ? R(1000, 99999) : R(100000, 2000000); return { t: fmt(v), y: v }; })
  .filter((x, i, a) => a.findIndex(y => y.y === x.y) === i);
const c1mem = (() => { const out: [string, string][] = []; const seen = new Set<number>();
  for (let a = 3; a <= 9; a++) for (let b = a; b <= 9; b++) if (!seen.has(a * b)) { seen.add(a * b); out.push([`${a} · ${b}`, String(a * b)]); }
  return out; })();

/* ---------- c3 Działania pisemne ---------- */
const c3col: Gen = () => {
  if (R(0, 1)) { const a = R(1200, 8999), b = R(300, 9999 - a); return it(col([fmt(a), fmt(b)], '+'), a + b, `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}. Dodawaj od jedności, pamiętaj o przeniesieniu.`); }
  const a = R(2000, 9999), b = R(300, a - 100); return it(col([fmt(a), fmt(b)], '−'), a - b, `${fmt(a)} − ${fmt(b)} = ${fmt(a - b)}. Sprawdź: ${fmt(a - b)} + ${fmt(b)} = ${fmt(a)}.`);
};
const c3mul: Gen = () => { const a = R(0, 1) ? R(12, 99) : R(102, 499), b = R(3, 9);
  return it(big(`${a} · ${b}`), a * b, `${a} · ${b} = ${fmt(a * b)}`, { opts: near(a * b, 0, [b, -b, 10, -10, 100]) }); };
const c3est: Gen = () => {
  const a = R(2, 8) * 100 + R(-30, 30), b = R(2, 8) * 100 + R(-30, 30), plus = R(0, 1) === 1 || a < b, ra = Math.round(a / 100) * 100, rb = Math.round(b / 100) * 100;
  const ans = plus ? ra + rb : ra - rb; const opts = shuffle([...new Set([ans, ans + 100, ans - 100, ans + 200].filter(x => x >= 0))]).map(x => fmt(x));
  return it(`<p class="g-task">Który wynik jest najbliższy? Zaokrąglij do setek.</p>${big(`${a} ${plus ? '+' : '−'} ${b} ≈ ?`)}`, fmt(ans), `${a} ≈ ${ra}, ${b} ≈ ${rb}, więc wynik ≈ ${fmt(ans)} (dokładnie ${fmt(plus ? a + b : a - b)}).`, { opts });
};
const c3div: Gen = () => { const b = R(2, 9), c = R(12, 199); return it(col([fmt(b * c), String(b)], ':'), c, `${fmt(b * c)} : ${b} = ${c}. Sprawdź: ${c} · ${b} = ${fmt(b * c)}.`); };

/* ---------- c4 Figury geometryczne ---------- */
const angleSvg = (d: number) => { const r = 70, x = 20 + r * Math.cos(-d * Math.PI / 180) + 0, y = 100 + r * Math.sin(-d * Math.PI / 180);
  return `<svg class="g-ang" viewBox="-60 10 230 110" width="230" height="110" role="img" aria-label="Kąt"><line x1="20" y1="100" x2="${20 + r + 30}" y2="100" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
  <line x1="20" y1="100" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M ${20 + 22} 100 A 22 22 0 ${d > 180 ? 1 : 0} 0 ${(20 + 22 * Math.cos(-d * Math.PI / 180)).toFixed(1)} ${(100 + 22 * Math.sin(-d * Math.PI / 180)).toFixed(1)}" fill="none" stroke="var(--ink)" stroke-width="3"/>${d === 90 ? '' : ''}</svg>`; };
const KATY = ['ostry', 'prosty', 'rozwarty', 'półpełny'];
const c4angle: Gen = () => { const k = R(0, 3), d = k === 0 ? R(2, 8) * 10 : k === 1 ? 90 : k === 2 ? R(10, 17) * 10 : 180;
  return it(`<p class="g-task">Jaki to kąt?</p><div class="g-fig">${angleSvg(d)}</div>`, KATY[k], `Kąt ${d}° jest ${KATY[k]}: ostry < 90°, prosty = 90°, rozwarty między 90° a 180°, półpełny = 180°.`, { opts: KATY.slice() }); };
const c4mem: [string, string][] = [['kwadrat', '4 równe boki i 4 kąty proste'], ['prostokąt', 'kąty proste, przeciwległe boki równe'], ['romb', '4 równe boki, kąty nie muszą być proste'],
  ['równoległobok', '2 pary boków równoległych'], ['trapez', 'co najmniej 1 para boków równoległych'], ['trójkąt równoboczny', '3 równe boki'],
  ['promień', 'odcinek od środka do okręgu'], ['średnica', '2 promienie w jednej linii'], ['okrąg', 'punkty w tej samej odległości od środka']];
const rectSvg = (a: number, b: number) => { const w = 40 + a * 14, h = 30 + b * 10;
  return `<svg viewBox="0 0 ${w + 70} ${h + 50}" width="${Math.min(260, w + 70)}" role="img" aria-label="Prostokąt ${a} na ${b} cm"><rect x="35" y="12" width="${w}" height="${h}" rx="3" fill="var(--ink-soft)" stroke="var(--ink)" stroke-width="3"/>
  <text x="${35 + w / 2}" y="${h + 38}" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">${a} cm</text><text x="28" y="${12 + h / 2 + 5}" text-anchor="end" fill="currentColor" font-size="16" font-weight="700">${b} cm</text></svg>`; };
const c4perim: Gen = () => {
  const k = R(0, 2);
  if (k === 0) { const a = R(3, 12), b = R(2, a - 1 > 2 ? a - 1 : 2); return it(`<p class="g-task">Oblicz obwód prostokąta.</p><div class="g-fig">${rectSvg(a, b)}</div>`, 2 * (a + b), `${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} cm`, { unit: 'cm' }); }
  if (k === 1) { const a = R(3, 15); return it(`<p class="g-task">Kwadrat ma bok ${a} cm. Jaki ma obwód?</p>`, 4 * a, `4 · ${a} = ${4 * a} cm`, { unit: 'cm' }); }
  const a = R(3, 12), b = R(3, 12), c = R(Math.abs(a - b) + 1, a + b - 1); return it(`<p class="g-task">Trójkąt ma boki ${a} cm, ${b} cm i ${c} cm. Jaki ma obwód?</p>`, a + b + c, `${a} + ${b} + ${c} = ${a + b + c} cm`, { unit: 'cm' });
};
const c4circle: Gen = () => { const r = R(2, 15);
  return R(0, 1) ? it(`<p class="g-task">Promień okręgu: ${r} cm. Średnica = ?</p>`, `${2 * r} cm`, `Średnica to 2 promienie: 2 · ${r} = ${2 * r} cm.`, { opts: shuffle([`${2 * r} cm`, `${r} cm`, `${r + 2} cm`, `${4 * r} cm`]) })
    : it(`<p class="g-task">Średnica koła: ${2 * r} cm. Promień = ?</p>`, `${r} cm`, `Promień to połowa średnicy: ${2 * r} : 2 = ${r} cm.`, { opts: shuffle([`${r} cm`, `${2 * r} cm`, `${4 * r} cm`, `${r + 1} cm`]) }); };

/* ---------- c5 Ułamki zwykłe ---------- */
const FR: [number, number][] = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [1, 8], [3, 8]];
const c5mem: [string, string][] = FR.map(([a, b]) => { const k = b <= 4 ? R(2, 4) : 2; return [`${a}/${b}`, `${a * k}/${b * k}`] as [string, string]; });
const c5cmp: Gen = () => {
  const same = R(0, 2);
  if (same === 2) { const [a, b] = P(FR), k = R(2, 3); return it(big(`${a}/${b} ? ${a * k}/${b * k}`), '=', `Rozszerz ${a}/${b} przez ${k}: ${a * k}/${b * k} – to ten sam ułamek.`, { opts: ['<', '=', '>'] }); }
  if (same) { const b = R(4, 12), x = R(1, b - 1); let y = R(1, b - 1); if (y === x) y = x === 1 ? 2 : x - 1;
    return it(big(`${x}/${b} ? ${y}/${b}`), x < y ? '<' : '>', `Te same mianowniki – większy jest ułamek z większym licznikiem.`, { opts: ['<', '=', '>'] }); }
  const a = R(1, 5), b = R(a + 1, 9); let c = R(a + 1, 10); if (c === b) c = b === 10 ? b - 1 : b + 1;
  return it(big(`${a}/${b} ? ${a}/${c}`), b < c ? '>' : '<', `Te same liczniki – większy jest ułamek z mniejszym mianownikiem (większe kawałki).`, { opts: ['<', '=', '>'] });
};
const c5of: Gen = () => { const [a, b] = P(FR), k = R(2, 10); return it(`<p class="g-task">Ile to ${a}/${b} z ${b * k}?</p>`, a * k, `${b * k} : ${b} = ${k}, a ${a} · ${k} = ${a * k}.`); };

/* ---------- c6 Ułamki dziesiętne ---------- */
const decNums = (() => { const s = new Set<number>(); while (s.size < 30) s.add(R(1, 3) === 1 ? R(1, 99) / 100 : R(1, 2) === 1 ? R(1, 9) / 10 : R(10, 99) / 10); return [...s].map(v => ({ t: fd(v), y: v })); })();
const c6mem: [string, string][] = [['0,5', '1/2'], ['0,25', '1/4'], ['0,75', '3/4'], ['0,1', '1/10'], ['0,2', '1/5'], ['0,3', '3/10'], ['0,7', '7/10'], ['0,01', '1/100'], ['0,4', '2/5'], ['0,9', '9/10']];
const c6shop: Gen = () => {
  const a = R(50, 990) / 100, b = R(50, 990) / 100;
  if (R(0, 1)) return it(`<p class="g-task">Kupujesz za ${fmt(a, 2)} zł i za ${fmt(b, 2)} zł. Ile płacisz?</p>`, fmt(a + b, 2), `${fmt(a, 2)} + ${fmt(b, 2)} = ${fmt(a + b, 2)} zł. Złote do złotych, grosze do groszy.`, { keys: '1234567890,', unit: 'zł' });
  const pay = Math.ceil(a / 10) * 10 || 10; return it(`<p class="g-task">Zakupy kosztują ${fmt(a, 2)} zł. Płacisz ${pay} zł. Ile reszty?</p>`, fmt(pay - a, 2), `${pay},00 − ${fmt(a, 2)} = ${fmt(pay - a, 2)} zł.`, { keys: '1234567890,', unit: 'zł' });
};
const UNITS: [string, number, string, string][] = [['m', 100, 'cm', '1 m = 100 cm'], ['km', 1000, 'm', '1 km = 1000 m'], ['kg', 1000, 'g', '1 kg = 1000 g'], ['cm', 10, 'mm', '1 cm = 10 mm']];
const c6units: Gen = () => { const [u, k, v, rule] = P(UNITS), x = R(1, 39) / 10 + (R(0, 1) ? R(1, 5) : 0);
  if (R(0, 1)) { const ans = Math.round(x * k); return it(big(`${fmt(x, 1)} ${u} = ? ${v}`), `${fmt(ans)} ${v}`, `${rule}, więc ${fmt(x, 1)} · ${k} = ${fmt(ans)} ${v}.`, { opts: shuffle([...new Set([ans, ans * 10, Math.round(ans / 10), ans + k])]).map(o => `${fmt(o)} ${v}`) }); }
  const n = R(1, 9) * (k / 10) + (R(0, 1) ? k : 0); const ans = n / k;
  return it(big(`${fmt(n)} ${v} = ? ${u}`), `${fd(ans)} ${u}`, `${rule}, więc ${fmt(n)} : ${k} = ${fd(ans)} ${u}.`, { opts: shuffle([...new Set([fd(ans), fd(ans * 10), fd(ans / 10), fd(ans + 1)])]).map(o => `${o} ${u}`) });
};

/* ---------- c7 Pola figur ---------- */
const c7rect: Gen = () => { const a = R(2, 12), b = R(2, 12);
  return a === b ? it(`<p class="g-task">Kwadrat ma bok ${a} cm. Jakie ma pole?</p>`, a * a, `${a} · ${a} = ${a * a} cm²`, { unit: 'cm²' })
    : it(`<p class="g-task">Oblicz pole prostokąta.</p><div class="g-fig">${rectSvg(a, b)}</div>`, a * b, `Pole = ${a} · ${b} = ${a * b} cm²`, { unit: 'cm²' }); };
const AREA: [string, number, string][] = [['m²', 100, 'dm²'], ['dm²', 100, 'cm²'], ['cm²', 100, 'mm²'], ['a', 100, 'm²'], ['ha', 100, 'a'], ['km²', 100, 'ha'], ['m²', 10000, 'cm²'], ['ha', 10000, 'm²']];
const c7units: Gen = () => { const [u, k, v] = P(AREA), n = R(1, 9);
  return it(big(`${n} ${u} = ? ${v}`), `${fmt(n * k)} ${v}`, `1 ${u} = ${fmt(k)} ${v}, więc ${n} ${u} = ${fmt(n * k)} ${v}.`, { opts: shuffle([...new Set([n * k, n * 10, n * k * 10, n * k / 10])]).map(o => `${fmt(o)} ${v}`) }); };
const c7pv: Gen = () => { const a = R(3, 9), b = R(2, 9), area = R(0, 1) === 1; const P2 = 2 * (a + b), A = a * b;
  const ans = area ? `${A} cm²` : `${P2} cm`;
  return it(`<p class="g-task">Prostokąt ${a} cm × ${b} cm. ${area ? 'Jakie ma <b>pole</b>?' : 'Jaki ma <b>obwód</b>?'}</p>`, ans, area ? `Pole = ${a} · ${b} = ${A} cm² (kratki w środku).` : `Obwód = 2 · (${a} + ${b}) = ${P2} cm (płot dookoła).`,
    { opts: (() => { const o = [...new Set([ans, `${A} cm²`, `${P2} cm`, `${A} cm`, `${P2} cm²`, `${a + b} cm`])].slice(0, 4); return shuffle(o); })() }); };

/* ---------- c8 Prostopadłościany i sześciany ---------- */
const c8count: Gen = () => { const k = R(0, 4);
  const Q: [string, string, string][] = [['Ile krawędzi ma prostopadłościan?', '12', 'Prostopadłościan ma 12 krawędzi: 4 na górze, 4 na dole i 4 pionowe.'],
    ['Ile ścian ma sześcian?', '6', 'Sześcian ma 6 ścian – wszystkie są takimi samymi kwadratami.'], ['Ile wierzchołków ma prostopadłościan?', '8', '4 wierzchołki na górze i 4 na dole = 8.'],
    ['Ile krawędzi wychodzi z jednego wierzchołka?', '3', 'Z każdego wierzchołka wychodzą 3 krawędzie: długość, szerokość, wysokość.'], ['', '', '']];
  if (k < 4) { const [q, a, ex] = Q[k]; return it(`<p class="g-task">${q}</p>`, a, ex, { opts: shuffle([...new Set([a, '6', '8', '12', '3', '4'])].filter(x => x !== a).slice(0, 3).concat(a)) }); }
  const e = R(2, 9); return it(`<p class="g-task">Sześcian ma krawędź ${e} cm. Jaka jest suma długości wszystkich krawędzi?</p>`, `${12 * e} cm`, `12 krawędzi · ${e} cm = ${12 * e} cm.`, { opts: shuffle([`${12 * e} cm`, `${6 * e} cm`, `${8 * e} cm`, `${4 * e} cm`]) });
};
const c8vol: Gen = () => { const a = R(2, 6), b = R(2, 6), c = R(2, 6);
  return a === b && b === c ? it(`<p class="g-task">Sześcian ma krawędź ${a} cm. Jaka jest jego objętość?</p>`, a ** 3, `${a} · ${a} · ${a} = ${a ** 3} cm³`, { unit: 'cm³' })
    : it(`<p class="g-task">Pudełko z klocków ma ${a} × ${b} × ${c} sześcianów po 1 cm³. Jaka jest jego objętość?</p>`, a * b * c, `${a} · ${b} · ${c} = ${a * b * c} cm³`, { unit: 'cm³' }); };
const c8liter: Gen = () => { const k = R(0, 3);
  if (k === 0) { const x = R(1, 9) / 2; return it(big(`${fmt(x, x % 1 ? 1 : 0)} l = ? ml`), `${fmt(x * 1000)} ml`, `1 l = 1000 ml, więc ${fmt(x, 1)} l = ${fmt(x * 1000)} ml.`, { opts: shuffle([x * 1000, x * 100, x * 10, x * 10000]).map(o => `${fmt(o)} ml`) }); }
  if (k === 1) { const n = R(1, 9) * 250; const d = n % 1000 === 0 ? 0 : n % 100 === 0 ? 1 : 2; return it(big(`${fmt(n)} ml = ? l`), `${fmt(n / 1000, d)} l`, `1000 ml = 1 l, więc ${fmt(n)} ml = ${fmt(n / 1000, d)} l.`, { opts: shuffle([...new Set([fmt(n / 1000, d), fmt(n / 100, d), fmt(n / 10, d), fmt(n / 1000 + 1, d)])]).map(o => `${o} l`) }); }
  if (k === 2) { const n = R(2, 9); return it(big(`${n} dm³ = ? l`), `${n} l`, `1 dm³ = 1 litr.`, { opts: shuffle([n, n * 10, n * 100, n * 1000]).map(o => `${fmt(o)} l`) }); }
  const n = R(2, 9) * 10; return it(big(`${n} cm³ = ? ml`), `${n} ml`, `1 cm³ = 1 ml.`, { opts: shuffle([`${n} ml`, `${n * 10} ml`, `${n / 10} ml`, `${n * 1000} ml`]) });
};
const c8mem: [string, string][] = [['sześcian', '6 jednakowych kwadratów'], ['krawędź', 'tu stykają się 2 ściany'], ['wierzchołek', 'tu spotykają się 3 krawędzie'], ['1 litr', '1 dm³'],
  ['1 ml', '1 cm³'], ['siatka', 'bryła rozłożona na płasko'], ['objętość', 'ile miejsca zajmuje bryła'], ['pole powierzchni', 'suma pól wszystkich ścian']];

/* ---------- lista gier ---------- */
const G = (id: string, icon: string, name: string, desc: string, engine: string, cfg?: any): GameDef => ({ id, icon, name, desc, engine, cfg });
const Q = (id: string, icon: string, name: string, desc: string, gen: Gen, mode: 'pad' | 'opts' | 'race', skin = 'stars', n = 8) =>
  G(id, icon, name, desc, 'mathq', { gen, mode: mode === 'race' ? 'opts' : mode, skin: mode === 'race' ? 'race' : skin, n, sec: 60 });

export const MATH_GAMES: Record<string, GameDef[]> = {
  'mat-c1': [
    Q('rachmistrz', '⚡', 'Błyskawiczny rachmistrz', 'Minuta na jak najwięcej działań w pamięci: +, −, ·, :.', c1race, 'race'),
    Q('zagadka', '🔍', 'Brakująca liczba', 'Jaka liczba schowała się pod znakiem zapytania?', c1miss, 'pad', 'rocket'),
    G('os-liczb', '📏', 'Od najmniejszej', 'Ułóż liczby od najmniejszej do największej – setki, tysiące i miliony.', 'order', { events: bigNums, q: 'Ułóż liczby od najmniejszej do największej.', k: 5, plain: true }),
    G('memory-tab', '🃏', 'Memory tabliczki', 'Pary: działanie i jego wynik.', 'memory', { pairs: c1mem, hint: 'działanie i wynik' }),
  ],
  'mat-c3': [
    Q('slupki', '🧱', 'Słupki', 'Dodawanie i odejmowanie pisemne. Wpisz wynik.', c3col, 'pad', 'rocket', 6),
    Q('mnozarka', '✖️', 'Mnożarka na czas', 'Minuta na mnożenie liczby dwu- i trzycyfrowej przez jednocyfrową.', c3mul, 'race'),
    Q('szacowanie', '🎯', 'Szacowanie', 'Zaokrąglij do setek i wybierz wynik najbliższy prawdziwemu.', c3est, 'opts', 'stars'),
    Q('dzielenie', '🍬', 'Dzielenie cukierków', 'Dzielenie pisemne przez liczbę jednocyfrową.', c3div, 'pad', 'stars', 6),
  ],
  'mat-c4': [
    Q('katomierz', '📐', 'Jaki to kąt?', 'Ostry, prosty, rozwarty czy półpełny?', c4angle, 'opts', 'rocket'),
    G('memory-fig', '🃏', 'Memory figur', 'Pary: figura i jej cecha.', 'memory', { pairs: c4mem, hint: 'figura i jej cecha' }),
    Q('plot', '🧮', 'Płot dookoła', 'Obwód prostokąta, kwadratu i trójkąta.', c4perim, 'pad', 'stars'),
    Q('kolo', '⭕', 'Promień i średnica', 'Minuta na zamianę promienia na średnicę i odwrotnie.', c4circle, 'race'),
  ],
  'mat-c5': [
    G('memory-ul', '🃏', 'Memory ułamków', 'Pary ułamków, które oznaczają to samo.', 'memory', { pairs: c5mem, hint: 'równe ułamki' }),
    Q('porownaj', '⚖️', 'Waga ułamków', 'Minuta na porównywanie ułamków: <, = czy >?', c5cmp, 'race'),
    Q('czesc', '🍫', 'Część z czekolady', 'Ile to ułamek z liczby?', c5of, 'pad', 'rocket'),
  ],
  'mat-c6': [
    G('os-dzies', '📏', 'Ułamki na osi', 'Ułóż ułamki dziesiętne od najmniejszego.', 'order', { events: decNums, q: 'Ułóż od najmniejszej do największej.', k: 4, plain: true }),
    G('memory-dz', '🃏', 'Memory: zwykły i dziesiętny', 'Pary: ułamek dziesiętny i zwykły.', 'memory', { pairs: c6mem, hint: 'ułamek dziesiętny i zwykły' }),
    Q('kasa', '🧾', 'Kasa w sklepie', 'Dodawaj ceny i wydawaj resztę w złotych i groszach.', c6shop, 'pad', 'stars', 6),
    Q('jednostki', '📦', 'Zamiana jednostek', 'Minuta na zamianę m, cm, km, kg i g.', c6units, 'race'),
  ],
  'mat-c7': [
    Q('pole', '🟩', 'Pole prostokąta', 'Policz pole prostokąta i kwadratu.', c7rect, 'pad', 'rocket'),
    Q('ha', '🌾', 'Ary i hektary', 'Jednostki pola: m², dm², a, ha, km².', c7units, 'opts', 'stars'),
    Q('pole-obwod', '🤔', 'Pole czy obwód?', 'Minuta na rozróżnianie pola i obwodu.', c7pv, 'race'),
  ],
  'mat-c8': [
    Q('bryly', '🎲', 'Liczymy w bryłach', 'Ściany, krawędzie i wierzchołki.', c8count, 'opts', 'rocket'),
    Q('klocki', '🧊', 'Objętość z klocków', 'Ile sześcianików po 1 cm³ mieści się w pudełku?', c8vol, 'pad', 'stars'),
    Q('litry', '🥛', 'Litry i mililitry', 'Minuta na zamianę l, ml, dm³ i cm³.', c8liter, 'race'),
    G('memory-br', '🃏', 'Memory brył', 'Pary: pojęcie i jego wyjaśnienie.', 'memory', { pairs: c8mem, hint: 'pojęcie i wyjaśnienie' }),
  ],
};
