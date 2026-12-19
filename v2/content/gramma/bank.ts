import {moreForms} from './moreForms'
import { retired } from './retired';
/* GRAMMA – bank zadań. Treści napisane ręcznie (bez losowych podmian wyrazów i imion).
   Zapis skrócony, parsowany przy ładowaniu działu. Status `ai` = dwa przejścia kontroli merytorycznej przez AI
   + walidator automatyczny; NIE oznacza kontroli człowieka (ta jest do zrobienia – patrz docs/GRAMMA_RAPORT.md). */
import type { DzId, GTask, Lvl, TType } from './types';
import { XCHOICE, XGAP, XFIX, XSORT, XPAIRS, XBUILD, XCASE, XPICK, XMAP } from './extras';
import { CASES, CASE_Q, POS, POS_CODE, PARTS, PART_CODE } from './dzialy';

export const SRC = 'Opracowanie AI wg szkolnej gramatyki opisowej (normy jak w WSJP PAN, SGJP, poradni PWN); do kontroli polonisty';
const KL: Record<DzId, [number, number]> = { cm: [4, 6], prz: [4, 6], rz: [4, 6], cz: [4, 6], pm: [4, 6], ps: [4, 6], lb: [4, 6], zm: [4, 6], nd: [4, 6], cs: [4, 6], sk: [4, 6], zw: [4, 6], sl: [7, 8], fo: [4, 6], test: [4, 8] };
/** lekcja domyślna dla działu / poddziału */
const LES: Record<string, string> = {
  test: 'test-mix', cm: 'cm-mapa', 'cm/kont': 'cm-kontekst', prz: 'prz-siedem', 'prz/kont': 'prz-bd', 'prz/temat': 'prz-temat', rz: 'rz-cechy', cz: 'cz-osoba', 'cz/tryb': 'cz-tryby', 'cz/asp': 'cz-aspekt',
  'cz/str': 'cz-strona', 'cz/nieos': 'cz-nieos', 'cz/im': 'cz-imieslowy', pm: 'pm-przymiotnik', ps: 'ps-przyslowek', lb: 'lb-liczebnik', zm: 'zm-zaimek', nd: 'nd-nieodmienne',
  cs: 'cs-okreslenia', 'cs/po': 'cs-podmiot', 'cs/mapa': 'cs-mowy-vs-zdania', sk: 'sk-wypowiedzenia', 'sk/zl': 'sk-zlozone', zw: 'zw-zwiazki', sl: 'sl-budowa', fo: 'fo-gloski', 'fo/upod': 'fo-upod',
};
export const lessonFor = (d: string, sd: string) => LES[`${d}/${sd}`] || LES[d] || 'cm-mapa';
/** typowe błędy (gdy zadanie nie ma własnego opisu) */
const ERR: Record<DzId, string> = {
  cm: 'Ocenianie wyrazu bez zadania pytania. Zapytaj: kto? co? / co robi? / jaki? / jak? – pytanie zdradza część mowy.',
  prz: 'Rozpoznawanie przypadka po samej końcówce. Postaw pytanie od wyrazu, który rządzi formą (np. od czasownika), i użyj pomocnika (nie ma, widzę, idę z…).',
  rz: 'Ocenianie rodzaju po końcówce. Sprawdź zaimkiem: ten / ta / to, a w liczbie mnogiej: ci / te.',
  cz: 'Pomylenie osoby lub aspektu. Dopowiedz zaimek (ja, ty, on…) i sprawdź test „będę + czasownik”.',
  pm: 'Brak zgody z rzeczownikiem albo łączenie dwóch sposobów stopniowania (bardziej lepszy).',
  ps: 'Mylenie przysłówka (jak?) z przymiotnikiem (jaki?). Sprawdź, co określa wyraz: czasownik czy rzeczownik.',
  lb: 'Złe połączenie liczebnika z rzeczownikiem (dwa koleżanki, oba siostry). Sprawdź rodzaj rzeczownika.',
  zm: 'Mylenie form „tę” (biernik) i „tą” (narzędnik) albo „jego / niego” po przyimku.',
  nd: 'Branie przyimka za samodzielną część zdania albo mylenie partykuły ze spójnikiem.',
  cs: 'Mylenie części mowy z częścią zdania. Zacznij od orzeczenia, potem podmiot, potem pytaj o określenia.',
  sk: 'Liczenie zdań bez szukania orzeczeń. Każda osobowa forma czasownika to osobne zdanie składowe.',
  zw: 'Mylenie zgody z rządem. Odmień wyraz nadrzędny i patrz, czy podrzędny zmienia formę.',
  sl: 'Szukanie formantu w wyrazie podstawowym. Najpierw ułóż definicję: „kotek to mały kot”.',
  fo: 'Liczenie liter zamiast głosek („sz”, „ch”, „dz” to jedna głoska; „i” przed samogłoską tylko zmiękcza).',
  test: 'Pośpiech. Najpierw ustal, o co pyta polecenie: o część mowy czy o część zdania.',
};
const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
type Ex = { d: DzId; sd: string; lvl: Lvl; kl?: [number, number]; cmd: string; ex: string; err?: string; ext?: boolean };
function mk<T extends GTask>(t: TType, e: Ex, body: Record<string, unknown>): T {
  const key = JSON.stringify([t, e.d, e.cmd, body]);
  return { id: `${e.d}-${t}-${hash(key)}`, v: 1, t, d: e.d, sd: e.sd, lvl: e.lvl, kl: e.kl || KL[e.d], cmd: e.cmd, ex: e.ex, err: e.err || ERR[e.d], lesson: lessonFor(e.d, e.sd), src: SRC, st: 'ai', ...(e.ext ? { ext: true } : {}), ...body } as unknown as T;
}
const L = (n: string) => +n as Lvl;
const lines = (s: string) => s.split('\n').filter(l => l.trim());
/** „sd@7-8” → poddział + zakres klas */
const sdKl = (s: string): [string, [number, number] | undefined] => { const [a, b] = s.split('@'); return [a, b ? b.split('-').map(Number) as [number, number] : undefined]; };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/* =====================================================================
   A. ROZKODUJ ZDANIE – części mowy w zdaniu. „poziom|cel|wyraz/kod …”, znaki interpunkcyjne bez kodu.
   Każdy wyraz ma kod, więc walidator sprawdza, że wskazane są WSZYSTKIE wyrazy danej części mowy. */
const PICK = `1|cz|Mama/rz gotuje/cz obiad/rz .
1|cz|Pies/rz głośno/ps szczeka/cz .
1|cz|Dzieci/rz grają/cz w/pi piłkę/rz .
1|cz|Ola/rz czyta/cz książkę/rz .
1|cz|Tata/rz naprawił/cz rower/rz .
1|cz|Kwiaty/rz rosną/cz w/pi ogrodzie/rz .
1|cz|Babcia/rz piecze/cz ciasto/rz .
1|cz|Wiatr/rz szumi/cz w/pi lesie/rz .
1|rz|Mały/pm kot/rz śpi/cz .
1|rz|Uczniowie/rz piszą/cz test/rz .
1|rz|Słońce/rz świeci/cz jasno/ps .
1|rz|Tomek/rz ma/cz psa/rz .
1|rz|Pszczoła/rz zbiera/cz nektar/rz .
1|rz|Las/rz jest/cz cichy/pm .
2|rz|Radość/rz wypełniła/cz serce/rz Oli/rz .
2|pm|Zielona/pm żaba/rz skacze/cz wysoko/ps .
2|pm|Stary/pm zegar/rz głośno/ps tyka/cz .
2|pm|Kupiliśmy/cz nowy/pm stół/rz .
2|pm|Ciepły/pm wiatr/rz wiał/cz od/pi morza/rz .
2|pm|Na/pi wysokiej/pm górze/rz leżał/cz biały/pm śnieg/rz .
2|pm|Kasia/rz założyła/cz wełniany/pm szalik/rz .
2|ps|Ślimak/rz pełzł/cz powoli/ps .
2|ps|Wczoraj/ps padał/cz deszcz/rz .
2|ps|Ola/rz pięknie/ps rysuje/cz .
2|ps|Jutro/ps pojedziemy/cz nad/pi jezioro/rz .
2|ps|Samolot/rz leciał/cz bardzo/ps nisko/ps .
2|ps|Rozmawialiśmy/cz cicho/ps w/pi bibliotece/rz .
2|ps|Kot/rz zręcznie/ps wskoczył/cz na/pi szafę/rz .
2|lb|Mam/cz dwóch/lb braci/rz .
2|lb|Na/pi drzewie/rz siedziały/cz trzy/lb wróble/rz .
2|lb|Mieszkam/cz na/pi piątym/lb piętrze/rz .
2|lb|Przeczytałem/cz kilka/lb książek/rz .
2|lb|Pierwszy/lb uczeń/rz rozwiązał/cz zadanie/rz .
2|lb|Do/pi sali/rz weszło/cz pięcioro/lb dzieci/rz .
3|zm|On/zm pomógł/cz mi/zm w/pi lekcjach/rz .
3|zm|Kto/zm zjadł/cz moje/zm ciastko/rz ?
3|zm|Nikt/zm nie/pt przyszedł/cz na/pi zbiórkę/rz .
3|zm|Ich/zm dom/rz stoi/cz przy/pi lesie/rz .
3|zm|Ona/zm kupiła/cz sobie/zm nowy/pm plecak/rz .
3|zm|Każdy/zm uczeń/rz dostał/cz swoją/zm kartę/rz .
3|zm|Ile/zm kosztuje/cz ten/zm zeszyt/rz ?
3|pi|Kot/rz schował/cz zabawkę/rz pod/pi łóżkiem/rz .
3|pi|Ola/rz idzie/cz do/pi szkoły/rz z/pi bratem/rz .
3|pi|Po/pi lekcjach/rz pójdziemy/cz do/pi parku/rz .
3|pi|Prezent/rz dla/pi mamy/rz leży/cz w/pi szafie/rz .
3|pi|Nad/pi rzeką/rz latały/cz ważki/rz .
3|pi|Bez/pi kurtki/rz zmarzniesz/cz .
3|sp|Ola/rz i/sp Ala/rz grają/cz w/pi tenisa/rz .
3|sp|Chciałem/cz iść/cz , ale/sp padało/cz .
3|sp|Weź/cz jabłko/rz lub/sp gruszkę/rz .
3|sp|Wiem/cz , że/sp masz/cz rację/rz .
3|sp|Nie/pt wyszedłem/cz , bo/sp byłem/cz chory/pm .
3|sp|Kupiłam/cz chleb/rz oraz/sp masło/rz .
3|sp|Tomek/rz czyta/cz , a/sp Ola/rz rysuje/cz .
3|sp|Padał/cz deszcz/rz , więc/sp zostaliśmy/cz w/pi domu/rz .
4|pt|Nie/pt lubię/cz szpinaku/rz .
4|pt|Niech/pt Tomek/rz otworzy/cz okno/rz .
4|pt|Czy/pt pójdziesz/cz ze/pi mną/zm ?
4|pt|Nawet/pt pies/rz nie/pt chciał/cz wyjść/cz .
4|pt|Chyba/pt zgubiłem/cz klucze/rz .
4|wy|Ojej/wy , zgubiłam/cz rękawiczkę/rz !
4|wy|Hura/wy ! Wygraliśmy/cz mecz/rz !
4|wy|Brr/wy ! Woda/rz jest/cz lodowata/pm !
4|wy|Hej/wy , poczekaj/cz na/pi mnie/zm !
4|rz|Stary/pm piec/rz stoi/cz w/pi kuchni/rz .
4|cz|Babcia/rz lubi/cz piec/cz pierniki/rz .
4|sp|Wolisz/cz kakao/rz czy/sp herbatę/rz ?
4|pt|Czy/pt masz/cz ołówek/rz ?
4|ps|Wstałem/cz bardzo/ps rano/ps .
4|rz|Piękne/pm rano/rz zachęcało/cz do/pi spaceru/rz .
4|pm|Biegnie/cz szybko/ps , bo/sp ma/cz szybkie/pm nogi/rz .
5|zm|Gdy/sp wróciłem/cz , mama/rz dała/cz mi/zm list/rz , który/zm przyszedł/cz rano/ps .
5|pi|Po/pi obiedzie/rz poszliśmy/cz z/pi psem/rz nad/pi rzekę/rz .
5|lb|Trzech/lb chłopców/rz i/sp dwie/lb dziewczynki/rz zajęli/cz pierwsze/lb miejsce/rz .
5|ps|Ola/rz zawsze/ps starannie/ps odrabia/cz lekcje/rz i/sp szybko/ps zasypia/cz .
5|sp|Lubię/cz lody/rz , ale/sp dziś/ps nie/pt zjem/cz , bo/sp boli/cz mnie/zm gardło/rz .
5|rz|Odwaga/rz i/sp życzliwość/rz pomagają/cz w/pi przyjaźni/rz .
5|pm|Najlepszy/pm uczeń/rz naszej/zm klasy/rz napisał/cz najciekawsze/pm wypracowanie/rz .
5|cz|Gdybym/sp miał/cz czas/rz , pojechałbym/cz z/pi wami/zm nad/pi morze/rz .`;
const POSQ: Record<string, string> = { rz: 'kto? co?', cz: 'co robi? co się dzieje?', pm: 'jaki? jaka? jakie?', lb: 'ile? który z kolei?', zm: 'zastępuje inną część mowy', ps: 'jak? gdzie? kiedy?', pi: 'łączy się z rzeczownikiem', sp: 'łączy wyrazy lub zdania', pt: 'dodaje znaczenie (przeczenie, pytanie, rozkaz)', wy: 'wyraża uczucie lub dźwięk' };
const POSPL: Record<string, string> = { rz: 'rzeczowniki', cz: 'czasowniki', pm: 'przymiotniki', lb: 'liczebniki', zm: 'zaimki', ps: 'przysłówki', pi: 'przyimki', sp: 'spójniki', pt: 'partykuły', wy: 'wykrzykniki' };
export function parsePos(line: string) {
  const [lv, target, s] = line.split('|');
  const toks = s.trim().split(/\s+/).map(w => { const [a, c] = w.split('/'); return { w: a, c: c || '' }; });
  return { lvl: L(lv), target, toks };
}
const pickTasks = () => lines(PICK + '\n' + XPICK).map(line => {
  const { lvl, target, toks } = parsePos(line);
  const ok = toks.map((t, i) => t.c === target ? i : -1).filter(i => i >= 0);
  const found = ok.map(i => `„${toks[i].w}”`).join(', ');
  const sd = lvl >= 4 && /piec|rano|czy/i.test(line) ? 'kont' : 'rozp';
  return mk('pick', { d: 'cm', sd, lvl, cmd: `Dotknij wszystkich wyrazów: ${POSPL[target]}.`, ex: `${cap(POSPL[target])} w tym zdaniu: ${found} – ${POSQ[target]}.` }, { words: toks.map(t => t.w), ok, codes: toks.map(t => t.c) });
});

