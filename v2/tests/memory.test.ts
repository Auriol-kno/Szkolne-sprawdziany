import { test, expect, beforeEach } from 'bun:test';
import { review, newState, retrievability, interval, dayStart, cardR, type FState } from '../src/core/fsrs';
import { IMG_MAX_NOTES, IMG_MAX_CHARS, addNote, updateNote, deleteNote, addMistakes, addStarter, buildSession, rate, stats, migrateV1, clozeGroups, clozeRender, parseCSV, importRows, toCSV, toAnki, noteError, heatmap, forecast, levelOf, examFor, load, save, KEY, OLD_KEY, type Mem } from '../src/core/memory';
import { starterNotes } from '../content/memory';

const mem: Record<string, string> = {};
(globalThis as any).localStorage = { getItem: (k: string) => mem[k] ?? null, setItem: (k: string, v: string) => { mem[k] = v; }, removeItem: (k: string) => { delete mem[k]; }, key: (i: number) => Object.keys(mem)[i], get length() { return Object.keys(mem).length; } };
const blank = (): Mem => migrateV1(null);
const T = new Date(2026, 11, 1, 16, 0).getTime(), D = 864e5;
const esc = (s: string) => s;

test('FSRS: nowa karta – cztery oceny dają rosnące terminy', () => {
  const s = [1, 2, 3, 4].map(g => review(newState(), g as any, T));
  expect(s[0].due).toBe(T + 60_000); expect(s[1].due).toBe(T + 300_000); expect(s[2].due).toBe(T + 600_000);
  expect(s[3].state).toBe(2); expect(s[3].due).toBeGreaterThanOrEqual(dayStart(T, 1));
  expect(s[0].diff).toBeGreaterThan(s[3].diff); expect(s[3].stab).toBeCloseTo(15.69105, 3);
});
test('FSRS: wzory – retrievability i odstęp przy 90%', () => {
  expect(retrievability(0, 5)).toBe(1); expect(retrievability(10, 10)).toBeCloseTo(0.9, 5); expect(interval(10)).toBe(10); expect(interval(5000)).toBe(365);
});
test('FSRS: powtórka – Trudne < Umiem < Bardzo łatwe, błąd → ponowna nauka', () => {
  let c: FState = review(newState(), 3, T); c = review(c, 3, T + 600_000); expect(c.state).toBe(2);
  const at = c.due + 2 * D; const [h, g, e] = [2, 3, 4].map(x => review(c, x as any, at));
  expect(h.due).toBeLessThan(g.due); expect(g.due).toBeLessThan(e.due); expect(g.stab).toBeGreaterThan(c.stab);
  const f = review(c, 1, at); expect(f.state).toBe(3); expect(f.lapses).toBe(1); expect(f.stab).toBeLessThan(c.stab);
  expect(cardR(g, g.due)).toBeGreaterThan(0.85);
});
test('FSRS: kolejne poprawne odpowiedzi wydłużają odstępy', () => {
  let c = review(newState(), 3, T), t = T + 600_000; c = review(c, 3, t); const ivls: number[] = [];
  for (let i = 0; i < 5; i++) { t = c.due + 3_600_000; const n = review(c, 3, t); ivls.push(Math.round((n.due - dayStart(t)) / D)); c = n; }
  for (let i = 1; i < ivls.length; i++) expect(ivls[i]).toBeGreaterThan(ivls[i - 1]);
});
test('fiszki: dodawanie, duplikaty, edycja, usuwanie', () => {
  const m = blank();
  expect(addNote(m, { subject: 'math', deck: 'mat-c1', type: 'basic', front: '2+2', back: '4', src: 'user' }).ok).toBe(true);
  const d = addNote(m, { subject: 'math', deck: 'mat-c2', type: 'basic', front: ' 2+2 ', back: '4.', src: 'user' }); expect(d.ok).toBe(false);
  const r = addNote(m, { subject: 'english', deck: 'ang-u0', type: 'reverse', front: 'dog', back: 'pies', src: 'user' }); expect(m.cards.filter(c => c.note === (r as any).note.id).length).toBe(2);
  const z = addNote(m, { subject: 'hist', deck: '', type: 'cloze', front: 'Rzym założono w [753] r. p.n.e. nad [Tybrem].', back: '', src: 'user' }) as any;
  expect(m.cards.filter(c => c.note === z.note.id).length).toBe(2);
  updateNote(m, z.note.id, { front: 'Rzym założono w [753] r. p.n.e.' }); expect(m.cards.filter(c => c.note === z.note.id).length).toBe(1);
  deleteNote(m, z.note.id); expect(m.notes.some(n => n.id === z.note.id)).toBe(false); expect(m.cards.some(c => c.note === z.note.id)).toBe(false);
  expect(noteError({ subject: 'math', type: 'image', front: '', back: '', masks: [] })).not.toBe('');
  expect(noteError({ subject: 'math', type: 'pairs', front: '', back: '', pairs: [['a', 'b']] })).not.toBe('');
});
test('luki: grupy i wyświetlanie', () => {
  expect(clozeGroups('a [b] c {{c1::d}} {{c1::e}}')).toEqual(['b0', 'c1']);
  expect(clozeRender('Stolica: [Warszawa].', 0, false, esc)).toContain('…'); expect(clozeRender('Stolica: [Warszawa].', 0, true, esc)).toContain('Warszawa');
});
test('błędy ze sprawdzianu → fiszki bez duplikatów', () => {
  const m = blank(); expect(addMistakes(m, 'hist', 'his-r1', [['Ile lat ma wiek?', '100'], ['Ile lat ma wiek?', '100']])).toBe(1);
  expect(addMistakes(m, 'hist', 'his-r1', [['Ile lat ma wiek?', '100']])).toBe(0); expect(m.notes[0].src).toBe('mistake'); expect(m.notes[0].deck).toBe('his-r1');
});
test('sesja: limit nowych, kolejność sprawdzianu, rodzeństwo czeka', () => {
  const m = blank(); addStarter(m, starterNotes()); m.set.newPerDay = 10;
  const q = buildSession(m, {}, T); expect(q.length).toBe(10);
  const notes = q.map(id => m.cards.find(c => c.id === id)!.note); expect(new Set(notes).size).toBe(notes.length);
  const ex = { subj: 'hist', dz: 'his-r4', date: '2026-12-04' };
  const qe = buildSession(m, { exams: [ex] }, T); const first = m.notes.find(n => n.id === m.cards.find(c => c.id === qe[0])!.note)!;
  expect(first.deck).toBe('his-r4');
  const qx = buildSession(m, { exam: ex, exams: [ex] }, T); expect(qx.every(id => m.notes.find(n => n.id === m.cards.find(c => c.id === id)!.note)!.deck === 'his-r4')).toBe(true);
});
test('ocena: XP, historia, powtórka najpóźniej dzień przed sprawdzianem', () => {
  const m = blank(); const r = addNote(m, { subject: 'hist', deck: 'his-r4', type: 'basic', front: 'Maraton', back: '490 p.n.e.', src: 'user' }) as any;
  const id = m.cards.find(c => c.note === r.note.id)!.id; const ex = [{ subj: 'hist', dz: 'his-r4', date: '2026-12-03' }];
  const o = rate(m, id, 4, T, ex)!; expect(o.xp).toBeGreaterThan(0); expect(m.log.length).toBe(1);
  expect(m.cards[0].f.due).toBeLessThanOrEqual(new Date(2026, 11, 2).getTime());
  expect(m.ach.first).toBeTruthy(); expect(stats(m, 'hist', T).reviews).toBe(1);
  expect(examFor(r.note, ex, T)?.date).toBe('2026-12-03');
  expect(levelOf(0).level).toBe(1); expect(levelOf(50).level).toBe(2);
});
test('statystyki: mapa aktywności i prognoza', () => {
  const m = blank(); m.days['2026-12-01'] = { n: 12, ok: 10, nw: 2, xp: 50, ms: 0, subj: ['math'] };
  const h = heatmap(m, 4, T); expect(h.length).toBe(4); expect(h.flat().find(d => d.ymd === '2026-12-01')?.n).toBe(12);
  expect(forecast(m, 7, T).length).toBe(7);
});
test('CSV i Anki: eksport → import bez utraty i bez duplikatów', () => {
  const m = blank(); addNote(m, { subject: 'english', deck: 'ang-u1', type: 'reverse', front: 'mum; "mama"', back: 'mama', src: 'user' });
  addNote(m, { subject: 'przyroda', deck: '', type: 'pairs', front: 'Stany', back: '', pairs: [['lód', 'stały'], ['para', 'gazowy']], src: 'user' });
  const dn = (n: any) => n.deck || 'Ogólne', sn = (s: string) => s;
  const { csv } = toCSV(m.notes, dn, sn as any); const rows = parseCSV(csv); expect(rows[1][3]).toBe('mum; "mama"');
  const m2 = blank(); const ctx = { subject: 'math' as const, deck: '', subjOf: (x: string) => (['math', 'english', 'hist', 'przyroda'].includes(x) ? x : null) as any, deckOf: (_s: any, x: string) => x === 'Ogólne' ? '' : x };
  expect(importRows(m2, rows, ctx)).toEqual({ added: 2, dup: 0, bad: 0 }); expect(importRows(m2, rows, ctx).dup).toBe(2);
  expect(m2.notes.find(n => n.type === 'pairs')!.pairs!.length).toBe(2);
  expect(importRows(m2, parseCSV('kot,cat\npies,dog'), ctx).added).toBe(2);
  expect(toAnki(m.notes, dn, sn as any).txt).toContain('#separator:tab');
});
test('migracja v1 i zapis: stare dane zostają', () => {
  const v1 = [{ id: 'math-0', subject: 'math', front: '7 × 8', back: '56', due: T + 3 * D, interval: 4, reviews: 3 }, { id: 'custom-1', subject: 'hist', front: 'X', back: 'Y', due: 0, interval: 0, reviews: 0 }];
  mem[OLD_KEY] = JSON.stringify(v1); delete mem[KEY];
  const m = load(); expect(m.notes.length).toBe(2); expect(m.cards[0].f.state).toBe(2); expect(m.notes[1].src).toBe('user');
  expect(save(m)).toBe(true); expect(mem[OLD_KEY]).toBe(JSON.stringify(v1)); expect(load().notes.length).toBe(2);
});
test('materiały startowe: wszystkie 4 przedmioty, poprawne i bez duplikatów id', () => {
  const s = starterNotes(); for (const p of ['math', 'english', 'hist', 'przyroda']) expect(s.filter(n => n.subject === p).length).toBeGreaterThan(30);
  expect(new Set(s.map(n => n.id)).size).toBe(s.length); expect(s.filter(n => noteError(n)).length).toBe(0);
  const m = blank(); const k = addStarter(m, s); deleteNote(m, m.notes[0].id); expect(addStarter(m, s)).toBe(0); expect(k).toBeGreaterThan(600);
});
test('matematyka: co najmniej 300 fiszek, każda fiszka startowa ma dział', () => {
  const s = starterNotes(); expect(s.filter(n => n.subject === 'math').length).toBeGreaterThanOrEqual(300); expect(s.filter(n => !n.deck).length).toBe(0);
});
test('sesja: kolejność losowa przy kolejnych uruchomieniach, wybór działu', () => {
  const m = blank(); addStarter(m, starterNotes()); m.set.newPerDay = 20;
  const a = new Set(Array.from({ length: 6 }, () => buildSession(m, {}, T).join(','))); expect(a.size).toBeGreaterThan(1);
  const q = buildSession(m, { subject: 'math', deck: 'mat-c5' }, T); expect(q.length).toBeGreaterThan(0);
  expect(q.every(id => m.notes.find(n => n.id === m.cards.find(c => c.id === id)!.note)!.deck === 'mat-c5')).toBe(true);
});
test('migracja v1: fiszki startowe dostają dział', () => {
  const m = migrateV1(JSON.stringify([{ id: 'hist-1', subject: 'hist', front: 'Pismo Egipcjan', back: 'Hieroglify', due: 0, interval: 0, reviews: 0 }])); expect(m.notes[0].deck).toBe('his-r3');
});
test('dodatkowa porcja z działu po wyczerpaniu dziennego limitu', () => {
  const m = blank(); addStarter(m, starterNotes()); m.set.newPerDay = 10;
  for (const id of buildSession(m, {}, T)) rate(m, id, 3, T);
  // dział, z którego nic nie było w dziennej porcji: limit wyczerpany, więc zwykła kolejka jest pusta
  const deck = ['mat-c1', 'mat-c2', 'mat-c3', 'mat-c4', 'mat-c5', 'mat-c6', 'mat-c7', 'mat-c8'].find(d => buildSession(m, { subject: 'math', deck: d }, T + 1000).length === 0)!;
  expect(deck).toBeDefined();
  const ex = buildSession(m, { subject: 'math', deck, extra: true }, T + 1000);
  expect(ex.length).toBeGreaterThan(0);
  expect(ex.every(id => m.notes.find(n => n.id === m.cards.find(c => c.id === id)!.note)!.deck === deck)).toBe(true);
});

