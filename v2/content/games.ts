/* Gry przypisane do działów. Silniki: src/core/games.ts. Postęp gry zapisuje się pod kluczem `${dział}/${gra}`. */
import type { GameDef } from '../src/core/games';
import type { Subject } from '../src/core/types';
// @ts-ignore – dane w JS
import english from './english/data.js';

/* ---------- dane do gier z historii ---------- */
export const EV_ALL = [
  { t: 'wynalezienie pisma', y: -3400 }, { t: 'powstanie państwa egipskiego', y: -3000 }, { t: 'budowa piramid w Gizie', y: -2500 },
  { t: 'Hammurabi rządzi Babilonią', y: -1750 }, { t: 'pierwsze igrzyska olimpijskie', y: -776 }, { t: 'założenie Rzymu', y: -753 },
  { t: 'bitwa pod Maratonem', y: -490 }, { t: 'śmierć Juliusza Cezara', y: -44 }, { t: 'ukrzyżowanie Jezusa', y: 33 },
  { t: 'edykt mediolański', y: 313 }, { t: 'upadek Rzymu', y: 476 }, { t: 'koronacja Władysława Łokietka', y: 1320 },
  { t: 'bitwa pod Grunwaldem', y: 1410 }, { t: 'odkrycie Ameryki', y: 1492 }, { t: 'Konstytucja 3 maja', y: 1791 },
  { t: 'odzyskanie niepodległości', y: 1918 }, { t: 'Bitwa Warszawska', y: 1920 },
];
export const EV_GR = [
  { t: 'pierwsze igrzyska olimpijskie', y: -776 }, { t: 'powstanie greckich polis', y: -750 }, { t: 'narodziny teatru greckiego', y: -550 },
  { t: 'ukończenie świątyni Artemidy w Efezie', y: -560 }, { t: 'bitwa pod Maratonem', y: -490 }, { t: 'bitwa pod Termopilami', y: -480 },
  { t: 'posąg Zeusa w Olimpii', y: -435 }, { t: 'pierwsze nowożytne igrzyska w Atenach', y: 1896 },
];
export const EV_RZ = [
  { t: 'założenie Rzymu', y: -753 }, { t: 'spisanie prawa XII tablic', y: -450 }, { t: 'śmierć Juliusza Cezara', y: -44 },
  { t: 'ukrzyżowanie Jezusa', y: 33 }, { t: 'wybuch Wezuwiusza – Pompeje', y: 79 }, { t: 'edykt mediolański', y: 313 },
  { t: 'podział cesarstwa', y: 395 }, { t: 'Wandalowie łupią Rzym', y: 455 }, { t: 'upadek cesarstwa zachodniorzymskiego', y: 476 },
];
export const GODS_GR: [string, string][] = [['Zeus', 'pioruny i orzeł'], ['Hera', 'paw i granat'], ['Posejdon', 'trójząb'], ['Hades', 'pies Cerber'], ['Afrodyta', 'gołąb i jabłko'], ['Atena', 'mądrość i rzemiosła'], ['Apollo', 'sztuka i wróżby'], ['Ares', 'wojna'], ['Hefajstos', 'ogień i kowale'], ['Hermes', 'posłaniec i handel']];
export const GODS_GR_RZ: [string, string][] = [['Zeus', 'Jowisz'], ['Hera', 'Junona'], ['Atena', 'Minerwa'], ['Ares', 'Mars'], ['Posejdon', 'Neptun'], ['Afrodyta', 'Wenus'], ['Hermes', 'Merkury']];
export const GODS_EG: [string, string][] = [['Ra', 'bóg słońca'], ['Izyda', 'bogini magii i lecznictwa'], ['Ozyrys', 'bóg śmierci i sędzia zmarłych']];
const who = (items: [string, string, string[]?][], q: (x: string) => string) => items.map(([a, ok]) => ({ q: q(a), ok, bad: items.filter(x => x[1] !== ok).map(x => x[1]).sort(() => Math.random() - 0.5).slice(0, 3) }));
const WHO_GR = who([
  ['„Wiem, że nic nie wiem.”', 'Sokrates'], ['„Przede wszystkim nie szkodzić.”', 'Hipokrates'], ['Byłem twórcą demokracji ateńskiej i świetnym mówcą.', 'Perykles'],
  ['Z 300 Spartanami broniłem Termopil.', 'Leonidas'], ['Napisałem „Iliadę” i „Odyseję”.', 'Homer'], ['Wyrzeźbiłem posąg Zeusa w Olimpii.', 'Fidiasz'],
  ['Opisałem ponad 500 gatunków zwierząt.', 'Arystoteles'], ['Byłem uczniem Sokratesa. Ciało przemija, dusza trwa.', 'Platon'], ['Odkryłem zasadę dźwigni.', 'Archimedes'],
], a => `Kto to mógł powiedzieć?<br><b>${a}</b>`);
const WHO_RZ = who([
  ['Wprowadziłem nowy kalendarz i zginąłem w 44 roku p.n.e.', 'Juliusz Cezar'], ['Byłem pierwszym cesarzem rzymskim.', 'Oktawian August'], ['Według legendy założyłem Rzym.', 'Romulus'],
  ['W 313 roku wydałem edykt mediolański.', 'Konstantyn Wielki'], ['Głosiłem chrześcijaństwo w podróżach po imperium.', 'Paweł z Tarsu'], ['Kazałem spisać kodeks praw w Babilonie.', 'Hammurabi'],
  ['Byłam ostatnią władczynią Egiptu.', 'Kleopatra VII'], ['Zjednoczyłem Górny i Dolny Egipt.', 'Menes'], ['Opisałem cięższą dolę rzymskich niewolników.', 'Seneka'],
], a => `Kto to mógł powiedzieć?<br><b>${a}</b>`);

