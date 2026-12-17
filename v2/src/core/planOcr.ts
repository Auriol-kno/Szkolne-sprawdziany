/* Plan lekcji ze zrzutów ekranu (np. z Librusa, widok „Dzień” albo „Tydzień”).
   Wejście: linie tekstu rozpoznane na zrzucie (iPhone: Apple Vision, w natywnym SchoolTools.readText) –
   tekst + prostokąt we współrzędnych 0..1 (y od góry). Tu nie ma DOM ani sieci: czysta logika, testy w tests/planocr.test.ts.
   Kolejność: parseShot (jeden zrzut) → mergeShots (dni tygodnia) → buildBells (dzwonki i numery lekcji). */

export interface OcrLine { text: string; x: number; y: number; w: number; h: number }
/** lekcja odczytana ze zrzutu: godziny (H:MM), surowy tekst i dopasowany przedmiot */
export interface RawLesson { start: string; end: string; raw: string; subj: string | null; score: number; fromRange: boolean }
export interface ParsedShot { kind: 'day' | 'week' | 'unknown'; day: number | null; days: RawLesson[][] }
export type Known = Record<string, { name: string }>;

/* ---------- tekst ---------- */
export const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l')
  .replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const squash = (s: string) => norm(s).replace(/ /g, '');
/** podobieństwo 0..1 (odległość Levenshteina) */
export function similar(a: string, b: string): number {
  if (a === b) return 1; if (!a || !b) return 0;
  const m = a.length, n = b.length; let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return 1 - prev[n] / Math.max(m, n);
}

/** nazwy z dzienników → id przedmiotu w planie (content/plan.ts PSUBJ) */
export const ALIASES: Record<string, string[]> = {
  mat: ['maths', 'math', 'mathematics', 'matematyka', 'mat'],
  his: ['history', 'historia', 'hist'],
  prz: ['science', 'przyroda'],
  ang: ['english', 'jezyk angielski', 'angielski', 'j angielski', 'j ang'],
  pol: ['polish', 'jezyk polski', 'polski', 'j polski', 'j pol'],
  wf: ['pe', 'wychowanie fizyczne', 'w f', 'wf', 'wych fiz'],
  muz: ['music', 'muzyka'],
  pla: ['art', 'plastyka'],
  inf: ['computing', 'informatyka', 'zajecia komputerowe'],
  rel: ['religia', 'etyka'],
  zpt: ['zpt', 'zajecia praktyczno techniczne', 'technika', 'zajecia techniczne'],
  zdr: ['edukacja zdrowotna'],
  wyc: ['godzina wychowawcza', 'zajecia z wychowawca', 'godz wych', 'wychowawcza'],
  jud: ['judo'],
};
/** wydarzenia z kalendarza dziennika (nie lekcje) */
const EVENT = /\b(sprawdzian\w*|kartkowk\w*|praca klasowa|poprawa|test|wycieczk\w*|zebranie|wywiadowk\w*|odwolan\w*|egzamin\w*|konkurs\w*)\b/;

/** najlepszy przedmiot dla tekstu z kafelka; score ≥ 0.75 = pewne dopasowanie */
export function matchSubject(raw: string, known: Known): { id: string | null; score: number } {
  const t = squash(raw); if (t.length < 2) return { id: null, score: 0 };
  let best: { id: string | null; score: number } = { id: null, score: 0 };
  const consider = (id: string, name: string) => {
    const n = squash(name); if (!n) return;
    let s = t.length < 6 || n.length < 4 ? (t === n ? 1 : 0) : similar(t, n);
    if (n.length >= 4 && t.length >= 6 && (t.startsWith(n) || n.startsWith(t) && t.length >= 4)) s = Math.max(s, 0.9);
    if (s > best.score) best = { id, score: s };
  };
  for (const [id, p] of Object.entries(known)) { consider(id, p.name); for (const a of ALIASES[id] || []) consider(id, a); }
  return best.score >= 0.75 ? best : { id: null, score: best.score };
}
/** „X → Y” (zastępstwo w dzienniku): w stałym planie jest X; ikonki przesunięcia (↑↓) i kropki – precz */
export function cleanTitle(raw: string): string[] {
  const parts = raw.split(/\s*(?:→|➔|➜|->|=>|-»|»|>)\s*/).map(p => p.replace(/^[^\p{L}]+/u, '').replace(/[^\p{L}\p{N})]+$/u, '').trim()).filter(Boolean);
  return parts.length ? parts : [raw.trim()];
}

