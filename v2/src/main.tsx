import {assets} from './courierArt'
import {art} from './missionArt'
import { MissionSummary, SmartMath, smartAction, SubjectChoices, finishSmart, showSmartPlan } from './smartMath';
import type { SmartRun } from './core/smartMath';
import {Smart} from './smart';
import {markImported,recordImport,backup as backupSchedule} from './core/classPlan';
import {openSignal} from './signal';
import {PlayGate} from './playGate';
import {gameClock} from './core/playTime';
import {openChrono} from './chronoFrame';
import { ParentConfirm } from './parentGames';
/* Szkolne sprawdziany v2 – jeden silnik dla wszystkich przedmiotów.
   Widoki: hub (przedmioty) → przedmiot (działy) → dział (lekcje, umiejętności, sprawdziany) → trening / sprawdzian / sprawdzian szkolny. */
import { SUBJECTS } from '../content/index';
import { HOME_HERO, HOME_GRY, HOME_NAUKA, HOME_DZIEN, HOME_PLANER, HOME_POSTEPY } from './homeArt';
import { type Lesson, PLAN, PSUBJ, HOURS, DAYS, DAYS_SHORT, EXTRAS, ICONS, todayIdx, isWeekend, nextLessonDay, loadPlan, loadNotes, setNote, LNOTES, NMETA, NOTE_COLORS, dayNoteKeys, newDayNoteKey, isDayNote, noteColor, lessonKey, notesInPlan, savePlan, resetPlan, planEdited, LUNCH, ENDS, endMin, setBells } from '../content/plan';
import { parseShot, mergeShots, buildBells, toMin as tMin, hm as hmm } from './core/planOcr';
import { SHOTS, loadShots, addFiles, setPick, delShot, ocrAvailable, readShots } from './planShots';
import { P, chk, esc, gradeOf, LV, plural, shuffle } from './core/kit';
import { S, acc, addSession, record, recordGame, reset, stat, status, streakDays, save, migrateLegacy } from './core/store';
import { VARIANTS, grade as gradeSchool, spts, taskHTML, variantName, vName, type SResult, type Vals } from './core/school';
import { LOOKS, MODES, looksCSS, getLook, getMode, setLook, setMode, applyLook, applyAll, FONTS, lookAttrs, resolved, scheme, type Mode } from './themes';
import { factoryReset, download, restore, restoreArchive, hasNativeArchive, undoRestore, hasPrev, lastBackup, setReporter, shareFile, shareBlob, androidNative } from './core/backup';
import { makeXlsx, type Cell } from './core/xlsx';
import { mountGame, stopGames, type GameDef } from './core/games';
import { Obwod, obwBack, obwOpen } from './obwod';
import { Konst } from './konstelacja';
import {FlagamiFrame} from './flagami/FlagamiFrame';
import {flagamiEntry} from './flagami/entry';
import {flagamiOn} from './flagami/web';
import { Gramma } from './gramma';
import { R_KINDS, R_BLANK, R_MAX, REPORT_TO, rLoad, rStore, rCheck, rBody, rSubject, rMailto, type RDraft, type RKind } from './core/report';
import { load as obwLoad, type Circ } from './core/obwod';
import type { Ws } from './core/warsztat';
import { dayOff, loadOwn, setOwnOff, OWN, SCHOOL, OFFCFG, VOIVS, ferieOf, ranges, setOffCfg, setSchoolDays, offWithoutSchool } from './core/holidays';
import { addNp, delNp, loadNp, moveNp, readNp, WHO, whoTxt, type Who } from './core/notepad';
import { logHist, histWeek, histText, hDay, hTime, H_LABEL } from './core/history';
import { gameItems, gameBoard, agoTxt, ptsTxt, type GItem } from './core/topGames';
import { vAdvMap, vAdvPlanet, AdvMap, AdvPlanet, planets as advPlanets, nextMission, bossDef, finalDef, advEmblem, type AdvCtx } from './adventure';
import { daysTo, addExam, delExam, hwDone, hwPending, loadExams, toggleDone, upcoming, shortDate, whenTxt, ymd, todayYmd, type Exam } from './core/exams';
import { CUSTOM, CUSTOM_ICON, customById, addSubject, deleteSubject, addMaterial, deleteMaterial } from './core/custom';
import { aiPrompt, attachMy, deleteMy, importAI, keyHTML, loadMy, printHTML, saveNew } from './core/mytests';
import { putLn, delLn, loadLn, lnOf, lnOn, lnPairs, type LNote } from './core/lessonNotes';
import { memAddPairs, memRefreshSubjects, memSubject, memSettings, initMemory, memoryPanel, vMemory, memAct, memInput, memChange, mountMemory, memVisible, calMemory, memMistakes, openMemory, foldSec, memBusy, MemoryPanel, memoryReact, MemSettings, CalMemory } from './memoryUI';
import { vSync, Sync, syncAct, initSync, syncIdleCheck, isViewer, syncOn } from './syncUI';
import type { Dzial, Gen, Level, Question, SchoolTest, Skill, STask, Subject } from './core/types';
import { kv } from './infra/storage';
import { mountMathModule, type MathModule } from './mathHost';
import { Fragment, useState, useEffect, useLayoutEffect, useRef } from 'react';
import { showReact, Legacy, raw } from './ui/react';
import { GameHost } from './ui/GameHost';
import { SchoolTask, PrintSheet, printTasks } from './ui/school';
import { Fold } from './ui/Fold';
import { PREVIEW, DEMO, WEB_URL } from './infra/flags';
import {qrSvg} from './core/qr';
import {focusFor,focusById} from '../content/focus';
import { defaultName, isNewInstall } from './infra/install';

const $ = (s: string) => document.querySelector(s) as HTMLElement;

/* ---------- stan ---------- */
type View = 'home' | 'custom' | 'psubj' | 'plan' | 'hub' | 'subject' | 'dzial' | 'run' | 'result' | 'school' | 'progress' | 'math' | 'game' | 'memory' | 'games' | 'adv' | 'advp' | 'obw' | 'konst' | 'gramma' | 'flagami';
let GAME: GameDef | null = null;
let VIEW: View = 'home'; /* strona startowa po uruchomieniu (logo w lewym górnym rogu wraca na nią) */
let MFROM: View = 'hub';
let SUBJ: Subject = SUBJECTS[0];
let DZ: Dzial = SUBJ.dzialy[0];
interface Item { skill: Skill; q: Question; level: Level }
interface Run {
  smart?: SmartRun['mode'];
  example?: Question;
  /** „Uzupełnij odpowiedź.” po „Sprawdź” bez odpowiedzi – do następnej akcji (V3: stan zamiast dopisywania do DOM) */
  warn?: boolean;
  mode: 'train' | 'test'; label: string; skills: Skill[]; n: number; i: number;
  items: Item[]; vals: any[][]; res: ({ ok: boolean[]; pts: number; max: number; msg?: string } | null)[];
  hint: boolean[]; seen: Set<string>; fixedLevel?: Level; done: boolean;
}
let RUN: Run | null = null;
interface School { test: SchoolTest; variant: string; tasks: STask[]; vals: Vals; res: SResult | null }
let SCH: School | null = null;
let CONFIRM = false;
let SETTINGS = false;
let PDAY = todayIdx();
let NEDIT: string | null = null; // klucz lekcji, przy której edytujemy karteczkę
let BK = '';

/* ---------- pomocnicze ---------- */
const skillsOf = (d: Dzial) => d.lessons.flatMap(l => l.skills);
const playable = (sk: Skill[]) => sk.filter(s => s.gens.length);
function mastery(subj: string, sk: Skill[]): { pct: number | null; top: number; n: number } {
  const a = sk.map(s => acc(subj, s.id)).filter((x): x is number => x != null);
  return { pct: a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 100) : null, top: a.filter(x => x >= 0.8).length, n: sk.length };
}
const bar = (p: number | null) => `<div class="mini"><i class="c-${status(p == null ? null : p / 100)[0]}" style="width:${p ?? 0}%"></i></div>`;

function pickGen(sk: Skill, lv: Level): Gen {
  const ok = sk.gens.filter(g => g.l === lv);
  if (ok.length) return P(ok);
  const lower = sk.gens.filter(g => g.l < lv); if (lower.length) return P(lower);
  return P(sk.gens);
}
function makeItem(sk: Skill, lv: Level, seen: Set<string>): Item {
  let q = pickGen(sk, lv).f(), tries = 0;
  while (seen.has(q.key) && tries++ < 12) q = pickGen(sk, lv).f();
  seen.add(q.key); return { skill: sk, q, level: lv };
}
function gradeQ(q: Question, v: any[]) {
  const ok = q.type === 'num' ? q.fields.map((fd, k) => chk(fd, v[k])) : q.type === 'order' ? q.fields.map((_, k) => v[k] === k) : q.fields.map((fd, k) => v[k] === fd.ans);
  return { ok, pts: ok.filter(Boolean).length, max: q.fields.length };
}
const isEmpty = (q: Question, v: any[]) => q.type === 'one' ? v[0] == null : q.type === 'order' ? v.length < q.fields.length : q.fields.some((_, k) => v[k] == null || String(v[k]).trim() === '');
const verdict = (r: { pts: number; max: number }) => r.pts === r.max ? P(['Dobrze!', 'Świetnie!', 'Brawo!', 'Tak jest!']) : r.pts ? 'Prawie. Część jest dobrze.' : P(['Jeszcze nie.', 'Zobacz, jak to jest:']);

/* ---------- treść zadania ---------- */
function qBody(q: Question, ns: number, v: any[], locked: boolean, show: boolean): string {
  const dis = locked ? ' disabled' : ''; let h = `<div class="q-text">${q.html}</div>`;
  if (q.type === 'one') {
    const a = q.fields[0].ans;
    h += '<div class="opts">' + q.opts!.map((o, i) => { let c = 'opt'; if (v[0] === i) c += ' sel'; if (show && i === a) c += ' right'; if (show && v[0] === i && i !== a) c += ' wrong';
      return `<button class="${c}" data-act="pick" data-ns="${ns}" data-v="${i}"${dis}><span class="lt">${'ABCDE'[i]}</span><span>${o}</span></button>`; }).join('') + '</div>';
  } else if (q.type === 'sort') {
    h += '<div class="sorts">' + q.fields.map((fd, k) => { const x = v[k]; let rc = 'srow'; if (show) rc += x === fd.ans ? ' ok' : ' bad';
      return `<div class="${rc}"><span class="si">${fd.item}</span><span class="cats">${q.cats!.map((c, ci) => { let cc = 'chip'; if (x === ci) cc += ' on'; if (show && ci === fd.ans) cc += ' right'; if (show && x === ci && ci !== fd.ans) cc += ' wrong';
        return `<button class="${cc}" data-act="sort" data-ns="${ns}" data-k="${k}" data-v="${ci}"${dis}>${c}</button>`; }).join('')}</span></div>`; }).join('') + '</div>';
  } else if (q.type === 'num') {
    h += '<div class="sorts">' + q.fields.map((fd, k) => { const x = v[k] == null ? '' : v[k]; const good = show && chk(fd, x); let rc = 'srow nrow'; if (show) rc += good ? ' ok' : ' bad';
      return `<label class="${rc}"><span class="si">${fd.label || ''}</span><input class="num-in" type="text" inputmode="${fd.kind === 'n' ? 'numeric' : 'text'}" autocomplete="off" autocapitalize="off" spellcheck="false" data-nk="${k}" data-ns="${ns}" value="${esc(x)}"${dis} placeholder="${esc(fd.ph || '…')}">${fd.unit ? `<span class="unit">${fd.unit}</span>` : ''}${show && !good ? `<span class="fix">Poprawnie: ${esc(fd.ans)}</span>` : ''}</label>`; }).join('') + '</div>';
  } else {
    h += '<ol class="seq">' + q.fields.map((_, k) => { const it = v[k]; let c = 'slot'; if (it != null) c += ' full'; if (show) c += it === k ? ' ok' : ' bad';
      return `<li class="${c}"><span class="num">${k + 1}</span>${it != null ? `<button class="step" data-act="unord" data-ns="${ns}" data-k="${k}"${dis}>${q.steps![it]}</button>` : '<span class="ph">dotknij elementu poniżej</span>'}${show && it !== k ? `<span class="fix">Powinno być: ${q.steps![k]}</span>` : ''}</li>`; }).join('') + '</ol>';
    if (!locked) { const rest = q.shuf!.filter(i => !v.includes(i)); if (rest.length) h += `<div class="pool">${rest.map(i => `<button class="step" data-act="ord" data-ns="${ns}" data-v="${i}">${q.steps![i]}</button>`).join('')}</div>`; }
  }
  return h;
}

/* ---------- widoki ---------- */
const ico = (d: string, px = 22) => `<svg class="ico" aria-hidden="true" width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const WDAY = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];
const MONTH = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
/** plan lekcji na ekranie startowym: przedmioty z ćwiczeniami są kolorowe i mają przycisk „Ćwicz” */
const NOTE_IC = 'M5 4h14v11l-5 5H5zM14 20v-5h5M9 9h6M9 12h4';
/* ---------- notatki z lekcji ---------- */
/** zeszyt (notatki z lekcji) – inny niż ikona karteczki */
const LN_IC = 'M7 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7zM7 3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2M4 7h3M4 12h3M4 17h3M10 8h6M10 12h6';
const lnDzName = (n: LNote) => subjOf(n.s)?.dzialy.find(d => d.id === n.dz)?.name || '';
const lnRow = (n: LNote, subj = false) => { const ex = (n.t || '').replace(/\s+/g, ' ').trim();
  return `<li class="ln-i" data-txt="${esc((n.title + ' ' + n.t).toLowerCase())}"><button class="ln-h" data-act="ln-open" data-v="${n.id}" aria-label="Notatka z lekcji${subj ? ' – ' + esc(sInfo(n.s).name) : ''}, ${shortDate(n.date)}: ${esc(n.title || ex.slice(0, 60))}"><small>${subj ? esc(sInfo(n.s).name) + ' · ' : ''}${shortDate(n.date)}${lnDzName(n) ? ' · ' + esc(lnDzName(n)) : ''}</small><b>${esc(n.title || ex.slice(0, 60) || 'Notatka')}</b>${ex && n.title ? `<span class="ln-x">${esc(ex.length > 140 ? ex.slice(0, 140) + '…' : ex)}</span>` : ''}</button></li>`; };
/** sekcja na stronie przedmiotu – wnętrze zwijanej karty (summary + treść) */
function lnSubjHtml(sid: string): string {
  const l = lnOf(sid);
  return `<summary class="fold-s"><h2 class="sec-h">📘 Notatki z lekcji</h2><span class="fold-n">${l.length ? `${l.length} · ${shortDate(l[0].date)}` : 'brak'}</span><span class="fold-ar" aria-hidden="true">›</span></summary><div class="fold-b">${l.length > 3 ? '<input class="ln-q" id="ln-q" type="search" placeholder="Szukaj w notatkach" aria-label="Szukaj w notatkach z lekcji">' : ''}${l.length ? `<ol class="ln-l">${l.map(n => lnRow(n)).join('')}</ol>` : '<p class="note-s">Zapisuj, co było na lekcji: temat, najważniejsze pojęcia, co zadane. Linijki „pojęcie – wyjaśnienie” zamienisz potem jednym przyciskiem w fiszki.</p>'}<div class="row"><button class="primary" data-act="ln-new" data-s="${sid}">＋ Notatka</button></div></div>`;
}
/** w dziale: notatki z tego działu (pusto = brak sekcji) */
function lnDzHtml(sid: string, dz: string): string {
  const l = lnOf(sid, { dz }); if (!l.length) return '';
  return `<div class="row sec-row"><h2 class="sec-h">📘 Twoje notatki z tego działu</h2><button class="soft" data-act="ln-new" data-s="${sid}" data-d="${dz}">＋ Notatka</button></div><ol class="ln-l">${l.map(n => lnRow(n)).join('')}</ol>`;
}
/** strona Dzisiaj: szybkie notatki do lekcji tego dnia */
let LNQ = false;
function lnQuickHtml(lessons: Lesson[], ymd: string): string {
  const ids = [...new Set(lessons.filter(l => PSUBJ[l[1]]).map(l => exSubjId(l[1])))]; if (!ids.length) return '';
  const have = lnOn(ymd), nh = ids.filter(id => have.some(x => x.s === id)).length;
  const tog = `<button class="ln-tog" data-act="ln-quick" aria-expanded="${LNQ}">${ico(LN_IC, 18)}Notatki z lekcji${nh ? ` <small>✓ ${nh}</small>` : ''}<span class="ln-car" aria-hidden="true">${LNQ ? '▴' : '▾'}</span></button>`;
  if (!LNQ) return tog;
  return tog + `${ids.map(id => { const n = have.find(x => x.s === id), nm = sInfo(id).name;
    return n ? `<button class="ln-chip has" data-act="ln-open" data-v="${n.id}" aria-label="Notatka z lekcji: ${esc(nm)} – otwórz">✓ ${esc(nm)}</button>` : `<button class="ln-chip" data-act="ln-new" data-s="${id}" data-date="${ymd}" aria-label="Dodaj notatkę z lekcji: ${esc(nm)}">＋ ${esc(nm)}</button>`; }).join('')}`;
}
/** lekcja w planie (wariant C): zwarty wiersz ze znacznikami; dotknięcie rozwija pasek akcji (Ćwicz, praca domowa, karteczka, notatka) */
let LOPEN = '';
function lesHtml(day: number, l: Lesson): string {
  const [n, k, room, who] = l, p = PSUBJ[k], where = [room, who].filter(Boolean).join(' · ');
  const key = lessonKey(day, l), note = LNOTES[key], editing = NEDIT === key, open = LOPEN === key;
  const sid = exSubjId(k), date = planDate(day), exHere = upcoming(sid).find(e => e.date === date);
  const hwHere = loadExams().find(e => e.kind === 'hw' && e.subj === sid && e.date === date);
  const lnDate = date > todayYmd() ? addDays(date, -7) : date, lnHere = lnOn(lnDate).find(x => x.s === sid);
  const marks = `${exHere ? '<b class="lm lm-ex" title="Sprawdzian">!</b>' : ''}${hwHere ? `<span class="lm lm-hw${hwHere.done ? ' done' : ''}" title="${hwHere.done ? 'Praca domowa zrobiona' : 'Praca domowa'}">${hwHere.done ? HW_OK : HW_IC}</span>` : ''}${note ? `<span class="lm lm-nt" title="Karteczka">${ico(NOTE_IC, 14)}</span>` : ''}${lnHere ? `<span class="lm lm-ln" title="Notatka z lekcji">${ico(LN_IC, 14)}</span>` : ''}`;
  const info = [exHere ? 'sprawdzian' : '', hwHere ? (hwHere.done ? 'praca domowa zrobiona' : 'praca domowa') : '', note ? 'karteczka' : '', lnHere ? 'notatka z lekcji' : ''].filter(Boolean).join(', ');
  const st = p.subj ? ` style="--c:var(--c-${p.subj});--cs:var(--cs-${p.subj})"` : '';
  const row = `<div class="les lc${p.subj ? ' on' : ''}${exHere ? ' has-ex' : ''}${open ? ' open' : ''}"${st} role="button" tabindex="0" data-act="les-open" data-v="${key}" aria-expanded="${open}" aria-label="Lekcja ${n}, ${HOURS[n]}: ${p.name}${info ? ` (${info})` : ''}. Dotknij, aby ${open ? 'zwinąć' : 'zobaczyć opcje'}"><span class="les-t"><b>${n}</b><small>${HOURS[n]}</small></span><span class="les-ic">${ico(p.icon)}</span><span class="les-x"><b>${p.name}</b><small>${esc(where)}</small></span>${marks ? `<span class="les-m" aria-hidden="true">${marks}</span>` : ''}<span class="les-chev" aria-hidden="true">›</span></div>`;
  const bar = open ? `<div class="les-bar"${st}>${p.subj ? `<button class="primary les-go" data-act="subj" data-v="${p.subj}">Ćwicz</button>` : ''}<button class="les-a${hwHere ? ' has' : ''}" data-act="les-hw" data-s="${sid}" data-d="${date}"${hwHere ? ' data-has="1"' : ''}>${HW_IC}<span>Praca domowa</span></button><button class="les-a${note ? ' has' : ''}" data-act="lnote" data-v="${key}" aria-expanded="${editing}">${ico(NOTE_IC, 18)}<span>Karteczka</span></button><button class="les-a${lnHere ? ' has' : ''}" ${lnHere ? `data-act="ln-open" data-v="${lnHere.id}"` : `data-act="ln-new" data-s="${sid}" data-date="${date}" data-w="plan"`}>${ico(LN_IC, 18)}<span>Notatka</span></button></div>` : '';
  const below = editing ? `<div class="lnote-ed"><label class="lnote-l" for="lnote-in">Karteczka – ${p.name}, ${DAYS[day].toLowerCase()}</label>
        <textarea id="lnote-in" class="lnote-in" rows="2" maxlength="300" placeholder="np. przynieś cyrkiel, oddać zeszyt, nauczyć się wiersza">${esc(note || '')}</textarea>
        <div class="row"><button class="primary" data-act="lnote-save" data-v="${key}">Zapisz</button>${note ? `<button class="soft" data-act="lnote-del" data-v="${key}">Usuń karteczkę</button>` : ''}<button class="ghost" data-act="lnote-cancel">Anuluj</button></div></div>`
      : note ? `<button class="lnote" data-act="lnote" data-v="${key}" aria-label="Karteczka: ${esc(note)}. Dotknij, aby zmienić">${esc(note)}</button>` : '';
  return row + bar + below;
}
function vPlan(): string {
  const today = todayIdx(), we = isWeekend();
  const les = PLAN[PDAY].map(l => `<div class="les-w">${lesHtml(PDAY, l)}</div>`);
  const lu = LUNCH[PDAY];
  if (lu) { const at = PLAN[PDAY].filter(l => l[0] <= lu[0]).length;
    les.splice(at, 0, `<div class="les-w"><div class="les-lunch" role="note"><span aria-hidden="true">🍽</span><span>Przerwa obiadowa${lu[1] ? ` <small>· ${esc(lu[1])}</small>` : ''}</span></div></div>`); }
  const ex = EXTRAS[PDAY];
  return `<section class="card plan stack plan-sec"><div class="plan-h"><h2>Plan lekcji</h2><span class="plan-d">${DAYS[PDAY]}${PDAY === today && !we ? ' · dziś' : ''}</span></div>
    <div class="days" role="group" aria-label="Dzień tygodnia">${DAYS_SHORT.map((d, i) => { const nn = noteCount(i); return `<button class="${i === PDAY ? 'on' : ''}" data-act="pday" data-v="${i}" aria-pressed="${i === PDAY}" aria-label="${DAYS[i]}${nn ? `, karteczki: ${nn}` : ''}">${d}${nn ? '<i class="dot" aria-hidden="true"></i>' : ''}</button>`; }).join('')}</div>
    <div class="les-list">${les.join('')}</div>
    ${PLAN.every(d => !d.length) ? `<div class="plan-empty"><p>Plan lekcji jest jeszcze pusty. Wpisz lekcje albo odczytaj je ze zrzutów ekranu z dziennika (Ustawienia → Plan lekcji) – pojawią się tutaj i na ekranie Dzisiaj, a przy przedmiotach z ćwiczeniami pokaże się przycisk „Ćwicz”.</p><button class="primary" data-act="plan-setup">🗓 Uzupełnij plan lekcji</button></div>` : ''}
    <p class="plan-key"><span class="pk"><span class="key-on"></span>kolorowe przedmioty mają ćwiczenia</span><span class="pk"><span class="key-nb">${ico(NOTE_IC, 16)}</span>dodaj karteczkę, żeby nie zapomnieć</span></p>
    ${ex.length ? `<div class="notes"><span class="eyebrow">Poza szkołą</span><div class="notes-l">${ex.map(([h, w]) => `<div class="note"><b>${h}</b><span>${w}</span></div>`).join('')}</div></div>` : ''}</section>`;
}
/** data dnia PDAY w bieżącym tygodniu (w weekend – w następnym) */
function planDate(day: number): string { const d = new Date(); const wd = (d.getDay() + 6) % 7; const mon = new Date(d); mon.setDate(d.getDate() - wd + (wd > 4 ? 7 : 0)); mon.setDate(mon.getDate() + day); return ymd(mon); }
const noteCount = (day: number) => notesInPlan().filter(x => x[0] === day).length;
/** Moje przedmioty – podstawa zakładki Nauka (na górze) */
const BOOKS_IC = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="4.5" height="16" rx="1"/><rect x="8.5" y="6.5" width="4.5" height="13.5" rx="1"/><path d="M14.4 7.6l4.3-1.2 3 13.2-4.3 1.2z"/><path d="M3 8.5h4.5M8.5 10.5h4.5M3 16h4.5"/></svg>';
/* ---------- kolejność kafelków (Moje przedmioty, inne przedmioty z planu): przytrzymaj i przeciągnij ---------- */
const ORD_KEY = 'sprawdziany-subj-order';
function loadOrd(): Record<string, string[]> { try { const o = JSON.parse(kv.getItem(ORD_KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch { return {}; } }
function byOrd<T>(g: string, l: T[], id: (x: T) => string): T[] {
  const o = loadOrd()[g]; if (!Array.isArray(o) || !o.length) return l;
  const ix = (x: T) => { const i = o.indexOf(id(x)); return i < 0 ? 1e6 : i; };
  return l.map((x, i) => [x, i] as const).sort((a, b) => ix(a[0]) - ix(b[0]) || a[1] - b[1]).map(a => a[0]);
}
function saveOrd(g: string, ids: string[]) { const o = loadOrd(); o[g] = ids; try { kv.setItem(ORD_KEY, JSON.stringify(o)); } catch { /* */ } }
type MyTile = { id: string; s?: Subject; c?: (typeof CUSTOM)[number] };
const myTiles = (): MyTile[] => byOrd('subj', [...SUBJECTS.map(s => ({ id: s.id, s })), ...CUSTOM.map(c => ({ id: c.id, c }))], t => t.id);
const SUBJ_NOTE = 'Przytrzymaj kafelek i przeciągnij, aby zmienić kolejność';
function vMySubjects(): string {
  return `<details class="subj-panel fold" data-home-fold="subj"${homeOpen('subj') ? ' open' : ''}><summary class="subj-panel-h"><h2 id="subj-h"><span class="sec-ic" aria-hidden="true">${BOOKS_IC}</span>Moje przedmioty</h2><span class="note-s">${SUBJ_NOTE}</span><span class="fold-ar" aria-hidden="true">›</span></summary>
    <div class="subj-grid my-subj" data-sort="subj">${myTiles().map(({ s, c }) => { if (s) { const m = mastery(s.id, s.dzialy.flatMap(skillsOf)); const f = memSubject(s.id as any);
      const pct = m.pct != null ? Math.round((m.pct + f.pct) / 2) : f.pct;
      return `<button class="subj sq ms" data-act="subj" data-v="${s.id}" data-sort-id="${s.id}" style="--c:var(--c-${s.id});--cs:var(--cs-${s.id})" aria-label="${esc(s.name)}, opanowanie ${pct}%${upcoming(s.id)[0] ? `, sprawdzian ${shortDate(upcoming(s.id)[0].date)}` : ''}">
      <span class="ms-top"><span class="ms-ic">${ICONS[s.id] ? ico(ICONS[s.id], 26) : s.icon}</span>${examBadge(s.id)}</span><b>${s.name}</b>
      <span class="ms-bar" aria-hidden="true"><i style="width:${Math.max(3, pct)}%"></i></span><span class="ms-pct">Opanowanie: ${pct}%</span></button>`; }
      const f = memSubject(c!.id as any); return `<button class="subj sq ms ms-c" style="--c:var(--ink);--cs:var(--ink-soft)" data-act="csubj" data-v="${c!.id}" data-sort-id="${c!.id}" aria-label="${esc(c!.name)}, opanowanie ${f.pct}%">
      <span class="ms-top"><span class="ms-ic">${ico(CUSTOM_ICON, 26)}</span></span><b>${esc(c!.name)}</b>
      <span class="ms-bar" aria-hidden="true"><i style="width:${Math.max(3, f.pct)}%"></i></span><span class="ms-pct">${c!.materials.length} ${plural(c!.materials.length, 'materiał', 'materiały', 'materiałów')} · ${f.total} fiszek</span></button>`; }).join('')}</div>${vOtherSubjects()}</details>`;
}
/* ---------- inne przedmioty z planu (bez ćwiczeń): notatki z lekcji, sprawdziany, prace domowe, karteczki ---------- */
let PSID = '';
/** kody przedmiotów bez ćwiczeń: z planu lekcji albo z zapisanymi notatkami / sprawdzianami (żeby nic nie zginęło po zmianie planu) */
function otherSubjects(): string[] {
  const used = new Set<string>();
  for (const day of PLAN) for (const l of day) used.add(l[1]);
  for (const n of loadLn()) if (n.s.startsWith('p:')) used.add(n.s.slice(2));
  for (const e of loadExams()) if (e.subj.startsWith('p:')) used.add(e.subj.slice(2));
  return byOrd('psubj', Object.keys(PSUBJ).filter(k => !PSUBJ[k].subj && used.has(k)), k => k);
}
const psLessons = (k: string) => PLAN.flatMap((day, di) => day.filter(l => l[1] === k).map(l => [di, l] as [number, Lesson]));
/** najbliższy dzień z lekcją (od jutra; w weekend od poniedziałku) */
function psNextDay(k: string): number | null { const d = new Date(), start = isWeekend(d) ? 0 : d.getDay(); for (let i = 0; i < 5; i++) { const di = (start + i) % 5; if (PLAN[di].some(l => l[1] === k)) return di; } return null; }
function psMeta(k: string): string { const n = lnOf('p:' + k).length, d = psNextDay(k); return `${n} ${plural(n, 'notatka', 'notatki', 'notatek')}${d != null ? ` · lekcja: ${DAYS_SHORT[d]}` : ''}`; }
const psWeek = (k: string) => psLessons(k).map(([d, l]) => `${DAYS_SHORT[d]} ${l[0]}.`).join(' · ');
const psLead = (k: string) => `${psWeek(k) ? `W planie: ${psWeek(k)}` : 'Nie ma go teraz w planie lekcji.'} Tu są notatki z lekcji, sprawdziany, prace domowe i karteczki z tego przedmiotu.`;
const psNotes = (k: string) => psLessons(k).filter(([d, l]) => LNOTES[lessonKey(d, l)]);
function vOtherSubjects(): string {
  const ks = otherSubjects(); if (!ks.length) return '';
  return `<h3 class="ps-oh">Inne przedmioty z planu</h3><div class="subj-grid ps-grid" data-sort="psubj">${ks.map(k => `<button class="subj sq ps" data-act="psubj" data-v="${k}" data-sort-id="${k}" aria-label="${esc(PSUBJ[k].name)}: ${psMeta(k)}"><span class="ps-ic" aria-hidden="true">${ico(PSUBJ[k].icon, 24)}</span><span class="ps-t"><b>${esc(PSUBJ[k].name)}</b><small>${psMeta(k)}</small>${examBadge('p:' + k)}</span></button>`).join('')}</div>`;
}
function vPSubject(): string {
  const k = PSID, p = PSUBJ[k]; if (!p || p.subj) return vHub();
  const sid = 'p:' + k, nt = psNotes(k);
  return `<section class="hello"><span class="eyebrow">Przedmiot z planu lekcji</span><h1 class="ps-h"><span class="ps-ic" aria-hidden="true">${ico(p.icon, 30)}</span>${esc(p.name)}</h1><p class="lead">${psLead(k)}</p></section>
  ${vExams(sid)}
  <details class="card ln-card fold-c" data-home-fold="subj-ln" aria-label="Notatki z lekcji"${homeOpen('subj-ln') ? ' open' : ''}>${lnSubjHtml(sid)}</details>
  ${nt.length ? `<section class="card stack ps-notes"><h2 class="sec-h">Karteczki przy lekcjach</h2><ul class="ps-nl">${nt.map(([d, l]) => `<li><small>${DAYS[d]}, lekcja ${l[0]}.</small><span>${esc(LNOTES[lessonKey(d, l)])}</span></li>`).join('')}</ul></section>` : ''}`;
}
/* ---------- własne przedmioty (Ustawienia → Plan lekcji, Materiały; widok przedmiotu) ---------- */
let CMSG = '', CDEL = '', CMOPEN = '';
function vCustomSubjects(): string {
  return `<div class="cs-box"><h3>Własne przedmioty</h3><p class="note">Dodaj przedmiot, którego nie ma na liście (np. Hiszpański, Szachy). Pojawi się w planie lekcji, kalendarzu, na stronie Dzisiaj i w fiszkach.</p>
    ${CUSTOM.length ? `<ul class="cs-list">${CUSTOM.map(c => `<li><span>${ico(CUSTOM_ICON, 18)} <b>${esc(c.name)}</b> <small>${c.materials.length} ${plural(c.materials.length, 'materiał', 'materiały', 'materiałów')}</small></span>
      <button class="soft" data-act="cs-del" data-v="${c.id}" aria-label="Usuń przedmiot ${esc(c.name)}">${CDEL === c.id ? 'Usunąć? (też fiszki)' : '✕'}</button></li>`).join('')}</ul>` : ''}
    <div class="cs-add"><input id="cs-name" maxlength="40" placeholder="Nazwa przedmiotu" aria-label="Nazwa nowego przedmiotu"><button class="primary" data-act="cs-add">＋ Dodaj</button></div>
    ${CMSG ? `<p class="okmsg">${esc(CMSG)}</p>` : ''}</div>`;
}
function matForm(sid: string): string {
  return `<div class="cm-form"><input id="cm-title-${sid}" maxlength="80" placeholder="Tytuł, np. Rozdział 1 – liczebniki" aria-label="Tytuł materiału"><textarea id="cm-text-${sid}" rows="3" maxlength="5000" placeholder="Notatka: najważniejsze wiadomości, słówka, daty…" aria-label="Treść materiału"></textarea><button class="primary" data-act="cm-add" data-s="${sid}">＋ Dodaj materiał</button></div>`;
}
function vCustomMaterials(): string {
  if (!CUSTOM.length) return `<div class="mat"><b>Własne przedmioty</b><p class="note">Najpierw dodaj przedmiot w sekcji „Plan lekcji (kalendarz)” → Własne przedmioty.</p></div>`;
  return CUSTOM.map(c => `<div class="mat cm"><b>${ico(CUSTOM_ICON, 18)} ${esc(c.name)}</b>
    ${c.materials.length ? `<ul>${c.materials.map(m => `<li><span>${esc(m.title)}${m.text ? ` <small>(${m.text.length} znaków)</small>` : ''}</span><button class="soft" data-act="cm-del" data-s="${c.id}" data-v="${m.id}" aria-label="Usuń materiał ${esc(m.title)}">✕</button></li>`).join('')}</ul>` : '<p class="note">Brak materiałów.</p>'}
    ${matForm(c.id)}<p class="note">Każdy materiał to też dział fiszek – fiszki dodasz w Nauka → Fiszki.</p></div>`).join('') + (CMSG ? `<p class="okmsg">${esc(CMSG)}</p>` : '');
}
let CSUB = '';
function vCustomView(): string {
  const c = customById(CSUB); if (!c) return vHub();
  const m = memSubject(c.id as any);
  return `<section class="hello"><span class="eyebrow">Własny przedmiot</span><h1>${esc(c.name)}</h1></section>
  <section class="card stack"><div class="row sec-row"><h2 class="sec-h">Fiszki</h2><span class="note-s">${m.total} ${plural(m.total, 'fiszka', 'fiszki', 'fiszek')}</span></div>
    <div class="row"><button class="primary" data-act="mem-start" data-s="${c.id}"${m.due ? '' : ' disabled'}>${m.due ? `Ucz się (${m.due})` : 'Brak fiszek na dziś'}</button><button class="soft" data-act="mem-tab" data-v="cards" data-s="${c.id}">Dodaj / edytuj fiszki</button></div></section>
  <section class="card stack"><h2 class="sec-h">Materiały</h2>
    ${c.materials.length ? c.materials.map(x => `<details class="cm-item"${CMOPEN === x.id ? ' open' : ''}><summary><b>${esc(x.title)}</b></summary>${x.text ? `<div class="cm-text">${esc(x.text).replace(/\n/g, '<br>')}</div>` : '<p class="note-s">Bez notatki.</p>'}<div class="row"><button class="soft" data-act="mem-start" data-s="${c.id}" data-d="${x.id}">Fiszki z tego materiału</button><button class="soft" data-act="cm-del" data-s="${c.id}" data-v="${x.id}">Usuń</button></div></details>`).join('') : '<p class="note-s">Nie ma jeszcze materiałów – dodaj pierwszy poniżej.</p>'}
    ${matForm(c.id)}${CMSG ? `<p class="okmsg">${esc(CMSG)}</p>` : ''}</section>`;
}
/** żółte karteczki na dziś: zajęcia poza szkołą, karteczki przy dzisiejszych lekcjach, informacja ucznia na dziś */
function noteEditor(key: string, label: string, val: string, ph: string, meta = false): string {
  return `<div class="lnote-ed tn-ed"><label class="lnote-l" for="lnote-in">${label}</label>
    <textarea id="lnote-in" class="lnote-in" rows="2" maxlength="300" placeholder="${ph}">${esc(val)}</textarea>${meta ? `<div class="nmeta">${noteMetaHtml(key, 'lnote')}</div>` : ''}
    <div class="row"><button class="primary" data-act="lnote-save" data-v="${key}">Zapisz</button>${val ? `<button class="soft" data-act="lnote-del" data-v="${key}">Usuń</button>` : ''}<button class="ghost" data-act="lnote-cancel">Anuluj</button></div></div>`;
}
function vTodayNotes(day: number, ymd = todayYmd(), other = ''): string {
  const dk = 'info-' + ymd;
  const ext = day >= 0 ? EXTRAS[day] : [];
  const les = day >= 0 ? PLAN[day].filter(l => LNOTES[lessonKey(day, l)]) : [];
  const dn = dayNoteKeys(ymd);
  const edit = NEDIT && (isDayNote(NEDIT) && NEDIT.startsWith(dk) || les.some(l => lessonKey(day, l) === NEDIT)) ? NEDIT : null;
  const editLes = edit && !isDayNote(edit) ? les.find(l => lessonKey(day, l) === edit) : null;
  const notes = [
    ...ext.map(([h, w]) => `<div class="tn tn-ext"><span class="tn-k">${esc(h)}</span>${esc(w)}</div>`),
    ...les.map(l => `<button class="tn tn-les" data-act="lnote" data-v="${lessonKey(day, l)}" aria-label="Karteczka – ${esc(PSUBJ[l[1]]?.name || l[1])}: ${esc(LNOTES[lessonKey(day, l)])}. Dotknij, aby zmienić"><span class="tn-k">${esc(PSUBJ[l[1]]?.name || l[1])}</span>${esc(LNOTES[lessonKey(day, l)])}</button>`),
    ...dn.map(k => `<button class="tn tn-info nc-${noteColor(k)}" data-act="lnote" data-v="${k}" aria-label="${other ? 'Karteczka na ten dzień' : 'Moja karteczka na dziś'}${noteSubj(k) ? ' – ' + esc(noteSubj(k)) : ''}: ${esc(LNOTES[k])}. Dotknij, aby zmienić"><span class="tn-k">${esc(noteSubj(k) || 'Pamiętaj')}</span>${esc(LNOTES[k])}</button>`),
    `<button class="tn-add" data-act="lnote" data-v="new" aria-label="${other ? 'Dodaj karteczkę na ten dzień' : 'Dodaj karteczkę na dziś'}" title="Dodaj karteczkę">${ico(NOTE_IC, 22)}<span class="tn-plus" aria-hidden="true">+</span></button>`,
  ].filter(Boolean);
  return `<section class="today-notes" aria-label="${other ? 'Karteczki – ' + other : 'Karteczki na dziś'}"><h2 class="sec-h">${other ? 'Karteczki – ' + other : 'Karteczki na dziś'}</h2><div class="tn-l">${notes.join('')}</div>
    ${edit ? noteEditor(edit, editLes ? `Karteczka – ${esc(PSUBJ[editLes[1]]?.name || '')}` : other ? 'Karteczka na ten dzień' : 'Moja karteczka na dziś', LNOTES[edit] || '', 'np. strój na W-F, oddać książkę, trening o 17:10', !editLes) : ''}</section>`;
}
/** prace domowe do zrobienia (z kalendarza) */
function vHomework(): string {
  const list = hwPending().sort((a, b) => a.date.localeCompare(b.date));
  if (!list.length) return '';
  return `<section class="card hw-card"><div class="row sec-row"><h2 class="sec-h">Prace domowe</h2><button class="soft" data-act="cal">＋ Dodaj</button></div><div class="hw-l">${list.slice(0, 5).map(e => { const si = sInfo(e.subj), n = daysTo(e.date);
    return `<div class="hw-r${n <= 1 ? ' soon' : ''}"><span class="hw-dot" aria-hidden="true">${HW_IC}</span><span class="hw-t"><b>${esc(si.name)}</b><small>${whenTxt(e.date).replace('!', '')} · ${shortDate(e.date)}${e.note ? ' · ' + esc(e.note) : ''}</small></span><button class="hw-ok" data-act="hw-done" data-v="${e.id}" aria-label="Oznacz jako zrobione: ${esc(si.name)}">✓</button></div>`; }).join('')}</div>${list.length > 5 ? `<p class="note-s">i jeszcze ${list.length - 5} w kalendarzu</p>` : ''}</section>`;
}
/** ekran „Dzisiaj”: Twój dzień → karteczki → prace domowe → Przygotuj się na jutro → Moje przedmioty (gry są w Nauce) */
const svgI = (inner: string, px = 22) => `<svg class="ico" aria-hidden="true" width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const toMin = (h: string) => { const [a, b] = (h || '0:0').split(':').map(Number); return a * 60 + b; };
/* ---------- pierwsze uruchomienie: plan lekcji ze zrzutów albo ręcznie ---------- */
const WELCOME_KEY = 'klasaup-welcome-plan';
const showWelcome = () => PLAN.every(d => !d.length) && !isViewer() && (() => { try { return kv.getItem(WELCOME_KEY) !== 'hide'; } catch { return true; } })();
const WELCOME_TXT = () => ocrAvailable()
  ? ['Zrób zrzuty ekranu planu z dziennika (np. Librus, widok „Dzień”) – po jednym na każdy dzień od poniedziałku do piątku. Aplikacja sama odczyta lekcje i godziny, a Ty tylko sprawdzisz wynik.', '📷 Ułóż plan ze zrzutów']
  : ['Wpisz plan lekcji – pojawi się na ekranie Dzisiaj i w kalendarzu, a przy przedmiotach z ćwiczeniami pokaże się przycisk „Ćwicz”. W aplikacji KlasaUp 4 na iPhonie plan można też odczytać ze zrzutów ekranu z dziennika.', '🗓 Wpisz plan lekcji'];
