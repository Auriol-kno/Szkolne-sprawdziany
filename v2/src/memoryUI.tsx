/* Akademia pamięci – widoki: Nauka (sesja FSRS), Fiszki (zestawy, edycja), Postępy (statystyki, mapa, osiągnięcia), import/eksport – w Ustawieniach (sekcja Fiszki). */
import { SUBJECTS } from '../content/index';
import { starterNotes, STARTER_VERSION } from '../content/memory';
import { nextLessonDay, isWeekend } from '../content/plan';
import { esc, plural } from './core/kit';
import { loadExams, shortDate, whenTxt, todayYmd } from './core/exams';
import { saveBlob, shareBlob } from './core/backup';
import {
  load, save, setStarter, rate, buildSession, stats, forecast, heatmap, dueOn, levelOf, finishDay, addNote, updateNote, deleteNote, addMistakes, checkAch, setCustomSubjects,
  clozeRender, clozeAnswers, examFor, toCSV, toAnki, parseCSV, importRows, newToday, noteError, ACHS, SUBJ_IDS, plain, IMG_MAX_NOTES, IMG_MAX_CHARS, imageCount,
  type Mem, type Note, type Card, type NoteType, type SubjId, type ExamInfo, type Mask, type Rating,
} from './core/memory';
import { preview, cardR } from './core/fsrs';
import { Legacy } from './ui/react';
import { Fold } from './ui/Fold';
import { CUSTOM, customById, isCustom } from './core/custom';

setStarter(starterNotes, STARTER_VERSION);
setCustomSubjects(CUSTOM.map(c => c.id));
/** po zmianie własnych przedmiotów: nowa lista przedmiotów i ponowne wczytanie fiszek */
export function memRefreshSubjects() { setCustomSubjects(CUSTOM.map(c => c.id)); M = null; }

interface Ctx { render: () => void; open: () => void; settings: () => void; extra?: () => string; subjects?: () => string; /** wersje React (V3) */ extraR?: () => any; subjectsR?: () => any }
let C: Ctx = { render: () => {}, open: () => {}, settings: () => {} };
export const initMemory = (c: Ctx) => { C = c; };
/** trwa sesja fiszek – synchronizacja nie przeładowuje wtedy aplikacji */
export const memBusy = () => ACTIVE;

let M: Mem | null = null;
const mem = () => (M ||= load());
const persist = () => { if (!save(mem())) { MSG = 'Nie udało się zapisać – pamięć przeglądarki jest pełna. Zrób kopię i usuń niepotrzebne obrazki.'; return false; } return true; };

type Tab = 'learn' | 'cards' | 'stats';
let TAB: Tab = 'learn';
let Q: string[] = [], QI = 0, FLIP = false, T0 = 0, ACTIVE = false, HAND = '', MSG = '';
let difficult=new Set<string>()
let SES = { n: 0, xp: 0, ach: [] as string[], exam: null as ExamInfo | null, scope: '' as string, label: '', combo: 0, best: 0, ok: 0 };
/** nowe fiszki pokazane już z odpowiedzią („Poznaj”) w tej sesji – kolejnym razem uczeń odpowiada sam */
let INTRO = new Set<string>();
let PAIR = { sel: -1, done: [] as number[], err: 0, order: [] as number[], bad: -1 };
interface Ed { id?: string; type: NoteType; subject: SubjId; deck: string; front: string; back: string; img?: string; masks: Mask[]; pairs: [string, string][]; err: string }
let ED: Ed | null = null;
let FIL = { subject: '' as '' | SubjId, deck: '*', q: '', n: 40 };
let DELC = '';
let IO = { subject: 'math' as SubjId, deck: 'mat-c1', msg: '', exp: '' as '' | SubjId, fmt: 'csv' as 'csv' | 'anki' | 'json' };

/* ---------- pomocnicze ---------- */
const sName = (s: SubjId) => SUBJECTS.find(x => x.id === s)?.name || customById(s)?.name || s;
/** działy przedmiotu; dla własnego przedmiotu działy = jego materiały */
const decksOf = (s: SubjId): { id: string; name: string }[] => SUBJECTS.find(x => x.id === s)?.dzialy || customById(s)?.materials.map(m => ({ id: m.id, name: m.title })) || [];
/** kolor przedmiotu (własne przedmioty – kolor akcentu motywu) */
const cv = (s: string) => isCustom(s) ? 'var(--ink)' : `var(--c-${s})`;
const firstDeck = (s: SubjId) => decksOf(s)[0]?.id || '';
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const deckName = (n: Pick<Note, 'subject' | 'deck'>) => decksOf(n.subject).find(d => d.id === n.deck)?.name || 'Ogólne';
const subjOf = (name: string): SubjId | null => { const t = name.trim().toLowerCase(); return (SUBJ_IDS.find(s => s === t || sName(s).toLowerCase() === t) as SubjId) || null; };
const deckOf = (s: SubjId, name: string) => { const t = name.trim().toLowerCase(); if (!t || t === 'ogólne') return ''; return decksOf(s).find(d => d.id === t || d.name.toLowerCase() === t)?.id ?? null; };
const exams = (): ExamInfo[] => loadExams().filter(e => e.kind !== 'hw' && SUBJ_IDS.includes(e.subj as SubjId) && e.date >= todayYmd());
const soonIdx = () => isWeekend() ? 0 : new Date().getDay() % 5;
const lessonSoon = (): SubjId[] => SUBJ_IDS.filter(s => nextLessonDay(s) === soonIdx());
const noteById = (id: string) => mem().notes.find(n => n.id === id);
const cardById = (id: string) => mem().cards.find(c => c.id === id);
const TYPES: [NoteType, string, string][] = [['basic', 'Zwykła', '🃏'], ['reverse', 'Dwustronna', '🔁'], ['cloze', 'Z lukami', '✍️'], ['image', 'Obrazkowa', '🖼️'], ['pairs', 'Pary', '🧩']];
const tIcon = (t: NoteType) => TYPES.find(x => x[0] === t)![2];
const bar = (pct: number) => `<span class="mm-bar" aria-hidden="true"><i style="width:${Math.max(2, Math.min(100, pct))}%"></i></span>`;
const opts = (list: [string, string][], v: string) => list.map(([k, t]) => `<option value="${esc(k)}"${k === v ? ' selected' : ''}>${esc(t)}</option>`).join('');
const subjList = (any = false): [string, string][] => [...(any ? [['', 'Wszystkie przedmioty']] as [string, string][] : []), ...SUBJ_IDS.map(s => [s, sName(s)] as [string, string])];
const deckList = (s: SubjId | '', v: string, any = false): [string, string][] => [...(any ? [['*', 'Cały przedmiot']] as [string, string][] : []), ...(any || v === '' ? [['', 'Ogólne']] as [string, string][] : []), ...(s ? decksOf(s).map(d => [d.id, d.name] as [string, string]) : [])];
const subjOpts = (v: string, any = false) => opts([...(any ? [['', 'Wszystkie przedmioty']] as [string, string][] : []), ...SUBJ_IDS.map(s => [s, sName(s)] as [string, string])], v);
const deckOpts = (s: SubjId | '', v: string, any = false) => opts([...(any ? [['*', 'Cały przedmiot']] as [string, string][] : []), ...(any || v === '' ? [['', 'Ogólne']] as [string, string][] : []), ...(s ? decksOf(s).map(d => [d.id, d.name] as [string, string]) : [])], v);

/* ---------- start sesji ---------- */
export function startMemory(o: { subject?: SubjId; deck?: string; exam?: ExamInfo; limit?: number } = {}) {
  M = load();
  Q = buildSession(mem(), { ...o, exams: exams(), lessonSoon: lessonSoon() });
  const extra = !Q.length && !o.exam;
  if (extra) Q = buildSession(mem(), { ...o, exams: exams(), extra: true });
  QI = 0; FLIP = false; HAND = ''; T0 = Date.now(); ACTIVE = Q.length > 0; TAB = 'learn'; MSG = '';
  difficult.clear()
  SES = { n: 0, xp: 0, ach: [], exam: o.exam || null, scope: o.subject || '', label: o.exam ? `Przed sprawdzianem: ${sName(o.exam.subj as SubjId)}${o.exam.dz ? ' – ' + deckName({ subject: o.exam.subj as SubjId, deck: o.exam.dz }) : ''}` : o.deck != null && o.subject ? `${sName(o.subject)} – ${deckName({ subject: o.subject, deck: o.deck })}` : o.subject ? sName(o.subject) : 'Dzienna porcja', combo: 0, best: 0, ok: 0 };
  INTRO = new Set();
  if (extra) SES.label += ' · dodatkowa porcja';
  resetPair();
}
export function openMemory(tab: Tab = 'learn', subject?: SubjId) { M = load(); TAB = tab; ACTIVE = false; ED = null; if (subject) FIL.subject = subject; }
function resetPair() {
  const c = cardById(Q[QI] || ''), n = c && noteById(c.note);
  const k = n?.pairs?.length || 0; const order = [...Array(k).keys()];
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  PAIR = { sel: -1, done: [], err: 0, order, bad: -1 };
}

/* ---------- panel na stronie głównej / w przedmiocie / w dziale ---------- */
export function memoryPanel(subject?: SubjId, deck?: string, fold?: string, inner = ''): string {
  const m = mem(), st = stats(m, subject, Date.now(), deck), lv = levelOf(m.xp);
  const q = buildSession(m, { subject, deck, exams: exams(), lessonSoon: lessonSoon() });
  const cs = q.map(id => cardById(id)!); const nNew = cs.filter(c => c.f.state === 0).length, nRev = cs.length - nNew;
  const ex = exams().filter(e => (!subject || e.subj === subject) && (!deck || !e.dz || e.dz === deck)).sort((a, b) => a.date.localeCompare(b.date))[0];
  const soon = !subject ? lessonSoon() : [];
  const scope = deck != null ? `data-s="${subject}" data-d="${esc(deck)}"` : subject ? `data-s="${subject}"` : '';
  const lvl = subject ? '' : `<span class="mm-lv" title="Poziom">Poz. ${lv.level} · ${m.xp} XP</span>`;
  const body = `<p class="mm-today">${q.length ? `Na dziś: <b>${nRev}</b> ${plural(nRev, 'powtórka', 'powtórki', 'powtórek')} i <b>${nNew}</b> ${plural(nNew, 'nowa fiszka', 'nowe fiszki', 'nowych fiszek')}` : 'Cel na dziś zrobiony! 🎉 Chcesz więcej? Weź dodatkową porcję.'}${st.streak > 1 ? ` · 🔥 ${st.streak} dni z rzędu` : ''}</p>
    <div class="mm-prog">${bar(st.todayN + q.length ? st.todayN / (st.todayN + q.length) * 100 : 0)}<span class="note-s">Dziś: ${st.todayN} ${plural(st.todayN, 'odpowiedź', 'odpowiedzi', 'odpowiedzi')}${q.length ? ` · zostało ${q.length}` : ' ✓'} · poznane ${st.total - st.fresh} · utrwalone ${st.mastered}</span></div>
    ${ex ? `<p class="ex-line"><b class="ex-i">!</b> Sprawdzian: ${esc(sName(ex.subj as SubjId))}${ex.dz ? ' – ' + esc(deckName({ subject: ex.subj as SubjId, deck: ex.dz })) : ''} <b>${shortDate(ex.date)}</b> (${whenTxt(ex.date)}) <button class="soft" data-act="mem-exam" data-s="${ex.subj}" data-d="${esc(ex.dz)}" data-t="${ex.date}">Powtórka przed sprawdzianem</button></p>` : ''}
    ${soon.length ? `<p class="note-s">Następna lekcja: ${soon.map(sName).join(', ')} – te fiszki są pierwsze w kolejce.</p>` : ''}
    <div class="row"><button class="primary" data-act="mem-start" ${scope}${q.length || st.total ? '' : ' disabled'}>${q.length ? `Ucz się (${q.length})` : 'Dodatkowa porcja ＋'}</button>${q.length > 5 ? `<button class="soft" data-act="mem-start" data-n="5" ${scope}>Szybka piątka ⚡</button>` : ''}<button class="soft" data-act="mem-tab" data-v="cards" ${scope}>Przeglądaj fiszki</button><button class="soft" data-act="mem-tab" data-v="stats" ${scope}>Postępy fiszek</button></div>${inner}`;
  return fold ? foldSec(fold, '🗂️ Fiszki', '', `<div class="mm-xp"><b>Poziom ${lv.level}</b>${bar((m.xp - lv.from) / (lv.to - lv.from) * 100)}<span class="note-s">${m.xp} / ${lv.to} XP</span></div>` + body, lvl, 'mm-panel')
    : `<section class="card stack mm-panel"><div class="row mm-h"><h2>🗂️ Fiszki</h2>${lvl}</div>
    ${body}</section>`;
}
/** zwijana sekcja (jak „Moje przedmioty” na ekranie Dzisiaj) – stan w 'lvl4-home-fold', zapisuje go nasłuchiwacz w main.ts */
const FOLD_KEY = 'lvl4-fold-open';
const foldOpen = (k: string) => { try { return !!(JSON.parse(sessionStorage.getItem(FOLD_KEY) || '{}') as Record<string, boolean>)[k]; } catch { return false; } };
export const foldSec = (k: string, title: string, note: string, body: string, extra = '', cls = '') =>
  `<details class="subj-panel fold mm-fold${cls ? ' ' + cls : ''}" data-home-fold="${k}"${foldOpen(k) ? ' open' : ''}><summary class="subj-panel-h"><h2>${title}</h2>${extra}${note ? `<span class="note-s">${note}</span>` : ''}<span class="fold-ar" aria-hidden="true">›</span></summary><div class="stack">${body}</div></details>`;
