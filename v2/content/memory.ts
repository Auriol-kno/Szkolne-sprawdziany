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

export const STARTER_VERSION = 1;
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
  for (const [ch, f, b] of MATH) out.push(mk('math', 'mat-' + ch, 'basic', f, b));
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
  return out;
}
