/* Akademia pamięci – materiały startowe z istniejących treści czterech przedmiotów.
   Źródła: słówka Unit 0–8 (english/data.js → VOC), daty i bogowie (games.ts), ślady zwierząt i przemiany wody (games.ts),
   po 2 zadania z każdej umiejętności (generatory poziomu 1–2, stałe ziarno) oraz fakty z działów matematyki.
   Podnieś STARTER_VERSION po dodaniu materiałów – brakujące fiszki dopiszą się użytkownikom (usunięte nie wracają). */
import { SUBJECTS } from './index';
import { EV_ALL, EV_GR, EV_RZ, GODS_GR, GODS_GR_RZ, GODS_EG, TRACKS, THERMO, CYCLES } from './games';
// @ts-ignore – dane w JS
import english from './english/data.js';
import { seeded } from '../src/core/kit';
import { plain, type Note, type SubjId, type NoteType } from '../src/core/memory';
import type { Question } from '../src/core/types';

export const STARTER_VERSION = 2;
type S = Omit<Note, 'created' | 'src'>;
const h = (s: string) => { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return (x >>> 0).toString(36); };
const mk = (subject: SubjId, deck: string, type: NoteType, front: string, back = '', pairs?: [string, string][]): S =>
  ({ id: 's-' + h(deck + '|' + type + '|' + front + '|' + back), subject, deck, type, front, back, ...(pairs ? { pairs } : {}) });
const year = (y: number) => y < 0 ? `${-y} r. p.n.e.` : y < 1000 ? `${y} r. n.e.` : `${y} r.`;

const MATH: [string, string, string][] = [
  ['c1', 'Kolejność działań: co wykonujemy najpierw?', 'Działania w nawiasach, potem mnożenie i dzielenie, na końcu dodawanie i odejmowanie'],
  ['c1', 'Kwadrat liczby 7', '49'], ['c1', 'Sześcian liczby 3', '27'], ['c1', '8 · 7', '56'], ['c1', '63 : 9', '7'],
  ['c1', 'O ile więcej – jakie działanie?', 'odejmowanie'], ['c1', 'Ile razy więcej – jakie działanie?', 'dzielenie'],
  ['c2', 'Ile centymetrów ma metr?', '100 cm'], ['c2', 'Ile metrów ma kilometr?', '1000 m'], ['c2', 'Ile gramów ma dekagram?', '10 g'],
  ['c2', 'Ile kilogramów ma tona?', '1000 kg'], ['c2', 'Ile groszy ma złoty?', '100 gr'], ['c2', 'Liczba rzymska XIV', '14'],
  ['c2', 'Liczba rzymska XC', '90'], ['c2', 'Ile minut ma kwadrans?', '15 minut'], ['c2', 'Ile dni ma rok przestępny?', '366'],
  ['c2', 'Liczba 101 w systemie dwójkowym to w dziesiątkowym…', '5'],
  ['c3', 'Mnożenie przez 100 – co dopisujemy?', 'dwa zera'], ['c3', 'Jak sprawdzić odejmowanie?', 'dodawaniem: różnica + odjemnik = odjemna'],
  ['c4', 'Kąt prosty ma…', '90°'], ['c4', 'Kąt ostry jest…', 'mniejszy od kąta prostego'], ['c4', 'Kąt rozwarty jest…', 'większy od prostego i mniejszy od półpełnego (180°)'],
  ['c4', 'Promień koła a średnica', 'średnica = 2 promienie'], ['c4', 'Obwód prostokąta 5 cm × 3 cm', '16 cm'], ['c4', 'Obwód kwadratu o boku 4 cm', '16 cm'],
  ['c5', 'Licznik ułamka to liczba…', 'nad kreską ułamkową'], ['c5', 'Mianownik ułamka to liczba…', 'pod kreską ułamkową'],
  ['c5', '1/2 to ile czwartych?', '2/4'], ['c5', 'Ułamek niewłaściwy', 'licznik jest większy od mianownika lub równy'],
  ['c6', '0,5 jako ułamek zwykły', '1/2'], ['c6', '0,25 jako ułamek zwykły', '1/4'], ['c6', 'Ile to 0,1 m w centymetrach?', '10 cm'],
  ['c7', 'Pole prostokąta', 'długość · szerokość'], ['c7', 'Pole kwadratu o boku 5 cm', '25 cm²'], ['c7', 'Ile to 1 m² w dm²?', '100 dm²'],
  ['c8', 'Ile ścian ma prostopadłościan?', '6'], ['c8', 'Ile krawędzi ma prostopadłościan?', '12'], ['c8', 'Ile wierzchołków ma sześcian?', '8'],
  ['c8', 'Objętość sześcianu o krawędzi 2 cm', '8 cm³'], ['c8', 'Ile mililitrów ma litr?', '1000 ml'], ['c8', '1 dm³ to…', '1 litr'],
];
const CLOZE: [SubjId, string, string][] = [
  ['math', 'mat-c2', 'Kwadrans to [15] minut, a pół godziny to [30] minut.'],
  ['math', 'mat-c5', 'W ułamku 3/4 liczba 3 to [licznik], a 4 to [mianownik].'],
  ['english', 'ang-u2', 'These [are] my books. This [is] my pen.'],
  ['hist', 'his-r1', 'Wiek to [100] lat, a tysiąclecie to [1000] lat.'],
  ['przyroda', 'prz-d3', 'Woda wrze w temperaturze [100]°C, a zamarza w [0]°C.'],
];