/* =====================================================================
   C. LABORATORIUM PRZYPADKÓW – przypadek wyróżnionego wyrazu w kontekście. „poziom|zdanie z [wyrazem]|nr przypadku (0–6)|uzasadnienie” */
const CASE = `1|[Kot] śpi na kanapie.|0|Kto śpi? – kot. To podmiot w mianowniku.
1|Nie mam [czasu].|1|Nie mam czego? – czasu.
1|Daję prezent [mamie].|2|Daję komu? – mamie.
1|Widzę [dom].|3|Widzę co? – dom.
1|Idę z [bratem].|4|Idę z kim? – z bratem.
1|Mówię o [szkole].|5|Mówię o czym? – o szkole.
1|[Mamo], chodź tutaj!|6|Zwracam się do kogoś – wołacz.
1|Piszę [długopisem].|4|Piszę czym? – długopisem.
1|Myślę o [wakacjach].|5|Myślę o czym? – o wakacjach.
1|Pomagam [babci].|2|Pomagam komu? – babci.
1|Kupiłem [chleb].|3|Kupiłem co? – chleb.
1|[Tato], pomóż mi!|6|Zwracam się do taty – wołacz.
1|Szukam [kluczy].|1|Szukam czego? – kluczy.
1|Przyglądam się [ptakom].|2|Przyglądam się komu? czemu? – ptakom.
2|Lubię [psa].|3|Lubię kogo? co? Podstaw: lubię kotkę (nie „kotki”) → biernik.
2|Boję się [psa].|1|Boję się kogo? czego? Podstaw: boję się kotki → dopełniacz.
2|Nie widzę [psa].|1|Przeczenie: nie widzę kogo? czego? (nie widzę kotki) → dopełniacz.
2|Czekam na [autobus].|3|Czekam na kogo? na co? – biernik.
2|Siedzę na [krześle].|5|Siedzę na czym? – miejscownik (zawsze z przyimkiem).
2|Kładę książkę na [stół].|3|Kładę na co? – biernik (kierunek ruchu).
2|Jestem [uczniem].|4|Jestem kim? – narzędnik (bez przyimka).
2|Pies biegnie za [kotem].|4|Biegnie za kim? – narzędnik.
2|Wróciliśmy z [kina].|1|Wróciliśmy z czego? (skąd?) – dopełniacz.
2|Kupiłem książkę dla [siostry].|1|Dla kogo? – dopełniacz.
2|Spaceruję po [parku].|5|Spaceruję po czym? – miejscownik.
2|Idę do [lekarza].|1|Idę do kogo? – dopełniacz.
2|Dziękuję [koledze] za pomoc.|2|Dziękuję komu? – koledze.
2|Podziwiam [góry].|3|Podziwiam co? – góry (biernik l. mn.).
2|[Dzieci], chodźcie na obiad!|6|Zwracam się do dzieci – wołacz l. mn.
3|Nie lubię [zimnych] napojów.|1|Przymiotnik zgadza się z rzeczownikiem: nie lubię czego? jakich napojów? – dopełniacz.
3|Rozmawiam z [nim].|4|Z kim? – narzędnik zaimka „on”.
3|Napisałem list do [niej].|1|Do kogo? – dopełniacz zaimka „ona”.
3|Daj [mu] spokój.|2|Daj komu? – celownik zaimka „on”.
3|Opowiadał o [swoich] przygodach.|5|O jakich przygodach? – zgadza się z „przygodach” (miejscownik).
3|Napisałem kartkę [przyjaciołom].|2|Napisałem komu? – celownik l. mn.
3|Pływaliśmy [łódką] po jeziorze.|4|Pływaliśmy czym? – narzędnik.
3|Opowiem ci o [Tomku].|5|O kim? – miejscownik.
3|Jabłka leżały w [koszyku].|5|W czym? – miejscownik.
3|Wlałem wodę do [wazonu].|1|Do czego? – dopełniacz.
3|Malujemy [płot] na zielono.|3|Malujemy co? – biernik.
4|Martwię się o [Tomka].|3|Martwię się o kogo? o co? – biernik (o + biernik). Porównaj: opowiadam o Tomku (miejscownik).
4|Zaprosiłem [pięciu] kolegów.|3|Zaprosiłem kogo? – pięciu kolegów; liczebnik stoi w bierniku (męskoosobowy biernik ma formę jak dopełniacz).
4|Nie ma [nikogo] w domu.|1|Nie ma kogo? – dopełniacz zaimka „nikt”.
4|Widzę [kogoś] w oknie.|3|Widzę kogo? co? (widzę kotkę) – biernik.
4|Ania nie zjadła [zupy].|1|Przeczenie: nie zjadła czego? – dopełniacz.
4|Ania zjadła [zupę].|3|Zjadła co? – biernik.
4|Szukam [psa].|1|Szukam kogo? czego? (szukam kotki) – dopełniacz. Czasownik „szukać” łączy się z dopełniaczem.
4|Słucham [muzyki].|1|Słucham czego? – dopełniacz.
4|Uczę się [matematyki].|1|Uczę się czego? – dopełniacz.
4|Oglądam [mecz].|3|Oglądam co? – biernik.
4|Interesuję się [historią].|4|Interesuję się czym? – narzędnik.
4|Tęsknię za [domem].|4|Tęsknię za czym? – narzędnik.
4|Rzuciłem piłkę [psu].|2|Rzuciłem komu? – celownik.
4|Zbliża się do nas [burza].|0|Co się zbliża? – burza. To podmiot w mianowniku, mimo że stoi na końcu.
4|O [pomoc] poproszę nauczyciela.|3|Poproszę o co? – biernik (prosić o + biernik).
5|Zostawiłem plecak przy [drzwiach].|5|Przy czym? – miejscownik l. mn. rzeczownika „drzwi” (tylko l. mn.).
5|Nie zapomnij [nożyczek]!|1|Nie zapomnij czego? – dopełniacz.
5|Przybyło [gości].|1|Kogo przybyło? – dopełniacz (podmiot logiczny).
5|Spotkałem [dwóch] kolegów.|3|Spotkałem kogo? – dwóch kolegów; biernik męskoosobowy ma formę jak dopełniacz.
5|Wśród [uczniów] był Tomek.|1|Wśród kogo? – dopełniacz.
5|Mimo [deszczu] poszliśmy na spacer.|1|Mimo czego? – dopełniacz.
5|Dzięki [tobie] zdążyłem.|2|Dzięki komu? – celownik.
5|Wbrew [prognozom] było słonecznie.|2|Wbrew czemu? – celownik.`;
const caseTasks = () => lines(CASE + '\n' + XCASE).map(line => {
  const [lv, text, c, ex] = line.split('|');
  const lvl = L(lv), sd = lvl === 1 ? 'pyt' : 'kont';
  return mk('choice', { d: 'prz', sd, lvl, cmd: 'W jakim przypadku jest wyróżniony wyraz?', ex: `${ex} (${CASES[+c]}: ${CASE_Q[+c]})` }, { text, opts: CASES, ok: [+c] });
});

/* =====================================================================
   I. UZUPEŁNIJ LUKĘ – „dział|sd|poziom|zdanie z ___|odp1;odp2|wyjaśnienie” */