/** wiersz w kalendarzu: prognoza powtórek na dzień */
export function calMemory(ymd: string): string {
  const n = dueOn(mem(), ymd); if (!n) return '';
  return `<p class="mm-cal">🗂️ Powtórki fiszek: <b>${n}</b>${ymd === todayYmd() ? ' <button class="soft" data-act="mem-start">Ucz się</button>' : ''}</p>`;
}
/** fiszki z błędów (trening, próbny sprawdzian, sprawdzian powtórkowy) */
/** fiszki z notatki z lekcji („pojęcie – wyjaśnienie”); zwraca [dodane, już były] */
export function memAddPairs(subject: string, deck: string, pairs: [string, string][]): [number, number] {
  if (!pairs.length || !SUBJ_IDS.includes(subject as SubjId)) return [0, 0];
  M = load(); const m = mem(); let k = 0, dup = 0;
  for (const [f, b] of pairs.slice(0, 30)) { const r = addNote(m, { subject: subject as SubjId, deck, type: 'basic', front: f, back: b, src: 'user' }); if (r.ok) k++; else if (r.dup) dup++; }
  persist(); return [k, dup];
}
export function memMistakes(subject: string, deck: string, pairs: [string, string][]) {
  if (!pairs.length || !SUBJ_IDS.includes(subject as SubjId)) return 0;
  M = load(); const k = addMistakes(mem(), subject as SubjId, deck, pairs); persist(); return k;
}

/* ---------- główny widok ---------- */
export function vMemory(): string {
  const head = TAB === 'learn' ? `<section class="hello mm-hello"><h1>Nauka</h1><p class="lead">Fiszki, powtórki przed sprawdzianem, przedmioty, gry i ustawienia nauki.</p></section>`
    : `<section class="hello mm-hello"><button class="ghost mm-back" data-act="mem-tab" data-v="learn">← Nauka</button><h1>${TAB === 'cards' ? 'Fiszki' : 'Postępy w fiszkach'}</h1></section>`;
  return `${head}
  ${MSG ? `<p class="mm-msg" role="status">${esc(MSG)}</p>` : ''}
  ${TAB === 'learn' ? (ACTIVE ? vSession() : vLearnHome()) : TAB === 'cards' ? (ED ? vEditor() : vCards()) : vStats()}`;
}

function vLearnHome(): string {
  const m = mem(), done = SES.n > 0;
  const ex = exams().slice().sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4);
  const inner = [
    ex.length ? foldSec('mem-exams', 'Przed sprawdzianem', '', ex.map(e => { const s = e.subj as SubjId; const st = stats(m, s, Date.now(), e.dz || undefined); return `<div class="mm-row"><span><b>${esc(sName(s))}</b>${e.dz ? ' – ' + esc(deckName({ subject: s, deck: e.dz })) : ''}<br><small class="note-s">${shortDate(e.date)} (${whenTxt(e.date)}) · ${st.total} ${plural(st.total, 'fiszka', 'fiszki', 'fiszek')} · opanowanie ${st.pct}%</small></span><button class="soft" data-act="mem-exam" data-s="${s}" data-d="${esc(e.dz)}" data-t="${e.date}"${st.total ? '' : ' disabled'}>Powtórz</button></div>`; }).join('')) : '',
    foldSec('mem-subj', 'Przedmioty i działy', 'Ucz się z całego przedmiotu albo wybierz dział (I, II, III…). Liczba = fiszki na dziś, „+” = dodatkowa porcja ponad dzienny limit.', SUBJ_IDS.map(s => { const q = buildSession(m, { subject: s, exams: exams() }).length, st = stats(m, s);
    return `<div class="mm-subj" style="--c:${cv(s)}"><div class="mm-row"><span class="mm-dot"></span><span class="mm-grow"><b>${sName(s)}</b>${bar(st.total ? (st.total - st.fresh) / st.total * 100 : 0)}<small class="note-s">poznane ${st.total - st.fresh} z ${st.total} · utrwalone ${st.mastered}</small></span></div>
    <div class="mm-decks" role="group" aria-label="${esc(sName(s))}: wybierz zakres"><button class="chip mm-all" data-act="mem-start" data-s="${s}"${st.total ? '' : ' disabled'}>Cały przedmiot${q ? ` <b>${q}</b>` : st.total ? ' <b class="mm-plus" title="dodatkowa porcja">+</b>' : ''}</button>${decksOf(s).map((d, i) => { const k = buildSession(m, { subject: s, deck: d.id, exams: exams() }).length; const t = stats(m, s, Date.now(), d.id).total; return t ? `<button class="chip mm-rom" data-act="mem-start" data-s="${s}" data-d="${d.id}" title="${esc(d.name)}" aria-label="Dział ${ROMAN[i]}: ${esc(d.name)}, ${k ? `${k} na dziś` : 'dodatkowa porcja'}"><span>${ROMAN[i] || i + 1}</span>${k ? `<b>${k}</b>` : '<b class="mm-plus">+</b>'}</button>` : ''; }).join('')}</div></div>`; }).join('')),
    foldSec('mem-set', 'Ustawienia nauki', '', `<p class="note-s">Nowe fiszki dziennie (dziś wprowadzone: ${newToday(m)})</p>
    <div class="seg">${[5, 10, 15, 20].map(k => `<button class="${m.set.newPerDay === k ? 'on' : ''}" data-act="mem-new" data-v="${k}">${k}</button>`).join('')}</div>
    <label class="mm-check"><input type="checkbox" id="mem-hand"${m.set.hand ? ' checked' : ''}> ✍️ Odpowiadaj odręcznie (napisz palcem lub rysikiem, potem porównaj)</label>
    <p class="note-s">Harmonogram FSRS: aplikacja sama wybiera dzień powtórki tak, żeby pamiętać ok. 90% fiszek. Przed zapowiedzianym sprawdzianem fiszki z działu wracają najpóźniej dzień wcześniej.</p>`)].join('');
  return `${done ? `<section class="card stack mm-done"><h2>Brawo! Sesja zakończona 🎉</h2><p>${SES.label}: ${SES.n} ${plural(SES.n, 'odpowiedź', 'odpowiedzi', 'odpowiedzi')} · umiesz ${SES.ok} · +${SES.xp} XP${SES.best >= 3 ? ` · najlepsza seria 🔥 ${SES.best}` : ''}</p><p class="note-s">Fiszki, których jeszcze nie umiesz, wrócą jutro – tak działa pamięć: każda powtórka utrwala je mocniej.</p>
    ${SES.ach.length ? `<div class="mm-achs">${SES.ach.map(id => { const a = ACHS.find(x => x.id === id)!; return `<div class="mm-ach on"><span>${a.icon}</span><b>${a.name}</b><small>${a.desc}</small></div>`; }).join('')}</div>` : ''}</section>` : ''}
  ${C.subjects ? C.subjects() : ''}
  ${memoryPanel(undefined, undefined, 'mem-panel', inner)}
  ${C.extra ? C.extra() : ''}`;
}

