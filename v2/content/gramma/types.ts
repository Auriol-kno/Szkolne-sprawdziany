/* GRAMMA – schemat treści (oddzielony od interfejsu). Czytaj najpierw.
   Każde zadanie ma identyfikator wyliczany z treści (stały, dopóki treść się nie zmieni), wersję, dział, poddział,
   poziom trudności (1–5, NIEZALEŻNY od klasy), zakres klas, typ, polecenie, wszystkie poprawne odpowiedzi,
   wyjaśnienie, typowy błąd, powiązaną lekcję, źródło weryfikacji i status weryfikacji. */

export type DzId = 'cm' | 'prz' | 'rz' | 'cz' | 'pm' | 'ps' | 'lb' | 'zm' | 'nd' | 'cs' | 'sk' | 'zw' | 'sl' | 'fo' | 'test';
export type Lvl = 1 | 2 | 3 | 4 | 5;
/** status weryfikacji: auto = tylko walidator techniczny; ai = sprawdzone merytorycznie przez AI (2 przejścia); human = sprawdzone przez polonistę; pending = czeka; rejected = odrzucone */
export type VStatus = 'pending' | 'auto' | 'ai' | 'human' | 'rejected';
/** typy zadań (mechaniki): pick = Rozkoduj zdanie, sort = Sortowanie, choice = wybór (Laboratorium przypadków i inne), build = Konstruktor zdań,
    fix = Detektyw gramatyczny, map = Mapa zdania, pairs = Dopasuj pary, gap = Uzupełnij lukę */
export type TType = 'pick' | 'sort' | 'choice' | 'build' | 'fix' | 'map' | 'pairs' | 'gap';

interface Base {
  id: string; v: number; d: DzId; sd: string; lvl: Lvl; kl: [number, number]; t: TType;
  cmd: string; ex: string; err: string; lesson: string; src: string; st: VStatus; ext?: boolean;
}
/** pick: wskaż WSZYSTKIE wyrazy spełniające polecenie (ok = indeksy w words) */
export interface TPick extends Base { t: 'pick'; words: string[]; ok: number[]; /** kody części mowy każdego wyrazu (do walidacji) */ codes?: string[] }
/** sort: każdy element do kategorii (ok[i] = indeks kategorii elementu i) */
export interface TSort extends Base { t: 'sort'; items: string[]; cats: string[]; ok: number[] }
/** choice: text może mieć [wyróżnienie]; ok = wszystkie poprawne opcje (zwykle jedna) */
export interface TChoice extends Base { t: 'choice'; text: string; opts: string[]; ok: number[] }
/** build: wybierz właściwe cząstki i ułóż zdanie; poprawny jest KAŻDY szyk z dokładnie tymi cząstkami (szyk swobodny),
    chyba że first wymusza pierwszą cząstkę (np. „czy” w pytaniu); model = szyk neutralny do pokazania */
export interface TBuild extends Base { t: 'build'; parts: string[]; wrong: string[]; first?: string; end: '.' | '?' | '!'; model: string }
/** fix: wskaż błędny wyraz (bad), potem wybierz poprawną formę (opts, ok = indeksy poprawnych) */
export interface TFix extends Base { t: 'fix'; words: string[]; bad: number; opts: string[]; ok: number[] }
/** map: przypisz każdej cząstce część zdania (labels[i] = indeks w cats) */
export interface TMap extends Base { t: 'map'; units: string[]; cats: string[]; labels: number[] }
/** pairs: lewa ↔ prawa */
export interface TPairs extends Base { t: 'pairs'; pairs: [string, string][] }
/** gap: text z „___”; ok = wszystkie dopuszczalne formy */
export interface TGap extends Base { t: 'gap'; text: string; ok: string[]; hint?: string }
export type GTask = TPick | TSort | TChoice | TBuild | TFix | TMap | TPairs | TGap;

/** lekcja w sekcji NAUKA – 11 obowiązkowych elementów */
export interface Lesson {
  id: string; d: DzId; title: string; kl: [number, number]; ext?: boolean;
  def: string; why: string; qs: string[]; examples: string[];
  /** zdania z analizą: „Adam|rz biegnie|cz do|pi szkoły|rz.” – po | kod opisu (słownik ANAL) */
  sentences: string[];
  mistakes: string[]; exceptions: string[]; tips: string[];
  table?: { head: string[]; rows: string[][] };
  check: { q: string; opts: string[]; ok: number; ex: string };
  /** poddział, z którego startuje gra „Ćwicz to” */
  sd: string; terms: string[];
}
export interface Dzial { id: DzId; name: string; short: string; icon: string; kl: [number, number]; ext?: boolean; color: string; sds: [string, string][]; note: string }