test('limity obrazków: najwyżej IMG_MAX_NOTES fiszek z obrazkiem, za duży obrazek odrzucony, stare fiszki dalej edytowalne', () => {
  const m = blank(); const mask = [{ x: 0.1, y: 0.1, w: 0.2, h: 0.2 }] as any;
  const img = (i: number) => 'data:image/jpeg;base64,' + String(i).padStart(6, '0') + 'A'.repeat(1000);
  for (let i = 0; i < IMG_MAX_NOTES; i++) expect(addNote(m, { subject: 'math', deck: 'mat-c1', type: 'image', front: 'q' + i, back: '', img: img(i), masks: mask, src: 'user' }).ok).toBe(true);
  const over = addNote(m, { subject: 'math', deck: 'mat-c1', type: 'image', front: 'za dużo', back: '', img: img(999), masks: mask, src: 'user' });
  expect(over.ok).toBe(false); expect((over as any).error).toContain(String(IMG_MAX_NOTES));
  // istniejącą fiszkę obrazkową wolno zmienić (np. zasłony) mimo pełnego limitu
  const first = m.notes.find(n => n.type === 'image')!;
  expect(updateNote(m, first.id, { masks: [...mask, { x: 0.5, y: 0.5, w: 0.1, h: 0.1 }] }).ok).toBe(true);
  // zmiana zwykłej fiszki na obrazkową przy pełnym limicie – odrzucona
  const b = addNote(m, { subject: 'math', deck: 'mat-c1', type: 'basic', front: 'a', back: 'b', src: 'user' }) as any;
  expect(updateNote(m, b.note.id, { type: 'image', img: img(5000), masks: mask }).ok).toBe(false);
  // za duży obrazek
  const m2 = blank();
  const big = addNote(m2, { subject: 'math', deck: 'mat-c1', type: 'image', front: '', back: '', img: 'data:image/jpeg;base64,' + 'A'.repeat(IMG_MAX_CHARS + 1), masks: mask, src: 'user' });
  expect(big.ok).toBe(false);
});