const GAP = `prz|formy|1|Nie mam ___ (ołówek).|ołówka|Nie mam czego? – dopełniacz: ołówka.
prz|formy|1|Idę do ___ (szkoła).|szkoły|Do czego? – dopełniacz: szkoły.
prz|formy|2|Rozmawiam z ___ (kolega).|kolegą|Z kim? – narzędnik: kolegą.
prz|formy|2|Mówię o ___ (kot).|kocie|O kim? – miejscownik: kocie (oboczność t : ć).
prz|formy|2|Przyglądam się ___ (pies).|psu|Komu? czemu? – celownik: psu.
prz|formy|3|Piszę list do ___ (babcia).|babci|Do kogo? – dopełniacz: babci.
prz|formy|3|Spotkałem się z ___ (przyjaciele).|przyjaciółmi|Z kim? – narzędnik l. mn.: przyjaciółmi.
prz|temat|3|W ___ (las) rośnie dużo grzybów.|lesie|W czym? – miejscownik: lesie (oboczność a : e, s : ś).
prz|temat|3|Na ___ (ręka) mam zegarek.|ręce|Na czym? – miejscownik: ręce (oboczność k : c).
prz|formy|4|Nie lubię ___ (pomidory).|pomidorów|Nie lubię czego? – dopełniacz l. mn.: pomidorów.
prz|formy|4|Daj kości ___ (psy).|psom|Komu? – celownik l. mn.: psom.
prz|formy|4|Usiedliśmy przy ___ (stoły).|stołach|Przy czym? – miejscownik l. mn.: stołach (oboczność ó : o).
prz|temat|4|Mówię o ___ (drzewo).|drzewie|O czym? – miejscownik: drzewie.
prz|formy|5|Mam dwoje ___ (oko).|oczu|Dopełniacz l. mn. od „oko” (o oczach) to „oczu” – forma wyjątkowa.
prz|formy|5|Przyglądałem się ___ (ludzie).|ludziom|Komu? – celownik l. mn.: ludziom.
prz|formy|5|Rozmawiałem z ___ (ludzie).|ludźmi|Z kim? – narzędnik l. mn.: ludźmi.
prz|formy|5|Wróciliśmy z ___ (Węgry).|Węgier|Skąd? z czego? – dopełniacz od „Węgry”: Węgier.
cz|os|2|Wczoraj Tomek ___ (pójść, czas przeszły) do kina.|poszedł|Tomek – 3. os. lp., r. męski: poszedł.
cz|os|2|Chłopcy ___ (pójść, czas przeszły) na boisko.|poszli|Chłopcy – r. męskoosobowy: poszli.
cz|os|3|Dziewczynki ___ (pójść, czas przeszły) do domu.|poszły|Dziewczynki – r. niemęskoosobowy: poszły.
cz|os|3|Oni ___ (umieć, czas teraźniejszy) pływać.|umieją|Oni umieją (nie: „umią”).
cz|os|3|Oni dobrze ___ (rozumieć, czas teraźniejszy) zadanie.|rozumieją|Oni rozumieją (nie: „rozumią”).
cz|nieos|3|Muszę ___ (bezokolicznik od: wezmę) parasol.|wziąć|Bezokolicznik: wziąć (nie: „wziąść”).
cz|tryb|3|Gdybym miał czas, ___ (pomóc, tryb przypuszczający, ja – chłopiec) ci.|pomógłbym|Ja (chłopiec) + -by: pomógłbym – pisane łącznie.
cz|os|4|Wczoraj ja (Tomek) ___ (przyjść) za późno.|przyszedłem|1. os. lp., r. męski: przyszedłem (nie: „przyszłem”).
cz|tryb|4|___ (włączyć, tryb rozkazujący, ty) światło!|Włącz|Rozkaz: włącz! (od „włączyć”).
cz|tryb|4|___ (jeść, tryb rozkazujący, ty) powoli!|Jedz|Od „jeść”: jedz! („jedź” to od „jechać”).
cz|asp|4|Ola na pewno ___ (zrobić, czas przyszły) to jutro.|zrobi|Czasownik dokonany: czas przyszły prosty – zrobi.
cz|nieos|5|Most ___ (zbudować, forma nieosobowa na -no) w zeszłym roku.|zbudowano|Forma nieosobowa: zbudowano.
cz|str|5|Ciasto zostało ___ (upiec) przez babcię.|upieczone|Strona bierna: zostało upieczone (r. nijaki jak „ciasto”).
pm|stop|2|Ten zeszyt jest ___ (dobry, stopień wyższy) od tamtego.|lepszy|dobry – lepszy – najlepszy.
pm|stop|2|Mój pokój jest ___ (mały, stopień wyższy) niż twój.|mniejszy|mały – mniejszy – najmniejszy.
pm|stop|3|To był ___ (zły, stopień najwyższy) dzień tygodnia.|najgorszy|zły – gorszy – najgorszy.
pm|stop|3|Kasia jest ___ (wysoki, stopień wyższy) od Oli.|wyższa|Kasia – rodzaj żeński: wyższa.
pm|stop|4|Ta książka jest ___ (ciekawy, stopień wyższy) niż film.|ciekawsza|Książka – r. żeński: ciekawsza.
pm|stop|5|Słoń jest ___ (duży, stopień najwyższy) zwierzęciem lądowym.|największym|Jest kim? czym? – narzędnik: największym zwierzęciem.
ps|stop|2|Ola biega ___ (szybko, stopień wyższy) niż ja.|szybciej|szybko – szybciej – najszybciej.
ps|stop|3|Dziś czuję się ___ (dobrze, stopień wyższy).|lepiej|dobrze – lepiej – najlepiej.
ps|stop|4|W czwartek wiało ___ (mocno, stopień najwyższy) w całym tygodniu.|najmocniej|mocno – mocniej – najmocniej.
lb|form|2|W wazonie stoją ___ (2) róże.|dwie|Z rzeczownikiem żeńskim: dwie róże.
lb|form|2|Na boisku grali ___ (2) chłopcy.|dwaj|Z „chłopcy” (mianownik): dwaj chłopcy.
lb|form|3|Do przedszkola przyszło ___ (5, liczebnik zbiorowy) dzieci.|pięcioro|Dzieci → liczebnik zbiorowy: pięcioro.
lb|form|3|Mieszkam na ___ (3, liczebnik porządkowy) piętrze.|trzecim|Na którym piętrze? – trzecim (odmiana jak przymiotnik).
lb|form|4|___ (oba / obie) siostry poszły do kina.|Obie|Z rzeczownikiem żeńskim: obie.
zm|form|2|Weź ___ (ta) kredkę.|tę|Weź co? – biernik: tę kredkę.
zm|form|2|Idziemy ___ (ta) drogą.|tą|Idziemy czym? – narzędnik: tą drogą.
zm|form|3|To prezent dla ___ (on).|niego|Po przyimku: dla niego.
zm|form|3|Poszłam z ___ (ona) do kina.|nią|Z kim? – narzędnik po przyimku: z nią.
zm|form|4|___ (ja, forma z naciskiem) nikt nie pytał o zdanie.|Mnie|Na początku zdania, z naciskiem: mnie.`;
const gapTasks = () => lines(GAP + '\n' + XGAP).map(line => {
  const [d, sd0, lv, text, ok, ex] = line.split('|'); const [sd, kl] = sdKl(sd0);
  return mk('gap', { d: d as DzId, sd, lvl: L(lv), kl, cmd: 'Wpisz poprawną formę wyrazu z nawiasu.', ex }, { text, ok: ok.split(';') });
});

/* =====================================================================
   E. DETEKTYW GRAMATYCZNY – „dział|sd|poziom|zdanie z *błędem*|poprawna;błędna;błędna|wyjaśnienie” (pierwsza opcja poprawna; kolejność losowana w grze) */
const FIX = `cz|os|1|Wczoraj *poszłem* z tatą do kina.|poszedłem;poszedłam;poszłeś|Poprawnie: poszedłem (od „pójść”), nie „poszłem”.
cz|nieos|1|Muszę *wziąść* parasol.|wziąć;wziąźć;wziońć|Bezokolicznik: wziąć.
cz|os|2|Oni nie *rozumią* zadania.|rozumieją;rozumiejom;zrozumią|Poprawnie: rozumieją.
zm|form|2|Daj mi *tą* książkę.|tę;te;tom|Daj co? – biernik: tę książkę.
cz|os|2|Dziewczynki *poszli* do parku.|poszły;poszedł;poszłyśmy|Dziewczynki – r. niemęskoosobowy: poszły.
pm|stop|2|To jest *bardziej_lepszy* pomysł.|lepszy;bardziej dobry;najlepszejszy|„Lepszy” już jest stopniem wyższym – nie dodajemy „bardziej”.
lb|form|2|W wazonie stoją *dwa* róże.|dwie;dwoje;dwóch|Z rzeczownikiem żeńskim: dwie róże.
lb|form|3|*Oba* siostry pojechały na obóz.|Obie;Oboje;Obydwa|Z rzeczownikiem żeńskim: obie.
ps|pp|3|Ten film jest *lepiej* od tamtego.|lepszy;dobrze;najlepiej|Jaki jest film? – przymiotnik: lepszy.
ps|pp|3|Czuję się dziś *dobry*.|dobrze;lepszy;dobro|Czuję się jak? – przysłówek: dobrze.
prz|formy|1|Nie mam *czas* na zabawę.|czasu;czasem;czasy|Po przeczeniu – dopełniacz: nie mam czasu.
zm|form|3|To prezent dla *jego*.|niego;jemu;nim|Po przyimku: dla niego.
cz|os|2|*Włanczam* światło.|Włączam;Włonczam;Wyłanczam|Poprawnie: włączam (od „włączyć”).
cz|os|2|Oni *umią* pływać.|umieją;umiejom;umiem|Poprawnie: umieją.
cz|os|2|Chłopcy *grały* w piłkę.|grali;grał;grałyśmy|Chłopcy – r. męskoosobowy: grali.
zm|form|3|*Ci* psy szczekają.|Te;Tamci;Ten|Psy – r. niemęskoosobowy: te psy.
zm|form|3|*Tamci* dziewczyny czekały.|Tamte;Tamten;Ci|Dziewczyny – r. niemęskoosobowy: tamte.
pm|stop|3|Dziś jest *najbardziej_najzimniejszy* dzień.|najzimniejszy;najzimnejszy;najbardziej zimniejszy|Stopień najwyższy: najzimniejszy (bez „najbardziej”).
cz|os|3|Wczoraj *przyszłem* późno.|przyszedłem;przyszedłam;przyszłęm|Poprawnie: przyszedłem.
zm|form|3|Idziemy *tę* drogą.|tą;te;tej|Idziemy czym? – narzędnik: tą drogą.
zm|form|3|Opowiedz mi o *twój* wakacjach.|twoich;twoje;twoimi|O czym? – miejscownik l. mn.: o twoich wakacjach.
lb|form|3|Pięć *koty* bawiło się w ogrodzie.|kotów;kotom;kotami|Pięć + dopełniacz l. mn.: pięć kotów.
zm|form|3|Napisz ładnie *swój* imię.|swoje;swoja;swojego|Imię – r. nijaki: swoje imię.
pm|rozp|2|Babcia upiekła *smaczną* ciasto.|smaczne;smacznej;smaczny|Ciasto – r. nijaki: smaczne.
pm|rozp|1|*Zielony* trawa rośnie przed domem.|Zielona;Zielone;Zielonej|Trawa – r. żeński: zielona.
cz|os|1|Ola *poszedł* do szkoły.|poszła;poszli;poszło|Ola – r. żeński: poszła.
prz|formy|2|Mieszkam w *Warszawa*.|Warszawie;Warszawy;Warszawą|W czym? – miejscownik: w Warszawie.
prz|formy|2|Jadę do *Kraków*.|Krakowa;Krakowie;Krakowem|Do czego? – dopełniacz: do Krakowa.
prz|formy|2|Nie widziałem *Tomek*.|Tomka;Tomkowi;Tomkiem|Nie widziałem kogo? – dopełniacz: Tomka.
prz|formy|1|Daj kość *pies*.|psu;psa;psem|Komu? – celownik: psu.
zm|form|2|*Ten* zadanie jest trudne.|To;Ta;Tego|Zadanie – r. nijaki: to zadanie.
cz|tryb|4|Gdybym wiedział, *pomógł_by* ci.|pomógłbym;pomógłby;pomogłem|1. os. (ja) + -by, pisane łącznie: pomógłbym.
cz|os|1|Ten pies *szczekają*.|szczeka;szczekam;szczekasz|Pies – 3. os. lp.: szczeka.
cz|os|2|My *idą* do kina.|idziemy;idziecie;idę|My – 1. os. lm.: idziemy.`;
const fixTasks = () => lines(FIX + '\n' + XFIX).map(line => {
  const [d, sd0, lv, s, opts, ex] = line.split('|'); const [sd, kl] = sdKl(sd0);
  const words = s.split(/\s+/); const bad = words.findIndex(w => w.includes('*'));
  const clean = words.map(w => w.replace(/\*/g, '').replace(/_/g, ' '));
  return mk('fix', { d: d as DzId, sd, lvl: L(lv), kl, cmd: 'Znajdź błędny wyraz, dotknij go i wybierz poprawną formę.', ex }, { words: clean, bad, opts: opts.split(';'), ok: [0] });
});

/* =====================================================================
   WYBÓR – „dział|sd(@klasy)|poziom|treść z [wyróżnieniem]|opcja*;opcja;…|wyjaśnienie|typowy błąd (opcjonalnie)”. Gwiazdka = poprawna. */