function cardFace(c: Card, n: Note): string {
  const back = n.back ? `<div class="mm-back">${esc(n.back)}</div>` : '';
  if (n.type === 'cloze') return `<div class="mm-q">${clozeRender(n.front, c.ord, FLIP, esc)}</div>${FLIP ? back : ''}`;
  if (n.type === 'image') return `${n.front ? `<div class="mm-q">${esc(n.front)}</div>` : ''}<div class="io">${n.img ? `<img src="${n.img}" alt="Obrazek fiszki">` : ''}${(n.masks || []).map((k, i) => i === c.ord && FLIP ? '' : `<div class="io-m${i === c.ord ? ' q' : ''}" style="${maskStyle(k)}">${i === c.ord ? '?' : ''}</div>`).join('')}</div>${FLIP ? back : ''}`;
  if (n.type === 'pairs') {
    const p = n.pairs || [];
    return `<div class="mm-q">${esc(n.front || 'Dopasuj pary')}</div><div class="pairs"><div class="pcol">${p.map((x, i) => `<button class="chip${PAIR.done.includes(i) ? ' right' : PAIR.sel === i ? ' on' : ''}" data-act="mem-pl" data-v="${i}"${PAIR.done.includes(i) ? ' disabled' : ''}>${esc(x[0])}</button>`).join('')}</div>
      <div class="pcol">${PAIR.order.map(j => `<button class="chip${PAIR.done.includes(j) ? ' right' : PAIR.bad === j ? ' wrong' : ''}" data-act="mem-pr" data-v="${j}"${PAIR.done.includes(j) ? ' disabled' : ''}>${esc(p[j][1])}</button>`).join('')}</div></div>
      <p class="note-s">${FLIP ? `Wszystkie pary dopasowane${PAIR.err ? `, pomyłki: ${PAIR.err}` : ' bez pomyłki!'}` : 'Stuknij słowo po lewej, a potem jego parę po prawej.'}</p>`;
  }
  const [f, b] = n.type === 'reverse' && c.ord === 1 ? [n.back, n.front] : [n.front, n.back];
  return `<div class="mm-q">${esc(f)}</div>${FLIP ? `<div class="mm-back">${esc(b)}</div>` : ''}`;
}
const maskStyle = (k: Mask) => `left:${k.x * 100}%;top:${k.y * 100}%;width:${k.w * 100}%;height:${k.h * 100}%`;
/** dla ucznia: krótkie odstępy to po prostu „dziś”, dłuższe – „za 3 dni” */
const backWhen = (x: string) => /min|godz/.test(x) ? 'wróci jeszcze dziś' : x === 'jutro' ? 'wróci jutro' : 'wróci za ' + x;
function vSession(): string {
  const c = cardById(Q[QI]), n = c && noteById(c.note);
  if (!c || !n) { ACTIVE = false; return vLearnHome(); }
  const m = mem(), ex = examFor(n, exams());
  const hand = m.set.hand && n.type !== 'pairs';
  const pv = FLIP ? preview(c.f) : [];
  const sug = n.type === 'pairs' && FLIP ? (PAIR.err === 0 ? 3 : PAIR.err <= 2 ? 2 : 1) : 0;
  const tag = c.f.state === 0 ? 'nowa' : c.f.state === 2 ? 'powtórka' : 'w nauce';
  // nowa fiszka: najpierw „Poznaj” – od razu z odpowiedzią, bez oceniania; sprawdzenie za kilka kart
  const intro = c.f.state === 0 && !INTRO.has(c.id) && n.type !== 'pairs';
  const head = `<div class="row mm-top"><span class="note-s">${QI + 1} / ${Q.length} · ${esc(sName(n.subject))} · ${esc(deckName(n))}</span><span class="mm-tag">${intro ? 'nowa – poznaj' : tag}</span>${SES.combo >= 3 ? `<span class="mm-tag mm-combo">🔥 ${SES.combo} z rzędu</span>` : ''}${ex ? `<span class="mm-tag ex">sprawdzian ${shortDate(ex.date)}</span>` : ''}</div>
    ${bar(QI / Q.length * 100)}`;
  if (intro) { const f0 = FLIP; FLIP = true; const face = cardFace(c, n); FLIP = f0;
    return `<section class="card stack mm-card mm-intro" style="--c:${cv(n.subject)}">${head}
    <p class="mm-intro-h">✨ Nowa fiszka – przeczytaj i zapamiętaj. Za chwilę o nią zapytam.</p>
    <div class="mm-face">${face}</div>
    <button class="primary mm-show" data-act="mem-intro">Zapamiętam! 👍</button>
    <div class="row"><button class="ghost" data-act="mem-stop">Zakończ</button></div></section>`; }
  return `<section class="card stack mm-card" style="--c:${cv(n.subject)}">
    ${head}
    <div class="mm-face">${cardFace(c, n)}</div>
    ${hand ? (FLIP ? (HAND ? `<div class="mm-hand-res"><span class="eyebrow">Twoja odpowiedź</span><img src="${HAND}" alt="Twoja odpowiedź napisana odręcznie"></div>` : '') : `<div class="mm-hand"><span class="eyebrow">Napisz odpowiedź</span><canvas id="mm-canvas" aria-label="Pole do pisania odręcznego"></canvas><button class="soft" data-act="mem-hand-clear">Wyczyść</button></div>`) : ''}
    ${FLIP ? `<p class="mm-rate-q">Jak Ci poszło?</p><div class="mm-rate mm-rate3">${([[1, 'Powtórz', 'wróci za chwilę'], [2, 'Prawie', backWhen(pv[1])], [3, 'Umiem', backWhen(pv[2])]] as const).map(([g, t, w]) => `<button class="mm-r r${g}${sug === g ? ' sug' : ''}" data-act="mem-rate" data-v="${g}"><b>${t}</b><small>${w}</small></button>`).join('')}</div>`
      : n.type === 'pairs' ? '' : `<button class="primary mm-show" data-act="mem-flip">Odwróć fiszkę</button>`}
    <div class="row"><button class="ghost" data-act="mem-stop">Zakończ</button></div></section>`;
}

/* ---------- fiszki: lista i edytor ---------- */
function vCards(): string {
  const m = mem(); const qn = FIL.q.trim().toLowerCase();
  const list = m.notes.filter(n => (!FIL.subject || n.subject === FIL.subject) && (!FIL.subject || FIL.deck === '*' || n.deck === FIL.deck) && (!qn || (n.front + ' ' + n.back + ' ' + (n.pairs || []).flat().join(' ')).toLowerCase().includes(qn)));
  const cs = new Map<string, Card[]>(); for (const c of m.cards) { const a = cs.get(c.note) || []; a.push(c); cs.set(c.note, a); }
  const st = (n: Note) => { const a = cs.get(n.id) || []; if (a.every(c => c.f.state === 0)) return ['nowa', 'st-new']; const r = Math.min(...a.map(c => c.f.state === 2 && c.f.stab >= 21 ? 1 : cardR(c.f))); return r >= 1 ? ['utrwalona', 'st-top'] : r >= 0.8 ? ['w powtórkach', 'st-mid'] : ['do powtórki', 'st-low']; };
  const counts = SUBJ_IDS.map(s => m.notes.filter(n => n.subject === s).length);
  return `<section class="card stack"><div class="row"><button class="primary" data-act="mem-new-card">＋ Nowa fiszka</button></div>
    <div class="mm-filters"><label>Przedmiot <select id="mem-fs">${subjOpts(FIL.subject, true)}</select></label>
    ${FIL.subject ? `<label>Dział <select id="mem-fd">${deckOpts(FIL.subject, FIL.deck, true)}</select></label>` : ''}
    <label>Szukaj <input id="mem-fq" type="search" value="${esc(FIL.q)}" placeholder="słowo z fiszki"></label></div>
    <p class="note-s">${list.length} ${plural(list.length, 'fiszka', 'fiszki', 'fiszek')}${FIL.subject ? '' : ' · ' + SUBJ_IDS.map((s, i) => `${sName(s)}: ${counts[i]}`).join(' · ')}</p>
    <div class="mm-list">${list.slice(0, FIL.n).map(n => { const [t, k] = st(n); return `<div class="mm-item"><span class="mm-ti" title="${TYPES.find(x => x[0] === n.type)![1]}">${tIcon(n.type)}</span>
      <span class="mm-grow"><b>${n.type === 'image' ? 'Obrazek' + (n.front ? ': ' + esc(n.front) : '') : n.type === 'cloze' ? clozeRender(n.front, -1, false, esc) : esc(n.front)}</b>${n.type === 'basic' || n.type === 'reverse' ? `<small>${esc(n.back)}</small>` : n.type === 'pairs' ? `<small>${(n.pairs || []).length} par</small>` : ''}
      <small class="note-s">${esc(sName(n.subject))} · ${esc(deckName(n))}${n.src === 'mistake' ? ' · z błędu' : n.src === 'user' ? ' · własna' : n.src === 'import' ? ' · import' : ''} · <span class="mm-st ${k}">${t}</span></small></span>
      ${DELC === n.id ? `<span class="row"><button class="soft danger" data-act="mem-del-ok" data-v="${n.id}">Usuń</button><button class="soft" data-act="mem-del-no">Nie</button></span>` : `<span class="row"><button class="soft" data-act="mem-edit" data-v="${n.id}" aria-label="Edytuj">✏️</button><button class="soft" data-act="mem-del" data-v="${n.id}" aria-label="Usuń">🗑</button></span>`}</div>`; }).join('')}</div>
    ${list.length > FIL.n ? `<button class="soft" data-act="mem-more">Pokaż więcej (${list.length - FIL.n})</button>` : ''}</section>`;
}
function vEditor(): string {
  const e = ED!;
  const f = (id: string, label: string, v: string, ph = '', rows = 2) => `<label>${label}<textarea data-mf="${id}" rows="${rows}" maxlength="1000" placeholder="${esc(ph)}">${esc(v)}</textarea></label>`;
  let body = '';
  if (e.type === 'basic' || e.type === 'reverse') body = f('front', e.type === 'reverse' ? 'Strona 1 (np. słowo po angielsku)' : 'Pytanie', e.front) + f('back', e.type === 'reverse' ? 'Strona 2 (np. tłumaczenie)' : 'Odpowiedź', e.back) + (e.type === 'reverse' ? '<p class="note-s">Powstaną dwie karty: 1 → 2 i 2 → 1.</p>' : '');
  else if (e.type === 'cloze') body = f('front', 'Tekst z lukami', e.front, 'Stolicą Polski jest [Warszawa].', 3) + `<p class="note-s">Słowo do ukrycia wpisz w nawiasach kwadratowych. Każda luka = osobna karta.</p>${e.front ? `<div class="mm-preview">${clozeRender(e.front, 0, false, esc)}</div>` : ''}` + f('back', 'Dodatkowa informacja (opcjonalnie)', e.back);
  else if (e.type === 'image') body = f('front', 'Pytanie (opcjonalnie)', e.front, 'Co jest pod zasłoną?') + `<label class="soft mm-file">📷 ${e.img ? 'Zmień obrazek' : 'Wybierz obrazek'}<input type="file" id="mem-img" accept="image/*" hidden></label>
      <p class="note-s">Obrazek zostaje tylko na tym urządzeniu (i w kopii zapasowej). Przeciągnij palcem po obrazku, żeby zasłonić fragment – każda zasłona to osobna karta.</p>
      ${e.img ? `<div class="io io-ed" id="io-ed"><img src="${e.img}" alt="Obrazek do zasłonięcia" draggable="false">${e.masks.map((k, i) => `<div class="io-m" style="${maskStyle(k)}"><button class="io-x" data-act="mem-mask-del" data-v="${i}" aria-label="Usuń zasłonę ${i + 1}">✕</button>${i + 1}</div>`).join('')}</div>` : ''}` + f('back', 'Opis po odsłonięciu (opcjonalnie)', e.back);
  else body = f('front', 'Tytuł zestawu par', e.front, 'np. Zwierzęta – angielski') + `<div class="mm-pairs-ed">${e.pairs.map((p, i) => `<div class="row"><input data-mf="pa${i}" value="${esc(p[0])}" maxlength="200" aria-label="Para ${i + 1}, lewa"><span>=</span><input data-mf="pb${i}" value="${esc(p[1])}" maxlength="200" aria-label="Para ${i + 1}, prawa"><button class="soft" data-act="mem-pair-del" data-v="${i}" aria-label="Usuń parę">✕</button></div>`).join('')}</div>${e.pairs.length < 8 ? '<button class="soft" data-act="mem-pair-add">＋ Para</button>' : ''}`;
  return `<section class="card stack mm-ed"><h2>${e.id ? 'Edytuj fiszkę' : 'Nowa fiszka'}</h2>
    <div class="mm-types" role="group" aria-label="Rodzaj fiszki">${TYPES.map(([k, t, i]) => `<button class="chip${e.type === k ? ' on' : ''}" data-act="mem-type" data-v="${k}"${e.id && k !== e.type ? ' disabled' : ''}>${i} ${t}</button>`).join('')}</div>
    <div class="mm-filters"><label>Przedmiot <select data-mf="subject">${subjOpts(e.subject)}</select></label><label>Dział <select data-mf="deck">${deckOpts(e.subject, e.deck)}</select></label></div>
    ${body}
    ${e.err ? `<p class="warn" role="alert">${esc(e.err)}</p>` : ''}
    <div class="row"><button class="primary" data-act="mem-save">Zapisz</button><button class="ghost" data-act="mem-cancel">Anuluj</button></div></section>`;
}

