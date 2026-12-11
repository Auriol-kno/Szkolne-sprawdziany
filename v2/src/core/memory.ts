/* Akademia pamięci – fiszki z powtórkami FSRS. Wszystko lokalnie (localStorage 'sprawdziany-memory-v2').
   Notatka (Note) = treść; karta (Card) = jedna strona/luka/zasłona notatki z własnym harmonogramem.
   Stary klucz 'sprawdziany-memory-v1' zostaje nietknięty (jednorazowa migracja). */
import { review, newState, cardR, dayStart, DEFAULT_PARAMS, type FState, type Rating, type FParams } from './fsrs';
import { kv } from '../infra/storage';
export type { Rating } from './fsrs';

/** cztery przedmioty z treścią + własne przedmioty użytkownika (id „c-…”) */
export type SubjId = 'math' | 'hist' | 'przyroda' | 'english' | 'polski' | `c-${string}`;
export const BASE_SUBJ: SubjId[] = ['math', 'english', 'hist', 'przyroda', 'polski'];
export const SUBJ_IDS: SubjId[] = [...BASE_SUBJ];
/** rejestruje własne przedmioty (przed wczytaniem fiszek) */
export function setCustomSubjects(ids: string[]) { SUBJ_IDS.splice(0, SUBJ_IDS.length, ...BASE_SUBJ, ...ids.filter(i => /^c-/.test(i)) as SubjId[]); }
export type NoteType = 'basic' | 'reverse' | 'cloze' | 'image' | 'pairs';
export type NoteSrc = 'starter' | 'user' | 'mistake' | 'import';
export interface Mask { x: number; y: number; w: number; h: number }
export interface Note {
  id: string; subject: SubjId; deck: string; type: NoteType; front: string; back: string;
  img?: string; masks?: Mask[]; pairs?: [string, string][]; src: NoteSrc; created: number;
}
export interface Card { id: string; note: string; ord: number; f: FState }
export interface DayStat { n: number; ok: number; nw: number; xp: number; ms: number; subj: SubjId[] }
export interface LogE { t: number; c: string; r: Rating; st: number; s: SubjId }
export interface MemSettings { newPerDay: number; maxReviews: number; hand: boolean }
export interface Mem {
  v: 2; notes: Note[]; cards: Card[]; log: LogE[]; days: Record<string, DayStat>;
  xp: number; ach: Record<string, number>; cnt: Record<string, number>;
  /** usunięte karty startowe (nie wracają przy aktualizacji) */ del: string[];
  starter: number; set: MemSettings;
}
export const KEY = 'sprawdziany-memory-v2';
export const OLD_KEY = 'sprawdziany-memory-v1';
const LOG_MAX = 4000;
const DAY = 86_400_000;
export const PARAMS: FParams = DEFAULT_PARAMS;