const CHOICE = `cm|rozp|1|Jaką częścią mowy jest wyraz [radość]?|rzeczownik*;przymiotnik;czasownik;przysłówek|Radość – co? To nazwa uczucia, czyli rzeczownik (abstrakcyjny).
cm|rozp|1|Jaką częścią mowy jest wyraz [zielony]?|przymiotnik*;rzeczownik;przysłówek;liczebnik|Jaki? – zielony. Nazywa cechę → przymiotnik.
cm|rozp|1|Jaką częścią mowy jest wyraz [czytać]?|czasownik*;rzeczownik;przymiotnik;przysłówek|Co robić? – czytać. To bezokolicznik czasownika.
cm|rozp|1|Jaką częścią mowy jest wyraz [siedem]?|liczebnik*;rzeczownik;przysłówek;przymiotnik|Ile? – siedem. Liczebnik główny.
cm|rozp|1|Jaką częścią mowy jest wyraz [głośno]?|przysłówek*;przymiotnik;czasownik;spójnik|Jak? – głośno. Przysłówek.
cm|rozp|1|Jaką częścią mowy jest wyraz [ona]?|zaimek*;rzeczownik;spójnik;partykuła|„Ona” zastępuje rzeczownik (np. Ola) – zaimek.
cm|rozp|1|Jaką częścią mowy jest wyraz [pod]?|przyimek*;spójnik;przysłówek;partykuła|„Pod” łączy się z rzeczownikiem (pod stołem) – przyimek.
cm|rozp|1|Jaką częścią mowy jest wyraz [albo]?|spójnik*;przyimek;partykuła;wykrzyknik|„Albo” łączy dwie możliwości – spójnik.
cm|rozp|1|Jaką częścią mowy jest wyraz [hura]?|wykrzyknik*;partykuła;przysłówek;spójnik|„Hura!” wyraża radość – wykrzyknik.
cm|odm|2|Która grupa zawiera TYLKO części mowy odmienne?|rzeczownik, przymiotnik, zaimek*;rzeczownik, przysłówek, liczebnik;czasownik, przyimek, zaimek;spójnik, partykuła, przymiotnik|Odmienne: rzeczownik, czasownik, przymiotnik, liczebnik, zaimek.
cm|odm|2|Która grupa zawiera TYLKO części mowy nieodmienne?|przysłówek, spójnik, partykuła*;przysłówek, zaimek, przyimek;liczebnik, wykrzyknik, spójnik;przymiotnik, przyimek, partykuła|Nieodmienne: przysłówek, przyimek, spójnik, partykuła, wykrzyknik.
cm|odm|2|Przez co odmienia się czasownik?|przez osoby, liczby, czasy i tryby (w części form także przez rodzaje)*;tylko przez przypadki;przez przypadki i liczby;nie odmienia się|Odmiana czasownika (koniugacja): osoba, liczba, czas, tryb, a w części form – rodzaj.
cm|odm|2|Jak nazywamy odmianę rzeczownika przez przypadki?|deklinacja*;koniugacja;stopniowanie;aspekt|Deklinacja – odmiana przez przypadki; koniugacja – odmiana czasownika.
cm|odm|3|Dlaczego przysłówek jest nieodmienny, choć mówimy „szybko – szybciej”?|bo stopniowanie nie jest odmianą przez przypadki, liczby ani osoby*;bo stopniuje się tylko w mowie potocznej;bo „szybciej” to przymiotnik;to błąd – przysłówek jest odmienny|Stopniowanie tworzy stopnie cechy, a nie formy przypadków czy osób. Przysłówek jest nieodmienny.
cm|kont|3|W zdaniu „Muszę [piec] chleb” wyraz „piec” to:|czasownik*;rzeczownik;przymiotnik;przysłówek|Muszę co robić? – piec. Tu bezokolicznik czasownika.
cm|kont|3|W zdaniu „Kaflowy [piec] grzeje” wyraz „piec” to:|rzeczownik*;czasownik;przysłówek;przymiotnik|Co grzeje? – piec. Tu rzeczownik.
cm|kont|4|W pytaniu „Kawa [czy] herbata?” wyraz „czy” to:|spójnik*;partykuła;przyimek;zaimek|Łączy dwie możliwości – spójnik. W „Czy idziesz?” byłby partykułą.
cm|kont|4|W zdaniu „[Czy] lubisz lody?” wyraz „czy” to:|partykuła*;spójnik;przysłówek;zaimek|Tworzy pytanie – partykuła.
cm|kont|4|W zdaniu „Piękne [rano] przywitało nas słońcem” wyraz „rano” to:|rzeczownik*;przysłówek;przymiotnik;czasownik|Co przywitało? – rano. Ma przy sobie przymiotnik „piękne”, więc tu jest rzeczownikiem.
cm|kont|4|W zdaniu „Był bardzo [dobry] dla zwierząt” wyraz „dobry” to:|przymiotnik*;przysłówek;rzeczownik;czasownik|Jaki był? – dobry. Przymiotnik.
cm|kont|5|W zdaniu „Woda [stała] w wiadrze” wyraz „stała” to:|czasownik*;przymiotnik;rzeczownik;przysłówek|Co robiła woda? – stała (od „stać”). W „stała opłata” byłby przymiotnikiem.
cm|kont|5|W zdaniu „Ta opłata jest [stała]” wyraz „stała” to:|przymiotnik*;czasownik;rzeczownik;przysłówek|Jaka jest opłata? – stała, czyli niezmienna. Przymiotnik.
prz|pyt|1|Na jakie pytania odpowiada dopełniacz?|kogo? czego?*;kogo? co?;komu? czemu?;kim? czym?|Dopełniacz: (nie ma) kogo? czego?
prz|pyt|1|Na jakie pytania odpowiada biernik?|kogo? co?*;kogo? czego?;o kim? o czym?;kto? co?|Biernik: (widzę) kogo? co?
prz|pyt|1|Który przypadek służy do zwracania się do kogoś?|wołacz*;mianownik;celownik;miejscownik|Wołacz: Mamo! Tomku!
prz|pyt|2|Który przypadek występuje ZAWSZE z przyimkiem?|miejscownik*;narzędnik;dopełniacz;biernik|Miejscownik zawsze z przyimkiem: o kocie, w domu, na stole.
prz|formy|2|Jak brzmi wołacz od imienia „Tomek”?|Tomku*;Tomka;Tomkiem;Tomkowi|Wołacz: Tomku!
prz|formy|2|Jak brzmi wołacz od „pani Anna”?|pani Anno*;pani Anny;pani Annie;pani Anną|Wołacz: pani Anno!
prz|formy|3|Która forma dopełniacza l. mn. jest poprawna: „Nie mam …”?|tych butów*;tych butach;tych butami;tych butom|Nie mam kogo? czego? – tych butów.
prz|temat|3|Wskaż końcówkę fleksyjną w formie „kotami”.|-ami*;-mi;-tami;-i|kot-ami: temat „kot”, końcówka „-ami”.
prz|temat|3|Który wyraz ma w mianowniku końcówkę zerową?|stół*;lampa;okno;szkoła|stół-ø: w mianowniku nie słychać końcówki (porównaj: stoł-u).
prz|temat|4|Jaka oboczność występuje w parze „noga – nodze”?|g : dz*;g : ż;o : ó;a : e|nog-a → nodz-e: g wymienia się na dz.
prz|temat|4|Jaka oboczność występuje w parze „ręka – ręce”?|k : c*;k : cz;ę : ą;a : e|ręk-a → ręc-e: k : c.
prz|temat|4|Jaka oboczność występuje w parze „wóz – wozu”?|ó : o*;w : f;z : s;nie ma oboczności|wóz → woz-u: ó wymienia się na o (dlatego piszemy „ó”).
prz|temat|5|W której formie wyrazu „miasto” temat ma oboczność?|(o) mieście*;(z) miastem;(do) miasta;(te) miasta|W „mieście” wymieniają się a : e oraz st : ść.
prz|formy|5|Która forma jest poprawna?|Przyglądam się ludziom.*;Przyglądam się ludźmi.;Przyglądam się ludzi.;Przyglądam się ludziach.|Przyglądam się komu? – celownik l. mn.: ludziom.
prz|formy|5|Która forma jest poprawna?|Rozmawiam z ludźmi.*;Rozmawiam z ludziami.;Rozmawiam z ludziom.;Rozmawiam z ludzi.|Narzędnik l. mn. od „ludzie”: z ludźmi.
rz|rodz|1|Jaki rodzaj ma rzeczownik [okno]?|nijaki*;męski;żeński|To okno – rodzaj nijaki.
rz|rodz|1|Jaki rodzaj ma rzeczownik [mysz]?|żeński*;męski;nijaki|Ta mysz – rodzaj żeński (mimo zakończenia na spółgłoskę).
rz|rodz|2|Jaki rodzaj ma rzeczownik [mężczyzna]?|męski*;żeński;nijaki|Ten mężczyzna – rodzaj męski, choć kończy się na -a.
rz|rodz|2|Jaki rodzaj ma rzeczownik [zwierzę]?|nijaki*;męski;żeński|To zwierzę – rodzaj nijaki.
rz|rodz|2|Który rzeczownik występuje TYLKO w liczbie mnogiej?|nożyczki*;książki;koty;lampy|Nożyczki (narzędzie) mają tylko liczbę mnogą – podobnie drzwi, spodnie, sanki.
rz|rodz|3|Jaki rodzaj gramatyczny ma rzeczownik [studentki]?|niemęskoosobowy*;męskoosobowy;nijaki|Te studentki – rodzaj niemęskoosobowy.
rz|rodz|3|Jaki rodzaj gramatyczny ma rzeczownik [sąsiedzi]?|męskoosobowy*;niemęskoosobowy;nijaki|Ci sąsiedzi – rodzaj męskoosobowy.
rz|rodz|4|Jaki rodzaj gramatyczny ma rzeczownik [psy]?|niemęskoosobowy*;męskoosobowy;nijaki|Te psy – niemęskoosobowy. Męskoosobowe są tylko nazwy mężczyzn i grup z mężczyznami.
rz|wl|1|Który rzeczownik jest nazwą własną?|Wisła*;rzeka;miasto;góra|Wisła – nazwa jednej, konkretnej rzeki; piszemy ją wielką literą.
rz|wl|2|Który rzeczownik jest pospolity?|kot*;Mruczek;Kraków;Bałtyk|„Kot” nazywa każde zwierzę tego gatunku – rzeczownik pospolity.
rz|konk|1|Który rzeczownik jest abstrakcyjny?|przyjaźń*;krzesło;deszcz;jabłko|Przyjaźni nie da się dotknąć – to rzeczownik abstrakcyjny.
rz|konk|2|Który rzeczownik jest konkretny?|wiatr*;odwaga;mądrość;strach|Wiatr to zjawisko, które odczuwamy zmysłami – rzeczownik konkretny.
rz|konk|3|Która grupa zawiera tylko rzeczowniki abstrakcyjne?|tęsknota, szczęście, uczciwość*;tęsknota, ławka, szczęście;sen, kamień, uczciwość;radość, rower, chmura|Uczucia, stany i cechy – rzeczowniki abstrakcyjne.
rz|zyw|1|Który rzeczownik jest osobowy?|nauczycielka*;pies;szafa;wróbel|Nazywa osobę – rzeczownik osobowy.
rz|zyw|2|Który rzeczownik jest żywotny, ale nie osobowy?|koń*;lekarz;stół;dziecko|Koń to zwierzę – żywotny, ale nie nazywa osoby.
cz|os|1|W jakiej osobie jest czasownik [czytasz]?|2. osobie*;1. osobie;3. osobie|Ty czytasz – 2. osoba l. poj.
cz|os|1|W jakiej liczbie jest czasownik [śpiewamy]?|mnogiej*;pojedynczej|My śpiewamy – liczba mnoga.
cz|czas|2|W jakim czasie jest czasownik [napiszę]?|przyszłym*;teraźniejszym;przeszłym|Napiszę (jutro) – czas przyszły prosty.
cz|czas|2|W jakim czasie jest forma [będziemy grać]?|przyszłym złożonym*;przyszłym prostym;teraźniejszym;przeszłym|Będziemy + bezokolicznik – czas przyszły złożony.
cz|os|2|Jaki rodzaj ma forma [pisały]?|niemęskoosobowy*;męskoosobowy;nijaki|One pisały – rodzaj niemęskoosobowy.
cz|czas|3|Który czasownik NIE ma czasu teraźniejszego?|przeczytać*;czytać;biegać;pisać|„Przeczytać” jest dokonany – dokonane nie mają czasu teraźniejszego.
cz|os|3|Określ formę [przyjechaliście].|2. os. lm., czas przeszły, r. męskoosobowy*;1. os. lm., czas przeszły;2. os. lm., czas przyszły;3. os. lm., czas przeszły|Wy przyjechaliście – 2. osoba l. mn., czas przeszły, rodzaj męskoosobowy.
cz|os|4|Określ formę [spałyście].|2. os. lm., czas przeszły, r. niemęskoosobowy*;2. os. lm., czas przeszły, r. męskoosobowy;1. os. lm., czas przeszły;3. os. lp., czas przeszły|Wy (dziewczynki) spałyście – r. niemęskoosobowy.
cz|tryb|1|W jakim trybie jest czasownik: „Zamknij drzwi!”?|rozkazującym*;oznajmującym;przypuszczającym|Polecenie – tryb rozkazujący.
cz|tryb|2|W jakim trybie jest czasownik: „Pojechałabym nad morze”?|przypuszczającym*;oznajmującym;rozkazującym|Cząstka -by → tryb przypuszczający.
cz|tryb|3|Która forma jest zapisana poprawnie?|zrobiłbym*;zrobił bym;zrobił-bym;zrobiłbim|Cząstkę -by z osobową formą czasownika piszemy łącznie.
cz|tryb|4|Która forma to tryb rozkazujący od „jeść” (ty)?|jedz*;jedź;jesz;jadł|„Jedz!” – od jeść. „Jedź!” to rozkaz od jechać.
cz|tryb|4|Która forma to tryb rozkazujący od „jechać” (ty)?|jedź*;jedz;jadę;jechałbyś|„Jedź!” – od jechać.
cz|asp|1|Który czasownik jest niedokonany?|pisać*;napisać;przepisać;zapisać|„Będę pisać” – pasuje, więc niedokonany.
cz|asp|2|Który czasownik jest dokonany?|zjeść*;jeść;jadać;zjadać|„Będę zjeść” – nie pasuje, więc dokonany.
cz|asp|2|Która para to para aspektowa?|brać – wziąć*;brać – zabierać;brać – branie;brać – brał|brać (niedokonany) – wziąć (dokonany).
cz|asp|3|Która para to para aspektowa?|kłaść – położyć*;kłaść – leżeć;kłaść – kładzenie;kłaść – kładł|kłaść (niedokonany) – położyć (dokonany).
cz|asp|3|W zdaniu „Codziennie [czytam] przed snem” czasownik ma aspekt:|niedokonany – czynność się powtarza*;dokonany – czynność jest zakończona|„Codziennie” – powtarzanie, aspekt niedokonany.
cz|asp|4|Która forma jest NIEPOPRAWNA?|będę zrobić*;będę robić;zrobię;będę robił|Czasowniki dokonane nie tworzą czasu przyszłego złożonego.
cz|str|2|W jakiej stronie jest zdanie „Mama ugotowała zupę”?|czynnej*;biernej|Podmiot (mama) wykonuje czynność – strona czynna.
cz|str|2|W jakiej stronie jest zdanie „Zupa została ugotowana przez mamę”?|biernej*;czynnej|Podmiot (zupa) doznaje czynności – strona bierna.
cz|str|3|Przekształć na stronę bierną: „Pies pogryzł kość”.|Kość została pogryziona przez psa.*;Kość pogryzła psa.;Psa pogryzła kość.;Kość została pogryzła psa.|Dopełnienie (kość) staje się podmiotem, sprawca idzie z przyimkiem „przez”.
cz|str|4|Od którego czasownika NIE utworzysz strony biernej?|spać*;malować;budować;czytać|„Spać” nie łączy się z dopełnieniem w bierniku, więc nie tworzy strony biernej.
cz|str|4|Przekształć na stronę czynną: „Drzewa zostały posadzone przez uczniów”.|Uczniowie posadzili drzewa.*;Drzewa posadziły uczniów.;Uczniów posadziły drzewa.;Drzewa posadzili przez uczniów.|Sprawca (uczniowie) staje się podmiotem.
cz|nieos|2|Która forma to bezokolicznik?|nieść*;niosę;niósł;niesiony|Bezokolicznik: co robić? – nieść.
cz|nieos|3|Która forma jest nieosobowa?|umyto*;umyli;umyję;umyj|Forma na -to nie wskazuje wykonawcy.
cz|nieos|4|Które zdanie jest bezpodmiotowe?|Wczoraj naprawiono drogę.*;Wczoraj robotnicy naprawili drogę.;Droga została naprawiona.;Naprawię drogę.|Forma na -no – zdanie bezpodmiotowe. W „Naprawię drogę” jest podmiot domyślny (ja).
cz|im@7-8|3|Który wyraz jest imiesłowem przymiotnikowym czynnym?|śpiewający*;śpiewany;śpiewając;zaśpiewawszy|-ący → imiesłów przymiotnikowy czynny.
cz|im@7-8|3|Który imiesłów jest przymiotnikowy bierny?|malowany*;malujący;malując;namalowawszy|-ny → imiesłów przymiotnikowy bierny.
cz|im@7-8|4|Który imiesłów jest przysłówkowy współczesny?|idąc*;idący;szedłszy;pójście|-ąc → imiesłów przysłówkowy współczesny. „Pójście” to rzeczownik.
cz|im@7-8|5|Które zdanie jest poprawne?|Wracając do domu, spotkałem kolegę.*;Wracając do domu, zaczął padać deszcz.;Czytając książkę, zadzwonił telefon.;Jadąc autobusem, zepsuła się klimatyzacja.|Imiesłów przysłówkowy musi dotyczyć wykonawcy czynności z orzeczenia.
cz|im@7-8|5|Przekształć: „Gdy zjadł obiad, Tomek wyszedł”.|Zjadłszy obiad, Tomek wyszedł.*;Zjadając obiad, Tomek wyszedł.;Zjedzony obiad, Tomek wyszedł.;Tomek, zjadający obiad, wyszedł.|Czynność wcześniejsza → imiesłów przysłówkowy uprzedni (-szy).
pm|rozp|1|Który wyraz jest przymiotnikiem?|wesoły*;wesoło;weselić;wesołość|Jaki? – wesoły.
pm|rozp|2|Wybierz formę zgodną z rzeczownikiem: „Nie widzę … kurtki”.|niebieskiej*;niebieską;niebieska;niebieskie|Kurtki – dopełniacz lp., r. żeński → niebieskiej.
pm|rozp|2|Wybierz formę zgodną z rzeczownikiem: „Rozmawiam z … chłopcem”.|wysokim*;wysokiego;wysokiemu;wysoki|Z kim? – narzędnik → wysokim chłopcem.
pm|rozp|3|Wybierz formę zgodną: „Na łące pasły się … krowy”.|łaciate*;łaciaci;łaciatych;łaciatą|Krowy – rodzaj niemęskoosobowy → łaciate.
pm|rozp|3|Wybierz formę zgodną: „… uczniowie wyszli na boisko”.|Pilni*;Pilne;Pilnych;Pilnymi|Uczniowie – rodzaj męskoosobowy → pilni.
pm|stop|1|Stopień wyższy od „dobry” to:|lepszy*;dobrzejszy;bardziej dobry;najlepszy|dobry – lepszy – najlepszy (nieregularne).
pm|stop|1|Stopień najwyższy od „zły” to:|najgorszy*;najzłejszy;najbardziej zły;gorszy|zły – gorszy – najgorszy.
pm|stop|2|Stopień wyższy od „duży” to:|większy*;dużejszy;bardziej duży;duższy|duży – większy – największy.
pm|stop|2|Stopień wyższy od „wysoki” to:|wyższy*;wysokszy;bardziej wysoki;wyżej|wysoki – wyższy – najwyższy. „Wyżej” to przysłówek.
pm|stop|3|Który przymiotnik stopniuje się OPISOWO?|zmęczony*;miły;ładny;młody|Bardziej zmęczony, najbardziej zmęczony – stopniowanie opisowe.
pm|stop|3|Który przymiotnik się NIE stopniuje?|drewniany*;mocny;tani;stary|„Drewniany” oznacza materiał – nie bywa bardziej lub mniej drewniany.
pm|stop|4|Która forma jest błędna?|bardziej lepszy*;lepszy;najlepszy;bardziej przydatny|Nie łączymy stopniowania nieregularnego z „bardziej”.
pm|stop|4|Stopień wyższy od „lekki” to:|lżejszy*;lekszy;lekciejszy;lekkiejszy|lekki – lżejszy – najlżejszy.
pm|stop|5|„Mały – mniejszy – najmniejszy” to stopniowanie:|nieregularne*;regularne;opisowe|W stopniu wyższym pojawia się inny temat (mniej-) – stopniowanie nieregularne.
ps|rozp|1|Który wyraz jest przysłówkiem?|cicho*;cichy;cisza;ucichnąć|Jak? – cicho.
ps|rozp|1|Na jakie pytania odpowiada przysłówek?|jak? gdzie? kiedy?*;kto? co?;jaki? który?;komu? czemu?|Przysłówek mówi o okolicznościach czynności.
ps|stop|2|Stopień wyższy od „szybko” to:|szybciej*;szybszy;bardziej szybko;szybkiej|szybko – szybciej – najszybciej.
ps|stop|2|Stopień najwyższy od „dobrze” to:|najlepiej*;najlepszy;najdobrzej;lepiej|dobrze – lepiej – najlepiej.
ps|stop|3|Stopień wyższy od „źle” to:|gorzej*;gorszy;źlej;bardziej źle|źle – gorzej – najgorzej.
ps|stop|3|Który przysłówek się NIE stopniuje?|wczoraj*;wolno;daleko;ładnie|„Wczoraj” nie ma stopni.
ps|pp|2|Wybierz poprawne zdanie.|Pies szybko biega.*;Pies szybki biega.;Pies szybkie biega.;Pies szybkością biega.|Biega jak? – szybko (przysłówek przy czasowniku).
ps|pp|3|Wybierz poprawne zdanie.|Ten film jest ciekawszy od tamtego.*;Ten film jest ciekawiej od tamtego.;Ten film jest bardziej ciekawiej.;Ten film jest najciekawiej.|Jaki jest film? – ciekawszy (przymiotnik).
ps|pp|4|W zdaniu „Mówił [wesoło]” wyraz „wesoło” jest:|przysłówkiem*;przymiotnikiem;rzeczownikiem;czasownikiem|Mówił jak? – wesoło.
ps|pp|4|W zdaniu „Było to [wesołe] przedstawienie” wyraz „wesołe” jest:|przymiotnikiem*;przysłówkiem;czasownikiem|Jakie przedstawienie? – wesołe.
lb|rodz|1|Który wyraz jest liczebnikiem porządkowym?|dziesiąty*;dziesięć;dziesięcioro;dziesiątka|Który z kolei? – dziesiąty.
lb|rodz|1|Który wyraz jest liczebnikiem głównym?|osiem*;ósmy;ośmioro;ósemka|Ile? – osiem.
lb|rodz|2|Który wyraz jest liczebnikiem ułamkowym?|półtora*;pierwszy;trzy;troje|Półtora = jeden i pół – liczebnik ułamkowy.
lb|rodz|2|Który wyraz jest liczebnikiem nieokreślonym?|kilka*;cztery;czwarty;czworo|Kilka – nie wiadomo dokładnie ile.
lb|rodz|3|Wyraz [trójkę] w zdaniu „Wylosowałem trójkę” to:|rzeczownik*;liczebnik główny;liczebnik porządkowy;liczebnik zbiorowy|Wylosowałem co? – trójkę. Nazwy cyfr i liczb (dwójka, trójka) to rzeczowniki.
lb|form|2|Wybierz poprawne połączenie.|dwie koleżanki*;dwa koleżanki;dwoje koleżanki;dwaj koleżanki|Z rzeczownikami żeńskimi: dwie.
lb|form|2|Wybierz poprawne połączenie.|dwaj koledzy*;dwa koledzy;dwie koledzy;dwoje koledzy|Z rzeczownikami męskoosobowymi: dwaj koledzy (albo dwóch kolegów).
lb|form|3|Wybierz poprawne połączenie (o chłopcach i dziewczynkach).|troje dzieci*;trzy dzieci;trzej dzieci;troja dzieci|Dzieci → liczebnik zbiorowy: troje.
lb|form|3|Wybierz poprawne połączenie.|obie siostry*;oba siostry;oboje siostry;obaj siostry|Z rzeczownikiem żeńskim: obie.
lb|form|4|Wybierz poprawne połączenie.|dwoje drzwi*;dwa drzwi;dwie drzwi;dwaj drzwi|Rzeczowniki tylko w liczbie mnogiej łączą się z liczebnikami zbiorowymi: dwoje drzwi.
lb|form|4|Wybierz poprawne połączenie.|półtorej godziny*;półtora godziny;półtorej roku;półtory godziny|Półtorej – z rzeczownikami żeńskimi (godziny), półtora – z męskimi i nijakimi (roku).
lb|form|5|Wybierz poprawne zdanie.|Pięciu chłopców grało w piłkę.*;Pięciu chłopców grali w piłkę.;Pięć chłopców grało w piłkę.;Pięciu chłopcy grało w piłkę.|Pięciu chłopców + czasownik w 3. os. lp., r. nijaki: grało.
zm|rodz|1|Który wyraz jest zaimkiem?|my*;mama;mały;mało|„My” zastępuje rzeczowniki – nazwy osób.
zm|zast|2|Jaką część mowy zastępuje zaimek „jaki”?|przymiotnik*;rzeczownik;liczebnik;przysłówek|„Jaki” pyta o cechę – zaimek przymiotny.
zm|zast|2|Jaką część mowy zastępuje zaimek „ile”?|liczebnik*;rzeczownik;przymiotnik;przysłówek|„Ile” – zaimek liczebny.
zm|zast|2|Jaką część mowy zastępuje zaimek „kto”?|rzeczownik*;przymiotnik;liczebnik;przysłówek|„Kto” – zaimek rzeczowny.
zm|zast|3|Jaką część mowy zastępuje zaimek „wtedy”?|przysłówek*;rzeczownik;przymiotnik;liczebnik|„Wtedy” zastępuje przysłówek czasu – zaimek przysłowny.
zm|rodz|3|Który zaimek jest dzierżawczy?|twój*;ty;ten;tamten|„Twój” – czyj? Wskazuje posiadacza.
zm|rodz|3|Który zaimek jest przeczący?|nikt*;ktoś;każdy;kto|„Nikt” przeczy istnieniu wykonawcy.
zm|rodz|3|Który zaimek jest wskazujący?|tamten*;który;mój;czyj|„Tamten” wskazuje.
zm|form|2|Uzupełnij: „Idziemy … ścieżką.”|tą*;tę;te;ta|Idziemy czym? – narzędnik: tą ścieżką.
zm|form|3|Uzupełnij: „Zrobiłem to dla …” (on).|niego*;jego;mu;go|Po przyimku: dla niego.
zm|form|3|Uzupełnij: „Zadzwoń do …” (ja).|mnie*;mi;mną;ja|Po przyimku: do mnie.
zm|form|4|Uzupełnij: „Widzę … w oknie.” (ona)|ją*;nią;jej;niej|Widzę kogo? – biernik: ją („nią” to narzędnik: z nią).
zm|form|5|Uzupełnij: „Opowiedz mi o … wakacjach.” (twój)|twoich*;twoje;twoim;twoimi|O czym? – miejscownik l. mn.: o twoich wakacjach.
nd|pi|1|Który wyraz jest przyimkiem?|przy*;szybko;ale;ach|„Przy” łączy się z rzeczownikiem: przy stole.
nd|sp|1|Który wyraz jest spójnikiem?|lecz*;nad;nie;och|„Lecz” łączy zdania (Chciałem, lecz…).
nd|pt|1|Który wyraz jest partykułą?|nie*;na;i;ach|„Nie” tworzy przeczenie – partykuła.
nd|wy|1|Który wyraz jest wykrzyknikiem?|ojej*;obok;oraz;niech|„Ojej!” wyraża uczucie – wykrzyknik.
nd|pi|2|Wyrażenie przyimkowe to połączenie:|przyimka z rzeczownikiem (lub zaimkiem)*;spójnika z czasownikiem;dwóch przymiotników;przysłówka z czasownikiem|Np. na stole, dla niego.
nd|pi|2|W którym zdaniu jest wyrażenie przyimkowe?|Kot śpi pod stołem.*;Kot słodko śpi.;Kot i pies śpią.;Kot nie śpi.|„Pod stołem” – przyimek + rzeczownik.
nd|sp|3|Przed którym spójnikiem zawsze stawiamy przecinek?|ale*;i;lub;albo|Przed „ale”, „a”, „lecz”, „więc” stawiamy przecinek. Przed pojedynczym „i”, „lub”, „albo” – zwykle nie.
nd|pt|3|Która partykuła pomaga tworzyć tryb rozkazujący w 3. osobie?|niech*;nie;czy;chyba|Niech on przyjdzie!
nd|pt|3|Jak piszemy „nie” z czasownikiem?|osobno, np. nie wiem*;razem, np. niewiem;z łącznikiem, np. nie-wiem|„Nie” z czasownikami piszemy osobno (wyjątki to np. niepokoić, nienawidzić).
nd|pt|4|Jak piszemy „nie” z przymiotnikiem w stopniu równym?|razem, np. niemiły*;osobno, np. nie miły;z łącznikiem, np. nie-miły|Łącznie – chyba że jest przeciwstawienie: nie miły, lecz surowy.
nd|wy|4|Wyraz [bum] w wypowiedzeniu „Bum! Spadła książka” to:|wykrzyknik dźwiękonaśladowczy*;rzeczownik;partykuła;przysłówek|Naśladuje dźwięk – wykrzyknik.
nd|pi|5|Z jakim przypadkiem łączy się „na” w zdaniu „Czekam na autobus”?|z biernikiem*;z miejscownikiem;z dopełniaczem;z narzędnikiem|Czekam na co? – biernik. W „Leżę na kocu” „na” łączy się z miejscownikiem.
cs|po|1|Wskaż podmiot w zdaniu „Kot pije mleko”.|kot*;pije;mleko;nie ma podmiotu|Kto pije? – kot.
cs|po|1|Wskaż orzeczenie w zdaniu „Mała Ola rysuje konia”.|rysuje*;Ola;mała;konia|Co robi Ola? – rysuje.
cs|po|2|Jaki podmiot jest w zdaniu „Poszliśmy do kina”?|domyślny (my)*;gramatyczny;szeregowy;nie ma podmiotu|Kto poszedł? – my. Poznajemy to po końcówce czasownika.
cs|po|2|Jaki podmiot jest w zdaniu „Kot i pies spali na kocu”?|szeregowy*;domyślny;logiczny|Kilku wykonawców połączonych spójnikiem – podmiot szeregowy.
cs|po|3|Które zdanie jest bezpodmiotowe?|Grzmi.*;Pies szczeka.;Idę do domu.;Ola śpi.|„Grzmi” – nie ma wykonawcy czynności.
cs|po|3|Jakie orzeczenie jest w zdaniu „Tata jest strażakiem”?|imienne*;czasownikowe;nie ma orzeczenia|Łącznik „jest” + orzecznik „strażakiem” – orzeczenie imienne.
cs|po|4|Jakie orzeczenie jest w zdaniu „Tata gasi pożar”?|czasownikowe*;imienne|Osobowa forma czasownika – orzeczenie czasownikowe.
cs|po|4|Jaki podmiot jest w zdaniu „Nie było Tomka w szkole”?|logiczny („Tomka”)*;domyślny;gramatyczny („w szkole”);nie ma podmiotu|Wykonawca stoi w dopełniaczu – podmiot logiczny.
cs|przyd|1|Wskaż przydawkę w zdaniu „Mam nowy plecak”.|nowy*;mam;plecak|Jaki plecak? – nowy.
cs|przyd|2|Wskaż przydawkę w zdaniu „Pożyczyłem rower brata”.|brata*;rower;pożyczyłem|Czyj rower? – brata. Przydawką może być też rzeczownik.
cs|przyd|3|Wskaż przydawkę w zdaniu „Dostałem sweter z wełny”.|z wełny*;sweter;dostałem|Jaki sweter? z czego? – z wełny (przydawka przyimkowa).
cs|przyd|4|Ile przydawek jest w zdaniu „Małe kotki piły ciepłe mleko z niebieskiej miski”?|3*;2;4;1|Jakie kotki? – małe; jakie mleko? – ciepłe; jakiej miski? – niebieskiej.
cs|dop|1|Wskaż dopełnienie w zdaniu „Ola czyta komiks”.|komiks*;Ola;czyta|Czyta co? – komiks (biernik).
cs|dop|2|Wskaż dopełnienie w zdaniu „Pomagam dziadkowi”.|dziadkowi*;pomagam|Pomagam komu? – dziadkowi (celownik).
cs|dop|3|W zdaniu „Marzę o wakacjach” wyrażenie „o wakacjach” to:|dopełnienie*;okolicznik;przydawka;podmiot|Marzę o czym? – pytanie miejscownika → dopełnienie.
cs|dop|4|W zdaniu „Nie lubię szpinaku” wyraz „szpinaku” to:|dopełnienie*;podmiot logiczny;przydawka;okolicznik|Nie lubię czego? – dopełnienie w dopełniaczu.
cs|ok|1|Wskaż okolicznik czasu w zdaniu „Jutro pojadę na wycieczkę”.|jutro*;pojadę;na wycieczkę|Kiedy? – jutro. („Na wycieczkę” to okolicznik celu – po co?)
cs|ok|2|Jakim okolicznikiem jest „w ogrodzie” w zdaniu „Bawimy się w ogrodzie”?|miejsca*;czasu;sposobu;przyczyny|Gdzie? – w ogrodzie.
cs|ok|2|Jakim okolicznikiem jest „powoli” w zdaniu „Żółw szedł powoli”?|sposobu*;miejsca;czasu;celu|Jak? – powoli.
cs|ok|3|Jakim okolicznikiem jest „z zimna” w zdaniu „Drżał z zimna”?|przyczyny*;sposobu;miejsca;celu|Dlaczego? – z zimna.
cs|ok|4|W zdaniu „Siedzę na ławce” wyrażenie „na ławce” to:|okolicznik miejsca*;dopełnienie;przydawka;podmiot|Gdzie siedzę? – na ławce. Pytanie o miejsce → okolicznik.
cs|ok|5|W którym zdaniu wyrażenie przyimkowe jest DOPEŁNIENIEM?|Myślę o wakacjach.*;Jadę nad morze.;Wrócę po obiedzie.;Siedzę przy oknie.|„Myślę o czym?” – pytanie przypadka → dopełnienie. Pozostałe: dokąd? kiedy? gdzie? – okoliczniki.
sk|typ|1|Jakie to wypowiedzenie: „Czy pójdziesz ze mną?”|pytające*;oznajmujące;rozkazujące|Zadaje pytanie.
sk|typ|1|Jakie to wypowiedzenie: „Zamknij okno.”|rozkazujące*;oznajmujące;pytające|Wydaje polecenie (choć kończy się kropką).
sk|typ|2|Które wypowiedzenie jest zdaniem?|Ola maluje obraz.*;Cisza!;Zakaz wjazdu.;Wszyscy do klasy!|Ma osobową formę czasownika – „maluje”.
sk|typ|2|Które zdanie jest nierozwinięte?|Ptaki śpiewają.*;Ptaki śpiewają rano.;Małe ptaki śpiewają.;Ptaki śpiewają piosenki.|Tylko podmiot i orzeczenie.
sk|rown|3|Który zapis jest równoważnikiem zdania?|Uwaga, zły pies!*;Pies jest zły.;Pies szczeka.;Uważaj na psa!|Nie ma osobowej formy czasownika.
sk|rown|3|Przekształć równoważnik „Powrót do domu o zmroku” na zdanie.|Wróciliśmy do domu o zmroku.*;Powrót do domu.;Do domu o zmroku!;Powrotny dom o zmroku.|Dodajemy osobową formę czasownika – „wróciliśmy”.
sk|zl|3|Ile zdań składowych ma wypowiedzenie „Gdy wrócę, zadzwonię do ciebie”?|2*;1;3|Dwa orzeczenia: wrócę, zadzwonię.
sk|zl|3|„Lubię kino, ale wolę teatr” to zdanie złożone:|współrzędnie przeciwstawne*;współrzędnie łączne;podrzędnie;współrzędnie rozłączne|Spójnik „ale” – przeciwstawienie.
sk|zl|3|„Zjem lody lub wypiję sok” to zdanie złożone:|współrzędnie rozłączne*;współrzędnie łączne;podrzędnie;współrzędnie wynikowe|„Lub” – wybór jednej z możliwości.
sk|zl|4|„Było późno, więc poszliśmy spać” to zdanie złożone:|współrzędnie wynikowe*;podrzędnie;współrzędnie łączne;współrzędnie przeciwstawne|„Więc” – skutek, wynik.
sk|zl|4|„Wiem, że jutro jest sprawdzian” to zdanie złożone:|podrzędnie*;współrzędnie łączne;współrzędnie wynikowe;to zdanie pojedyncze|Wiem co? – że jutro jest sprawdzian. Zdanie podrzędne odpowiada na pytanie zadane od nadrzędnego.
sk|zl|4|W którym wypowiedzeniu brakuje przecinka?|Wiem że przyjdziesz.*;Śpiewam piosenkę.;Weź jabłko lub gruszkę.;Ola i Ala grają.|Przed „że” stawiamy przecinek: Wiem, że przyjdziesz.
sk|zl@7-8|5|Ile zdań składowych ma wypowiedzenie: „Gdy wróciłem, mama spała, a tata czytał gazetę, którą kupił rano”?|4*;3;2;5|Orzeczenia: wróciłem, spała, czytał, kupił – cztery zdania składowe (wypowiedzenie wielokrotnie złożone).
sk|przek|5|Przekształć na zdanie pojedyncze: „Gdy skończyła się lekcja, wyszliśmy na boisko”.|Po lekcji wyszliśmy na boisko.*;Lekcja się skończyła i wyszliśmy.;Gdy lekcja, boisko.;Skończona lekcja, boisko.|Zdanie podrzędne zamieniamy na okolicznik czasu: po lekcji.
sk|przek@7-8|4|Przekształć na mowę zależną: Ola powiedziała: „Jestem zmęczona”.|Ola powiedziała, że jest zmęczona.*;Ola powiedziała, że jestem zmęczona.;Ola powiedziała: jest zmęczona.;Ola powiedziała, jestem zmęczona.|W mowie zależnej zmieniamy osobę (jestem → jest) i dodajemy „że”.
zw|typ|1|Jaki to związek: „mądra sowa”?|zgody*;rządu;przynależności|Mądra sowa – mądrej sowy: oba wyrazy zmieniają formę.
zw|typ|2|Jaki to związek: „czytam książkę”?|rządu*;zgody;przynależności|Czytałem, przeczytamy książkę – „książkę” zostaje bez zmian: związek rządu.
zw|typ|2|Jaki to związek: „biegnie szybko”?|przynależności*;zgody;rządu|„Szybko” jest nieodmienne – związek przynależności.
zw|typ|3|Jaki to związek: „boję się burzy”?|rządu*;zgody;przynależności|Bałem się, będziemy się bać burzy – dopełniacz zostaje.
zw|typ|3|Jaki to związek: „lubię pływać”?|przynależności*;rządu;zgody|Bezokolicznik nie zmienia formy – związek przynależności.
zw|nad|3|Wskaż wyraz nadrzędny w związku „zielony liść”.|liść*;zielony|Od rzeczownika pytamy: jaki liść? – zielony (podrzędny).
zw|nad|3|Wskaż wyraz nadrzędny w związku „pomagam mamie”.|pomagam*;mamie|Pomagam komu? – mamie (podrzędny).
zw|typ|4|Jaki to związek: „pięć kotów”?|rządu*;zgody;przynależności|Liczebnik „pięć” wymaga dopełniacza (kotów) – związek rządu.
zw|typ|4|Jaki to związek: „dwa koty”?|zgody*;rządu;przynależności|Dwóch kotów, dwoma kotami – oba wyrazy zmieniają formę: związek zgody.
zw|typ|5|Jaki związek tworzą podmiot i orzeczenie?|związek główny*;związek zgody;związek rządu;związek przynależności|Podmiot z orzeczeniem tworzą związek główny; zgoda, rząd i przynależność to związki poboczne.
zw|nad|5|Ile związków pobocznych jest w zdaniu „Mała Ola chętnie czyta książki”?|3*;2;4;1|mała Ola (zgody), chętnie czyta (przynależności), czyta książki (rządu). „Ola czyta” – związek główny.
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „las”?|lasso*;leśnik;lesisty;zalesić|„Lasso” nie pochodzi od „las” – tylko podobnie brzmi.
sl|rodz|3|Który wyraz należy do rodziny wyrazu „ogród”?|ogrodnik*;ogrom;ogórek;orzech|Ogrodnik – ten, kto uprawia ogród.
sl|bud|4|Jaki jest formant w wyrazie „kotek”?|-ek*;kot-;-tek;ko-|Kotek = mały kot: podstawa kot-, formant -ek.
sl|bud|4|Co jest formantem w wyrazie „przepisać”?|przedrostek prze-*;przyrostek -ać;podstawa pis-|Przepisać ← pisać + prze-.
sl|bud|4|Który wyraz jest podstawowy w parze „ogród – ogrodnik”?|ogród*;ogrodnik|Ogrodnik to ten, kto uprawia ogród – definicja zawiera wyraz podstawowy.
sl|bud|4|Wybierz definicję słowotwórczą wyrazu „malarz”.|ten, kto maluje*;rzecz do malowania;miejsce, gdzie się maluje;mały obraz|Malarz – ten, kto maluje (formant -arz).
sl|bud|5|Jaki rdzeń mają wyrazy: ręka, ręczny, rączka?|ręk- / ręc- / rącz- (z obocznościami)*;rę-;-ka;tylko „ręka”|Rdzeń to wspólna część wyrazów pokrewnych; może występować w kilku postaciach.
sl|zloz|5|Jakim wyrazem złożonym jest „Wielkanoc”?|zrostem*;złożeniem;zestawieniem;nie jest złożony|Zrost – wyrazy zrośnięte bez łącznika (wielka + noc).
sl|zloz|5|Jakim wyrazem złożonym jest „wodospad”?|złożeniem*;zrostem;zestawieniem|Złożenie – części połączone łącznikiem -o- (wod-o-spad).
sl|zloz|5|Jakim wyrazem złożonym jest „panna młoda”?|zestawieniem*;złożeniem;zrostem|Zestawienie – kilka wyrazów pisanych osobno, tworzących jedną nazwę.
fo|gl|1|Ile liter ma wyraz „chata”?|5*;4;6;3|c-h-a-t-a: 5 liter (ale 4 głoski).
fo|gl|1|Ile głosek ma wyraz „chata”?|4*;5;3;6|ch-a-t-a: „ch” to jedna głoska.
fo|gl|2|Który wyraz ma więcej liter niż głosek?|szafa*;mama;lato;okno|„Sz” to dwie litery, ale jedna głoska.
fo|gl|2|Ile głosek ma wyraz „siano”?|4*;5;3;6|ś-a-n-o: „i” tylko zmiękcza.
fo|gl|3|Ile głosek ma wyraz „dzwon”?|4*;5;3;6|dz-w-o-n: „dz” to jedna głoska.
fo|syl|1|Ile sylab ma wyraz „samochód”?|3*;2;4|sa-mo-chód.
fo|syl|2|Ile sylab ma wyraz „kiedyś”?|2*;3;1|kie-dyś – „i” zmiękcza „k” i nie tworzy sylaby.
fo|syl|2|Na którą sylabę pada akcent w wyrazie „telefon”?|le*;te;fon|Akcent pada zwykle na przedostatnią sylabę: te-LE-fon.
fo|syl@7-8|4|Jak akcentujemy wyraz „matematyka”?|ma-te-MA-ty-ka*;ma-te-ma-TY-ka;MA-te-ma-ty-ka;ma-TE-ma-ty-ka|Wyjątek: w wyrazach na -yka pochodzenia greckiego akcent pada na trzecią sylabę od końca.
fo|syl@7-8|4|Jak akcentujemy wyraz „byliśmy”?|BY-liś-my*;by-LIŚ-my;by-liś-MY|1. os. l. mn. czasu przeszłego – akcent na trzeciej sylabie od końca.
fo|dzw|1|Która głoska jest dźwięczna?|b*;p;t;k|Przy „b” drgają więzadła głosowe.
fo|dzw|2|Która głoska tworzy parę bezdźwięczną z „w”?|f*;p;s;b|Para: w – f.
fo|dzw|2|Która głoska jest miękka?|ś*;s;sz;z|ś – spółgłoska miękka.
fo|dzw|3|Która grupa zawiera tylko głoski bezdźwięczne?|p, t, k, f*;b, d, g, w;p, d, k, w;m, n, l, r|p, t, k, f – bezdźwięczne.
fo|upod@7-8|4|Jak wymawiamy wyraz „chleb”?|[chlep]*;[chleb];[chleba]|Na końcu wyrazu dźwięczne „b” traci dźwięczność – ubezdźwięcznienie.
fo|upod@7-8|4|Jakie upodobnienie zachodzi w wyrazie „łódka”?|wsteczne (d → t przed k)*;postępowe;nie zachodzi|„d” upodabnia się do następnego, bezdźwięcznego „k”: [łutka].
fo|upod@7-8|5|Jakie upodobnienie zachodzi w wyrazie „twój”?|postępowe*;wsteczne;nie zachodzi|„w” po bezdźwięcznym „t” brzmi jak [f]: [tfuj].
fo|upod@7-8|5|Co zachodzi w wyrazie „prośba”?|udźwięcznienie wsteczne (ś → ź)*;ubezdźwięcznienie postępowe;nic – wymawiamy tak, jak piszemy|„ś” przed dźwięcznym „b” brzmi jak [ź]: [proźba].`;
const choiceTasks = () => lines(CHOICE + '\n' + XCHOICE + '\n' + moreForms).map(line => {
  const [d, sd0, lv, text, opts, ex, err] = line.split('|'); const [sd, kl] = sdKl(sd0);
  const o = opts.split(';'); const ok = o.map((x, i) => x.endsWith('*') ? i : -1).filter(i => i >= 0);
  return mk('choice', { d: d as DzId, sd, lvl: L(lv), kl, cmd: 'Wybierz poprawną odpowiedź.', ex, err }, { text, opts: o.map(x => x.replace(/\*$/, '')), ok });
});