/* ---------- statystyki ---------- */
function vStats(): string {
  const m = mem(), now = Date.now(), st = stats(m, undefined, now), today = m.days[todayYmd()];
  const hm = heatmap(m, 18, now), fc = forecast(m, 7, now), mx = Math.max(1, ...fc);
  const lvl = (n: number) => n < 0 ? 'x' : n === 0 ? 0 : n < 10 ? 1 : n < 25 ? 2 : n < 50 ? 3 : 4;
  const hist = Object.entries(m.days).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 14);
  const WD = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb', 'Nd'];
  return `${foldSec('st-today', 'Dziś', '', `<div class="mm-kpis">
    <div><b>${today?.n || 0}</b><small>odpowiedzi</small></div><div><b>${today?.n ? Math.round(today.ok / today.n * 100) : 0}%</b><small>pamiętane</small></div>
    <div><b>${Math.round((today?.ms || 0) / 60000)}</b><small>min nauki</small></div><div><b>${st.streak}</b><small>${plural(st.streak, 'dzień', 'dni', 'dni')} z rzędu</small></div>
    <div><b>${st.retention ?? '–'}${st.retention != null ? '%' : ''}</b><small>pamiętane w powtórkach (30 dni)</small></div><div><b>${st.reviews}</b><small>odpowiedzi łącznie</small></div></div>`)}
  ${foldSec('st-heat', 'Mapa aktywności', '', `<div class="mm-heat" role="img" aria-label="Mapa aktywności z ostatnich 18 tygodni">
    <div class="mm-hw">${WD.map((d, i) => `<span>${i % 2 ? '' : d}</span>`).join('')}</div>${hm.map(w => `<div class="mm-hc">${w.map(d => `<i class="h${lvl(d.n)}" title="${d.ymd}: ${Math.max(0, d.n)}"></i>`).join('')}</div>`).join('')}</div>
    <p class="mm-hk note-s">mniej <i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i> więcej</p>`)}
  ${foldSec('st-fc', 'Prognoza powtórek', '', `<div class="mm-fc">${fc.map((n, i) => `<div><span class="mm-fcb" style="height:${Math.round(n / mx * 70) + 2}px"></span><b>${n}</b><small>${i === 0 ? 'dziś' : i === 1 ? 'jutro' : WD[(new Date(now + i * 864e5).getDay() + 6) % 7]}</small></div>`).join('')}</div>`)}
  ${foldSec('st-mast', 'Opanowanie materiału', '', `<p class="note-s mm-leg"><span class="k k1"></span>utrwalone <span class="k k2"></span>w powtórkach <span class="k k3"></span>w nauce <span class="k k4"></span>nowe</p>
    ${SUBJ_IDS.map(s => { const a = stats(m, s, now); const seg = (k: number, c: string) => a.total ? `<i class="${c}" style="width:${k / a.total * 100}%"></i>` : '';
      return `<details class="mm-sub" style="--c:${cv(s)}"><summary><b>${sName(s)}</b><span class="mm-stack">${seg(a.mastered, 'k1')}${seg(a.young, 'k2')}${seg(a.learning, 'k3')}${seg(a.fresh, 'k4')}</span><span class="note-s">${a.pct}% · ${a.total}</span></summary>
      ${['', ...decksOf(s).map(d => d.id)].map(dk => { const b = stats(m, s, now, dk); return b.total ? `<div class="mm-row"><span class="mm-grow">${esc(deckName({ subject: s, deck: dk }))}<br>${bar(b.pct)}<small class="note-s">${b.pct}% · ${b.mastered}/${b.total} utrwalonych${b.due ? ` · ${b.due} do powtórki` : ''}</small></span><button class="soft" data-act="mem-start" data-s="${s}" data-d="${esc(dk)}">Ucz się</button></div>` : ''; }).join('')}</details>`; }).join('')}`)}
  ${foldSec('st-ach', 'Osiągnięcia', '', `<div class="mm-achs">${ACHS.map(a => `<div class="mm-ach${m.ach[a.id] ? ' on' : ''}"><span>${m.ach[a.id] ? a.icon : '🔒'}</span><b>${a.name}</b><small>${a.desc}</small></div>`).join('')}</div>`)}
  ${foldSec('st-hist', 'Historia nauki', '', `${hist.length ? `<table class="mm-tab"><thead><tr><th>Dzień</th><th>Odpowiedzi</th><th>Pamiętane</th><th>Nowe</th><th>XP</th></tr></thead><tbody>${hist.map(([d, x]) => `<tr><td>${shortDate(d)}</td><td>${x.n}</td><td>${x.n ? Math.round(x.ok / x.n * 100) : 0}%</td><td>${x.nw}</td><td>${x.xp}</td></tr>`).join('')}</tbody></table>` : '<p class="note-s">Jeszcze nie było nauki.</p>'}`)}`;
}

/* ---------- import / eksport ---------- */
/** sekcja „Fiszki” w Ustawieniach: eksport (plik / e-mail) i import, dla jednego przedmiotu albo wszystkich */
export function memSettings(): string {
  const n = mem().notes.filter(x => !IO.exp || x.subject === IO.exp).length;
  return `<p class="note">Fiszki zapisują się tylko na tym urządzeniu (i w kopii zapasowej). Tu przeniesiesz je do pliku, wyślesz e-mailem albo dodasz z pliku.</p>
    <h3>Eksport</h3>
    <div class="mm-filters"><label>Przedmiot <select id="mem-es">${opts([['', 'Wszystkie przedmioty'], ...SUBJ_IDS.map(x => [x, sName(x)] as [string, string])], IO.exp)}</select></label>
    <label>Format <select id="mem-ef">${opts([['csv', 'CSV (Excel, Arkusze)'], ['anki', 'Anki (.txt)'], ['json', 'Kopia fiszek (.json)']], IO.fmt)}</select></label></div>
    <p class="note-s">${n} ${plural(n, 'fiszka', 'fiszki', 'fiszek')} do eksportu${IO.fmt !== 'json' ? ' (bez fiszek obrazkowych – są w pliku .json i w kopii zapasowej)' : ''}.</p>
    <div class="row"><button class="primary" data-act="mem-exp" data-v="share">✉️ Wyślij e-mailem</button><button class="soft" data-act="mem-exp" data-v="save">💾 Zapisz plik</button></div>
    <p class="note-s">„Wyślij e-mailem” otwiera Udostępnij – wybierz Mail, plik będzie załącznikiem. Plik Anki: w Anki Plik → Importuj. Format .apkg nie jest obsługiwany.</p>
    <h3>Import</h3>
    <p class="note-s">CSV/TXT z kolumnami <b>typ;przedmiot;dział;przód;tył</b> (jak w eksporcie) albo tylko <b>przód;tył</b> – wtedy do przedmiotu i działu wybranego niżej. Plik .json z eksportu też zadziała. Duplikaty są pomijane.</p>
    <div class="mm-filters"><label>Przedmiot <select id="mem-is">${subjOpts(IO.subject)}</select></label><label>Dział <select id="mem-id">${deckOpts(IO.subject, IO.deck)}</select></label></div>
    <div class="row"><label class="primary mm-file">📂 Wybierz plik<input type="file" id="mem-import" accept=".csv,.txt,.tsv,.json,text/csv,text/plain,application/json" hidden></label></div>
    <label class="mm-paste">albo wklej tekst<textarea id="mem-paste" rows="3" placeholder="pies;dog&#10;kot;cat"></textarea></label><button class="soft" data-act="mem-paste">Importuj wklejony tekst</button>
    ${IO.msg ? `<p class="mm-msg" role="status">${esc(IO.msg)}</p>` : ''}`;
}
function doImport(text: string, name = '') {
  const m = mem();
  if (/\.json$/i.test(name) || /^\s*\{/.test(text)) {
    try { const j = JSON.parse(text); const notes: Note[] = j?.app === 'level4-fiszki' && Array.isArray(j.notes) ? j.notes : [];
      let a = 0, d = 0; for (const n of notes) { const r = addNote(m, { ...n, id: undefined, src: n.src === 'starter' ? 'import' : n.src } as any); if (r.ok) a++; else if (r.dup) d++; }
      IO.msg = notes.length ? `Dodano ${a} fiszek, pominięto ${d} duplikatów.` : 'To nie jest plik z fiszkami KlasaUp 4.'; } catch { IO.msg = 'Nie udało się odczytać pliku JSON.'; }
  } else { const r = importRows(m, parseCSV(text), { subject: IO.subject, deck: IO.deck, subjOf, deckOf }); IO.msg = `Dodano ${r.added} ${plural(r.added, 'fiszkę', 'fiszki', 'fiszek')}, pominięto duplikaty: ${r.dup}, błędne wiersze: ${r.bad}.`; }
  persist(); C.render(); C.settings();
}
const stamp = () => new Date().toISOString().slice(0, 10);
const SLUG: Record<string, string> = { math: 'matematyka', english: 'angielski', hist: 'historia', przyroda: 'przyroda', polski: 'polski' };
function exportFile(how: 'share' | 'save') {
  const notes = mem().notes.filter(x => !IO.exp || x.subject === IO.exp), kind = IO.fmt; let blob: Blob, skipped = 0;
  const base = `fiszki-${IO.exp ? (SLUG[IO.exp] || 'wlasny-' + sName(IO.exp).toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-')) : 'wszystkie'}-${stamp()}`;
  if (kind === 'json') blob = new Blob([JSON.stringify({ app: 'level4-fiszki', format: 1, date: new Date().toISOString(), notes })], { type: 'application/json' });
  else if (kind === 'csv') { const r = toCSV(notes, deckName, sName); skipped = r.skipped; blob = new Blob([r.csv], { type: 'text/csv;charset=utf-8' }); }
  else { const r = toAnki(notes, deckName, sName); skipped = r.skipped; blob = new Blob([r.txt], { type: 'text/plain;charset=utf-8' }); }
  const name = base + (kind === 'json' ? '.json' : kind === 'csv' ? '.csv' : '-anki.txt');
  const tail = skipped ? ` Pominięto fiszki obrazkowe: ${skipped}.` : '';
  if (how === 'save') { saveBlob(blob, name); IO.msg = `Zapisano plik ${name}.` + tail; C.settings(); return; }
  const subj = IO.exp ? sName(IO.exp) : 'wszystkie przedmioty';
  shareBlob(blob, name, `Fiszki: ${subj}`, `Fiszki z Akademii pamięci (${subj}), ${notes.length} szt.`)
    .then(r => { IO.msg = (r === 'cancel' ? '' : r === 'ok' ? 'Wysłano plik.' : `Ten telefon nie umie wysłać pliku – pobrałem ${name}. Dołącz go do e-maila.`) + tail; C.settings(); })
    .catch(() => { saveBlob(blob, name); });
}

/* ---------- obrazki ---------- */
/** zmniejsza obrazek do JPEG mieszczącego się w limicie (najpierw jakość, potem wymiary) */
function shrinkImage(img: HTMLImageElement): string {
  let side = 800, q = 0.72, out = '';
  for (let i = 0; i < 8; i++) {
    const k = Math.min(1, side / Math.max(img.width, img.height)); const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(img.width * k)); cv.height = Math.max(1, Math.round(img.height * k));
    const g = cv.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(img, 0, 0, cv.width, cv.height);
    out = cv.toDataURL('image/jpeg', q); if (out.length <= IMG_IDEAL_CHARS) break;
    if (q > 0.5) q -= 0.1; else side = Math.round(side * 0.8);
  }
  return out;
}
const IMG_IDEAL_CHARS = 120_000;
/** wolne miejsce na obrazek: edycja istniejącej fiszki obrazkowej albo poniżej limitu */
const imageSlot = () => (!!ED?.id && mem().notes.some(n => n.id === ED!.id && n.type === 'image')) || imageCount(mem()) < IMG_MAX_NOTES;
function loadImage(file: File) {
  if (ED && !imageSlot()) { ED.err = `Masz już ${IMG_MAX_NOTES} fiszek z obrazkiem – usuń którąś, żeby dodać nową.`; C.render(); return; }
  const url = URL.createObjectURL(file); const img = new Image();
  img.onload = () => { URL.revokeObjectURL(url); const d = shrinkImage(img);
    if (ED) { if (d.length > IMG_MAX_CHARS) ED.err = 'Obrazek jest za duży – wybierz mniejszy albo przytnij zdjęcie.'; else { ED.img = d; ED.masks = []; ED.err = ''; } } C.render(); };
  img.onerror = () => { URL.revokeObjectURL(url); if (ED) ED.err = 'Nie udało się wczytać obrazka.'; C.render(); };
  img.src = url;
}

