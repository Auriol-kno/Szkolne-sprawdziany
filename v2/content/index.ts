/* Spis wszystkich przedmiotów i ich podziału na działy.
   Dział = zakres jednego sprawdzianu, lekcja = zakres kartkówki, umiejętność = jeden typ zadania.
   Nowy dział: dopisz lekcje i umiejętności w content/<przedmiot>/data.js, a tutaj przypisz lekcje do działu. */
import type { Dzial, Subject } from '../src/core/types';
// @ts-ignore – dane w JS
import hist from './hist/data.js';
// @ts-ignore
import przyroda from './przyroda/data.js';
// @ts-ignore
import english from './english/data.js';
// @ts-ignore
import polski from './polski/data.js';
import { mathDzialy } from './math/index';
import { attachGames } from './games';

interface LegacyData { TOPICS: { id: string; ch: number; name: string; hint?: string }[]; CHAPTERS: Record<number, string>; B: Record<string, any[]> }
interface DzialDef { id: string; name: string; pages?: string; tentative?: string; chapters: number[] }

/** Zamienia dane przedmiotu (lekcje + umiejętności + generatory) na działy. */
function dzialy(prefix: string, data: LegacyData, defs: DzialDef[]): Dzial[] {
  return defs.map(d => ({
    id: d.id, name: d.name, pages: d.pages, tentative: d.tentative,
    lessons: d.chapters.map(c => ({
      id: `${prefix}-l${c}`,
      name: data.CHAPTERS[c],
      skills: data.TOPICS.filter(t => t.ch === c).map(t => ({ id: t.id, name: t.name, hint: t.hint, gens: data.B[t.id] || [] })),
    })),
  }));
}

export const SUBJECTS: Subject[] = [
  { id: 'math', name: 'Matematyka', icon: '🔢', desc: 'Działy, sprawdziany, gry i zadania z gwiazdką', book: 'Matematyka kl. 4 – cały rok', dzialy: mathDzialy },
  { id: 'english', name: 'Angielski', icon: '💬', desc: 'Unit 0–8: słówka, gramatyka, godziny, dialogi', book: 'Angielski kl. 4 – Unit 0–8', dzialy: dzialy('ang', english, [
    { id: 'ang-u0', name: english.CHAPTERS[1], chapters: [1] },
    { id: 'ang-u1', name: english.CHAPTERS[2], chapters: [2] },
    { id: 'ang-u2', name: english.CHAPTERS[3], chapters: [3] },
    { id: 'ang-u3', name: english.CHAPTERS[4], chapters: [4] },
    { id: 'ang-u4', name: english.CHAPTERS[5], chapters: [5] },
    { id: 'ang-u5', name: english.CHAPTERS[6], chapters: [6] },
    { id: 'ang-u6', name: english.CHAPTERS[7], chapters: [7] },
    { id: 'ang-u7', name: english.CHAPTERS[8], chapters: [8] },
    { id: 'ang-u8', name: english.CHAPTERS[9], chapters: [9] },
  ]) },
  { id: 'hist', name: 'Historia', icon: '🏺', desc: 'Rozdziały I–V: czas, ojczyzna, Egipt, Grecja, Rzym', book: 'Historia kl. 4 – rozdziały I–V', dzialy: dzialy('his', hist, [
    { id: 'his-r1', name: 'Rozdział I: Historia i czas', chapters: [1, 2, 3, 4, 5] },
    { id: 'his-r2', name: 'Rozdział II: Mała i duża ojczyzna', chapters: [10, 11, 12, 13, 14, 15] },
    { id: 'his-r3', name: 'Rozdział III: Z najdawniejszych dziejów', chapters: [20, 21, 22, 23, 24, 25, 26] },
    { id: 'his-r4', name: 'Rozdział IV: Starożytna Grecja', chapters: [30, 31, 32, 33, 34, 35] },
    { id: 'his-r5', name: 'Rozdział V: Dzieje starożytnego Rzymu', chapters: [50, 51, 52, 53, 54, 55] },
  ]) },
  { id: 'przyroda', name: 'Przyroda', icon: '🌿', desc: 'Działy I–VI', book: 'Przyroda kl. 4 – działy I–VI', dzialy: dzialy('prz', przyroda, [
    { id: 'prz-d1', name: 'I. Spotkania z przyrodą', chapters: [1, 2, 3, 4, 5] },
    { id: 'prz-d2', name: 'II. W terenie i najbliższym otoczeniu', chapters: [6, 7, 8, 9, 10, 11] },
    { id: 'prz-d3', name: 'III. Materia i jej przemiany', chapters: [12, 13, 14, 15, 16, 17] },
    { id: 'prz-d4', name: 'IV. Planeta Ziemia', chapters: [18, 19, 20, 21, 22, 23] },
    { id: 'prz-d5', name: 'V. Środowisko życia organizmów', chapters: [24, 25, 26, 27] },
    { id: 'prz-d6', name: 'VI. Człowiek w środowisku', chapters: [28, 29, 30, 31] },
  ]) },
  { id: 'polski', name: 'Język polski', icon: '📖', desc: 'Działy I–VII i lektury: wiersz, części mowy, ortografia, opowiadanie', book: 'Język polski kl. 4 – zeszyt i lekcje', dzialy: dzialy('pol', polski, [
    { id: 'pol-d1', name: 'I. Dom i rodzina', chapters: [1, 2, 3] },
    { id: 'pol-d2', name: 'II. Szkoła', chapters: [4, 5, 6, 7] },
    { id: 'pol-d3', name: 'III. O sobie, o nas', chapters: [8, 9, 10, 11] },
    { id: 'pol-d4', name: 'IV. Opisać Polskę', chapters: [12, 13, 14, 15, 16] },
    { id: 'pol-d5', name: 'V. Baśniowe krainy', chapters: [17, 18, 19, 20] },
    { id: 'pol-d6', name: 'VI. Co jest w życiu ważne?', chapters: [21, 22, 23, 24, 25] },
    { id: 'pol-d7', name: 'VII. Urok i siła marzeń', chapters: [26, 27, 28] },
    { id: 'pol-lek', name: 'Lektury', chapters: [30, 31, 32, 33] },
  ]) },
];

attachGames(SUBJECTS);