/* ---------- matematyka: ok. 300 fiszek wyliczanych (wyniki liczone, nie wpisywane ręcznie) ---------- */
const roman = (n: number) => { let s = ''; for (const [v, r] of [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']] as [number, string][]) while (n >= v) { s += r; n -= v; } return s; };
const pl = (x: number) => String(Math.round(x * 1000) / 1000).replace('.', ',');
const sp = (n: number) => n >= 10000 ? n.toLocaleString('pl-PL').replace(/\s/g, ' ') : String(n);
function mathFacts(): [string, string, string][] {
  const o: [string, string, string][] = []; const A = (c: string, f: string, b: string | number) => o.push([c, f, String(b)]);
  // I. Liczby i działania
  for (let a = 3; a <= 9; a++) for (let b = a; b <= 9; b++) A('c1', `${a} · ${b}`, a * b);
  for (const [a, b] of [[56, 7], [72, 8], [63, 9], [48, 6], [81, 9], [54, 6], [42, 7], [64, 8], [36, 4], [45, 5], [49, 7], [32, 8]]) A('c1', `${a} : ${b}`, a / b);
  for (let n = 1; n <= 12; n++) A('c1', `Kwadrat liczby ${n}`, n * n);
  for (let n = 1; n <= 5; n++) A('c1', `Sześcian liczby ${n}`, n ** 3);
  for (const [e, v] of [['2 + 3 · 4', 14], ['(2 + 3) · 4', 20], ['20 − 12 : 4', 17], ['(20 − 12) : 4', 2], ['5 · 6 − 3 · 4', 18], ['36 : (2 + 4)', 6], ['7 + 3 · (8 − 5)', 16], ['100 − 4 · 5²', 0], ['2³ + 1', 9], ['(10 − 4)²', 36]] as [string, number][]) A('c1', `Oblicz: ${e}`, v);
  for (const [a, b] of [[45, 18], [120, 75], [300, 145]]) A('c1', `O ile ${a} jest większe od ${b}?`, `o ${a - b}`);
  for (const [a, b] of [[48, 6], [72, 9], [100, 4]]) A('c1', `Ile razy ${a} jest większe od ${b}?`, `${a / b} razy`);
  A('c1', 'Liczba o 5 większa od 17', 22); A('c1', 'Liczba 4 razy mniejsza od 36', 9); A('c1', 'Reszta z dzielenia 29 : 4', 1); A('c1', 'Reszta z dzielenia 50 : 7', 1); A('c1', '47 : 5 = ? reszta ?', '9 reszta 2');
  // II. Systemy zapisywania liczb
  [4, 9, 12, 19, 24, 29, 36, 40, 44, 49, 58, 77, 90, 99, 400, 1000, 2026, 14, 1410, 1918].forEach((n, i) => i % 2 ? A('c2', `Zapisz rzymskimi: ${n}`, roman(n)) : A('c2', `Liczba rzymska ${roman(n)}`, n));
  for (const [f, b] of [['1 m = ? dm', '10 dm'], ['1 dm = ? cm', '10 cm'], ['1 cm = ? mm', '10 mm'], ['1 m = ? mm', '1000 mm'], ['3 m = ? cm', '300 cm'], ['5 km = ? m', '5000 m'], ['250 cm = ? m ? cm', '2 m 50 cm'], ['4 dm = ? cm', '40 cm'], ['70 mm = ? cm', '7 cm'], ['2 km 300 m = ? m', '2300 m'],
    ['1 kg = ? dag', '100 dag'], ['1 dag = ? g', '10 g'], ['1 kg = ? g', '1000 g'], ['3 kg = ? g', '3000 g'], ['pół kilograma = ? g', '500 g'], ['25 dag = ? g', '250 g'], ['2 t = ? kg', '2000 kg'], ['1 kg 20 dag = ? dag', '120 dag'],
    ['3 zł 50 gr = ? gr', '350 gr'], ['250 gr = ? zł ? gr', '2 zł 50 gr'], ['5 zł = ? gr', '500 gr'], ['1 h = ? min', '60 min'], ['1 min = ? s', '60 s'], ['3 kwadranse = ? min', '45 min'], ['1 doba = ? h', '24 h'], ['2 h = ? min', '120 min'], ['90 min = ? h ? min', '1 h 30 min'],
    ['1 tydzień = ? dni', '7 dni'], ['1 rok = ? miesięcy', '12 miesięcy'], ['Ile dni ma rok zwykły?', '365'], ['Ile lat to wiek?', '100 lat'], ['Która godzina 2 h 15 min po 10:50?', '13:05'], ['Ile minut od 7:45 do 8:30?', '45 min'],
    ['Ile dni ma styczeń?', '31'], ['Ile dni ma luty w roku zwykłym?', '28'], ['Ile dni ma kwiecień?', '30'], ['Ile dni ma wrzesień?', '30'], ['Ile dni ma listopad?', '30'], ['Ile dni ma grudzień?', '31'],
    ['Cyfra setek w liczbie 4528', '5'], ['Cyfra dziesiątek w liczbie 3071', '7'], ['Cyfra tysięcy w liczbie 62 485', '2'], ['4 tysiące 3 setki 5 jedności', '4305'], ['Zapisz cyframi: dwa miliony', '2 000 000'], ['Ile zer ma milion?', '6'],
    ['Liczba dwójkowa 110 to w dziesiątkowym…', '6'], ['Liczba dwójkowa 111 to…', '7'], ['Liczba dwójkowa 1000 to…', '8'], ['Liczba dwójkowa 1010 to…', '10'], ['Liczba dwójkowa 1111 to…', '15'], ['Liczba 4 w systemie dwójkowym', '100'], ['Liczba 9 w systemie dwójkowym', '1001'], ['Liczba 12 w systemie dwójkowym', '1100']] as [string, string][]) A('c2', f, b);
  // III. Działania pisemne
  for (const [a, b] of [[34, 10], [34, 100], [7, 1000], [25, 4], [125, 8], [50, 60], [300, 20], [40, 500], [12, 11], [15, 15]]) A('c3', `${a} · ${b}`, sp(a * b));
  for (const [a, b] of [[4500, 100], [7200, 90], [640, 8], [9000, 300], [1200, 40]]) A('c3', `${a} : ${b}`, a / b);
  for (const [a, op, b] of [[999, '+', 1], [1000, '−', 1], [2500, '+', 2500], [10000, '−', 1], [760, '+', 240], [1200, '−', 450], [3456, '+', 544], [5000, '−', 1250]] as [number, string, number][]) A('c3', `${sp(a)} ${op} ${b}`, sp(op === '+' ? a + b : a - b));
  for (const [f, b] of [['Wynik dodawania to…', 'suma'], ['Wynik odejmowania to…', 'różnica'], ['Wynik mnożenia to…', 'iloczyn'], ['Wynik dzielenia to…', 'iloraz'], ['Liczby, które dodajemy, to…', 'składniki'], ['Liczby, które mnożymy, to…', 'czynniki'], ['W odejmowaniu 9 − 4 liczba 9 to…', 'odjemna'], ['W dzieleniu 12 : 3 liczba 3 to…', 'dzielnik']] as [string, string][]) A('c3', f, b);
  // IV. Figury geometryczne
  for (const [f, b] of [['Odcinek ma…', 'dwa końce'], ['Półprosta ma…', 'jeden koniec (początek)'], ['Prosta ma…', 'nie ma końców'], ['Proste prostopadłe przecinają się pod kątem…', 'prostym (90°)'], ['Proste równoległe…', 'nigdy się nie przecinają'], ['Kąt półpełny ma…', '180°'], ['Kąt pełny ma…', '360°'],
    ['Prostokąt ma wszystkie kąty…', 'proste'], ['Kwadrat to prostokąt, który ma…', 'wszystkie boki równe'], ['Romb ma wszystkie…', 'boki równe'], ['Równoległobok ma…', 'dwie pary boków równoległych'], ['Trapez ma…', 'co najmniej jedną parę boków równoległych'],
    ['Czym różni się koło od okręgu?', 'okrąg to linia, koło to okrąg razem z wnętrzem'], ['Cięciwa to odcinek łączący…', 'dwa punkty okręgu'], ['Najdłuższa cięciwa okręgu to…', 'średnica'], ['Promień koła ma 4 cm. Średnica?', '8 cm'], ['Średnica koła ma 10 cm. Promień?', '5 cm']] as [string, string][]) A('c4', f, b);
  for (const a of [3, 6, 7, 10]) A('c4', `Obwód kwadratu o boku ${a} cm`, `${4 * a} cm`);
  for (const [a, b] of [[4, 2], [6, 3], [8, 5], [10, 4], [12, 7]]) A('c4', `Obwód prostokąta ${a} cm × ${b} cm`, `${2 * (a + b)} cm`);
  A('c4', 'Obwód trójkąta o bokach 3 cm, 4 cm, 5 cm', '12 cm'); A('c4', 'Kwadrat ma obwód 24 cm. Jaki ma bok?', '6 cm');
  // V. Ułamki zwykłe
  for (const [l, m, n] of [[1, 2, 10], [1, 3, 12], [1, 4, 20], [3, 4, 20], [2, 5, 25], [2, 3, 18], [3, 10, 50]]) A('c5', `${l}/${m} z ${n}`, n / m * l);
  for (const [f, b] of [['1/2 godziny = ? min', '30 min'], ['3/4 godziny = ? min', '45 min'], ['1/4 kg = ? dag', '25 dag'], ['1/2 m = ? cm', '50 cm'], ['1/10 zł = ? gr', '10 gr'],
    ['1/2 = ?/6', '3/6'], ['2/3 = ?/9', '6/9'], ['3/4 = ?/8', '6/8'], ['Skróć 4/8', '1/2'], ['Skróć 6/9', '2/3'], ['Skróć 5/10', '1/2'],
    ['7/2 jako liczba mieszana', '3 1/2'], ['9/4 jako liczba mieszana', '2 1/4'], ['2 1/3 jako ułamek niewłaściwy', '7/3'], ['1 3/5 jako ułamek niewłaściwy', '8/5'],
    ['2/7 + 3/7', '5/7'], ['5/9 − 2/9', '3/9'], ['1 − 1/4', '3/4'], ['3/8 + 5/8', '1'], ['Większe: 3/5 czy 3/7?', '3/5'], ['Większe: 2/9 czy 5/9?', '5/9'], ['Ułamek, w którym licznik = mianownik, to…', '1 (całość)']] as [string, string][]) A('c5', f, b);
  // VI. Ułamki dziesiętne
  for (const [f, b] of [['0,7 jako ułamek zwykły', '7/10'], ['0,03 jako ułamek zwykły', '3/100'], ['0,75 jako ułamek zwykły', '3/4'], ['0,2 jako ułamek zwykły', '1/5'], ['1/10 jako ułamek dziesiętny', '0,1'], ['3/100 jako ułamek dziesiętny', '0,03'], ['1/2 jako ułamek dziesiętny', '0,5'], ['1/4 jako ułamek dziesiętny', '0,25'],
    ['0,5 m = ? cm', '50 cm'], ['1,25 m = ? cm', '125 cm'], ['0,3 kg = ? dag', '30 dag'], ['2,5 km = ? m', '2500 m'], ['35 cm = ? m', '0,35 m'], ['1,5 zł = ? gr', '150 gr'], ['0,25 zł = ? gr', '25 gr'],
    ['Większe: 0,5 czy 0,45?', '0,5'], ['Większe: 0,09 czy 0,1?', '0,1'], ['Porównaj 2,30 i 2,3', 'są równe']] as [string, string][]) A('c6', f, b);
  for (const [a, op, b] of [[0.6, '+', 0.4], [1.5, '+', 2.7], [3, '−', 0.2], [0.25, '+', 0.75], [4.2, '·', 10], [3.7, '·', 100], [45, ':', 10], [7, ':', 100], [2.5, '·', 4], [5.6, '−', 1.8]] as [number, string, number][])
    A('c6', `${pl(a)} ${op} ${pl(b)}`, pl(op === '+' ? a + b : op === '−' ? a - b : op === '·' ? a * b : a / b));
  // VII. Pola figur
  for (const [a, b] of [[3, 4], [5, 6], [7, 8], [2, 9], [12, 5], [10, 3]]) A('c7', `Pole prostokąta ${a} cm × ${b} cm`, `${a * b} cm²`);
  for (const a of [4, 6, 10, 9]) A('c7', `Pole kwadratu o boku ${a} cm`, `${a * a} cm²`);
  for (const [f, b] of [['1 cm² = ? mm²', '100 mm²'], ['1 m² = ? dm²', '100 dm²'], ['1 m² = ? cm²', '10 000 cm²'], ['1 a (ar) = ? m²', '100 m²'], ['1 ha = ? a', '100 a'], ['1 ha = ? m²', '10 000 m²'], ['1 km² = ? ha', '100 ha'],
    ['Pole kwadratu o obwodzie 20 cm', '25 cm²'], ['Bok kwadratu o polu 36 cm²', '6 cm'], ['Prostokąt: pole 24 cm², bok 6 cm. Drugi bok?', '4 cm'], ['Ile kratek 1 cm² ma prostokąt 4 cm × 3 cm?', '12']] as [string, string][]) A('c7', f, b);
  // VIII. Prostopadłościany i sześciany
  for (let a = 1; a <= 5; a++) A('c8', `Objętość sześcianu o krawędzi ${a} cm`, `${a ** 3} cm³`);
  for (const [a, b, c] of [[2, 3, 4], [5, 2, 3], [10, 10, 10], [4, 5, 6], [3, 3, 8]]) A('c8', `Objętość prostopadłościanu ${a} × ${b} × ${c} cm`, `${sp(a * b * c)} cm³`);
  for (const a of [2, 3]) A('c8', `Pole powierzchni sześcianu o krawędzi ${a} cm`, `${6 * a * a} cm²`);
  A('c8', 'Pole powierzchni prostopadłościanu 1 × 2 × 3 cm', '22 cm²');
  for (const a of [3, 5]) A('c8', `Suma długości krawędzi sześcianu o krawędzi ${a} cm`, `${12 * a} cm`);
  A('c8', 'Suma krawędzi prostopadłościanu 2 × 3 × 4 cm', '36 cm');
  for (const [f, b] of [['1 dm³ = ? cm³', '1000 cm³'], ['1 m³ = ? dm³', '1000 dm³'], ['1 ml = ? cm³', '1 cm³'], ['1 m³ = ? l', '1000 l'], ['0,5 l = ? ml', '500 ml'], ['Ile ścian ma sześcian?', '6'], ['Ile wierzchołków ma prostopadłościan?', '8'],
    ['Ile krawędzi wychodzi z jednego wierzchołka sześcianu?', '3'], ['Jakimi figurami są ściany sześcianu?', 'kwadratami'], ['Z ilu kwadratów składa się siatka sześcianu?', '6']] as [string, string][]) A('c8', f, b);
  return o;
}

/** po 2 zadania z umiejętności (poziom 1 i 2) – tylko wybór i wpisywanie, bez rysunków */
function fromGenerators(): S[] {
  const out: S[] = []; const orig = Math.random;
  try {
    for (const s of SUBJECTS) for (const d of s.dzialy) for (const l of d.lessons) for (const sk of l.skills) for (const lv of [1, 2] as const) {
      const g = sk.gens.find(x => x.l === lv); if (!g) continue;
      Math.random = seeded(parseInt(h(sk.id + lv), 36)).rnd;
      let q: Question; try { q = g.f(); } catch { continue; }
      if (/<svg|<img|<canvas/i.test(q.html) || (q.type !== 'one' && q.type !== 'num')) continue;
      const front = plain(q.html);
      const back = q.type === 'one' ? plain(q.opts?.[q.fields[0]?.ans] ?? '') : q.fields.length > 3 ? '' : q.fields.map(f => [plain(f.label || ''), String(f.ans), f.unit || ''].filter(Boolean).join(' ')).join('; ');
      if (!front || !back || front.length > 220 || back.length > 160 || /undefined|NaN/.test(front + back)) continue;
      out.push(mk(s.id, d.id, 'basic', front, back));
    }
  } finally { Math.random = orig; }
  return out;
}

export function starterNotes(): S[] {
  const out: S[] = [];
  for (const [ch, f, b] of [...MATH, ...mathFacts()]) out.push(mk('math', 'mat-' + ch, 'basic', f, b));
  for (const [s, d, t] of CLOZE) out.push(mk(s, d, 'cloze', t));
  // angielski: słówka dwustronne + pary
  const VOC: Record<number, [string, string][]> = (english as any).VOC || {};
  for (const [u, words] of Object.entries(VOC)) {
    const deck = 'ang-u' + u;
    for (const [en, pl] of words) out.push(mk('english', deck, 'reverse', en, pl));
    if (words.length >= 4) out.push(mk('english', deck, 'pairs', `Unit ${u} – dopasuj słówka`, '', words.slice(0, 6).map(([en, pl]) => [en, pl] as [string, string])));
  }
  // historia: daty, bogowie
  for (const [list, deck] of [[EV_GR, 'his-r4'], [EV_RZ, 'his-r5'], [EV_ALL, 'his-r1']] as const) for (const e of list) out.push(mk('hist', deck, 'basic', `Kiedy: ${e.t}?`, year(e.y)));
  for (const [g, a] of GODS_GR) out.push(mk('hist', 'his-r4', 'basic', `Grecki bóg/bogini: ${g} – z czym kojarzony?`, a));
  for (const [g, a] of GODS_EG) out.push(mk('hist', 'his-r3', 'basic', `Egipt: kim był(a) ${g}?`, a));
  for (const [gr, rz] of GODS_GR_RZ) out.push(mk('hist', 'his-r5', 'reverse', `${gr} (bóg grecki) – rzymski odpowiednik`, rz));
  out.push(mk('hist', 'his-r5', 'pairs', 'Bogowie greccy i rzymscy', '', GODS_GR_RZ.slice(0, 6)));
  out.push(mk('hist', 'his-r4', 'pairs', 'Bogowie greccy i ich symbole', '', GODS_GR.slice(0, 6)));
  // przyroda
  for (const t of THERMO) out.push(mk('przyroda', 'prz-d3', 'basic', t.q, t.ok));
  for (const t of TRACKS) out.push(mk('przyroda', 'prz-d2', 'basic', plain(t.q), t.ok));
  for (const c of CYCLES) out.push(mk('przyroda', 'prz-d3', 'basic', c.q, c.steps.join(' → ')));
  out.push(...fromGenerators());
  const seen = new Set<string>();
  return out.filter(n => !seen.has(n.id) && !!seen.add(n.id));
}