/* ---------- akcje ---------- */
function readEd() { document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('[data-mf]').forEach(el => edField(el)); }
function edField(el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) {
  if (!ED) return; const k = el.dataset.mf!;
  if (k === 'front' || k === 'back') ED[k] = el.value;
  else if (k === 'subject') { ED.subject = el.value as SubjId; ED.deck = firstDeck(ED.subject); }
  else if (k === 'deck') ED.deck = el.value;
  else if (/^p[ab]\d+$/.test(k)) ED.pairs[+k.slice(2)][k[1] === 'a' ? 0 : 1] = el.value;
}
function rateNow(g: Rating) {
  const id = Q[QI], c = cardById(id), n = c && noteById(c.note); if (!c || !n || !FLIP) return;
  const out = rate(mem(), id, g, Date.now(), exams(), Date.now() - T0, { hand: !!HAND, pairs: n.type === 'pairs', exam: !!SES.exam });
  if (!out) return;
  // „Jeszcze nie”: fiszka wraca raz w tej sesji (za kilka kart); przy drugiej pomyłce czeka do jutra – bez męczenia ucznia
  if (out.again && Q.filter(x => x === id).length < 2) Q.splice(Math.min(Q.length, QI + 4), 0, id);
  if(g<3)difficult.add(id);else difficult.delete(id);
  SES.n++; SES.xp += out.xp; SES.ach.push(...out.ach);
  if (g >= 3) { SES.ok++; SES.combo++; SES.best = Math.max(SES.best, SES.combo); } else if (g === 1) SES.combo = 0;
  QI++; FLIP = false; HAND = ''; T0 = Date.now();
  if (QI >= Q.length) { ACTIVE = false; if (!buildSession(mem(), { exams: exams() }).length) { const b = finishDay(mem()); SES.xp += b; } }
  resetPair(); persist(); C.render(); scrollTo(0, 0);
}
export function memAct(a: string, el: HTMLElement): boolean {
  if (!a.startsWith('mem-')) return false;
  const v = el.dataset.v || '', s = el.dataset.s as SubjId | undefined, d = el.dataset.d;
  MSG = '';
  switch (a) {
    case 'mem-difficult': {
      const ids=[...difficult].filter(id=>cardById(id))
      if(!ids.length)break
      startMemory()
      Q=ids; ACTIVE=true; SES.label='Trudniejsze fiszki'; INTRO=new Set(ids); resetPair()
      C.open();break
    }
    case 'mem-start': startMemory({ subject: s || undefined, deck: d, limit: el.dataset.n ? +el.dataset.n : undefined }); C.open(); break;
    case 'mem-intro': { const id = Q[QI]; INTRO.add(id); Q.splice(Math.min(Q.length, QI + 4), 0, id); QI++; FLIP = false; HAND = ''; T0 = Date.now(); resetPair(); C.render(); scrollTo(0, 0); break; }
    case 'mem-exam': startMemory({ exam: { subj: s!, dz: d || '', date: el.dataset.t! } }); C.open(); break;
    case 'mem-tab': openMemory(v as Tab, s); if (s) FIL.deck = d ?? '*'; C.open(); break;
    case 'mem-flip': FLIP = true; C.render(); break;
    case 'mem-rate': rateNow(+v as Rating); break;
    case 'mem-stop': ACTIVE = false; C.render(); break;
    case 'mem-hand-clear': HAND = ''; C.render(); break;
    case 'mem-pl': PAIR.sel = +v; PAIR.bad = -1; C.render(); break;
    case 'mem-pr': { if (PAIR.sel < 0) break; if (+v === PAIR.sel) { PAIR.done.push(+v); PAIR.sel = -1; PAIR.bad = -1; const n = noteById(cardById(Q[QI])!.note)!; if (PAIR.done.length >= (n.pairs || []).length) FLIP = true; } else { PAIR.err++; PAIR.bad = +v; } C.render(); break; }
    case 'mem-new': mem().set.newPerDay = +v; persist(); C.render(); break;
    case 'mem-more': FIL.n += 60; C.render(); break;
    case 'mem-new-card': ED = { type: 'basic', subject: FIL.subject || 'math', deck: FIL.subject && FIL.deck !== '*' && FIL.deck ? FIL.deck : firstDeck(FIL.subject || 'math'), front: '', back: '', masks: [], pairs: [['', ''], ['', ''], ['', '']], err: '' }; TAB = 'cards'; C.render(); break;
    case 'mem-edit': { const n = noteById(v); if (!n) break; ED = { id: n.id, type: n.type, subject: n.subject, deck: n.deck, front: n.front, back: n.back, img: n.img, masks: (n.masks || []).map(k => ({ ...k })), pairs: (n.pairs || []).map(p => [...p] as [string, string]), err: '' }; TAB = 'cards'; if (ACTIVE) ACTIVE = false; C.open(); break; }
    case 'mem-type': readEd(); if (ED) { ED.type = v as NoteType; ED.err = ''; } C.render(); break;
    case 'mem-pair-add': readEd(); ED?.pairs.push(['', '']); C.render(); break;
    case 'mem-pair-del': readEd(); ED?.pairs.splice(+v, 1); C.render(); break;
    case 'mem-mask-del': ED?.masks.splice(+v, 1); C.render(); break;
    case 'mem-cancel': ED = null; C.render(); break;
    case 'mem-save': {
      readEd(); const e = ED!; const data = { subject: e.subject, deck: e.deck, type: e.type, front: e.type === 'image' && !e.front.trim() ? '' : e.front, back: e.back, ...(e.type === 'image' ? { img: e.img, masks: e.masks } : {}), ...(e.type === 'pairs' ? { pairs: e.pairs } : {}) };
      const pre = noteError(data); if (pre) { e.err = pre; C.render(); break; }
      const r = e.id ? updateNote(mem(), e.id, data) : addNote(mem(), { ...data, src: 'user' });
      if (!r.ok) { e.err = r.error; C.render(); break; }
      const ach = rateAchCheck();
      if (persist()) { MSG = (e.id ? 'Zapisano zmiany.' : 'Dodano fiszkę – pojawi się w nauce.') + (ach ? ' ' + ach : ''); ED = null; } C.render(); break;
    }
    case 'mem-del': DELC = v; C.render(); break;
    case 'mem-del-no': DELC = ''; C.render(); break;
    case 'mem-del-ok': deleteNote(mem(), v); DELC = ''; persist(); MSG = 'Usunięto fiszkę.'; C.render(); break;
    case 'mem-exp': exportFile(v === 'save' ? 'save' : 'share'); break;
    case 'mem-paste': doImport((document.getElementById('mem-paste') as HTMLTextAreaElement)?.value || ''); break;
    default: return false;
  }
  return true;
}
function rateAchCheck(): string {
  const got = checkAch(mem()).map(id => ACHS.find(a => a.id === id)!);
  return got.length ? 'Nowe osiągnięcie: ' + got.map(a => a.icon + ' ' + a.name).join(', ') + '!' : '';
}
export function memInput(el: HTMLElement): boolean {
  const t = el as HTMLInputElement;
  if (t.dataset.mf) { edField(t); if (t.dataset.mf === 'front' && ED?.type === 'cloze') { const p = document.querySelector('.mm-preview'); if (p) p.innerHTML = clozeRender(t.value, 0, false, esc); } return true; }
  if (t.id === 'mem-fq') { FIL.q = t.value; FIL.n = 40; const pos = t.selectionStart; C.render(); const n = document.getElementById('mem-fq') as HTMLInputElement | null; if (n) { n.focus(); n.setSelectionRange(pos, pos); } return true; }
  return false;
}
export function memChange(el: HTMLElement): boolean {
  const t = el as HTMLInputElement;
  if (t.dataset.mf === 'subject') { edField(t); C.render(); return true; }
  if (t.dataset.mf) { edField(t); return true; }
  if (t.id === 'mem-fs') { FIL.subject = t.value as SubjId | ''; FIL.deck = '*'; FIL.n = 40; C.render(); return true; }
  if (t.id === 'mem-fd') { FIL.deck = t.value; FIL.n = 40; C.render(); return true; }
  if (t.id === 'mem-hand') { mem().set.hand = t.checked; persist(); return true; }
  if (t.id === 'mem-is') { IO.subject = t.value as SubjId; IO.deck = firstDeck(IO.subject); C.settings(); return true; }
  if (t.id === 'mem-es') { IO.exp = t.value as '' | SubjId; IO.msg = ''; C.settings(); return true; }
  if (t.id === 'mem-ef') { IO.fmt = t.value as 'csv' | 'anki' | 'json'; IO.msg = ''; C.settings(); return true; }
  if (t.id === 'mem-id') { IO.deck = t.value; return true; }
  if (t.id === 'mem-img' && t.files?.[0]) { readEd(); loadImage(t.files[0]); t.value = ''; return true; }
  if (t.id === 'mem-import' && t.files?.[0]) { const f = t.files[0]; f.text().then(x => doImport(x, f.name)); t.value = ''; return true; }
  return false;
}
let VIS = false;
export const memVisible = (on: boolean) => { VIS = on; };
document.addEventListener('keydown', e => {
  if (!VIS || !ACTIVE || TAB !== 'learn') return; const tg = e.target as HTMLElement; if (/INPUT|TEXTAREA|SELECT/.test(tg.tagName)) return;
  if ((e.key === ' ' || e.key === 'Enter') && !FLIP && document.querySelector('.mm-show')) { e.preventDefault(); FLIP = true; C.render(); }
  else if (FLIP && /^[1-4]$/.test(e.key)) { e.preventDefault(); rateNow(+e.key as Rating); }
});