/* ---------- tekst ---------- */
export const ymdOf = (t: number) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const ENT: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: ' ', minus: '−', times: '×', divide: ':', ndash: '–', mdash: '—', hellip: '…' };
/** HTML → zwykły tekst (bez DOM, działa też w testach) */
export function plain(html: string): string {
  return String(html).replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, ' ').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')
    .replace(/&(#?\w+);/g, (m, e) => ENT[e] ?? (e[0] === '#' ? String.fromCharCode(+e.slice(1)) : m)).replace(/\s+/g, ' ').trim();
}
/** klucz do wykrywania duplikatów: bez wielkości liter, interpunkcji końcowej i nadmiarowych spacji */
export const norm = (s: string) => plain(s).toLowerCase().replace(/\brok\b/g, 'r').replace(/[\s.,;:!?…'"„”()–—-]+/g, ' ').trim();
const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
export const noteKey = (n: Pick<Note, 'subject' | 'type' | 'front' | 'back' | 'pairs' | 'img'>) =>
  n.subject + '|' + norm(n.front) + '|' + (n.type === 'pairs' ? (n.pairs || []).map(p => norm(p[0]) + '=' + norm(p[1])).sort().join(';') : n.type === 'image' ? hash(n.img || '') : norm(n.back));

/* ---------- luki: [odpowiedź] albo {{c1::odpowiedź}} ---------- */
const CZ = /\{\{c(\d+)::([\s\S]*?)(?:::([\s\S]*?))?\}\}|\[([^\]\n]+)\]/g;
export function clozeGroups(text: string): string[] {
  const out: string[] = []; let i = 0;
  for (const m of text.matchAll(CZ)) { const k = m[1] ? 'c' + m[1] : 'b' + i++; if (!out.includes(k)) out.push(k); }
  return out;
}
/** tekst z luką nr ord (pozostałe luki odkryte); escape – funkcja escapująca tekst */
export function clozeRender(text: string, ord: number, reveal: boolean, escape: (s: string) => string): string {
  const groups = clozeGroups(text), want = groups[ord]; let i = 0, last = 0, out = '';
  for (const m of text.matchAll(CZ)) {
    out += escape(text.slice(last, m.index)); last = m.index! + m[0].length;
    const k = m[1] ? 'c' + m[1] : 'b' + i++, ans = m[2] ?? m[4], hint = m[3];
    out += k !== want ? escape(ans) : reveal ? `<b class="cz on">${escape(ans)}</b>` : `<span class="cz">${hint ? escape(hint) : '…'}</span>`;
  }
  return out + escape(text.slice(last));
}
export const clozeAnswers = (text: string, ord: number) => { const want = clozeGroups(text)[ord]; let i = 0; const a: string[] = []; for (const m of text.matchAll(CZ)) { const k = m[1] ? 'c' + m[1] : 'b' + i++; if (k === want) a.push(m[2] ?? m[4]); } return a.join(', '); };

/** liczba kart danej notatki */
export function ords(n: Note): number {
  if (n.type === 'reverse') return 2;
  if (n.type === 'cloze') return Math.max(1, clozeGroups(n.front).length);
  if (n.type === 'image') return Math.max(1, (n.masks || []).length);
  return 1;
}
/** walidacja notatki – zwraca komunikat błędu albo '' */
export function noteError(n: Partial<Note>): string {
  if (!n.subject || !SUBJ_IDS.includes(n.subject)) return 'Wybierz przedmiot.';
  if (n.type === 'cloze') return clozeGroups(n.front || '').length ? '' : 'Zaznacz lukę nawiasem kwadratowym, np. „Stolicą Polski jest [Warszawa]”.';
  if (n.type === 'image') return !n.img ? 'Dodaj obrazek.' : !(n.masks || []).length ? 'Zasłoń przynajmniej jeden fragment obrazka (przeciągnij palcem po obrazku).' : '';
  if (n.type === 'pairs') return (n.pairs || []).filter(p => p[0].trim() && p[1].trim()).length < 2 ? 'Wpisz co najmniej 2 pary.' : '';
  return !(n.front || '').trim() ? 'Uzupełnij pytanie.' : !(n.back || '').trim() ? 'Uzupełnij odpowiedź.' : '';
}

/* ---------- zapis ---------- */
const blank = (): Mem => ({ v: 2, notes: [], cards: [], log: [], days: {}, xp: 0, ach: {}, cnt: {}, del: [], starter: 0, set: { newPerDay: 10, maxReviews: 60, hand: false } });
const isSubj = (s: unknown): s is SubjId => SUBJ_IDS.includes(s as SubjId);
function sane(m: any): Mem | null {
  if (!m || m.v !== 2 || !Array.isArray(m.notes) || !Array.isArray(m.cards)) return null;
  const b = blank();
  const notes: Note[] = m.notes.filter((n: any) => n && typeof n.id === 'string' && isSubj(n.subject) && typeof n.front === 'string' && typeof n.back === 'string');
  const ids = new Set(notes.map(n => n.id));
  const cards: Card[] = m.cards.filter((c: any) => c && ids.has(c.note) && c.f && Number.isFinite(c.f.due) && Number.isFinite(c.f.stab));
  return { ...b, ...m, notes, cards, log: Array.isArray(m.log) ? m.log : [], days: m.days || {}, ach: m.ach || {}, cnt: m.cnt || {}, del: Array.isArray(m.del) ? m.del : [], set: { ...b.set, ...(m.set || {}) }, xp: +m.xp || 0 };
}
/** działy fiszek startowych z wersji 1 */
const V1_DECKS: Record<string, string> = { 'math-0': 'mat-c1', 'math-1': 'mat-c2', 'math-2': 'mat-c2', 'math-3': 'mat-c1', 'english-0': 'ang-u0', 'english-1': 'ang-u0', 'english-2': 'ang-u2', 'english-3': 'ang-u2',
  'hist-0': 'his-r1', 'hist-1': 'his-r3', 'hist-2': 'his-r5', 'hist-3': 'his-r4', 'przyroda-0': 'prz-d1', 'przyroda-1': 'prz-d3', 'przyroda-2': 'prz-d3', 'przyroda-3': 'prz-d6' };
/** przeniesienie kart z wersji 1 (uproszczony harmonogram) – historia zachowana jako przybliżona stabilność */
export function migrateV1(raw: string | null): Mem {
  const m = blank();
  try {
    const a = raw ? JSON.parse(raw) : null;
    if (Array.isArray(a)) for (const c of a) {
      if (!c || typeof c.id !== 'string' || !isSubj(c.subject) || typeof c.front !== 'string' || typeof c.back !== 'string') continue;
      const src: NoteSrc = c.id.startsWith('mistake-') ? 'mistake' : c.id.startsWith('custom-') ? 'user' : 'starter';
      const note: Note = { id: 'v1-' + c.id, subject: c.subject, deck: V1_DECKS[c.id] || '', type: 'basic', front: c.front, back: c.back, src, created: Date.now() };
      if (m.notes.some(n => noteKey(n) === noteKey(note))) continue;
      const f = newState();
      if (c.reviews > 0) Object.assign(f, { state: 2, stab: Math.max(1, +c.interval || 1), diff: 5, reps: +c.reviews || 1, due: +c.due || 0, last: Math.max(0, (+c.due || Date.now()) - Math.max(1, +c.interval || 1) * DAY) });
      m.notes.push(note); m.cards.push({ id: note.id + ':0', note: note.id, ord: 0, f });
    }
  } catch { /* uszkodzone dane v1 – zaczynamy od zera, klucz v1 zostaje */ }
  return m;
}
let STARTER: (() => Omit<Note, 'created' | 'src'>[]) | null = null;
/** treść startowa (content/memory.ts) – podawana przez aplikację, żeby rdzeń nie zależał od treści */
export const setStarter = (f: () => Omit<Note, 'created' | 'src'>[], version: number) => { STARTER = f; STARTER_VER = version; };
let STARTER_VER = 0;

export function load(): Mem {
  let m: Mem | null = null;
  try { const raw = kv.getItem(KEY); if (raw) m = sane(JSON.parse(raw)); } catch { /* */ }
  let old: string | null = null; try { old = kv.getItem(OLD_KEY); } catch { /* */ }
  if (!m) { m = migrateV1(old); if (old) m.cnt.v1 = 1; }
  else if (!m.cnt.v1 && old) { const o = migrateV1(old), keys = new Set(m.notes.map(noteKey)); for (const n of o.notes) if (!keys.has(noteKey(n)) && !m.notes.some(x => x.id === n.id)) { m.notes.push(n); m.cards.push(...o.cards.filter(c => c.note === n.id)); } m.cnt.v1 = 1; save(m); }
  for (const n of m.notes) if (!n.deck && n.id.startsWith('v1-') && V1_DECKS[n.id.slice(3)]) n.deck = V1_DECKS[n.id.slice(3)];
  if (STARTER && m.starter < STARTER_VER) { addStarter(m, STARTER()); m.starter = STARTER_VER; save(m); }
  return m;
}
export function save(m: Mem): boolean {
  if (m.log.length > LOG_MAX) m.log = m.log.slice(-LOG_MAX);
  try { kv.setItem(KEY, JSON.stringify(m)); return true; } catch { return false; }
}
/** dopisuje brakujące notatki startowe (stałe id; usunięte przez użytkownika nie wracają) */
export function addStarter(m: Mem, list: Omit<Note, 'created' | 'src'>[]): number {
  const have = new Set(m.notes.map(n => n.id)), keys = new Set(m.notes.map(noteKey)), del = new Set(m.del); let k = 0;
  for (const s of list) { const n: Note = { ...s, src: 'starter', created: Date.now() }; if (have.has(n.id) || del.has(n.id) || keys.has(noteKey(n)) || noteError(n)) continue; keys.add(noteKey(n)); m.notes.push(n); syncCards(m, n); k++; }
  return k;
}
/** dopasowuje karty do notatki po edycji (nowe luki/zasłony dostają nowe karty, nadmiarowe znikają) */
export function syncCards(m: Mem, n: Note) {
  const k = ords(n);
  m.cards = m.cards.filter(c => c.note !== n.id || c.ord < k);
  for (let o = 0; o < k; o++) if (!m.cards.some(c => c.note === n.id && c.ord === o)) m.cards.push({ id: n.id + ':' + o, note: n.id, ord: o, f: newState() });
}
/** limity obrazków: każdy obrazek to tekst base64 w danych (i w chmurze) – pilnujemy, żeby baza rodziny nie puchła */
export const IMG_MAX_NOTES = 40;
export const IMG_MAX_CHARS = 160_000;
export const imageCount = (m: Mem) => m.notes.filter(n => n.type === 'image').length;
/** czy można dodać obrazek: nowa fiszka obrazkowa albo zmiana typu na obrazkową */
export function imageLimitError(m: Mem, n: Partial<Note>, prev?: Note): string {
  if (n.type !== 'image') return '';
  if ((!prev || prev.type !== 'image') && imageCount(m) >= IMG_MAX_NOTES) return `Masz już ${IMG_MAX_NOTES} fiszek z obrazkiem – usuń którąś, żeby dodać nową.`;
  if (n.img && n.img !== prev?.img && n.img.length > IMG_MAX_CHARS) return 'Obrazek jest za duży – wybierz mniejszy albo przytnij zdjęcie.';
  return '';
}
export type AddResult = { ok: true; note: Note } | { ok: false; error: string; dup?: Note };
export function addNote(m: Mem, d: Omit<Note, 'id' | 'created'> & { id?: string }): AddResult {
  const n: Note = { ...d, front: d.front.trim().slice(0, 1000), back: d.back.trim().slice(0, 1000), id: d.id || d.src[0] + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), created: Date.now() };
  if (n.pairs) n.pairs = n.pairs.map(p => [p[0].trim().slice(0, 200), p[1].trim().slice(0, 200)] as [string, string]).filter(p => p[0] && p[1]).slice(0, 8);
  const err = noteError(n) || (n.src === 'starter' ? '' : imageLimitError(m, n)); if (err) return { ok: false, error: err };
  const dup = m.notes.find(x => noteKey(x) === noteKey(n)); if (dup) return { ok: false, error: 'Taka fiszka już jest w zestawie.', dup };
  m.notes.push(n); syncCards(m, n); return { ok: true, note: n };
}
export function updateNote(m: Mem, id: string, d: Partial<Note>): AddResult {
  const i = m.notes.findIndex(n => n.id === id); if (i < 0) return { ok: false, error: 'Nie ma takiej fiszki.' };
  const n: Note = { ...m.notes[i], ...d, id };
  if (n.pairs) n.pairs = n.pairs.filter(p => p[0].trim() && p[1].trim()).slice(0, 8);
  const err = noteError(n) || imageLimitError(m, n, m.notes[i]); if (err) return { ok: false, error: err };
  const dup = m.notes.find(x => x.id !== id && noteKey(x) === noteKey(n)); if (dup) return { ok: false, error: 'Taka fiszka już jest w zestawie.', dup };
  m.notes[i] = n; syncCards(m, n); return { ok: true, note: n };
}
export function deleteNote(m: Mem, id: string) {
  const n = m.notes.find(x => x.id === id); if (!n) return;
  if (n.src === 'starter' && !m.del.includes(id)) m.del.push(id);
  m.notes = m.notes.filter(x => x.id !== id); m.cards = m.cards.filter(c => c.note !== id);
}
/** fiszki z błędów (sprawdziany, treningi) – bez duplikatów, maks. 10 naraz */
export function addMistakes(m: Mem, subject: SubjId, deck: string, pairs: [string, string][]): number {
  let k = 0;
  for (const [f, b] of pairs.slice(0, 10)) { const r = addNote(m, { subject, deck, type: 'basic', front: plain(f), back: plain(b), src: 'mistake' }); if (r.ok) k++; else if (r.dup) { const c = m.cards.find(x => x.note === r.dup!.id); if (c && c.f.state === 2 && c.f.due > Date.now()) c.f = { ...c.f, due: dayStart(Date.now(), 1) }; } }
  return k;
}

/* ---------- sprawdziany i plan (wejście z aplikacji) ---------- */
export interface ExamInfo { subj: string; dz: string; date: string }
const examStart = (date: string) => { const [y, mo, d] = date.split('-').map(Number); return new Date(y, mo - 1, d).getTime(); };
/** najbliższy sprawdzian obejmujący notatkę (ten sam dział albo cały przedmiot, gdy działu nie podano) */
export function examFor(n: Note, exams: ExamInfo[], now = Date.now()): ExamInfo | undefined {
  const t = dayStart(now);
  return exams.filter(e => e.subj === n.subject && (!e.dz || !n.deck || e.dz === n.deck) && examStart(e.date) >= t).sort((a, b) => a.date.localeCompare(b.date))[0];
}

/* ---------- ocena odpowiedzi ---------- */
export const XP: Record<Rating, number> = { 1: 2, 2: 4, 3: 6, 4: 6 };
export const levelOf = (xp: number) => { let l = 1; while (xp >= 25 * l * (l + 1)) l++; return { level: l, from: 25 * l * (l - 1), to: 25 * l * (l + 1) }; };
export interface RateOut { xp: number; ach: string[]; again: boolean; card: Card }
export function rate(m: Mem, cardId: string, g: Rating, now = Date.now(), exams: ExamInfo[] = [], ms = 0, extra: { hand?: boolean; pairs?: boolean; exam?: boolean } = {}): RateOut | null {
  const c = m.cards.find(x => x.id === cardId), n = c && m.notes.find(x => x.id === c.note); if (!c || !n) return null;
  const before = c.f.state; let f = review(c.f, g, now, PARAMS);
  // przed sprawdzianem: powtórka najpóźniej dzień wcześniej
  const ex = examFor(n, exams, now);
  if (ex && f.state === 2) { const cap = Math.max(dayStart(now, 1), dayStart(examStart(ex.date), -1)); if (f.due > cap) f = { ...f, due: cap }; }
  c.f = f;
  const day = ymdOf(now), d = m.days[day] || (m.days[day] = { n: 0, ok: 0, nw: 0, xp: 0, ms: 0, subj: [] });
  let xp = XP[g] + (before === 0 ? 2 : 0);
  d.n++; if (g > 1) d.ok++; if (before === 0) d.nw++; d.ms += Math.min(60_000, Math.max(0, ms)); if (!d.subj.includes(n.subject)) d.subj.push(n.subject);
  d.xp += xp; m.xp += xp;
  m.log.push({ t: now, c: c.id, r: g, st: before, s: n.subject });
  if (extra.hand) m.cnt.hand = (m.cnt.hand || 0) + 1;
  if (extra.pairs) m.cnt.pairs = (m.cnt.pairs || 0) + 1;
  if (extra.exam) m.cnt.exam = (m.cnt.exam || 0) + 1;
  const ach = checkAch(m, now);
  return { xp, ach, again: f.due - now < 30 * 60_000, card: c };
}
/** bonus za ukończenie dziennej porcji (raz dziennie) */
export function finishDay(m: Mem, now = Date.now()): number {
  const d = m.days[ymdOf(now)]; if (!d || d.n === 0 || m.cnt['goal-' + ymdOf(now)]) return 0;
  m.cnt['goal-' + ymdOf(now)] = 1; m.cnt.goals = (m.cnt.goals || 0) + 1; d.xp += 15; m.xp += 15; return 15;
}

/* ---------- osiągnięcia ---------- */
export interface Ach { id: string; icon: string; name: string; desc: string; ok: (m: Mem, s: Stats) => boolean }
export const ACHS: Ach[] = [
  { id: 'first', icon: '🌱', name: 'Pierwszy krok', desc: 'Pierwsza powtórka', ok: (_, s) => s.reviews >= 1 },
  { id: 'r100', icon: '💯', name: 'Setka', desc: '100 powtórek', ok: (_, s) => s.reviews >= 100 },
  { id: 'r500', icon: '🏅', name: 'Wytrwały', desc: '500 powtórek', ok: (_, s) => s.reviews >= 500 },
  { id: 'r1000', icon: '🏆', name: 'Mistrz powtórek', desc: '1000 powtórek', ok: (_, s) => s.reviews >= 1000 },
  { id: 's3', icon: '🔥', name: 'Rozgrzewka', desc: '3 dni nauki z rzędu', ok: (_, s) => s.streak >= 3 },
  { id: 's7', icon: '📅', name: 'Cały tydzień', desc: '7 dni nauki z rzędu', ok: (_, s) => s.streak >= 7 },
  { id: 's30', icon: '🌟', name: 'Miesiąc nauki', desc: '30 dni nauki z rzędu', ok: (_, s) => s.streak >= 30 },
  { id: 'd50', icon: '⚡', name: 'Błyskawica', desc: '50 powtórek jednego dnia', ok: (_, s) => s.todayN >= 50 },
  { id: 'own1', icon: '✏️', name: 'Autor', desc: 'Pierwsza własna fiszka', ok: m => m.notes.some(n => n.src === 'user') },
  { id: 'own10', icon: '📚', name: 'Twórca zestawów', desc: '10 własnych fiszek', ok: m => m.notes.filter(n => n.src === 'user').length >= 10 },
  { id: 'img', icon: '🖼️', name: 'Obrazkowy detektyw', desc: 'Fiszka z zasłoniętym obrazkiem', ok: m => m.notes.some(n => n.type === 'image') },
  { id: 'pairs', icon: '🧩', name: 'Para do pary', desc: 'Dopasuj 5 zestawów par', ok: m => (m.cnt.pairs || 0) >= 5 },
  { id: 'hand', icon: '🖊️', name: 'Złote pióro', desc: '20 odpowiedzi napisanych odręcznie', ok: m => (m.cnt.hand || 0) >= 20 },
  { id: 'exam', icon: '🎯', name: 'Gotowy na sprawdzian', desc: '10 powtórek przed sprawdzianem', ok: m => (m.cnt.exam || 0) >= 10 },
  { id: 'all4', icon: '🌈', name: 'Wszechstronny', desc: 'Wszystkie 4 przedmioty jednego dnia', ok: (_, s) => s.todaySubj >= 4 },
  { id: 'm25', icon: '🧠', name: 'Dobra pamięć', desc: '25 opanowanych fiszek', ok: (_, s) => s.mastered >= 25 },
  { id: 'm100', icon: '👑', name: 'Pamięć słonia', desc: '100 opanowanych fiszek', ok: (_, s) => s.mastered >= 100 },
  { id: 'goal5', icon: '✅', name: 'Słowny', desc: '5 razy ukończona dzienna porcja', ok: m => (m.cnt.goals || 0) >= 5 },
];
export function checkAch(m: Mem, now = Date.now()): string[] {
  const s = stats(m, undefined, now), out: string[] = [];
  for (const a of ACHS) if (!m.ach[a.id] && a.ok(m, s)) { m.ach[a.id] = now; out.push(a.id); }
  return out;
}

/* ---------- sesja ---------- */
/** extra: dodatkowa porcja z wybranego zakresu po wyczerpaniu dziennego limitu – nowe fiszki bez limitu dziennego, a gdy ich brak, powtórka na zapas (najsłabiej pamiętane) */
export interface SessionOpts { subject?: SubjId; deck?: string; exam?: ExamInfo; exams?: ExamInfo[]; lessonSoon?: SubjId[]; limit?: number; extra?: boolean }
const noteOf = (m: Mem) => { const map = new Map(m.notes.map(n => [n.id, n])); return (c: Card) => map.get(c.note)!; };
export const newToday = (m: Mem, now = Date.now()) => m.days[ymdOf(now)]?.nw || 0;
/** Kolejka na dziś: karty w nauce → zaległe powtórki → (przed sprawdzianem: słabe karty działu) → nowe (limit dzienny). */
export function buildSession(m: Mem, o: SessionOpts = {}, now = Date.now()): string[] {
  const nt = noteOf(m), exams = o.exams || [];
  const inScope = (c: Card) => { const n = nt(c); return (!o.subject || n.subject === o.subject) && (!o.deck || n.deck === o.deck) && (!o.exam || (n.subject === o.exam.subj && (!o.exam.dz || n.deck === o.exam.dz))); };
  const pool = m.cards.filter(inScope);
  const prio = (c: Card) => { const n = nt(c), ex = examFor(n, exams, now); let p = 0; if (ex) p -= 100 - Math.min(60, Math.round((examStart(ex.date) - now) / DAY)); if (o.lessonSoon?.includes(n.subject)) p -= 20; if (n.src === 'mistake') p -= 5; return p; };
  const endToday = dayStart(now, 1);
  const learning = pool.filter(c => (c.f.state === 1 || c.f.state === 3) && c.f.due < endToday).sort((a, b) => a.f.due - b.f.due);
  // losowa kolejność w obrębie tego samego priorytetu – sesje nie są za każdym razem takie same
  const rk = new Map<string, number>(); const rnd = (c: Card) => { let v = rk.get(c.id); if (v == null) { v = Math.random(); rk.set(c.id, v); } return v; };
  const due = pool.filter(c => c.f.state === 2 && c.f.due <= now).sort((a, b) => prio(a) - prio(b) || Math.round(cardR(a.f, now) * 5) - Math.round(cardR(b.f, now) * 5) || rnd(a) - rnd(b));
  const out = [...learning, ...due];
  if (o.exam) { const at = examStart(o.exam.date); out.push(...pool.filter(c => c.f.state === 2 && c.f.due > now && cardR(c.f, at) < 0.9).sort((a, b) => cardR(a.f, at) - cardR(b.f, at)).slice(0, 20)); }
  const left = o.exam ? 15 : o.extra ? m.set.newPerDay : Math.max(0, m.set.newPerDay - newToday(m, now));
  const seenNotes = new Set(out.map(c => c.note));
  // wprowadzone dziś notatki – rodzeństwo (druga strona, inne luki) czeka do jutra
  const today = dayStart(now); for (const c of m.cards) if (c.f.last >= today) seenNotes.add(c.note);
  const fresh = pool.filter(c => c.f.state === 0).sort((a, b) => prio(a) - prio(b) || rnd(a) - rnd(b));
  // przeplatanie przedmiotów, gdy brak priorytetów
  const picked: Card[] = [];
  for (const c of fresh) { if (picked.length >= left) break; if (seenNotes.has(c.note)) continue; seenNotes.add(c.note); picked.push(c); }
  const res = [...out, ...interleave(picked, c => nt(c).subject)];
  if (o.extra && !res.length) res.push(...pool.filter(c => c.f.state !== 0).sort((a, b) => cardR(a.f, now) - cardR(b.f, now) || rnd(a) - rnd(b)).slice(0, m.set.newPerDay));
  return [...new Set(res.map(c => c.id))].slice(0, o.limit ?? m.set.maxReviews);
}
function interleave<T>(a: T[], key: (x: T) => string): T[] {
  if (a.length < 3) return a; const groups = new Map<string, T[]>(); for (const x of a) { const k = key(x); if (!groups.has(k)) groups.set(k, []); groups.get(k)!.push(x); }
  const gs = [...groups.values()], out: T[] = []; for (let i = 0; out.length < a.length; i++) for (const g of gs) if (g[i]) out.push(g[i]);
  return out;
}

/* ---------- statystyki ---------- */
export interface Stats { total: number; fresh: number; learning: number; young: number; mastered: number; due: number; reviews: number; streak: number; todayN: number; todaySubj: number; retention: number | null; pct: number }
/** opanowanie: utrwalona (stabilność ≥ 21 dni) = 1, w powtórkach = R × stab/21, nowa = 0 */
export function stats(m: Mem, subject?: SubjId, now = Date.now(), deck?: string): Stats {
  const nt = noteOf(m); const cs = m.cards.filter(c => (!subject || nt(c).subject === subject) && (deck == null || nt(c).deck === deck));
  const s: Stats = { total: cs.length, fresh: 0, learning: 0, young: 0, mastered: 0, due: 0, reviews: 0, streak: streak(m, now), todayN: m.days[ymdOf(now)]?.n || 0, todaySubj: m.days[ymdOf(now)]?.subj.length || 0, retention: null, pct: 0 };
  let sum = 0;
  for (const c of cs) {
    const f = c.f; if (f.state === 0) s.fresh++; else if (f.state !== 2) s.learning++; else if (f.stab >= 21) s.mastered++; else s.young++;
    if (f.state !== 0 && f.due <= now) s.due++;
    sum += f.state === 0 ? 0 : f.state === 2 && f.stab >= 21 ? 1 : cardR(f, now) * Math.min(1, f.stab / 21);
  }
  s.pct = cs.length ? Math.round(sum / cs.length * 100) : 0;
  const since = now - 30 * DAY, ids = subject ? new Set(cs.map(c => c.id)) : null;
  const rl = m.log.filter(l => l.t >= since && l.st === 2 && (!ids || ids.has(l.c)));
  s.reviews = subject ? m.log.filter(l => l.s === subject).length : Object.values(m.days).reduce((a, d) => a + d.n, 0);
  if (rl.length) s.retention = Math.round(rl.filter(l => l.r > 1).length / rl.length * 100);
  return s;
}
export function streak(m: Mem, now = Date.now()): number {
  let k = 0, t = now; if (!m.days[ymdOf(t)]?.n) t = dayStart(now, -1);
  while (m.days[ymdOf(t)]?.n) { k++; t = dayStart(t, -1); }
  return k;
}
/** prognoza: liczba kart do powtórki w kolejnych dniach (dzień 0 = dziś, z zaległymi) */
export function forecast(m: Mem, days = 7, now = Date.now()): number[] {
  const out = Array(days).fill(0);
  for (const c of m.cards) { if (c.f.state === 0) continue; const k = Math.max(0, Math.round((dayStart(c.f.due) - dayStart(now)) / DAY)); if (k < days) out[k]++; }
  return out;
}
/** karty do powtórki w dniu ymd (dziś – łącznie z zaległymi) */
export function dueOn(m: Mem, ymd: string, now = Date.now()): number {
  const t = ymdOf(now); if (ymd < t) return 0;
  return m.cards.filter(c => c.f.state !== 0 && (ymd === t ? c.f.due < dayStart(now, 1) : ymdOf(c.f.due) === ymd)).length;
}
/** mapa aktywności: tygodnie (pn–nd) × liczba powtórek */
export function heatmap(m: Mem, weeks = 18, now = Date.now()): { ymd: string; n: number }[][] {
  const d = new Date(dayStart(now)); const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd - (weeks - 1) * 7);
  const out: { ymd: string; n: number }[][] = [];
  for (let w = 0; w < weeks; w++) { const col: { ymd: string; n: number }[] = []; for (let i = 0; i < 7; i++) { const k = ymdOf(d.getTime()); col.push({ ymd: k, n: d.getTime() > now ? -1 : m.days[k]?.n || 0 }); d.setDate(d.getDate() + 1); } out.push(col); }
  return out;
}

