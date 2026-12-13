/* GRAMMA – działy i poddziały. Zakres klas wg podstawy programowej (wymagania szczegółowe, kształcenie językowe):
   kl. 4–6: części mowy, przypadki, liczba, osoba, czas, tryb, rodzaj, aspekt, strona czynna i bierna, stopniowanie,
   części zdania, związki wyrazów, rodzaje wypowiedzeń, zdania pojedyncze i złożone, równoważniki;
   głoska, litera, sylaba, akcent – w kl. 4–6 (komunikacja językowa);
   kl. 7–8: upodobnienia fonetyczne, słowotwórstwo, wyrazy złożone, imiesłowy, wyjątki od akcentu, wypowiedzenia wielokrotnie złożone.
   Poziom trudności (1–5) jest NIEZALEŻNY od klasy. ext = rozszerzenie poza podstawę (oznaczane w aplikacji). */
import type { Dzial, DzId } from './types';

export const DZIALY: Dzial[] = [
  { id: 'cm', name: 'Części mowy', short: 'Części mowy', icon: 'Aa', kl: [4, 6], color: 'violet', note: 'Dziesięć części mowy, odmienne i nieodmienne, rozpoznawanie w zdaniu.',
    sds: [['rozp', 'Rozpoznawanie'], ['odm', 'Odmienne i nieodmienne'], ['kont', 'W kontekście zdania']] },
  { id: 'prz', name: 'Odmiana przez przypadki', short: 'Przypadki', icon: '7×', kl: [4, 6], color: 'teal', note: 'Siedem przypadków, pytania, poprawne formy, temat i końcówka.',
    sds: [['pyt', 'Pytania przypadków'], ['kont', 'Przypadek z kontekstu'], ['formy', 'Poprawne formy'], ['temat', 'Temat i końcówka']] },
  { id: 'rz', name: 'Rzeczownik', short: 'Rzeczownik', icon: 'Rz', kl: [4, 6], color: 'blue', note: 'Rodzaj, liczba, własne i pospolite, żywotne i osobowe, konkretne i abstrakcyjne.',
    sds: [['rodz', 'Rodzaj i liczba'], ['wl', 'Własne i pospolite'], ['zyw', 'Żywotne i osobowe'], ['konk', 'Konkretne i abstrakcyjne']] },
  { id: 'cz', name: 'Czasownik', short: 'Czasownik', icon: 'Cz', kl: [4, 8], color: 'lime', note: 'Osoba, liczba, czas, rodzaj, tryb, aspekt, strona, formy nieosobowe; imiesłowy (kl. 7–8).',
    sds: [['os', 'Osoba i liczba'], ['czas', 'Czasy'], ['tryb', 'Tryby'], ['asp', 'Aspekt'], ['str', 'Strona'], ['nieos', 'Formy nieosobowe'], ['im', 'Imiesłowy']] },
  { id: 'pm', name: 'Przymiotnik', short: 'Przymiotnik', icon: 'Pm', kl: [4, 6], color: 'violet', note: 'Odmiana, zgoda z rzeczownikiem, stopniowanie regularne, nieregularne i opisowe.',
    sds: [['rozp', 'Odmiana i zgoda'], ['stop', 'Stopniowanie']] },
  { id: 'ps', name: 'Przysłówek', short: 'Przysłówek', icon: 'Ps', kl: [4, 6], color: 'teal', note: 'Pytania, funkcja, stopniowanie, przysłówek czy przymiotnik.',
    sds: [['rozp', 'Rozpoznawanie'], ['stop', 'Stopniowanie'], ['pp', 'Przysłówek czy przymiotnik']] },
  { id: 'lb', name: 'Liczebnik', short: 'Liczebnik', icon: '12', kl: [4, 6], color: 'blue', note: 'Rodzaje liczebników i poprawne połączenia z rzeczownikami.',
    sds: [['rodz', 'Rodzaje'], ['form', 'Formy i połączenia']] },
  { id: 'zm', name: 'Zaimek', short: 'Zaimek', icon: 'Zm', kl: [4, 6], color: 'lime', note: 'Co zastępuje zaimek, rodzaje zaimków, poprawne formy.',
    sds: [['rodz', 'Rodzaje'], ['zast', 'Co zastępuje'], ['form', 'Formy']] },
  { id: 'nd', name: 'Nieodmienne części mowy', short: 'Nieodmienne', icon: '∅', kl: [4, 6], color: 'violet', note: 'Przyimki, spójniki, partykuły, wykrzykniki (i przysłówki) w wypowiedzi.',
    sds: [['pi', 'Przyimki'], ['sp', 'Spójniki'], ['pt', 'Partykuły'], ['wy', 'Wykrzykniki']] },
  { id: 'cs', name: 'Części zdania', short: 'Części zdania', icon: 'P/O', kl: [4, 6], color: 'teal', note: 'Podmiot, orzeczenie, przydawka, dopełnienie, okolicznik. To NIE to samo co części mowy.',
    sds: [['po', 'Podmiot i orzeczenie'], ['przyd', 'Przydawka'], ['dop', 'Dopełnienie'], ['ok', 'Okolicznik'], ['mapa', 'Analiza zdania']] },
  { id: 'sk', name: 'Składnia i budowa zdania', short: 'Składnia', icon: '⇄', kl: [4, 8], color: 'blue', note: 'Rodzaje wypowiedzeń, zdania pojedyncze i złożone, równoważniki, przekształcenia.',
    sds: [['typ', 'Rodzaje wypowiedzeń'], ['zl', 'Zdania złożone'], ['rown', 'Równoważniki'], ['przek', 'Przekształcenia']] },
  { id: 'zw', name: 'Związki wyrazowe', short: 'Związki', icon: '⛓', kl: [4, 6], color: 'lime', note: 'Związek zgody, rządu i przynależności; wyraz nadrzędny i podrzędny.',
    sds: [['typ', 'Rodzaje związków'], ['nad', 'Nadrzędny i podrzędny']] },
  { id: 'sl', name: 'Słowotwórstwo', short: 'Słowotwórstwo', icon: '✚', kl: [7, 8], color: 'violet', note: 'Rodzina wyrazów, wyraz podstawowy i pochodny, podstawa, formant, rdzeń, wyrazy złożone.',
    sds: [['rodz', 'Rodzina wyrazów'], ['bud', 'Podstawa i formant'], ['zloz', 'Wyrazy złożone']] },
  { id: 'fo', name: 'Fonetyka', short: 'Fonetyka', icon: '♪', kl: [4, 8], color: 'teal', note: 'Głoski i litery, sylaby, akcent, dźwięczność, miękkość; upodobnienia (kl. 7–8).',
    sds: [['gl', 'Głoski i litery'], ['syl', 'Sylaby i akcent'], ['dzw', 'Dźwięczność i miękkość'], ['upod', 'Upodobnienia']] },
  { id: 'test', name: 'Wielki test gramatyczny', short: 'Wielki test', icon: '★', kl: [4, 8], color: 'lime', note: 'Zadania mieszane ze wszystkich działów, sprawdziany próbne i trening najczęstszych błędów.',
    sds: [['mix', 'Mieszane']] },
];
export const DZ = Object.fromEntries(DZIALY.map(d => [d.id, d])) as Record<DzId, Dzial>;