/** po wyrenderowaniu: pisanie odręczne i rysowanie zasłon */
export function mountMemory() {
  const cv = document.getElementById('mm-canvas') as HTMLCanvasElement | null;
  if (cv) {
    const r = cv.getBoundingClientRect(), dpr = devicePixelRatio || 1; cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    const g = cv.getContext('2d')!; g.scale(dpr, dpr); g.lineCap = g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = getComputedStyle(cv).color || '#111';
    if (HAND) { const im = new Image(); im.onload = () => g.drawImage(im, 0, 0, r.width, r.height); im.src = HAND; }
    let down = false;
    const pt = (e: PointerEvent) => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); const [x, y] = pt(e); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.1, y + 0.1); g.stroke(); };
    cv.onpointermove = e => { if (!down) return; const [x, y] = pt(e); g.lineTo(x, y); g.stroke(); };
    cv.onpointerup = cv.onpointercancel = () => { if (!down) return; down = false; HAND = cv.toDataURL('image/png'); };
  }
  const ed = document.getElementById('io-ed');
  if (ed && ED) {
    let st: [number, number] | null = null; let tmp: HTMLDivElement | null = null;
    const pt = (e: PointerEvent): [number, number] => { const b = ed.getBoundingClientRect(); return [Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), Math.min(1, Math.max(0, (e.clientY - b.top) / b.height))]; };
    ed.onpointerdown = e => { if ((e.target as HTMLElement).closest('[data-act]')) return; e.preventDefault(); ed.setPointerCapture(e.pointerId); st = pt(e); tmp = document.createElement('div'); tmp.className = 'io-m'; ed.appendChild(tmp); };
    ed.onpointermove = e => { if (!st || !tmp) return; const [x, y] = pt(e); Object.assign(tmp.style, { left: Math.min(x, st[0]) * 100 + '%', top: Math.min(y, st[1]) * 100 + '%', width: Math.abs(x - st[0]) * 100 + '%', height: Math.abs(y - st[1]) * 100 + '%' }); };
    ed.onpointerup = e => { if (!st || !tmp) return; const tmp2 = tmp; const [x, y] = pt(e); const k = { x: Math.min(x, st[0]), y: Math.min(y, st[1]), w: Math.abs(x - st[0]), h: Math.abs(y - st[1]) }; st = null; tmp = null;
      if (k.w > 0.03 && k.h > 0.03 && ED) { ED.masks.push(k); ED.err = ''; tmp2.innerHTML = `<button class="io-x" data-act="mem-mask-del" data-v="${ED.masks.length - 1}" aria-label="Usuń zasłonę ${ED.masks.length}">✕</button>${ED.masks.length}`; } else tmp2.remove(); };
  }
}
export const memPlain = plain;
export const memAnswers = clozeAnswers;
/** skrót dla ekranu „Dzisiaj”: fiszki na dziś i opanowanie przedmiotu */
export function memSubject(s: SubjId): { due: number; pct: number; total: number } {
  const st = stats(mem(), s); return { due: buildSession(mem(), { subject: s, exams: exams(), lessonSoon: lessonSoon() }).length, pct: st.pct, total: st.total };
}

/* ======================= React (V3): Nauka – strona główna i panel fiszek ======================= */
const Bar = ({ pct }: { pct: number }) => <span className="mm-bar" aria-hidden="true"><i style={{ width: `${Math.max(2, Math.min(100, pct))}%` }} /></span>;
const scopeAttrs = (subject?: SubjId, deck?: string): Record<string, string> => deck != null ? { 'data-s': String(subject), 'data-d': deck } : subject ? { 'data-s': subject } : {};
/** panel „🗂️ Fiszki” (strona Nauka, Postępy, przedmiot, dział) – ten sam DOM co memoryPanel() */
export function MemoryPanel({ subject, deck, fold, children }: { subject?: SubjId; deck?: string; fold?: string; children?: any }) {
  const m = mem(), st = stats(m, subject, Date.now(), deck), lv = levelOf(m.xp);
  const q = buildSession(m, { subject, deck, exams: exams(), lessonSoon: lessonSoon() });
  const cs = q.map(id => cardById(id)!); const nNew = cs.filter(c => c.f.state === 0).length, nRev = cs.length - nNew;
  const ex = exams().filter(e => (!subject || e.subj === subject) && (!deck || !e.dz || e.dz === deck)).sort((a, b) => a.date.localeCompare(b.date))[0];
  const soon = !subject ? lessonSoon() : [];
  const sc = scopeAttrs(subject, deck);
  const lvl = subject ? null : <span className="mm-lv" title="Poziom">{`Poz. ${lv.level} · ${m.xp} XP`}</span>;
  const body = <><p className="mm-today">{q.length ? <>Na dziś: <b>{nRev}</b>{` ${plural(nRev, 'powtórka', 'powtórki', 'powtórek')} i `}<b>{nNew}</b>{` ${plural(nNew, 'nowa fiszka', 'nowe fiszki', 'nowych fiszek')}`}</> : 'Cel na dziś zrobiony! 🎉 Chcesz więcej? Weź dodatkową porcję.'}{st.streak > 1 ? ` · 🔥 ${st.streak} dni z rzędu` : ''}</p>
    <div className="mm-prog"><Bar pct={st.todayN + q.length ? st.todayN / (st.todayN + q.length) * 100 : 0} /><span className="note-s">{`Dziś: ${st.todayN} ${plural(st.todayN, 'odpowiedź', 'odpowiedzi', 'odpowiedzi')}${q.length ? ` · zostało ${q.length}` : ' ✓'} · poznane ${st.total - st.fresh} · utrwalone ${st.mastered}`}</span></div>
    {ex ? <p className="ex-line"><b className="ex-i">!</b>{` Sprawdzian: ${sName(ex.subj as SubjId)}${ex.dz ? ' – ' + deckName({ subject: ex.subj as SubjId, deck: ex.dz }) : ''} `}<b>{shortDate(ex.date)}</b>{` (${whenTxt(ex.date)}) `}<button className="soft" data-act="mem-exam" data-s={ex.subj} data-d={ex.dz} data-t={ex.date}>Powtórka przed sprawdzianem</button></p> : null}
    {soon.length ? <p className="note-s">{`Następna lekcja: ${soon.map(sName).join(', ')} – te fiszki są pierwsze w kolejce.`}</p> : null}
    <div className="row"><button className="primary" data-act="mem-start" {...sc} disabled={!(q.length || st.total)}>{q.length ? `Ucz się (${q.length})` : 'Dodatkowa porcja ＋'}</button>{q.length > 5 ? <button className="soft" data-act="mem-start" data-n="5" {...sc}>Szybka piątka ⚡</button> : null}<button className="soft" data-act="mem-tab" data-v="cards" {...sc}>Przeglądaj fiszki</button><button className="soft" data-act="mem-tab" data-v="stats" {...sc}>Postępy fiszek</button></div>{children}</>;
  return fold ? <Fold k={fold} title="🗂️ Fiszki" extra={lvl} cls="mm-panel"><div className="mm-xp"><b>{`Poziom ${lv.level}`}</b><Bar pct={(m.xp - lv.from) / (lv.to - lv.from) * 100} /><span className="note-s">{`${m.xp} / ${lv.to} XP`}</span></div>{body}</Fold>
    : <section className="card stack mm-panel"><div className="row mm-h"><h2>🗂️ Fiszki</h2>{lvl}</div>{body}</section>;
}
import {art} from './missionArt'
function LearnHome() {
  const m = mem(), done = SES.n > 0;
  const ex = exams().slice().sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4);
  return <>{done ? <section className="card stack mm-done"><h2>Brawo! Sesja zakończona 🎉</h2><p>{`${SES.label}: ${SES.n} ${plural(SES.n, 'odpowiedź', 'odpowiedzi', 'odpowiedzi')} · umiesz ${SES.ok} · +${SES.xp} XP${SES.best >= 3 ? ` · najlepsza seria 🔥 ${SES.best}` : ''}`}</p><p className="note-s">Fiszki, których jeszcze nie umiesz, wrócą jutro – tak działa pamięć: każda powtórka utrwala je mocniej.</p>
      {difficult.size>0&&<button className="soft" data-act="mem-difficult">Powtórz trudniejsze fiszki ({difficult.size})</button>}
      {SES.ach.length ? <div className="mm-achs">{SES.ach.map(id => { const a = ACHS.find(x => x.id === id)!; return <div className="mm-ach on" key={id}><span>{a.icon}</span><b>{a.name}</b><small>{a.desc}</small></div>; })}</div> : null}</section> : null}
    {C.subjectsR ? C.subjectsR() : C.subjects ? <Legacy html={C.subjects()} /> : null}
    <button className="ku-cards" data-act="mem-start" data-n="8"><img alt="" src={art[6]}/><span>Poćwicz fiszki<small>Krótka seria na dziś →</small></span></button>
    <MemoryPanel fold="mem-panel">
      {ex.length ? <Fold k="mem-exams" title="Przed sprawdzianem">{ex.map(e => { const s = e.subj as SubjId; const st = stats(m, s, Date.now(), e.dz || undefined);
        return <div className="mm-row" key={e.date + e.subj + e.dz}><span><b>{sName(s)}</b>{e.dz ? ' – ' + deckName({ subject: s, deck: e.dz }) : ''}<br /><small className="note-s">{`${shortDate(e.date)} (${whenTxt(e.date)}) · ${st.total} ${plural(st.total, 'fiszka', 'fiszki', 'fiszek')} · opanowanie ${st.pct}%`}</small></span><button className="soft" data-act="mem-exam" data-s={s} data-d={e.dz} data-t={e.date} disabled={!st.total}>Powtórz</button></div>; })}</Fold> : null}
      <Fold k="mem-subj" title="Przedmioty i działy" note="Ucz się z całego przedmiotu albo wybierz dział (I, II, III…). Liczba = fiszki na dziś, „+” = dodatkowa porcja ponad dzienny limit.">{SUBJ_IDS.map(s => { const q = buildSession(m, { subject: s, exams: exams() }).length, st = stats(m, s);
        return <div className="mm-subj" key={s} style={{ '--c': cv(s) }}><div className="mm-row"><span className="mm-dot" /><span className="mm-grow"><b>{sName(s)}</b><Bar pct={st.total ? (st.total - st.fresh) / st.total * 100 : 0} /><small className="note-s">{`poznane ${st.total - st.fresh} z ${st.total} · utrwalone ${st.mastered}`}</small></span></div>
          <div className="mm-decks" role="group" aria-label={`${sName(s)}: wybierz zakres`}><button className="chip mm-all" data-act="mem-start" data-s={s} disabled={!st.total}>Cały przedmiot{q ? <>{' '}<b>{q}</b></> : st.total ? <>{' '}<b className="mm-plus" title="dodatkowa porcja">+</b></> : null}</button>{decksOf(s).map((d, i) => { const k = buildSession(m, { subject: s, deck: d.id, exams: exams() }).length; const t = stats(m, s, Date.now(), d.id).total;
            return t ? <button key={d.id} className="chip mm-rom" data-act="mem-start" data-s={s} data-d={d.id} title={d.name} aria-label={`Dział ${ROMAN[i]}: ${d.name}, ${k ? `${k} na dziś` : 'dodatkowa porcja'}`}><span>{ROMAN[i] || i + 1}</span>{k ? <b>{k}</b> : <b className="mm-plus">+</b>}</button> : null; })}</div></div>; })}</Fold>
      <Fold k="mem-set" title="Ustawienia nauki"><p className="note-s">{`Nowe fiszki dziennie (dziś wprowadzone: ${newToday(m)})`}</p>
        <div className="seg">{[5, 10, 15, 20].map(k => <button key={k} className={m.set.newPerDay === k ? 'on' : ''} data-act="mem-new" data-v={k}>{k}</button>)}</div>
        <label className="mm-check"><input type="checkbox" id="mem-hand" defaultChecked={m.set.hand} /> ✍️ Odpowiadaj odręcznie (napisz palcem lub rysikiem, potem porównaj)</label>
        <p className="note-s">Harmonogram FSRS: aplikacja sama wybiera dzień powtórki tak, żeby pamiętać ok. 90% fiszek. Przed zapowiedzianym sprawdzianem fiszki z działu wracają najpóźniej dzień wcześniej.</p></Fold>
    </MemoryPanel>
    {C.extraR ? C.extraR() : C.extra ? <Legacy html={C.extra()} /> : null}</>;
}
/** zakładka Nauka w React: strona główna, sesja, lista fiszek, edytor, statystyki */
export function memoryReact(): any {
  MSEQ++;
  const head = TAB === 'learn' ? <section className="hello mm-hello"><h1>Nauka</h1><p className="lead">Fiszki, powtórki przed sprawdzianem, przedmioty, gry i ustawienia nauki.</p></section>
    : <section className="hello mm-hello"><button className="ghost mm-back" data-act="mem-tab" data-v="learn">← Nauka</button><h1>{TAB === 'cards' ? 'Fiszki' : 'Postępy w fiszkach'}</h1></section>;
  return <>{head}{MSG ? <p className="mm-msg" role="status">{MSG}</p> : null}{TAB === 'learn' ? (ACTIVE ? <Session /> : <LearnHome />) : TAB === 'cards' ? (ED ? <Editor /> : <Cards />) : <Stats />}</>;
}