/* ---------- dane do gier z przyrody ---------- */
export const TRACKS = who([
  ['Ślady łap z pazurami w jednej linii, jak u psa, ale węższe. Rude futro.', 'lis'], ['Ślady racic w kształcie serca, zwierzę skubie pędy drzew.', 'sarna'],
  ['Zryta ziemia w lesie i ślady racic z dodatkowymi palcami.', 'dzik'], ['Rozłupane szyszki pod świerkiem, ogryzione w spiralę.', 'wiewiórka'],
  ['Kopczyki świeżej ziemi na łące.', 'kret'], ['Dziuple i stukanie w pień drzewa.', 'dzięcioł'], ['Ścięte drzewa przy rzece, pnie ogryzione w szpic.', 'bóbr'],
  ['Wypluwki z sierścią i kośćmi pod drzewem, pohukiwanie nocą.', 'sowa'], ['Duże, długie tylne łapy odciśnięte przed przednimi na śniegu.', 'zając'],
], a => `Czyj to ślad?<br><b>${a}</b>`);
export const THERMO = [
  { q: 'Woda ma −10°C. W jakim jest stanie?', ok: 'stałym (lód)', bad: ['ciekłym', 'gazowym'], t: -10 },
  { q: 'Woda ma 20°C. W jakim jest stanie?', ok: 'ciekłym', bad: ['stałym (lód)', 'gazowym'], t: 20 },
  { q: 'Woda ma 100°C i bulgocze. Co się dzieje?', ok: 'wrze i zamienia się w parę wodną', bad: ['zamarza', 'topnieje'], t: 100 },
  { q: 'Lód ogrzewasz do 0°C. Co się z nim dzieje?', ok: 'topnieje', bad: ['paruje', 'skrapla się'], t: 0 },
  { q: 'Woda ochładza się do 0°C. Co się dzieje?', ok: 'krzepnie (zamarza)', bad: ['wrze', 'paruje'], t: 0 },
  { q: 'Para wodna dotyka zimnej szyby (5°C). Co widzisz?', ok: 'skraplanie – krople na szybie', bad: ['topnienie', 'krzepnięcie'], t: 5 },
  { q: 'W stanie stałym drobiny są…', ok: 'ciasno ułożone i drgają w miejscu', bad: ['daleko od siebie i szybko się poruszają', 'swobodnie się przesuwają'], t: -15 },
  { q: 'W stanie gazowym drobiny są…', ok: 'daleko od siebie i szybko się poruszają', bad: ['ciasno ułożone', 'nieruchome'], t: 110 },
  { q: 'Mokre pranie schnie latem na sznurku (25°C). To…', ok: 'parowanie', bad: ['wrzenie', 'skraplanie'], t: 25 },
  { q: 'Zimą na szybie powstają lodowe kwiaty (−5°C). To…', ok: 'zamiana pary wodnej w lód (resublimacja)', bad: ['topnienie', 'parowanie'], t: -5 },
];
export const CYCLES = [
  { q: 'Ułóż obieg wody w przyrodzie, zaczynając od morza.', steps: ['woda w morzu paruje', 'para wodna unosi się do góry', 'para skrapla się w chmury', 'z chmur pada deszcz lub śnieg', 'woda spływa rzekami do morza'] },
  { q: 'Ułóż przemiany wody od lodu do pary.', steps: ['lód', 'topnienie', 'woda', 'parowanie', 'para wodna'] },
  { q: 'Ułóż przemiany wody od pary do lodu.', steps: ['para wodna', 'skraplanie', 'woda', 'krzepnięcie', 'lód'] },
];