export const LEVELS: { n: 1 | 2 | 3 | 4 | 5; name: string; desc: string }[] = [
  { n: 1, name: 'Początkujący', desc: 'Pojedyncze wyrazy i krótkie zdania, jedna zasada naraz, wybór z podanych odpowiedzi.' },
  { n: 2, name: 'Uczeń', desc: 'Wyraz w zdaniu – rozstrzyga kontekst. Kilka elementów do wskazania.' },
  { n: 3, name: 'Zaawansowany', desc: 'Dłuższe zdania, więcej elementów, samodzielne wpisywanie form.' },
  { n: 4, name: 'Ekspert', desc: 'Wyjątki, pułapki i kilka zasad jednocześnie. Szukanie błędów.' },
  { n: 5, name: 'Mistrz gramatyki', desc: 'Pełna analiza zdań, przekształcenia, zdania złożone i materiał z klas 7–8.' },
];

/** słownik objaśnień do klikalnych zdań w lekcjach */
export const ANAL: Record<string, [string, string]> = {
  rz: ['rzeczownik', 'nazywa osoby, zwierzęta, rzeczy, zjawiska, uczucia – kto? co?'],
  cz: ['czasownik', 'nazywa czynność lub stan – co robi? co się z nim dzieje?'],
  pm: ['przymiotnik', 'nazywa cechę – jaki? jaka? jakie? który?'],
  lb: ['liczebnik', 'nazywa liczbę lub kolejność – ile? który z kolei?'],
  zm: ['zaimek', 'zastępuje inną część mowy albo na nią wskazuje'],
  ps: ['przysłówek', 'określa czasownik (rzadziej przymiotnik) – jak? gdzie? kiedy?'],
  pi: ['przyimek', 'łączy się z rzeczownikiem (zaimkiem) w wyrażenie przyimkowe'],
  sp: ['spójnik', 'łączy wyrazy albo zdania'],
  pt: ['partykuła', 'zmienia znaczenie lub zabarwienie wypowiedzi (przeczenie, pytanie, rozkaz)'],
  wy: ['wykrzyknik', 'wyraża uczucia, woła albo naśladuje dźwięki'],
  pod: ['podmiot', 'wykonawca czynności – kto? co? (zwykle w mianowniku)'],
  orz: ['orzeczenie', 'mówi, co robi podmiot albo co się z nim dzieje'],
  przyd: ['przydawka', 'określa rzeczownik – jaki? który? czyj? ile?'],
  dop: ['dopełnienie', 'określa czasownik – pytania przypadków zależnych (kogo? czego? komu? czemu? kogo? co? kim? czym? o kim? o czym?)'],
  ok: ['okolicznik', 'określa czasownik – gdzie? kiedy? jak? dlaczego? w jakim celu?'],
};
export const CASES = ['mianownik', 'dopełniacz', 'celownik', 'biernik', 'narzędnik', 'miejscownik', 'wołacz'];
export const CASE_Q = ['kto? co?', 'kogo? czego?', 'komu? czemu?', 'kogo? co?', '(z) kim? (z) czym?', '(o) kim? (o) czym?', 'o!'];
export const POS = ['rzeczownik', 'czasownik', 'przymiotnik', 'liczebnik', 'zaimek', 'przysłówek', 'przyimek', 'spójnik', 'partykuła', 'wykrzyknik'];
export const POS_CODE = ['rz', 'cz', 'pm', 'lb', 'zm', 'ps', 'pi', 'sp', 'pt', 'wy'];
export const PARTS = ['podmiot', 'orzeczenie', 'przydawka', 'dopełnienie', 'okolicznik'];
export const PART_CODE = ['pod', 'orz', 'przyd', 'dop', 'ok'];