/* ======================= React (V3): sesja, lista fiszek, edytor, statystyki ======================= */
let MSEQ = 0; // pola formularzy odświeżane przy każdym renderze (jak dawny innerHTML) – klucz z numerem renderu
const fk = (id: string) => `${id}#${MSEQ}`;
const H = (html: string) => ({ dangerouslySetInnerHTML: { __html: html } });
const styleOf = (css: string) => Object.fromEntries(css.split(';').map(x => x.split(':')).filter(x => x.length > 1 && x[0].trim()).map(([k, ...v]) => [k.trim().startsWith('--') ? k.trim() : k.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase()), v.join(':').trim()]));
function Session() {
  const c = cardById(Q[QI]), n = c && noteById(c.note);
  if (!c || !n) { ACTIVE = false; return <LearnHome />; }
  const m = mem(), ex = examFor(n, exams());
  const hand = m.set.hand && n.type !== 'pairs';
  const pv = FLIP ? preview(c.f) : [];
  const sug = n.type === 'pairs' && FLIP ? (PAIR.err === 0 ? 3 : PAIR.err <= 2 ? 2 : 1) : 0;
  const tag = c.f.state === 0 ? 'nowa' : c.f.state === 2 ? 'powtórka' : 'w nauce';
  const intro = c.f.state === 0 && !INTRO.has(c.id) && n.type !== 'pairs';
  const head = <><div className="row mm-top"><span className="note-s">{`${QI + 1} / ${Q.length} · ${sName(n.subject)} · ${deckName(n)}`}</span><span className="mm-tag">{intro ? 'nowa – poznaj' : tag}</span>{SES.combo >= 3 ? <span className="mm-tag mm-combo">{`🔥 ${SES.combo} z rzędu`}</span> : null}{ex ? <span className="mm-tag ex">{`sprawdzian ${shortDate(ex.date)}`}</span> : null}</div>
    <Bar pct={QI / Q.length * 100} /></>;
  if (intro) {
    return <section className="card stack mm-card mm-intro" style={{ '--c': cv(n.subject) }} key={'i' + c.id}>{head}
      <p className="mm-intro-h">✨ Nowa fiszka – przeczytaj i zapamiętaj. Za chwilę o nią zapytam.</p>
      <div className="mm-face"><CardFace c={c} n={n} flip={true} /></div>
      <button className="primary mm-show" data-act="mem-intro">Zapamiętam! 👍</button>
      <div className="row"><button className="ghost" data-act="mem-stop">Zakończ</button></div></section>; }
  return <section className="card stack mm-card" style={{ '--c': cv(n.subject) }} key={'c' + c.id}>
    {head}
    <div className={'mm-face ku-face'+(FLIP?' turned':'')} data-act={!FLIP&&n.type!=='pairs'&&!hand?'mem-flip':undefined}><small>{FLIP?'ODPOWIEDŹ':'PYTANIE'}</small><CardFace c={c} n={n} /></div>
    {hand ? (FLIP ? (HAND ? <div className="mm-hand-res"><span className="eyebrow">Twoja odpowiedź</span><img src={HAND} alt="Twoja odpowiedź napisana odręcznie" /></div> : null)
      : <div className="mm-hand"><span className="eyebrow">Napisz odpowiedź</span><canvas key={fk('cv')} id="mm-canvas" aria-label="Pole do pisania odręcznego" /><button className="soft" data-act="mem-hand-clear">Wyczyść</button></div>) : null}
    {FLIP ? <><p className="mm-rate-q">Jak Ci poszło?</p><div className="mm-rate mm-rate3">{([[1, 'Powtórz', 'wróci za chwilę'], [2, 'Prawie', backWhen(pv[1])], [3, 'Umiem', backWhen(pv[2])]] as const).map(([g, t, w]) => <button key={g} className={`mm-r r${g}${sug === g ? ' sug' : ''}`} data-act="mem-rate" data-v={g}><b>{t}</b><small>{w}</small></button>)}</div></>
      : n.type === 'pairs' ? null : <button className="primary mm-show" data-act="mem-flip">Odwróć fiszkę</button>}
    <div className="row"><button className="ghost" data-act="mem-stop">Zakończ</button></div></section>;
}
function Cards() {
  const m = mem(); const qn = FIL.q.trim().toLowerCase();
  const list = m.notes.filter(n => (!FIL.subject || n.subject === FIL.subject) && (!FIL.subject || FIL.deck === '*' || n.deck === FIL.deck) && (!qn || (n.front + ' ' + n.back + ' ' + (n.pairs || []).flat().join(' ')).toLowerCase().includes(qn)));
  const cs = new Map<string, Card[]>(); for (const c of m.cards) { const a = cs.get(c.note) || []; a.push(c); cs.set(c.note, a); }
  const st = (n: Note) => { const a = cs.get(n.id) || []; if (a.every(c => c.f.state === 0)) return ['nowa', 'st-new']; const r = Math.min(...a.map(c => c.f.state === 2 && c.f.stab >= 21 ? 1 : cardR(c.f))); return r >= 1 ? ['utrwalona', 'st-top'] : r >= 0.8 ? ['w powtórkach', 'st-mid'] : ['do powtórki', 'st-low']; };
  const counts = SUBJ_IDS.map(s => m.notes.filter(n => n.subject === s).length);
  return <section className="card stack"><div className="row"><button className="primary" data-act="mem-new-card">＋ Nowa fiszka</button></div>
    <div className="mm-filters"><label>Przedmiot <select key={fk('fs')} id="mem-fs" {...H(subjOpts(FIL.subject, true))} /></label>
      {FIL.subject ? <label>Dział <select key={fk('fd')} id="mem-fd" {...H(deckOpts(FIL.subject, FIL.deck, true))} /></label> : null}
      <label>Szukaj <input key={fk('fq')} id="mem-fq" type="search" defaultValue={FIL.q} placeholder="słowo z fiszki" /></label></div>
    <p className="note-s">{`${list.length} ${plural(list.length, 'fiszka', 'fiszki', 'fiszek')}${FIL.subject ? '' : ' · ' + SUBJ_IDS.map((s, i) => `${sName(s)}: ${counts[i]}`).join(' · ')}`}</p>
    <div className="mm-list">{list.slice(0, FIL.n).map(n => { const [t, k] = st(n); return <div className="mm-item" key={n.id}><span className="mm-ti" title={TYPES.find(x => x[0] === n.type)![1]} {...H(tIcon(n.type))} />
      <span className="mm-grow">{n.type === 'cloze' ? <b {...H(clozeRender(n.front, -1, false, esc))} /> : <b>{n.type === 'image' ? 'Obrazek' + (n.front ? ': ' + n.front : '') : n.front}</b>}{n.type === 'basic' || n.type === 'reverse' ? <small>{n.back}</small> : n.type === 'pairs' ? <small>{`${(n.pairs || []).length} par`}</small> : null}
        <small className="note-s">{`${sName(n.subject)} · ${deckName(n)}${n.src === 'mistake' ? ' · z błędu' : n.src === 'user' ? ' · własna' : n.src === 'import' ? ' · import' : ''} · `}<span className={`mm-st ${k}`}>{t}</span></small></span>
      {DELC === n.id ? <span className="row"><button className="soft danger" data-act="mem-del-ok" data-v={n.id}>Usuń</button><button className="soft" data-act="mem-del-no">Nie</button></span> : <span className="row"><button className="soft" data-act="mem-edit" data-v={n.id} aria-label="Edytuj">✏️</button><button className="soft" data-act="mem-del" data-v={n.id} aria-label="Usuń">🗑</button></span>}</div>; })}</div>
    {list.length > FIL.n ? <button className="soft" data-act="mem-more">{`Pokaż więcej (${list.length - FIL.n})`}</button> : null}</section>;
}
function Editor() {
  const e = ED!;
  const f = (id: string, label: string, v: string, ph = '', rows = 2) => <label key={id}>{label}<textarea key={fk(id)} data-mf={id} rows={rows} maxLength={1000} placeholder={ph} defaultValue={v} /></label>;
  let body: any;
  if (e.type === 'basic' || e.type === 'reverse') body = <>{f('front', e.type === 'reverse' ? 'Strona 1 (np. słowo po angielsku)' : 'Pytanie', e.front)}{f('back', e.type === 'reverse' ? 'Strona 2 (np. tłumaczenie)' : 'Odpowiedź', e.back)}{e.type === 'reverse' ? <p className="note-s">Powstaną dwie karty: 1 → 2 i 2 → 1.</p> : null}</>;
  else if (e.type === 'cloze') body = <>{f('front', 'Tekst z lukami', e.front, 'Stolicą Polski jest [Warszawa].', 3)}<p className="note-s">Słowo do ukrycia wpisz w nawiasach kwadratowych. Każda luka = osobna karta.</p>{e.front ? <div className="mm-preview" {...H(clozeRender(e.front, 0, false, esc))} /> : null}{f('back', 'Dodatkowa informacja (opcjonalnie)', e.back)}</>;
  else if (e.type === 'image') body = <>{f('front', 'Pytanie (opcjonalnie)', e.front, 'Co jest pod zasłoną?')}<label className="soft mm-file">{`📷 ${e.img ? 'Zmień obrazek' : 'Wybierz obrazek'}`}<input key={fk('img')} type="file" id="mem-img" accept="image/*" hidden /></label>
      <p className="note-s">Obrazek zostaje tylko na tym urządzeniu (i w kopii zapasowej). Przeciągnij palcem po obrazku, żeby zasłonić fragment – każda zasłona to osobna karta.</p>
      {e.img ? <div className="io io-ed" id="io-ed" {...H(`<img src="${e.img}" alt="Obrazek do zasłonięcia" draggable="false">${e.masks.map((k, i) => `<div class="io-m" style="${maskStyle(k)}"><button class="io-x" data-act="mem-mask-del" data-v="${i}" aria-label="Usuń zasłonę ${i + 1}">✕</button>${i + 1}</div>`).join('')}`)} /> : null}{f('back', 'Opis po odsłonięciu (opcjonalnie)', e.back)}</>;
  else body = <>{f('front', 'Tytuł zestawu par', e.front, 'np. Zwierzęta – angielski')}<div className="mm-pairs-ed">{e.pairs.map((p, i) => <div className="row" key={i}><input key={fk('pa' + i)} data-mf={`pa${i}`} defaultValue={p[0]} maxLength={200} aria-label={`Para ${i + 1}, lewa`} /><span>=</span><input key={fk('pb' + i)} data-mf={`pb${i}`} defaultValue={p[1]} maxLength={200} aria-label={`Para ${i + 1}, prawa`} /><button className="soft" data-act="mem-pair-del" data-v={i} aria-label="Usuń parę">✕</button></div>)}</div>{e.pairs.length < 8 ? <button className="soft" data-act="mem-pair-add">＋ Para</button> : null}</>;
  return <section className="card stack mm-ed"><h2>{e.id ? 'Edytuj fiszkę' : 'Nowa fiszka'}</h2>
    <div className="mm-types" role="group" aria-label="Rodzaj fiszki">{TYPES.map(([k, t, i]) => <button key={k} className={'chip' + (e.type === k ? ' on' : '')} data-act="mem-type" data-v={k} disabled={!!e.id && k !== e.type}>{`${i} ${t}`}</button>)}</div>
    <div className="mm-filters"><label>Przedmiot <select key={fk('su')} data-mf="subject" {...H(subjOpts(e.subject))} /></label><label>Dział <select key={fk('de')} data-mf="deck" {...H(deckOpts(e.subject, e.deck))} /></label></div>
    {body}
    {e.err ? <p className="warn" role="alert">{e.err}</p> : null}
    <div className="row"><button className="primary" data-act="mem-save">Zapisz</button><button className="ghost" data-act="mem-cancel">Anuluj</button></div></section>;
}
function Stats() {
  const m = mem(), now = Date.now(), st = stats(m, undefined, now), today = m.days[todayYmd()];
  const hm = heatmap(m, 18, now), fc = forecast(m, 7, now), mx = Math.max(1, ...fc);
  const lvl = (n: number) => n < 0 ? 'x' : n === 0 ? 0 : n < 10 ? 1 : n < 25 ? 2 : n < 50 ? 3 : 4;
  const hist = Object.entries(m.days).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 14);
  const WD = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb', 'Nd'];
  const K = ({ b, s }: { b: any; s: string }) => <div><b>{b}</b><small>{s}</small></div>;
  return <><Fold k="st-today" title="Dziś"><div className="mm-kpis">
      <K b={today?.n || 0} s="odpowiedzi" /><K b={`${today?.n ? Math.round(today.ok / today.n * 100) : 0}%`} s="pamiętane" />
      <K b={Math.round((today?.ms || 0) / 60000)} s="min nauki" /><K b={st.streak} s={`${plural(st.streak, 'dzień', 'dni', 'dni')} z rzędu`} />
      <K b={`${st.retention ?? '–'}${st.retention != null ? '%' : ''}`} s="pamiętane w powtórkach (30 dni)" /><K b={st.reviews} s="odpowiedzi łącznie" /></div></Fold>
    <Fold k="st-heat" title="Mapa aktywności"><div className="mm-heat" role="img" aria-label="Mapa aktywności z ostatnich 18 tygodni">
      <div className="mm-hw">{WD.map((d, i) => <span key={i}>{i % 2 ? '' : d}</span>)}</div>{hm.map((w, wi) => <div className="mm-hc" key={wi}>{w.map(d => <i key={d.ymd} className={`h${lvl(d.n)}`} title={`${d.ymd}: ${Math.max(0, d.n)}`} />)}</div>)}</div>
      <p className="mm-hk note-s">mniej <i className="h0" /><i className="h1" /><i className="h2" /><i className="h3" /><i className="h4" /> więcej</p></Fold>
    <Fold k="st-fc" title="Prognoza powtórek"><div className="mm-fc">{fc.map((n, i) => <div key={i}><span className="mm-fcb" style={{ height: `${Math.round(n / mx * 70) + 2}px` }} /><b>{n}</b><small>{i === 0 ? 'dziś' : i === 1 ? 'jutro' : WD[(new Date(now + i * 864e5).getDay() + 6) % 7]}</small></div>)}</div></Fold>
    <Fold k="st-mast" title="Opanowanie materiału"><p className="note-s mm-leg"><span className="k k1" />utrwalone <span className="k k2" />w powtórkach <span className="k k3" />w nauce <span className="k k4" />nowe</p>
      {SUBJ_IDS.map(s => { const a = stats(m, s, now); const seg = (k: number, c: string) => a.total ? <i className={c} style={{ width: `${k / a.total * 100}%` }} /> : null;
        return <details className="mm-sub" style={{ '--c': cv(s) }} key={s}><summary><b>{sName(s)}</b><span className="mm-stack">{seg(a.mastered, 'k1')}{seg(a.young, 'k2')}{seg(a.learning, 'k3')}{seg(a.fresh, 'k4')}</span><span className="note-s">{`${a.pct}% · ${a.total}`}</span></summary>
          {['', ...decksOf(s).map(d => d.id)].map(dk => { const b = stats(m, s, now, dk); return b.total ? <div className="mm-row" key={dk || '-'}><span className="mm-grow">{deckName({ subject: s, deck: dk })}<br /><Bar pct={b.pct} /><small className="note-s">{`${b.pct}% · ${b.mastered}/${b.total} utrwalonych${b.due ? ` · ${b.due} do powtórki` : ''}`}</small></span><button className="soft" data-act="mem-start" data-s={s} data-d={dk}>Ucz się</button></div> : null; })}</details>; })}</Fold>
    <Fold k="st-ach" title="Osiągnięcia"><div className="mm-achs">{ACHS.map(a => <div key={a.id} className={'mm-ach' + (m.ach[a.id] ? ' on' : '')}><span>{m.ach[a.id] ? a.icon : '🔒'}</span><b>{a.name}</b><small>{a.desc}</small></div>)}</div></Fold>
    <Fold k="st-hist" title="Historia nauki">{hist.length ? <table className="mm-tab"><thead><tr><th>Dzień</th><th>Odpowiedzi</th><th>Pamiętane</th><th>Nowe</th><th>XP</th></tr></thead><tbody>{hist.map(([d, x]) => <tr key={d}><td>{shortDate(d)}</td><td>{x.n}</td><td>{`${x.n ? Math.round(x.ok / x.n * 100) : 0}%`}</td><td>{x.nw}</td><td>{x.xp}</td></tr>)}</tbody></table> : <p className="note-s">Jeszcze nie było nauki.</p>}</Fold></>;
}