/* ---------- godziny ---------- */
const RANGE = /(\d{1,2})\s*[:.;,]\s*(\d{2})\s*[-–—~]+\s*(\d{1,2})\s*[:.;,]\s*(\d{2})/;
const CLOCK = /^\s*(\d{1,2})[:.](\d{2})\s*$/;
export const hm = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
export const toMin = (s: string) => { const m = /^(\d{1,2})[:.](\d{2})$/.exec(s.trim()); return m ? +m[1] * 60 + +m[2] : NaN; };
const okTime = (h: number, m: number) => h >= 6 && h <= 20 && m < 60;

/* ---------- dzień tygodnia z nagłówka ---------- */
const WD: [RegExp, number][] = [[/poniedzia|monday/, 0], [/wtor|tuesday/, 1], [/srod|wednesday/, 2], [/czwart|thursday/, 3], [/piat|friday/, 4]];
const MONTHS = ['stycz', 'lut', 'marc', 'kwiet', 'maj', 'czerw', 'lip', 'sierp', 'wrze', 'pazdz', 'listop', 'grud'];
export function dayFromText(lines: OcrLine[]): number | null {
  for (const l of [...lines].sort((a, b) => a.y - b.y)) {
    const t = norm(l.text);
    for (const [re, d] of WD) if (re.test(t)) return d;
    const m = /(\d{1,2}) ([a-z]+) (20\d\d)/.exec(t);
    if (m) { const mi = MONTHS.findIndex(x => m[2].startsWith(x.slice(0, 3)) && (m[2].startsWith(x) || x.startsWith(m[2].slice(0, 4))));
      if (mi >= 0) { const wd = new Date(+m[3], mi, +m[1]).getDay(); if (wd >= 1 && wd <= 5) return wd - 1; } }
  }
  return null;
}

/* ---------- oś czasu (etykiety „10:00”, „10:30” po lewej) → y ↔ minuty ---------- */
function axisOf(lines: OcrLine[]): ((y: number) => number) & { right?: number } | null {
  const pts: [number, number, number][] = [];
  for (const l of lines) {
    if (l.x > 0.2) continue;
    const m = /^\s*(\d{1,2})[:.](\d{2})/.exec(l.text); if (!m || !okTime(+m[1], +m[2]) || RANGE.test(l.text)) continue;
    pts.push([l.y + l.h / 2, +m[1] * 60 + +m[2], l.x + Math.min(l.w, 0.09)]);
  }
  if (pts.length < 2) return null;
  /* Theil–Sen: odporne na pojedyncze błędne etykiety (np. zegar na pasku statusu) */
  const ks: number[] = [];
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) if (Math.abs(pts[j][0] - pts[i][0]) > 0.005) ks.push((pts[j][1] - pts[i][1]) / (pts[j][0] - pts[i][0]));
  const med = (a: number[]) => { const b = [...a].sort((x, y) => x - y); return b.length ? b[b.length >> 1] : NaN; };
  const k = med(ks); if (!(k > 0) || !isFinite(k)) return null;
  const b = med(pts.map(p => p[1] - k * p[0]));
  const good = pts.filter(p => Math.abs(k * p[0] + b - p[1]) < 8); if (good.length < 2) return null;
  const f = ((y: number) => k * y + b) as ((y: number) => number) & { right?: number }; f.right = med(good.map(p => p[2])); return f;
}
/** linie w tym samym rzędzie, tuż obok siebie („10:30” + „- 11:15”) → jedna linia */
function joinRows(lines: OcrLine[]): OcrLine[] {
  const out: OcrLine[] = [];
  for (const l of [...lines].sort((a, b) => a.x - b.x)) {
    const o = out.find(o => Math.abs((o.y + o.h / 2) - (l.y + l.h / 2)) < Math.max(o.h, l.h) * 0.5 && l.x - (o.x + o.w) < Math.max(o.h, l.h) * 1.5 && l.x - (o.x + o.w) > -0.01
      && (RANGE.test(o.text + ' ' + l.text) && !RANGE.test(o.text) && !RANGE.test(l.text)));
    if (o) { o.text += ' ' + l.text; o.w = l.x + l.w - o.x; o.h = Math.max(o.h, l.h); } else out.push({ ...l });
  }
  return out;
}