/* =====================================================================
   B. SORTOWANIE – „dział|sd|poziom|polecenie|kat1;kat2|element:nrKat;…|wyjaśnienie” */
const SORT = `cm|odm|2|Rozdziel wyrazy na odmienne i nieodmienne.|odmienne;nieodmienne|lampa:0;wysoki:0;pod:1;czytać:0;ale:1;wczoraj:1;trzy:0;och:1|Odmienne: rzeczownik, czasownik, przymiotnik, liczebnik, zaimek. Pozostałe nie odmieniają się.
cm|rozp|1|Przyporządkuj wyrazy do części mowy.|rzeczownik;czasownik;przymiotnik|ławka:0;skakać:1;kolorowy:2;gruszka:0;myśleć:1;mądry:2|Kto? co? / co robić? / jaki?
ps|pp|2|Przymiotnik czy przysłówek?|przymiotnik;przysłówek|cichy:0;cicho:1;smutny:0;smutno:1;prędki:0;prędko:1|Przymiotnik: jaki? Przysłówek: jak?
rz|rodz|3|Przyporządkuj rzeczowniki do rodzajów.|męski;żeński;nijaki|krzesło:2;lampa:1;dąb:0;dziecko:2;noc:1;kierowca:0|Sprawdź zaimkiem: ten / ta / to. Pułapki: ta noc, ten kierowca.
rz|rodz|3|Męskoosobowy czy niemęskoosobowy?|męskoosobowy;niemęskoosobowy|studenci:0;studentki:1;psy:1;lekarze:0;krzesła:1;panowie:0|Ci (mężczyźni) – męskoosobowy; te – niemęskoosobowy.
cz|asp|2|Aspekt dokonany czy niedokonany?|niedokonany;dokonany|czytać:0;przeczytać:1;robić:0;zrobić:1;brać:0;wziąć:1|Test „będę + czasownik”: pasuje → niedokonany.
rz|konk|2|Konkretny czy abstrakcyjny?|konkretny;abstrakcyjny|stół:0;nadzieja:1;deszcz:0;smutek:1;chmura:0;wiedza:1|Konkretne odbieramy zmysłami, abstrakcyjne to uczucia, cechy, pojęcia.
lb|rodz|3|Przyporządkuj liczebniki do rodzajów.|główny;porządkowy;zbiorowy;ułamkowy;nieokreślony|trzy:0;trzeci:1;troje:2;pół:3;kilka:4;setny:1|ile? / który z kolei? / zbiorowy (dzieci) / część / nie wiadomo dokładnie ile.
zm|zast|4|Jaką część mowy zastępuje zaimek?|rzeczownik;przymiotnik;liczebnik;przysłówek|kto:0;jaki:1;ile:2;gdzie:3;coś:0;czyj:1|Rzeczowne (kto, coś), przymiotne (jaki, czyj), liczebne (ile), przysłowne (gdzie).
nd|pi|3|Przyporządkuj nieodmienne części mowy.|przyimek;spójnik;partykuła;wykrzyknik|w:0;i:1;nie:2;ach:3;przez:0;lecz:1;niech:2;ojej:3|Przyimek + rzeczownik; spójnik łączy; partykuła zmienia znaczenie; wykrzyknik – uczucie.
fo|dzw|2|Dźwięczna czy bezdźwięczna?|dźwięczna;bezdźwięczna|b:0;p:1;z:0;s:1;g:0;k:1;ż:0;sz:1|Pary: b–p, z–s, g–k, ż–sz.
sk|rown|3|Zdanie czy równoważnik zdania?|zdanie;równoważnik|Pada śnieg.:0;Cisza!:1;Ola czyta.:0;Zakaz kąpieli.:1;Idę spać.:0;Wszyscy na boisko!:1|Zdanie ma osobową formę czasownika.
zw|typ|4|Jaki to związek?|zgody;rządu;przynależności|mądry pies:0;czytam gazetę:1;idzie powoli:2;moja klasa:0;boję się ciemności:1;bardzo wysoki:2|Zgoda – oba wyrazy zmieniają formę; rząd – nadrzędny narzuca przypadek; przynależność – podrzędny się nie odmienia.
cz|str|3|Strona czynna czy bierna?|czynna;bierna|Kot złapał mysz.:0;Mysz została złapana.:1;Tata myje auto.:0;Auto jest myte przez tatę.:1;Ola pisze list.:0;List został napisany.:1|Bierna: zostać / być + forma na -ny, -ony, -ty.
cz|tryb|3|Przyporządkuj formy do trybów.|oznajmujący;rozkazujący;przypuszczający|czytam:0;czytaj:1;czytałbym:2;niech czyta:1;czytałem:0;przeczytałabyś:2|Fakt / polecenie / -by.
cz|im@7-8|5|Przyporządkuj imiesłowy.|przymiotnikowy czynny;przymiotnikowy bierny;przysłówkowy współczesny;przysłówkowy uprzedni|czytający:0;czytany:1;czytając:2;przeczytawszy:3;śpiewający:0;zrobiony:1|-ący / -ny, -ony, -ty / -ąc / -łszy, -wszy.
sk|zl|4|Złożone współrzędnie czy podrzędnie?|współrzędnie;podrzędnie|Wiem, że przyjdziesz.:1;Ola śpiewa, a Ala tańczy.:0;Wróciłem, bo padało.:1;Padało, więc zostałem.:0;Mam psa, który lubi pływać.:1;Zjem obiad i pójdę na spacer.:0|Podrzędne odpowiada na pytanie zadane od zdania nadrzędnego.`;
const sortTasks = () => lines(SORT + '\n' + XSORT).map(line => {
  const [d, sd0, lv, cmd, cats, items, ex] = line.split('|'); const [sd, kl] = sdKl(sd0);
  const it = items.split(';').map(x => { const k = x.lastIndexOf(':'); return [x.slice(0, k), +x.slice(k + 1)] as const; });
  return mk('sort', { d: d as DzId, sd, lvl: L(lv), kl, cmd, ex }, { items: it.map(x => x[0]), cats: cats.split(';'), ok: it.map(x => x[1]) });
});