/* ======================= React (V3): fragmenty Nauki ======================= */
/** <option> z listy [wartość, etykieta] – wybór przez defaultValue na <select> */
const Opts = ({ list }: { list: [string, string][] }) => <>{list.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</>;
export function CalMemory({ ymd }: { ymd: string }) {
  const n = dueOn(mem(), ymd); if (!n) return null;
  return <p className="mm-cal">🗂️ Powtórki fiszek: <b>{n}</b>{ymd === todayYmd() ? <>{' '}<button className="soft" data-act="mem-start">Ucz się</button></> : null}</p>;
}
function CardFace({ c, n, flip }: { c: Card; n: Note; flip?: boolean }) {
  const F = flip ?? FLIP;
  const back = n.back ? <div className="mm-back">{n.back}</div> : null;
  if (n.type === 'cloze') return <><div className="mm-q" {...H(clozeRender(n.front, c.ord, F, esc))} />{F ? back : null}</>;
  if (n.type === 'image') return <>{n.front ? <div className="mm-q">{n.front}</div> : null}<div className="io">{n.img ? <img src={n.img} alt="Obrazek fiszki" /> : null}{(n.masks || []).map((k, i) => i === c.ord && F ? null : <div key={i} className={'io-m' + (i === c.ord ? ' q' : '')} style={styleOf(maskStyle(k))}>{i === c.ord ? '?' : ''}</div>)}</div>{F ? back : null}</>;
  if (n.type === 'pairs') { const p = n.pairs || [];
    return <><div className="mm-q">{n.front || 'Dopasuj pary'}</div><div className="pairs"><div className="pcol">{p.map((x, i) => <button key={i} className={'chip' + (PAIR.done.includes(i) ? ' right' : PAIR.sel === i ? ' on' : '')} data-act="mem-pl" data-v={i} disabled={PAIR.done.includes(i)}>{x[0]}</button>)}</div>
      <div className="pcol">{PAIR.order.map(j => <button key={j} className={'chip' + (PAIR.done.includes(j) ? ' right' : PAIR.bad === j ? ' wrong' : '')} data-act="mem-pr" data-v={j} disabled={PAIR.done.includes(j)}>{p[j][1]}</button>)}</div></div>
      <p className="note-s">{F ? `Wszystkie pary dopasowane${PAIR.err ? `, pomyłki: ${PAIR.err}` : ' bez pomyłki!'}` : 'Stuknij słowo po lewej, a potem jego parę po prawej.'}</p></>; }
  const [f, b] = n.type === 'reverse' && c.ord === 1 ? [n.back, n.front] : [n.front, n.back];
  return <><div className="mm-q">{f}</div>{F ? <div className="mm-back">{b}</div> : null}</>;
}
export function MemSettings({ seq }: { seq: number }) {
  const n = mem().notes.filter(x => !IO.exp || x.subject === IO.exp).length;
  return <><p className="note">Fiszki zapisują się tylko na tym urządzeniu (i w kopii zapasowej). Tu przeniesiesz je do pliku, wyślesz e-mailem albo dodasz z pliku.</p>
    <h3>Eksport</h3>
    <div className="mm-filters"><label>Przedmiot <select key={'es' + seq} id="mem-es" defaultValue={IO.exp}><Opts list={[['', 'Wszystkie przedmioty'], ...SUBJ_IDS.map(x => [x, sName(x)] as [string, string])]} /></select></label>
      <label>Format <select key={'ef' + seq} id="mem-ef" defaultValue={IO.fmt}><Opts list={[['csv', 'CSV (Excel, Arkusze)'], ['anki', 'Anki (.txt)'], ['json', 'Kopia fiszek (.json)']]} /></select></label></div>
    <p className="note-s">{`${n} ${plural(n, 'fiszka', 'fiszki', 'fiszek')} do eksportu${IO.fmt !== 'json' ? ' (bez fiszek obrazkowych – są w pliku .json i w kopii zapasowej)' : ''}.`}</p>
    <div className="row"><button className="primary" data-act="mem-exp" data-v="share">✉️ Wyślij e-mailem</button><button className="soft" data-act="mem-exp" data-v="save">💾 Zapisz plik</button></div>
    <p className="note-s">„Wyślij e-mailem” otwiera Udostępnij – wybierz Mail, plik będzie załącznikiem. Plik Anki: w Anki Plik → Importuj. Format .apkg nie jest obsługiwany.</p>
    <h3>Import</h3>
    <p className="note-s">CSV/TXT z kolumnami <b>typ;przedmiot;dział;przód;tył</b> (jak w eksporcie) albo tylko <b>przód;tył</b> – wtedy do przedmiotu i działu wybranego niżej. Plik .json z eksportu też zadziała. Duplikaty są pomijane.</p>
    <div className="mm-filters"><label>Przedmiot <select key={'is' + seq} id="mem-is" defaultValue={IO.subject}><Opts list={subjList()} /></select></label><label>Dział <select key={'id' + seq} id="mem-id" defaultValue={IO.deck}><Opts list={deckList(IO.subject, IO.deck)} /></select></label></div>
    <div className="row"><label className="primary mm-file">📂 Wybierz plik<input key={'if' + seq} type="file" id="mem-import" accept=".csv,.txt,.tsv,.json,text/csv,text/plain,application/json" hidden={true} /></label></div>
    <label className="mm-paste">albo wklej tekst<textarea key={'pa' + seq} id="mem-paste" rows={3} placeholder={'pies;dog\nkot;cat'} /></label><button className="soft" data-act="mem-paste">Importuj wklejony tekst</button>
    {IO.msg ? <p className="mm-msg" role="status">{IO.msg}</p> : null}</>;
}