/* ---------- definicje ---------- */
const G = (id: string, icon: string, name: string, desc: string, engine: string, cfg?: any): GameDef => ({ id, icon, name, desc, engine, cfg });
const sysGames: GameDef[] = [
  G('kropki', '🃏', 'Karty z kropkami', 'Przeliczaj 10 → 2 (odkrywasz karty) i 2 → 10 (liczysz kropki).', 'cards', { n: 8 }),
  G('roboty', '🤖', 'Pojedynek robotów', 'Na czas, na zmianę: dwójkowy → dziesiątkowy i odwrotnie. Pokonaj robota!', 'duel', { n: 10 }),
  G('wybuchy', '💥', 'Wybuchające kropki', 'Gdy w pudełku jest za dużo kropek, wybuchają w 1 kropkę po lewej. Maszyny 1←2, 1←3, 1←10.', 'machine', { skin: 'dots', bases: [2, 3, 2, 5, 10, 2] }),
  G('kantor', '🪙', 'Kantor u kosmitów', 'Wymieniaj monety po kursie planety: Dwójkowo, Trójkowo, Piątkowo.', 'machine', { skin: 'coins', bases: [2, 3, 5, 2, 4, 3] }),
  G('liczydlo', '🧮', 'Liczydło z przeskokiem', 'Pełny pręt spada i podbija pręt wyżej – jak licznik w samochodzie.', 'machine', { skin: 'abacus', bases: [4, 3, 5, 2, 6, 10] }),
  G('plemie', '🗿', 'Własny system plemienia', 'Liczby zapisane znakami ○ △ ◇ – plemię liczy po 3, 4 albo 5.', 'ownsys', {}),
  G('paczki', '📦', 'Paczkowanie w magazynie', 'Pakuj cukierki do woreczków, pudeł i skrzyń – po 2, a potem po 10.', 'machine', { skin: 'packs', bases: [2, 2, 3, 10, 2, 10] }),
  G('sklepik', '🛒', 'Sklepik z resztą', 'Złote i grosze, gramy i kilogramy, wydawanie reszty.', 'shop', {}),
];
const VOC: Record<number, [string, string][]> = (english as any).VOC;

import { MATH_GAMES } from './mathgames';