/* =====================================================================
   H. DOPASUJ PARY – „dział|sd|poziom|polecenie|lewa=prawa;…” */
const PAIRS = `prz|pyt|1|Połącz przypadek z pytaniami.|mianownik=kto? co?;dopełniacz=kogo? czego?;celownik=komu? czemu?;biernik=kogo? co?;narzędnik=(z) kim? (z) czym?;miejscownik=(o) kim? (o) czym?;wołacz=o!
prz|pyt|1|Połącz przypadek z pomocnikiem.|dopełniacz=nie ma…;celownik=przyglądam się…;biernik=widzę…;narzędnik=idę z…;miejscownik=mówię o…
cs|mapa|2|Połącz część zdania z pytaniami.|podmiot=kto? co?;orzeczenie=co robi? co się z nim dzieje?;przydawka=jaki? który? czyj?;okolicznik=gdzie? kiedy? jak?
cm|rozp|1|Połącz część mowy z przykładem.|rzeczownik=radość;czasownik=myśleć;przymiotnik=miękki;liczebnik=sto;przysłówek=daleko
cz|tryb|2|Połącz tryb z przykładem.|oznajmujący=czytam;rozkazujący=czytaj!;przypuszczający=czytałbym
pm|stop|2|Połącz przymiotnik ze stopniem wyższym.|dobry=lepszy;zły=gorszy;duży=większy;mały=mniejszy
cz|asp|3|Połącz czasowniki w pary aspektowe.|brać=wziąć;kłaść=położyć;mówić=powiedzieć;oglądać=obejrzeć
sk|typ|2|Połącz pojęcie z wyjaśnieniem.|równoważnik zdania=nie ma osobowej formy czasownika;zdanie złożone=ma co najmniej dwa orzeczenia;zdanie nierozwinięte=ma tylko podmiot i orzeczenie;wypowiedzenie pytające=zadaje pytanie
zw|typ|3|Połącz związek z opisem.|zgody=oba wyrazy zmieniają formę razem;rządu=wyraz nadrzędny narzuca przypadek;przynależności=wyraz podrzędny się nie odmienia
lb|rodz|2|Połącz rodzaj liczebnika z przykładem.|główny=sześć;porządkowy=szósty;zbiorowy=sześcioro;ułamkowy=pół;nieokreślony=kilka
sl|bud|4|Połącz pojęcie z wyjaśnieniem.|formant=element dodany do podstawy;podstawa słowotwórcza=część wspólna z wyrazem podstawowym;rdzeń=wspólna część rodziny wyrazów;zrost=Wielkanoc
fo|gl|2|Połącz pojęcie z wyjaśnieniem lub przykładem.|głoska=najmniejszy słyszalny dźwięk mowy;litera=znak, którym zapisujemy głoskę;dwuznak=sz;sylaba=część wyrazu z samogłoską
zm|rodz|3|Połącz rodzaj zaimka z przykładem.|osobowy=ty;dzierżawczy=nasz;wskazujący=tamten;pytający=czyj?;przeczący=nic
cz|im@7-8|4|Połącz zakończenie z rodzajem imiesłowu.|-ący=przymiotnikowy czynny;-ny / -ony / -ty=przymiotnikowy bierny;-ąc=przysłówkowy współczesny;-wszy=przysłówkowy uprzedni
fo|upod@7-8|5|Połącz wyraz z tym, co w nim zachodzi.|łódka=upodobnienie wsteczne;kwiat=upodobnienie postępowe;grzyb=ubezdźwięcznienie na końcu wyrazu`;
const pairTasks = () => lines(PAIRS + '\n' + XPAIRS).map(line => {
  const [d, sd0, lv, cmd, ps] = line.split('|'); const [sd, kl] = sdKl(sd0);
  const pairs = ps.split(';').map(p => p.split('=') as [string, string]);
  return mk('pairs', { d: d as DzId, sd, lvl: L(lv), kl, cmd, ex: pairs.map(p => `${p[0]} – ${p[1]}`).join('; ') }, { pairs });
});