function welcomeHtml(): string {
  if (!showWelcome()) return '';
  const [t, b] = WELCOME_TXT(), ocr = ocrAvailable();
  return `<section class="card plan-welcome"><span class="day-eb">Na start</span><h2>Zacznij od planu lekcji</h2><p>${t}</p><p class="note">Później plan zmienisz w Ustawieniach → Plan lekcji.</p><div class="row"><button class="primary" data-act="${ocr ? 'plan-shots' : 'plan-setup'}">${b}</button>${ocr ? '<button class="soft" data-act="plan-setup">✍️ Wpiszę ręcznie</button>' : ''}<button class="ghost" data-act="welcome-hide">Później</button></div></section>`;
}
function PlanWelcome() {
  if (!showWelcome()) return null;
  const [t, b] = WELCOME_TXT(), ocr = ocrAvailable();
  return <section className="card plan-welcome"><span className="day-eb">Na start</span><h2>Zacznij od planu lekcji</h2><p>{t}</p><p className="note">Później plan zmienisz w Ustawieniach → Plan lekcji.</p><div className="row"><button className="primary" data-act={ocr ? 'plan-shots' : 'plan-setup'}>{b}</button>{ocr ? <button className="soft" data-act="plan-setup">✍️ Wpiszę ręcznie</button> : null}<button className="ghost" data-act="welcome-hide">Później</button></div></section>;
}
/* ---------- strona Dzisiaj: podgląd innego dnia (wybranego w kalendarzu) ---------- */
let HUBDAY = '';
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
function hubCtx() {
  const other = !!HUBDAY && HUBDAY !== todayYmd(), ymd = other ? HUBDAY : todayYmd();
  const now = other ? parseYmd(HUBDAY) : new Date(), we = isWeekend(now), di = todayIdx(now), off = dayOff(ymd);
  const dname = `${WDAY[now.getDay()].toLowerCase()}, ${now.getDate()} ${GEN_MN[now.getMonth()]}`;
  return { other, ymd, now, we, di, off, dname, lessons: we || off ? [] as Lesson[] : PLAN[di] };
}
/** nagłówek i podpis karty „Twój dzień” (dziś albo wybrany dzień) */
function hubDayTxt(c: ReturnType<typeof hubCtx>, nowMin: number, next: Lesson | undefined, lname: (l: Lesson) => string): [string, string, string] {
  const cnt = c.lessons.length, nl = `${cnt} ${plural(cnt, 'lekcja', 'lekcje', 'lekcji')}`;
  if (c.off && !c.we) return [c.other ? cap(c.dname) : 'Twój dzień', `Wolne od szkoły: ${c.off.name}`, c.other ? 'Tego dnia nie ma lekcji.' : 'Dziś bez lekcji – odpocznij albo zrób krótką powtórkę.'];
  if (c.we) { const h = c.off?.kind === 'holiday' ? ' · ' + c.off.name : ''; return [c.other ? cap(c.dname) : 'Twój dzień', c.other ? `Weekend${h}` : `Weekend – dziś bez lekcji${h}`, 'Dobry moment na krótką powtórkę.']; }
  if (c.other) return [cap(c.dname), cnt ? `Tego dnia: ${nl}` : 'Tego dnia bez lekcji', cnt ? `Od ${HOURS[c.lessons[0][0]]}: ${c.lessons.map(lname).join(', ')}` : ''];
  return ['Twój dzień', cnt ? `Dzisiaj masz ${cnt} ${plural(cnt, 'lekcję', 'lekcje', 'lekcji')}` : 'Dzisiaj bez lekcji',
    next ? `${toMin(HOURS[next[0]]) <= nowMin ? 'Teraz' : 'Następna'}: ${lname(next)} · ${HOURS[next[0]]}${next[2] ? ' · ' + next[2] : ''}` : cnt ? 'Lekcje na dziś skończone 🎉' : ''];
}
const hubOtherHtml = (c: ReturnType<typeof hubCtx>) => c.other ? `<section class="card hub-other" role="status"><span class="hub-other-eb">⚠️ To nie jest dzisiejszy dzień</span><b class="hub-other-d">${esc(cap(c.dname))}</b><span class="hub-other-s">Oglądasz dzień wybrany w kalendarzu.</span><button class="primary hub-back" data-act="hub-today">↩ Wróć do dnia dzisiejszego</button></section>` : '';
/* ---------- notatnik na dole strony Dzisiaj ---------- */
let NPED = false, NPDEL = '';
const GRIP = '<svg width="20" height="28" viewBox="0 0 20 28" aria-hidden="true"><g fill="currentColor"><circle cx="6" cy="6" r="2.4"/><circle cx="14" cy="6" r="2.4"/><circle cx="6" cy="14" r="2.4"/><circle cx="14" cy="14" r="2.4"/><circle cx="6" cy="22" r="2.4"/><circle cx="14" cy="22" r="2.4"/></g></svg>';
function notepadHtml(): string {
  const l = loadNp();
  const items = l.map(i => `<li class="np-i nc-${i.c}${i.r ? '' : ' new'}" data-np="${i.id}"><button class="np-grip" data-np-grip="${i.id}" aria-label="Przesuń wiadomość: ${esc(i.t)}. Strzałki w górę i w dół zmieniają kolejność">${GRIP}</button><span class="np-t">${i.r ? '' : '<b class="np-new">Nowa wiadomość</b>'}<span class="np-txt">${esc(i.t)}</span><small class="np-by">${whoTxt(i.by)} · ${shortDate(ymd(new Date(i.d)))}</small>${i.r ? '' : `<button class="np-read" data-act="np-read" data-v="${i.id}" aria-label="Przeczytane: ${esc(i.t)}">✓ Przeczytane</button>`}</span><span class="np-acts">${i.r ? '' : '<span class="np-bang" aria-hidden="true">!</span>'}<button class="np-del${NPDEL === i.id ? ' sure' : ''}" data-act="np-del" data-v="${i.id}" aria-label="${NPDEL === i.id ? 'Na pewno usunąć' : 'Usuń'} wiadomość: ${esc(i.t)}">${NPDEL === i.id ? 'Usunąć?' : '✕'}</button></span></li>`).join('');
  const nNew = l.filter(i => !i.r).length;
  const ed = NPED ? `<div class="np-ed"><label class="lnote-l" for="np-in">Nowa wiadomość</label><textarea id="np-in" class="lnote-in" rows="2" maxlength="200" placeholder="np. zebranie we wtorek 18:00, odbiorę Cię o 15:30"></textarea><fieldset class="np-who"><legend class="lnote-l">Podpis</legend>${WHO.map(([v, n], k) => `<label class="np-w"><input type="radio" name="np-by" value="${v}"${k ? '' : ' checked'}><span>${n}</span></label>`).join('')}</fieldset><fieldset class="nmeta-c"><legend class="lnote-l">Kolor</legend>${NOTE_COLORS.map(([v, n], k) => `<label class="nsw nc-${v}" title="${n}"><input type="radio" name="np-c" value="${v}"${k ? '' : ' checked'} aria-label="${n}"></label>`).join('')}</fieldset><div class="row"><button class="primary" data-act="np-save">Wyślij wiadomość</button><button class="ghost" data-act="np-cancel">Anuluj</button></div></div>` : '';
  return `<h2 class="sec-h">👪 Komunikacja rodzinna${nNew ? ` <span class="np-cnt">${nNew} ${plural(nNew, 'nowa', 'nowe', 'nowych')}</span>` : ''}</h2>${l.length ? `<ol class="np-l">${items}</ol>` : NPED ? '' : '<p class="note-s">Wiadomości od taty, mamy albo dla siebie. Najnowsze są na górze z wykrzyknikiem, aż ktoś je przeczyta. Zostają, dopóki ich nie usuniesz; kolejność zmienisz, przeciągając za kropki z lewej.</p>'}${ed}${NPED ? '' : '<button class="np-plus" data-act="np-open" aria-label="Dodaj wiadomość" title="Dodaj wiadomość"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>'}`;
}
function vHub(): string {
  const hc = hubCtx(), { now, we, di } = hc, today = hc.lessons;
  const nowMin = hc.other ? -1 : now.getHours() * 60 + now.getMinutes();
  const next = today.find(l => endMin(l[0]) > nowMin);
  const lname = (l: Lesson) => PSUBJ[l[1]]?.name || l[1];
  const ex = [...upcoming()].sort((x, y) => x.date.localeCompare(y.date))[0];
  const nd = we ? 0 : (di + 1) % 5, tomorrow = PLAN[nd] || [];
  const tmWord = we || di === 4 ? 'na poniedziałek' : hc.other ? 'na następny dzień' : 'na jutro';
  const appTomorrow = [...new Set(tomorrow.map(l => PSUBJ[l[1]]?.subj || (customById(l[1]) ? l[1] : '')).filter(Boolean) as string[])];
  const [dEb, dH, dS] = hubDayTxt(hc, nowMin, hc.other ? undefined : next, lname);
  const dayCard = `<button class="day-card${hc.other ? ' other' : ''}" data-act="go" data-v="plan" aria-label="${esc(dEb)} – otwórz plan lekcji">
    <span class="day-eb">${esc(dEb)}</span>
    <span class="day-h">${esc(dH)}</span>
    <span class="day-s">${esc(dS)}</span>
    ${ex ? `<span class="day-sep"></span>` : ''}
    ${ex ? `<span class="day-i">${svgI('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><circle cx="15.5" cy="15.5" r="3"/><path d="M15.5 14.3v1.4l.9.7"/>')}Sprawdzian ${whenTxt(ex.date).replace('!', '')}: ${esc(sInfo(ex.subj).name)}</span>` : ''}
  </button>`;
  const rows = [
    ...appTomorrow.map(id => { const cu = customById(id); const name = cu ? esc(cu.name) : SUBJECTS.find(x => x.id === id)!.name; const m = memSubject(id as any); const e = upcoming(id)[0];
      return `<button class="prep-r" data-act="${cu && !m.due ? 'csubj' : 'mem-start'}" data-${cu && !m.due ? 'v' : 's'}="${id}" style="--c:${cu ? 'var(--ink)' : `var(--c-${id})`}"><span class="prep-ic">${ico(cu ? CUSTOM_ICON : ICONS[id], 24)}</span><span class="prep-t"><b>${name}</b><small>${e ? `Sprawdzian ${shortDate(e.date)} · ` : ''}${m.due ? `${m.due} ${plural(m.due, 'fiszka', 'fiszki', 'fiszek')} · ${Math.max(2, Math.round(m.due * 0.5))} min` : cu && !m.total ? 'Zobacz materiały' : 'Fiszki powtórzone ✓'}</small></span><span class="prep-ch" aria-hidden="true">›</span></button>`; }),
  ];
  return `${isViewer() ? '<p class="viewer-note">👀 Podgląd rodzica – dane z urządzenia dziecka (tylko do odczytu)</p>' : ''}${DRAFT_INFO ? `<section class="card draft"><span>⏸ Masz niedokończone ćwiczenie: <b>${esc(DRAFT_INFO.label)}</b></span><div class="row"><button class="primary" data-act="draft">Wróć do niego</button><button class="soft" data-act="draft-del">Usuń</button></div></section>` : ''}
  ${hubOtherHtml(hc)}${welcomeHtml()}${dayCard}${lnQuickHtml(today, hc.ymd) ? `<div class="ln-quick">${lnQuickHtml(today, hc.ymd)}</div>` : ''}
  ${vTodayNotes(we ? -1 : di, hc.ymd, hc.other ? hc.dname : '')}
  ${vHomework()}
  <section class="card prep"><h2>Przygotuj się ${tmWord}</h2>${rows.length ? rows.join('') : `<p class="note-s">${tomorrow.length ? 'Jutro nie ma przedmiotów z ćwiczeniami – możesz powtórzyć fiszki w zakładce Nauka.' : 'Brak lekcji – odpocznij albo powtórz fiszki w zakładce Nauka.'}</p>`}</section>
  <section class="card np" aria-label="Komunikacja rodzinna">${notepadHtml()}</section>
`;
}
/** zwijane sekcje ekranu „Dzisiaj” – stan zapamiętany w telefonie */
/* zwijane sekcje (Dzisiaj, Nauka, Postępy): przy każdym uruchomieniu aplikacji wszystkie zamknięte; otwarte zostają do zamknięcia aplikacji (sessionStorage) */
const HOME_FOLD = 'lvl4-fold-open';
function homeOpen(k: string): boolean { try { return !!(JSON.parse(sessionStorage.getItem(HOME_FOLD) || '{}') as Record<string, boolean>)[k]; } catch { return false; } }
document.addEventListener('toggle', e => {
  const d = e.target as HTMLDetailsElement; const k = d?.dataset?.homeFold; if (!k) return;
  try { const m = JSON.parse(sessionStorage.getItem(HOME_FOLD) || '{}'); m[k] = d.open; sessionStorage.setItem(HOME_FOLD, JSON.stringify(m)); } catch { /* */ }
}, true);
/** zakładka „Plan”: plan lekcji z karteczkami, kalendarz, najbliższe sprawdziany i prace domowe */
function vPlanView(): string {
  const soon = [...upcoming(), ...hwPending()].sort((x, y) => x.date.localeCompare(y.date)).slice(0, 6);
  return `<section class="hello"><h1>Plan</h1><p class="lead">Plan lekcji, karteczki, sprawdziany i prace domowe.</p></section>
  ${vPlan()}
  <section class="card stack"><div class="row" style="justify-content:space-between"><h2>Sprawdziany i prace domowe</h2><button class="primary" data-act="cal">📅 Kalendarz</button></div>
    ${soon.length ? soon.map(e => exRow(e, true)).join('') : '<p class="note-s">Nic nie jest zapowiedziane. Dodaj sprawdzian albo pracę domową w kalendarzu.</p>'}</section>`;
}
/* ---------- gry ---------- */
const gKey = (d: Dzial, g: GameDef) => `${d.id}/${g.id}`;
const gamesPlayed = (d: Dzial) => (d.games || []).map(g => [g, S.games[gKey(d, g)]] as const).filter(([, st]) => !!st);
function vGames(d: Dzial, bare = false): string {
  if (!d.games?.length) return '';
  return `${bare ? '' : '<section class="stack"><h2>🎮 Gry</h2>'}<div class="gm-grid">${d.games.map(g => { const st = S.games[gKey(d, g)]; const stars = st ? (st.best >= 90 ? 3 : st.best >= 60 ? 2 : st.best >= 30 ? 1 : 0) : 0;
    return `<button class="gm" data-act="game" data-v="${g.id}" data-d="${d.id}"><span class="gm-ic" aria-hidden="true">${g.icon}</span><span class="gm-b"><b>${g.name}</b><small>${g.desc}</small>
      <span class="gm-st">${st ? `<span class="gm-stars" aria-label="${stars} z 3 gwiazdek">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span> najlepiej ${st.best}% · zagrane ${st.plays}×` : 'jeszcze nie grane'}</span>${st ? bar(st.best) : ''}</span></button>`; }).join('')}</div>${bare ? '' : '</section>'}`;
}
let GAME_FROM: View = 'subject';
/** Gry z głównego menu: najpierw lista przedmiotów, potem gry wybranego przedmiotu według działów */
let GSUB = '';
/** pod grami: z których gier najwięcej punktów i które były ostatnio grane (przycisk od razu otwiera grę) */
function gamesTopHtml(): string {
  const sg = SUBJECTS.flatMap(s => s.dzialy.flatMap(d => (d.games || []).map(g => ({ key: gKey(d, g), subj: s.id, subjName: s.name, dz: d.id, id: g.id, name: g.name, icon: g.icon }))));
  const [top, recent] = gameBoard(gameItems(sg, S.games, obwLoad()));
  if (!top.length && !recent.length) return '<p class="note-s gtop-empty">Zagraj w dowolną grę – tutaj pojawią się gry, w których masz najwięcej punktów, i te ostatnio grane.</p>';
  const row = (it: GItem, meta: string, n?: number) => `<li><button class="gtop-i" data-act="game-go" data-v="${esc(it.go)}" aria-label="${esc(it.name)} (${esc(it.sub)}): ${meta}. Zagraj">${n ? `<span class="gtop-n" aria-hidden="true">${n}</span>` : ''}<span class="gtop-ic" aria-hidden="true">${esc(it.icon)}</span><span class="gtop-t"><b>${esc(it.name)}</b><small>${esc(it.sub)} · ${meta}</small></span><span class="gtop-go" aria-hidden="true">Graj ›</span></button></li>`;
  const col = (h: string, cls: string, items: string[]) => items.length ? `<div class="gtop-col ${cls}"><h3 class="gtop-h">${h}</h3><ol class="gtop-l">${items.join('')}</ol></div>` : '';
  return col('🏆 Najwięcej punktów', 'best', top.map((it, i) => row(it, `${ptsTxt(it.pts)} · ${it.plays}× ${it.plays === 1 ? 'gra' : 'gry'}`, i + 1)))
    + col('🕒 Ostatnio grane', 'recent', recent.map(it => row(it, `${agoTxt(it.d)} · ${ptsTxt(it.pts)}`)));
}
/** panel „Gry” na stronie głównej, pod „Przedmioty i materiały” */
function vGamesPanel(): string {
  const withGames = SUBJECTS.filter(s => s.dzialy.some(d => d.games?.length)); if (!withGames.length) return '';
  const cnt = (s: Subject) => s.dzialy.reduce((a, d) => a + (d.games?.length || 0), 0);
  return foldSec('mem-games', '🎮 Gry', 'Nauka przez zabawę – wybierz przedmiot', `<div class="ent-row">${gameButtons()}</div>
    <div class="subj-grid">${withGames.map(s => `<button class="subj sq" data-act="games-open" data-v="${s.id}" style="--c:var(--c-${s.id});--cs:var(--cs-${s.id})" aria-label="Gry: ${esc(s.name)}, ${cnt(s)} ${plural(cnt(s), 'gra', 'gry', 'gier')}"><span class="big-ic">${ICONS[s.id] ? ico(ICONS[s.id], 44) : s.icon}</span><b>${s.name}</b><span class="sq-meta">🎮 ${cnt(s)} ${plural(cnt(s), 'gra', 'gry', 'gier')}</span></button>`).join('')}</div>
    <div class="gtop">${gamesTopHtml()}</div>`, '', 'games-panel');
}
function vAllGames(): string {
  const withGames = SUBJECTS.filter(s => s.dzialy.some(d => d.games?.length));
  const cnt = (s: Subject) => s.dzialy.reduce((a, d) => a + (d.games?.length || 0), 0);
  const cur = withGames.find(s => s.id === GSUB);
  return `<section class="hello"><h1>🎮 Gry</h1><p class="lead">Wybierz przedmiot, a potem grę. Wyniki zapisują się w Postępach.</p></section>
  <div class="ent-row">${gameButtons()}</div>
  <div class="gsub" role="group" aria-label="Przedmiot">${withGames.map(s => `<button class="subj sq gsub-b${cur?.id === s.id ? ' on' : ''}" data-act="gsub" data-v="${s.id}" aria-pressed="${cur?.id === s.id}" style="--c:var(--c-${s.id});--cs:var(--cs-${s.id})"><span class="big-ic">${ICONS[s.id] ? ico(ICONS[s.id], 36) : s.icon}</span><b>${s.name}</b><span class="sq-meta">${cnt(s)} ${plural(cnt(s), 'gra', 'gry', 'gier')}</span></button>`).join('')}</div>
  ${cur ? `<section class="stack sg-sec">${cur.dzialy.filter(d => d.games?.length).map(d => `<div class="sg-dz"><h3>${esc(d.name)}</h3>${vGames(d, true)}</div>`).join('')}</section>` : ''}`;
}
function GameView() {
  const g = GAME!, d = DZ, subj = SUBJ;
  return <GameHost g={g} dz={d} finish={(pct, label) => { recordGame(gKey(d, g), pct); addSession({ subj: subj.id, dzial: d.id, mode: 'game', label: `${g.name} – ${label}`, pts: pct, max: 100, pct }); }} best={() => S.games[gKey(d, g)]?.best ?? null}
    exitLabel={GAME_FROM === 'adv' ? 'Wróć do mapy misji' : GAME_FROM === 'advp' ? 'Wróć na planetę' : GAME_FROM === 'memory' ? 'Wróć do gier' : 'Wróć do działu'} onExit={() => { GAME = null; go(GAME_FROM); }} />;
}
document.addEventListener('game-exit', () => { GAME = null; go(GAME_FROM); });

/* ---------- Math Adventure (kosmiczna mapa misji z matematyki) ---------- */
let ADVTAB = 'map', ADVP = '', ADVMSG = '';
const MATH = () => SUBJECTS.find(s => s.id === 'math')!;
function advCtx(): AdvCtx {
  const subj = MATH(); let xp = 0;
  for (const d of subj.dzialy) for (const g of [...(d.games || []), { id: 'boss' } as GameDef, { id: 'final' } as GameDef]) { const st = S.games[gKey(d, g)]; if (st) xp += st.plays * 20 + st.best; }
  return { subj, best: (d, g) => S.games[gKey(d, g)], xp };
}
function advLaunch(d: Dzial, g: GameDef, from: View) { SUBJ = MATH(); DZ = d; GAME = g; GAME_FROM = from; go('game'); }
const isAdv = () => VIEW === 'adv' || VIEW === 'advp' || (VIEW === 'game' && (GAME_FROM === 'adv' || GAME_FROM === 'advp'));
// Stała grafika i tekst wspólne dla obu widoków gier.
const grEntryLabel = 'GRAMMA – gramatyka polska: nauka i gry';
const grEntryArt = `
  <svg aria-hidden="true" viewBox="0 0 106 86" fill="#101016" stroke="#101016" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M56 14l3-9m6 13 9-9M25 14l-6-9"/>
    <path fill="#ff86b8" d="M66 31C24 32 26 75 69 72L86 82l-2-14C112 52 98 29 66 31Z"/>
    <path fill="#fffdf3" d="M35 14C2 12-6 44 14 55L9 73l20-13C69 62 70 15 35 14Z"/>
    <path stroke="none" d="M28 22h10l-3 20h-6Z"/>
    <circle cx="32" cy="50" r="3"/>
    <path fill="none" stroke-width="6" d="M66 44c2-9 19-7 14 2-2 4-8 3-8 9"/>
    <circle cx="72" cy="63" r="2"/>
  </svg>
  <span class="gr-entry-title"><b>GRAMMA</b><small>Gramatyka polska</small></span>
  <span class="gr-tiles" aria-hidden="true"><i>ó</i><i>ż</i><i>ą</i></span>`;
const OBW_CHIP = '<svg width="56" height="56" viewBox="0 0 64 64"><rect x="16" y="16" width="32" height="32" rx="4" fill="#05010D" stroke="#00F0FF" stroke-width="3"/><path d="M24 6v10M32 6v10M40 6v10M24 48v10M32 48v10M40 48v10M6 24h10M6 32h10M6 40h10M48 24h10M48 32h10M48 40h10" stroke="#00F0FF" stroke-width="3"/><path d="M25 25 39 39M39 25 25 39" stroke="#FFE500" stroke-width="4.5" stroke-linecap="round"/></svg>';
const constellation = `<svg viewBox="0 0 80 74" aria-hidden="true" fill="#fff">
  <path d="M7 43 23 14 43 36 70 21 59 58 43 36 24 61 7 43" fill="none" stroke="#92cdff" stroke-width="1.6"/>
  <circle cx="7" cy="43" r="3"/><circle cx="24" cy="61" r="3"/><circle cx="59" cy="58" r="3"/>
  <path d="m23 4 2 8 8 2-8 2-2 8-2-8-8-2 8-2zm47 9 2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>
  <path fill="#ffef9f" d="m43 21 3 12 12 3-12 3-3 12-3-12-12-3 12-3z"/></svg>`;
const circuit = `<svg viewBox="0 0 86 76" fill="none" stroke="#31e9ff" stroke-width="2">
  <path d="M86 10H54L28 36H10M86 22H60L35 47H21M86 34H66L42 58H29M86 46H72L52 66"/>
  <g fill="#07142d"><circle cx="10" cy="36" r="4"/><circle cx="21" cy="47" r="4"/><circle cx="29" cy="58" r="4"/><circle cx="52" cy="66" r="4"/></g></svg>`;
const trail = `<svg viewBox="0 0 86 76" fill="none" stroke="#ffe8a0" stroke-width="2.5">
  <path d="M84 76Q62 55 37 63T12 48Q13 39 40 41T62 25" stroke-dasharray="5 4"/>
  <path d="M61 27V5l19 6-19 6" fill="#ffbd45"/><circle cx="18" cy="62" r="4" fill="#ffbd45"/></svg>`;

// Wyłącznie własne, statyczne fragmenty. Oba widoki używają tych samych przycisków.
const gameEntries = [
  { act:'gramma', cls:'gr-entry', label:grEntryLabel, html:grEntryArt },
  { act:'konst', cls:'kst-entry', label:'Konstelacja wiedzy – mapa 1000 gwiazd, gwiazdozbiory i Księżyc',
    html:`${constellation}<span><b>Konstelacja wiedzy</b><small>1000 gwiazd · Niebo i Księżyc</small></span><i class="planet" aria-hidden="true"></i>` },
  ...(flagamiOn ? [flagamiEntry] : []),
  { act:'obw', cls:'obw-entry', label:'Math Lab – tabliczka mnożenia, potęgi, bramki logiczne i systemy 0/1',
    html:`<i aria-hidden="true">${OBW_CHIP}</i><span><b>Math Lab</b><small>Mnożenie, potęgi i logika</small></span><i aria-hidden="true">${circuit}</i><strong class="obw-new">NOWOŚĆ</strong>` },
  { act:'adv', cls:'adv-entry', label:'Math Adventure – misje z matematyki w KlasaUp 4',
    html:`<i aria-hidden="true">${advEmblem(72, 'ent', true)}</i><span><b>Math Adventure</b><small>Matematyczne misje klasy 4</small></span><i aria-hidden="true">${trail}</i>` },
  { act:'chrono', cls:'chrono-entry', label:'CHRONO Impuls – siedem rodzajów przygód z historią',
    html:`<i aria-hidden="true"><svg viewBox="0 0 80 80" fill="none" stroke="#52ffff" stroke-width="4"><circle cx="40" cy="40" r="31" fill="#121339"/><path d="M40 11v7m29 22h-7M40 69v-7M11 40h7"/><path fill="#ffe369" stroke="none" d="M50 13 24 44h13l-6 23 25-32H43Z"/></svg></i><span><b>CHRONO <em>/ Impuls</em></b><small>Historia · 7 trybów przygody</small></span>` },
  { act:'signal',cls:'signal-entry',label:'SIGNAL – Łowcy sygnałów',
    html:'<i aria-hidden="true"><svg viewBox="0 0 80 80" fill="none" stroke="#76ffe3" stroke-width="4"><circle cx="40" cy="40" r="32"/><path d="M3 40h18l6-12 9 29 9-40 9 31 5-8h18"/><circle cx="45" cy="17" r="6" fill="#ffce56" stroke="none"/></svg></i><span><b>SIGNAL</b><small>Łowcy sygnałów · 4 kody</small></span>' },
];
const gameButtons = () => gameEntries.map(e => `<button class="${e.cls}" data-act="${e.act}" aria-label="${e.label}">${e.html}</button>`).join('');

