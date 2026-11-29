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
  { id: 'math', name: 'Matematyka', icon: '🔢', desc: 'Działy z podręcznika, sprawdziany z klasy, Kangur', dzialy: mathDzialy },
  { id: 'english', name: 'Angielski', icon: '💬', desc: 'Unit 0–8: słówka, gramatyka, godziny, dialogi', dzialy: dzialy('ang', english, [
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
  { id: 'hist', name: 'Historia', icon: '🏺', desc: 'Źródła, czas, wieki, kalendarz', dzialy: dzialy('his', hist, [
    { id: 'his-r1', name: 'Rozdział I: Historia i czas', pages: 'str. 8–34', chapters: [1, 2, 3, 4, 5] },
  ]) },
  { id: 'przyroda', name: 'Przyroda', icon: '🌿', desc: 'Badanie przyrody, rośliny, zwierzęta, grzyby, skały', dzialy: dzialy('prz', przyroda, [
    { id: 'prz-d1', name: 'I. Warsztat przyrodnika i kierunki świata', pages: 'str. 10–40', chapters: [1, 2, 3, 4, 5] },
    { id: 'prz-d2', name: 'II. W terenie i najbliższym otoczeniu', pages: 'str. 41–77', tentative: 'Lekcja „Krajobraz wokół nas” na razie tylko ze str. 76–77 – czekamy na dalsze strony.', chapters: [6, 7, 8, 9, 10, 11] },
  ]) },
];