/* =====================================================================
   D. KONSTRUKTOR ZDAŃ – „dział|sd|poziom|cząstki|błędne cząstki|znak końcowy|pierwsza (opcjonalnie)”.
   Poprawny jest każdy szyk z dokładnie tymi cząstkami (polski szyk jest swobodny); `first` wymusza np. „czy” na początku. */
const BUILD = `prz|formy|1|kot;pije;mleko|kotem;mlekiem|.
prz|formy|1|Ola;czyta;książkę|książką;Olą|.
prz|formy|1|mama;gotuje;zupę|zupa;mamą|.
pm|rozp|2|mały pies;szczeka|małe pies;szczekają|.
prz|formy|2|dzieci;bawią się;w parku|w park;bawi się|.
sk|typ|2|czy;masz;ołówek|ołówkiem;ołówku|?|czy
prz|kont|2|Tomek;nie zjadł;zupy|zupę;zjadła|.
cz|czas|2|wczoraj;padał;deszcz|będzie padać;deszczem|.
lb|form|3|dwie dziewczynki;grają;w piłkę|dwa dziewczynki;gra|.
rz|rodz|3|ci chłopcy;grali;w szachy|te chłopcy;grały|.
prz|formy|3|Ola;pomaga;babci|babcię;babcią|.
cz|czas|3|jutro;pojedziemy;do babci|do babcią;pojechaliśmy|.
pm|rozp|3|babcia;piecze;pyszne ciasto|pyszny ciasto;pyszną ciasto|.
cz|os|3|uczniowie;piszą;trudny sprawdzian|trudnego sprawdzianu;piszemy|.
cz|tryb|3|niech;Tomek;przyjdzie;jutro|przyszedł;przyjdę|!|niech
prz|kont|4|nie widzę;twojego brata|twój brat;twojemu bratu|.
zm|form|4|weź;tę książkę|tą książkę;ta książka|!
zm|form|4|rozmawiam;z nimi|z nich;z niemi|.
lb|form|4|pięciu chłopców;grało;w piłkę|pięć chłopców;grali|.
lb|form|4|obie siostry;poszły;do kina|oba siostry;poszli|.
prz|kont|4|nie lubię;zimnej herbaty|zimną herbatę;zimna herbata|.
cz|str|5|most;został zbudowany;przez robotników|przez robotnikami;zbudował|.
cz|str|5|ciasto;zostało upieczone;przez babcię|przez babcią;upiekło|.
cz|tryb|5|czy;pojechałbyś;ze mną;nad morze|pojechał byś;nad morzem|?|czy`;
const buildTasks = () => lines(BUILD + '\n' + XBUILD).map(line => {
  const [d, sd0, lv, parts, wrong, end, first] = line.split('|'); const [sd, kl] = sdKl(sd0);
  const p = parts.split(';'); const model = cap(p.join(' ')) + end;
  return mk('build', { d: d as DzId, sd, lvl: L(lv), kl, cmd: 'Wybierz właściwe cząstki i ułóż z nich zdanie. Szyk w polszczyźnie jest swobodny – liczy się poprawna forma.', ex: `Przykładowy szyk neutralny: „${model}”. Gra sprawdza dobór cząstek. Porównaj ich kolejność z przykładem.` },
    { parts: p, wrong: wrong.split(';'), end, model, ...(first ? { first } : {}) });
});

