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
  { id: 'math', name: 'Matematyka', icon: '🔢', desc: 'Działy z podręcznika, sprawdziany z klasy, Kangur', book: 'Podręcznik do matematyki kl. 4 – str. 10–274 (cały, z odpowiedziami)', dzialy: mathDzialy },
  { id: 'english', name: 'Angielski', icon: '💬', desc: 'Unit 0–8: słówka, gramatyka, godziny, dialogi', book: 'Podręcznik do angielskiego kl. 4 – Unit 0–8, str. 4–124', dzialy: dzialy('ang', english, [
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
  { id: 'hist', name: 'Historia', icon: '🏺', desc: 'Rozdziały I–V: czas, ojczyzna, Egipt, Grecja, Rzym', book: 'Podręcznik do historii kl. 4 – rozdziały I–V, str. 8–152 (cały, z odpowiedziami do testów)', dzialy: dzialy('his', hist, [
    { id: 'his-r1', name: 'Rozdział I: Historia i czas', pages: 'str. 8–34', chapters: [1, 2, 3, 4, 5] },
    { id: 'his-r2', name: 'Rozdział II: Mała i duża ojczyzna', pages: 'str. 35–58', chapters: [10, 11, 12, 13, 14, 15] },
    { id: 'his-r3', name: 'Rozdział III: Z najdawniejszych dziejów', pages: 'str. 59–88', chapters: [20, 21, 22, 23, 24, 25, 26] },
    { id: 'his-r4', name: 'Rozdział IV: Starożytna Grecja', pages: 'str. 89–116', chapters: [30, 31, 32, 33, 34, 35] },
    { id: 'his-r5', name: 'Rozdział V: Dzieje starożytnego Rzymu', pages: 'str. 117–146', chapters: [50, 51, 52, 53, 54, 55] },
  ]) },
  { id: 'przyroda', name: 'Przyroda', icon: '🌿', desc: 'Cały podręcznik: działy I–VI', book: 'Podręcznik do przyrody kl. 4 – działy I–VI, str. 10–255 (cały)', dzialy: dzialy('prz', przyroda, [
    { id: 'prz-d1', name: 'I. Spotkania z przyrodą', pages: 'str. 10–40', chapters: [1, 2, 3, 4, 5] },
    { id: 'prz-d2', name: 'II. W terenie i najbliższym otoczeniu', pages: 'str. 41–86', chapters: [6, 7, 8, 9, 10, 11] },
    { id: 'prz-d3', name: 'III. Materia i jej przemiany', pages: 'str. 87–132', chapters: [12, 13, 14, 15, 16, 17] },
    { id: 'prz-d4', name: 'IV. Planeta Ziemia', pages: 'str. 133–178', chapters: [18, 19, 20, 21, 22, 23] },
    { id: 'prz-d5', name: 'V. Środowisko życia organizmów', pages: 'str. 179–208', chapters: [24, 25, 26, 27] },
    { id: 'prz-d6', name: 'VI. Człowiek w środowisku', pages: 'str. 209–236', chapters: [28, 29, 30, 31] },
  ]) },
];

attachGames(SUBJECTS);
