/* Zapowiedziane sprawdziany (wpisuje rodzic albo uczeń): przedmiot, data, dział, notatka. localStorage 'sprawdziany-exams' – trafia do kopii zapasowej. */
import { kv } from '../infra/storage';
/** kind: 'test' – sprawdzian (czerwony !), 'hw' – praca domowa (niebieski !, po zrobieniu +) */
export interface Exam { id: string; subj: string; date: string; dz: string; note: string; kind?: 'test' | 'hw'; done?: boolean }
const KEY = 'sprawdziany-exams';
export const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const todayYmd = () => ymd(new Date());
export function loadExams(): Exam[] { try { const a = JSON.parse(kv.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch { return []; } }
function saveExams(a: Exam[]) { try { kv.setItem(KEY, JSON.stringify(a.sort((x, y) => x.date.localeCompare(y.date)))); } catch { /* */ } }
export function addExam(e: Omit<Exam, 'id'>) { const a = loadExams(); a.push({ ...e, id: 'e' + Date.now().toString(36) }); saveExams(a); }
export function delExam(id: string) { saveExams(loadExams().filter(e => e.id !== id)); }
/** nadchodzące (od dziś) – najbliższe pierwsze */
export function upcoming(subj?: string): Exam[] { const t = todayYmd(); return loadExams().filter(e => e.kind !== 'hw' && e.date >= t && (!subj || e.subj === subj)); }
/** prace domowe do zrobienia (także zaległe) */
export function hwPending(subj?: string): Exam[] { return loadExams().filter(e => e.kind === 'hw' && !e.done && (!subj || e.subj === subj)); }
/** zrobione w ostatnich 7 dniach */
export function hwDone(subj?: string): Exam[] { return loadExams().filter(e => e.kind === 'hw' && e.done && daysTo(e.date) >= -7 && (!subj || e.subj === subj)); }
export function toggleDone(id: string) { const a = loadExams(); const e = a.find(x => x.id === id); if (e) e.done = !e.done; saveExams(a); }
export function daysTo(date: string): number { const [y, m, d] = date.split('-').map(Number); const a = new Date(y, m - 1, d).getTime(), b = new Date(); b.setHours(0, 0, 0, 0); return Math.round((a - b.getTime()) / 864e5); }
const WD = ['nd', 'pn', 'wt', 'śr', 'cz', 'pt', 'sb'];
export function shortDate(date: string): string { const [y, m, d] = date.split('-').map(Number); return `${WD[new Date(y, m - 1, d).getDay()]} ${d}.${String(m).padStart(2, '0')}`; }
export function whenTxt(date: string): string { const n = daysTo(date); return n === 0 ? 'dziś!' : n === 1 ? 'jutro!' : n < 0 ? (n === -1 ? 'wczoraj' : `${-n} dni temu`) : `za ${n} dni`; }