/* ---------- CSV / Anki ---------- */
const TYPE_PL: Record<NoteType, string> = { basic: 'zwykła', reverse: 'dwustronna', cloze: 'luki', image: 'obrazek', pairs: 'pary' };
const TYPE_IN: Record<string, NoteType> = { basic: 'basic', 'zwykła': 'basic', 'zwykla': 'basic', podstawowa: 'basic', reverse: 'reverse', 'dwustronna': 'reverse', 'basic (and reversed card)': 'reverse', cloze: 'cloze', luki: 'cloze', pairs: 'pairs', pary: 'pairs' };
const q = (s: string, sep: string) => /["\n\r]/.test(s) || s.includes(sep) ? '"' + s.replace(/"/g, '""') + '"' : s;
export function toCSV(notes: Note[], deckName: (n: Note) => string, subjName: (s: SubjId) => string): { csv: string; skipped: number } {
  const rows = [['typ', 'przedmiot', 'dział', 'przód', 'tył']]; let skipped = 0;
  for (const n of notes) { if (n.type === 'image') { skipped++; continue; } rows.push([TYPE_PL[n.type], subjName(n.subject), deckName(n), n.front, n.type === 'pairs' ? (n.pairs || []).map(p => p[0] + ' = ' + p[1]).join(' | ') : n.back]); }
  return { csv: '﻿' + rows.map(r => r.map(x => q(x, ';')).join(';')).join('\r\n'), skipped };
}
/** Plik tekstowy dla Anki (Plik → Importuj): nagłówki #separator, #notetype, #deck. */
export function toAnki(notes: Note[], deckName: (n: Note) => string, subjName: (s: SubjId) => string): { txt: string; skipped: number } {
  const lines = ['#separator:tab', '#html:true', '#notetype column:1', '#deck column:2', '#tags column:5']; let skipped = 0;
  const h = (s: string) => s.replace(/[\t\r\n]+/g, ' ').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  for (const n of notes) {
    if (n.type === 'image') { skipped++; continue; }
    const deck = ['KlasaUp4', subjName(n.subject), deckName(n)].filter(Boolean).join('::').replace(/\t/g, ' ');
    if (n.type === 'cloze') { let i = 0; const front = n.front.replace(CZ, (_m, c, a, hint, b) => `{{c${c || ++i}::${a ?? b}${hint ? '::' + hint : ''}}}`); lines.push(['Cloze', deck, h(front), h(n.back), 'level4'].join('\t')); }
    else if (n.type === 'pairs') for (const p of n.pairs || []) lines.push(['Basic', deck, h(p[0]), h(p[1]), 'level4 pary'].join('\t'));
    else lines.push([n.type === 'reverse' ? 'Basic (and reversed card)' : 'Basic', deck, h(n.front), h(n.back), 'level4'].join('\t'));
  }
  return { txt: lines.join('\n'), skipped };
}
export function parseCSV(text: string): string[][] {
  text = text.replace(/^﻿/, '');
  const lines = text.split(/\r?\n/).filter(l => l.trim() && !l.startsWith('#'));
  const first = lines[0] || ''; const sep = first.includes('\t') ? '\t' : (first.split(';').length >= first.split(',').length ? ';' : ',');
  const body = text.split(/\r?\n/).filter(l => !l.startsWith('#')).join('\n');
  const rows: string[][] = []; let row: string[] = [], cell = '', inq = false;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (inq) { if (ch === '"') { if (body[i + 1] === '"') { cell += '"'; i++; } else inq = false; } else cell += ch; }
    else if (ch === '"' && cell === '') inq = true;
    else if (ch === sep) { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell); if (row.some(x => x.trim())) rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  row.push(cell); if (row.some(x => x.trim())) rows.push(row);
  return rows;
}
export interface ImportCtx { subject: SubjId; deck: string; subjOf: (name: string) => SubjId | null; deckOf: (s: SubjId, name: string) => string | null }
/** import CSV/Anki-txt: kolumny typ;przedmiot;dział;przód;tył albo przód;tył (wtedy przedmiot i dział z formularza) */
export function importRows(m: Mem, rows: string[][], ctx: ImportCtx): { added: number; dup: number; bad: number } {
  const r = { added: 0, dup: 0, bad: 0 };
  if (!rows.length) return r;
  const head = rows[0].map(x => norm(x));
  const full = head.includes('przód') || head.includes('przod') || head.includes('front') || (head[0] === 'typ' && head.length >= 5);
  for (const row of full ? rows.slice(1) : rows) {
    let type: NoteType = 'basic', subject = ctx.subject, deck = ctx.deck, front: string, back: string;
    if (full || (row.length >= 5 && TYPE_IN[norm(row[0])])) {
      type = TYPE_IN[norm(row[0])] || 'basic'; subject = ctx.subjOf(row[1] || '') || ctx.subject; deck = ctx.deckOf(subject, row[2] || '') ?? (subject === ctx.subject ? ctx.deck : ''); front = row[3] || ''; back = row[4] || '';
    } else if (row.length >= 2) { front = row[0]; back = row[1]; } else { r.bad++; continue; }
    front = plain(front); back = plain(back);
    const pairs = type === 'pairs' ? back.split('|').map(x => x.split('=').map(y => y.trim())).filter(x => x.length === 2) as [string, string][] : undefined;
    if (type === 'cloze') front = front.replace(/\{\{c(\d+)::([\s\S]*?)(?:::[\s\S]*?)?\}\}/g, '{{c$1::$2}}');
    const res = addNote(m, { subject, deck, type, front, back: type === 'pairs' ? '' : back, pairs, src: 'import' });
    if (res.ok) r.added++; else if (res.dup) r.dup++; else r.bad++;
  }
  return r;
}