/* =====================================================================
   G. MAPA ZDANIA – „poziom|cząstka:kod …” (kod: pod orz przyd dop ok; „-” = nie jest częścią zdania, np. spójnik). Podkreślnik = spacja w cząstce. */
const MAP = `2|Mały:przyd kot:pod pije:orz mleko:dop
2|Ola:pod rysuje:orz kolorowy:przyd obrazek:dop
2|Wczoraj:ok padał:orz deszcz:pod
2|Pies:pod szczekał:orz głośno:ok
2|Ptaki:pod śpiewają:orz rano:ok
3|Mój:przyd brat:pod czyta:orz ciekawą:przyd książkę:dop
3|Dzieci:pod bawiły_się:orz w_parku:ok
3|Babcia:pod upiekła:orz wnukom:dop pyszne:przyd ciasto:dop
3|Jutro:ok pojedziemy:orz nad_morze:ok
3|Tata:pod naprawił:orz rower:dop w_garażu:ok
3|Kot:pod złapał:orz szarą:przyd mysz:dop
3|Słońce:pod mocno:ok grzało:orz
4|Wieczorem:ok mama:pod czytała:orz dzieciom:dop baśnie:dop
4|Rower:pod brata:przyd stał:orz w_garażu:ok
4|Ola:pod myśli:orz o_wakacjach:dop
4|Zmęczony:przyd turysta:pod szedł:orz powoli:ok pod_górę:ok
4|Ala:pod i:- Ola:pod grają:orz w_tenisa:dop
4|Tata:pod jest_lekarzem:orz
4|Uczniowie:pod pomagali:orz starszym:przyd sąsiadom:dop
5|Ze_strachu:ok mały:przyd kotek:pod schował_się:orz pod_łóżko:ok
5|Wczoraj:ok mój:przyd młodszy:przyd brat:pod zgubił:orz w_szkole:ok nowy:przyd piórnik:dop
5|Nad_jeziorem:ok wędkarze:pod łowili:orz cierpliwie:ok duże:przyd ryby:dop
5|Po_lekcjach:ok uczniowie:pod naszej:przyd klasy:przyd poszli:orz do_kina:ok`;
// Zachowaj postępy z wersji 1 po naprawie podziału wyrażeń przyimkowych.
const priorMapIds: Record<string, string> = {
  "1|Kot:pod śpi:orz na_kanapie:ok": "cs-map-1apvt6f",
  "1|Dzieci:pod grają:orz w_piłkę:dop": "cs-map-16k8fgd",
  "2|Czerwony:przyd samochód:pod stoi:orz przed_domem:ok": "cs-map-1mwamfx",
  "3|Po_lekcjach:ok dzieci:pod pobiegły:orz na_boisko:ok": "cs-map-ysdjkp",
  "3|Uczniowie:pod odpowiadają:orz na_pytania:dop": "cs-map-1rqfj5b",
  "4|Mój:przyd młodszy:przyd brat:pod często:ok gra:orz w_szachy:dop": "cs-map-u2s1xk",
  "4|W_ogrodzie:ok kwitną:orz piękne:przyd róże:pod": "cs-map-s1wi6f",
  "4|Z_radości:ok Ola:pod podskoczyła:orz do_góry:ok": "cs-map-1fxl16b",
  "4|Ewa:pod jest_zmęczona:orz po_treningu:ok": "cs-map-1hhr5ki",
  "5|Dwa:przyd małe:przyd koty:pod śpią:orz na_kanapie:ok": "cs-map-1geow8w"
};
const mapTasks = () => lines(MAP + '\n' + XMAP).map(line => {
  const [lv, s] = line.split('|');
  const u = s.split(/\s+/).map(x => { const k = x.lastIndexOf(':');
    if (k < 1 || (x.slice(k + 1) !== '-' && !PART_CODE.includes(x.slice(k + 1)))) throw Error('Niepoprawna cząstka mapy: ' + x);
    return [x.slice(0, k).replace(/_/g, ' '), x.slice(k + 1)] as const; });
  const labels = u.map(x => x[1] === '-' ? -1 : PART_CODE.indexOf(x[1]));
  const ex = u.filter(x => x[1] !== '-').map(x => `${x[0]} – ${PARTS[PART_CODE.indexOf(x[1])]}`).join('; ');
  const task = mk('map', { d: 'cs', sd: 'mapa', lvl: L(lv), cmd: 'Nazwij części zdania: wybierz etykietę i dotknij cząstki zdania.', ex }, { units: u.map(x => x[0]), cats: PARTS, labels });
  return priorMapIds[line] ? { ...task, id: priorMapIds[line], v: 2 } : task;
});

/** bank budowany przy pierwszym wejściu do GRAMMA (nie przy starcie aplikacji) */
import {practice} from './trasa'
const moreNouns=()=>practice.map(({ex,level,...body})=>mk<GTask>('choice',{d:'rz',sd:'rodz',lvl:level as Lvl,cmd:'Wybierz poprawną odpowiedź.',ex},body))
let _bank: GTask[] | null = null;
export function getBank(): GTask[] { return _bank ||= [...pickTasks(), ...caseTasks(), ...gapTasks(), ...fixTasks(), ...choiceTasks(), ...sortTasks(), ...pairTasks(), ...buildTasks(), ...mapTasks(),...moreNouns()].filter(t => !retired[t.id]); }
export { POS, POS_CODE };