/* ---------- jeden zrzut ---------- */
export function parseShot(lines: OcrLine[], known: Known): ParsedShot {
  const L = joinRows(lines.filter(l => l.text && l.text.trim()).map(l => ({ ...l, text: l.text.trim() })));
  const day = dayFromText(L), axis = axisOf(L);
  const ranges = L.map(l => ({ l, m: RANGE.exec(l.text) })).filter(r => r.m && okTime(+r.m[1], +r.m[2]) && okTime(+r.m[3], +r.m[4]));
  const titleOf = (raw: string) => {
    const parts = cleanTitle(raw); let best = { raw: parts[0], id: null as string | null, score: 0 };
    for (const p of parts) { const r = matchSubject(p, known); if (r.score > best.score) best = { raw: p, id: r.id, score: r.score }; if (r.id) break; }
    return best;
  };
  if (ranges.length || day != null) {
    /* widok Dzień: kafelek = tytuł nad linią „8:40 - 9:25” */
    const out: RawLesson[] = [], used = new Set<OcrLine>();
    for (const { l, m } of ranges) {
      const start = hm(+m![1] * 60 + +m![2]), end = hm(+m![3] * 60 + +m![4]);
      let raw = l.text.replace(RANGE, '').replace(/^\s*\d{1,2}[:.]\d{2}\s*/, '').trim();   // tytuł w tej samej linii (albo zlepiona etykieta osi)
      if (!/\p{L}{3}/u.test(raw)) {
        const above = L.filter(o => o !== l && !used.has(o) && !RANGE.test(o.text) && o.y < l.y && l.y - o.y < Math.max(0.05, l.h * 3.5)
          && o.x < l.x + Math.max(l.w, 0.3) && o.x + o.w > l.x - 0.05 && /\p{L}{2}/u.test(o.text)).sort((a, b) => b.y - a.y);
        raw = above[0]?.text || ''; if (above[0]) used.add(above[0]);
      }
      const t = titleOf(raw);
      out.push({ start, end, raw: t.raw || raw, subj: t.id, score: t.score, fromRange: true });
    }
    /* kafelki bez odczytanej godziny (np. biały tekst na kolorze) – godzina z osi czasu */
    if (axis) for (const o of L) {
      if (used.has(o) || RANGE.test(o.text) || o.x < 0.1 || EVENT.test(norm(o.text))) continue;
      const t = titleOf(o.text); if (!t.id) continue;
      const at = axis(o.y); if (out.some(r => Math.abs(toMin(r.start) - at) < 25)) continue;
      out.push({ start: hm(Math.round(at)), end: '', raw: t.raw, subj: t.id, score: t.score, fromRange: false });
    }
    out.sort((a, b) => toMin(a.start) - toMin(b.start));
    /* dwa kafelki w tym samym czasie: lekcja z planu wygrywa z wydarzeniem / nieznanym tekstem */
    const lessons = out.filter((r, i) => !(EVENT.test(norm(r.raw)) || (!r.subj && out.some((o, j) => j !== i && o.subj && Math.abs(toMin(o.start) - toMin(r.start)) < 20))));
    const days: RawLesson[][] = [[], [], [], [], []]; if (day != null) days[day] = lessons;
    return { kind: 'day', day, days: day != null ? days : [lessons] };
  }
  if (axis) {
    /* widok Tydzień: kolumny Pn–Nd na prawo od osi, kafelki z nazwami dzielonymi na sylaby („Matema-” „tyka”) */
    const left = Math.max(0.08, axis.right || 0) + 0.005, colW = (0.985 - left) / 7;
    const cols: OcrLine[][] = [[], [], [], [], []];
    for (const l of L) {
      if (CLOCK.test(l.text) || l.x + l.w / 2 < left) continue;
      const c = Math.floor((l.x + 0.01 - left) / colW); if (c >= 0 && c < 5) cols[c].push(l);
    }
    const days = cols.map(col => {
      col.sort((a, b) => a.y - b.y);
      const groups: OcrLine[][] = [];
      for (const l of col) { const g = groups[groups.length - 1], p = g?.[g.length - 1];
        if (p && l.y - (p.y + p.h) < Math.max(0.004, Math.min(p.h, l.h) * 0.8)) g.push(l); else groups.push([l]); }
      const out: RawLesson[] = [];
      for (const g of groups) {
        const raw = g.map(x => x.text.trim()).reduce((a, b) => /-$/.test(a) ? a.slice(0, -1) + b : a + ' ' + b, '').trim();
        if (EVENT.test(norm(raw))) continue;
        const parts = cleanTitle(raw); let id: string | null = null, score = 0, used = parts[0];
        for (const p of parts) { const r = matchSubject(p, known); if (r.score > score) { id = r.id; score = r.score; used = p; } if (r.id) break; }
        if (!id) continue;
        const start = hm(Math.round(axis(g[0].y - 0.006)));
        if (!out.some(o => Math.abs(toMin(o.start) - toMin(start)) < 20)) out.push({ start, end: '', raw: used, subj: id, score, fromRange: false });
      }
      return out;
    });
    return { kind: 'week', day: null, days };
  }
  return { kind: 'unknown', day, days: [[], [], [], [], []] };
}