export function attachGames(subjects: Subject[]) {
  const dz = (s: string, d: string) => subjects.find(x => x.id === s)?.dzialy.find(x => x.id === d);
  const add = (s: string, d: string, ...g: GameDef[]) => { const x = dz(s, d); if (x) x.games = [...(x.games || []), ...g]; };
  /* matematyka */
  add('math', 'mat-c2', ...sysGames);
  for (const [d, gs] of Object.entries(MATH_GAMES)) add('math', d, ...gs);
  add('math', 'mat-c5', G('pizza', '🍕', 'Pizzeria ułamków', 'Nakładaj części pizzy, dodawaj ułamki i odczytuj, ile zostało.', 'pizza', {}));
  add('math', 'mat-c7', G('ogrod', '🌱', 'Ogród z kratek', 'Pole i obwód grządek: policz kratki albo zamaluj prostokąt.', 'garden', {}));
  /* historia */
  add('hist', 'his-r1', G('os', '📅', 'Oś czasu', 'Ułóż wydarzenia od najdawniejszego. Uwaga na lata p.n.e.!', 'order', { events: EV_ALL, q: 'Ułóż wydarzenia od najdawniejszego.' }));
  add('hist', 'his-r2', G('mapa', '🗺️', 'Mapa Wapowskiego', 'Za każdą dobrą odpowiedź odkrywasz fragment najstarszej mapy Polski.', 'quiz', { skin: 'map', n: 12 }));
  add('hist', 'his-r3', G('piramida', '🔺', 'Zbuduj piramidę', 'Każda dobra odpowiedź to blok kamienia. Zbuduj piramidę z 10 bloków!', 'quiz', { skin: 'pyramid', n: 10 }),
    G('bogowie-eg', '🃏', 'Memory: bogowie Egiptu i Mezopotamia', 'Pary: bóg i jego rola, wynalazek i lud.', 'memory', { pairs: [...GODS_EG, ['Sumerowie', 'pismo klinowe'], ['Fenicjanie', 'alfabet'], ['Hammurabi', 'kodeks praw'], ['Egipcjanie', 'hieroglify']], hint: 'kto i co' }));
  add('hist', 'his-r4', G('bogowie', '🃏', 'Memory bogów', 'Pary: grecki bóg i jego atrybut.', 'memory', { pairs: GODS_GR, hint: 'bóg i jego atrybut' }),
    G('kto', '💬', 'Kto to powiedział?', 'Rozpoznaj sławnych Greków po słowach i czynach.', 'quiz', { items: WHO_GR, n: 9 }),
    G('os-gr', '📅', 'Oś czasu Grecji', 'Igrzyska, Maraton, Termopile – ułóż je po kolei.', 'order', { events: EV_GR }));
  add('hist', 'his-r5', G('bogowie-rz', '🃏', 'Memory: Grecy i Rzymianie', 'Pary: bóg grecki i jego rzymski odpowiednik.', 'memory', { pairs: GODS_GR_RZ, hint: 'bóg grecki i rzymski' }),
    G('kto-rz', '💬', 'Kto to powiedział?', 'Cezar, August, Konstantyn, Kleopatra – rozpoznaj postacie.', 'quiz', { items: WHO_RZ, n: 9 }),
    G('os-rz', '📅', 'Oś czasu Rzymu', 'Od założenia Rzymu do upadku cesarstwa.', 'order', { events: EV_RZ }));
  /* przyroda: sortownia i wyścig w każdym dziale, reszta w swoich */
  for (const d of subjects.find(s => s.id === 'przyroda')?.dzialy || []) {
    const hasSort = d.lessons.some(l => l.skills.some(k => k.gens.some(g => { try { return g.f().type === 'sort'; } catch { return false; } })));
    if (hasSort) add('przyroda', d.id, G('sortownia', '🗑️', 'Sortownia', 'Wrzucaj rzeczy do właściwych koszy.', 'sort', {}));
    add('przyroda', d.id, G('wyscig', '⏱️', 'Wyścig z czasem', 'Minuta na jak najwięcej dobrych odpowiedzi z tego działu.', 'quiz', { skin: 'race', sec: 60 }));
  }
  add('przyroda', 'prz-d2', G('tropiciel', '🐾', 'Tropiciel', 'Po śladach i tropach odgadnij, jakie to zwierzę.', 'quiz', { items: TRACKS, n: 9 }));
  add('przyroda', 'prz-d3', G('termometr', '🌡️', 'Termometr', 'Temperatura zmienia wodę: lód, woda, para. Co się dzieje?', 'quiz', { skin: 'thermo', items: THERMO, n: 10 }),
    G('obieg', '💧', 'Obieg wody', 'Ułóż etapy obiegu wody i przemian w kółko.', 'order', { cycles: CYCLES, n: 3 }));
  /* polski: sortownia i wyścig w każdym dziale */
  for (const d of subjects.find(s => s.id === 'polski')?.dzialy || []) {
    add('polski', d.id, G('sortownia', '🗂️', 'Sortownia', 'Przyporządkuj wyrazy do właściwych grup.', 'sort', {}), G('wyscig', '⏱️', 'Wyścig z czasem', 'Minuta na jak najwięcej dobrych odpowiedzi z tego działu.', 'quiz', { skin: 'race', sec: 60 }));
  }
  /* angielski: każdy Unit */
  (subjects.find(s => s.id === 'english')?.dzialy || []).forEach((d, u) => {
    const voc = VOC[u] || [];
    add('english', d.id, G('wisielec', '🔤', 'Wisielec', 'Zgadnij słówko z tego Unitu po literce.', 'hangman', { voc }),
      G('memory', '🃏', 'Memory', 'Pary: słowo angielskie i polskie.', 'memory', { pairs: voc.filter((x, i, a) => a.findIndex(y => y[1] === x[1]) === i && x[0].length < 18), hint: 'angielski i polski' }),
      G('bingo', '🎯', 'Bingo', 'Znajdź słowo na planszy – trzy w linii to BINGO!', 'bingo', { voc }));
    if (d.lessons.some(l => l.skills.some(k => k.gens.some(g => { try { return g.f().type === 'order'; } catch { return false; } }))))
      add('english', d.id, G('zdania', '🧩', 'Ułóż zdanie', 'Wyrazy w rozsypce – ułóż poprawne zdanie.', 'order', { n: 6 }));
    if (u === 6) add('english', d.id, G('zegar', '🕒', 'Zegar', 'Godziny po angielsku: odczytaj i ustaw wskazówki.', 'clock', {}));
  });
}