/* ---------- zapowiedziane sprawdziany i kalendarz ---------- */
let EXF: { subj: string; date: string; where: string; kind: 'test' | 'hw' } | null = null, EXMSG = '', EXDEL = '';
const CAL = { open: false, y: 2026, m: 0, sel: '', mode: 'm' as 'm' | 'w', subj: '', note: '', off: false };
const subjOf = (id: string) => SUBJECTS.find(s => s.id === id);
/** przedmiot z planu → id w kalendarzu: przedmiot aplikacji albo 'p:<kod z planu>' */
const exSubjId = (k: string) => PSUBJ[k]?.subj || 'p:' + k;
function sInfo(id: string): { name: string; icon: string } {
  const a = subjOf(id); if (a) return { name: a.name, icon: a.icon };
  const p = PSUBJ[id.replace(/^p:/, '')]; return p ? { name: p.name, icon: `<span class="ex-pic">${ico(p.icon, 14)}</span>` } : { name: id, icon: '' };
}
/** wszystkie przedmioty z planu lekcji (najpierw te z ćwiczeniami) */
/** przedmiot i kolor karteczki dnia – wspólne pola edytora (Dzisiaj i kalendarz) */
const noteSubj = (k: string) => { const id = NMETA[k]?.s; return id ? sInfo(id).name : ''; };
function noteMetaHtml(k: string, p: string): string {
  const m = NMETA[k] || {}, c = m.c || 'y';
  return `<label class="lnote-l" for="${p}-s">Przedmiot</label><select id="${p}-s" class="nmeta-s"><option value="">— bez przedmiotu —</option>${planSubjects().map(id => `<option value="${id}"${m.s === id ? ' selected' : ''}>${esc(sInfo(id).name)}</option>`).join('')}</select><fieldset class="nmeta-c"><legend class="lnote-l">Kolor</legend>${NOTE_COLORS.map(([v, n]) => `<label class="nsw nc-${v}" title="${n}"><input type="radio" name="${p}-c" value="${v}"${v === c ? ' checked' : ''} aria-label="${n}"></label>`).join('')}</fieldset>`;
}
const readNoteMeta = (p: string) => ({ s: (document.getElementById(p + '-s') as HTMLSelectElement | null)?.value || '', c: (document.querySelector(`input[name="${p}-c"]:checked`) as HTMLInputElement | null)?.value || 'y' });
function planSubjects(): string[] {
  const ids: string[] = SUBJECTS.map(s => s.id);
  for (const day of PLAN) for (const l of day) { const id = exSubjId(l[1]); if (PSUBJ[l[1]] && !ids.includes(id)) ids.push(id); }
  return ids;
}
const dzName = (e: Exam) => subjOf(e.subj)?.dzialy.find(d => d.id === e.dz)?.name || '';
function examBadge(subj: string): string {
  const e = upcoming(subj)[0], h = hwPending(subj)[0];
  return (e || h) ? `<span class="ex-badges">${e ? `<span class="ex-badge" aria-label="Sprawdzian ${shortDate(e.date)}"><b>!</b>${shortDate(e.date)}</span>` : ''}${h ? `<span class="ex-badge hw" aria-label="Praca domowa na ${shortDate(h.date)}"><b>${HW_IC}</b>${shortDate(h.date)}</span>` : ''}</span>` : '';
}
function dzExam(dz: string, long = false): string { const e = upcoming().find(x => x.dz === dz); if (!e) return ''; return long ? `<p class="ex-line"><b class="ex-i">!</b> Sprawdzian z tego działu: <b>${shortDate(e.date)}</b> (${whenTxt(e.date)})${e.note ? ' · ' + esc(e.note) : ''}</p>` : `<span class="ex-tag"><b>!</b> ${shortDate(e.date)}</span>`; }
function exForm(where: string, subj: string, date: string, kind: 'test' | 'hw'): string {
  const s = subjOf(subj), hw = kind === 'hw';
  return `<div class="ex-form">${where === 'cal' ? `<label class="ex-l" for="ex-kind">Co dodajesz</label><select id="ex-kind"><option value="test"${hw ? '' : ' selected'}>Sprawdzian (czerwony !)</option><option value="hw"${hw ? ' selected' : ''}>Praca domowa (pomarańczowy domek)</option></select>
    <label class="ex-l" for="ex-subj">Przedmiot</label><select id="ex-subj">${planSubjects().map(id => `<option value="${id}"${id === subj ? ' selected' : ''}>${subjOf(id) ? subjOf(id)!.icon + ' ' : ''}${esc(sInfo(id).name)}</option>`).join('')}</select>` : ''}
    <label class="ex-l" for="ex-date">${hw ? 'Na kiedy' : 'Data sprawdzianu'}</label><input type="date" id="ex-date" value="${date}"${hw ? '' : ` min="${todayYmd()}"`}>
    ${s ? `<label class="ex-l" for="ex-dz">${hw ? 'Dział (opcjonalnie)' : 'Z czego'}</label><select id="ex-dz"><option value="">— ${hw ? 'bez działu' : 'cały przedmiot / inne'} —</option>${s.dzialy.map(d => `<option value="${d.id}">${esc(d.name)}</option>`).join('')}</select>` : ''}
    <label class="ex-l" for="ex-note">${hw ? 'Co zadane' : 'Notatka (opcjonalnie)'}</label><input id="ex-note" maxlength="120" placeholder="${hw ? 'np. ćwiczenia str. 23, zad. 4' : 'np. str. 60–77, kartkówka, grupa A'}">
    ${EXMSG ? `<p class="warn">${EXMSG}</p>` : ''}<div class="row"><button class="primary" data-act="ex-save">${hw ? 'Zapisz pracę domową' : 'Zapisz sprawdzian'}</button><button class="ghost" data-act="ex-cancel">Anuluj</button></div></div>`;
}
/** praca domowa = ikonka domku (zrobiona: domek z ptaszkiem) */
const HW_IC = '<svg class="hw-ic" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.8V20h13V9.8"/><path d="M10 20v-5h4v5"/></svg>';
const HW_OK = '<svg class="hw-ic" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.8V20h13V9.8"/><path d="m9 14.5 2.2 2.2L15.5 12"/></svg>';
const exIcon = (e: Exam) => e.kind === 'hw' ? (e.done ? `<b class="ex-i hw done" aria-label="zrobione">${HW_OK}</b>` : `<b class="ex-i hw" aria-label="praca domowa">${HW_IC}</b>`) : '<b class="ex-i" aria-label="sprawdzian">!</b>';
function exRow(e: Exam, withSubj: boolean): string {
  const s = sInfo(e.subj), hw = e.kind === 'hw';
  return `<div class="ex-row${hw && e.done ? ' done' : ''}">${exIcon(e)}<span class="ex-t"><b>${withSubj ? `${s.icon} ${esc(s.name)} · ` : ''}${hw ? 'praca domowa · ' : ''}${shortDate(e.date)}</b> <small>${hw && e.done ? 'zrobione' : whenTxt(e.date)}</small>${dzName(e) || e.note ? `<small>${esc(dzName(e))}${dzName(e) && e.note ? ' · ' : ''}${esc(e.note)}</small>` : ''}</span>
    ${hw ? `<button class="soft hw-btn" data-act="hw-done" data-v="${e.id}">${e.done ? 'Cofnij' : '✓ Zrobione'}</button>` : ''}<button class="soft" data-act="ex-del" data-v="${e.id}" aria-label="Usuń">${EXDEL === e.id ? 'Usunąć?' : '✕'}</button></div>`;
}
/** podpis zwiniętej sekcji: liczba i najbliższa data */
const foldN = (l: Exam[]) => l.length ? `${l.length} · ${shortDate(l[0].date)}` : 'brak';
function vExams(subj: string): string {
  const list = upcoming(subj), open = !!(EXF && EXF.where === 'subject' && EXF.kind === 'test');
  const pend = hwPending(subj), hw = [...pend, ...hwDone(subj)], openH = !!(EXF && EXF.where === 'subject' && EXF.kind === 'hw');
  return `<details class="card ex-card fold-c" data-home-fold="subj-ex"${open || homeOpen('subj-ex') ? ' open' : ''}><summary class="ex-h fold-s"><h2><b class="ex-i">!</b> Sprawdziany</h2><span class="fold-n">${foldN(list)}</span><span class="fold-ar" aria-hidden="true">›</span></summary><div class="fold-b">
    ${list.length ? list.map(e => exRow(e, false)).join('') : open ? '' : '<p class="note">Brak. Dodaj datę, a przy przedmiocie pojawi się czerwony wykrzyknik.</p>'}
    ${open ? exForm('subject', subj, EXF!.date, 'test') : `<div class="row"><button class="soft" data-act="ex-open" data-s="${subj}" data-w="subject" data-k="test">＋ Dodaj sprawdzian</button></div>`}</div></details>
  <details class="card ex-card hw fold-c" data-home-fold="subj-hw"${openH || homeOpen('subj-hw') ? ' open' : ''}><summary class="ex-h fold-s"><h2><b class="ex-i hw">${HW_IC}</b> Praca domowa</h2><span class="fold-n">${foldN(pend)}</span><span class="fold-ar" aria-hidden="true">›</span></summary><div class="fold-b">
    ${hw.length ? hw.map(e => exRow(e, false)).join('') : openH ? '' : '<p class="note">Brak. Dodana praca pojawi się w kalendarzu z pomarańczowym domkiem, a po „Zrobione” – z zielonym domkiem z ptaszkiem.</p>'}
    ${openH ? exForm('subject', subj, EXF!.date, 'hw') : `<div class="row"><button class="soft" data-act="ex-open" data-s="${subj}" data-w="subject" data-k="hw">＋ Dodaj pracę domową</button></div>`}</div></details>`;
}
/* ---------- edytor notatki z lekcji (okno nad widokiem) ---------- */
let LNED: (Partial<LNote> & { s: string; date: string; dz: string }) | null = null, LNMSG = '', LNDEL = false;
function LnEditor() {
  const e = LNED!, ap = subjOf(e.s), pairs = lnPairs(e.t || '');
  return <><div className="scrim" data-act="ln-close" /><div className="cal lnd" role="dialog" aria-label="Notatka z lekcji">
    <div className="lnd-top"><b>{e.id ? 'Notatka z lekcji' : 'Nowa notatka z lekcji'}</b><button className="soft" data-act="ln-close" aria-label="Zamknij">✕</button></div>
    <div className="lnd-g"><span><label className="ex-l" htmlFor="ln-s">Przedmiot</label><select id="ln-s" value={e.s} onChange={() => { /* obsługa w document 'change' */ }}>{planSubjects().map(id => <option key={id} value={id}>{sInfo(id).name}</option>)}</select></span>
      <span><label className="ex-l" htmlFor="ln-date">Data lekcji</label><input type="date" id="ln-date" defaultValue={e.date} /></span></div>
    {ap?.dzialy.length ? <><label className="ex-l" htmlFor="ln-dz">Dział (opcjonalnie)</label><select id="ln-dz" defaultValue={e.dz} key={'dz' + e.s}><option value="">— bez działu —</option>{ap.dzialy.filter(d => !d.legacy || d.name).map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select></> : null}
    <label className="ex-l" htmlFor="ln-title">Temat lekcji</label><input id="ln-title" maxLength={120} defaultValue={e.title || ''} placeholder="np. Mieszko I i chrzest Polski" />
    <label className="ex-l" htmlFor="ln-t">Notatka</label><textarea id="ln-t" rows={9} maxLength={4000} defaultValue={e.t || ''} placeholder={'Pisz albo podyktuj (mikrofon na klawiaturze).\nLinijki „pojęcie – wyjaśnienie” zamienisz w fiszki, np.:\nchrzest Polski – 966 r.'} />
    {LNMSG ? <p className="okmsg" role="status">{LNMSG}</p> : null}
    <div className="row lnd-act"><button className="primary" data-act="ln-save">Zapisz notatkę</button>
      {ap && e.id ? <button className="soft" data-act="ln-cards" disabled={!pairs.length} title={pairs.length ? '' : 'Dodaj linijki „pojęcie – wyjaśnienie”'}>{`🗂️ Fiszki z notatki${pairs.length ? ` (${pairs.length})` : ''}`}</button> : null}
      {e.id ? <button className={LNDEL ? 'danger' : 'ghost'} data-act="ln-del">{LNDEL ? 'Na pewno usunąć?' : 'Usuń'}</button> : null}<button className="ghost" data-act="ln-close">Zamknij</button></div>
    {ap && !e.id ? <p className="note-s">Po zapisaniu możesz z linijek „pojęcie – wyjaśnienie” zrobić fiszki.</p> : null}</div></>;
}
function renderLn() {
  let el = document.getElementById('ln-root'); if (!el) { el = document.createElement('div'); el.id = 'ln-root'; document.body.appendChild(el); }
  showReact(el, LNED ? <LnEditor /> : null); document.body.classList.toggle('cal-open', !!LNED || CAL.open);
}
const lnRead = () => { const q = (id: string) => (document.getElementById(id) as HTMLInputElement | null)?.value;
  if (LNED) Object.assign(LNED, { s: q('ln-s') ?? LNED.s, date: q('ln-date') ?? LNED.date, dz: q('ln-dz') ?? '', title: q('ln-title') ?? LNED.title ?? '', t: q('ln-t') ?? LNED.t ?? '' }); };
function renderCal() {
  const tb = document.getElementById('calb-day'); if (tb) tb.textContent = String(new Date().getDate());
  let el = document.getElementById('cal-root'); if (!el) { el = document.createElement('div'); el.id = 'cal-root'; document.body.appendChild(el); }
  const n = upcoming().length + hwPending().length, b = document.getElementById('calb-n'); if (b) { b.hidden = !n; b.textContent = String(n); }
  if (!CAL.open) { showReact(el, null); document.body.classList.remove('cal-open'); return; }
  document.body.classList.add('cal-open');
  FSEQ++;
  showReact(el, <Calendar />);
}

function vSubject(): string {
  return `<section class="hello"><span class="eyebrow">${SUBJ.name} · kl. 4</span><h1>Działy</h1><p class="lead">Dział to zakres jednego sprawdzianu. W środku są lekcje (zakres kartkówek) i umiejętności do ćwiczenia.</p></section>
  ${vExams(SUBJ.id)}
  <details class="card ln-card fold-c" data-home-fold="subj-ln" aria-label="Notatki z lekcji"${homeOpen('subj-ln') ? ' open' : ''}>${lnSubjHtml(SUBJ.id)}</details>
  <section class="dz-list">${SUBJ.dzialy.map((d, i) => { const sk = skillsOf(d), m = mastery(SUBJ.id, sk);
    return `<button class="dz" data-act="dzial" data-v="${d.id}"><span class="dz-n">${i + 1}</span><span class="dz-b"><b>${d.name}</b><small>${d.pages ? d.pages + ' · ' : ''}${d.lessons.length > 1 ? `${d.lessons.length} lekcji · ` : ''}${sk.length} ${plural(sk.length, 'umiejętność', 'umiejętności', 'umiejętności')}${d.schoolTests?.length ? ' · 📝 sprawdzian powtórkowy' : ''}</small>${dzExam(d.id)}${d.legacy ? '' : bar(m.pct)}</span></button>`; }).join('')}</section>
  ${memoryPanel(SUBJ.id)}`;
}
function skillChip(sk: Skill, act: boolean): string {
  const a = acc(SUBJ.id, sk.id), [c, l] = status(a);
  return `<${act ? 'button' : 'div'} class="tchip"${act ? ` data-act="skill" data-v="${sk.id}"` : ''}><span class="nm">${sk.name}</span>${act ? `<span class="st ${c}">${l}</span>${bar(a == null ? null : Math.round(a * 100))}` : ''}</${act ? 'button' : 'div'}>`;
}
function vDzial(): string {
  const d = DZ, sk = skillsOf(d), can = playable(sk).length > 0;
  const tests = d.schoolTests || [];
  const best = (t: SchoolTest, k: string) => S.school[`${t.id}/${k}`];
  return `<section class="hello"><span class="eyebrow">${SUBJ.name} · dział${d.pages ? ' · ' + d.pages : ''}</span><h1>${d.name}</h1>
    ${d.tentative ? `<p class="note">⚠ ${d.tentative}</p>` : ''}${dzExam(d.id, true)}</section>
  ${lnDzHtml(SUBJ.id, d.id) ? `<section class="card ln-card ln-dz">${lnDzHtml(SUBJ.id, d.id)}</section>` : ''}
  ${can ? `<section class="modes"><button class="mode" data-act="dtrain"><span class="eyebrow">Trening</span><b>Cały dział, krok po kroku</b><small>Po każdym zadaniu wyjaśnienie. Poziom rośnie sam.</small></button>
    <button class="mode" data-act="dtest"><span class="eyebrow">Próbny sprawdzian</span><b>Z całego działu, ocena 1–6</b><small>Wynik dopiero po oddaniu – jak w szkole.</small></button>
    ${sk.some(s => (acc(SUBJ.id, s.id) ?? 1) < 0.8) ? `<button class="mode" data-act="dweak"><span class="eyebrow">Słabe strony</span><b>Zadania z tego, co sprawia kłopot</b><small>${sk.filter(s => (acc(SUBJ.id, s.id) ?? 1) < 0.8).slice(0, 3).map(s => s.name).join(' · ')}</small></button>` : ''}</section>` : ''}
  ${d.legacy ? `<section class="card stack"><div class="row"><button class="primary" data-act="math" data-ch="${d.legacy.chapter}">Trening i sprawdzian z działu</button></div></section>` : ''}
  ${tests.map(t => `<div class="sq-w">${sqCardHtml(t)}</div>`).join('')}
  ${d.lessons.map(l => `<section class="stack"><div class="row" style="justify-content:space-between"><h2>${l.name}</h2>${playable(l.skills).length && d.lessons.length > 1 ? `<button class="soft" data-act="quiz" data-v="${l.id}">Kartkówka z lekcji</button>` : ''}</div>
    <div class="tmap">${l.skills.map(s => skillChip(s, s.gens.length > 0)).join('')}</div></section>`).join('')}
  ${memoryPanel(SUBJ.id, d.id)}`;
}

function startRun(mode: 'train' | 'test', label: string, skills: Skill[], n: number, fixedLevel?: Level, smart?: SmartRun['mode']) {
  syncSubj();
  skills = playable(skills); if (!skills.length) return;
  let order: Skill[] = [];
  while (order.length < n) { const s = shuffle(skills); if (order.length && s.length > 1 && s[0] === order[order.length - 1]) s.push(s.shift()!); order = order.concat(s); }
  order = order.slice(0, n);
  RUN = { smart, mode, label, skills, n, i: 0, items: [], vals: [], res: [], hint: [], seen: new Set(), fixedLevel, done: false };
  if(smart==='learn') RUN.example=makeItem(skills[0],1,RUN.seen).q;
  (RUN as any).t0 = Date.now(); if (mode === 'test') { RUN.items = order.map(s => makeItem(s, fixedLevel || 2, RUN!.seen)); RUN.vals = order.map(() => []); RUN.res = order.map(() => null); }
  else { (RUN as any).order = order; ensure(0); }
  VIEW = 'run'; render(); scrollTo(0, 0);
}
function ensure(i: number) { const r = RUN!; if (!r.items[i]) { const s: Skill = (r as any).order[i]; r.items[i] = makeItem(s, r.fixedLevel || stat(SUBJ.id, s.id).level, r.seen); r.vals[i] = []; r.res[i] = null; } }

function vRun(): string {
  const r = RUN!;
  if (r.mode === 'test') {
    return `<section class="hello"><span class="eyebrow">${SUBJ.name} · próbny sprawdzian</span><h1>${r.label}</h1><p class="lead">Rozwiąż wszystkie zadania, a potem oddaj sprawdzian. Wynik i ocena pojawią się po oddaniu.</p></section>
    ${r.items.map((it, i) => `<section class="card task"><div class="task-h"><span class="tn">Zadanie ${i + 1}.</span><span class="pts">(..... / ${it.q.fields.length} p.)</span><span class="tag">${it.skill.name}</span></div>${qBody(it.q, i, r.vals[i], false, false)}</section>`).join('')}
    <section class="acts">${CONFIRM ? `<span class="warn">Nie wszystkie zadania są rozwiązane. Oddać mimo to?</span><button class="primary" data-act="handok">Oddaj</button><button class="ghost" data-act="handno">Wracam</button>` : `<button class="primary" data-act="hand">{r.smart&&r.smart!=='mock'?'Sprawdź odpowiedzi':'Oddaj sprawdzian'}</button>`}<button class="soft" data-act="dzial" data-v="${DZ.id}">Przerwij</button></section>`;
  }
  const it = r.items[r.i], res = r.res[r.i];
  return `<section class="run-top"><span class="t">${r.label}</span><span class="cnt">${r.i + 1} / ${r.n}</span></section><div class="bar"><i style="width:${(r.i + (res ? 1 : 0)) / r.n * 100}%"></i></div>
  <section class="card task"><div class="task-h"><span class="tn">Zadanie ${r.i + 1}.</span><span class="tag">${it.skill.name} · ${LV[it.level]}</span></div>
    ${qBody(it.q, r.i, r.vals[r.i], !!res, !!res)}
    ${r.hint[r.i] && !res ? `<p class="hint"><b>Podpowiedź:</b> ${it.q.hint || it.skill.hint || ''}</p>` : ''}
    ${res ? `<div class="fb ${res.pts === res.max ? 'ok' : res.pts ? 'part' : 'bad'}" role="status"><p class="fb-v">${verdict(res)}</p><p class="expl">${it.q.expl}</p>${res.msg ? `<p class="lvmsg">${res.msg}</p>` : ''}</div>` : ''}
    <div class="acts">${res ? `<button class="primary" data-act="next">${r.i + 1 < r.n ? 'Następne zadanie' : 'Zobacz wynik'}</button>` : `<button class="primary" data-act="check">Sprawdź</button>${r.hint[r.i] || !(it.q.hint || it.skill.hint) ? '' : '<button class="ghost" data-act="hint">Podpowiedź</button>'}`}<button class="soft sp" data-act="dzial" data-v="${DZ.id}">Przerwij</button>${r.warn && !res ? '<span class="warn">Uzupełnij odpowiedź.</span>' : ''}</div>
  </section>`;
}
function memoryText(html:string):string {
 const doc=new DOMParser().parseFromString(html,'text/html');
 doc.querySelectorAll('script,style,svg').forEach(n=>n.remove());
 return (doc.body.textContent||'').replace(/\s+/g,' ').trim();
}
function memoryPair(q:Question):[string,string] {
 const front=memoryText(q.html);
 let answer='';
 if(q.type==='one')answer=memoryText(q.opts?.[q.fields[0].ans]||'');
 else if(q.type==='order')answer=(q.steps||[]).map(memoryText).join(' → ');
 else if(q.type==='sort')answer=q.fields.map(f=>memoryText(f.item||'')+': '+memoryText(q.cats?.[f.ans]||'')).join('; ');
 else answer=q.fields.map(f=>[memoryText(f.label||''),String(f.ans),f.unit||''].filter(Boolean).join(' ')).join('; ');
 return [front,answer];
}
function collectMemory(pairs:[string,string][]) {
 memMistakes(SUBJ.id, DZ.id, pairs);
}
function finish() {
  const r = RUN!; r.done = true;
  if (r.mode === 'test') r.items.forEach((it, i) => { const g = gradeQ(it.q, r.vals[i]); r.res[i] = g; record(SUBJ.id, it.skill.id, g.pts / g.max, false); });
  if(r.smart) finishSmart(SUBJ.id,DZ.id,r.smart,r.items.map((it,i)=>({id:it.skill.id,key:JSON.stringify([it.q.html,it.q.steps,it.q.fields.map(f=>f.item).sort()]),ok:r.res[i]?.pts===r.res[i]?.max})));
  collectMemory(r.items.flatMap((it,i)=>r.res[i]&&r.res[i]!.pts<r.res[i]!.max?[memoryPair(it.q)]:[]));
  const pts = r.res.reduce((a, x) => a + (x ? x.pts : 0), 0), max = r.res.reduce((a, x) => a + (x ? x.max : 0), 0);
  const tasks = r.items.map((it, i) => it && r.res[i] ? { s: it.skill.name, p: r.res[i]!.pts, m: r.res[i]!.max } : null).filter(Boolean) as { s: string; p: number; m: number }[];
  addSession({ subj: SUBJ.id, dzial: DZ.id, mode: r.smart && r.smart!=='mock'?'train':r.mode, label: r.label, pts, max, pct: max ? Math.round(pts / max * 100) : 0, tasks, sec: (r as any).t0 ? Math.round((Date.now() - (r as any).t0) / 1000) : undefined });
  VIEW = 'result'; render(); scrollTo(0, 0);
}
function vResult(): string {
  const r = RUN!; const pts = r.res.reduce((a, x) => a + (x ? x.pts : 0), 0), max = r.res.reduce((a, x) => a + (x ? x.max : 0), 0);
  const pct = max ? Math.round(pts / max * 100) : 0, [g, gl] = gradeOf(pct);
  const weak = [...new Set(r.items.filter((_, i) => r.res[i] && r.res[i]!.pts < r.res[i]!.max).map(it => it.skill))];
  return `<section class="hello"><span class="eyebrow">${SUBJ.name} · ${r.mode === 'test' ? 'wynik sprawdzianu' : 'koniec treningu'}</span><h1>${r.label}</h1></section>
  <section class="card sq-res"><div><span class="eyebrow">Wynik</span><b class="sq-big">${pts} / ${max} p.</b><span>${pct}%${r.mode === 'test' ? ` · ocena <b>${g}</b> (${gl})` : ''}</span></div>
    <p>${weak.length ? `Do poćwiczenia: ${weak.map(s => s.name).join(', ')}.` : 'Wszystko dobrze – brawo!'}</p>
    <div class="row">${weak.length ? `<button class="primary" data-act="fix">Popraw słabe umiejętności</button>` : ''}<button class="ghost" data-act="dzial" data-v="${DZ.id}">Wróć do działu</button></div></section>
  ${r.mode === 'test' ? r.items.map((it, i) => { const x = r.res[i]!; return `<section class="card task"><div class="task-h"><span class="tn">Zadanie ${i + 1}.</span><span class="pts">(<span class="got">${x.pts}</span> / ${x.max} p.)</span><span class="tag">${it.skill.name}</span></div>${qBody(it.q, i, r.vals[i], true, true)}<div class="fb ${x.pts === x.max ? 'ok' : x.pts ? 'part' : 'bad'}"><p class="expl">${it.q.expl}</p></div></section>`; }).join('') : ''}`;
}

function openSchool(tid: string, variant: string) {
  const t = SUBJ.dzialy.flatMap(d => d.schoolTests || []).find(x => x.id === tid)!;
  SCH = { test: t, variant, tasks: t.build(variant).tasks, vals: {}, res: null }; VIEW = 'school'; render(); scrollTo(0, 0);
}
function vSchool(): string {
  const s = SCH!, t = s.test, res = s.res, orig = s.variant === 'orig';
  const top = res ? (() => { const [g, gl] = gradeOf(res.pct); const bad = s.tasks.filter((q, i) => res.per[i] < q.pts).map(q => q.n);
    const weakNames = res.weak.map(id => skillsOf(DZ).find(x => x.id === id)?.name || id);
    return `<section class="card sq-res"><div><span class="eyebrow">Wynik</span><b class="sq-big">${spts(res.tot)} / ${t.max} p.</b><span>${res.pct}% · ocena <b>${g}</b> (${gl})</span></div>
      <p>${bad.length ? `Popraw zadania: ${bad.join(', ')}. Umiejętności do poćwiczenia: ${weakNames.join(', ')}.` : 'Wszystko dobrze – brawo!'}</p>
      <div class="row"><button class="primary" data-act="school" data-t="${t.id}" data-v="rand">Nowy losowy zestaw</button><button class="ghost" data-act="school" data-t="${t.id}" data-v="${s.variant}">${s.variant === 'rand' ? 'Nowe liczby' : 'Jeszcze raz'}</button><button class="ghost" data-act="dzial" data-v="${DZ.id}">Wróć do działu</button></div></section>`; })() : '';
  return `<section class="hello"><span class="eyebrow">${t.title} · ${vName(t, s.variant)}</span><h1>${orig ? 'Sprawdzian powtórkowy' : 'Sprawdzian do ćwiczeń'}</h1>
    <p class="lead">${res ? 'Zielone – dobrze, czerwone – popraw. Obok jest poprawna odpowiedź, pod zadaniem wyjaśnienie.' : 'Rozwiąż wszystkie zadania jak w szkole (obliczenia na kartce), a na końcu kliknij „Sprawdź sprawdzian”.'}</p></section>
  ${top}${s.tasks.map((q, i) => taskHTML(q, i, s.vals, res, orig)).join('')}
  ${res ? '' : `<section class="acts"><button class="primary" data-act="scheck">Sprawdź sprawdzian</button><button class="ghost" data-act="dzial" data-v="${DZ.id}">Wróć</button></section>`}`;
}
function gradeSchoolNow() {
  const s = SCH!; s.res = gradeSchool(s.tasks, s.vals, s.test.max);
  collectMemory(s.tasks.flatMap((q,i)=>s.res!.per[i]<q.pts?[[memoryText(q.q),q.f.map(f=>[memoryText(f.l||''),f.k==='sel'&&typeof f.a==='number'?memoryText(f.o?.[f.a]||String(f.a)):String(f.a)].filter(Boolean).join(': ')).join('; ') ] as [string,string]]:[]));
  const k = `${s.test.id}/${s.variant}`; S.school[k] = Math.max(S.school[k] || 0, s.res.pct); save();
  addSession({ subj: SUBJ.id, dzial: DZ.id, mode: 'school', label: `${s.test.title} – ${vName(s.test, s.variant)}`, pts: s.res.tot, max: s.test.max, pct: s.res.pct });
  render(); scrollTo(0, 0);
}

function vProgress(): string {
  const MODE: Record<string, string> = { train: 'Trening', test: 'Sprawdzian', school: 'Sprawdzian powtórkowy', quiz: 'Kartkówka', game: 'Gra' };
  return `<section class="hello"><span class="eyebrow">Postępy</span><h1>Jak idzie nauka</h1><p class="lead">Procent to średnia z ostatnich prób w każdej umiejętności.</p>
    <div><button class="soft" data-act="send-open">✉️ Wyślij wyniki rodzicowi</button></div></section>
  ${memoryPanel(undefined, undefined, 'pg-mem')}
  ${SUBJECTS.map(s => foldSec('pg-' + s.id, `${s.icon} ${s.name}`, '', s.dzialy.filter(d => !d.legacy || d.schoolTests?.length || gamesPlayed(d).length).map(d => { const m = mastery(s.id, skillsOf(d));
    return `<div class="pg-row"><span>${d.name}</span><b>${d.legacy ? (d.schoolTests || []).map(t => VARIANTS.map(k => S.school[`${t.id}/${k}`]).filter(x => x != null).length + ' podejść do sprawdzianu').join('') : m.pct == null ? 'jeszcze nie ćwiczone' : `${m.pct}% · ${m.top}/${m.n} opanowane`}</b></div>${gamesPlayed(d).length ? `<div class="pg-games">${gamesPlayed(d).map(([g, st]) => `<span class="pg-g">${g.icon} ${g.name}: <b>${st.best}%</b> <small>(${st.plays}×)</small></span>`).join('')}</div>` : ''}`; }).join(''))).join('')}
  ${foldSec('pg-sess', 'Ostatnie sesje', '', S.sessions.length ? S.sessions.slice(0, 12).map(x => `<div class="pg-row"><span>${new Date(x.d).toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit' })} · ${MODE[x.mode]} · ${esc(x.label)}</span><b>${spts(x.pts)}/${x.max} · ${x.pct}%</b></div>`).join('') : '<p class="note">Jeszcze nic.</p>')}`;
}

let smartRun: SmartRun | undefined;
function returnSmart() {
  if(VIEW==='run')saveDraft();
  RUN=null;
  showSmartPlan(SUBJ.id,DZ.id);
  tabGo('memory');
  document.querySelector('.smart')?.scrollIntoView({block:'start'});
}
let MATH_CH = '';
/* V3: moduł matematyki bez iframe – Shadow DOM w tym samym dokumencie (src/mathHost.ts) */
let MATHMOD: MathModule | null = null;
function vMath(): string { return '<div id="embed-wrap"><div id="math-host"></div></div>'; }
const headerBottom = () => Math.max(0, Math.round($('.top')?.getBoundingClientRect().bottom || 0));
function mountMath() {
  MATHMOD?.dispose(); MATHMOD = null;
  const host = document.getElementById('math-host'); const srcEl = document.getElementById('math-src'); if (!host || !srcEl) return;
  const src = srcEl.textContent!.replace(/<%%\/S/g, '</scr' + 'ipt').replace(/<%%S/g, '<scr' + 'ipt');
  const ch = MATH_CH; MATH_CH = '';
  MATHMOD = mountMathModule(host, src, { looksCSS: looksCSS(), look: lookAttrs(), ch, top: headerBottom() });
  if (smartRun) {
    MATHMOD.root.querySelector('.top')?.setAttribute('style','display:none');
    MATHMOD.api.smart?.(smartRun);
  }
  (window as any).__klasaupMathParity = () => MATHMOD?.api.parity?.();
}
addEventListener('resize', () => { const h = document.getElementById('math-host'); if (h) h.style.setProperty('--m-top', headerBottom() + 'px'); });

/* ---------- zapis rozpoczętych ćwiczeń (zostają po odświeżeniu i aktualizacji) ---------- */
const DRAFT = 'sprawdziany-draft';
const findSkill = (id: string) => SUBJ.dzialy.flatMap(skillsOf).find(s => s.id === id) || focusById(id)!;
document.addEventListener('ku-time-save',()=>{if(VIEW==='run'||VIEW==='school')saveDraft()});
function saveDraft() {
  try {
    if (RUN && !RUN.done) kv.setItem(DRAFT, JSON.stringify({ kind: 'run', subj: SUBJ.id, dz: DZ.id, d: Date.now(), run: { ...RUN, skills: RUN.skills.map(s => s.id), order: ((RUN as any).order || []).map((s: Skill) => s.id), items: RUN.items.map(it => it && { skill: it.skill.id, q: it.q, level: it.level }), seen: [...RUN.seen] } }));
    else if (SCH && !SCH.res) kv.setItem(DRAFT, JSON.stringify({ kind: 'school', subj: SUBJ.id, dz: DZ.id, d: Date.now(), sch: { test: SCH.test.id, variant: SCH.variant, tasks: SCH.tasks, vals: SCH.vals } }));
    else if (VIEW === 'result' || (VIEW === 'school' && SCH?.res)) kv.removeItem(DRAFT);
  } catch { /* */ }
}
let DRAFT_INFO: { label: string; data: any } | null = null;
function loadDraft() {
  try { const d = JSON.parse(kv.getItem(DRAFT) || 'null'); if (!d) return;
    // starsze zapisy mogły mieć zły przedmiot (dział z innego przedmiotu) – wybieramy przedmiot, który ma ten dział i umiejętności
    const has = (x: Subject) => x.dzialy.some(z => z.id === d.dz && (d.kind !== 'run' || (d.run?.skills || []).every((id: string) => [...skillsOf(z),...focusFor(z.id)].some(k => k.id === id))));
    const s = SUBJECTS.find(x => x.id === d.subj && has(x)) || SUBJECTS.find(has); if (!s) return; d.subj = s.id;
    const label = d.kind === 'run' ? `${s.name}: ${d.run.label} (${d.run.mode === 'test' ? 'sprawdzian' : `zadanie ${d.run.i + 1}/${d.run.n}`})` : `${s.name}: sprawdzian powtórkowy`;
    DRAFT_INFO = { label, data: d }; } catch { DRAFT_INFO = null; }
}
function clearDraft() { DRAFT_INFO = null; try { kv.removeItem(DRAFT); } catch { /* */ } }
function resumeDraft() {
  const d = DRAFT_INFO?.data; if (!d) return;
  try {
    SUBJ = SUBJECTS.find(x => x.id === d.subj)!; DZ = SUBJ.dzialy.find(x => x.id === d.dz) || SUBJ.dzialy[0];
    if (d.kind === 'run') { const r = d.run; RUN = { ...r, skills: r.skills.map(findSkill), items: r.items.map((it: any) => it && { skill: findSkill(it.skill), q: it.q, level: it.level }), seen: new Set(r.seen) }; (RUN as any).order = r.order.map(findSkill); VIEW = 'run'; }
    else { const t = SUBJ.dzialy.flatMap(x => x.schoolTests || []).find(x => x.id === d.sch.test)!; SCH = { test: t, variant: d.sch.variant, tasks: d.sch.tasks, vals: d.sch.vals, res: null }; VIEW = 'school'; }
    DRAFT_INFO = null; render(); scrollTo(0, 0);
  } catch { clearDraft(); render(); }
}
function doRestore(text: string) {
  const r = restore(text);
  if (r.ok) { BK = `Wczytano kopię z ${new Date(r.date).toLocaleString('pl-PL')}.`; renderSettings(); restoreArchive(text).then(m => { BK += m + ' Odświeżam…'; renderSettings(); setTimeout(() => location.reload(), 1500); }); }
  else { BK = r.error; renderSettings(); }
}

/* ---------- edytor planu lekcji i żółtych karteczek (w Ustawieniach) ---------- */
let PED = -1, PRESET = false;
function vPlanEdit(): string {
  if (PED < 0) PED = PDAY;
  const d = PED, opts = (sel: string) => Object.entries(PSUBJ).map(([k, p]) => `<option value="${k}"${k === sel ? ' selected' : ''}>${esc(p.name)}</option>`).join('');
  const nrs = (sel: number) => HOURS.map((h, i) => `<option value="${i}"${i === sel ? ' selected' : ''}>${i}. ${esc(h)}</option>`).join('');
  return `<details data-fold="plan" class="stack pe set-sec" style="--sc:var(--c-hist);--scs:var(--cs-hist)"><summary class="set-h"><span class="set-ic" aria-hidden="true">🗓</span>Plan lekcji (kalendarz)</summary>
    <p class="note">Zmiany zapisują się od razu na tym urządzeniu i trafiają do kopii zapasowej.${planEdited() && !isNewInstall() ? '' : ''}</p>
    <div class="seg" role="group" aria-label="Dzień do edycji">${DAYS_SHORT.map((x, i) => `<button class="${i === d ? 'on' : ''}" data-act="ped" data-v="${i}" aria-pressed="${i === d}" aria-label="${DAYS[i]}">${x}</button>`).join('')}</div>
    <span class="lbl">Lekcje – ${DAYS[d].toLowerCase()}</span>
    <div class="pe-list">${PLAN[d].map((l, i) => `<div class="pe-row">
      <select data-pe="les" data-i="${i}" data-f="0" aria-label="Numer lekcji">${nrs(l[0])}</select>
      <select data-pe="les" data-i="${i}" data-f="1" aria-label="Przedmiot">${opts(l[1])}</select>
      <input data-pe="les" data-i="${i}" data-f="2" value="${esc(l[2])}" placeholder="sala" aria-label="Sala">
      <input data-pe="les" data-i="${i}" data-f="3" value="${esc(l[3])}" placeholder="nauczyciel" aria-label="Nauczyciel">
      <button class="soft pe-del" data-act="pe-les-del" data-v="${i}" aria-label="Usuń lekcję">✕</button></div>`).join('') || '<p class="note">Brak lekcji tego dnia.</p>'}</div>
    <div><button class="soft" data-act="pe-les-add">+ Dodaj lekcję</button></div>
    <span class="lbl">Przerwa obiadowa – ${DAYS[d].toLowerCase()}</span>
    <div class="pe-row pe-lunch"><select data-pe="lunch" data-f="0" aria-label="Przerwa obiadowa po lekcji"><option value="-1"${LUNCH[d] ? '' : ' selected'}>brak przerwy obiadowej</option>${(PLAN[d].length ? PLAN[d].map(l => l[0]) : HOURS.map((_, i) => i)).filter((n, i, a) => a.indexOf(n) === i).map(n => `<option value="${n}"${LUNCH[d]?.[0] === n ? ' selected' : ''}>po ${n}. lekcji${PLAN[d].find(l => l[0] === n) ? ' – ' + esc(PSUBJ[PLAN[d].find(l => l[0] === n)![1]].name) : ''}</option>`).join('')}</select>
      <input data-pe="lunch" data-f="1" value="${esc(LUNCH[d]?.[1] || '')}" placeholder="godzina, np. 12:25" inputmode="numeric" aria-label="Godzina przerwy obiadowej"${LUNCH[d] ? '' : ' disabled'}></div>
    <span class="lbl">Żółte karteczki (poza szkołą) – ${DAYS[d].toLowerCase()}</span>
    <div class="pe-list">${EXTRAS[d].map((x, i) => `<div class="pe-row pe-note">
      <input data-pe="ex" data-i="${i}" data-f="0" value="${esc(x[0])}" placeholder="17:10" inputmode="numeric" aria-label="Godzina">
      <input data-pe="ex" data-i="${i}" data-f="1" value="${esc(x[1])}" placeholder="co i gdzie" aria-label="Opis">
      <button class="soft pe-del" data-act="pe-ex-del" data-v="${i}" aria-label="Usuń karteczkę">✕</button></div>`).join('') || '<p class="note">Brak karteczek tego dnia.</p>'}</div>
    <div><button class="soft" data-act="pe-ex-add">+ Dodaj karteczkę</button></div>
    <details class="pe-hours"><summary class="lbl">Godziny lekcji (dzwonki)</summary>
      <div class="pe-h">${HOURS.map((h, i) => `<label><span>${i}.</span><input data-pe="hour" data-i="${i}" value="${esc(h)}" inputmode="numeric" aria-label="Początek lekcji ${i}"></label>`).join('')}</div></details>
    ${PRESET ? `<div class="confirm"><p>Wyczyścić cały plan lekcji i karteczki? Wszystkie lekcje zostaną usunięte.</p><button class="primary danger" data-act="pe-reset-ok">Tak, wyczyść</button><button class="ghost" data-act="pe-reset-no">Anuluj</button></div>` : planEdited() && !isNewInstall() ? '<div><button class="soft" data-act="pe-reset">🗑 Wyczyść plan</button></div>' : ''}
    ${vCustomSubjects()}
  </details>`;
}
/** zapis pola edytora; select (zmiana numeru/przedmiotu) przebudowuje widok */
function planField(el: HTMLInputElement | HTMLSelectElement, rerender: boolean) {
  const i = +el.dataset.i!, f = +el.dataset.f!, v = el.value;
  if (el.dataset.pe === 'les') { const l = PLAN[PED][i]; if (!l) return; if (f === 0) l[0] = +v; else if (f === 1) l[1] = v; else (l as any)[f] = v; }
  else if (el.dataset.pe === 'ex') { const x = EXTRAS[PED][i]; if (!x) return; x[f] = v; }
  else if (el.dataset.pe === 'hour') HOURS[i] = v.trim();
  else if (el.dataset.pe === 'hend') ENDS[i] = v.trim();
  else if (el.dataset.pe === 'lunch') { if (f === 0) LUNCH[PED] = +v < 0 ? null : [+v, LUNCH[PED]?.[1] || '']; else if (LUNCH[PED]) LUNCH[PED]![1] = v.trim(); }
  savePlan();
  if (rerender) render();
}

/* ---------- dane ucznia: wysyłanie wyników do rodzica (wszystkie przedmioty) ---------- */
let CONTACT: { mail: string; tel: string } = (() => { try { return Object.assign({ mail: '', tel: '' }, JSON.parse(kv.getItem('kontakt-v1') || '{}')); } catch { return { mail: '', tel: '' }; } })();
const saveContact = () => { try { kv.setItem('kontakt-v1', JSON.stringify(CONTACT)); } catch { /* */ } };
let SEND = { msg: '', copied: false, show: false }, RCONF = false, FRESET = false, FRMSG = '';
const ymdL = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
/** postępy z modułu matematyki (osobny zapis 'lid4-v1') – bez ocen, same liczby */
function mathInfo() {
  try { const m = JSON.parse(kv.getItem('lid4-v1') || 'null'); if (!m) return null;
    const all = Object.values<any>(m.topics || {}).flatMap(t => t.recent || []);
    return { count: m.count || 0, today: (m.daily || {})[ymdL(new Date())] || 0, pct: all.length ? Math.round(all.reduce((a: number, b: number) => a + b, 0) / all.length * 100) : null }; } catch { return null; }
}
/** zestawienie dla rodzica – bez ocen (tylko punkty i procenty) */
function summaryText(): string {
  const td = ymdL(new Date()), tds = S.sessions.filter(x => ymdL(new Date(x.d)) === td), mi = mathInfo();
  let t = `Wyniki: ${S.name} · KlasaUp 4\nStan na: ${new Date().toLocaleString('pl-PL', { dateStyle: 'short', timeStyle: 'short' })}\n\n`;
  t += `DZISIAJ: ${tds.length} ${plural(tds.length, 'sesja', 'sesje', 'sesji')}${mi?.today ? ` + ${mi.today} zadań z matematyki` : ''}\n`;
  t += tds.map(x => `- ${SUBJECTS.find(q => q.id === x.subj)?.name || x.subj}: ${x.label} · ${spts(x.pts)}/${x.max} p. (${x.pct}%)`).join('\n') + (tds.length ? '\n' : '');
  t += `\nDni nauki z rzędu: ${streakDays()}\n\nPRZEDMIOTY\n`;
  for (const s of SUBJECTS) {
    if (s.id === 'math') { t += `- Matematyka: ${mi ? `${mi.count} zadań, skuteczność ${mi.pct == null ? '—' : mi.pct + '%'}` : 'jeszcze nie ćwiczona'}\n`; continue; }
    const sk = s.dzialy.flatMap(skillsOf), m = mastery(s.id, sk);
    const weak = sk.filter(k => { const a = acc(s.id, k.id); return a != null && a < 0.5; }).map(k => k.name);
    t += `- ${s.name}: ${m.pct == null ? 'jeszcze nie ćwiczony' : `${m.pct}% · ${m.top}/${m.n} umiejętności opanowanych`}${weak.length ? `\n  do poprawy: ${weak.join(', ')}` : ''}\n`;
  }
  const last = S.sessions.slice(0, 8);
  if (last.length) t += `\nOSTATNIE SESJE\n` + last.map(x => `- ${new Date(x.d).toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit' })} ${SUBJECTS.find(q => q.id === x.subj)?.name || ''}: ${x.label} · ${x.pct}%`).join('\n');
  return t;
}
function smsText(): string {
  const td = ymdL(new Date()), tds = S.sessions.filter(x => ymdL(new Date(x.d)) === td), mi = mathInfo();
  const p = tds.reduce((a, x) => a + x.pts, 0), m = tds.reduce((a, x) => a + x.max, 0);
  return `${S.name}: dziś ${tds.length} ${plural(tds.length, 'sesja', 'sesje', 'sesji')}${m ? `, ${spts(p)}/${m} p. (${Math.round(p / m * 100)}%)` : ''}${mi?.today ? `, matematyka ${mi.today} zadań` : ''}. Seria: ${streakDays()} ${plural(streakDays(), 'dzień', 'dni', 'dni')}.`;
}
const telDigits = () => CONTACT.tel.replace(/[^\d+]/g, '');
function sendTo(kind: 'mail' | 'sms') {
  if (kind === 'mail' && !/^\S+@\S+\.\S+$/.test(CONTACT.mail.trim())) { SEND.msg = 'Wpisz poprawny adres e-mail.'; renderSettings(); return; }
  if (kind === 'sms' && telDigits().replace('+', '').length < 9) { SEND.msg = 'Wpisz numer telefonu (9 cyfr).'; renderSettings(); return; }
  SEND.msg = ''; const t = telDigits();
  window.open(kind === 'mail' ? `mailto:${CONTACT.mail.trim()}?subject=${encodeURIComponent('Wyniki: ' + S.name)}&body=${encodeURIComponent(summaryText())}` : `sms:${t.startsWith('+') ? t : '+48' + t}?&body=${encodeURIComponent(smsText())}`, '_blank');
}
/* ---- Zgłoszenia (błąd aplikacji / zadania / pomysł) – wysyłka do właściciela przez pocztę ---- */
let REP: RDraft = { ...R_BLANK }, REPMSG: { t: 'ok' | 'warn'; m: string } | null = null;
const repTo = () => (REPORT_TO || rLoad().to || CONTACT.mail || '').trim();
const repCtx = () => ({ build: document.getElementById('build')?.textContent || '', view: VIEW, ua: navigator.userAgent || '' });
/** otwiera Ustawienia na końcu, z wypełnionym zgłoszeniem (np. z innego miejsca aplikacji) */
export function openReport(kind: RKind, ref = '') { REP = { ...R_BLANK, kind, ref }; REPMSG = null; SETTINGS = true; renderSettings(); setTimeout(() => { const d = document.querySelector<HTMLDetailsElement>('details[data-fold="report"]'); if (d) { d.open = true; d.scrollIntoView({ block: 'center' }); } }, 0); }
function sendReport() {
  const to = repTo(), er = rCheck(REP, to);
  if (er.length) { REPMSG = { t: 'warn', m: er[0] }; renderSettings(); return; }
  rStore({ ...rLoad(), to, sent: rLoad().sent + 1, last: { at: Date.now(), kind: REP.kind } });
  window.open(rMailto(to, rSubject(REP), rBody(REP, repCtx())), '_blank');
  REPMSG = { t: 'ok', m: 'Otworzyłem pocztę z gotową wiadomością – naciśnij „Wyślij” w programie pocztowym.' }; renderSettings();
}
/** imię jest wspólne dla całej aplikacji – zapisujemy je też w module matematyki */
function setName(v: string) {
  S.name = v.trim() || defaultName(); save();
  try { const m = JSON.parse(kv.getItem('lid4-v1') || 'null'); if (m) { m.name = S.name; kv.setItem('lid4-v1', JSON.stringify(m)); } } catch { /* */ }
}
function vStudent(): string {
  return `<details data-fold="student" class="stack set-sec" style="--sc:var(--c-english);--scs:var(--cs-english)"><summary class="set-h"><span class="set-ic" aria-hidden="true">👤</span>Uczeń</summary>
      <label class="fld-s"><span class="lbl">Imię ucznia</span><input id="name-in" class="name-in" value="${esc(S.name)}" maxlength="24" autocomplete="off"></label>
      <p class="note">Imię widać na ekranie startowym i w zestawieniu wyników (we wszystkich przedmiotach).</p></details>
    ${vPlanEdit()}`;
}
/** Wyślij wyniki rodzicowi – podsekcja „Synchronizacja i kopia zapasowa” */
function vSendBody(): string {
  return `<p class="note">Zestawienie ze wszystkich przedmiotów (bez ocen – tylko punkty i procenty). Adres i numer zapamiętamy na tym urządzeniu.</p>
      <label class="fld-s"><span class="lbl">E-mail rodzica</span><input data-ct="mail" type="email" inputmode="email" autocomplete="email" autocapitalize="none" placeholder="imie@gmail.com" value="${esc(CONTACT.mail)}"></label>
      <label class="fld-s"><span class="lbl">Telefon rodzica (SMS)</span><input data-ct="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="600 100 200" value="${esc(CONTACT.tel)}"></label>
      <div class="row"><button class="primary" data-act="smail">✉ Wyślij e-mailem</button><button class="primary" data-act="ssms">💬 Wyślij SMS-em</button><button class="ghost" data-act="scopy">Kopiuj zestawienie</button></div>
      ${SEND.msg ? `<p class="warn">${esc(SEND.msg)}</p>` : ''}${SEND.copied ? '<p class="okmsg">Skopiowano – wklej w wiadomości.</p>' : ''}
      ${SEND.show ? `<textarea class="bk-in" rows="8" readonly>${esc(summaryText())}</textarea>` : ''}
      <p class="note">Przyciski otwierają pocztę albo Wiadomości z gotowym tekstem – trzeba go jeszcze wysłać.</p>`;
}

/* ---------- czytelny raport w pliku kopii (dla rodzica) ---------- */
const MODE_PL: Record<string, string> = { train: 'trening', test: 'sprawdzian', school: 'sprawdzian powtórkowy', quiz: 'kartkówka', weak: 'słabe strony', game: 'gra' };
const dt = (d: number | string) => new Date(d).toLocaleString('pl-PL', { dateStyle: 'short', timeStyle: 'short' });
const pctS = (a: number | null) => a == null ? 'jeszcze nie ćwiczone' : Math.round(a * 100) + '%';
function buildReport() {
  const ls = (k: string) => { try { return kv.getItem(k); } catch { return null; } };
  const look = LOOKS.find(l => l.id === getLook()), mi = mathInfo();
  const math: any = mi ? { 'rozwiązanych zadań': mi.count, 'średnia skuteczność': mi.pct == null ? '—' : mi.pct + '%', 'dziś zadań': mi.today } : 'jeszcze nie ćwiczona';
  try { const m = JSON.parse(ls('lid4-v1') || 'null'); if (m && mi) {
    math['sesje'] = (m.sessions || []).slice().reverse().map((x: any) => ({ data: dt(x.d), rodzaj: MODE_PL[x.mode] || x.mode, punkty: `${spts(x.pts)}/${x.max}`, procent: x.pct + '%', 'zadań': x.n, ...(x.time ? { czas: Math.max(1, Math.round(x.time / 60000)) + ' min' } : {}) }));
    math['tematy'] = Object.entries<any>(m.topics || {}).filter(([, t]) => t.recent?.length).map(([id, t]) => ({ temat: id, 'skuteczność': Math.round(t.recent.reduce((a: number, b: number) => a + b, 0) / t.recent.length * 100) + '%', 'prób': t.att ?? t.recent.length }));
  } } catch { /* */ }
  const school: any[] = [];
  for (const s of SUBJECTS) for (const d of s.dzialy) for (const t of d.schoolTests || []) for (const k of VARIANTS) {
    const v = S.school[`${t.id}/${k}`]; if (v != null) school.push({ przedmiot: s.name, sprawdzian: t.title, wariant: vName(t, k), 'najlepszy wynik': v + '%' });
  }
  const days = S.days.slice().sort();
  return {
    'uczeń': S.name, 'stan na': dt(Date.now()),
    'podsumowanie': summaryText().split('\n'),
    'ustawienia aplikacji': {
      'wygląd': look ? look.name : getLook(), 'tryb': (MODES.find(m => m[0] === getMode()) || ['', ''])[1],
      'plan lekcji': planEdited() && !isNewInstall() ? 'zmieniony w Ustawieniach' : 'domyślny',
      'karteczki przy lekcjach': notesInPlan().map(([d, l, t]) => `${DAYS[d]}, lekcja ${l[0]} (${PSUBJ[l[1]].name}): ${t}`),
      'żółte karteczki': EXTRAS.map((d, i) => d.length ? `${DAYS[i]}: ${d.map(x => x.join(' ')).join('; ')}` : '').filter(Boolean),
      'ostatnia kopia': lastBackup() ? dt(lastBackup()!) : 'pierwsza',
    },
    'użytkowanie': {
      'dni nauki': days.length, 'dni z rzędu': streakDays(), 'pierwszy dzień': days[0] || '—', 'ostatni dzień': days[days.length - 1] || '—',
      'sesji razem': S.sessions.length, 'sprawdzianów': S.sessions.filter(x => x.mode !== 'train').length, 'treningów': S.sessions.filter(x => x.mode === 'train').length,
    },
    'przedmioty': SUBJECTS.filter(s => s.id !== 'math').map(s => { const all = s.dzialy.flatMap(skillsOf), m = mastery(s.id, all);
      return { przedmiot: s.name, 'średnia': m.pct == null ? 'jeszcze nie ćwiczony' : m.pct + '%', 'opanowane umiejętności': `${m.top}/${m.n}`,
        'działy': s.dzialy.filter(d => skillsOf(d).length).map(d => ({ 'dział': d.name, 'umiejętności': skillsOf(d).map(k => { const st = stat(s.id, k.id), a = acc(s.id, k.id); return { nazwa: k.name, wynik: pctS(a), stan: status(a)[1], 'prób': st.n, poziom: ['', 'podstawowy', 'rozszerzony', 'zaawansowany'][st.level] }; }) })) }; }),
    'matematyka': math,
    'sprawdziany powtórkowe': school,
    'historia (sprawdziany i treningi)': S.sessions.map(x => ({ data: dt(x.d), przedmiot: SUBJECTS.find(q => q.id === x.subj)?.name || x.subj, rodzaj: MODE_PL[x.mode] || x.mode, temat: x.label,
      punkty: `${spts(x.pts)}/${x.max}`, procent: x.pct + '%', ...(x.sec ? { czas: Math.max(1, Math.round(x.sec / 60)) + ' min' } : {}),
      ...(x.tasks?.length ? { zadania: x.tasks.map((t, i) => `${i + 1}. ${t.s}: ${spts(t.p)}/${t.m} ${t.p >= t.m ? '✓' : t.p > 0 ? '½' : '✗'}`) } : {}) })),
  };
}
setReporter(buildReport);

/* ---------- raport w arkuszu kalkulacyjnym (.xlsx) dla opiekuna / nauczyciela ---------- */
function buildXlsx(): Blob {
  const ls = (k: string) => { try { return kv.getItem(k); } catch { return null; } };
  const subjName = (id: string) => SUBJECTS.find(q => q.id === id)?.name || id;
  const dzName = (sid: string, did: string) => SUBJECTS.find(q => q.id === sid)?.dzialy.find(d => d.id === did)?.name || did;
  const day = (d: number) => new Date(d).toLocaleDateString('pl-PL'), hm = (d: number) => new Date(d).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
  const r1 = (x: number) => Math.round(x * 10) / 10;
  const mi = mathInfo(); let m: any = null; try { m = JSON.parse(ls('lid4-v1') || 'null'); } catch { /* */ }
  const days = S.days.slice().sort();
  const look = LOOKS.find(l => l.id === getLook());
  // 1. podsumowanie
  const sum: Cell[][] = [['Informacja', 'Wartość'], ['Uczeń', S.name], ['Stan na', dt(Date.now())], ['Dni nauki', days.length], ['Dni z rzędu', streakDays()], ['Pierwszy dzień nauki', days[0] || '—'], ['Ostatni dzień nauki', days[days.length - 1] || '—'],
    ['Sesje razem', S.sessions.length], ['Sprawdziany', S.sessions.filter(x => x.mode !== 'train').length], ['Treningi', S.sessions.filter(x => x.mode === 'train').length], ['', '']];
  for (const sj of SUBJECTS) {
    if (sj.id === 'math') { sum.push(['Matematyka – średnia skuteczność (%)', mi?.pct ?? '—'], ['Matematyka – rozwiązanych zadań', mi?.count ?? 0]); continue; }
    const mm = mastery(sj.id, sj.dzialy.flatMap(skillsOf)); sum.push([`${sj.name} – średnia (%)`, mm.pct ?? '—'], [`${sj.name} – opanowane umiejętności`, `${mm.top}/${mm.n}`]);
  }
  // 2. historia sesji
  const hist: Cell[][] = [['Data', 'Godzina', 'Przedmiot', 'Dział', 'Rodzaj', 'Temat', 'Punkty', 'Maks.', 'Wynik (%)', 'Czas (min)', 'Zadania dobrze', 'Zadania częściowo', 'Zadania źle']];
  for (const x of S.sessions) { const t = x.tasks || [];
    hist.push([day(x.d), hm(x.d), subjName(x.subj), dzName(x.subj, x.dzial), MODE_PL[x.mode] || x.mode, x.label, r1(x.pts), x.max, x.pct, x.sec ? Math.max(1, Math.round(x.sec / 60)) : null,
      t.length ? t.filter(q => q.p >= q.m).length : null, t.length ? t.filter(q => q.p > 0 && q.p < q.m).length : null, t.length ? t.filter(q => q.p <= 0).length : null]); }
  if (m) for (const x of (m.sessions || []).slice().reverse()) hist.push([day(x.d), hm(x.d), 'Matematyka', '', MODE_PL[x.mode] || x.mode, x.mode === 'test' ? 'Sprawdzian z matematyki' : 'Trening matematyki', r1(x.pts), x.max, x.pct, x.time ? Math.max(1, Math.round(x.time / 60000)) : null, null, null, null]);
  // 3. zadania w sesjach
  const tasks: Cell[][] = [['Data', 'Przedmiot', 'Temat sesji', 'Nr', 'Umiejętność', 'Punkty', 'Maks.', 'Ocena zadania']];
  for (const x of S.sessions) (x.tasks || []).forEach((t, i) => tasks.push([dt(x.d), subjName(x.subj), x.label, i + 1, t.s, r1(t.p), t.m, t.p >= t.m ? 'dobrze' : t.p > 0 ? 'częściowo' : 'źle']));
  // 4. umiejętności
  const skills: Cell[][] = [['Przedmiot', 'Dział', 'Umiejętność', 'Wynik (%)', 'Stan', 'Próby', 'Poziom']];
  for (const sj of SUBJECTS) if (sj.id !== 'math') for (const d of sj.dzialy) for (const k of skillsOf(d)) { const st = stat(sj.id, k.id), a = acc(sj.id, k.id);
    skills.push([sj.name, d.name, k.name, a == null ? null : Math.round(a * 100), status(a)[1], st.n, ['', 'podstawowy', 'rozszerzony', 'zaawansowany'][st.level]]); }
  if (m) for (const [id, t] of Object.entries<any>(m.topics || {})) if (t.recent?.length) skills.push(['Matematyka', '', id, Math.round(t.recent.reduce((a: number, b: number) => a + b, 0) / t.recent.length * 100), '', t.att ?? t.recent.length, '']);
  // 5. sprawdziany powtórkowe
  const school: Cell[][] = [['Przedmiot', 'Sprawdzian', 'Wariant', 'Najlepszy wynik (%)']];
  for (const sj of SUBJECTS) for (const d of sj.dzialy) for (const t of d.schoolTests || []) for (const k of VARIANTS) { const v = S.school[`${t.id}/${k}`]; if (v != null) school.push([sj.name, t.title, vName(t, k), v]); }
  // 6. ustawienia
  const set: Cell[][] = [['Ustawienie', 'Wartość'], ['Wygląd', look ? look.name : getLook()], ['Tryb', (MODES.find(x => x[0] === getMode()) || ['', ''])[1]], ['Plan lekcji', planEdited() && !isNewInstall() ? 'zmieniony w Ustawieniach' : 'domyślny'],
    ['Ostatnia kopia', lastBackup() ? dt(lastBackup()!) : '—'], ...EXTRAS.flatMap((d, i) => d.map(x => [`Karteczka – ${DAYS[i]}`, x.join(' ')] as Cell[])),
    ...notesInPlan().map(([d, l, t]) => [`Karteczka przy lekcji – ${DAYS[d]}, ${l[0]}. ${PSUBJ[l[1]].name}`, t] as Cell[])];
  const bytes = makeXlsx([
    { name: 'Podsumowanie', cols: [40, 24], rows: sum },
    { name: 'Historia', cols: [11, 8, 12, 28, 18, 34, 8, 7, 10, 10, 13, 15, 12], rows: hist },
    { name: 'Zadania', cols: [17, 12, 30, 5, 40, 8, 7, 13], rows: tasks },
    { name: 'Umiejętności', cols: [12, 32, 44, 10, 14, 8, 13], rows: skills },
    { name: 'Sprawdziany powtórkowe', cols: [12, 40, 12, 18], rows: school },
    { name: 'Ustawienia', cols: [26, 50], rows: set },
  ]);
  return new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

/* ---------- sprawdzian ze zdjęcia (AI) ---------- */
let pendingTestDeletion = '';
let PRINT: string | null = null;
type NativeTools = { nativePromise(plugin: string, method: string, options: { screen: string, subjects: Record<string, string[]>, theme: Record<string, string | boolean> }): Promise<void> };
/** kolory wybranego stylu dla natywnych ekranów (budzik, archiwum) */
function nativeTheme(): Record<string, string | boolean> {
  const id = getLook(), sc = scheme(), p = resolved(LOOKS.find(l => l.id === id) || LOOKS[0], sc), v = p.vars;
  return { look: id, dark: sc === 'dark', paper: v['--paper'], card: v['--card'], fg: v['--fg'], muted: v['--muted'], line: v['--line'],
    ink: p.hub[0], onInk: v['--on-ink'] || '#FFFFFF', alt: p.subj.english[0], bar: p.hub[2] || v['--bar'] || p.hub[0] };
}
function openNative(screen: string) {
  const plugin = (window as Window & {Capacitor?: NativeTools}).Capacitor;
  const ios = (plugin as unknown as { getPlatform?: () => string } | undefined)?.getPlatform?.() === 'ios';
  if (!plugin?.nativePromise || !ios) { alert('Ta funkcja jest na razie dostępna tylko w aplikacji KlasaUp 4 na iPhonie.'); return; }
  const subjects = Object.fromEntries(SUBJECTS.map(s => [s.name, s.dzialy.map(d => d.name)]));
  plugin.nativePromise('SchoolTools', 'open', {screen, subjects, theme: nativeTheme()}).catch(() => alert('Nie udało się otworzyć widoku.'));
}
function findTest(id: string) { for (const s of SUBJECTS) for (const d of s.dzialy) for (const t of d.schoolTests || []) if (t.id === id) return t; return null; }
let PRINTT: { t: SchoolTest; v: string; tasks: STask[] } | null = null;
let KEYV = false; /* tryb: podgląd odpowiedzi zamiast arkusza */
const KEY_VARS = ['orig', 'v1', 'v2', 'v3', 'v4', 'v5'];
function openKey(id: string, v: string) { const t = findTest(id); if (!t) return; KEYV = true; PRINTT = { t, v, tasks: printTasks(t, v) }; printBuild(); renderPrint(); }
function openPrint(id: string, v: string) {
  const t = findTest(id); if (!t) return; KEYV = false;
  PRINTT = { t, v, tasks: printTasks(t, v) }; /* zadania losowane raz na otwarcie wydruku */
  printBuild(); renderPrint();
}
/** klucz odpowiedzi drukuje się tylko na życzenie (osobna strona) – sam arkusz mieści się zwykle na 2 stronach */
let PRKEY = false;
const prBar = () => `<div class="pr-bar no-print"><button class="primary" data-act="print-go">🖨 Drukuj / zapisz PDF</button><button class="soft pr-k${PRKEY ? ' on' : ''}" data-act="print-key" aria-pressed="${PRKEY}">${PRKEY ? '🔑 Z kluczem odpowiedzi' : '🔑 Bez klucza odpowiedzi'}</button><button class="ghost" data-act="print-close">Zamknij</button></div>`;
let PRSHEET = '';
const keyBar = (t: SchoolTest, v: string) => `<div class="pr-bar no-print kv-bar"><div class="kv-vs" role="group" aria-label="Wersja sprawdzianu">${(t.vars || KEY_VARS).map(k => `<button class="soft${k === v ? ' on' : ''}" data-act="key" data-t="${t.id}" data-v="${k}" aria-pressed="${k === v}">${esc(k === 'orig' && !t.names?.orig ? 'Podstawowa' : vName(t, k))}</button>`).join('')}</div><div class="row"><button class="primary" data-act="print-go">🖨 Drukuj odpowiedzi</button><button class="ghost" data-act="print-close">Zamknij</button></div></div>`;
function printBuild() {
  if (!PRINTT) return;
  if (KEYV) { PRSHEET = keyHTML(PRINTT.t, PRINTT.v, PRINTT.tasks); PRINT = `${keyBar(PRINTT.t, PRINTT.v)}${PRSHEET}`; return; }
  PRSHEET = printHTML(PRINTT.t, PRINTT.v, PRKEY, '', PRINTT.tasks); PRINT = `${prBar()}${PRSHEET}`;
}
/** osobny dokument do druku na iPhonie (style aplikacji + sam arkusz) */
const printDoc = () => `<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${[...document.querySelectorAll('style')].map(x => x.textContent).join('\n')}</style></head><body class="printing"><div id="print-root">${PRSHEET}</div></body></html>`;
function renderPrint() {
  let el = document.getElementById('print-root');
  if (!el) { el = document.createElement('div'); el.id = 'print-root'; document.body.appendChild(el); }
  showReact(el, PRINT && PRINTT && KEYV ? <div className="kv-w" dangerouslySetInnerHTML={{ __html: PRINT }} /> : PRINT && PRINTT ? <><div className="pr-bar no-print"><button className="primary" data-act="print-go">🖨 Drukuj / zapisz PDF</button><button className={'soft pr-k' + (PRKEY ? ' on' : '')} data-act="print-key" aria-pressed={PRKEY}>{PRKEY ? '🔑 Z kluczem odpowiedzi' : '🔑 Bez klucza odpowiedzi'}</button><button className="ghost" data-act="print-close">Zamknij</button></div><PrintSheet t={PRINTT.t} variant={PRINTT.v} tasks={PRINTT.tasks} answers={PRKEY} name="" /></> : null);
  (window as any).__klasaupPrintParity = () => PRINT; document.body.classList.toggle('printing', !!PRINT);
  if (PRINT) el.scrollTop = 0;
}

/** karta sprawdzianu powtórkowego w dziale: 3 główne wersje + „Więcej wariantów” zwinięte */
function sqCardHtml(t: SchoolTest & { result?: { notes?: string } }): string {
  const sub: Record<string, string> = { orig: 'te same pytania', rand: 'nowy za każdym razem' };
  const tile = (k: string, sm = false) => { const b = S.school[`${t.id}/${k}`]; if (sm) return `<button class="mode sq-v sm" data-act="school" data-t="${t.id}" data-v="${k}" aria-label="${esc(vName(t, k))}${b != null ? `, najlepiej ${b}%` : ''}"><span class="eyebrow">Wariant</span><b class="sq-num">${k.slice(1)}</b><small class="sq-best${b != null ? ' on' : ''}">${b != null ? `${b}%` : '–'}</small></button>`; return `<button class="mode sq-v" data-act="school" data-t="${t.id}" data-v="${k}"><span class="eyebrow">${esc(k === 'orig' && !t.names?.orig ? 'Podstawowa' : vName(t, k))}${k === 'rand' ? ' 🎲' : ''}</span>${sm ? '' : `<small class="sq-sub">${t.vars ? 'jak na sprawdzianie' : sub[k] || (t.names?.[k] ? 'druga grupa, jak w szkole' : 'inne liczby')}</small>`}<small class="sq-best${b != null ? ' on' : ''}">${b != null ? `najlepiej: ${b}%` : 'jeszcze nie'}</small></button>`; };
  const main = t.vars || ['orig', 'v1', 'rand'], more = t.vars ? [] : ['v2', 'v3', 'v4', 'v5'];
  return `<section class="card stack sq-card"><div class="sq-head"><span class="sym">📝</span><div><span class="eyebrow">Sprawdzian powtórkowy</span><b>${esc(t.title)}</b><small>${esc(t.info)} · ${new Date(t.date).toLocaleDateString('pl-PL')}</small></div></div>
    ${t.result?.notes ? `<p class="sq-was">${t.result.notes}</p>` : ''}
    <div class="sq-vers${main.length === 2 ? ' two' : ''}">${main.map(k => tile(k)).join('')}</div>
    ${more.length ? `<details class="sq-more"><summary>Więcej wariantów (${more.length})</summary><div class="sq-vers sm">${more.map(k => tile(k, true)).join('')}</div></details>` : ''}</section>`;
}
/* ---------- nowy sprawdzian ze zdjęć: zdjęcia → AI (ręcznie, przez Udostępnij) → wklejona odpowiedź → czysty arkusz + Grupa B ---------- */
const MYF0 = () => ({ open: false, s: '', d: '', note: '', paste: '', files: [] as File[], msg: '', err: '', ok: '', dup: '' });
let MYF = MYF0();
const mySubj = () => SUBJECTS.find(s => s.id === MYF.s) || SUBJECTS[0];
const myDz = () => { const s = mySubj(); return s.dzialy.find(d => d.id === MYF.d) || s.dzialy[0]; };
/** odczyt pól formularza przed ponownym rysowaniem */
function myRead() { const v = (id: string) => (document.getElementById(id) as HTMLInputElement | null)?.value; const n = v('my-note'), p = v('my-paste'); if (n != null) MYF.note = n; if (p != null) MYF.paste = p; }
function myFormHtml(): string {
  if (!MYF.open) return `<button class="primary my-open" data-act="my-open">📸 Nowy sprawdzian ze zdjęć</button>${MYF.ok ? `<p class="okmsg" role="status">${esc(MYF.ok)}</p>` : ''}`;
  const sj = mySubj(), dz = myDz(), n = MYF.files.length;
  return `<div class="my-form" role="group" aria-label="Nowy sprawdzian ze zdjęć"><div class="my-h"><b>📸 Nowy sprawdzian ze zdjęć</b><button class="soft my-x" data-act="my-close" aria-label="Zamknij">✕</button></div>
    <p class="note-s">AI odczyta tylko tekst drukowany – pismo odręczne (odpowiedzi, poprawki, oceny) pominie. Powstanie czysty arkusz, <b>Grupa B</b> i 4 warianty do ćwiczeń, każdy z kluczem odpowiedzi.</p>
    <ol class="my-steps">
      <li><b>Przedmiot i dział</b><div class="my-sel"><select id="my-s" aria-label="Przedmiot">${SUBJECTS.map(x => `<option value="${x.id}"${x.id === sj.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select><select id="my-d" aria-label="Dział">${sj.dzialy.map(x => `<option value="${x.id}"${x.id === dz.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div></li>
      <li><b>Zdjęcia sprawdzianu</b><div class="row my-pick-r"><label class="soft my-pick" for="my-files">📷 ${n ? 'Zmień zdjęcia' : 'Zrób lub wybierz zdjęcia'}</label>${n ? `<span class="my-n">✓ ${n} ${plural(n, 'zdjęcie', 'zdjęcia', 'zdjęć')}</span>` : ''}</div><input type="file" id="my-files" accept="image/*" multiple hidden>
        <input id="my-note" class="my-note" type="text" maxlength="200" placeholder="Uwagi dla AI (opcjonalnie), np. to grupa A" value="${esc(MYF.note)}" aria-label="Uwagi dla AI"></li>
      <li><b>Wyślij do AI</b><p class="note-s">Otworzy się „Udostępnij” – wybierz ChatGPT albo Claude. Polecenie jest też w schowku: jeśli się nie wkleiło, wklej je w czacie.</p><div class="row"><button class="primary" data-act="my-share"${n ? '' : ' disabled'}>🤖 Wyślij do AI</button><button class="soft" data-act="my-copy">📋 Kopiuj polecenie</button></div></li>
      <li><b>Wklej odpowiedź AI</b><textarea id="my-paste" class="my-paste" rows="4" placeholder="Skopiuj całą odpowiedź AI (blok z kodem) i wklej tutaj" aria-label="Odpowiedź AI">${esc(MYF.paste)}</textarea><div class="row"><button class="primary" data-act="my-save">✓ Zapisz sprawdzian</button></div></li>
    </ol>${MYF.dup ? `<div class="my-dup" role="alert"><b>W dziale „${esc(myDz().name)}” jest już sprawdzian „${esc(MYF.dup)}”.</b><p class="note-s">Jeśli to ten sam sprawdzian, nie zapisuj – będzie podwójnie. Zapisz tylko, gdy to inny sprawdzian (np. druga grupa).</p><div class="row"><button class="soft" data-act="my-save-force">Zapisz mimo to</button><button class="primary" data-act="my-close">Nie zapisuj</button></div></div>` : ''}${MYF.msg ? `<p class="okmsg" role="status">${esc(MYF.msg)}</p>` : ''}${MYF.err ? `<p class="sy-err" role="alert">${esc(MYF.err)}</p>` : ''}</div>`;
}
async function myCopy(text: string): Promise<boolean> { try { await navigator.clipboard.writeText(text); return true; } catch { return false; } }
async function myShare() {
  myRead(); const text = aiPrompt(mySubj(), myDz(), MYF.note.trim()), copied = await myCopy(text); MYF.err = '';
  try {
    if (MYF.files.length && typeof navigator.canShare === 'function' && navigator.canShare({ files: MYF.files })) {
      await navigator.share({ files: MYF.files, text, title: 'Sprawdzian – czysty arkusz i Grupa B' });
      MYF.msg = 'Wysłane. Gdy AI odpowie, skopiuj cały blok z kodem i wklej go w kroku 4.';
    } else MYF.msg = `${copied ? 'Polecenie jest w schowku. ' : ''}Ten telefon nie udostępni tu zdjęć – otwórz ChatGPT albo Claude, dodaj zdjęcia sprawdzianu i wklej polecenie${copied ? '' : ' (przycisk „Kopiuj polecenie”)'}.`;
  } catch (e: any) { if (e?.name !== 'AbortError') MYF.msg = copied ? 'Nie udało się udostępnić – polecenie jest w schowku: dodaj zdjęcia w ChatGPT albo Claude i wklej je.' : 'Nie udało się udostępnić.'; }
  renderSettings();
}
const normT = (x: string) => x.toLowerCase().replace(/^📸\s*/, '').replace(/[^0-9a-ząćęłńóśźż]+/g, ' ').trim();
function mySave(force = false) {
  myRead(); MYF.msg = ''; MYF.err = ''; MYF.dup = '';
  if (!MYF.paste.trim()) { MYF.err = 'Najpierw wklej odpowiedź AI.'; renderSettings(); return; }
  try {
    const t = importAI(MYF.paste, mySubj(), myDz(), false);
    const dup = (myDz().schoolTests || []).find(x => normT(x.title) === normT(t.title));
    if (dup && !force) { MYF.dup = dup.title; renderSettings(); return; }
    saveNew(t); attachMy(SUBJECTS);
    const vs = Object.keys(t.variants).filter(k => k !== 'orig').length;
    MYF = { ...MYF0(), ok: `Dodano „${t.title}”: czysty arkusz${t.variants.v1 ? ', druga grupa' : ''}${vs > 1 ? ` i ${vs - 1} ${plural(vs - 1, 'wariant', 'warianty', 'wariantów')} do ćwiczeń` : ''}. Jest na liście niżej i w dziale „${myDz().name}”.` };
  } catch (e: any) { MYF.err = e?.message || 'Nie udało się odczytać odpowiedzi AI.'; }
  renderSettings(); render();
}
/** przyciski druku sprawdzianu powtórkowego (Grupa B, gdy sprawdzian ze zdjęć ją ma) */
const printBtns = (t: SchoolTest): [string, string][] => t.vars ? t.vars.map(k => [k, `🖨 ${vName(t, k)}`] as [string, string]) : [['orig', '🖨 Czysty arkusz'], ['v1', `🖨 ${vName(t, 'v1')}`], ['v2', '🖨 Wariant 2'], ['rand', '🖨 Losowy']];

/* ---------- ustawienia (panel z prawej) ---------- */

function vSettings(): string {
  const cur = getLook();
  const tests = SUBJECTS.flatMap(s => s.dzialy.flatMap(d => (d.schoolTests || []).map(t => ({ s, d, t }))));
  return `<div class="scrim" data-act="settings-close"></div>
  <aside class="drawer" role="dialog" aria-label="Ustawienia">
    <div class="drawer-h"><b>Ustawienia</b><button class="soft" data-act="settings-close" aria-label="Zamknij">✕</button></div>
    ${vStudent()}
    <details data-fold="cards" class="stack set-sec" style="--sc:var(--c-przyroda);--scs:var(--cs-przyroda)"><summary class="set-h"><span class="set-ic" aria-hidden="true">🗂️</span>Fiszki: import i eksport</summary>${memSettings()}</details>
    <details data-fold="look" class="stack set-sec" style="--sc:var(--c-hist);--scs:var(--cs-hist)"><summary class="set-h"><span class="set-ic" aria-hidden="true">🎨</span>Wygląd</summary><p class="note">Wybierz tryb i wariant kolorystyczny – zmiana działa od razu i zostaje zapamiętana.</p>
      <div class="seg" role="group" aria-label="Tryb">${MODES.map(([m, n]) => `<button class="${getMode() === m ? 'on' : ''}" data-act="mode" data-v="${m}" aria-pressed="${getMode() === m}">${n}</button>`).join('')}</div>
      <div class="lp-grid">${LOOKS.map(l => `<button class="lp${cur === l.id ? ' on' : ''}" data-look="${l.id}" data-act="look" data-v="${l.id}" aria-pressed="${cur === l.id}">
        <span class="lp-prev"><span class="lp-bar"></span><span class="lp-card"><i></i><i></i><em></em></span></span>
        <b>${l.name}${cur === l.id ? ' ✓' : ''}</b><small>${l.desc}</small></button>`).join('')}</div></details>
    <details data-fold="materials" class="stack set-sec" style="--sc:var(--c-english);--scs:var(--cs-english)"><summary class="set-h"><span class="set-ic" aria-hidden="true">📚</span>Materiały w aplikacji</summary><p class="note">Zakres materiałów i działów, które już są – zanim dodasz nowe zdjęcia, sprawdź tu, żeby się nie dublowały.</p>
      ${SUBJECTS.map(s => `<div class="mat"><b>${s.icon} ${s.name}</b>${s.book ? `<p class="note">${s.book}</p>` : ''}<ul>${s.dzialy.map(d => `<li><span>${d.name}${d.pages ? ` <small>(${d.pages})</small>` : ''}</span><small>${d.lessons.length > 1 ? d.lessons.length + ' lekcji · ' : ''}${skillsOf(d).length} umiej.${d.tentative ? ' · ⚠ wstępne' : ''}</small></li>`).join('')}</ul></div>`).join('')}${vCustomMaterials()}</details>
    <details data-fold="archive" class="stack set-sec"><summary class="set-h"><span class="set-ic" aria-hidden="true">🗂</span>Prywatne archiwum zdjęć</summary><button class="primary" data-act="archive">Otwórz archiwum</button></details>
    <details data-fold="tests" class="stack set-sec" style="--sc:var(--c-hist);--scs:var(--cs-hist)"><summary class="set-h"><span class="set-ic" aria-hidden="true">📝</span>Sprawdziany powtórkowe</summary>
      <p class="note">Stuknij sprawdzian, żeby go poćwiczyć. 🖨 drukuje czysty arkusz do poprawy (bez odpowiedzi ucznia) albo wariant z innymi pytaniami – z kluczem odpowiedzi na końcu.</p>
      <div class="my-w">${myFormHtml()}</div>
      ${tests.length ? tests.map(({ s, d, t }) => `<div class="mat-tw"><button class="mat-t" data-act="settings-test" data-s="${s.id}" data-d="${d.id}"><span>${s.icon} <b>${t.title}</b><small>${new Date(t.date).toLocaleDateString('pl-PL')} · ${t.info}</small></span></button>
        <div class="row mat-pr">${printBtns(t).map(([v, n]) => `<button class="soft" data-act="print" data-t="${t.id}" data-v="${v}">${n}</button>`).join('')}<button class="soft" data-act="key" data-t="${t.id}" data-v="orig">🔑 Odpowiedzi</button>${t.id.startsWith('my-') ? `<button class="soft" data-act="my-del" data-t="${t.id}">🗑</button>` : ''}</div></div>`).join('') : '<p class="note">Jeszcze żadnego.</p>'}</details>
    <details data-fold="syncbk" class="stack set-sec" style="--sc:var(--c-math);--scs:var(--cs-math)"><summary class="set-h"><span class="set-ic" aria-hidden="true">🔄</span>Synchronizacja i kopia zapasowa</summary>
      <details data-fold="send" class="stack set-sub"><summary class="set-sub-h"><span aria-hidden="true">✉️</span>Wyślij wyniki rodzicowi</summary>${vSendBody()}</details>
      <details data-fold="backup" class="stack set-sub"><summary class="set-sub-h"><span aria-hidden="true">💾</span>Kopia zapasowa postępów</summary>
      <p class="note">Wszystko zapisuje się samo na tym urządzeniu. Pełna kopia to jeden plik z całym profilem${lastBackup() ? ` · ostatnia: ${new Date(lastBackup()!).toLocaleDateString('pl-PL')}` : ''}.</p>
      <p class="bk-has"><b>Zawiera:</b> ${['postępy i historię', 'ustawienia i wygląd', 'plan i karteczki', 'sprawdziany i prace domowe', 'fiszki', 'raport dla rodzica', ...(hasNativeArchive() ? ['zdjęcia sprawdzianów'] : [])].join(' · ')}.</p>
      <div class="bk-list">
        <button class="bk-act main" data-act="bk-share"><span class="bk-ic" aria-hidden="true">📤</span><span class="bk-t"><b>Wyślij pełną kopię</b><small>E-mail lub komunikator – plik jako załącznik</small></span></button>
        <button class="bk-act" data-act="bk-file"><span class="bk-ic" aria-hidden="true">💾</span><span class="bk-t"><b>Zapisz kopię do pliku</b><small>Na tym urządzeniu (Pliki / Pobrane)</small></span></button>
        <button class="bk-act" data-act="bk-pick"><span class="bk-ic" aria-hidden="true">📂</span><span class="bk-t"><b>Wczytaj kopię z pliku</b><small>Zastępuje obecne dane – można cofnąć</small></span></button>
        ${hasPrev() ? '<button class="bk-act" data-act="bk-undo"><span class="bk-ic" aria-hidden="true">↶</span><span class="bk-t"><b>Cofnij wczytanie</b><small>Przywraca stan sprzed ostatniego wczytania</small></span></button>' : ''}
        <button class="bk-act" data-act="bk-xlsx"><span class="bk-ic" aria-hidden="true">📊</span><span class="bk-t"><b>Postępy w tabelach</b><small>Arkusz .xlsx dla opiekuna – tylko do odczytu</small></span></button>
      </div>
      <input type="file" id="bk-file" accept=".json,application/json,text/plain" hidden>
      <p class="bk-warn">${hasNativeArchive() ? 'Archiwum zdjęć zablokowane Face ID – telefon poprosi o potwierdzenie. ' : 'Zdjęcia sprawdzianów są tylko w aplikacji na iPhonie – kopia z przeglądarki ich nie zawiera. '}Plik zawiera dane dziecka – wysyłaj go tylko sobie lub zaufanej osobie.</p>
      ${BK ? `<p class="okmsg">${esc(BK)}</p>` : ''}
      <div class="reset-box bk-reset">${RCONF ? `<div class="confirm"><p>Wyczyścić wszystkie wyniki (bez matematyki)? Najpierw warto pobrać kopię.</p><button class="primary danger" data-act="resetok">Tak, wyczyść</button><button class="ghost" data-act="rconf-no">Anuluj</button></div>` : '<button class="soft" data-act="rconf">🗑 Wyczyść wyniki…</button>'}</div></details>
      ${vSync()}
    </details>
    <p class="drawer-build">${esc(document.getElementById('build')?.textContent || '')}</p>
  </aside>`;
}
function renderSettings() {
  let el = document.getElementById('settings-root');
  if (!el) { el = document.createElement('div'); el.id = 'settings-root'; document.body.appendChild(el); }
  const old = el.querySelector('.drawer') as HTMLElement | null, top = old ? old.scrollTop : 0;
  const folds = Array.from(el.querySelectorAll<HTMLDetailsElement>('details[data-fold][open]'), node => node.dataset.fold);
  RSEQ++;
  showReact(el, SETTINGS ? <Settings /> : null);
  (window as any).__klasaupSetParity = () => vSettings();
  el.querySelectorAll<HTMLDetailsElement>('details[data-fold]').forEach(node => node.open = folds.includes(node.dataset.fold));
  const nw = el.querySelector('.drawer') as HTMLElement | null; if (nw && old) { nw.classList.add('still'); nw.scrollTop = top; }
  document.body.classList.toggle('drawer-open', SETTINGS);
}

/* ---------- render i nawigacja ---------- */
const PARENT: Record<View, View> = { home: 'home', custom: 'memory', psubj: 'memory', plan: 'hub', hub: 'hub', subject: 'memory', dzial: 'subject', run: 'dzial', result: 'dzial', school: 'dzial', progress: 'hub', math: 'dzial', game: 'subject', memory: 'hub', games: 'memory', adv: 'games', advp: 'adv', obw: 'memory', konst: 'games', gramma: 'games', flagami: 'games' };
/* ---------- fragmenty w React (dawne funkcje zwracające HTML zostają jako wzorzec testu zgodności) ---------- */
const Mini = ({ p }: { p: number | null }) => <div className="mini"><i className={`c-${status(p == null ? null : p / 100)[0]}`} style={{ width: `${p ?? 0}%` }} /></div>;
function QBody({ q, ns, v, locked, show }: { q: Question; ns: number; v: any[]; locked: boolean; show: boolean }) {
  const H = (h: string) => raw(h);
  let body: any;
  if (q.type === 'one') { const a = q.fields[0].ans;
    body = <div className="opts">{q.opts!.map((o, i) => { let c = 'opt'; if (v[0] === i) c += ' sel'; if (show && i === a) c += ' right'; if (show && v[0] === i && i !== a) c += ' wrong';
      return <button key={i} className={c} data-act="pick" data-ns={ns} data-v={i} disabled={locked}><span className="lt">{'ABCDE'[i]}</span><span {...H(o)} /></button>; })}</div>;
  } else if (q.type === 'sort') {
    body = <div className="sorts">{q.fields.map((fd, k) => { const x = v[k]; let rc = 'srow'; if (show) rc += x === fd.ans ? ' ok' : ' bad';
      return <div key={k} className={rc}><span className="si" {...H(fd.item || "")} /><span className="cats">{q.cats!.map((c, ci) => { let cc = 'chip'; if (x === ci) cc += ' on'; if (show && ci === fd.ans) cc += ' right'; if (show && x === ci && ci !== fd.ans) cc += ' wrong';
        return <button key={ci} className={cc} data-act="sort" data-ns={ns} data-k={k} data-v={ci} disabled={locked} {...H(c)} />; })}</span></div>; })}</div>;
  } else if (q.type === 'num') {
    body = <div className="sorts">{q.fields.map((fd, k) => { const x = v[k] == null ? '' : v[k]; const good = show && chk(fd, x); let rc = 'srow nrow'; if (show) rc += good ? ' ok' : ' bad';
      return <label key={k} className={rc}><span className="si" {...H(fd.label || '')} /><input key={`${ns}-${k}-${RSEQ}`} className="num-in" type="text" inputMode={fd.kind === 'n' ? 'numeric' : 'text'} autoComplete="off" autoCapitalize="off" spellCheck="false" data-nk={k} data-ns={ns} defaultValue={String(x)} disabled={locked} placeholder={fd.ph || '…'} />{fd.unit ? <span className="unit" {...H(fd.unit)} /> : null}{show && !good ? <span className="fix">{`Poprawnie: ${fd.ans}`}</span> : null}</label>; })}</div>;
  } else {
    const rest = locked ? [] : q.shuf!.filter(i => !v.includes(i));
    body = <><ol className="seq">{q.fields.map((_, k) => { const it = v[k]; let c = 'slot'; if (it != null) c += ' full'; if (show) c += it === k ? ' ok' : ' bad';
      return <li key={k} className={c}><span className="num">{k + 1}</span>{it != null ? <button className="step" data-act="unord" data-ns={ns} data-k={k} disabled={locked} {...H(q.steps![it])} /> : <span className="ph">dotknij elementu poniżej</span>}{show && it !== k ? <span className="fix" {...H(`Powinno być: ${q.steps![k]}`)} /> : null}</li>; })}</ol>
      {rest.length ? <div className="pool">{rest.map(i => <button key={i} className="step" data-act="ord" data-ns={ns} data-v={i} {...H(q.steps![i])} />)}</div> : null}</>;
  }
  return <><div className="q-text" {...H(q.html)} />{body}</>;
}
function SkillChip({ sk, act }: { sk: Skill; act: boolean }) {
  const a = acc(SUBJ.id, sk.id), [c, l] = status(a);
  return act ? <button className="tchip" data-act="skill" data-v={sk.id}><span className="nm" {...raw(sk.name)} /><span className={`st ${c}`}>{l}</span><Mini p={a == null ? null : Math.round(a * 100)} /></button>
    : <div className="tchip"><span className="nm" {...raw(sk.name)} /></div>;
}
function ExamBadge({ subj }: { subj: string }) {
  const e = upcoming(subj)[0], h = hwPending(subj)[0];
  return e || h ? <span className="ex-badges">{e ? <span className="ex-badge" aria-label={`Sprawdzian ${shortDate(e.date)}`}><b>!</b>{shortDate(e.date)}</span> : null}{h ? <span className="ex-badge hw" aria-label={`Praca domowa na ${shortDate(h.date)}`}><b {...raw(HW_IC)} />{shortDate(h.date)}</span> : null}</span> : null;
}
function DzExam({ dz, long = false }: { dz: string; long?: boolean }) {
  const e = upcoming().find(x => x.dz === dz); if (!e) return null;
  return long ? <p className="ex-line"><b className="ex-i">!</b>{' Sprawdzian z tego działu: '}<b>{shortDate(e.date)}</b>{` (${whenTxt(e.date)})${e.note ? ' · ' + e.note : ''}`}</p> : <span className="ex-tag"><b>!</b>{` ${shortDate(e.date)}`}</span>;
}
function GameButtons() {
  return <>{gameEntries.map(e => <button key={e.act} className={e.cls} data-act={e.act} aria-label={e.label} {...raw(e.html)} />)}</>;
}
function MatForm({ sid }: { sid: string }) {
  return <div className="cm-form"><input key={'t' + RSEQ} id={`cm-title-${sid}`} maxLength={80} placeholder="Tytuł, np. Rozdział 1 – liczebniki" aria-label="Tytuł materiału" /><textarea key={'x' + RSEQ} id={`cm-text-${sid}`} rows={3} maxLength={5000} placeholder="Notatka: najważniejsze wiadomości, słówka, daty…" aria-label="Treść materiału" /><button className="primary" data-act="cm-add" data-s={sid}>＋ Dodaj materiał</button></div>;
}
function CustomMaterials() {
  if (!CUSTOM.length) return <div className="mat"><b>Własne przedmioty</b><p className="note">Najpierw dodaj przedmiot w sekcji „Plan lekcji (kalendarz)” → Własne przedmioty.</p></div>;
  return <>{CUSTOM.map(c => <div className="mat cm" key={c.id}><b><Legacy html={ico(CUSTOM_ICON, 18)} />{` ${c.name}`}</b>
    {c.materials.length ? <ul>{c.materials.map(m => <li key={m.id}><span>{m.title}{m.text ? <>{' '}<small>{`(${m.text.length} znaków)`}</small></> : null}</span><button className="soft" data-act="cm-del" data-s={c.id} data-v={m.id} aria-label={`Usuń materiał ${m.title}`}>✕</button></li>)}</ul> : <p className="note">Brak materiałów.</p>}
    <MatForm sid={c.id} /><p className="note">Każdy materiał to też dział fiszek – fiszki dodasz w Nauka → Fiszki.</p></div>)}{CMSG ? <p className="okmsg">{CMSG}</p> : null}</>;
}
function CustomSubjects() {
  return <div className="cs-box"><h3>Własne przedmioty</h3><p className="note">Dodaj przedmiot, którego nie ma na liście (np. Hiszpański, Szachy). Pojawi się w planie lekcji, kalendarzu, na stronie Dzisiaj i w fiszkach.</p>
    {CUSTOM.length ? <ul className="cs-list">{CUSTOM.map(c => <li key={c.id}><span><Legacy html={ico(CUSTOM_ICON, 18)} />{' '}<b>{c.name}</b>{' '}<small>{`${c.materials.length} ${plural(c.materials.length, 'materiał', 'materiały', 'materiałów')}`}</small></span>
      <button className="soft" data-act="cs-del" data-v={c.id} aria-label={`Usuń przedmiot ${c.name}`}>{CDEL === c.id ? 'Usunąć? (też fiszki)' : '✕'}</button></li>)}</ul> : null}
    <div className="cs-add"><input key={'n' + RSEQ} id="cs-name" maxLength={40} placeholder="Nazwa przedmiotu" aria-label="Nazwa nowego przedmiotu" /><button className="primary" data-act="cs-add">＋ Dodaj</button></div>
    {CMSG ? <p className="okmsg">{CMSG}</p> : null}</div>;
}
/* ---------- plan lekcji ze zrzutów ekranu (src/core/planOcr.ts, src/planShots.ts) ---------- */
interface ImpRow { start: string; end: string; num: number; subj: string; raw: string; sure: boolean }
interface Imp { days: (ImpRow[] | null)[]; hours: string[]; ends: string[]; changed: boolean; unassigned: number }
let IMP: Imp | null = null, SHOT_BUSY = false, SHOT_MSG = '';
const NEW_SUBJ = 'new:';
async function readPlanShots() {
  if (SHOT_BUSY || !SHOTS.length) return;
  SHOT_BUSY = true; SHOT_MSG = ''; IMP = null; renderSettings();
  try {
    const pages = await readShots();
    const parsed = pages.map((lines, i) => ({ shot: parseShot(lines, PSUBJ), pick: SHOTS[i]?.pick ?? null }));
    const m = mergeShots(parsed);
    const found = m.days.filter(Boolean).length;
    if (!found) { SHOT_MSG = m.unassigned ? 'Nie rozpoznano dnia tygodnia na zrzutach – wybierz dzień przy każdym zrzucie i odczytaj jeszcze raz.' : 'Na zrzutach nie znaleziono lekcji. Użyj widoku „Dzień” w dzienniku, tak żeby było widać nazwy i godziny lekcji.'; return; }
    const b = buildBells(m.days.map(d => d || []), HOURS, ENDS);
    IMP = { hours: b.hours, ends: b.ends, changed: b.changed, unassigned: m.unassigned,
      days: m.days.map(d => d && d.map(r => { const num = b.num(r.start);
        return { start: num >= 0 ? b.hours[num] : r.start, end: num >= 0 ? b.ends[num] || hmm(tMin(b.hours[num]) + 45) : r.end, num, raw: r.raw,
          subj: r.subj || (r.fromRange && /\p{L}{3}/u.test(r.raw) ? NEW_SUBJ + r.raw.slice(0, 40) : ''), sure: !!r.subj && r.score >= 0.85 && num >= 0 }; })) };
  } catch (e) {
    SHOT_MSG = /not implemented|unimplemented|readText/i.test(String((e as Error)?.message || e)) ? 'Zaktualizuj aplikację KlasaUp 4 (App Store / TestFlight), żeby odczytywać zrzuty.' : 'Nie udało się odczytać zrzutów. Spróbuj jeszcze raz.';
  } finally { SHOT_BUSY = false; renderSettings(); }
}
function applyImport() {
  const I = IMP; if (!I) return;
  if(isViewer())return;
  try{backupSchedule();}catch{SHOT_MSG='Brak miejsca na kopię.';renderSettings();return;}
  setBells(I.hours, I.ends);
  let n = 0;
  I.days.forEach((rows, d) => {
    if (!rows) return;
    const out: Lesson[] = [];
    for (const r of rows) {
      if (!r.subj || r.num < 0 || out.some(l => l[0] === r.num)) continue;
      let id = r.subj;
      if (id.startsWith(NEW_SUBJ)) {
        const name = id.slice(NEW_SUBJ.length).trim(), have = Object.entries(PSUBJ).find(([, p]) => p.name.toLowerCase() === name.toLowerCase());
        if (have) id = have[0]; else { const a = addSubject(name); if (!a.ok) continue; id = a.id; }
      }
      if (!PSUBJ[id]) continue;
      const old = PLAN[d].find(l => l[0] === r.num && l[1] === id) || PLAN[d].find(l => l[1] === id);
      out.push([r.num, id, old?.[2] || '', old?.[3] || '']); n++;
    }
    PLAN[d].splice(0, PLAN[d].length, ...out);
  });
  savePlan(); memRefreshSubjects?.();
  markImported();recordImport();
  IMP = null; SHOT_MSG = `Zapisano plan: ${n} ${plural(n, 'lekcja', 'lekcje', 'lekcji')}. Sprawdź go w zakładce Plan.`;
  render();
}
function ImportReview() {
  const I = IMP!, q = RSEQ;
  const opts = (r: ImpRow) => <>{r.subj.startsWith(NEW_SUBJ) ? <option value={r.subj}>{`＋ nowy przedmiot: ${r.subj.slice(NEW_SUBJ.length)}`}</option> : null}
    <option value="">— pomiń —</option>{Object.entries(PSUBJ).map(([k, p]) => <option key={k} value={k}>{p.name}</option>)}</>;
  return <div className="imp">
    <span className="lbl">Odczytany plan – sprawdź i popraw</span>
    <p className="note">Zaznaczone na żółto warto sprawdzić. Dni bez zrzutu zostają bez zmian. Sale i nauczyciele z obecnego planu zostają przy tych samych przedmiotach.</p>
    {I.unassigned ? <p className="note imp-warn">{`${I.unassigned} ${plural(I.unassigned, 'zrzut', 'zrzuty', 'zrzutów')} bez rozpoznanego dnia – wybierz dzień przy zrzucie i odczytaj jeszcze raz.`}</p> : null}
    {DAYS.map((dn, d) => { const rows = I.days[d]; return <div className="imp-day" key={`${q}-${d}`}><b>{dn}</b>
      {!rows ? <p className="note">Brak zrzutu – bez zmian.</p> : !rows.length ? <p className="note">Brak lekcji na zrzucie.</p> : rows.map((r, i) =>
        <div className={'imp-row' + (r.sure ? '' : ' unsure')} key={`${q}-${d}-${i}`}>
          <span className="imp-t"><b>{r.num >= 0 ? `${r.num}.` : '?'}</b>{` ${r.start}${r.end ? '–' + r.end : ''}`}</span>
          <select data-imp={`${d}:${i}`} defaultValue={r.subj} aria-label={`${dn}, ${r.start} – przedmiot`}>{opts(r)}</select>
          {r.raw && !r.sure ? <small className="imp-raw">{`na zrzucie: „${r.raw}”`}</small> : null}
        </div>)}</div>; })}
    <details className="pe-hours" open={I.changed}><summary className="lbl">{I.changed ? 'Dzwonki ze zrzutów (nowe godziny lekcji)' : 'Dzwonki ze zrzutów'}</summary>
      <div className="imp-bells">{I.hours.map((h, i) => h ? <span key={i}><b>{`${i}.`}</b>{` ${h}–${I.ends[i] || hmm(tMin(h) + 45)}`}</span> : null)}</div></details>
    <div className="row"><button className="primary" data-act="imp-apply">✓ Zapisz ten plan</button><button className="ghost" data-act="imp-cancel">Anuluj</button></div>
  </div>;
}
function PlanShots() {
  const ocr = ocrAvailable(), q = RSEQ, empty = !PLAN.some(d => d.length);
  return <details className="pe-shots" open={empty || SHOTS.length > 0 || !!IMP || SHOT_BUSY || !!SHOT_MSG}><summary className="lbl">📷 Plan ze zrzutów ekranu (np. z Librusa)</summary>
    <p className="note">Zrób zrzut ekranu planu w dzienniku w widoku „Dzień” – po jednym na każdy dzień od poniedziałku do piątku. Dzień rozpoznamy z nagłówka zrzutu („auto”) – możesz go też wybrać pod zrzutem. Zrzuty zostają tylko na tym urządzeniu.</p>
    {SHOTS.length ? <div className="shots">{SHOTS.map(s => <div className="shot" key={`${q}-${s.id}`}>
      <img src={s.img} alt="Zrzut planu" loading="lazy" />
      <select data-shot={s.id} defaultValue={s.pick == null ? 'a' : String(s.pick)} aria-label="Dzień na zrzucie"><option value="a">auto</option>{DAYS_SHORT.map((x, i) => <option key={i} value={i}>{x}</option>)}<option value="5">tydzień</option></select>
      <button className="soft pe-del" data-act="shot-del" data-v={s.id} aria-label="Usuń zrzut">✕</button></div>)}</div> : null}
    <div className="row"><label className={(SHOTS.length ? 'soft' : 'primary') + ' mm-file'}>{SHOTS.length ? '＋ Dodaj zrzuty' : '📷 Wybierz zrzuty'}<input key={'sf' + q} type="file" id="shot-file" accept="image/*" multiple hidden={true} /></label>
      {SHOTS.length ? <button className="primary" data-act="shot-read" disabled={!ocr || SHOT_BUSY}>{SHOT_BUSY ? 'Czytam zrzuty…' : 'Odczytaj plan'}</button> : null}</div>
    {SHOTS.length && !ocr ? <p className="note">Odczytywanie zrzutów działa w aplikacji KlasaUp 4 na iPhonie.</p> : null}
    {SHOT_MSG ? <p className="okmsg" role="status">{SHOT_MSG}</p> : null}
    {IMP ? <ImportReview /> : null}
  </details>;
}
function PlanEdit() {
  if (PED < 0) PED = PDAY;
  const d = PED, q = RSEQ, dl = DAYS[d].toLowerCase();
  const lunchOpts = (PLAN[d].length ? PLAN[d].map(l => l[0]) : HOURS.map((_, i) => i)).filter((n, i, a) => a.indexOf(n) === i);
  return <details data-fold="plan" className="stack pe set-sec" style={{ '--sc': 'var(--c-hist)', '--scs': 'var(--cs-hist)' }}><summary className="set-h"><span className="set-ic" aria-hidden="true">🗓</span>Plan lekcji (kalendarz)</summary>
    <p className="note">{`Zmiany zapisują się od razu na tym urządzeniu i trafiają do kopii zapasowej.${planEdited() && !isNewInstall() ? '' : ''}`}</p>
    <PlanShots />
    <div className="seg" role="group" aria-label="Dzień do edycji">{DAYS_SHORT.map((x, i) => <button key={i} className={i === d ? 'on' : ''} data-act="ped" data-v={i} aria-pressed={String(i === d)} aria-label={DAYS[i]}>{x}</button>)}</div>
    <span className="lbl">{`Lekcje – ${dl}`}</span>
    <div className="pe-list">{PLAN[d].length ? PLAN[d].map((l, i) => <div className="pe-row" key={`${q}-${i}`}>
      <select data-pe="les" data-i={i} data-f="0" aria-label="Numer lekcji" defaultValue={String(l[0])}>{HOURS.map((h, k) => <option key={k} value={k}>{`${k}. ${h}`}</option>)}</select>
      <select data-pe="les" data-i={i} data-f="1" aria-label="Przedmiot" defaultValue={l[1]}>{Object.entries(PSUBJ).map(([k, p]) => <option key={k} value={k}>{p.name}</option>)}</select>
      <input data-pe="les" data-i={i} data-f="2" defaultValue={l[2]} placeholder="sala" aria-label="Sala" />
      <input data-pe="les" data-i={i} data-f="3" defaultValue={l[3]} placeholder="nauczyciel" aria-label="Nauczyciel" />
      <button className="soft pe-del" data-act="pe-les-del" data-v={i} aria-label="Usuń lekcję">✕</button></div>) : <p className="note">Brak lekcji tego dnia.</p>}</div>
    <div><button className="soft" data-act="pe-les-add">+ Dodaj lekcję</button></div>
    <span className="lbl">{`Przerwa obiadowa – ${dl}`}</span>
    <div className="pe-row pe-lunch" key={'lu' + q}><select data-pe="lunch" data-f="0" aria-label="Przerwa obiadowa po lekcji" defaultValue={LUNCH[d] ? String(LUNCH[d]![0]) : '-1'}><option value="-1">brak przerwy obiadowej</option>{lunchOpts.map(n => { const ls = PLAN[d].find(l => l[0] === n); return <option key={n} value={n}>{`po ${n}. lekcji${ls ? ' – ' + PSUBJ[ls[1]].name : ''}`}</option>; })}</select>
      <input data-pe="lunch" data-f="1" defaultValue={LUNCH[d]?.[1] || ''} placeholder="godzina, np. 12:25" inputMode="numeric" aria-label="Godzina przerwy obiadowej" disabled={!LUNCH[d]} /></div>
    <span className="lbl">{`Żółte karteczki (poza szkołą) – ${dl}`}</span>
    <div className="pe-list">{EXTRAS[d].length ? EXTRAS[d].map((x, i) => <div className="pe-row pe-note" key={`${q}-${i}`}>
      <input data-pe="ex" data-i={i} data-f="0" defaultValue={x[0]} placeholder="17:10" inputMode="numeric" aria-label="Godzina" />
      <input data-pe="ex" data-i={i} data-f="1" defaultValue={x[1]} placeholder="co i gdzie" aria-label="Opis" />
      <button className="soft pe-del" data-act="pe-ex-del" data-v={i} aria-label="Usuń karteczkę">✕</button></div>) : <p className="note">Brak karteczek tego dnia.</p>}</div>
    <div><button className="soft" data-act="pe-ex-add">+ Dodaj karteczkę</button></div>
    <details className="pe-hours"><summary className="lbl">Godziny lekcji (dzwonki)</summary>
      <p className="note">Początek i koniec każdej lekcji – z nich liczą się przerwy i pasek „teraz” w planie. Pusty koniec = 45 minut lekcji.</p>
      <div className="pe-h pe-h2">{HOURS.map((h, i) => <label key={`${q}-${i}`}><span>{`${i}.`}</span><input data-pe="hour" data-i={i} defaultValue={h} inputMode="numeric" aria-label={`Początek lekcji ${i}`} /><i aria-hidden="true">–</i><input data-pe="hend" data-i={i} defaultValue={ENDS[i]} placeholder={hmm(endMin(i))} inputMode="numeric" aria-label={`Koniec lekcji ${i}`} /></label>)}</div></details>
    {PRESET ? <div className="confirm"><p>Wyczyścić cały plan lekcji i karteczki? Wszystkie lekcje zostaną usunięte.</p><button className="primary danger" data-act="pe-reset-ok">Tak, wyczyść</button><button className="ghost" data-act="pe-reset-no">Anuluj</button></div> : planEdited() && !isNewInstall() ? <div><button className="soft" data-act="pe-reset">🗑 Wyczyść plan</button></div> : null}
    <CustomSubjects />
    <details data-fold="daysoff" className="stack set-sub"><summary className="set-sub-h"><span aria-hidden="true">🏡</span>Dni wolne od szkoły</summary><OffSettings key={'off' + RSEQ} /></details>
  </details>;
}
function Student() {
  return <><details data-fold="student" className="stack set-sec" style={{ '--sc': 'var(--c-english)', '--scs': 'var(--cs-english)' }}><summary className="set-h"><span className="set-ic" aria-hidden="true">👤</span>Uczeń</summary>
      <label className="fld-s"><span className="lbl">Imię ucznia</span><input key={'nm' + RSEQ} id="name-in" className="name-in" defaultValue={S.name} maxLength={24} autoComplete="off" /></label>
      <p className="note">Imię widać na ekranie startowym i w zestawieniu wyników (we wszystkich przedmiotach).</p></details>
    <PlanEdit /></>;
}
function SendBody() {
  return <><p className="note">Zestawienie ze wszystkich przedmiotów (bez ocen – tylko punkty i procenty). Adres i numer zapamiętamy na tym urządzeniu.</p>
    <label className="fld-s"><span className="lbl">E-mail rodzica</span><input key={'m' + RSEQ} data-ct="mail" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" placeholder="imie@gmail.com" defaultValue={CONTACT.mail} /></label>
    <label className="fld-s"><span className="lbl">Telefon rodzica (SMS)</span><input key={'t' + RSEQ} data-ct="tel" type="tel" inputMode="tel" autoComplete="tel" placeholder="600 100 200" defaultValue={CONTACT.tel} /></label>
    <div className="row"><button className="primary" data-act="smail">✉ Wyślij e-mailem</button><button className="primary" data-act="ssms">💬 Wyślij SMS-em</button><button className="ghost" data-act="scopy">Kopiuj zestawienie</button></div>
    {SEND.msg ? <p className="warn">{SEND.msg}</p> : null}{SEND.copied ? <p className="okmsg">Skopiowano – wklej w wiadomości.</p> : null}
    {SEND.show ? <textarea key={'s' + RSEQ} className="bk-in" rows={8} readOnly={true} defaultValue={summaryText()} /> : null}
    <p className="note">Przyciski otwierają pocztę albo Wiadomości z gotowym tekstem – trzeba go jeszcze wysłać.</p></>;
}

/* ======================= Widoki React (V3, decyzja właściciela) =======================
   Ten sam DOM i klasy co dawne funkcje v*() (zostają jako wzorzec do testu zgodności __klasaupParity, do usunięcia po akceptacji).
   Zdarzenia: data-act + delegowany handler (bez onClick). Nieprzepisane fragmenty: <Legacy html={…}/>. */
function NoteEditor({ k, label, val, ph, meta }: { k: string; label: string; val: string; ph: string; meta?: boolean }) {
  return <div className="lnote-ed tn-ed"><label className="lnote-l" htmlFor="lnote-in">{label}</label>
    <textarea id="lnote-in" className="lnote-in" rows={2} maxLength={300} placeholder={ph} defaultValue={val} />{meta ? <div className="nmeta" {...raw(noteMetaHtml(k, 'lnote'))} /> : null}
    <div className="row"><button className="primary" data-act="lnote-save" data-v={k}>Zapisz</button>{val ? <button className="soft" data-act="lnote-del" data-v={k}>Usuń</button> : null}<button className="ghost" data-act="lnote-cancel">Anuluj</button></div></div>;
}
function ExRow({ e, withSubj }: { e: Exam; withSubj: boolean }) {
  const s = sInfo(e.subj), hw = e.kind === 'hw', dz = dzName(e);
  return <div className={'ex-row' + (hw && e.done ? ' done' : '')}><Legacy html={exIcon(e)} /><span className="ex-t"><b>{withSubj ? <><Legacy html={s.icon} />{` ${s.name} · `}</> : null}{hw ? 'praca domowa · ' : ''}{shortDate(e.date)}</b>{' '}<small>{hw && e.done ? 'zrobione' : whenTxt(e.date)}</small>{dz || e.note ? <small>{dz}{dz && e.note ? ' · ' : ''}{e.note}</small> : null}</span>
    {hw ? <button className="soft hw-btn" data-act="hw-done" data-v={e.id}>{e.done ? 'Cofnij' : '✓ Zrobione'}</button> : null}<button className="soft" data-act="ex-del" data-v={e.id} aria-label="Usuń">{EXDEL === e.id ? 'Usunąć?' : '✕'}</button></div>;
}
/** pasek „teraz” na planie lekcji: przesuwa się z godziną (w trakcie lekcji i przerw), tylko dla dzisiejszego dnia */
function NowLine({ day }: { day: number }) {
  const [, tick] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null), txt = useRef<HTMLSpanElement | null>(null);
  useEffect(() => { const t = () => tick(x => x + 1); const id = setInterval(t, 30_000); addEventListener('resize', t); return () => { clearInterval(id); removeEventListener('resize', t); }; }, []);
  useLayoutEffect(() => {
    const el = ref.current, list = el?.parentElement as HTMLElement | null; if (!el || !list || !txt.current) return;
    const p = nowPos(day, new Date(), list);
    el.hidden = !p; if (!p) return;
    el.style.top = p.top + 'px'; txt.current.textContent = p.label; el.setAttribute('aria-label', p.label);
  });
  return <div className="now-line" data-v3="" ref={ref} hidden={true} role="note"><span className="now-t" ref={txt} /></div>;
}
const hm = (m: number) => `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, '0')}`;
const minTxt = (m: number) => { const x = Math.max(1, Math.ceil(m)); return `${x} min`; };
/** położenie paska „teraz” (px od góry listy) i opis; null = nie pokazywać */
function nowPos(day: number, now: Date, list: HTMLElement): { top: number; label: string } | null {
  if (isWeekend(now) || todayIdx(now) !== day) return null;
  const les = PLAN[day]; if (!les.length) return null;
  const rows = Array.from(list.children).filter(r => r.classList.contains('les-w') && r.querySelector('.les')) as HTMLElement[];
  if (rows.length !== les.length) return null;
  const m = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60, t = hm(m);
  const S = les.map(l => toMin(HOURS[l[0]])), E = les.map(l => endMin(l[0])), last = les.length - 1;
  const top = (i: number) => rows[i].offsetTop, bot = (i: number) => rows[i].offsetTop + rows[i].offsetHeight;
  if (m < S[0] - 60 || m >= E[last]) return null;
  if (m < S[0]) return { top: Math.max(0, top(0) - 5), label: `${t} · za ${minTxt(S[0] - m)} lekcja ${les[0][0]}` };
  for (let i = 0; i <= last; i++) {
    if (m < E[i]) {
      if (m >= S[i]) return { top: top(i) + rows[i].offsetHeight * (m - S[i]) / Math.max(1, E[i] - S[i]), label: `${t} · lekcja ${les[i][0]} · zostało ${minTxt(E[i] - m)}` };
      const a = bot(i - 1), b = top(i), f = (m - E[i - 1]) / Math.max(1, S[i] - E[i - 1]);
      return { top: a + (b - a) * f, label: `${t} · przerwa · za ${minTxt(S[i] - m)} lekcja ${les[i][0]}` };
    }
  }
  return null;
}
function PlanLessons() {
  const today = todayIdx(), we = isWeekend();
  const les: any[] = PLAN[PDAY].map(l => <div className="les-w" key={lessonKey(PDAY, l)} {...raw(lesHtml(PDAY, l))} />);
  const lu = LUNCH[PDAY];
  if (lu) { const at = PLAN[PDAY].filter(l => l[0] <= lu[0]).length;
    les.splice(at, 0, <div className="les-w" key="lunch"><div className="les-lunch" role="note"><span aria-hidden="true">🍽</span><span>Przerwa obiadowa{lu[1] ? <>{' '}<small>{`· ${lu[1]}`}</small></> : null}</span></div></div>); }
  const ex = EXTRAS[PDAY];
  return <section className="card plan stack plan-sec"><div className="plan-h"><h2>Plan lekcji</h2><span className="plan-d">{DAYS[PDAY]}{PDAY === today && !we ? ' · dziś' : ''}</span></div>
    <div className="days" role="group" aria-label="Dzień tygodnia">{DAYS_SHORT.map((d, i) => { const nn = noteCount(i); return <button key={i} className={i === PDAY ? 'on' : ''} data-act="pday" data-v={i} aria-pressed={String(i === PDAY)} aria-label={`${DAYS[i]}${nn ? `, karteczki: ${nn}` : ''}`}>{d}{nn ? <i className="dot" aria-hidden="true" /> : null}</button>; })}</div>
    <div className="les-list">{les}{PDAY === today && !we ? <NowLine day={PDAY} /> : null}</div>
    {PLAN.every(d => !d.length) ? <div className="plan-empty"><p>Plan lekcji jest jeszcze pusty. Wpisz lekcje albo odczytaj je ze zrzutów ekranu z dziennika (Ustawienia → Plan lekcji) – pojawią się tutaj i na ekranie Dzisiaj, a przy przedmiotach z ćwiczeniami pokaże się przycisk „Ćwicz”.</p><button className="primary" data-act="plan-setup">🗓 Uzupełnij plan lekcji</button></div> : null}
    <p className="plan-key"><span className="pk"><span className="key-on" />kolorowe przedmioty mają ćwiczenia</span><span className="pk"><span className="key-nb" {...raw(ico(NOTE_IC, 16))} />dodaj karteczkę, żeby nie zapomnieć</span></p>
    {ex.length ? <div className="notes"><span className="eyebrow">Poza szkołą</span><div className="notes-l">{ex.map(([h, w], i) => <div className="note" key={i}><b>{h}</b><span>{w}</span></div>)}</div></div> : null}</section>;
}
function PlanView() {
  const soon = [...upcoming(), ...hwPending()].sort((x, y) => x.date.localeCompare(y.date)).slice(0, 6);
  return <><section className="hello"><h1>Plan</h1><p className="lead">Plan lekcji, karteczki, sprawdziany i prace domowe.</p></section>
    <PlanLessons />
    <section className="card stack"><div className="row" style={{ justifyContent: 'space-between' }}><h2>Sprawdziany i prace domowe</h2><button className="primary" data-act="cal">📅 Kalendarz</button></div>
      {soon.length ? soon.map(e => <ExRow key={e.id} e={e} withSubj={true} />) : <p className="note-s">Nic nie jest zapowiedziane. Dodaj sprawdzian albo pracę domową w kalendarzu.</p>}</section></>;
}
function TodayNotes({ day, ymd, other }: { day: number; ymd: string; other: string }) {
  const dk = 'info-' + ymd;
  const ext = day >= 0 ? EXTRAS[day] : [];
  const les = day >= 0 ? PLAN[day].filter(l => LNOTES[lessonKey(day, l)]) : [];
  const dn = dayNoteKeys(ymd);
  const edit = NEDIT && (isDayNote(NEDIT) && NEDIT.startsWith(dk) || les.some(l => lessonKey(day, l) === NEDIT)) ? NEDIT : null;
  const editLes = edit && !isDayNote(edit) ? les.find(l => lessonKey(day, l) === edit) : null;
  const sname = (l: Lesson) => PSUBJ[l[1]]?.name || l[1];
  return <section className="today-notes" aria-label={other ? 'Karteczki – ' + other : 'Karteczki na dziś'}><h2 className="sec-h">{other ? 'Karteczki – ' + other : 'Karteczki na dziś'}</h2><div className="tn-l">
    {ext.map(([h, w], i) => <div className="tn tn-ext" key={'e' + i}><span className="tn-k">{h}</span>{w}</div>)}
    {les.map(l => <button key={lessonKey(day, l)} className="tn tn-les" data-act="lnote" data-v={lessonKey(day, l)} aria-label={`Karteczka – ${sname(l)}: ${LNOTES[lessonKey(day, l)]}. Dotknij, aby zmienić`}><span className="tn-k">{sname(l)}</span>{LNOTES[lessonKey(day, l)]}</button>)}
    {dn.map(k => <button key={k} className={'tn tn-info nc-' + noteColor(k)} data-act="lnote" data-v={k} aria-label={`${other ? 'Karteczka na ten dzień' : 'Moja karteczka na dziś'}${noteSubj(k) ? ' – ' + noteSubj(k) : ''}: ${LNOTES[k]}. Dotknij, aby zmienić`}><span className="tn-k">{noteSubj(k) || 'Pamiętaj'}</span>{LNOTES[k]}</button>)}
    <button className="tn-add" data-act="lnote" data-v="new" aria-label={other ? 'Dodaj karteczkę na ten dzień' : 'Dodaj karteczkę na dziś'} title="Dodaj karteczkę" {...raw(ico(NOTE_IC, 22) + '<span class="tn-plus" aria-hidden="true">+</span>')} /></div>
    {edit ? <NoteEditor k={edit} label={editLes ? `Karteczka – ${PSUBJ[editLes[1]]?.name || ''}` : other ? 'Karteczka na ten dzień' : 'Moja karteczka na dziś'} val={LNOTES[edit] || ''} ph="np. strój na W-F, oddać książkę, trening o 17:10" meta={!editLes} /> : null}</section>;
}
function Homework() {
  const list = hwPending().sort((a, b) => a.date.localeCompare(b.date));
  if (!list.length) return null;
  return <section className="card hw-card"><div className="row sec-row"><h2 className="sec-h">Prace domowe</h2><button className="soft" data-act="cal">＋ Dodaj</button></div><div className="hw-l">{list.slice(0, 5).map(e => { const si = sInfo(e.subj), n = daysTo(e.date);
    return <div key={e.id} className={'hw-r' + (n <= 1 ? ' soon' : '')}><span className="hw-dot" aria-hidden="true" {...raw(HW_IC)} /><span className="hw-t"><b>{si.name}</b><small>{`${whenTxt(e.date).replace('!', '')} · ${shortDate(e.date)}${e.note ? ' · ' + e.note : ''}`}</small></span><button className="hw-ok" data-act="hw-done" data-v={e.id} aria-label={`Oznacz jako zrobione: ${si.name}`}>✓</button></div>; })}</div>{list.length > 5 ? <p className="note-s">{`i jeszcze ${list.length - 5} w kalendarzu`}</p> : null}</section>;
}
/** STRONA STARTOWA (projekt rodzica 11.12.2026): szybkie przejście do sekcji; pokazuje się po uruchomieniu i po dotknięciu logo */
const planArt:Record<string,string>={wf:assets[3],muz:assets[4],pla:assets[5],inf:assets[6],zdr:assets[7]}
let firstRun=false;
try {firstRun=sessionStorage.getItem('ku-welcome')==='1'&&!planEdited();}catch{}
function finishSetup(){
  firstRun=false;
  try {sessionStorage.removeItem('ku-welcome');}catch{}
}
function SmartScanner({welcome=false}:{welcome?:boolean}){
  return <Smart welcome={welcome} allowed={()=>!isViewer()} done={()=>{
    finishSetup();SETTINGS=false;IMP=null;memRefreshSubjects();PDAY=Math.max(0,PLAN.findIndex(d=>d.length));go('plan');
  }} photo={async file=>{
    if(!ocrAvailable()){SHOT_MSG='Rozpoznawanie planu ze zdjęcia wymaga aplikacji na iPhonie.';act('plan-shots',document.body);return;}
    if(!await addFiles([file]))throw Error();
    act('plan-shots',document.body);
    await readPlanShots();
  }}/>;
}
function WebDemo(){
  const modal=useRef<HTMLDialogElement|null>(null);
  return <><button className="home-acc" data-web-demo="" onClick={()=>modal.current?.showModal()} aria-haspopup="dialog"><img src={assets[2]} alt=""/><span>Wersja web<small>Otwórz na komputerze · QR</small></span><i>›</i></button>
    <dialog className="web-demo" ref={modal} aria-labelledby="demo-h" onClick={(e:any)=>{if(e.target===modal.current)modal.current?.close();}}>
      <div className="stack"><h2 id="demo-h">KlasaUp 4 · demo</h2>
      <p>Zeskanuj kod aparatem na drugim urządzeniu.</p>
      <div {...raw(qrSvg(WEB_URL+'?demo=1',{label:'Wersja demonstracyjna KlasaUp 4'}))}/>
      <p className="note-s">Kod otwiera demo bez logowania. Nie zawiera danych ucznia ani kodu klasy.</p>
      <button className="primary" onClick={()=>modal.current?.close()}>Zamknij</button></div>
    </dialog></>;
}
function Home() {
  const [news,setNews]=useState(()=>{try{return !kv.getItem('sprawdziany-news-kurier-seen')}catch{return true}})
  const tile=(v:View,a:{src:string;w:number;h:number},label:string)=><button className="home-t" data-act="home-go" data-v={v} aria-label={label} style={{aspectRatio:a.w+'/'+a.h}}><img src={a.src} alt="" draggable={false}/></button>

  if(firstRun&&!syncOn()&&!DEMO)return <section className="card stack setup">
    <img width="74" height="74" src="icon-512.png?v=9" alt="KlasaUp"/>
    <h1>KlasaUp 4</h1>
    <SmartScanner welcome/>
    <button className="primary" onClick={()=>{finishSetup();render();act('plan-setup',document.body);}}>{'Utwórz własny plan lekcji'}</button>
    <button className="soft" onClick={()=>{finishSetup();render();}}>{'Rozpocznij bez konta'}</button>
    <button className="ghost" onClick={()=>{finishSetup();render();openSyncPanel();}}>{'Mam konto – zaloguj się'}</button>
    </section>;
  return <section className="home" aria-label="Strona startowa">
    <h1 className="sr-only">Czas na naukę!</h1>
    <div id="web-clock-slot" />
    {DRAFT_INFO?<button className="soft" data-act="draft">Wznów · {DRAFT_INFO.label}</button>:null}
    <button className="home-t home-hero-b" data-act="mission-today" aria-label="Czas na naukę – Misja Wiedza na dziś"><img className="home-hero" src={HOME_HERO.src} alt="" width={HOME_HERO.w} height={HOME_HERO.h} draggable={false}/></button>
    <div className="home-r1">{tile('memory',HOME_NAUKA,'Nauka')}{tile('games',HOME_GRY,'Gry')}</div>
    <div className="home-r2">{tile('hub',HOME_DZIEN,'Dzisiaj')}{tile('plan',HOME_PLANER,'Plan')}{tile('progress',HOME_POSTEPY,'Postępy')}</div>
    {news&&<aside className="home-news" aria-label="Nowości"><button className="home-news-close" aria-label="Zamknij nowość o Kurierze" onClick={()=>{try{kv.setItem('sprawdziany-news-kurier-seen','1')}catch{}setNews(false)}}>×</button><button className="home-news-open" data-act="open-city" onClick={()=>{try{kv.setItem('sprawdziany-news-kurier-seen','1')}catch{}setNews(false)}}><span><small>NOWOŚĆ W GRAMMIE</small><b>Kurier · 10 części mowy</b><span>Poznaj nowe ćwiczenia →</span></span><img src={assets[0]} alt=""/></button></aside>}
    {DEMO?<p className="card">Demo · 15 minut dziennie. Wróć w tej samej przeglądarce, aby zachować postępy.</p>:     <div className="home-foot connections"><button className="home-acc" data-act="home-acc"><img src={assets[1]} alt=""/><span>Konto rodzica<small>{syncOn()?'Połączono · synchronizacja':'Logowanie i synchronizacja'}</small></span><i>›</i></button><WebDemo/></div>}
  </section>;
}

function Hub() {
  const hc = hubCtx(), { now, we, di } = hc, today = hc.lessons;
  const nowMin = hc.other ? -1 : now.getHours() * 60 + now.getMinutes();
  const next = today.find(l => endMin(l[0]) > nowMin);
  const lname = (l: Lesson) => PSUBJ[l[1]]?.name || l[1];
  const ex = [...upcoming()].sort((x, y) => x.date.localeCompare(y.date))[0];
  const nd = we ? 0 : (di + 1) % 5, tomorrow = PLAN[nd] || [];
  const tmWord = we || di === 4 ? 'na poniedziałek' : hc.other ? 'na następny dzień' : 'na jutro';
  const appTomorrow = [...new Set(tomorrow.map(l => PSUBJ[l[1]]?.subj || (customById(l[1]) ? l[1] : '')).filter(Boolean) as string[])];
  const [dEb, dH, dS] = hubDayTxt(hc, nowMin, hc.other ? undefined : next, lname);
  const rows = appTomorrow.map(id => { const cu = customById(id); const name = cu ? cu.name : SUBJECTS.find(x => x.id === id)!.name; const m = memSubject(id as any); const e = upcoming(id)[0];
    const asV = cu && !m.due;
    return <button key={id} className="prep-r" data-act={asV ? 'csubj' : 'mem-start'} {...{ [asV ? 'data-v' : 'data-s']: id }} style={{ '--c': cu ? 'var(--ink)' : `var(--c-${id})` }}><span className="prep-ic" {...raw(ico(cu ? CUSTOM_ICON : ICONS[id], 24))} /><span className="prep-t"><b>{name}</b><small>{`${e ? `Sprawdzian ${shortDate(e.date)} · ` : ''}${m.due ? `${m.due} ${plural(m.due, 'fiszka', 'fiszki', 'fiszek')} · ${Math.max(2, Math.round(m.due * 0.5))} min` : cu && !m.total ? 'Zobacz materiały' : 'Fiszki powtórzone ✓'}`}</small></span><span className="prep-ch" aria-hidden="true">›</span></button>; });
  return <>{isViewer() ? <p className="viewer-note">👀 Podgląd rodzica – dane z urządzenia dziecka (tylko do odczytu)</p> : null}{DRAFT_INFO ? <section className="card draft"><span>⏸ Masz niedokończone ćwiczenie: <b>{DRAFT_INFO.label}</b></span><div className="row"><button className="primary" data-act="draft">Wróć do niego</button><button className="soft" data-act="draft-del">Usuń</button></div></section> : null}
    {!hc.other&&<button className="soft" data-act="mission-today">🎯 Misja Wiedza · plan na dziś →</button>}
    {hc.other ? <section className="card hub-other" role="status" {...raw(hubOtherHtml(hc).replace(/^<section[^>]*>|<\/section>$/g, ''))} /> : null}<PlanWelcome />
    <button className={'day-card' + (hc.other ? ' other' : '')} data-act="go" data-v="plan" aria-label={`${dEb} – otwórz plan lekcji`}>
      <span className="day-eb">{dEb}</span>
      <span className="day-h">{dH}</span>
      <span className="day-s">{dS}</span>
      {ex ? <span className="day-sep" /> : null}
      {ex ? <span className="day-i" {...raw(svgI('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><circle cx="15.5" cy="15.5" r="3"/><path d="M15.5 14.3v1.4l.9.7"/>') + esc(`Sprawdzian ${whenTxt(ex.date).replace('!', '')}: ${sInfo(ex.subj).name}`))} /> : null}
    </button>
    {lnQuickHtml(today, hc.ymd) ? <div className="ln-quick" {...raw(lnQuickHtml(today, hc.ymd))} /> : null}
    <TodayNotes day={we ? -1 : di} ymd={hc.ymd} other={hc.other ? hc.dname : ''} />
    <Homework />
    <section className="card prep"><h2>{`Przygotuj się ${tmWord}`}</h2>{rows.length ? rows : <p className="note-s">{tomorrow.length ? 'Jutro nie ma przedmiotów z ćwiczeniami – możesz powtórzyć fiszki w zakładce Nauka.' : 'Brak lekcji – odpocznij albo powtórz fiszki w zakładce Nauka.'}</p>}</section>
    <section className="card np" aria-label="Komunikacja rodzinna" {...raw(notepadHtml())} /></>;
}
function Progress() {
  const MODE: Record<string, string> = { train: 'Trening', test: 'Sprawdzian', school: 'Sprawdzian powtórkowy', quiz: 'Kartkówka', game: 'Gra' };
  return <><section className="hello"><span className="eyebrow">Postępy</span><h1>Jak idzie nauka</h1><p className="lead">Procent to średnia z ostatnich prób w każdej umiejętności.</p>
      <div><button className="soft" data-act="send-open">✉️ Wyślij wyniki rodzicowi</button></div></section>
    <MissionSummary/><MemoryPanel fold="pg-mem" />
    {SUBJECTS.map(s => <Fold key={s.id} k={'pg-' + s.id} title={`${s.icon} ${s.name}`}>{s.dzialy.filter(d => !d.legacy || d.schoolTests?.length || gamesPlayed(d).length).map(d => { const m = mastery(s.id, skillsOf(d)); const gp = gamesPlayed(d);
      return <Fragment key={d.id}><div className="pg-row"><span>{d.name}</span><b>{d.legacy ? (d.schoolTests || []).map(t => VARIANTS.map(k => S.school[`${t.id}/${k}`]).filter(x => x != null).length + ' podejść do sprawdzianu').join('') : m.pct == null ? 'jeszcze nie ćwiczone' : `${m.pct}% · ${m.top}/${m.n} opanowane`}</b></div>{gp.length ? <div className="pg-games">{gp.map(([g, st]) => <span className="pg-g" key={g.id}>{`${g.icon} ${g.name}: `}<b>{`${st.best}%`}</b>{' '}<small>{`(${st.plays}×)`}</small></span>)}</div> : null}</Fragment>; })}</Fold>)}
    <Fold k="pg-sess" title="Ostatnie sesje">{S.sessions.length ? S.sessions.slice(0, 12).map((x, i) => <div className="pg-row" key={i}><span>{`${new Date(x.d).toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit' })} · ${MODE[x.mode]} · ${x.label}`}</span><b>{`${spts(x.pts)}/${x.max} · ${x.pct}%`}</b></div>) : <p className="note">Jeszcze nic.</p>}</Fold></>;
}
function GamesGrid({ d, bare = false }: { d: Dzial; bare?: boolean }) {
  if (!d.games?.length) return null;
  const grid = <div className="gm-grid">{d.games.map(g => { const st = S.games[gKey(d, g)]; const stars = st ? (st.best >= 90 ? 3 : st.best >= 60 ? 2 : st.best >= 30 ? 1 : 0) : 0;
    return <button key={g.id} className="gm" data-act="game" data-v={g.id} data-d={d.id}><span className="gm-ic" aria-hidden="true">{g.icon}</span><span className="gm-b"><b>{g.name}</b><small>{g.desc}</small>{' '}
      <span className="gm-st">{st ? <><span className="gm-stars" aria-label={`${stars} z 3 gwiazdek`}>{'★'.repeat(stars) + '☆'.repeat(3 - stars)}</span>{` najlepiej ${st.best}% · zagrane ${st.plays}×`}</> : 'jeszcze nie grane'}</span>{st ? <Mini p={st.best} /> : null}</span></button>; })}</div>;
  return bare ? grid : <section className="stack"><h2>🎮 Gry</h2>{grid}</section>;
}
function Ogarniacz({children}:{children?:any}) {
  return <details className="subj-panel fold ogarniacz" data-home-fold="og-subjects" open={homeOpen('og-subjects')}>
    <summary className="subj-panel-h">
      <span className="og-icons" aria-hidden="true">{SUBJECTS.map(s=>
        <span key={s.id} style={{background:'var(--cs-'+s.id+')',color:'var(--c-'+s.id+')'}} {...raw(ico(ICONS[s.id],19))}/>)}</span>
      <h2>Ogarniacz przedmiotowy</h2><span className="fold-ar" aria-hidden="true">›</span>
    </summary>
    <div className="stack">{children}</div>
  </details>;
}
function AllGames() {
  const withGames = SUBJECTS.filter(s => s.dzialy.some(d => d.games?.length));
  const cnt = (s: Subject) => s.dzialy.reduce((a, d) => a + (d.games?.length || 0), 0);
  const cur = withGames.find(s => s.id === GSUB);
  return <><section className="hello"><h1>🎮 Gry</h1><p className="lead">Wybierz przedmiot, a potem grę. Wyniki zapisują się w Postępach.</p></section>
    <div className="ent-row"><GameButtons /></div>
    <Ogarniacz><div className="gsub" role="group" aria-label="Przedmiot">{withGames.map(s => <button key={s.id} className={'subj sq gsub-b' + (cur?.id === s.id ? ' on' : '')} data-act="gsub" data-v={s.id} aria-pressed={String(cur?.id === s.id)} style={{ '--c': `var(--c-${s.id})`, '--cs': `var(--cs-${s.id})` }}><span className="big-ic" {...raw(ICONS[s.id] ? ico(ICONS[s.id], 36) : s.icon)} /><b>{s.name}</b><span className="sq-meta">{`${cnt(s)} ${plural(cnt(s), 'gra', 'gry', 'gier')}`}</span></button>)}</div>
    {cur ? <section className="stack sg-sec"><h2>{cur.name}</h2>{cur.dzialy.filter(d => d.games?.length).map(d => <div className="sg-dz" key={d.id}><h3>{d.name}</h3><GamesGrid d={d} bare={true} /></div>)}</section> : null}</Ogarniacz></>;
}
function Exams({ subj }: { subj: string }) {
  const list = upcoming(subj), open = !!(EXF && EXF.where === 'subject' && EXF.kind === 'test');
  const pend = hwPending(subj), hw = [...pend, ...hwDone(subj)], openH = !!(EXF && EXF.where === 'subject' && EXF.kind === 'hw');
  return <><details className="card ex-card fold-c" data-home-fold="subj-ex" open={open || homeOpen('subj-ex')}><summary className="ex-h fold-s"><h2><b className="ex-i">!</b> Sprawdziany</h2><span className="fold-n">{foldN(list)}</span><span className="fold-ar" aria-hidden="true">›</span></summary><div className="fold-b">
      {list.length ? list.map(e => <ExRow key={e.id} e={e} withSubj={false} />) : open ? null : <p className="note">Brak. Dodaj datę, a przy przedmiocie pojawi się czerwony wykrzyknik.</p>}
      {open ? <ExForm where="subject" subj={subj} date={EXF!.date} kind="test" /> : <div className="row"><button className="soft" data-act="ex-open" data-s={subj} data-w="subject" data-k="test">＋ Dodaj sprawdzian</button></div>}</div></details>
    <details className="card ex-card hw fold-c" data-home-fold="subj-hw" open={openH || homeOpen('subj-hw')}><summary className="ex-h fold-s"><h2><b className="ex-i hw" {...raw(HW_IC)} /> Praca domowa</h2><span className="fold-n">{foldN(pend)}</span><span className="fold-ar" aria-hidden="true">›</span></summary><div className="fold-b">
      {hw.length ? hw.map(e => <ExRow key={e.id} e={e} withSubj={false} />) : openH ? null : <p className="note">Brak. Dodana praca pojawi się w kalendarzu z pomarańczowym domkiem, a po „Zrobione” – z zielonym domkiem z ptaszkiem.</p>}
      {openH ? <ExForm where="subject" subj={subj} date={EXF!.date} kind="hw" /> : <div className="row"><button className="soft" data-act="ex-open" data-s={subj} data-w="subject" data-k="hw">＋ Dodaj pracę domową</button></div>}</div></details></>;
}
function SubjectView() {
  return <><section className="hello"><span className="eyebrow">{`${SUBJ.name} · kl. 4`}</span><h1>Działy</h1><p className="lead">Dział to zakres jednego sprawdzianu. W środku są lekcje (zakres kartkówek) i umiejętności do ćwiczenia.</p></section>
    <Exams subj={SUBJ.id} />
    <details className="card ln-card fold-c" data-home-fold="subj-ln" aria-label="Notatki z lekcji" open={homeOpen('subj-ln')} {...raw(lnSubjHtml(SUBJ.id))} />
    <section className="dz-list">{SUBJ.dzialy.map((d, i) => { const sk = skillsOf(d), m = mastery(SUBJ.id, sk);
      return <button key={d.id} className="dz" data-act="dzial" data-v={d.id}><span className="dz-n">{i + 1}</span><span className="dz-b"><b>{d.name}</b><small>{`${d.pages ? d.pages + ' · ' : ''}${d.lessons.length > 1 ? `${d.lessons.length} lekcji · ` : ''}${sk.length} ${plural(sk.length, 'umiejętność', 'umiejętności', 'umiejętności')}${d.schoolTests?.length ? ' · 📝 sprawdzian powtórkowy' : ''}`}</small><DzExam dz={d.id} />{d.legacy ? null : <Mini p={m.pct} />}</span></button>; })}</section>
    <MemoryPanel subject={SUBJ.id as any} /></>;
}
function DzialView() {
  const d = DZ, sk = skillsOf(d), can = playable(sk).length > 0;
  const tests = d.schoolTests || [];
  const best = (t: SchoolTest, k: string) => S.school[`${t.id}/${k}`];
  const weak = sk.filter(s => (acc(SUBJ.id, s.id) ?? 1) < 0.8);
  return <><section className="hello"><span className="eyebrow">{`${SUBJ.name} · dział${d.pages ? ' · ' + d.pages : ''}`}</span><h1>{d.name}</h1>
      {d.tentative ? <p className="note">{`⚠ ${d.tentative}`}</p> : null}<DzExam dz={d.id} long={true} /></section>
    {lnDzHtml(SUBJ.id, d.id) ? <section className="card ln-card ln-dz" {...raw(lnDzHtml(SUBJ.id, d.id))} /> : null}
    {can ? <section className="modes"><button className="mode" data-act="dtrain"><span className="eyebrow">Trening</span><b>Cały dział, krok po kroku</b><small>Po każdym zadaniu wyjaśnienie. Poziom rośnie sam.</small></button>
      <button className="mode" data-act="dtest"><span className="eyebrow">Próbny sprawdzian</span><b>Z całego działu, ocena 1–6</b><small>Wynik dopiero po oddaniu – jak w szkole.</small></button>
      {weak.length ? <button className="mode" data-act="dweak"><span className="eyebrow">Słabe strony</span><b>Zadania z tego, co sprawia kłopot</b><small>{weak.slice(0, 3).map(s => s.name).join(' · ')}</small></button> : null}</section> : null}
    {d.legacy ? <section className="card stack"><div className="row"><button className="primary" data-act="math" data-ch={d.legacy.chapter}>Trening i sprawdzian z działu</button></div></section> : null}
    {tests.map(t => <div className="sq-w" key={t.id} dangerouslySetInnerHTML={{ __html: sqCardHtml(t) }} />)}
    {d.lessons.map(l => <section className="stack" key={l.id}><div className="row" style={{ justifyContent: 'space-between' }}><h2>{l.name}</h2>{playable(l.skills).length && d.lessons.length > 1 ? <button className="soft" data-act="quiz" data-v={l.id}>Kartkówka z lekcji</button> : null}</div>
      <div className="tmap">{l.skills.map(s => <SkillChip key={s.id} sk={s} act={s.gens.length > 0} />)}</div></section>)}
    <MemoryPanel subject={SUBJ.id as any} deck={d.id} /></>;
}
function RunView() {
  const r = RUN!;
  if (r.mode === 'test') {
    return <><section className="hello"><span className="eyebrow">{r.smart?SUBJ.name:`${SUBJ.name} · próbny sprawdzian`}</span><h1>{r.label}</h1><p className="lead">{r.smart?'Rozwiąż zadania bez pomocy. Po oddaniu zobaczysz wynik i wyjaśnienia.':'Rozwiąż wszystkie zadania, a potem oddaj sprawdzian. Wynik i ocena pojawią się po oddaniu.'}</p></section>
      {r.items.map((it, i) => <section className="card task" key={`t${r.label}${i}`}><div className="task-h"><span className="tn">{`Zadanie ${i + 1}.`}</span><span className="pts">{`(..... / ${it.q.fields.length} p.)`}</span><span className="tag">{it.skill.name}</span></div><QBody q={it.q} ns={i} v={r.vals[i]} locked={false} show={false} /></section>)}
      <section className="acts">{CONFIRM ? <><span className="warn">Nie wszystkie zadania są rozwiązane. Oddać mimo to?</span><button className="primary" data-act="handok">Oddaj</button><button className="ghost" data-act="handno">Wracam</button></> : <button className="primary" data-act="hand">{r.smart&&r.smart!=='mock'?'Sprawdź odpowiedzi':'Oddaj sprawdzian'}</button>}<button className="soft" data-act={r.smart?"back":"dzial"} data-v={DZ.id}>Przerwij</button></section></>;
  }
  const it = r.items[r.i], res = r.res[r.i];
  return <><section className="run-top"><span className="t">{r.label}</span><span className="cnt">{`${r.i + 1} / ${r.n}`}</span></section><div className="bar"><i style={{ width: `${(r.i + (res ? 1 : 0)) / r.n * 100}%` }} /></div>
    {r.example&&r.i===0?<section className="card stack"><h2>Najpierw przykład</h2>
      <div {...raw(r.example.html)}/><b>{memoryPair(r.example)[1]}</b>
      <p {...raw(r.example.expl)}/><h3>Teraz spróbuj samodzielnie ↓</h3></section>:null}
    <section className="card task" key={`q${r.i}`}><div className="task-h"><span className="tn">{`Zadanie ${r.i + 1}.`}</span><span className="tag">{`${it.skill.name} · ${LV[it.level]}`}</span></div>
      <QBody q={it.q} ns={r.i} v={r.vals[r.i]} locked={!!res} show={!!res} />
      {r.hint[r.i] && !res ? <p className="hint" {...raw(`<b>Podpowiedź:</b> ${it.q.hint || it.skill.hint || ''}`)} /> : null}
      {res ? <div className={`fb ${res.pts === res.max ? 'ok' : res.pts ? 'part' : 'bad'}`} role="status"><p className="fb-v" {...raw(verdict(res))} /><p className="expl" {...raw(it.q.expl)} />{res.msg ? <p className="lvmsg" {...raw(res.msg)} /> : null}</div> : null}
      <div className="acts">{res ? <button className="primary" data-act="next">{r.i + 1 < r.n ? 'Następne zadanie' : 'Zobacz wynik'}</button> : <><button className="primary" data-act="check">Sprawdź</button>{r.hint[r.i] || !(it.q.hint || it.skill.hint) ? null : <button className="ghost" data-act="hint">Podpowiedź</button>}</>}<button className="soft sp" data-act={r.smart?"back":"dzial"} data-v={DZ.id}>Przerwij</button>{r.warn && !res ? <span className="warn">Uzupełnij odpowiedź.</span> : null}</div>
    </section></>;
}
function ResultView() {
  const r = RUN!; const pts = r.res.reduce((a, x) => a + (x ? x.pts : 0), 0), max = r.res.reduce((a, x) => a + (x ? x.max : 0), 0);
  const pct = max ? Math.round(pts / max * 100) : 0, [g, gl] = gradeOf(pct);
  const weak = [...new Set(r.items.filter((_, i) => r.res[i] && r.res[i]!.pts < r.res[i]!.max).map(it => it.skill))];
  return <><section className="hello"><span className="eyebrow">{`${SUBJ.name} · ${r.smart?'wynik':r.mode === 'test' ? 'wynik sprawdzianu' : 'koniec treningu'}`}</span><h1>{r.label}</h1></section>
    <section className="card sq-res"><div><span className="eyebrow">Wynik</span><b className="sq-big">{`${pts} / ${max} p.`}</b><span>{`${pct}%`}{r.mode === 'test' && (!r.smart||r.smart==='mock') ? <>{' · ocena '}<b>{g}</b>{` (${gl})`}</> : null}</span></div>
      <p>{weak.length ? `Do poćwiczenia: ${weak.map(s => s.name).join(', ')}.` : 'Wszystko dobrze – brawo!'}</p>
      {r.smart?<button className="primary" data-act="back">Wróć do planu nauki →</button>:<div className="row">{weak.length ? <button className="primary" data-act="fix">Popraw słabe umiejętności</button> : null}<button className="ghost" data-act="dzial" data-v={DZ.id}>Wróć do działu</button></div>}</section>
    {r.mode === 'test' ? r.items.map((it, i) => { const x = r.res[i]!; return <section className="card task" key={i}><div className="task-h"><span className="tn">{`Zadanie ${i + 1}.`}</span><span className="pts">(<span className="got">{x.pts}</span>{` / ${x.max} p.)`}</span><span className="tag">{it.skill.name}</span></div><QBody q={it.q} ns={i} v={r.vals[i]} locked={true} show={true} /><div className={`fb ${x.pts === x.max ? 'ok' : x.pts ? 'part' : 'bad'}`}><p className="expl" {...raw(it.q.expl)} /></div></section>; }) : null}</>;
}
function SchoolView() {
  const s = SCH!, t = s.test, res = s.res, orig = s.variant === 'orig';
  let top: any = null;
  if (res) { const [g, gl] = gradeOf(res.pct); const bad = s.tasks.filter((q, i) => res.per[i] < q.pts).map(q => q.n);
    const weakNames = res.weak.map(id => skillsOf(DZ).find(x => x.id === id)?.name || id);
    top = <section className="card sq-res"><div><span className="eyebrow">Wynik</span><b className="sq-big">{`${spts(res.tot)} / ${t.max} p.`}</b><span>{`${res.pct}% · ocena `}<b>{g}</b>{` (${gl})`}</span></div>
      <p>{bad.length ? `Popraw zadania: ${bad.join(', ')}. Umiejętności do poćwiczenia: ${weakNames.join(', ')}.` : 'Wszystko dobrze – brawo!'}</p>
      <div className="row"><button className="primary" data-act="school" data-t={t.id} data-v="rand">Nowy losowy zestaw</button><button className="ghost" data-act="school" data-t={t.id} data-v={s.variant}>{s.variant === 'rand' ? 'Nowe liczby' : 'Jeszcze raz'}</button><button className="ghost" data-act="dzial" data-v={DZ.id}>Wróć do działu</button></div></section>; }
  return <><section className="hello"><span className="eyebrow">{`${t.title} · ${vName(t, s.variant)}`}</span><h1>{orig ? 'Sprawdzian powtórkowy' : 'Sprawdzian do ćwiczeń'}</h1>
      <p className="lead">{res ? 'Zielone – dobrze, czerwone – popraw. Obok jest poprawna odpowiedź, pod zadaniem wyjaśnienie.' : 'Rozwiąż wszystkie zadania jak w szkole (obliczenia na kartce), a na końcu kliknij „Sprawdź sprawdzian”.'}</p></section>
    {top}{s.tasks.map((q, i) => <SchoolTask key={`${t.id}${s.variant}${i}`} q={q} i={i} vals={s.vals} res={res} orig={orig} seq={RSEQ} />)}
    {res ? null : <section className="acts"><button className="primary" data-act="scheck">Sprawdź sprawdzian</button><button className="ghost" data-act="dzial" data-v={DZ.id}>Wróć</button></section>}</>;
}
function CustomView() {
  const c = customById(CSUB); if (!c) return <Hub />;
  const m = memSubject(c.id as any);
  return <><section className="hello"><span className="eyebrow">Własny przedmiot</span><h1>{c.name}</h1></section>
    <section className="card stack"><div className="row sec-row"><h2 className="sec-h">Fiszki</h2><span className="note-s">{`${m.total} ${plural(m.total, 'fiszka', 'fiszki', 'fiszek')}`}</span></div>
      <div className="row"><button className="primary" data-act="mem-start" data-s={c.id} disabled={!m.due}>{m.due ? `Ucz się (${m.due})` : 'Brak fiszek na dziś'}</button><button className="soft" data-act="mem-tab" data-v="cards" data-s={c.id}>Dodaj / edytuj fiszki</button></div></section>
    <section className="card stack"><h2 className="sec-h">Materiały</h2>
      {c.materials.length ? c.materials.map(x => <details className="cm-item" key={x.id} open={CMOPEN === x.id}><summary><b>{x.title}</b></summary>{x.text ? <div className="cm-text" {...raw(esc(x.text).replace(/\n/g, '<br>'))} /> : <p className="note-s">Bez notatki.</p>}<div className="row"><button className="soft" data-act="mem-start" data-s={c.id} data-d={x.id}>Fiszki z tego materiału</button><button className="soft" data-act="cm-del" data-s={c.id} data-v={x.id}>Usuń</button></div></details>) : <p className="note-s">Nie ma jeszcze materiałów – dodaj pierwszy poniżej.</p>}
      <MatForm sid={c.id} />{CMSG ? <p className="okmsg">{CMSG}</p> : null}</section></>;
}
function MySubjects() {
  return <details className="subj-panel fold" data-home-fold="subj" open={homeOpen('subj')}><summary className="subj-panel-h"><h2 id="subj-h"><span className="sec-ic" aria-hidden="true" {...raw(BOOKS_IC)} />Moje przedmioty</h2><span className="note-s">{SUBJ_NOTE}</span><span className="fold-ar" aria-hidden="true">›</span></summary>
    <div className="subj-grid my-subj" data-sort="subj">{myTiles().map(({ s, c }) => { if (s) { const m = mastery(s.id, s.dzialy.flatMap(skillsOf)); const f = memSubject(s.id as any);
      const pct = m.pct != null ? Math.round((m.pct + f.pct) / 2) : f.pct; const e = upcoming(s.id)[0];
      return <button key={s.id} className="subj sq ms" data-act="subj" data-v={s.id} data-sort-id={s.id} style={{ '--c': `var(--c-${s.id})`, '--cs': `var(--cs-${s.id})` }} aria-label={`${s.name}, opanowanie ${pct}%${e ? `, sprawdzian ${shortDate(e.date)}` : ''}`}>
        <span className="ms-top"><img className="ms-art" src={art[SUBJECTS.indexOf(s)]} alt="" draggable={false}/><ExamBadge subj={s.id} /></span><b>{s.name}</b>
        <span className="ms-bar" aria-hidden="true"><i style={{ width: `${Math.max(3, pct)}%` }} /></span><span className="ms-pct">{`Opanowanie: ${pct}%`}</span></button>; }
      const f = memSubject(c!.id as any); return <button key={c!.id} className="subj sq ms ms-c" style={{ '--c': 'var(--ink)', '--cs': 'var(--ink-soft)' }} data-act="csubj" data-v={c!.id} data-sort-id={c!.id} aria-label={`${c!.name}, opanowanie ${f.pct}%`}>
        <span className="ms-top"><img className="ms-art" src={art[6]} alt="" draggable={false}/></span><b>{c!.name}</b>
        <span className="ms-bar" aria-hidden="true"><i style={{ width: `${Math.max(3, f.pct)}%` }} /></span><span className="ms-pct">{`${c!.materials.length} ${plural(c!.materials.length, 'materiał', 'materiały', 'materiałów')} · ${f.total} fiszek`}</span></button>; })}</div><OtherSubjects /></details>;
}
function OtherSubjects() {
  const ks = otherSubjects(); if (!ks.length) return null;
  return <><h3 className="ps-oh">Inne przedmioty z planu</h3><div className="subj-grid ps-grid" data-sort="psubj">{ks.map(k => <button key={k} className="subj sq ps" data-act="psubj" data-v={k} data-sort-id={k} aria-label={`${PSUBJ[k].name}: ${psMeta(k)}`}>{planArt[k]?<img className="ps-art" src={planArt[k]} alt="" draggable={false}/>:<span className="ps-ic" aria-hidden="true" {...raw(ico(PSUBJ[k].icon, 24))} />}<span className="ps-t"><b>{PSUBJ[k].name}</b><small>{psMeta(k)}</small><ExamBadge subj={'p:' + k} /></span></button>)}</div></>;
}
function PSubjectView() {
  const k = PSID, p = PSUBJ[k]; if (!p || p.subj) return <Hub />;
  const sid = 'p:' + k, nt = psNotes(k);
  return <><section className="hello"><span className="eyebrow">Przedmiot z planu lekcji</span><h1 className="ps-h"><span className="ps-ic" aria-hidden="true" {...raw(ico(p.icon, 30))} />{p.name}</h1><p className="lead">{psLead(k)}</p></section>
    <Exams subj={sid} />
    <details className="card ln-card fold-c" data-home-fold="subj-ln" aria-label="Notatki z lekcji" open={homeOpen('subj-ln')} {...raw(lnSubjHtml(sid))} />
    {nt.length ? <section className="card stack ps-notes"><h2 className="sec-h">Karteczki przy lekcjach</h2><ul className="ps-nl">{nt.map(([d, l]) => <li key={lessonKey(d, l)}><small>{`${DAYS[d]}, lekcja ${l[0]}.`}</small><span>{LNOTES[lessonKey(d, l)]}</span></li>)}</ul></section> : null}</>;
}
function GamesPanel() {
  return <Fold k="mem-games" title="🎮 Gry" note="Nauka przez zabawę" cls="games-panel"><div className="ent-row"><GameButtons /></div>
    <Ogarniacz>
      <p className="note-s">Wybierz przedmiot i znajdź grę z działu, który ćwiczysz.</p>
      <SubjectChoices games/>
    </Ogarniacz>
    <div className="gtop" {...raw(gamesTopHtml())} /></Fold>;
}
let FSEQ = 0;
function ExForm({ where, subj, date, kind }: { where: string; subj: string; date: string; kind: 'test' | 'hw' }) {
  const s = subjOf(subj), hw = kind === 'hw', q = FSEQ;
  return <div className="ex-form">{where === 'cal' ? <><label className="ex-l" htmlFor="ex-kind">Co dodajesz</label><select key={'k' + q} id="ex-kind" defaultValue={hw ? 'hw' : 'test'}><option value="test">Sprawdzian (czerwony !)</option><option value="hw">Praca domowa (pomarańczowy domek)</option></select>
      <label className="ex-l" htmlFor="ex-subj">Przedmiot</label><select key={'s' + q} id="ex-subj" defaultValue={subj}>{planSubjects().map(id => <option key={id} value={id}>{`${subjOf(id) ? subjOf(id)!.icon + ' ' : ''}${sInfo(id).name}`}</option>)}</select></> : null}
    <label className="ex-l" htmlFor="ex-date">{hw ? 'Na kiedy' : 'Data sprawdzianu'}</label><input key={'d' + q} type="date" id="ex-date" defaultValue={date} min={hw ? undefined : todayYmd()} />
    {s ? <><label className="ex-l" htmlFor="ex-dz">{hw ? 'Dział (opcjonalnie)' : 'Z czego'}</label><select key={'z' + q} id="ex-dz"><option value="">{`— ${hw ? 'bez działu' : 'cały przedmiot / inne'} —`}</option>{s.dzialy.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select></> : null}
    <label className="ex-l" htmlFor="ex-note">{hw ? 'Co zadane' : 'Notatka (opcjonalnie)'}</label><input key={'n' + q} id="ex-note" maxLength={120} placeholder={hw ? 'np. ćwiczenia str. 23, zad. 4' : 'np. str. 60–77, kartkówka, grupa A'} />
    {EXMSG ? <p className="warn" {...raw(EXMSG)} /> : null}<div className="row"><button className="primary" data-act="ex-save">{hw ? 'Zapisz pracę domową' : 'Zapisz sprawdzian'}</button><button className="ghost" data-act="ex-cancel">Anuluj</button></div></div>;
}
const CAL_MN = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'];
const parseYmd = (k: string) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (k: string, n: number) => { const d = parseYmd(k); d.setDate(d.getDate() + n); return ymd(d); };
/** poniedziałek tygodnia, w którym jest data */
const monOf = (k: string) => addDays(k, -((parseYmd(k).getDay() + 6) % 7));
const GEN_MN = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
/** dzień wolny od szkoły: święto, przerwa albo własny (ferie, dzień dyrektorski) – z dodawaniem zakresu */
function CalOff({ k }: { k: string }) {
  const off = dayOff(k);
  if (CAL.off) return <div className="cal-off-ed"><label className="ex-l" htmlFor="off-name">Dzień wolny od szkoły – nazwa</label><input id="off-name" maxLength={40} defaultValue={OWN[k] || 'Ferie zimowe'} />
    <label className="ex-l" htmlFor="off-to">Do dnia (włącznie)</label><input type="date" id="off-to" defaultValue={k} min={k} />
    <div className="row"><button className="primary" data-act="off-save" data-v={k}>Zapisz dzień wolny</button><button className="ghost" data-act="off-cancel">Anuluj</button></div></div>;
  return <div className="row cal-off">{off ? <p className={'cal-offi ' + off.kind}><b>{off.kind === 'holiday' ? '🎉 Święto' : off.kind === 'weekend' ? '🛋️ Weekend' : off.kind === 'break' ? '🏡 Wolne od szkoły' : '🏡 Dzień wolny'}</b>{off.kind === 'weekend' ? ' – bez lekcji' : ': ' + off.name}</p> : null}
    {SCHOOL[k] ? <p className="cal-offi school"><b>📚 Dzień nauki</b>: rodzic zmienił ten dzień na dzień z lekcjami</p> : null}
    {OWN[k] ? <button className="ghost" data-act="off-del" data-v={k}>Usuń dzień wolny</button> : off?.kind === 'weekend' ? null : <button className="ghost" data-act="off-open">{off ? '＋ Własny opis' : '🏡 Oznacz jako wolny'}</button>}
    {SCHOOL[k] ? <button className="ghost" data-act="off-school-del" data-v={k}>Przywróć wolne</button> : off && off.kind !== 'holiday' && offWithoutSchool(k) ? <button className="ghost" data-act="off-school" data-v={k}>📚 U nas są lekcje</button> : null}</div>;
}
/** karteczki wybranego dnia (te same, co „Karteczki na dziś” na stronie Dzisiaj, gdy nadejdzie ten dzień): kilka na dzień, z przedmiotem i kolorem */
function CalNoteEd({ k, day }: { k: string; day: string }) {
  const v = LNOTES[k] || '';
  return <div className={'lnote-ed tn-ed cal-note-ed nc-' + noteColor(k)}><label className="lnote-l" htmlFor="cal-note-in">{`${v ? 'Karteczka' : 'Nowa karteczka'} na ${shortDate(day)}`}</label>
    <textarea id="cal-note-in" className="lnote-in" rows={3} maxLength={300} placeholder="np. strój na wycieczkę, 20 zł na teatr, oddać książkę do biblioteki" defaultValue={v} />
    <div className="nmeta" {...raw(noteMetaHtml(k, 'cnote'))} />
    <div className="row"><button className="primary" data-act="cnote-save" data-v={k}>Zapisz</button>{v ? <button className="soft" data-act="cnote-del" data-v={k}>Usuń</button> : null}<button className="ghost" data-act="cnote-cancel">Anuluj</button></div></div>;
}
function CalNotes({ k }: { k: string }) {
  const keys = dayNoteKeys(k), ed = CAL.note && CAL.note.startsWith('info-' + k) ? CAL.note : '';
  return <>{keys.map(key => key === ed ? <CalNoteEd key={key} k={key} day={k} /> : <button key={key} className={'lnote cal-note nc-' + noteColor(key)} data-act="cnote" data-v={key} aria-label={`Karteczka${noteSubj(key) ? ' – ' + noteSubj(key) : ''}: ${LNOTES[key]}. Dotknij, aby zmienić`}>{noteSubj(key) ? <small className="nsub">{noteSubj(key)}</small> : null}{LNOTES[key]}</button>)}
    {ed && !LNOTES[ed] ? <CalNoteEd k={ed} day={k} /> : null}</>;
}
const SHORT: Record<string, string> = { mat: 'Mat.', his: 'Hist.', prz: 'Przyr.', ang: 'Ang.', pol: 'Pol.', wf: 'W-F', muz: 'Muz.', pla: 'Plast.', inf: 'Inf.', rel: 'Rel.', zpt: 'ZPT', zdr: 'Zdr.', wyc: 'Wych.', jud: 'Judo' };
const shortName = (k: string) => SHORT[k] || (PSUBJ[k]?.name.length > 6 ? PSUBJ[k].name.slice(0, 5) + '.' : PSUBJ[k]?.name || k);
/** tydzień Pn–Pt: lekcje z planu + sprawdziany, prace domowe i karteczki z tych dni */
function CalWeek({ all, t }: { all: Exam[]; t: string }) {
  const mon = monOf(CAL.sel || t);
  return <div className="cal-wk">{DAYS_SHORT.map((dn, di) => {
    const k = addDays(mon, di), ex = all.filter(e => e.date === k), d = parseYmd(k), notes = dayNoteKeys(k);
    const off = dayOff(k);
    return <div key={k} className={'cal-wc' + (k === t ? ' today' : '') + (k === CAL.sel ? ' sel' : '') + (off ? ' off ' + off.kind : '')}>
      <button className="cal-wh" data-act="cal-day" data-v={k} aria-label={`${DAYS[di]} ${d.getDate()} ${GEN_MN[d.getMonth()]}${off ? ', wolne: ' + off.name : ''}`}><small>{dn}</small><b>{d.getDate()}</b>
        <span className="cal-marks">{ex.some(e => e.kind !== 'hw') ? <span className="cal-bang">!</span> : null}{ex.some(e => e.kind === 'hw' && !e.done) ? <span className="cal-bang hw" {...raw(HW_IC)} /> : null}{notes.length ? <span className={'cal-nt nc-' + noteColor(notes[0])} aria-hidden="true" /> : null}</span></button>
      {notes.map(n => <button key={n} className={'cal-wn nc-' + noteColor(n)} data-act="cal-day" data-v={k} aria-label={`Karteczka${noteSubj(n) ? ' – ' + noteSubj(n) : ''}: ${LNOTES[n]}`}>{noteSubj(n) ? <b>{shortName(NMETA[n]!.s!) + ' '}</b> : null}{LNOTES[n]}</button>)}
      {off ? <small className={'cal-woff ' + off.kind}>{off.name}</small> : null}
      {(off ? [] : PLAN[di]).map(l => { const p = PSUBJ[l[1]]; if (!p) return null; const sid = exSubjId(l[1]), mine = ex.filter(e => e.subj === sid);
        const test = mine.some(e => e.kind !== 'hw'), hw = mine.find(e => e.kind === 'hw');
        return <button key={l[0] + l[1]} className={'cal-wl' + (p.subj ? ' on' : '') + (test ? ' ex' : '')} style={p.subj ? { '--c': `var(--c-${p.subj})`, '--cs': `var(--cs-${p.subj})` } : undefined}
          data-act="cal-les" data-v={k} data-s={sid} aria-label={`${l[0]}. lekcja, ${HOURS[l[0]]}: ${p.name}${test ? ', sprawdzian' : ''}${hw ? (hw.done ? ', praca domowa zrobiona' : ', praca domowa') : ''}. Dotknij, aby dodać sprawdzian albo pracę domową`}>
          <span>{shortName(l[1])}</span>{test ? <b className="cal-bang">!</b> : hw ? <b className={'cal-bang hw' + (hw.done ? ' done' : '')} {...raw(hw.done ? HW_OK : HW_IC)} /> : null}</button>; })}
      {!PLAN[di].length && !off ? <small className="cal-wfree">wolne</small> : null}
    </div>; })}</div>;
}
function Calendar() {
  const first = new Date(CAL.y, CAL.m, 1), lead = (first.getDay() + 6) % 7, dim = new Date(CAL.y, CAL.m + 1, 0).getDate(), all = loadExams(), t = todayYmd();
  const cells: any[] = []; for (let i = 0; i < lead; i++) cells.push(<span key={'e' + i} className="cal-c empty" />);
  for (let d = 1; d <= dim; d++) { const k = ymd(new Date(CAL.y, CAL.m, d)), ex = all.filter(e => e.date === k), notes = dayNoteKeys(k);
    const tests = ex.filter(e => e.kind !== 'hw'), hwP = ex.filter(e => e.kind === 'hw' && !e.done), hwD = ex.filter(e => e.kind === 'hw' && e.done);
    const desc = [tests.length ? 'sprawdzian: ' + tests.map(e => sInfo(e.subj).name).join(', ') : '', hwP.length ? 'praca domowa: ' + hwP.map(e => sInfo(e.subj).name).join(', ') : '', hwD.length ? 'zrobione: ' + hwD.map(e => sInfo(e.subj).name).join(', ') : '', notes.length ? (notes.length > 1 ? 'karteczki: ' : 'karteczka: ') + notes.map(n => LNOTES[n]).join(', ') : ''].filter(Boolean).join('; ');
    const off = dayOff(k);
    cells.push(<button key={k} className={`cal-c${tests.length ? ' ex' : hwP.length ? ' hw' : hwD.length ? ' hwd' : ''}${off ? ' off ' + off.kind : ''}${k === t ? ' today' : ''}${k === CAL.sel ? ' sel' : ''}`} data-act="cal-day" data-v={k} aria-label={`${d} ${GEN_MN[CAL.m]}${off ? ', wolne: ' + off.name : ''}${desc ? ', ' + desc : ''}`}><b>{d}</b>{ex.length ? <span className="cal-ex">{ex.map(e => <i key={e.id} {...raw(sInfo(e.subj).icon)} />)}</span> : null}<span className="cal-marks">{tests.length ? <span className="cal-bang">!</span> : null}{hwP.length ? <span className="cal-bang hw" {...raw(HW_IC)} /> : null}{hwD.length && !hwP.length ? <span className="cal-bang hw done" {...raw(HW_OK)} /> : null}</span>{notes.length ? <span className={'cal-nt nc-' + noteColor(notes[0])} aria-hidden="true" /> : null}</button>); }
  const dayList = CAL.sel ? all.filter(e => e.date === CAL.sel) : [];
  const formOpen = EXF && EXF.where === 'cal';
  const soon = [...upcoming(), ...hwPending()].sort((x, y) => x.date.localeCompare(y.date)).slice(0, 6);
  const wk = CAL.mode === 'w', mon = monOf(CAL.sel || t), fri = parseYmd(addDays(mon, 4)), mo = parseYmd(mon);
  const title = wk ? `${mo.getDate()}${mo.getMonth() !== fri.getMonth() ? ' ' + GEN_MN[mo.getMonth()].slice(0, 3) : ''}–${fri.getDate()} ${GEN_MN[fri.getMonth()].slice(0, 3)}${fri.getFullYear() !== new Date().getFullYear() ? ' ' + fri.getFullYear() : ''}` : `${CAL_MN[CAL.m]} ${CAL.y}`;
  const sj = CAL.subj || SUBJ.id, sjName = CAL.subj ? sInfo(CAL.subj).name : '';
  return <><div className="scrim" data-act="cal-close" /><div className="cal" role="dialog" aria-label="Kalendarz: sprawdziany, prace domowe i karteczki">
    <div className="cal-top"><button className="soft" data-act="cal-m" data-v="-1" aria-label={wk ? 'Poprzedni tydzień' : 'Poprzedni miesiąc'}>‹</button><b>{title}</b><button className="soft" data-act="cal-m" data-v="1" aria-label={wk ? 'Następny tydzień' : 'Następny miesiąc'}>›</button><button className="soft" data-act="cal-close" aria-label="Zamknij">✕</button></div>
    <div className="seg cal-mode" role="group" aria-label="Widok kalendarza"><button className={wk ? 'on' : ''} data-act="cal-mode" data-v="w" aria-pressed={String(wk)}>Tydzień</button><button className={wk ? '' : 'on'} data-act="cal-mode" data-v="m" aria-pressed={String(!wk)}>Miesiąc</button>{CAL.sel !== t ? <button data-act="cal-today">Dziś</button> : null}</div>
    {wk ? <CalWeek all={all} t={t} /> : <div className="cal-g">{['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb', 'Nd'].map((d, i) => <span key={d} className={'cal-w' + (i > 4 ? ' we' : '')} title={i > 4 ? 'weekend' : undefined}>{d}</span>)}{cells}</div>}
    <p className="cal-key"><span><b className="ex-i">!</b> sprawdzian</span><span><b className="ex-i hw" {...raw(HW_IC)} /> praca domowa</span><span><b className="ex-i hw done" {...raw(HW_OK)} /> zrobione</span><span><span className="cal-nt key" aria-hidden="true" /> karteczka</span></p>
    <div className="cal-day">{CAL.sel ? <><div className="cal-dh"><h3>{shortDate(CAL.sel)}</h3><button className="primary cal-hub" data-act="hub-day" data-v={CAL.sel}>🏠 Zobacz cały dzień</button></div><CalOff k={CAL.sel} /><CalNotes k={CAL.sel} />{lnOn(CAL.sel).length ? <div className="cal-ln"><b>📘 Notatki z lekcji</b><ol className="ln-l" {...raw(lnOn(CAL.sel).map(n => lnRow(n, true)).join(''))} /></div> : null}{dayList.length ? dayList.map(e => <ExRow key={e.id} e={e} withSubj={true} />) : <p className="note">Brak sprawdzianów i prac domowych.</p>}<CalMemory ymd={CAL.sel} />
      {formOpen ? <ExForm where="cal" subj={EXF!.subj} date={EXF!.date || CAL.sel} kind={EXF!.kind} /> : <>{sjName ? <p className="cal-for">{`Lekcja: ${sjName}`}</p> : null}<div className="row cal-add"><button className="primary" data-act="ex-open" data-s={sj} data-d={CAL.sel} data-w="cal" data-k="test" disabled={!(CAL.sel >= t)}>＋ Sprawdzian</button><button className="primary hw" data-act="ex-open" data-s={sj} data-d={CAL.sel} data-w="cal" data-k="hw">＋ Praca domowa</button>{CAL.note ? null : <button className="soft cal-nb" data-act="cnote"><span className="cal-nb-ic" aria-hidden="true" />＋ Karteczka</button>}</div></>}</> : null}</div>
    {soon.length ? <div className="cal-next"><h3>Najbliższe</h3>{soon.map(e => <ExRow key={e.id} e={e} withSubj={true} />)}</div> : null}</div></>;
}
/** dni wolne od szkoły – ustawienia rodzica: województwo (ferie), kalendarz MEN, własne dni wolne i dni nauki mimo przerwy */
const fmtD = (k: string) => { const [y, m, d] = k.split('-'); return `${+d}.${m}.${y}`; };
const fmtR = (a: string, b: string) => a === b ? fmtD(a) : `${fmtD(a)} – ${fmtD(b)}`;
function OffSettings() {
  const own = ranges(OWN), sch = ranges(SCHOOL), fer = OFFCFG.voiv ? ferieOf(OFFCFG.voiv) : [];
  return <><p className="note">Dla rodzica. Soboty i niedziele są wolne od lekcji i oznaczone jako weekend. Kalendarz sam zaznacza też święta państwowe, przerwy świąteczne i wakacje według MEN, a po wybraniu województwa także ferie zimowe. Szkoły prywatne i specjalne często mają inne terminy – tutaj wszystko zmienisz. Święta państwowe zostają zawsze.</p>
    <label className="ex-l" htmlFor="off-voiv">Województwo – ferie zimowe</label>
    <select id="off-voiv" className="off-sel" defaultValue={OFFCFG.voiv}><option value="">— bez ferii z kalendarza MEN —</option>{VOIVS.map(v => <option key={v} value={v}>{v}</option>)}</select>
    {fer.length ? <p className="note-s">{`Ferie zimowe: ${fer.map(([a, b]) => fmtR(a, b)).join(' · ')}`}</p> : null}
    <label className="off-chk"><input type="checkbox" id="off-men" defaultChecked={OFFCFG.men} /><span>Przerwy świąteczne (zimowa i wiosenna) oraz wakacje według kalendarza MEN</span></label>
    <h4 className="off-h">Własne dni wolne</h4>
    {own.length ? <div className="off-list">{own.map(([a, b, n]) => <div className="off-r" key={a}><span><b>{n}</b><small>{fmtR(a, b)}</small></span><button className="ghost" data-act="off-rdel" data-v={a} data-to={b} aria-label={`Usuń: ${n}, ${fmtR(a, b)}`}>Usuń</button></div>)}</div> : <p className="note-s">Brak – np. ferie w szkole prywatnej, dni dyrektorskie, wycieczki.</p>}
    <div className="off-form"><label className="ex-l" htmlFor="offs-n">Nazwa</label><input id="offs-n" maxLength={40} placeholder="np. Dzień dyrektorski" />
      <div className="off-dates"><span><label className="ex-l" htmlFor="offs-a">Od</label><input type="date" id="offs-a" /></span><span><label className="ex-l" htmlFor="offs-b">Do (włącznie)</label><input type="date" id="offs-b" /></span></div>
      <button className="primary" data-act="off-add">＋ Dodaj dni wolne</button></div>
    <h4 className="off-h">Dni z lekcjami mimo przerwy lub ferii</h4>
    {sch.length ? <div className="off-list">{sch.map(([a, b]) => <div className="off-r" key={a}><span><b>Dni nauki</b><small>{fmtR(a, b)}</small></span><button className="ghost" data-act="sch-rdel" data-v={a} data-to={b} aria-label={`Przywróć wolne: ${fmtR(a, b)}`}>Przywróć wolne</button></div>)}</div> : <p className="note-s">Brak. Gdy szkoła ma lekcje w czasie przerwy lub ferii z kalendarza, dodaj te dni tutaj.</p>}
    <div className="off-form"><div className="off-dates"><span><label className="ex-l" htmlFor="sch-a">Od</label><input type="date" id="sch-a" /></span><span><label className="ex-l" htmlFor="sch-b">Do (włącznie)</label><input type="date" id="sch-b" /></span></div>
      <button className="soft" data-act="sch-add">📚 Dodaj dni z lekcjami</button></div>{OFFMSG ? <p className="okmsg">{OFFMSG}</p> : null}</>;
}
let OFFMSG = '';
/** historia z ostatnich 7 dni: co dodane i co zrobione; plik tekstowy do zapisania lub wysłania */
function HistView() {
  const ev = histWeek(); const days: [string, typeof ev][] = [];
  for (const e of ev.slice(0, 120)) { const d = hDay(e.d); const last = days[days.length - 1]; if (last && last[0] === d) last[1].push(e); else days.push([d, [e]]); }
  return <><p className="note">Co było dodane i co zrobione w ostatnim tygodniu: sprawdziany, prace domowe, karteczki, notatki, ćwiczenia i gry. Starsze wpisy znikają same; historia jest też w kopii zapasowej.</p>
    <div className="row"><button className="primary" data-act="hist-file" disabled={!ev.length}>📄 Zapisz plik historii</button></div>
    {days.length ? days.map(([d, l]) => <div key={d} className="hist-d"><h4>{cap(shortDate(d)) + (d === todayYmd() ? ' · dziś' : '')}</h4><ul className="hist-l">{l.map((e, i) => <li key={i}><span className="hist-ic" aria-hidden="true">{H_LABEL[e.k][0]}</span><span className="hist-t"><small>{`${hTime(e.d)} · ${H_LABEL[e.k][1]}`}</small>{e.t}</span></li>)}</ul></div>)
      : <p className="note-s">Na razie pusto – wpisy pojawią się, gdy coś dodasz albo poćwiczysz.</p>}</>;
}
function SetSec({ fold, ic, title, c, children }: { fold: string; ic: string; title: string; c?: string; children?: any }) {
  return <details data-fold={fold} className="stack set-sec" style={c ? { '--sc': `var(--c-${c})`, '--scs': `var(--cs-${c})` } : undefined}><summary className="set-h"><span className="set-ic" aria-hidden="true">{ic}</span>{title}</summary>{children}</details>;
}
const BkAct = ({ act, ic, t, s, main }: { act: string; ic: string; t: string; s: string; main?: boolean }) => <button className={'bk-act' + (main ? ' main' : '')} data-act={act}><span className="bk-ic" aria-hidden="true">{ic}</span><span className="bk-t"><b>{t}</b><small>{s}</small></span></button>;
function ReportSec() {
  const k = R_KINDS.find(x => x.id === REP.kind)!, to = repTo(), left = R_MAX - REP.text.length;
  return <SetSec fold="report" ic="📣" title="Zgłoś błąd lub pomysł" c="english">
    <p className="note">Znalazłeś błąd w aplikacji albo w zadaniu? Masz pomysł? Wybierz rodzaj, opisz i wyślij. Wiadomość nie zawiera imienia ucznia ani wyników – tylko Twój opis, wersję aplikacji i rodzaj telefonu.</p>
    <div className="seg rep-kinds" role="group" aria-label="Rodzaj zgłoszenia">{R_KINDS.map(x => <button key={x.id} className={REP.kind === x.id ? 'on' : ''} data-act="rep-kind" data-v={x.id} aria-pressed={String(REP.kind === x.id)}><span aria-hidden="true">{x.ic}</span>{' ' + x.name}</button>)}</div>
    {REP.kind === 'task' || REP.ref ? <label className="fld-s"><span className="lbl">{REP.kind === 'task' ? 'Które zadanie? (opisz je własnymi słowami)' : 'Dotyczy (opcjonalnie)'}</span><input key={'rr' + RSEQ} data-rp="ref" type="text" maxLength={120} autoComplete="off" defaultValue={REP.ref} placeholder="np. przypadki – zadanie z lekcji" /></label> : null}
    <label className="fld-s"><span className="lbl">{k.hint}</span><textarea key={'rt' + RSEQ} className="bk-in rep-in" data-rp="text" rows={5} maxLength={R_MAX} defaultValue={REP.text} placeholder="Napisz tutaj…" /></label>
    <small className="rep-left">{`Zostało znaków: ${left}`}</small>
    {REPORT_TO ? null : <label className="fld-s"><span className="lbl">Na jaki adres wysłać</span><input key={'rm' + RSEQ} data-rp="to" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" placeholder="imie@gmail.com" defaultValue={to} /></label>}
    <div className="row"><button className="primary" data-act="rep-send">✉ Wyślij zgłoszenie</button><button className="ghost" data-act="rep-copy">Kopiuj treść</button></div>
    {REPMSG ? <p className={REPMSG.t === 'ok' ? 'okmsg' : 'warn'} role="status">{REPMSG.m}</p> : null}
    <p className="note">Przycisk otwiera pocztę z gotową wiadomością. Zgłoszenie dochodzi dopiero po jej wysłaniu.</p>
  </SetSec>;
}
function Settings() {
  const cur = getLook(), mode = getMode();
  const tests = SUBJECTS.flatMap(s => s.dzialy.flatMap(d => (d.schoolTests || []).map(t => ({ s, d, t }))));
  return <><div className="scrim" data-act="settings-close" />
  <aside className="drawer" role="dialog" aria-label="Ustawienia">
    <div className="drawer-h"><b>Ustawienia</b><button className="soft" data-act="settings-close" aria-label="Zamknij">✕</button></div>
    {!syncOn()?<p className="note-s">{'Korzystasz z trybu lokalnego. Utwórz konto, aby korzystać z dostępnych funkcji synchronizacji konta.'}</p>:null}
    <Student />
    <SetSec fold="cards" ic="🗂️" title="Fiszki: import i eksport" c="przyroda"><MemSettings seq={RSEQ} /></SetSec>
    <SetSec fold="look" ic="🎨" title="Wygląd" c="hist"><p className="note">Wybierz tryb i wariant kolorystyczny – zmiana działa od razu i zostaje zapamiętana.</p>
      <div className="seg" role="group" aria-label="Tryb">{MODES.map(([m, n]) => <button key={m} className={mode === m ? 'on' : ''} data-act="mode" data-v={m} aria-pressed={String(mode === m)}>{n}</button>)}</div>
      <div className="lp-grid">{LOOKS.map(l => <button key={l.id} className={'lp' + (cur === l.id ? ' on' : '')} data-look={l.id} data-act="look" data-v={l.id} aria-pressed={String(cur === l.id)}>
        <span className="lp-prev"><span className="lp-bar" /><span className="lp-card"><i /><i /><em /></span></span>
        <b>{l.name + (cur === l.id ? ' ✓' : '')}</b><small>{l.desc}</small></button>)}</div></SetSec>
    <SetSec fold="materials" ic="📚" title="Materiały w aplikacji" c="english"><p className="note">Zakres materiałów i działów, które już są – zanim dodasz nowe zdjęcia, sprawdź tu, żeby się nie dublowały.</p>
      {SUBJECTS.map(s => <div className="mat" key={s.id}><b>{`${s.icon} ${s.name}`}</b>{s.book ? <p className="note">{s.book}</p> : null}<ul>{s.dzialy.map(d => <li key={d.id}><span>{d.name}{d.pages ? <>{' '}<small>{`(${d.pages})`}</small></> : null}</span><small>{`${d.lessons.length > 1 ? d.lessons.length + ' lekcji · ' : ''}${skillsOf(d).length} umiej.${d.tentative ? ' · ⚠ wstępne' : ''}`}</small></li>)}</ul></div>)}<CustomMaterials /></SetSec>
    <SetSec fold="archive" ic="🗂" title="Prywatne archiwum zdjęć"><button className="primary" data-act="archive">Otwórz archiwum</button></SetSec>
    <SetSec fold="tests" ic="📝" title="Sprawdziany powtórkowe" c="hist">
      <p className="note">Stuknij sprawdzian, żeby go poćwiczyć. 🖨 drukuje czysty arkusz do poprawy (bez odpowiedzi ucznia) albo wariant z innymi pytaniami – z kluczem odpowiedzi na końcu.</p>
      <div className="my-w" dangerouslySetInnerHTML={{ __html: myFormHtml() }} />
      {tests.length ? tests.map(({ s, d, t }) => <div className="mat-tw" key={t.id}><button className="mat-t" data-act="settings-test" data-s={s.id} data-d={d.id}><span>{`${s.icon} `}<b>{t.title}</b><small>{`${new Date(t.date).toLocaleDateString('pl-PL')} · ${t.info}`}</small></span></button>
        <div className="row mat-pr">{printBtns(t).map(([v, n]) => <button key={v} className="soft" data-act="print" data-t={t.id} data-v={v}>{n}</button>)}<button className="soft" data-act="key" data-t={t.id} data-v="orig">🔑 Odpowiedzi</button>{t.id.startsWith('my-') ? <button className="soft" data-act="my-del" data-t={t.id}>🗑</button> : null}</div></div>) : <p className="note">Jeszcze żadnego.</p>}</SetSec>
    <SetSec fold="syncbk" ic="🔄" title="Synchronizacja i kopia zapasowa" c="math">
      <details data-fold="send" className="stack set-sub"><summary className="set-sub-h"><span aria-hidden="true">✉️</span>Wyślij wyniki rodzicowi</summary><SendBody /></details>
      <details data-fold="hist" className="stack set-sub"><summary className="set-sub-h"><span aria-hidden="true">🕘</span>Historia aplikacji (7 dni)</summary><HistView /></details>
      <details data-fold="backup" className="stack set-sub"><summary className="set-sub-h"><span aria-hidden="true">💾</span>Kopia zapasowa postępów</summary>
        <p className="note">{`Wszystko zapisuje się samo na tym urządzeniu. Pełna kopia to jeden plik z całym profilem${lastBackup() ? ` · ostatnia: ${new Date(lastBackup()!).toLocaleDateString('pl-PL')}` : ''}.`}</p>
        <p className="bk-has"><b>Zawiera:</b>{` ${['postępy i historię', 'historię aplikacji z 7 dni', 'notatnik i dni wolne', 'ustawienia i wygląd', 'plan i karteczki', 'sprawdziany i prace domowe', 'fiszki', 'raport dla rodzica', ...(hasNativeArchive() ? ['zdjęcia sprawdzianów'] : [])].join(' · ')}.`}</p>
        <div className="bk-list">
          <BkAct main act="bk-share" ic="📤" t="Wyślij pełną kopię" s="E-mail lub komunikator – plik jako załącznik" />
          <BkAct act="bk-file" ic="💾" t="Zapisz kopię do pliku" s="Na tym urządzeniu (Pliki / Pobrane)" />
          <BkAct act="bk-pick" ic="📂" t="Wczytaj kopię z pliku" s="Zastępuje obecne dane – można cofnąć" />
          {hasPrev() ? <BkAct act="bk-undo" ic="↶" t="Cofnij wczytanie" s="Przywraca stan sprzed ostatniego wczytania" /> : null}
          <BkAct act="bk-xlsx" ic="📊" t="Postępy w tabelach" s="Arkusz .xlsx dla opiekuna – tylko do odczytu" />
        </div>
        <input type="file" id="bk-file" accept=".json,application/json,text/plain" hidden={true} />
        <p className="bk-warn">{`${hasNativeArchive() ? 'Archiwum zdjęć zablokowane Face ID – telefon poprosi o potwierdzenie. ' : 'Zdjęcia sprawdzianów są tylko w aplikacji na iPhonie – kopia z przeglądarki ich nie zawiera. '}Plik zawiera dane dziecka – wysyłaj go tylko sobie lub zaufanej osobie.`}</p>
        {BK ? <p className="okmsg">{BK}</p> : null}
        <div className="reset-box bk-reset">{RCONF ? <div className="confirm"><p>Wyczyścić wszystkie wyniki (bez matematyki)? Najpierw warto pobrać kopię.</p>{syncOn() ? <ParentConfirm label="Wyczyść wyniki" commit={() => act("resetok", document.body, true)} cancel={() => act("rconf-no", document.body)} /> : <><button className="primary danger" data-act="resetok">Tak, wyczyść</button><button className="ghost" data-act="rconf-no">Anuluj</button></>}</div> : <button className="soft" data-act="rconf">🗑 Wyczyść wyniki…</button>}</div>
        <div className="reset-box fr-box">{FRESET ? <div className="confirm fr-confirm" role="alertdialog" aria-labelledby="fr-h">
          <p id="fr-h"><b>⚠️ Ustawienia fabryczne</b></p>
          <p>{`Aplikacja wróci do stanu jak po instalacji. Znikną: postępy i historia, plan lekcji, karteczki, sprawdziany i prace domowe, fiszki, własne przedmioty, wygląd i imię ucznia${hasNativeArchive() ? ', a na iPhonie także archiwum zdjęć sprawdzianów i alarmy' : ''}. Tego nie da się cofnąć.`}</p>
          <p>Jeśli to urządzenie jest połączone z rodziną, zostanie odłączone – dane w chmurze zostają.</p>
          <p><b>Zapisać najpierw kopię wszystkiego do pliku?</b> Z kopii można później odtworzyć dane („Wczytaj kopię z pliku”).</p>
          <div className="row"><button className="primary" data-act="bk-file">💾 Zapisz kopię do pliku</button></div>
          {BK ? <p className="okmsg">{BK}</p> : null}{FRMSG ? <p className="warn">{FRMSG}</p> : null}
          <div className="row">{syncOn() ? <ParentConfirm label="Wyczyść wszystko" commit={() => act("freset-ok", document.body, true)} cancel={() => act("freset-no", document.body)} /> : <><button className="primary danger" data-act="freset-ok">🗑 Wyczyść wszystko</button><button className="ghost" data-act="freset-no">Anuluj</button></>}</div></div>
          : <button className="soft" data-act="freset">⚠️ Przywróć ustawienia fabryczne…</button>}</div></details>
      <Sync seq={RSEQ} />
    </SetSec>
    {!isViewer()?<SetSec fold="class" title={'Synchronizacja danych klasy'} ic="▦" c="math"><SmartScanner/></SetSec>:null}
    <SetSec fold="parent" title={'Kontrola rodzicielska'} ic="🔒" c="hist">
      <button className="soft" data-act="parent-games">{'Panel rodzica · kod web, limity i gry'}</button>
    </SetSec>
    <ReportSec />
    <p className="drawer-build">{document.getElementById('build')?.textContent || ''}</p>
  </aside></>;
}
/** widoki przepisane na React (pozostałe – dawne v*() z innerHTML, migracja ekran po ekranie) */
const REACT_VIEWS: Partial<Record<View, () => any>> = { home: () => <Home />, hub: () => <Hub />, plan: () => <PlanView />, progress: () => <Progress />, subject: () => <SubjectView />, dzial: () => <DzialView />, games: () => <AllGames />, run: () => <RunView />, result: () => <ResultView />, school: () => <SchoolView />, custom: () => <CustomView />, psubj: () => <PSubjectView />, memory: () => memoryReact(),
  adv: () => <AdvMap c={advCtx()} tab={ADVTAB} msg={ADVMSG} />, obw: () => <Obwod key={'obw' + OBWK} />, konst: () => <Konst key={'kst' + KSTK} />, gramma: () => <Gramma cityStart={cityStart} key={'gr' + GRK} parent={parentGames} onBack={() => parentGames ? (SETTINGS=true, go('home')) : go('games')} />, advp: () => <AdvPlanet c={advCtx()} id={ADVP} />, flagami: () => <FlagamiFrame onBack={() => go('games')} />,
  /* kontenery silników (gra, moduł matematyki) – wnętrze tworzy silnik, React go nie dotyka */
  game: () => { const host = GAME ? <GameView key={`${GAME.id}@${DZ.id}`} /> : null; return isAdv() ? <div className="adv adv-game">{host}</div> : host; }, math: () => <div id="embed-wrap"><div id="math-host" /></div> };

let parentGames = false, cityStart=false;
let RSEQ = 0, OBWK = 0, KSTK = 0, GRK = 0;
function render() {
  document.body.classList.toggle('ku-playing',['game','obw','konst','flagami'].includes(VIEW))
  const inSubj = VIEW !== 'home' && VIEW !== 'hub' && VIEW !== 'plan' && VIEW !== 'custom' && VIEW !== 'psubj' && VIEW !== 'progress' && VIEW !== 'memory' && VIEW !== 'games' && VIEW !== 'obw' && VIEW !== 'konst' && VIEW !== 'gramma' && VIEW !== 'flagami' && !(VIEW === 'game' && (GAME_FROM === 'games' || GAME_FROM === 'memory')) && !isAdv();
  if (isAdv()) document.documentElement.dataset.adv = '1'; else delete document.documentElement.dataset.adv;
  if (VIEW === 'obw') document.documentElement.dataset.obw = '1'; else delete document.documentElement.dataset.obw;
  if (inSubj) document.documentElement.dataset.subj = SUBJ.id; else delete document.documentElement.dataset.subj;
  const ROOT: View[] = ['home', 'hub', 'plan', 'progress', 'memory'];
  $('#back').hidden = VIEW==='gramma'||ROOT.includes(VIEW) && (VIEW !== 'memory' || ROOT.includes(MFROM));
  const now = new Date();
  showReact($('#brand'), isAdv() ? <><span className="ic" aria-hidden="true" {...raw(advEmblem(28, 'top'))} /> Misje</> : inSubj ? <><span className="ic" {...raw(SUBJ.icon)} />{` ${SUBJ.name} `}<small>kl. 4</small></> : <>KlasaUp 4</>);
  $('#brand-d').textContent = inSubj ? '' : `${WDAY[now.getDay()]}, ${now.getDate()} ${MONTH[now.getMonth()]}`;
  const tabOf: View = VIEW === 'home' ? 'home' : VIEW === 'plan' || VIEW === 'progress' || VIEW === 'hub' ? VIEW : 'memory';
  document.querySelectorAll<HTMLElement>('#tabbar button').forEach(b => { const on = b.dataset.v === tabOf; b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  const V: Record<View, () => string> = { home: () => '', hub: vHub, subject: vSubject, dzial: vDzial, run: vRun, result: vResult, school: vSchool, progress: vProgress, math: vMath, game: () => isAdv() ? `<div class="adv adv-game"><div id="game-root"></div></div>` : `<div id="game-root"></div>`, adv: () => vAdvMap(advCtx(), ADVTAB, ADVMSG), obw: () => '', konst: () => '', gramma: () => '', flagami: () => '', advp: () => vAdvPlanet(advCtx(), ADVP), memory: vMemory, games: vAllGames, plan: vPlanView, custom: vCustomView, psubj: vPSubject };
  RSEQ++;
  const RVn = REACT_VIEWS[VIEW]?.() ?? null, RV = RVn != null;
  /* V3: każdy widok to komponent React (REACT_VIEWS); dawne funkcje v*() służą tylko jako wzorzec testu zgodności */
  const clock = VIEW==='flagami'?'flagami':VIEW==='obw'?'lab':VIEW==='konst'?'stars':isAdv()?'adventure':null;
  const specific = VIEW==='game'&&GAME ? gameClock(SUBJ.id,DZ.id,GAME.id) : null;
  const gameNode = specific ? <PlayGate key={specific} id={specific}>{RVn}</PlayGate> : RVn;
  showReact($('#main'), clock ? <PlayGate key={clock} id={clock}>{gameNode}</PlayGate> : gameNode);
  /* test zgodności: HTML dawnej funkcji widoku (wzorzec) – porównywany z DOM z React w E2E */
  (window as any).__klasaupParity = () => ({ view: VIEW, react: true, jsx: RV, legacy: V[VIEW]() });
  $('#main').classList.toggle('wide', VIEW === 'math');
  if (VIEW === 'math') mountMath(); else if (MATHMOD) { MATHMOD.dispose(); MATHMOD = null; }
  memVisible(VIEW === 'memory'); if (VIEW === 'memory') mountMemory();
  stopGames(); /* gry: komponent GameHost (React) – dawny mountGame nie jest już używany */
  renderCal();
  renderSettings();
  saveDraft();
  syncIdleCheck();
}
/** przedmiot, do którego należy bieżący dział – SUBJ mógł zostać z innego ekranu (Math Adventure, przełączanie gier) */
function syncSubj() { if (DZ && !SUBJ.dzialy.includes(DZ)) { const o = SUBJECTS.find(s => s.dzialy.includes(DZ)); if (o) SUBJ = o; } }
function go(v: View) { if(v!=='math') smartRun=undefined; CONFIRM = false; if (v === 'dzial' || v === 'run' || v === 'result' || v === 'school' || v === 'math') syncSubj(); VIEW = v; render(); scrollTo(0, 0); if (v === 'adv') advScroll(); }
/** zakładka w dolnym pasku: zawsze strona startowa zakładki – także z gry, treningu, sprawdzianu, misji czy sesji fiszek (rozpoczęte ćwiczenie zostaje w szkicu) */
function tabGo(v: View) {
  if(VIEW==='run'||VIEW==='school'){saveDraft();loadDraft()}
  if(v==='home'&&VIEW!=='home') {
    try{navigator.vibrate?.(8)}catch{}
  }
  SETTINGS = false; CAL.open = false; EXF = null; CONFIRM = false; ADVTAB = 'map';
  if (v === 'memory') { openMemory('learn'); MFROM = 'hub'; }
  go(v);
}
/** mapa misji: przewiń do bieżącej planety (start jest na dole, przy statku) */
function advScroll() { requestAnimationFrame(() => (document.querySelector('.adv-planet.cur') || document.querySelector('.adv-launch'))?.scrollIntoView({ block: 'center' })); }

function act(a: string, el: HTMLElement, confirmed = false) {
  if (RUN) RUN.warn = false;
  const v = el.dataset.v!, ns = el.dataset.ns != null ? +el.dataset.ns : -1;
  const vals = () => RUN!.vals[ns];
  if (a.startsWith('smart-')) {
    smartAction(a.slice(6),v,render,(id,session)=>{
      SUBJ=SUBJECTS.find(s=>s.dzialy.some(d=>d.id===id))!;
      DZ=SUBJ.dzialy.find(d=>d.id===id)!;
      if(SUBJ.id==='math'&&!session.topics[0].startsWith('focus-')){smartRun=session;go('math');}
      else {
        const skills=[...skillsOf(DZ),...focusFor(DZ.id)].filter(t=>session.topics.includes(t.id));
        CONFIRM=false;
        startRun(session.mode==='learn'?'train':'test',session.title+' · '+DZ.name,skills,session.n,session.mode==='scan'?1:undefined,session.mode);
      }
    },returnSmart);
    return;
  }
  if (syncAct(a, el)) return;
  if (memAct(a, el)) return;
  switch (a) {
    case 'mission-today': {
      try{const o=JSON.parse(sessionStorage.getItem(HOME_FOLD)||'{}');o['smart-learning']=true;sessionStorage.setItem(HOME_FOLD,JSON.stringify(o))}catch{}
      tabGo('memory')
      const panel=document.querySelector<HTMLDetailsElement>('.learn-fold')
      if(panel){panel.open=true;smartAction('closed','',render,()=>{},returnSmart);const d=document.querySelector<HTMLDetailsElement>('.learn-fold');if(d)d.open=true}
      break
    }
    case 'home': tabGo('home'); break;
    case 'home-go': if (v === 'memory') { try { const o = JSON.parse(sessionStorage.getItem(HOME_FOLD) || '{}'); o['smart-learning'] = true; sessionStorage.setItem(HOME_FOLD, JSON.stringify(o)); } catch { /* */ } } tabGo(v as View); break;
    case 'open-city': SETTINGS=false;parentGames=false;cityStart=true;GRK++;go('gramma');break;
    case 'home-acc': openSyncPanel(); break;
    case 'go': if (el.closest('#tabbar')) { tabGo(v as View); break; } if (v === 'memory' && VIEW !== 'memory') MFROM = 'hub'; go(v as View); break;
    case 'pday': PDAY = +v; NEDIT = null; LOPEN = ''; render(); break;
    case 'les-open': LOPEN = LOPEN === v ? '' : v; if (!LOPEN && NEDIT === v) NEDIT = null; render(); break;
    case 'les-hw': { const d = el.dataset.d || todayYmd(), dt = parseYmd(d); CAL.open = true; CAL.mode = 'm'; CAL.y = dt.getFullYear(); CAL.m = dt.getMonth(); CAL.sel = d; CAL.subj = el.dataset.s || ''; CAL.note = ''; CAL.off = false;
      EXF = el.dataset.has ? null : { subj: el.dataset.s || SUBJ.id, date: d, where: 'cal', kind: 'hw' }; EXMSG = ''; renderCal(); break; }
    case 'lnote': NEDIT = v === 'new' ? newDayNoteKey(HUBDAY || todayYmd()) : NEDIT === v ? null : v; render(); if (NEDIT) { const t = document.getElementById('lnote-in') as HTMLTextAreaElement | null; if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } } break;
    case 'lnote-save': if (isDayNote(v) && !LNOTES[v]) { const t = ((document.getElementById('lnote-in') as HTMLTextAreaElement | null)?.value || '').trim(); if (t) logHist('note', `${shortDate(v.slice(5, 15))}: ${t.slice(0, 100)}`); }
      setNote(v, (document.getElementById('lnote-in') as HTMLTextAreaElement | null)?.value || '', isDayNote(v) ? readNoteMeta('lnote') : undefined); NEDIT = null; render(); break;
    case 'lnote-del': setNote(v, ''); NEDIT = null; render(); break;
    case 'lnote-cancel': NEDIT = null; render(); break;
    case 'welcome-hide': try { kv.setItem(WELCOME_KEY, 'hide'); } catch { /* */ } render(); break;
    case 'plan-shots': SETTINGS = true; renderSettings(); requestAnimationFrame(() => {
      const d = document.querySelector('#settings-root details[data-fold="plan"]') as HTMLDetailsElement | null; if (d) d.open = true;
      const sh = document.querySelector('#settings-root .pe-shots') as HTMLDetailsElement | null; if (sh) { sh.open = true; sh.scrollIntoView({ block: 'start' }); } }); break;
    case 'plan-setup': SETTINGS = true; renderSettings(); requestAnimationFrame(() => {
      const d = document.querySelector('#settings-root details[data-fold="plan"]') as HTMLElement | null; let x: HTMLElement | null = d;
      while (x) { if (x instanceof HTMLDetailsElement) x.open = true; x = x.parentElement; } d?.scrollIntoView({ block: 'start' }); }); break;
    case 'send-open': SETTINGS = true; SEND = { msg: '', copied: false, show: false }; RCONF = false; FRESET = false; renderSettings();
      requestAnimationFrame(() => { for (const f of ['syncbk', 'send']) { const d = document.querySelector(`#settings-root details[data-fold="${f}"]`) as HTMLDetailsElement | null; if (d) d.open = true; }
        document.querySelector('#settings-root details[data-fold="send"]')?.scrollIntoView({ block: 'start' }); }); break;
    case 'settings': SETTINGS = !SETTINGS; SEND = { msg: '', copied: false, show: false }; RCONF = false; FRESET = false; renderSettings(); break;
    case 'settings-close': SETTINGS = false; PRESET = false; PED = -1; render(); break;
    case 'ped': PED = +v; PRESET = false; renderSettings(); break;
    case 'pe-les-add': { const used = new Set(PLAN[PED].map(l => l[0])); const last = PLAN[PED].length ? PLAN[PED][PLAN[PED].length - 1][0] : 0;
      const free = [...Array(10).keys()].filter(k => !used.has(k)); const n = free.find(k => k > last) ?? free.find(k => k > 0) ?? last; PLAN[PED].push([n, 'pol', '', '']); savePlan(); render(); break; }
    case 'pe-les-del': PLAN[PED].splice(+v, 1); savePlan(); render(); break;
    case 'pe-ex-add': EXTRAS[PED].push(['', '']); savePlan(); render(); (document.querySelector(`[data-pe="ex"][data-i="${EXTRAS[PED].length - 1}"][data-f="0"]`) as HTMLInputElement)?.focus(); break;
    case 'pe-ex-del': EXTRAS[PED].splice(+v, 1); savePlan(); render(); break;
    case 'shot-del': delShot(v); renderSettings(); break;
    case 'shot-read': readPlanShots(); break;
    case 'imp-apply': applyImport(); break;
    case 'imp-cancel': IMP = null; renderSettings(); break;
    case 'pe-reset': PRESET = true; renderSettings(); break;
    case 'pe-reset-no': PRESET = false; renderSettings(); break;
    case 'pe-reset-ok': PRESET = false; resetPlan(); render(); break;
    case 'look': setLook(v); renderSettings(); break;
    case 'mode': setMode(v as Mode); renderSettings(); break;
    case 'hist-file': shareBlob(new Blob([histText(S.name)], { type: 'text/plain;charset=utf-8' }), `historia-klasaup-${todayYmd()}.txt`, 'Historia KlasaUp 4 (7 dni)', 'Historia aplikacji z ostatnich 7 dni'); break;
    case 'bk-xlsx': shareBlob(buildXlsx(), `postepy-${S.name.toLowerCase().replace(/[^a-z0-9ąćęłńóśźż]+/g, '-')}-${new Date().toISOString().slice(0, 10)}.xlsx`, `Postępy: ${S.name}`, smsText())
      .then(r => { BK = r === 'ok' ? 'Wysłano arkusz z postępami.' : r === 'cancel' ? '' : 'Pobrano arkusz z postępami (.xlsx) – otworzysz go w Excelu, Arkuszach Google lub LibreOffice.'; renderSettings(); }); break;
    case 'bk-share': BK = 'Tworzę kopię…'; renderSettings(); shareFile(`Kopia profilu: ${S.name}`, smsText()).then(x => { BK = x.r === 'cancel' ? '' : (x.r === 'ok' ? 'Wysłano pełną kopię' : 'Ten telefon nie umie wysłać pliku – pobrałem kopię') + (x.photos ? ` (ze zdjęciami: ${x.photos})` : '') + '. ' + x.note; renderSettings(); }); break;
    case 'bk-file': BK = 'Tworzę kopię…'; renderSettings(); download().then(m => { BK = m; renderSettings(); }); break;
    case 'bk-pick': (document.getElementById('bk-file') as HTMLInputElement).click(); break;
    case 'bk-undo': if (undoRestore()) location.reload(); break;
    case 'draft': resumeDraft(); break;
    case 'draft-del': clearDraft(); render(); break;
    case 'settings-test': SETTINGS = false; SUBJ = SUBJECTS.find(s => s.id === el.dataset.s)!; DZ = SUBJ.dzialy.find(d => d.id === el.dataset.d)!; go('dzial'); break;
    case 'back': if ((VIEW==='math' && smartRun)||((VIEW==='run'||VIEW==='result')&&RUN?.smart)) {returnSmart();break;} if (VIEW === 'obw' && obwBack()) break; go(VIEW === 'memory' ? MFROM : VIEW === 'game' ? GAME_FROM : PARENT[VIEW]); break;
    case 'subj': SUBJ = SUBJECTS.find(s => s.id === v)!; go(SUBJ.dzialy.length === 1 ? (DZ = SUBJ.dzialy[0], 'dzial') : 'subject'); break;
    case 'dzial': DZ = SUBJ.dzialy.find(d => d.id === v) || DZ; RUN = null; SCH = null;
      if (DZ.legacy && !DZ.schoolTests?.length) { MATH_CH = DZ.legacy.chapter; go('math'); } else go('dzial'); break;
    case 'dtrain': startRun('train', DZ.name, skillsOf(DZ), 10); break;
    case 'dtest': { const sk = playable(skillsOf(DZ)); startRun('test', `Próbny sprawdzian: ${DZ.name}`, sk, Math.min(15, Math.max(8, sk.length))); break; }
    case 'dweak': { const sk = skillsOf(DZ).filter(s => (acc(SUBJ.id, s.id) ?? 1) < 0.8); startRun('train', 'Słabe strony', sk.length ? sk : skillsOf(DZ), 10); break; }
    case 'quiz': { const l = DZ.lessons.find(x => x.id === v)!; startRun('test', `Kartkówka: ${l.name}`, l.skills, Math.min(8, Math.max(5, playable(l.skills).length * 2))); break; }
    case 'skill': { const s = skillsOf(DZ).find(x => x.id === v)!; startRun('train', s.name, [s], 8); break; }
    case 'fix': { const weak = [...new Set(RUN!.items.filter((_, i) => RUN!.res[i] && RUN!.res[i]!.pts < RUN!.res[i]!.max).map(it => it.skill))]; startRun('train', 'Poprawa', weak, Math.max(6, weak.length * 2)); break; }
    case 'math': MATH_CH = el.dataset.ch || ''; go('math'); break;
    case 'school': openSchool(el.dataset.t!, v); break;
    case 'scheck': gradeSchoolNow(); break;
    case 'pick': vals()[0] = +v; render(); break;
    case 'sort': vals()[+el.dataset.k!] = +v; render(); break;
    case 'ord': vals().push(+v); render(); break;
    case 'unord': vals().splice(+el.dataset.k!); render(); break;
    case 'hint': RUN!.hint[RUN!.i] = true; render(); break;
    case 'check': {
      const r = RUN!, it = r.items[r.i];
      if (isEmpty(it.q, r.vals[r.i])) { r.warn = true; render(); return; }
      const g = gradeQ(it.q, r.vals[r.i]); const msg = record(SUBJ.id, it.skill.id, g.pts / g.max, !r.fixedLevel);
      r.res[r.i] = { ...g, msg }; render(); break;
    }
    case 'next': { const r = RUN!; if (r.i + 1 >= r.n) { finish(); break; } r.i++; ensure(r.i); render(); scrollTo(0, 0); break; }
    case 'hand': { const r = RUN!; if (r.items.some((it, i) => isEmpty(it.q, r.vals[i]))) { CONFIRM = true; render(); } else finish(); break; }
    case 'handok': CONFIRM = false; finish(); break;
    case 'handno': CONFIRM = false; render(); break;
    case 'rconf': RCONF = true; renderSettings(); break;
    case 'freset': FRESET = true; FRMSG = ''; BK = ''; renderSettings(); break;
    case 'freset-no': FRESET = false; FRMSG = ''; renderSettings(); break;
    case 'freset-ok': if (syncOn() && !confirmed) break; FRMSG = 'Czyszczę…'; renderSettings(); factoryReset().then(err => { if (err) { FRMSG = err; renderSettings(); } else location.reload(); }); break;
    case 'rconf-no': RCONF = false; renderSettings(); break;
    case 'rep-kind': REP = { ...REP, kind: el.dataset.v as RKind }; REPMSG = null; renderSettings(); break;
    case 'rep-send': sendReport(); break;
    case 'rep-copy': { const t = rBody(REP, repCtx()); const done = (ok: boolean) => { REPMSG = ok ? { t: 'ok', m: 'Skopiowano – wklej w wiadomości.' } : { t: 'warn', m: 'Nie udało się skopiować – zaznacz tekst ręcznie.' }; renderSettings(); }; try { navigator.clipboard.writeText(t).then(() => done(true), () => done(false)); } catch { done(false); } break; }
    case 'smail': sendTo('mail'); break;
    case 'ssms': sendTo('sms'); break;
    case 'scopy': { const t = summaryText(); const done = (ok: boolean) => { SEND.copied = ok; SEND.show = !ok; renderSettings(); }; try { navigator.clipboard.writeText(t).then(() => done(true), () => done(false)); } catch { done(false); } break; }
    case 'resetok': if (syncOn() && !confirmed) break; CONFIRM = false; reset(); location.reload(); break;
    case 'obw': OBWK++; go('obw'); break;
    case 'flagami': if (flagamiOn) { SETTINGS=false; go('flagami'); } break;
    case 'konst': KSTK++; go('konst'); break;
    case 'signal': openSignal(); break;
    case 'chrono': openChrono(); break;
    case 'parent-games': case 'gramma': cityStart=false;SETTINGS=false; parentGames = a === 'parent-games'; GRK++; go('gramma'); break;
    case 'adv': ADVTAB = 'map'; ADVMSG = ''; SUBJ = MATH(); go('adv'); break;
    case 'adv-tab': ADVTAB = v; ADVMSG = ''; render(); if (v === 'map') advScroll(); break;
    case 'adv-planet': { const p = advPlanets(advCtx()).find(x => x.d.id === v); if (!p) break;
      if (!p.open) { ADVTAB = 'map'; ADVMSG = '🔒 Ta planeta jest jeszcze zamknięta. Zdobądź 1 gwiazdkę na poprzedniej planecie, żeby tu dolecieć.'; render(); break; }
      ADVP = v; ADVMSG = ''; go('advp'); break; }
    case 'adv-start': { if (ADVTAB !== 'map') { ADVTAB = 'map'; render(); advScroll(); break; } const n = nextMission(advCtx()); if (n) advLaunch(n.d, n.g, 'adv'); break; }
    case 'adv-game': { const d = MATH().dzialy.find(x => x.id === ADVP); const g = d?.games?.find(x => x.id === v); if (d && g) advLaunch(d, g, 'advp'); break; }
    case 'adv-boss': { const d = MATH().dzialy.find(x => x.id === ADVP); const g = d && bossDef(d); if (d && g) advLaunch(d, g, 'advp'); break; }
    case 'adv-final': { const c = advCtx(); if (!advPlanets(c).every(p => p.stars >= 1)) { ADVMSG = '🔒 Wielki finał otworzy się, gdy zdobędziesz choć 1 gwiazdkę na każdej planecie.'; render(); break; }
      advLaunch(MATH().dzialy[0], finalDef(MATH()), 'adv'); break; }
    case 'game': { const d = el.dataset.d ? SUBJ.dzialy.find(x => x.id === el.dataset.d) : DZ; if (d) DZ = d;
      GAME_FROM = VIEW === 'games' ? 'games' : 'subject'; GAME = DZ.games?.find(g => g.id === v) || null; if (GAME) go('game'); break; }
    case 'cs-add': { const r = addSubject((document.getElementById('cs-name') as HTMLInputElement | null)?.value || ''); CMSG = r.ok ? 'Dodano przedmiot – wybierz go w planie lekcji i dodaj materiały.' : r.error; CDEL = ''; memRefreshSubjects(); render(); break; }
    case 'cs-del': if (CDEL !== v) { CDEL = v; renderSettings(); break; } { const e = deleteSubject(v); CMSG = e || 'Usunięto przedmiot.'; CDEL = ''; memRefreshSubjects(); render(); } break;
    case 'cm-add': { const sid = el.dataset.s!; CMSG = addMaterial(sid, (document.getElementById('cm-title-' + sid) as HTMLInputElement | null)?.value || '', (document.getElementById('cm-text-' + sid) as HTMLTextAreaElement | null)?.value || '') || 'Dodano materiał.'; memRefreshSubjects(); render(); break; }
    case 'cm-del': deleteMaterial(el.dataset.s!, v); CMSG = 'Usunięto materiał.'; memRefreshSubjects(); render(); break;
    case 'csubj': CSUB = v; CMSG = ''; go('custom'); break;
    case 'psubj': PSID = v; EXF = null; go('psubj'); break;
    case 'game-go': { const [k, a, b, c] = v.split('|');
      if (k === 'ml' || k === 'ws') { obwOpen(k === 'ml' ? { c: a as Circ } : { w: a as Ws }); OBWK++; go('obw'); break; }
      const s = SUBJECTS.find(x => x.id === a), d = s?.dzialy.find(x => x.id === b), g = d?.games?.find(x => x.id === c);
      if (s && d && g) { SUBJ = s; DZ = d; GAME = g; GAME_FROM = 'memory'; go('game'); } break; }
    case 'games-open': GSUB = v; SUBJ = SUBJECTS.find(s => s.id === v) || SUBJ; go('games'); document.querySelector('.sg-sec')?.scrollIntoView({block:'start'}); break;
    case 'gsub': GSUB = GSUB === v ? '' : v; if (GSUB) SUBJ = SUBJECTS.find(s => s.id === v) || SUBJ; render(); if (GSUB) document.querySelector('.sg-sec')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); break;
    case 'cal': CAL.open = !CAL.open; if (CAL.open) { const d = new Date(); CAL.y = d.getFullYear(); CAL.m = d.getMonth(); CAL.sel = todayYmd(); CAL.subj = ''; CAL.note = ''; CAL.off = false; EXF = null; } renderCal(); break;
    case 'cal-close': CAL.open = false; EXF = null; renderCal(); render(); break;
    case 'cal-m': if (CAL.mode === 'w') { CAL.sel = addDays(monOf(CAL.sel || todayYmd()), 7 * +v); const d = parseYmd(CAL.sel); CAL.y = d.getFullYear(); CAL.m = d.getMonth(); CAL.subj = ''; CAL.note = ''; CAL.off = false; EXF = null; renderCal(); break; }
      CAL.m += +v; if (CAL.m < 0) { CAL.m = 11; CAL.y--; } if (CAL.m > 11) { CAL.m = 0; CAL.y++; } renderCal(); break;
    case 'cal-day': CAL.sel = v; CAL.subj = ''; CAL.note = ''; CAL.off = false; EXF = null; renderCal(); break;
    case 'cal-les': CAL.sel = v; CAL.subj = el.dataset.s || ''; CAL.note = ''; CAL.off = false; EXF = null; renderCal(); break;
    case 'cal-mode': CAL.mode = v === 'w' ? 'w' : 'm'; if (CAL.mode === 'm' && CAL.sel) { const d = parseYmd(CAL.sel); CAL.y = d.getFullYear(); CAL.m = d.getMonth(); } EXF = null; renderCal(); break;
    case 'cal-today': { CAL.sel = todayYmd(); const d = new Date(); CAL.y = d.getFullYear(); CAL.m = d.getMonth(); CAL.subj = ''; CAL.note = ''; CAL.off = false; EXF = null; renderCal(); break; }
    case 'cnote': CAL.note = v || newDayNoteKey(CAL.sel); EXF = null; renderCal(); { const x = document.getElementById('cal-note-in') as HTMLTextAreaElement | null; if (x) { x.focus(); x.setSelectionRange(x.value.length, x.value.length); } } break;
    case 'cnote-save': if (!LNOTES[v]) { const t = ((document.getElementById('cal-note-in') as HTMLTextAreaElement | null)?.value || '').trim(); if (t) logHist('note', `${shortDate(v.slice(5, 15))}: ${t.slice(0, 100)}`); }
      setNote(v, (document.getElementById('cal-note-in') as HTMLTextAreaElement | null)?.value || '', readNoteMeta('cnote')); CAL.note = ''; CAL.off = false; renderCal(); render(); break;
    case 'cnote-del': setNote(v, ''); CAL.note = ''; CAL.off = false; renderCal(); render(); break;
    case 'off-open': CAL.note = ''; CAL.off = true; EXF = null; renderCal(); break;
    case 'off-cancel': CAL.off = false; renderCal(); break;
    case 'off-save': { const name = (document.getElementById('off-name') as HTMLInputElement | null)?.value || ''; const to = (document.getElementById('off-to') as HTMLInputElement | null)?.value || v;
      if (name.trim()) { const n = setOwnOff(v, to, name); logHist('off', `Dzień wolny: ${name.trim()} (${n} ${plural(n, 'dzień', 'dni', 'dni')} od ${shortDate(v)})`); } CAL.off = false; renderCal(); render(); break; }
    case 'off-del': setOwnOff(v, v, ''); CAL.off = false; renderCal(); render(); break;
    case 'off-school': setSchoolDays(v, v, true); renderCal(); render(); break;
    case 'off-school-del': setSchoolDays(v, v, false); renderCal(); render(); break;
    case 'off-rdel': setOwnOff(v, el.dataset.to || v, ''); OFFMSG = ''; renderSettings(); render(); break;
    case 'sch-rdel': setSchoolDays(v, el.dataset.to || v, false); OFFMSG = ''; renderSettings(); render(); break;
    case 'off-add': case 'sch-add': { const q = (id: string) => (document.getElementById(id) as HTMLInputElement | null)?.value || '';
      const sch = a === 'sch-add', from = q(sch ? 'sch-a' : 'offs-a'), to = q(sch ? 'sch-b' : 'offs-b') || from, name = q('offs-n').trim();
      if (!from) { OFFMSG = 'Wybierz datę „Od”.'; renderSettings(); break; } if (!sch && !name) { OFFMSG = 'Wpisz nazwę, np. „Ferie zimowe”.'; renderSettings(); break; }
      const n = sch ? setSchoolDays(from, to, true) : setOwnOff(from, to, name);
      logHist('off', sch ? `Dni z lekcjami: ${fmtR(from <= to ? from : to, from <= to ? to : from)}` : `${name}: ${fmtR(from <= to ? from : to, from <= to ? to : from)}`);
      OFFMSG = `Zapisano ${n} ${plural(n, 'dzień', 'dni', 'dni')}.`; RSEQ++; renderSettings(); render(); break; }
    case 'hub-day': HUBDAY = v === todayYmd() ? '' : v; CAL.open = false; CAL.off = false; EXF = null; renderCal(); go('hub'); scrollTo(0, 0); break;
    case 'hub-today': HUBDAY = ''; render(); scrollTo(0, 0); break;
    case 'cnote-cancel': CAL.note = ''; CAL.off = false; renderCal(); break;
    case 'ex-open': EXF = { subj: el.dataset.s || SUBJ.id, date: el.dataset.d || '', where: el.dataset.w || 'subject', kind: el.dataset.k === 'hw' ? 'hw' : 'test' }; EXMSG = ''; if (EXF.where === 'cal') { CAL.note = ''; CAL.off = false; renderCal(); } else render(); break;
    case 'ex-cancel': { const w = EXF?.where; EXF = null; if (w === 'cal') renderCal(); else render(); break; }
    case 'ex-save': { const q = (id: string) => (document.getElementById(id) as HTMLInputElement | null)?.value || '';
      const date = q('ex-date'), subj = q('ex-subj') || EXF?.subj || SUBJ.id; if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { EXMSG = 'Wybierz datę.'; EXF?.where === 'cal' ? renderCal() : render(); break; }
      const kind = (q('ex-kind') || EXF?.kind || 'test') as 'test' | 'hw'; if (kind === 'hw' && !q('ex-note').trim()) { EXMSG = 'Wpisz, co jest zadane.'; EXF?.where === 'cal' ? renderCal() : render(); break; }
      addExam({ subj, date, dz: q('ex-dz'), note: q('ex-note').trim().slice(0, 120), kind, done: false }); logHist(kind === 'hw' ? 'hw' : 'ex', `${sInfo(subj).name} na ${shortDate(date)}${q('ex-note').trim() ? ' – ' + q('ex-note').trim().slice(0, 80) : ''}`); EXMSG = ''; const w = EXF?.where; EXF = null; if (w === 'cal') { CAL.sel = date; renderCal(); } render(); break; }
    case 'hw-done': { const e = loadExams().find(x => x.id === v); toggleDone(v); if (e && !e.done) logHist('hwd', `${sInfo(e.subj).name}${e.note ? ' – ' + e.note.slice(0, 80) : ''}`); render(); renderCal(); break; }
    case 'ln-quick': LNQ = !LNQ; render(); break;
    case 'ln-new': { let d = el.dataset.date || todayYmd(); if (el.dataset.w === 'plan' && d > todayYmd()) d = addDays(d, -7);
      LNED = { s: el.dataset.s || SUBJ.id, date: d, dz: el.dataset.d || '', title: '', t: '' }; LNMSG = ''; LNDEL = false; renderLn(); (document.getElementById('ln-title') as HTMLInputElement | null)?.focus(); break; }
    case 'ln-open': { const n = loadLn().find(x => x.id === v); if (n) { LNED = { ...n }; LNMSG = ''; LNDEL = false; renderLn(); } break; }
    case 'ln-close': LNED = null; LNDEL = false; renderLn(); break;
    case 'ln-save': { lnRead(); if (!LNED) break; const isNew = !LNED.id; const r = putLn({ id: LNED.id, s: LNED.s, date: LNED.date, dz: subjOf(LNED.s) ? LNED.dz : '', title: LNED.title || '', t: LNED.t || '' });
      if (typeof r === 'string') { LNMSG = r; renderLn(); break; }
      if (isNew) logHist('ln', `${sInfo(r.s).name}, ${shortDate(r.date)}: ${r.title || r.t.slice(0, 60)}`);
      if (isNew && subjOf(r.s) && lnPairs(r.t).length) { LNED = { ...r }; LNMSG = `Zapisano. Możesz teraz zrobić ${lnPairs(r.t).length} ${plural(lnPairs(r.t).length, 'fiszkę', 'fiszki', 'fiszek')} z tej notatki.`; renderLn(); }
      else { LNED = null; renderLn(); } render(); if (CAL.open) renderCal(); break; }
    case 'ln-del': if (!LNED?.id) break; if (!LNDEL) { LNDEL = true; renderLn(); break; } delLn(LNED.id); LNED = null; LNDEL = false; renderLn(); render(); if (CAL.open) renderCal(); break;
    case 'ln-cards': { lnRead(); if (!LNED) break; const sv = putLn({ id: LNED.id, s: LNED.s, date: LNED.date, dz: LNED.dz, title: LNED.title || '', t: LNED.t || '' }); if (typeof sv !== 'string') LNED = { ...sv };
      const [k, dup] = memAddPairs(LNED.s, 'Notatki z lekcji', lnPairs(LNED.t || ''));
      LNMSG = k ? `Dodano ${k} ${plural(k, 'fiszkę', 'fiszki', 'fiszek')} do talii „Notatki z lekcji”${dup ? ` (${dup} już było)` : ''}. Znajdziesz je w Nauce → Fiszki.` : dup ? 'Te fiszki już są w zestawie.' : 'Brak linijek „pojęcie – wyjaśnienie”.';
      renderLn(); render(); break; }
    case 'np-open': NPED = true; NPDEL = ''; render(); (document.getElementById('np-in') as HTMLTextAreaElement | null)?.focus(); break;
    case 'np-cancel': NPED = false; render(); break;
    case 'np-save': { const t = (document.getElementById('np-in') as HTMLTextAreaElement | null)?.value || '';
      const by = ((document.querySelector('input[name="np-by"]:checked') as HTMLInputElement | null)?.value || 'ja') as Who, c = (document.querySelector('input[name="np-c"]:checked') as HTMLInputElement | null)?.value || 'y';
      const it = addNp(t, c, by); if (it) logHist('np', `${whoTxt(by)}: ${it.t}`); NPED = false; render(); break; }
    case 'np-read': readNp(v); render(); break;
    case 'np-del': if (NPDEL !== v) { NPDEL = v; render(); break; } delNp(v); NPDEL = ''; render(); break;
    case 'ex-del': if (EXDEL === v) { delExam(v); EXDEL = ''; } else EXDEL = v; render(); renderCal(); break;
    case 'alarms': case 'archive': openNative(a); break;
    case 'my-open': MYF = { ...MYF0(), open: true, s: SUBJ?.id || SUBJECTS[0].id }; renderSettings(); break;
    case 'my-close': MYF = MYF0(); renderSettings(); break;
    case 'my-copy': myRead(); myCopy(aiPrompt(mySubj(), myDz(), MYF.note.trim())).then(ok => { MYF.err = ''; MYF.msg = ok ? 'Polecenie skopiowane. Otwórz ChatGPT albo Claude, dodaj zdjęcia sprawdzianu i wklej polecenie.' : 'Nie udało się skopiować – spróbuj jeszcze raz.'; renderSettings(); }); break;
    case 'my-share': myShare(); break;
    case 'my-save': mySave(); break;
    case 'my-save-force': mySave(true); break;
    case 'my-del': if (pendingTestDeletion === el.dataset.t) { deleteMy(el.dataset.t!); attachMy(SUBJECTS); pendingTestDeletion = '';  } else { pendingTestDeletion = el.dataset.t!; alert('Stuknij kosz jeszcze raz, aby potwierdzić usunięcie.'); } renderSettings(); break;
    case 'print': openPrint(el.dataset.t!, v); break;
    case 'key': openKey(el.dataset.t!, v); break;
    case 'print-go': { const n = androidNative(), cap = (window as any).Capacitor;
      if (n) n.nativePromise('AndroidFiles', 'print', { title: 'KlasaUp 4' }).catch(() => alert('Nie udało się otworzyć drukowania.'));
      /* iPhone: WKWebView ignoruje window.print() – systemowy panel druku przez SchoolTools.printPage */
      else if (cap?.getPlatform?.() === 'ios' && cap.nativePromise) {
        const old = (e: any) => /not implemented|unimplemented/i.test(String(e?.message || e?.code || ''));
        cap.nativePromise('SchoolTools', 'printHtml', { title: 'KlasaUp 4 – sprawdzian', html: printDoc() }).catch((e: any) => {
          if (!old(e)) { alert('Nie udało się otworzyć drukowania.'); return; }
          alert('Drukowanie działa od nowej wersji aplikacji – zaktualizuj KlasaUp 4 w TestFlight / App Store.');
        });
      }
      else print(); break; }
    case 'print-close': PRINT = null; renderPrint(); break;
    case 'print-key': PRKEY = !PRKEY; printBuild(); renderPrint(); break;
  }
}

/* ---------- zdarzenia ---------- */
/* kafelki przedmiotów: przytrzymaj (0,35 s) i przeciągnij na miejsce innego kafelka */
let SORT_AT = 0;
document.addEventListener('pointerdown', e => {
  const t0 = (e.target as HTMLElement).closest?.('[data-sort-id]') as HTMLElement | null; if (!t0 || e.button > 0 || isViewer()) return;
  const g0 = t0.closest('[data-sort]') as HTMLElement | null; if (!g0) return;
  const tile: HTMLElement = t0, grid: HTMLElement = g0;
  const x0 = e.clientX, y0 = e.clientY; let on = false, over: HTMLElement | null = null;
  const start = () => { on = true; tile.classList.add('sort-drag'); grid.classList.add('sorting'); try { navigator.vibrate?.(15); } catch { /* */ } };
  const timer = window.setTimeout(start, 350);
  const move = (ev: PointerEvent) => {
    if (!on) { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) > 10) end(false); return; }
    ev.preventDefault(); tile.style.transform = `translate(${ev.clientX - x0}px,${ev.clientY - y0}px) scale(1.05)`;
    const t = (document.elementFromPoint(ev.clientX, ev.clientY) as HTMLElement | null)?.closest?.('[data-sort-id]') as HTMLElement | null;
    const nt = t && t !== tile && grid.contains(t) ? t : null;
    if (nt !== over) { over?.classList.remove('sort-over'); over = nt; over?.classList.add('sort-over'); }
  };
  const tm = (ev: TouchEvent) => { if (on) ev.preventDefault(); };
  const up = () => end(true), cancel = () => end(false);
  function end(drop: boolean) {
    clearTimeout(timer); document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', cancel); document.removeEventListener('touchmove', tm);
    if (!on) return;
    SORT_AT = Date.now(); tile.style.transform = ''; tile.classList.remove('sort-drag'); grid.classList.remove('sorting'); over?.classList.remove('sort-over');
    if (drop && over) { const ids = [...grid.querySelectorAll<HTMLElement>('[data-sort-id]')].map(x => x.dataset.sortId!), id = tile.dataset.sortId!;
      const to = ids.indexOf(over.dataset.sortId!); ids.splice(ids.indexOf(id), 1); ids.splice(to, 0, id); saveOrd(grid.dataset.sort!, ids); render(); }
  }
  document.addEventListener('pointermove', move, { passive: false }); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', cancel); document.addEventListener('touchmove', tm, { passive: false });
});
document.addEventListener('contextmenu', e => { if ((e.target as HTMLElement).closest?.('[data-sort-id]')) e.preventDefault(); });
document.addEventListener('click', e => { if (Date.now() - SORT_AT < 450 && (e.target as HTMLElement).closest?.('[data-sort-id]')) { e.preventDefault(); e.stopPropagation(); return; } }, true);
document.addEventListener('click', e => { const el = (e.target as HTMLElement).closest('[data-act]') as HTMLElement | null; if (!el || (el as HTMLButtonElement).disabled) return; act(el.dataset.act!, el); });
document.addEventListener('input', e => {
  const el = e.target as HTMLInputElement;
  if (memInput(el)) return;
  if (el.id === 'ln-q') { const q = el.value.trim().toLowerCase(); document.querySelectorAll<HTMLElement>('.ln-card .ln-i').forEach(li => { li.hidden = !!q && !(li.dataset.txt || '').includes(q); }); return; }
  if (el.id === 'name-in') { setName(el.value); if (VIEW === 'hub') { const h = document.querySelector('.hello h1'); if (h) h.textContent = `Cześć, ${S.name}!`; } return; }
  if (el.dataset.rp) { const f = el.dataset.rp; if (f === 'to') rStore({ ...rLoad(), to: el.value }); else (REP as any)[f] = el.value; if (f === 'text') { const l = document.querySelector('.rep-left'); if (l) l.textContent = `Zostało znaków: ${R_MAX - REP.text.length}`; } return; }
  if (el.dataset.ct === 'mail' || el.dataset.ct === 'tel') { CONTACT[el.dataset.ct] = el.value; saveContact(); return; }
  if (el.dataset.pe && el.tagName === 'INPUT') { planField(el, false); return; }
  if (el.dataset.sf != null && SCH) SCH.vals[el.dataset.sf] = el.value;
  if (el.dataset.nk != null && RUN) RUN.vals[+el.dataset.ns!][+el.dataset.nk] = el.value;
  if (el.dataset.sf != null || el.dataset.nk != null) saveDraft();
});
document.addEventListener('change', e => {
  const el = e.target as HTMLInputElement;
  if (memChange(el)) return;
  if (el.dataset.sf != null && SCH) { SCH.vals[el.dataset.sf] = el.value; saveDraft(); }
  if (el.dataset.pe) { if (el.tagName === 'SELECT') planField(el, true); return; }
  if (el.id === 'ex-kind' && EXF) { EXF.kind = el.value === 'hw' ? 'hw' : 'test'; EXF.subj = (document.getElementById('ex-subj') as HTMLSelectElement)?.value || EXF.subj; EXF.date = (document.getElementById('ex-date') as HTMLInputElement)?.value || EXF.date; renderCal(); return; }
  if (el.id === 'ex-subj' && EXF) { EXF.subj = el.value; EXF.date = (document.getElementById('ex-date') as HTMLInputElement)?.value || EXF.date; EXF.where === 'cal' ? renderCal() : render(); return; }
  if (el.dataset.shot) { setPick(el.dataset.shot, el.value); return; }
  if (el.id === 'ln-s' && LNED) { lnRead(); LNED.s = el.value; LNED.dz = ''; renderLn(); return; }
  if (el.id === 'off-voiv' || el.id === 'off-men') { setOffCfg(el.id === 'off-voiv' ? { voiv: el.value } : { men: el.checked }); OFFMSG = ''; renderSettings(); render(); return; }
  if (el.dataset.imp && IMP) { const [d, i] = el.dataset.imp.split(':').map(Number); const r = IMP.days[d]?.[i]; if (r) { r.subj = el.value; r.sure = true; renderSettings(); } return; }
  if (el.id === 'shot-file' && el.files?.length) { const fs = Array.from(el.files); el.value = ''; SHOT_MSG = 'Dodaję zrzuty…'; renderSettings(); addFiles(fs).then(n => { SHOT_MSG = n ? '' : 'Nie udało się otworzyć zdjęć.'; IMP = null; renderSettings(); }); return; }
  if (el.id === 'my-s') { myRead(); MYF.s = el.value; MYF.d = ''; renderSettings(); return; }
  if (el.id === 'my-d') { myRead(); MYF.d = el.value; return; }
  if (el.id === 'my-files') { myRead(); MYF.files = Array.from(el.files || []).slice(0, 12); MYF.msg = ''; MYF.err = ''; el.value = ''; renderSettings(); return; }
  if (el.id === 'bk-file' && el.files?.[0]) { const f = el.files[0]; f.text().then(doRestore); el.value = ''; }
});
/** systemowy przycisk Wstecz (aplikacja na Androidzie): zamyka okno albo cofa o jeden ekran.
    true = obsłużone w aplikacji, false = jesteśmy na ekranie startowym (system może zamknąć aplikację). */
(window as Window & { __klasaupBack?: () => boolean }).__klasaupBack = () => {
  const signal = document.getElementById('signal');
  if(signal){signal.dispatchEvent(new Event('cancel',{cancelable:true}));return true}
  const chrono = document.querySelector<HTMLIFrameElement>('#chrono-frame');
  if (chrono) { chrono.contentWindow?.postMessage('chrono-back', '*'); return true; }
  if (CAL.open) { CAL.open = false; EXF = null; renderCal(); return true; }
  if (PRINT) { PRINT = null; renderPrint(); return true; }
  if (SETTINGS) { SETTINGS = false; PRESET = false; PED = -1; render(); return true; }
  const back = document.getElementById('back') as HTMLButtonElement | null;
  if (back && !back.hidden) { back.click(); return true; }
  if (VIEW !== 'hub') { go('hub'); return true; }
  return false;
};
document.addEventListener('keydown', e => {
  if ((e.target as HTMLElement).id === 'cal-note-in') { if (e.key === 'Escape') { e.stopPropagation(); CAL.note = ''; CAL.off = false; renderCal(); } return; }
  if (e.key === 'Escape' && LNED) { LNED = null; renderLn(); return; }
  if (e.key === 'Escape' && CAL.open) { CAL.open = false; EXF = null; renderCal(); return; }
  if (e.key === 'Escape' && PRINT) { PRINT = null; renderPrint(); return; }
  if (e.key === 'Escape' && SETTINGS) { SETTINGS = false; PRESET = false; PED = -1; render(); return; }
  { const t = e.target as HTMLElement; if (t?.getAttribute?.('role') === 'button' && t.dataset.act && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); act(t.dataset.act, t); return; } }
  if ((e.target as HTMLElement).id === 'lnote-in') { if (e.key === 'Escape') { NEDIT = null; render(); } else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); act('lnote-save', document.querySelector('[data-act="lnote-save"]') as HTMLElement); } return; }
  const el = e.target as HTMLInputElement; if (e.key !== 'Enter' || el.tagName !== 'INPUT') return;
  const all = [...document.querySelectorAll('#main input:not([disabled]),#main select:not([disabled])')] as HTMLElement[];
  const ix = all.indexOf(el); e.preventDefault();
  if (ix >= 0 && ix < all.length - 1) all[ix + 1].focus();
  else if (VIEW === 'run' && RUN?.mode === 'train' && !RUN.res[RUN.i]) act('check', el);
});

const lookStyle = document.createElement('style'); lookStyle.id = 'looks'; lookStyle.textContent = looksCSS(); document.head.appendChild(lookStyle);
addEventListener('message', e => { if (e.data && e.data.type === 'open-settings') { SETTINGS = true; renderSettings(); } });
initMemory({ render, settings: renderSettings, extra: vGamesPanel, subjects: vMySubjects, extraR: () => <GamesPanel />, subjectsR: () => <><SmartMath/><MySubjects /></>, open: () => { if (VIEW !== 'memory') MFROM = VIEW; CAL.open = false; EXF = null; if (SETTINGS) { SETTINGS = false; } go('memory'); } });
// offline (GitHub Pages / podgląd); w aplikacji iOS strona jest już lokalna
try { if (!PREVIEW && !DEMO && location.protocol === 'https:' && 'serviceWorker' in navigator && !(window as any).Capacitor && /\/(index\.html)?$/.test(location.pathname)) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch { /* */ }
migrateLegacy();
/* jednorazowo (2026-12-08): sprawdziany ze zdjęć, które powielają wbudowany sprawdzian (ten sam tytuł w tym samym dziale), znikają –
   wbudowany ma już prawdziwe grupy A i B */
try {
  if (!kv.getItem('sprawdziany-mytests-dedup-1')) {
    for (const m of loadMy()) { const d = SUBJECTS.find(x => x.id === m.subj)?.dzialy.find(x => x.id === m.dzial); if (d?.schoolTests?.some(t => !t.id.startsWith('my-') && normT(t.title) === normT(m.title))) deleteMy(m.id); }
    kv.setItem('sprawdziany-mytests-dedup-1', '1');
  }
} catch { /* */ }
attachMy(SUBJECTS);
loadPlan();
loadShots().then(() => { if (SHOTS.length && SETTINGS) renderSettings(); });
loadNotes(); loadOwn();
/* notatnik: przeciąganie za uchwyt (palcem lub myszą) i strzałki na uchwycie */
document.addEventListener('pointerdown', e => {
  const g = (e.target as HTMLElement).closest?.('[data-np-grip]') as HTMLElement | null; if (!g || isViewer()) return;
  const li = g.closest('.np-i') as HTMLElement, list = li?.parentElement; if (!li || !list) return;
  e.preventDefault(); try { g.setPointerCapture(e.pointerId); } catch { /* */ }
  const items = [...list.children] as HTMLElement[], rects = items.map(x => x.getBoundingClientRect()), from = items.indexOf(li), y0 = e.clientY;
  const step = items.length > 1 ? (rects[Math.min(from + 1, items.length - 1)].top - rects[Math.max(from - 1, 0)].top) / (from > 0 && from < items.length - 1 ? 2 : 1) : rects[0].height;
  let to = from; li.classList.add('drag');
  const move = (ev: PointerEvent) => { const dy = ev.clientY - y0; li.style.transform = `translateY(${dy}px)`;
    to = Math.max(0, Math.min(items.length - 1, from + Math.round(dy / (step || 1))));
    items.forEach((x, i) => { if (x !== li) x.style.transform = from < to && i > from && i <= to ? `translateY(${-step}px)` : from > to && i >= to && i < from ? `translateY(${step}px)` : ''; }); };
  const up = () => { g.removeEventListener('pointermove', move); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up);
    items.forEach(x => { x.style.transform = ''; }); li.classList.remove('drag'); if (to !== from) { moveNp(g.dataset.npGrip!, to); render(); } };
  g.addEventListener('pointermove', move); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
});
document.addEventListener('keydown', e => {
  const g = (e.target as HTMLElement).closest?.('[data-np-grip]') as HTMLElement | null; if (!g || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
  e.preventDefault(); const id = g.dataset.npGrip!, i = loadNp().findIndex(x => x.id === id); moveNp(id, i + (e.key === 'ArrowUp' ? -1 : 1)); render();
  (document.querySelector(`[data-np-grip="${id}"]`) as HTMLElement | null)?.focus();
});
/** platforma aplikacji natywnej (ios / android) – CSS ukrywa na Androidzie funkcje dostępne tylko na iPhonie (budzik, archiwum zdjęć) */
try { const pl = (window as Window & { Capacitor?: { getPlatform?: () => string } }).Capacitor?.getPlatform?.(); if (pl && pl !== 'web') document.documentElement.dataset.platform = pl; } catch { /* */ }
applyAll();
loadDraft();
render();
initSync({ renderSettings, idle: () => VIEW === 'home' && !SETTINGS && !CAL.open && !memBusy(), openSync: openSyncPanel });
/** Ustawienia → Synchronizacja rozwinięta (logowanie / zakładanie konta rodzica, kod rodziny) */
function openSyncPanel() { SETTINGS = true; renderSettings(); document.querySelectorAll<HTMLDetailsElement>('details[data-fold="syncbk"],details[data-fold="sync"]').forEach(d => { d.open = true; }); requestAnimationFrame(() => document.querySelector('details[data-fold="sync"]')?.scrollIntoView({ block: 'start' })); }