/* ---------- dzwonki ---------- */
export interface Bells { hours: string[]; ends: string[]; changed: boolean; num: (start: string) => number }
/** dzwonki z odczytanych godzin. Jeśli każda godzina startu jest już w obecnych dzwonkach – numeracja zostaje
    (zmieniają się tylko końce lekcji); inaczej nowa numeracja od 1 (lekcja 0 przed pierwszą). Szacunki z osi przyklejają się do najbliższego dzwonka. */
export function buildBells(days: RawLesson[][], hours: string[], ends: string[]): Bells {
  const exact = new Map<number, Map<number, number>>();
  for (const d of days) for (const r of d) if (r.fromRange) { const s = toMin(r.start), e = toMin(r.end); if (!exact.has(s)) exact.set(s, new Map()); if (e > s) exact.get(s)!.set(e, (exact.get(s)!.get(e) || 0) + 1); }
  const cur = hours.map(toMin);
  const starts = [...exact.keys()].sort((a, b) => a - b);
  const keep = starts.length > 0 && starts.every(s => cur.includes(s));
  let H = hours.slice(), E = ends.slice();
  const endOf = (s: number) => { const m = exact.get(s); if (!m || !m.size) return s + 45; return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0][0]; };
  if (keep) { for (const s of starts) E[cur.indexOf(s)] = hm(endOf(s)); }
  else if (starts.length) {
    const list = starts.slice(0, 9), len = endOf(list[0]) - list[0] || 45;
    H = Array(10).fill(''); E = Array(10).fill('');
    list.forEach((s, i) => { H[i + 1] = hm(s); E[i + 1] = hm(endOf(s)); });
    H[0] = hm(list[0] - len - 10); E[0] = hm(list[0] - 10);
    for (let i = list.length + 1; i < 10; i++) { const s = toMin(E[i - 1]) + 10; H[i] = hm(s); E[i] = hm(s + len); }
  }
  const HM = H.map(toMin);
  const num = (start: string) => {
    const s = toMin(start); let bi = -1, bd = Infinity;
    HM.forEach((h, i) => { const d = Math.abs(h - s); if (d < bd) { bd = d; bi = i; } });
    return bd <= 25 ? bi : -1;
  };
  return { hours: H, ends: E, changed: !keep && starts.length > 0, num };
}

/** zrzuty → dni tygodnia. pick: null = dzień z nagłówka zrzutu, 0–4 = wybrany przez użytkownika dzień, 5 = widok tygodnia.
    Widok „Dzień” ma pierwszeństwo przed widokiem „Tydzień”. */
export function mergeShots(shots: { shot: ParsedShot; pick: number | null }[]): { days: (RawLesson[] | null)[]; unassigned: number } {
  const days: (RawLesson[] | null)[] = [null, null, null, null, null]; let unassigned = 0;
  for (const { shot } of shots) if (shot.kind === 'week') shot.days.forEach((d, i) => { if (d.length) days[i] = d; });
  for (const { shot, pick } of shots) {
    if (shot.kind !== 'day') continue;
    const d = pick != null && pick < 5 ? pick : shot.day;
    if (d == null) { unassigned++; continue; }
    days[d] = shot.days.flat();
  }
  return { days, unassigned };
}
