/* Sprawdziany dodane przez rodzica ze zdjęć (przez AI).
   Przepływ: Ustawienia → „Sprawdzian ze zdjęcia” → wybór przedmiotu i działu → zdjęcia → „Wyślij do AI”
   (systemowe Udostępnij: zdjęcia + gotowe polecenie) → AI odsyła JSON → „Wklej odpowiedź AI” → zapis w localStorage.
   Zapisany sprawdzian działa jak sprawdzian powtórkowy (wersja podstawowa, warianty, losowy) i można go wydrukować jako czysty arkusz. */
import { esc } from './kit';
import { ansText, spts, variantName, vName } from './school';
import type { Dzial, SchoolTest, SField, STask, Subject } from './types';
import { kv } from '../infra/storage';

export const MY_KEY = 'sprawdziany-mytests';
export interface MyTest {
  id: string; subj: string; dzial: string; title: string; info: string; date: string; added: string;
  variants: Record<string, STask[]>;
  /** własne nazwy wariantów: nowe sprawdziany ze zdjęć mają v1 = „Grupa B” */
  names?: Record<string, string>;
  /** grupa sprawdzianu ze zdjęcia (A/B), gdy AI ją odczytała */
  group?: string;
}

export function loadMy(): MyTest[] { try { const a = JSON.parse(kv.getItem(MY_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch { return []; } }
function saveMy(a: MyTest[]) { try { kv.setItem(MY_KEY, JSON.stringify(a)); } catch { /* */ } }
export function deleteMy(id: string) { saveMy(loadMy().filter(t => t.id !== id)); }

const KINDS = ['n', 'w', 'pair', 'sel', 'r', 'time', 't'];
const maxOf = (tasks: STask[]) => Math.round(tasks.reduce((a, t) => a + t.pts, 0) * 10) / 10;

/** porządkuje zadania z JSON-a od AI; rzuca błąd z opisem po polsku */
function cleanTasks(raw: any, where: string, skills: Set<string>): STask[] {
  if (!Array.isArray(raw) || !raw.length) throw new Error(`${where}: brak listy zadań.`);
  return raw.map((t: any, i: number) => {
    const n = i + 1;
    if (!t || typeof t.q !== 'string') throw new Error(`${where}, zadanie ${n}: brak treści „q”.`);
    if (!Array.isArray(t.f) || !t.f.length) throw new Error(`${where}, zadanie ${n}: brak pól odpowiedzi „f”.`);
    const pts = Number(t.pts) > 0 ? Number(t.pts) : t.f.length;
    const f: SField[] = t.f.map((fd: any, j: number) => {
      const k = KINDS.includes(fd?.k) ? fd.k : 't';
      let a = fd?.a;
      if (k === 'n' || k === 'time') a = Number(String(a).replace(/[\s,]/g, ''));
      if (k === 'pair') a = (Array.isArray(a) ? a : [0, 0]).map(Number);
      if (k === 'r') a = String(a).toUpperCase();
      if (k === 'w' || k === 't' || k === 'sel') a = String(a ?? '');
      if ((k === 'n' || k === 'time') && !Number.isFinite(a)) throw new Error(`${where}, zadanie ${n}, pole ${j + 1}: odpowiedź nie jest liczbą.`);
      if (k === 'sel' && (!Array.isArray(fd.o) || !fd.o.map(String).includes(a))) throw new Error(`${where}, zadanie ${n}, pole ${j + 1}: odpowiedzi nie ma wśród opcji „o”.`);
      if (k === 'pair' && !(Array.isArray(fd.u) && fd.u.length === 2)) fd.u = ['', ''];
      const out: SField = { l: String(fd.l ?? ''), k, a, pts: Number(fd.pts) > 0 ? Number(fd.pts) : pts / t.f.length };
      for (const x of ['pre', 'post'] as const) if (fd[x]) out[x] = String(fd[x]);
      if (fd.u) out.u = fd.u; if (Array.isArray(fd.o)) out.o = fd.o.map(String); if (Array.isArray(fd.alt)) out.alt = fd.alt.map(String);
      if (fd.skill && skills.has(fd.skill)) out.skill = fd.skill;
      return out;
    });
    const sum = f.reduce((s, x) => s + x.pts!, 0); if (Math.abs(sum - pts) > 0.01) f.forEach(x => x.pts = x.pts! * pts / sum);
    const task: STask = { n, pts, q: t.q, f, ex: String(t.ex || '') };
    if (t.grid) task.grid = true;
    const sk = (Array.isArray(t.skills) ? t.skills : []).filter((x: string) => skills.has(x)); if (sk.length) task.skills = sk;
    return task;
  });
}

/** wyciąga JSON z odpowiedzi AI (także z bloku ```json), sprawdza i (domyślnie) zapisuje */
export function importAI(text: string, subj: Subject, dz: Dzial, save = true): MyTest {
  const m = text.match(/```(?:json)?\s*([\s\S]*?)```/); const src = (m ? m[1] : text).trim();
  const s = src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1);
  let j: any; try { j = JSON.parse(s); } catch { throw new Error('To nie jest poprawny JSON. Skopiuj całą odpowiedź AI (blok z kodem).'); }
  const skills = new Set(dz.lessons.flatMap(l => l.skills.map(k => k.id)));
  const v = j.variants || {}; const variants: Record<string, STask[]> = {};
  variants.orig = cleanTasks(v.orig || j.tasks, 'Wersja podstawowa', skills);
  const names: Record<string, string> = { v1: 'Grupa B' };
  for (const k of ['v1', 'v2', 'v3', 'v4', 'v5']) if (v[k]) variants[k] = cleanTasks(v[k], names[k] || variantName(k), skills);
  if (variants.v1 && variants.v1.length !== variants.orig.length) throw new Error(`Grupa B ma ${variants.v1.length} zadań, a wersja podstawowa ${variants.orig.length} – poproś AI o poprawienie.`);
  const t: MyTest = { id: 'my-' + Date.now().toString(36), subj: subj.id, dzial: dz.id, title: String(j.title || 'Sprawdzian ze zdjęcia'), info: String(j.info || ''), date: String(j.date || new Date().toISOString().slice(0, 10)), added: new Date().toISOString(), variants, ...(variants.v1 ? { names } : {}) };
  const g = String(j.grupa || j.group || '').trim().toUpperCase(); if (g === 'A' || g === 'B') t.group = g;
  if (save) saveNew(t); return t;
}
export function saveNew(t: MyTest) { const all = loadMy(); all.push(t); saveMy(all); }
/** nazwy wariantów: oryginał ze zdjęcia to grupa A albo B, v1 to druga grupa */
export function groupNames(t: MyTest): Record<string, string> | undefined {
  if (!t.names || !t.variants.v1) return t.names;
  const g = (t.group || /\bgrup[aąy]\s*([AB])\b/i.exec(`${t.info} ${t.title}`)?.[1] || '').toUpperCase();
  return g === 'B' ? { orig: 'Grupa B (oryginał)', v1: 'Grupa A' } : g === 'A' ? { orig: 'Grupa A (oryginał)', v1: 'Grupa B' } : { v1: 'Grupa B' };
}

/** zestaw zadań dla wariantu: brakujący wariant → kolejny dostępny; „rand” → każde zadanie z losowego wariantu */
export function tasksOf(t: MyTest, variant: string): STask[] {
  const vs = Object.keys(t.variants).filter(k => k !== 'orig');
  if (variant === 'orig' || !vs.length) return t.variants.orig;
  if (variant === 'rand') { const n = t.variants.orig.length; return Array.from({ length: n }, (_, i) => { const pool = vs.map(k => t.variants[k][i]).filter(Boolean); return { ...(pool[Math.floor(Math.random() * pool.length)] || t.variants.orig[i]), n: i + 1 }; }); }
  if (t.variants[variant]) return t.variants[variant];
  const i = (+variant.slice(1) - 1) % vs.length; return t.variants[vs[i]];
}

export function toSchoolTest(t: MyTest): SchoolTest {
  const n = t.variants.orig.length, max = maxOf(t.variants.orig), names = groupNames(t);
  return { id: t.id, title: t.title, info: `${n} ${n === 1 ? 'zadanie' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'zadania' : 'zadań'}, ${String(max).replace('.', ',')} p. · ze zdjęć`, date: t.date, max, ...(names ? { names } : {}), build: (v: string) => ({ tasks: tasksOf(t, v) }) };
}

/** dołącza zapisane sprawdziany do działów (przy starcie i po imporcie) */
export function attachMy(subjects: Subject[]) {
  for (const s of subjects) for (const d of s.dzialy) d.schoolTests = (d.schoolTests || []).filter(x => !x.id.startsWith('my-'));
  for (const t of loadMy()) { const d = subjects.find(s => s.id === t.subj)?.dzialy.find(x => x.id === t.dzial); if (d) d.schoolTests!.push(toSchoolTest(t)); }
}

/* ---------- polecenie dla AI ---------- */
export function aiPrompt(subj: Subject, dz: Dzial, note: string): string {
  const skills = dz.lessons.flatMap(l => l.skills.map(k => `- ${k.id}: ${k.name}`)).join('\n');
  return `Jesteś nauczycielem przedmiotu „${subj.name}” w 4 klasie szkoły podstawowej w Polsce.
W załącznikach są zdjęcia sprawdzianu ucznia (dział: „${dz.name}”${dz.pages ? `, ${dz.pages}` : ''}).${note ? `\nUwagi: ${note}` : ''}

Zadanie:
1. Odczytaj DOKŁADNIE tylko tekst DRUKOWANY (polecenia, przykłady, tabele, odpowiedzi do wyboru) – to jest wersja podstawowa „orig”.
   Całkowicie pomiń pismo odręczne: odpowiedzi i obliczenia ucznia, poprawki, skreślenia, zaznaczenia, oceny, punkty, podpisy i komentarze nauczyciela. Chodzi o czysty arkusz, jak przed rozwiązaniem.
   Jeśli pismo zasłania kawałek drukowanego tekstu, odtwórz go z kontekstu.
2. Ustal poprawne odpowiedzi do każdego zadania.
3. Ułóż DRUGĄ GRUPĘ jako "v1" (gdy oryginał to grupa A – grupa B, gdy oryginał to grupa B – grupa A) – jak w szkole: te same zadania co do rodzaju, kolejności, liczby podpunktów, punktacji i trudności, ale inne liczby, przykłady lub pytania z tego samego zakresu.
4. Ułóż jeszcze 4 warianty do ćwiczeń (v2–v5) według tych samych zasad.
5. Zwróć WYŁĄCZNIE jeden blok \`\`\`json w formacie poniżej, bez komentarzy.

Format:
{
  "title": "krótki tytuł sprawdzianu",
  "grupa": "A albo B – grupa widoczna na sprawdzianie (pusto, jeśli nie widać)",
  "info": "krótko, np. 12 zadań",
  "date": "RRRR-MM-DD (data ze sprawdzianu, jeśli widać)",
  "variants": {
    "orig": [ZADANIE, ...],
    "v1": [GRUPA B ...], "v2": [...], "v3": [...], "v4": [...], "v5": [...]
  }
}
ZADANIE = { "pts": punkty, "q": "treść polecenia (może zawierać <b>, <i>, <br>)", "f": [POLE, ...], "ex": "krótkie wyjaśnienie poprawnej odpowiedzi dla dziecka", "skills": ["id umiejętności"] }
POLE = { "l": "etykieta, np. a)", "pre": "tekst przed polem (opcjonalnie)", "post": "tekst po polu (opcjonalnie)", "k": RODZAJ, "a": odpowiedź }
RODZAJ:
- "n" – liczba całkowita (a: 125, opcjonalnie "u": "cm")
- "t" – krótki tekst (a: "słowo", "alt": ["inna poprawna forma"])
- "sel" – wybór z listy (a: "poprawna opcja", "o": ["opcja 1", "opcja 2", ...]) – używaj dla zadań A/B/C/D, prawda/fałsz, przyporządkowania
- "r" – liczba rzymska (a: "XIV"), "w" – wiek (a: "XV"), "time" – godzina w minutach od północy (a: 495 = 8:15)
- "pair" – dwie liczby, np. zł i gr (a: [12, 50], "u": ["zł", "gr"])
Każdy wariant musi mieć tyle samo zadań co oryginał, w tej samej kolejności. Zadania otwarte (opisz, wyjaśnij) zamień na "sel" z czterema odpowiedziami albo na "t" z krótką odpowiedzią.
Umiejętności (pole "skills") wybieraj z listy:
${skills || '- (brak – pomiń pole skills)'}`;
}

/* ---------- arkusz do druku ---------- */
function blank(fd: SField): string {
  const ln = '<span class="pr-ln"></span>';
  if (fd.k === 'pair') { const u = fd.u as [string, string]; return `${ln} ${u[0]} ${ln} ${u[1]}`; }
  if (fd.k === 'sel') return fd.o!.map(o => `<span class="pr-opt">☐ ${esc(o)}</span>`).join(' ');
  return ln + (fd.u && fd.k === 'n' ? ' ' + fd.u : '');
}
export function printHTML(t: MyTest | SchoolTest, variant: string, key: boolean, name: string, given?: STask[]): string {
  const tasks = given || ('variants' in t ? tasksOf(t, variant) : t.build(variant).tasks);
  const max = Math.round(tasks.reduce((a, x) => a + x.pts, 0) * 10) / 10;
  const head = `<header class="pr-head"><div><b>${esc(t.title.replace(/^📸 /, ''))}</b><small>${variant === 'orig' && !('variants' in t ? groupNames(t) : t.names)?.orig ? 'Arkusz do poprawy' : vName('variants' in t ? { names: groupNames(t) } : t, variant)}</small></div><div class="pr-who">Imię i nazwisko: <span class="pr-ln long">${esc(name)}</span> Data: <span class="pr-ln"></span></div></header>`;
  const body = tasks.map((q, i) => `<section class="pr-task"><p><b>Zadanie ${i + 1}.</b> <span class="pr-pts">(…… / ${spts(q.pts)} p.)</span></p><div class="pr-q">${q.q}</div>
    <div class="pr-fields${q.grid ? ' grid' : ''}">${q.f.map(fd => `<div class="pr-f">${fd.l} ${fd.pre || ''} ${blank(fd)} ${fd.post || ''}</div>`).join('')}</div></section>`).join('');
  const ans = key ? `<section class="pr-key"><h3>Odpowiedzi (dla rodzica)</h3><ol>${tasks.map(q => `<li>${q.f.map(fd => `${fd.l} <b>${esc(ansText(fd))}</b>`).join(' · ')}</li>`).join('')}</ol></section>` : '';
  return `<div class="pr-sheet">${head}${body}<p class="pr-sum">Razem: …… / ${spts(max)} p.</p></div>${ans}`;
}

/** podgląd odpowiedzi w aplikacji: każde zadanie z treścią, poprawną odpowiedzią i wyjaśnieniem */
export function keyHTML(t: MyTest | SchoolTest, variant: string, tasks: STask[]): string {
  const vn = variant === 'orig' ? vName('variants' in t ? { names: groupNames(t) } : t, 'orig') : vName('variants' in t ? { names: groupNames(t) } : t, variant);
  const max = Math.round(tasks.reduce((a, x) => a + x.pts, 0) * 10) / 10;
  return `<div class="pr-sheet kv"><header class="pr-head"><div><b>${esc(t.title.replace(/^📸 /, ''))}</b><small>Odpowiedzi · ${esc(vn)} · razem ${spts(max)} p.</small></div></header>
    ${tasks.map((q, i) => `<section class="pr-task kv-task"><p><b>Zadanie ${i + 1}.</b> <span class="pr-pts">(${spts(q.pts)} p.)</span></p><div class="pr-q">${q.q}</div>
      <ul class="kv-ans">${q.f.map(fd => `<li>${fd.l ? `<span class="kv-l">${fd.l}</span> ` : ''}${fd.pre ? `${fd.pre} ` : ''}<b class="kv-a">${esc(ansText(fd))}</b>${fd.post ? ` ${fd.post}` : ''}</li>`).join('')}</ul>
      ${q.ex ? `<p class="kv-ex">💡 ${q.ex}</p>` : ''}</section>`).join('')}</div>`;
}
