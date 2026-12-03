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

export const STARTER_VERSION = 3;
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

/** dodatkowe fiszki z działów matematyki (STARTER_VERSION 3) – wyniki liczone w kodzie */
function mathFacts2(): [string, string, string][] {
  const o: [string, string, string][] = []; const A = (c: string, f: string, b: string | number) => o.push([c, f, String(b)]);
  // I. Liczby i działania
  for (const [a, b] of [[23, 10], [45, 100], [9, 1000], [120, 10], [305, 100], [60, 1000]]) A('c1', `${a} · ${b}`, sp(a * b));
  for (const [a, b] of [[480, 10], [7000, 100], [36000, 1000], [2500, 10], [9000, 100]]) A('c1', `${sp(a)} : ${b}`, sp(a / b));
  for (const [a, b] of [[13, 4], [26, 3], [45, 6], [38, 5], [71, 8], [59, 9], [100, 7], [83, 10]]) A('c1', `${a} : ${b} = ? reszta ?`, `${Math.floor(a / b)} reszta ${a % b}`);
  for (const [a, b] of [[25, 8], [50, 8], [125, 4], [20, 15], [11, 11], [12, 12], [14, 5], [16, 6]]) A('c1', `${a} · ${b}`, a * b);
  for (const n of [13, 14, 15, 20]) A('c1', `Kwadrat liczby ${n}`, n * n);
  for (const n of [6, 10]) A('c1', `Sześcian liczby ${n}`, sp(n ** 3));
  for (const [e, v] of [['3 · 4 + 5 · 6', 42], ['60 : (3 · 4)', 5], ['(15 − 5) · (2 + 3)', 50], ['48 : 6 − 2 · 3', 2], ['4² + 3²', 25], ['10² − 9²', 19], ['2 · 3²', 18], ['(2 · 3)²', 36], ['100 : 10 : 2', 5], ['7 · 8 − 8 · 6', 8]] as [string, number][]) A('c1', `Oblicz: ${e}`, v);
  for (const [a, b] of [[17, 8], [64, 29], [250, 175]]) A('c1', `Liczba o ${b} mniejsza od ${a}`, a - b);
  for (const [a, b] of [[7, 6], [12, 5], [25, 4]]) A('c1', `Liczba ${b} razy większa od ${a}`, a * b);
  for (const [a, b] of [[90, 9], [84, 7], [120, 8]]) A('c1', `Liczba ${b} razy mniejsza od ${a}`, a / b);
  A('c1', 'Liczba parzysta to taka, która…', 'dzieli się przez 2 bez reszty'); A('c1', 'Najmniejsza liczba dwucyfrowa', '10'); A('c1', 'Największa liczba trzycyfrowa', '999');
  A('c1', 'Mnożenie przez 0 daje…', '0'); A('c1', 'Mnożenie przez 1 daje…', 'tę samą liczbę'); A('c1', 'Czy można dzielić przez 0?', 'nie');
  A('c1', 'Zosia ma 24 zł, Ola 3 razy mniej. Ile ma Ola?', '8 zł'); A('c1', 'Kasia ma 15 naklejek, Tomek o 7 więcej. Ile ma Tomek?', '22 naklejki');
  A('c1', '5 zeszytów po 4 zł. Ile razem?', '20 zł'); A('c1', '36 cukierków dzielimy na 4 osoby. Ile dostaje każda?', '9 cukierków');
  // II. Systemy zapisywania liczb, jednostki, kalendarz
  [3, 8, 11, 15, 16, 21, 30, 39, 45, 50, 55, 60, 66, 89, 94, 100, 150, 499, 500, 900, 1500, 1683].forEach((n, i) => i % 2 ? A('c2', `Zapisz rzymskimi: ${n}`, roman(n)) : A('c2', `Liczba rzymska ${roman(n)}`, n));
  for (const n of [2, 3, 5, 6, 11, 13, 16, 20]) A('c2', `Liczba ${n} w systemie dwójkowym`, n.toString(2));
  for (const n of [3, 5, 6, 9, 12, 13, 20, 31]) A('c2', `Liczba dwójkowa ${n.toString(2)} w systemie dziesiątkowym`, n);
  for (const [n, p, w] of [[4528, 10, 'dziesiątek'], [3471, 100, 'setek'], [7650, 1000, 'tysięcy'], [12345, 10, 'dziesiątek'], [96, 10, 'dziesiątek'], [851, 100, 'setek']] as [number, number, string][])
    A('c2', `Zaokrąglij ${sp(n)} do ${w}`, sp(Math.round(n / p) * p));
  for (const [f, b] of [['6 m = ? cm', '600 cm'], ['8 cm = ? mm', '80 mm'], ['3 km 50 m = ? m', '3050 m'], ['1500 m = ? km ? m', '1 km 500 m'], ['45 mm = ? cm ? mm', '4 cm 5 mm'], ['2 m 5 cm = ? cm', '205 cm'],
    ['4 kg = ? dag', '400 dag'], ['70 dag = ? g', '700 g'], ['2500 g = ? kg ? g', '2 kg 500 g'], ['1/2 t = ? kg', '500 kg'], ['3000 kg = ? t', '3 t'],
    ['7 zł 5 gr = ? gr', '705 gr'], ['1000 gr = ? zł', '10 zł'], ['3 h = ? min', '180 min'], ['150 min = ? h ? min', '2 h 30 min'], ['2 min 30 s = ? s', '150 s'], ['pół doby = ? h', '12 h'], ['2 tygodnie = ? dni', '14 dni'],
    ['kwadrans przed 9:00 to godzina…', '8:45'], ['20 minut po 11:50 to godzina…', '12:10'], ['Ile minut od 9:20 do 10:05?', '45 min'], ['Ile godzin od 7:00 do 15:00?', '8 h'],
    ['Ile dni ma marzec?', '31'], ['Ile dni ma czerwiec?', '30'], ['Ile dni ma lipiec?', '31'], ['Ile dni ma sierpień?', '31'], ['Ile dni ma październik?', '31'], ['Ile dni ma maj?', '31'], ['Ile dni ma luty w roku przestępnym?', '29'],
    ['Który miesiąc jest dziewiąty w roku?', 'wrzesień'], ['Wiek XXI to lata…', '2001–2100'], ['Rok 1410 to który wiek?', 'XV wiek'], ['Rok 966 to który wiek?', 'X wiek'], ['Rok 2026 to który wiek?', 'XXI wiek'],
    ['Cyfra jedności w liczbie 7093', '3'], ['Cyfra setek w liczbie 60 812', '8'], ['Zapisz cyframi: sto pięć tysięcy', '105 000'], ['Zapisz cyframi: trzy miliony dwieście tysięcy', '3 200 000'], ['Ile tysięcy to milion?', '1000']] as [string, string][]) A('c2', f, b);
  // III. Działania pisemne
  for (const [a, b] of [[358, 467], [1204, 896], [2750, 3480], [4999, 1], [6085, 2915], [12345, 6789]]) A('c3', `${sp(a)} + ${sp(b)}`, sp(a + b));
  for (const [a, b] of [[502, 178], [1000, 357], [4300, 1850], [7005, 2006], [10000, 4321], [8264, 3975]]) A('c3', `${sp(a)} − ${sp(b)}`, sp(a - b));
  for (const [a, b] of [[124, 3], [215, 4], [306, 7], [48, 25], [36, 15], [125, 12], [409, 6], [23, 41]]) A('c3', `${a} · ${b}`, sp(a * b));
  for (const [a, b] of [[848, 4], [936, 3], [1255, 5], [714, 7], [1296, 6], [2408, 8]]) A('c3', `${sp(a)} : ${b}`, a / b);
  for (const [f, b] of [['W mnożeniu 6 · 7 = 42 liczba 42 to…', 'iloczyn'], ['W dzieleniu 12 : 3 = 4 liczba 12 to…', 'dzielna'], ['W odejmowaniu 9 − 4 = 5 liczba 4 to…', 'odjemnik'], ['W dzieleniu 12 : 3 = 4 liczba 4 to…', 'iloraz'],
    ['Jak sprawdzić dzielenie?', 'mnożeniem: iloraz · dzielnik = dzielna'], ['Jak sprawdzić dodawanie?', 'odejmowaniem: suma − składnik = drugi składnik'], ['Mnożąc pisemnie, liczby zapisujemy…', 'jedną pod drugą, wyrównane do prawej'],
    ['Szacowanie: 398 + 205 to około…', '600'], ['Szacowanie: 49 · 21 to około…', '1000']] as [string, string][]) A('c3', f, b);
  // IV. Figury geometryczne
  for (const [f, b] of [['Kąt ostry ma miarę…', 'mniejszą niż 90°'], ['Kąt rozwarty ma miarę…', 'większą niż 90° i mniejszą niż 180°'], ['Do mierzenia kątów służy…', 'kątomierz'], ['Ile kątów prostych ma prostokąt?', '4'], ['Ile stopni mają razem kąty trójkąta?', '180°'],
    ['Ile stopni mają razem kąty czworokąta?', '360°'], ['Trójkąt prostokątny ma…', 'jeden kąt prosty'], ['Trójkąt równoboczny ma…', 'wszystkie boki równe'], ['Trójkąt równoramienny ma…', 'dwa boki równe (ramiona)'], ['Trójkąt rozwartokątny ma…', 'jeden kąt rozwarty'],
    ['Ile boków ma pięciokąt?', '5'], ['Ile boków ma sześciokąt?', '6'], ['Ile przekątnych ma prostokąt?', '2'], ['Przekątna to odcinek łączący…', 'dwa wierzchołki, które nie leżą na jednym boku'], ['Środek okręgu i dowolny punkt okręgu łączy…', 'promień'],
    ['Do rysowania okręgu służy…', 'cyrkiel'], ['Obwód to…', 'suma długości wszystkich boków'], ['Wskazówki zegara o 3:00 tworzą kąt…', 'prosty (90°)'], ['Wskazówki zegara o 6:00 tworzą kąt…', 'półpełny (180°)']] as [string, string][]) A('c4', f, b);
  for (const a of [5, 8, 12, 15]) A('c4', `Obwód kwadratu o boku ${a} cm`, `${4 * a} cm`);
  for (const [a, b] of [[7, 2], [9, 6], [15, 10], [20, 5]]) A('c4', `Obwód prostokąta ${a} cm × ${b} cm`, `${2 * (a + b)} cm`);
  for (const a of [3, 5, 7]) A('c4', `Obwód trójkąta równobocznego o boku ${a} cm`, `${3 * a} cm`);
  for (const p of [20, 36, 48]) A('c4', `Kwadrat ma obwód ${p} cm. Jaki ma bok?`, `${p / 4} cm`);
  for (const [p, a] of [[20, 6], [30, 10], [26, 8]]) A('c4', `Prostokąt: obwód ${p} cm, jeden bok ${a} cm. Drugi bok?`, `${p / 2 - a} cm`);
  // V. Ułamki zwykłe
  for (const [l, m, n] of [[1, 2, 16], [1, 5, 35], [2, 3, 24], [3, 4, 32], [3, 5, 40], [5, 6, 36], [7, 10, 80], [1, 8, 48]]) A('c5', `${l}/${m} z ${n}`, n / m * l);
  for (const [f, b] of [['1/3 godziny = ? min', '20 min'], ['1/6 godziny = ? min', '10 min'], ['1/4 doby = ? h', '6 h'], ['1/2 roku = ? miesięcy', '6 miesięcy'], ['3/4 m = ? cm', '75 cm'], ['1/5 kg = ? dag', '20 dag'], ['1/4 zł = ? gr', '25 gr'],
    ['1/3 = ?/12', '4/12'], ['3/5 = ?/10', '6/10'], ['5/6 = ?/18', '15/18'], ['Skróć 8/12', '2/3'], ['Skróć 10/15', '2/3'], ['Skróć 12/16', '3/4'], ['Skróć 9/27', '1/3'],
    ['11/3 jako liczba mieszana', '3 2/3'], ['17/5 jako liczba mieszana', '3 2/5'], ['3 1/4 jako ułamek niewłaściwy', '13/4'], ['2 5/6 jako ułamek niewłaściwy', '17/6'],
    ['1/5 + 2/5', '3/5'], ['4/7 + 2/7', '6/7'], ['7/8 − 3/8', '4/8 = 1/2'], ['1 2/5 + 2/5', '1 4/5'], ['2 − 1/3', '1 2/3'], ['3 1/4 − 1 1/4', '2'], ['3 · 2/9', '6/9 = 2/3'], ['4 · 1/4', '1'],
    ['Większe: 4/9 czy 4/7?', '4/7'], ['Większe: 5/8 czy 3/8?', '5/8'], ['Mniejsze: 1/2 czy 1/3?', '1/3'], ['Ułamek właściwy to taki, w którym…', 'licznik jest mniejszy od mianownika'],
    ['Kreska ułamkowa zastępuje znak…', 'dzielenia'], ['3 : 4 jako ułamek', '3/4'], ['Ile to 7 : 7 w postaci ułamka?', '7/7 = 1']] as [string, string][]) A('c5', f, b);
  // VI. Ułamki dziesiętne
  for (const [f, b] of [['0,4 jako ułamek zwykły', '4/10 = 2/5'], ['0,09 jako ułamek zwykły', '9/100'], ['1,5 jako liczba mieszana', '1 1/2'], ['2,25 jako liczba mieszana', '2 1/4'], ['3/4 jako ułamek dziesiętny', '0,75'], ['1/5 jako ułamek dziesiętny', '0,2'], ['7/100 jako ułamek dziesiętny', '0,07'], ['3 3/10 jako ułamek dziesiętny', '3,3'],
    ['Cyfra dziesiątych w liczbie 4,56', '5'], ['Cyfra setnych w liczbie 4,56', '6'], ['0,7 m = ? cm', '70 cm'], ['2,05 m = ? cm', '205 cm'], ['0,5 kg = ? g', '500 g'], ['1,2 kg = ? dag', '120 dag'], ['3,5 km = ? m', '3500 m'], ['8 mm = ? cm', '0,8 cm'], ['250 g = ? kg', '0,25 kg'], ['4 zł 5 gr = ? zł', '4,05 zł'], ['0,75 zł = ? gr', '75 gr'], ['1,5 h = ? min', '90 min'],
    ['Większe: 0,7 czy 0,65?', '0,7'], ['Większe: 3,09 czy 3,1?', '3,1'], ['Mniejsze: 0,05 czy 0,5?', '0,05'], ['Porównaj 1,50 i 1,5', 'są równe'], ['Zaokrąglij 3,46 do części dziesiątych', '3,5'], ['Zaokrąglij 7,82 do jedności', '8']] as [string, string][]) A('c6', f, b);
  for (const [a, op, b] of [[0.3, '+', 0.9], [2.4, '+', 1.6], [5, '−', 0.5], [1.75, '+', 0.25], [6.3, '−', 2.8], [0.45, '·', 10], [1.2, '·', 100], [0.08, '·', 1000], [36, ':', 10], [5.4, ':', 10], [3, ':', 100], [0.5, '·', 6], [1.5, '·', 3], [4.8, ':', 2]] as [number, string, number][])
    A('c6', `${pl(a)} ${op} ${pl(b)}`, pl(op === '+' ? a + b : op === '−' ? a - b : op === '·' ? a * b : a / b));
  // VII. Pola figur
  for (const [a, b] of [[4, 7], [6, 9], [11, 3], [8, 8], [15, 4], [20, 6], [9, 12]]) A('c7', `Pole prostokąta ${a} cm × ${b} cm`, `${a * b} cm²`);
  for (const a of [3, 7, 8, 11, 12, 20]) A('c7', `Pole kwadratu o boku ${a} cm`, `${a * a} cm²`);
  for (const [P, a] of [[30, 5], [48, 8], [56, 7], [72, 9]]) A('c7', `Prostokąt: pole ${P} cm², bok ${a} cm. Drugi bok?`, `${P / a} cm`);
  for (const P of [16, 49, 64, 81, 100]) A('c7', `Bok kwadratu o polu ${P} cm²`, `${Math.sqrt(P)} cm`);
  for (const p of [12, 28, 40]) A('c7', `Pole kwadratu o obwodzie ${p} cm`, `${(p / 4) ** 2} cm²`);
  for (const [f, b] of [['1 dm² = ? cm²', '100 cm²'], ['3 m² = ? dm²', '300 dm²'], ['5 cm² = ? mm²', '500 mm²'], ['2 a = ? m²', '200 m²'], ['3 ha = ? a', '300 a'], ['500 m² = ? a', '5 a'], ['20 000 m² = ? ha', '2 ha'],
    ['Pole mierzymy w jednostkach…', 'kwadratowych (np. cm², m²)'], ['Pole a obwód: w czym mierzymy obwód?', 'w jednostkach długości (np. cm)'], ['Działka 20 m × 50 m ma pole…', '1000 m² = 10 a'], ['Pokój 4 m × 5 m ma pole…', '20 m²'],
    ['Figura z 2 prostokątów 3 × 4 cm i 2 × 5 cm ma pole…', '22 cm²'], ['Pole kratki 1 cm × 1 cm', '1 cm²'], ['Pole trójkąta, który jest połową prostokąta 6 cm × 4 cm', '12 cm²']] as [string, string][]) A('c7', f, b);
  // VIII. Prostopadłościany i sześciany
  for (const a of [6, 10]) A('c8', `Objętość sześcianu o krawędzi ${a} cm`, `${sp(a ** 3)} cm³`);
  for (const [a, b, c] of [[2, 2, 5], [3, 4, 5], [6, 2, 2], [5, 5, 4], [10, 2, 3], [7, 3, 2]]) A('c8', `Objętość prostopadłościanu ${a} × ${b} × ${c} cm`, `${a * b * c} cm³`);
  for (const a of [1, 4, 5, 10]) A('c8', `Pole powierzchni sześcianu o krawędzi ${a} cm`, `${6 * a * a} cm²`);
  for (const [a, b, c] of [[2, 3, 4], [1, 1, 5], [2, 2, 3]]) A('c8', `Pole powierzchni prostopadłościanu ${a} × ${b} × ${c} cm`, `${2 * (a * b + a * c + b * c)} cm²`);
  for (const a of [2, 4, 10]) A('c8', `Suma długości krawędzi sześcianu o krawędzi ${a} cm`, `${12 * a} cm`);
  for (const [a, b, c] of [[1, 2, 3], [3, 4, 5], [5, 5, 10]]) A('c8', `Suma krawędzi prostopadłościanu ${a} × ${b} × ${c} cm`, `${4 * (a + b + c)} cm`);
  for (const [f, b] of [['Ile krawędzi ma sześcian?', '12'], ['Ile ścian prostopadłościanu jest prostokątami?', 'wszystkie 6 (mogą być też kwadratami)'], ['Ile par ścian równoległych ma prostopadłościan?', '3'], ['Sześcian to prostopadłościan, którego…', 'wszystkie krawędzie są równe'],
    ['Krawędzie wychodzące z jednego wierzchołka to…', 'długość, szerokość i wysokość'], ['Siatka prostopadłościanu składa się z…', '6 prostokątów'], ['2 l = ? ml', '2000 ml'], ['250 ml = ? l', '0,25 l'], ['1 l = ? dm³', '1 dm³'], ['3000 cm³ = ? l', '3 l'],
    ['Akwarium 50 cm × 20 cm × 30 cm ma objętość…', '30 000 cm³ = 30 l'], ['Ile sześcianów 1 cm³ zmieści się w sześcianie 2 cm × 2 cm × 2 cm?', '8'], ['Ile sześcianów 1 cm³ zmieści się w sześcianie 3 cm × 3 cm × 3 cm?', '27'], ['Objętość mierzymy w jednostkach…', 'sześciennych (np. cm³) lub w litrach']] as [string, string][]) A('c8', f, b);
  return o;
}
/** pary do dopasowania i luki z matematyki (STARTER_VERSION 3) */
const MATH_PAIRS: [string, string, [string, string][]][] = [
  ['c1', 'Nazwy wyników działań', [['dodawanie', 'suma'], ['odejmowanie', 'różnica'], ['mnożenie', 'iloczyn'], ['dzielenie', 'iloraz']]],
  ['c2', 'Liczby rzymskie', [['I', '1'], ['V', '5'], ['X', '10'], ['L', '50'], ['C', '100'], ['D', '500'], ['M', '1000']]],
  ['c2', 'Jednostki długości', [['1 km', '1000 m'], ['1 m', '100 cm'], ['1 dm', '10 cm'], ['1 cm', '10 mm']]],
  ['c2', 'Jednostki masy', [['1 t', '1000 kg'], ['1 kg', '100 dag'], ['1 dag', '10 g'], ['1 kg', '1000 g']]],
  ['c4', 'Rodzaje kątów', [['ostry', 'mniej niż 90°'], ['prosty', '90°'], ['rozwarty', 'od 90° do 180°'], ['półpełny', '180°'], ['pełny', '360°']]],
  ['c5', 'Ułamki i części godziny', [['1/2 h', '30 min'], ['1/4 h', '15 min'], ['3/4 h', '45 min'], ['1/3 h', '20 min'], ['1/6 h', '10 min']]],
  ['c6', 'Ułamki zwykłe i dziesiętne', [['1/2', '0,5'], ['1/4', '0,25'], ['3/4', '0,75'], ['1/5', '0,2'], ['1/10', '0,1'], ['1/100', '0,01']]],
  ['c7', 'Jednostki pola', [['1 cm²', '100 mm²'], ['1 m²', '100 dm²'], ['1 a', '100 m²'], ['1 ha', '100 a']]],
  ['c8', 'Jednostki objętości', [['1 l', '1 dm³'], ['1 ml', '1 cm³'], ['1 m³', '1000 l'], ['1 dm³', '1000 cm³']]],
];
const MATH_CLOZE: [string, string][] = [
  ['c1', 'W działaniu bez nawiasów najpierw wykonujemy [mnożenie] i [dzielenie], a potem dodawanie i odejmowanie.'],
  ['c3', 'Liczba, którą dzielimy, to [dzielna], a liczba, przez którą dzielimy, to [dzielnik].'],
  ['c4', 'Średnica koła jest [dwa] razy dłuższa od promienia.'],
  ['c6', 'W liczbie 3,47 cyfra 4 oznacza [dziesiąte], a cyfra 7 oznacza [setne].'],
  ['c7', 'Pole prostokąta to [długość] razy [szerokość].'],
  ['c8', 'Objętość prostopadłościanu to [długość] · [szerokość] · [wysokość].'],
];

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
  for (const [ch, f, b] of [...MATH, ...mathFacts(), ...mathFacts2()]) out.push(mk('math', 'mat-' + ch, 'basic', f, b));
  for (const [ch, t, p] of MATH_PAIRS) out.push(mk('math', 'mat-' + ch, 'pairs', t, '', p));
  for (const [ch, t] of MATH_CLOZE) out.push(mk('math', 'mat-' + ch, 'cloze', t));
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
