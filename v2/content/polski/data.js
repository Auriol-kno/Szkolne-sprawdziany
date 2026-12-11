import {P,pickN,shuffle,D,O,SQ,Ord,NM,F,listExpl} from '../../src/core/kit';
/* Język polski kl. 4 – materiał z lekcji i zeszytu (własne opracowanie). TOPICS = umiejętności (ch = lekcja), CHAPTERS = lekcje, B = generatory. */
const TOPICS=[
 {id:'wiersz',ch:1,name:'Wers, strofa, rym, rytm',hint:'Wers = jedna linijka wiersza. Strofa (zwrotka) = kilka wersów oddzielonych od reszty. Rym = podobne brzmienie końcówek wyrazów. Rytm = regularne powtarzanie się elementów.'},
 {id:'nastroj',ch:1,name:'Nastrój utworu',hint:'Nastrój to uczucia, jakie towarzyszą osobie mówiącej w wierszu: wesoły, pogodny, smutny, tajemniczy, spokojny, podniosły.'},
 {id:'gloska',ch:2,name:'Głoska i litera, samogłoski',hint:'Głoskę słyszymy i wymawiamy, literę widzimy i piszemy. Samogłoski: a, ą, e, ę, i, o, u (ó), y. Reszta to spółgłoski. „ch”, „sz”, „cz” to dwie litery, ale jedna głoska.'},
 {id:'sylaba',ch:2,name:'Sylaby',hint:'Sylaba to część wyrazu wymawiana jednym tchem. Ile samogłosek, tyle zwykle sylab (litera i przed samogłoską nie tworzy sylaby: nie-bo).'},
 {id:'ou',ch:3,name:'Pisownia ó i u',hint:'ó piszemy, gdy wymienia się na o, e, a (stół – stoły) oraz w końcówkach -ów, -ówka, -ówna. u piszemy na początku i na końcu wyrazów oraz w końcówkach -uje, -unek, -us, -usz, -uch, -ura, -ulec.'},
 {id:'podmmow',ch:4,name:'Podmiot mówiący, narrator, bohater',hint:'Podmiot mówiący – osoba mówiąca w wierszu. Narrator – opowiada o wydarzeniach w utworze prozą. Bohater – postać, która bierze udział w wydarzeniach.'},
 {id:'narr',ch:4,name:'Narrator uczestniczący czy nie',hint:'Narrator uczestniczący bierze udział w wydarzeniach i mówi „ja, my” (poszedłem). Nieuczestniczący tylko obserwuje i mówi „on, ona” (poszedł).'},
 {id:'epitet',ch:5,name:'Epitet',hint:'Epitet to wyraz określający rzeczownik, np. błękitne niebo, wesoły pies. Najczęściej jest przymiotnikiem i odpowiada na pytanie: jaki? jaka? jakie?'},
 {id:'rzecz',ch:6,name:'Rzeczownik i rodzaj',hint:'Rzeczownik nazywa osoby, zwierzęta, rośliny, rzeczy, miejsca, zjawiska, uczucia. Odpowiada na pytania kto? co? Rodzaj: ten (męski), ta (żeński), to (nijaki).'},
 {id:'przyp',ch:6,name:'Przypadki rzeczownika',hint:'M. kto? co?  D. kogo? czego?  C. komu? czemu?  B. kogo? co?  N. (z) kim? czym?  Ms. (o) kim? o czym?  W. o!'},
 {id:'wielka1',ch:7,name:'Wielka litera: imiona, tytuły, nazwy',hint:'Wielką literą piszemy imiona, nazwiska, przezwiska i imiona zwierząt, tytuły książek i filmów (pierwszy wyraz), nazwy państw, miast, ulic, rzek, gór.'},
 {id:'porown',ch:8,name:'Porównanie',hint:'Porównanie zestawia dwie rzeczy podobne pod jakimś względem. Łączą je słowa: jak, jakby, jakoby, niby, na kształt, niczym (szybki jak wiatr).'},
 {id:'synon',ch:8,name:'Synonimy',hint:'Synonimy to wyrazy o takim samym lub bardzo podobnym znaczeniu, np. dom – mieszkanie, smutny – przygnębiony. Pomagają unikać powtórzeń.'},
 {id:'adresat',ch:8,name:'Adresat wiersza',hint:'Adresat to osoba (lub grupa, rzecz, zjawisko), do której zwraca się osoba mówiąca w wierszu, np. „Mamo, dziękuję…”.'},
 {id:'przym',ch:9,name:'Przymiotnik',hint:'Przymiotnik nazywa cechy, odpowiada na pytania jaki? jaka? jakie? Odmienia się przez liczby, przypadki i rodzaje. W liczbie mnogiej: męskoosobowy (ci mili chłopcy) i niemęskoosobowy (te miłe dziewczynki, psy).'},
 {id:'rzz',ch:10,name:'Pisownia rz i ż',hint:'rz piszemy, gdy wymienia się na r (morze – morski), po spółgłoskach p, b, t, d, k, g, ch, j, w (drzewo), w końcówkach -arz, -erz, -mierz, -mistrz. ż piszemy, gdy wymienia się na g, dz, z, ź, s, h (mróz – mrożony) i po l, ł, r, n.'},
 {id:'opispost',ch:11,name:'Opis postaci',hint:'Opis postaci: kogo opisuję, wygląd (od ogółu do szczegółu), cechy charakteru i zainteresowania, mój stosunek do tej osoby.'},
 {id:'legenda',ch:12,name:'Legenda',hint:'Legenda to opowieść z przeszłości przekazywana z pokolenia na pokolenie. Ma elementy prawdziwe (miejsca, postacie) i fantastyczne. Wyjaśnia, skąd się wzięły nazwy, miasta, zwyczaje, symbole.'},
 {id:'teatr',ch:13,name:'Teatr: dialog, monolog, zawody',hint:'Dialog – rozmowa co najmniej dwóch osób. Monolog – dłuższa wypowiedź jednej osoby. W teatrze pracują: aktor, reżyser, scenograf, suflerka, charakteryzator, kostiumograf, akustyk, oświetleniowiec.'},
 {id:'czas',ch:14,name:'Czasownik: czasy i osoby',hint:'Czasownik nazywa czynność lub stan (co robi? co się z nim dzieje?). Ma trzy czasy: przeszły (pisałem), teraźniejszy (piszę), przyszły (napiszę, będę pisać). Odmienia się przez osoby i liczby.'},
 {id:'czasform',ch:14,name:'Forma osobowa i nieosobowa',hint:'Forma osobowa mówi, kto wykonuje czynność (śpiewam, tańczą). Forma nieosobowa (bezokolicznik) – nie mówi (śpiewać, piec). Czas przyszły złożony: będę pisał / będę pisać.'},
 {id:'wielka2',ch:15,name:'Wielka litera: mieszkańcy, regiony',hint:'Wielką literą piszemy nazwy państw, regionów, miast, dzielnic i wsi oraz nazwy ich mieszkańców: Polak, Warszawianin, Ślązak, Krakowianka. Ale przymiotniki od nich małą: polski, warszawski.'},
 {id:'plan',ch:16,name:'Plan wydarzeń',hint:'Plan wydarzeń to uporządkowany spis najważniejszych zdarzeń w kolejności, w jakiej następują. Plan ramowy – tylko główne punkty; szczegółowy – punkty podzielone na podpunkty.'},
 {id:'basn',ch:17,name:'Baśń i jej cechy',hint:'Baśń: niezwykli bohaterowie, fantastyczne wydarzenia, nieokreślony czas i miejsce („dawno, dawno temu…”), magiczne przedmioty, zwycięstwo dobra nad złem, pouczenie, zwykle szczęśliwe zakończenie.'},
 {id:'realfant',ch:17,name:'Elementy realistyczne i fantastyczne',hint:'Realistyczne – mogłyby się zdarzyć naprawdę (rybak łowi ryby). Fantastyczne – nie mogłyby zdarzyć się naprawdę (mówiąca rybka, wróżka z różdżką).'},
 {id:'przysl',ch:18,name:'Przysłówek',hint:'Przysłówek mówi, jak, gdzie, kiedy wykonywana jest czynność (idzie wolno, szukam wszędzie, spotkamy się jutro). Jest nieodmienny i określa czasownik.'},
 {id:'nie',ch:19,name:'Pisownia nie',hint:'Nie piszemy łącznie z rzeczownikami, przymiotnikami i przysłówkami (nieprawda, niezdrowy, niedobrze). Nie piszemy osobno z czasownikami (nie idę, nie czytałam).'},
 {id:'opisprzed',ch:20,name:'Opis przedmiotu',hint:'Opis przedmiotu: nazwa, wygląd (kształt, wielkość, kolor, materiał, części), przeznaczenie, ocena i uczucia. Pomagają przymiotniki i porównania.'},
 {id:'antonim',ch:21,name:'Antonimy i powtórzenie',hint:'Antonimy to wyrazy o przeciwnym znaczeniu: dzień – noc, wesoły – smutny. Powtórzenie to celowe użycie tego samego słowa kilka razy, aby coś mocniej podkreślić.'},
 {id:'opow',ch:22,name:'Opowiadanie',hint:'Opowiadanie: wstęp (kiedy, gdzie, kto), rozwinięcie (co się działo po kolei, każde zdarzenie w akapicie), zakończenie (jak się skończyło, czego uczy). Pomagają słowa: najpierw, potem, nagle, wtem, wreszcie.'},
 {id:'typzd',ch:23,name:'Typy zdań',hint:'Oznajmujące – przekazują informację (kropka). Pytające – pytają (znak zapytania). Rozkazujące – polecenie, prośba, życzenie (wykrzyknik lub kropka). Wykrzyknikowe – wyrażają emocje (wykrzyknik).'},
 {id:'znaki',ch:23,name:'Znaki na końcu zdania',hint:'Kropka – zdanie oznajmujące i spokojna prośba. Pytajnik – zdanie pytające. Wykrzyknik – polecenie, rozkaz i silne uczucia.'},
 {id:'chh',ch:24,name:'Pisownia ch i h',hint:'ch piszemy, gdy wymienia się na sz (mucha – muszka), na końcu wyrazów (brzuch, strach; wyjątek: druh) i po s (schody). h piszemy, gdy wymienia się na g, ż, z (waha się – waga, druh – drużyna, błahy – błazen) i w wyrazach do zapamiętania (hałas, herbata).'},
 {id:'grzecz',ch:25,name:'Grzeczność językowa',hint:'Grzeczność językowa to kulturalne porozumiewanie się: proszę, dziękuję, przepraszam, dzień dobry, do widzenia. Do dorosłych mówimy pełnymi zdaniami i zwracamy się „Pan, Pani”.'},
 {id:'podmorz',ch:26,name:'Podmiot i orzeczenie',hint:'Podmiot nazywa wykonawcę czynności (kto? co?), najczęściej rzeczownik w mianowniku. Orzeczenie nazywa czynność lub stan (co robi? co się z nim dzieje?), najczęściej czasownik w formie osobowej.'},
 {id:'podziek',ch:27,name:'Podziękowanie',hint:'Podziękowanie: 1) miejscowość i data, 2) zwrot do odbiorcy (Droga Pani…), 3) treść – za co dziękujesz, 4) zwrot grzecznościowy i podpis (Z wyrazami wdzięczności).'},
 {id:'optym',ch:28,name:'Optymista i pesymista, marzenia',hint:'Optymista widzi dobre strony i wierzy, że wszystko skończy się dobrze. Pesymista spodziewa się najgorszego. Marzyciel „buja w obłokach”, „chodzi z głową w chmurach”.'},
 {id:'kleks',ch:30,name:'„Akademia pana Kleksa”',hint:'Narrator: Adaś Niezgódka (uczestniczący). Pan Ambroży Kleks – założyciel Akademii. Szpak Mateusz – zaczarowany książę. Golarz Filip, Alojzy – lalka. Sen o siedmiu szklankach, Psi Raj, fabryka dziur i dziurek.'},
 {id:'mikolaj',ch:31,name:'„Mikołajek”',hint:'Narrator: Mikołajek (uczestniczący). Koledzy: Alcest (ciągle je), Gotfryd (bogaty tata), Euzebiusz (silny, daje w nos), Ananiasz (prymus, pupilek pani), Kleofas, Rufus (tata policjant). Pan Dubon – „Rosół”. Ludeczka – nowa koleżanka.'},
 {id:'krzeslo',ch:32,name:'„Magiczne drzewo. Czerwone krzesło”',hint:'Burza nad Doliną Warty, piorun w stary dąb, z drewna powstaje krzesło spełniające życzenia. Kuki, Tosia, Filip – rodzeństwo. Ciotka Maryla zmienia się w dziewczynkę Wiki. Max Rozmus chce zdobyć krzesło.'},
 {id:'ronja',ch:33,name:'„Ronja, córka zbójnika”',hint:'Ronja – córka zbójnika Mattisa i Lovis. Birk – syn Borki, wroga Mattisa. Zamek przedzielony piorunem (Piekielna Czeluść). Dzieci uciekają do Niedźwiedziej Groty. Przyjaźń dzieci godzi rodziny.'},
];
const CHAPTERS={1:'1. Wiersz i jego budowa',2:'2. Głoska, litera, sylaba',3:'3. Pisownia ó i u',4:'4. Kto mówi i kto opowiada',5:'5. Epitet',6:'6. Rzeczownik',7:'7. Wielka litera (cz. 1)',8:'8. Porównanie, synonimy, adresat',9:'9. Przymiotnik',10:'10. Pisownia rz i ż',11:'11. Opis postaci',
 12:'12. Legendy polskie',13:'13. W teatrze',14:'14. Czasownik',15:'15. Wielka litera (cz. 2)',16:'16. Plan wydarzeń',
 17:'17. Baśń',18:'18. Przysłówek',19:'19. Pisownia nie',20:'20. Opis przedmiotu',
 21:'21. Antonimy i powtórzenia',22:'22. Opowiadanie',23:'23. Typy zdań i znaki',24:'24. Pisownia ch i h',25:'25. Grzeczność językowa',
 26:'26. Podmiot i orzeczenie',27:'27. Podziękowanie',28:'28. Marzyciele, optymiści, pesymiści',
 30:'Lektura: Akademia pana Kleksa',31:'Lektura: Mikołajek',32:'Lektura: Magiczne drzewo. Czerwone krzesło',33:'Lektura: Ronja, córka zbójnika'};

/* wybór z puli: [pytanie, dobra, [złe], wyjaśnienie] */
const PQ=(l,pool)=>D(l,()=>{const [q,ok,bad,expl]=P(pool);return{q,ok,bad,expl};});
/* luka w wyrazie: [wyraz z _, brakujące, wyjaśnienie] */
const GAP=(l,pool,opts,lead='Uzupełnij lukę:')=>D(l,()=>{const [w,ok,e]=P(pool);return{q:`${lead} <b>${w.replace('_','…')}</b>`,ok,bad:opts.filter(o=>o!==ok),expl:`${w.replace('_',ok)} – ${e}`};});

const OU=[['g_ra','ó','do zapamiętania'],['st_ł','ó','bo stoły'],['kr_l','ó','do zapamiętania'],['w_z','ó','bo wozy'],['r_g','ó','bo rogi'],['pszcz_łka','ó','bo pszczoła'],['wr_cić','ó','bo wracać'],['s_l','ó','bo solić'],['Rzesz_w','ó','końcówka -ów'],['mak_wka','ó','końcówka -ówka'],['c_rka','ó','do zapamiętania'],['og_rek','ó','do zapamiętania'],['wiewi_rka','ó','do zapamiętania'],
 ['_lica','u','u na początku wyrazu'],['_cho','u','u na początku wyrazu'],['ucze_','ń','—'],['na plac_','u','u na końcu wyrazu'],['ryn_','ek','—'],['trenuj_','ę','—'],['malu_ę','j','—'],['pocał_nek','u','końcówka -unek'],['reb_s','u','końcówka -us'],['kapel_sz','u','końcówka -usz'],['pal_ch','u','końcówka -uch'],['lekt_ra','u','końcówka -ura'],['hamul_c','e','—'],['bies_da','i','—']].filter(x=>x[1]==='ó'||x[1]==='u');
const RZZ=[['mo_e','rz','bo morski'],['ko_eń','rz','do zapamiętania'],['d_ewo','rz','po d piszemy rz'],['p_ód','rz','po p piszemy rz'],['t_cina','rz','po t piszemy rz'],['kole_arz','rz','końcówka -arz'],['ryce_','rz','końcówka -erz'],['zegarmist_','rz','końcówka -mistrz'],['g_anka','rz','po g piszemy rz'],['k_esło','rz','po k piszemy rz'],['o_ech','rz','do zapamiętania'],['_eka','rz','do zapamiętania'],
 ['mro_ony','ż','bo mróz'],['wa_yć','ż','bo waga'],['dru_yna','ż','bo druh'],['wy_ej','ż','bo wysoko'],['_aba','ż','do zapamiętania'],['je_','ż','do zapamiętania'],['l_ej','ż','po l piszemy ż'],['_art','ż','do zapamiętania'],['mosię_ny','ż','bo mosiądz'],['gro_ę','ż','bo groźny']];
const CHH=[['mu_a','ch','bo muszka'],['bla_a','ch','bo blaszka'],['brzu_','ch','ch na końcu wyrazu'],['stra_','ch','ch na końcu wyrazu'],['s_ody','ch','po s piszemy ch'],['s_owek','ch','po s piszemy ch'],['_mura','ch','do zapamiętania'],['_leb','ch','do zapamiętania'],['_ytry','ch','do zapamiętania'],['gro_','ch','ch na końcu wyrazu'],['uc_o','ch','bo uszy'],['ci_o','ch','bo cisza'],
 ['dru_','h','wyjątek – bo drużyna'],['wa_ać się','h','bo waga'],['bła_y','h','bo błazen'],['_ałas','h','do zapamiętania'],['_erbata','h','do zapamiętania'],['_umor','h','do zapamiętania'],['bo_ater','h','do zapamiętania'],['_ipopotam','h','do zapamiętania'],['o_yda','h','do zapamiętania'],['_onor','h','do zapamiętania'],['_ulajnoga','h','do zapamiętania'],['_armider','h','do zapamiętania']];
const NIE=[['(nie)prawda','nieprawda','rzeczownik – łącznie'],['(nie)zdrowy','niezdrowy','przymiotnik – łącznie'],['(nie)dobrze','niedobrze','przysłówek – łącznie'],['(nie)idę','nie idę','czasownik – osobno'],['(nie)czytałam','nie czytałam','czasownik – osobno'],['(nie)wesoły','niewesoły','przymiotnik – łącznie'],['(nie)porządek','nieporządek','rzeczownik – łącznie'],['(nie)głośno','niegłośno','przysłówek – łącznie'],['(nie)wiem','nie wiem','czasownik – osobno'],['(nie)umiał','nie umiał','czasownik – osobno'],['(nie)grzeczny','niegrzeczny','przymiotnik – łącznie'],['(nie)szczęście','nieszczęście','rzeczownik – łącznie'],['(nie)daleko','niedaleko','przysłówek – łącznie'],['(nie)śpimy','nie śpimy','czasownik – osobno']];
const SYL=[['dom',1],['kot',1],['las',1],['ma-ma',2],['szko-ła',2],['ze-szyt',2],['nie-bo',2],['czap-ka',2],['ro-wer',2],['ko-le-ga',3],['tu-li-pan',3],['bie-dron-ka',3],['dzie-ci',2],['po-ma-rań-cza',4],['te-le-wi-zor',4],['hi-po-po-tam',4],['mo-to-cykl',3],['ko-mi-nia-rka',4]].map(([s,n])=>[s.replace(/-/g,''),n,s]);
const GENDER=[['pies',0],['mecz',0],['stół',0],['ołówek',0],['chłopiec',0],['dąb',0],['dziewczynka',1],['ciocia',1],['książka',1],['rzeka',1],['noc',1],['mysz',1],['jabłko',2],['święto',2],['okno',2],['dziecko',2],['krzesło',2],['słońce',2]];
const POS=[['biegać',0],['czyta',0],['śpiewali',0],['pisać',0],['zielony',1],['mądra',1],['wesołe',1],['drewniany',1],['wolno',2],['jutro',2],['wszędzie',2],['głośno',2],['dom',3],['radość',3],['wiewiórka',3],['deszcz',3]];
const POSN=['czasownik','przymiotnik','przysłówek','rzeczownik'];
const SYN=[['smutny','przygnębiony',['wesoły','szybki','niski']],['dom','mieszkanie',['ogród','szkoła','ulica']],['ładny','piękny',['brzydki','duży','stary']],['mówić','rozmawiać',['milczeć','spać','biegać']],['szybki','prędki',['wolny','ciężki','cichy']],['duży','wielki',['mały','wąski','krótki']],['autor','pisarz',['czytelnik','aktor','słuchacz']],['dzielny','odważny',['tchórzliwy','leniwy','smutny']],['przyjaciel','kumpel',['wróg','nieznajomy','sąsiad']],['ciekawy','interesujący',['nudny','zły','powolny']]];
const ANT=[['dzień','noc'],['wesoły','smutny'],['wysoki','niski'],['ciepły','zimny'],['odwaga','tchórzostwo'],['przyjaźń','wrogość'],['dobro','zło'],['daleko','blisko'],['szybko','wolno'],['sprawiedliwość','niesprawiedliwość'],['radość','smutek'],['pracowitość','lenistwo'],['otwierać','zamykać'],['jasny','ciemny']];
const SENT=[['Jutro idziemy do kina.',0,'.'],['Mój pies chrapie głośniej niż odkurzacz.',0,'.'],['Rano padał deszcz.',0,'.'],['Kiedy zagramy w karty?',1,'?'],['Kto chce zagrać w piłkę?',1,'?'],['Czy pożyczysz mi zeszyt?',1,'?'],['Zamknij okno!',2,'!'],['Wyprowadź psa na spacer.',2,'.'],['Odłóż telefon!',2,'!'],['Proszę, podaj mi sól.',2,'.'],['Hura, jedziemy na wycieczkę!',3,'!'],['Nareszcie się spotkaliśmy!',3,'!'],['Ale piękny zachód słońca!',3,'!']];
const SENTN=['oznajmujące','pytające','rozkazujące','wykrzyknikowe'];
const PO=[['Witek planuje wycieczkę w góry.','Witek','planuje'],['Śnieg topnieje w dolinach.','Śnieg','topnieje'],['Czarny kot obserwuje wszystkich spod stołu.','kot','obserwuje'],['Janek smacznie śpi na kanapie.','Janek','śpi'],['Nietoperz poluje po zmroku.','Nietoperz','poluje'],['Bóbr buduje tamę.','Bóbr','buduje'],['Wiewiórka zbiera orzechy.','Wiewiórka','zbiera'],['Uczniowie marzą o wakacjach.','Uczniowie','marzą'],['Podróżnicy rozmawiali o marzeniach.','Podróżnicy','rozmawiali'],['Strażak gasi pożar.','Strażak','gasi'],['Roztrzepany Antoni smażył naleśniki.','Antoni','smażył'],['Kolorowy balon unosi się nad górami.','balon','unosi się']];
const WIELKA=[['Polska',0],['Kraków',0],['Wisła',0],['Tatry',0],['Burek (pies)',0],['Mikołajek',0],['Polak',0],['Warszawianin',0],['Ślązaczka',0],['Europa',0],['polski',1],['warszawski',1],['rzeka',1],['góry',1],['pies',1],['poniedziałek',1],['grudzień',1],['kolega',1]];
const BASN=[['Mówiąca złota rybka',1],['Wróżka z różdżką',1],['Kot w butach rozmawia z królem',1],['Dynia zamienia się w karetę',1],['Rybak łowi ryby w morzu',0],['Dziewczyna sprząta dom',0],['Żona rybaka mieszka w chatce',0],['Książę urządza bal',0],['Krzesło spełnia życzenia',1],['Chłopiec zamienia się w szpaka',1],['Dzieci jadą pociągiem',0],['Lekarz bada chorą dziewczynkę',0]];
const CZAS=[['pisałem',0],['czytała',0],['biegli',0],['zjadłeś',0],['piszę',1],['czytamy',1],['biegniesz',1],['śpi',1],['napiszę',2],['będę czytać',2],['pobiegną',2],['będziemy grali',2]];
const CZASN=['przeszły','teraźniejszy','przyszły'];

const B={
wiersz:[
 O(1,'Jak nazywamy jedną linijkę wiersza?','wers',['strofa','rym','akapit'],'Wers to jedna linijka wiersza.'),
 O(1,'Jak inaczej nazywamy zwrotkę?','strofa',['wers','rym','zdanie'],'Strofa (zwrotka) to kilka wersów wyodrębnionych graficznie.'),
 PQ(1,[['Które wyrazy się rymują?','kot – płot',['kot – pies','dom – las','mama – tata'],'Rym to podobne brzmienie końcówek: kot – płot.'],['Które wyrazy się rymują?','muchy – głuchy',['muchy – pszczoły','las – drzewo','noc – dzień'],'Końcówki -uchy brzmią tak samo.'],['Które wyrazy się rymują?','wilkiem – chwilkę',['wilkiem – lisem','dom – szkoła','kawa – herbata'],'Końcówki brzmią podobnie: -ilkiem / -ilkę.'],['Które wyrazy się rymują?','szkoła – woła',['szkoła – klasa','biurko – krzesło','pies – kot'],'Końcówki -oła brzmią tak samo.']]),
 O(2,'Co to jest rytm w wierszu?','Regularne powtarzanie się elementów, np. liczby sylab w wersach i rymów',['Każde słowo z wielkiej litery','Wiersz bez rymów','Tytuł wiersza'],'Rytm słyszymy podczas czytania jak regularne kroki.'),
 NM(2,()=>{const n=P([2,3,4]),w=n*4;return{q:`Wiersz ma ${n} strofy po 4 wersy. Ile ma wszystkich wersów?`,fields:[F('wersy',w)],expl:`${n} × 4 = ${w} wersów.`};}),
 O(3,'Czym różni się wers od zdania?','Wers to linijka wiersza; zdanie może zająć kilka wersów albo kończyć się w środku wersu',['Niczym, to to samo','Wers ma zawsze kropkę na końcu','Zdanie występuje tylko w wierszu'],'Granice wersów wyznacza układ wiersza, a nie interpunkcja.'),
],
nastroj:[
 PQ(1,[['Wiersz o słonecznym dniu na łące, pełen śmiechu dzieci. Jaki ma nastrój?','pogodny',['smutny','tajemniczy','groźny'],'Słońce i śmiech tworzą nastrój pogodny, wesoły.'],['Wiersz o pożegnaniu z przyjacielem, który wyjeżdża daleko. Jaki ma nastrój?','smutny',['wesoły','zabawny','uroczysty'],'Rozstanie budzi smutek.'],['Wiersz o ciemnym lesie nocą, w którym coś szeleści. Jaki ma nastrój?','tajemniczy',['wesoły','pogodny','zabawny'],'Ciemność i szelesty budzą niepokój i tajemniczość.'],['Wiersz o hymnie śpiewanym podczas święta narodowego. Jaki ma nastrój?','podniosły',['zabawny','smutny','tajemniczy'],'Hymn i święto narodowe tworzą nastrój podniosły, uroczysty.']]),
 O(2,'Co to jest nastrój wiersza?','Uczucia i wrażenia, które towarzyszą osobie mówiącej w wierszu',['Liczba wersów','Rymy na końcu wersów','Tytuł i autor wiersza'],'Nastrój może być np. wesoły, smutny, podniosły, refleksyjny, tajemniczy.'),
],
gloska:[
 PQ(1,[['Która z liter jest samogłoską?','e',['k','m','t'],'Samogłoski: a, ą, e, ę, i, o, u (ó), y.'],['Która z liter jest samogłoską?','ą',['ł','ż','b'],'ą to samogłoska.'],['Która z liter jest samogłoską?','y',['w','r','s'],'y to samogłoska.'],['Która z liter jest spółgłoską?','ł',['a','o','u'],'Wszystkie oprócz a, ą, e, ę, i, o, u, ó, y to spółgłoski.'],['Która z liter jest spółgłoską?','ż',['ę','i','ó'],'ż to spółgłoska.']]),
 O(1,'Czym różni się głoska od litery?','Głoskę słyszymy i wymawiamy, literę widzimy i zapisujemy',['To jest to samo','Litery słyszymy, głoski piszemy','Głosek jest więcej niż liter w każdym wyrazie'],'Głoska – najmniejszy dźwięk mowy, litera – jego znak graficzny.'),
 PQ(2,[['Ile głosek ma wyraz „szafa”?','4',['5','3','6'],'sz-a-f-a: „sz” to dwie litery, ale jedna głoska. 5 liter, 4 głoski.'],['Ile głosek ma wyraz „chleb”?','4',['5','3','6'],'ch-l-e-b: „ch” to jedna głoska.'],['Ile liter ma wyraz „czapka”?','6',['5','4','7'],'c-z-a-p-k-a – 6 liter (5 głosek, bo „cz” to jedna głoska).'],['Ile głosek ma wyraz „rzeka”?','4',['5','3','6'],'rz-e-k-a: „rz” to jedna głoska.']]),
 NM(2,()=>{const [w,n]=P([['kot',1],['mama',2],['ołówek',3],['lampa',2],['tulipan',3],['samolot',3],['akwarium',4]]);return{q:`Ile samogłosek jest w wyrazie „${w}”?`,fields:[F('samogłoski',n)],expl:`Samogłoski to a, ą, e, ę, i, o, u, ó, y. W „${w}” jest ich ${n}.`};}),
],
sylaba:[
 NM(1,()=>{const [w,n,s]=P(SYL);return{q:`Na ile sylab podzielisz wyraz „${w}”?`,fields:[F('sylaby',n)],expl:`${s} – ${n}.`};}),
 PQ(2,[['Który podział na sylaby jest poprawny?','czap-ka',['cza-pka','c-zap-ka','czapk-a'],'Wymawiamy: czap-ka.'],['Który podział na sylaby jest poprawny?','ro-wer',['row-er','r-ower','rowe-r'],'Wymawiamy: ro-wer.'],['Który podział na sylaby jest poprawny?','nie-bo',['ni-e-bo','n-iebo','nieb-o'],'„i” przed samogłoską nie tworzy osobnej sylaby: nie-bo.'],['Który podział na sylaby jest poprawny?','ko-le-ga',['kol-eg-a','k-ole-ga','kole-g-a'],'Wymawiamy: ko-le-ga.']]),
 O(3,'Który wyraz ma dokładnie trzy sylaby?','biedronka',['szkoła','dom','telewizor'],'bie-dron-ka – 3 sylaby; szko-ła – 2; dom – 1; te-le-wi-zor – 4.'),
],
ou:[
 GAP(1,OU,['ó','u','o']),GAP(2,OU,['ó','u','o']),
 SQ(2,'Przyporządkuj wyrazy: ó wymienne czy u na początku/końcu?',['ó wymienne','u'],[['stół (stoły)',0],['wóz (wozy)',0],['róg (rogi)',0],['wrócić (wracać)',0],['sól (solić)',0],['ulica',1],['ucho',1],['uczeń',1],['na placu',1],['domu',1]],5,listExpl),
 O(3,'Dlaczego piszemy „ó” w wyrazie „Rzeszów”?','Bo to zakończenie -ów',['Bo wymienia się na „u”','Bo na początku wyrazu','Tak się nie pisze'],'Zakończenia -ów, -ówka, -ówna piszemy przez ó.'),
 O(3,'Dlaczego „wsuwka” piszemy przez „u”?','Bo pochodzi od „wsuwać”',['Bo to końcówka -ówka','Bo wymienia się na o','To błąd, piszemy wsówka'],'Uwaga: wsuwka, skuwka, zasuwka – bo wsuwać, skuwać, zasuwać.'),
],
podmmow:[
 PQ(1,[['Kto opowiada o wydarzeniach w utworze pisanym prozą?','narrator',['podmiot mówiący','adresat','autor ilustracji'],'W prozie o wydarzeniach opowiada narrator.'],['Jak nazywamy osobę mówiącą w wierszu?','podmiot mówiący',['narrator','bohater','adresat'],'W wierszu wypowiada się podmiot mówiący.'],['Jak nazywamy postać biorącą udział w wydarzeniach utworu?','bohater',['adresat','autor','czytelnik'],'Bohater literacki występuje w utworze i bierze udział w wydarzeniach.']]),
 O(2,'Wiersz zaczyna się: „Kocham moją babcię…”. Kim jest podmiot mówiący?','Wnuczek lub wnuczka babci',['Babcia','Autor wiersza na pewno','Narrator opowiadania'],'Słowa „moją babcię” wskazują, że mówi wnuk lub wnuczka.'),
],
narr:[
 PQ(1,[['„Poszedłem do szkoły i spotkałem kolegę.” Jaki to narrator?','uczestniczący',['nieuczestniczący','podmiot mówiący','adresat'],'„Poszedłem” – narrator mówi o sobie, bierze udział w wydarzeniach.'],['„Chłopiec wskoczył na rower i odjechał.” Jaki to narrator?','nieuczestniczący',['uczestniczący','podmiot mówiący','adresat'],'Narrator opowiada o kimś innym („on”), sam nie uczestniczy.'],['„Wróciliśmy do domu z pucharem.” Jaki to narrator?','uczestniczący',['nieuczestniczący','adresat','bohater zbiorowy'],'„Wróciliśmy” – forma 1. osoby, narrator jest uczestnikiem.'],['„Dziewczynka długo patrzyła na morze.” Jaki to narrator?','nieuczestniczący',['uczestniczący','podmiot mówiący','adresat'],'Forma 3. osoby – narrator obserwuje z boku.']]),
 O(2,'Po czym poznasz narratora uczestniczącego?','Używa czasowników w 1. osobie (ja, my)',['Używa tylko 3. osoby (on, ona)','Nigdy nie mówi o sobie','Pisze tylko wierszem'],'Uczestniczący: poszedłem, zobaczyliśmy. Nieuczestniczący: poszedł, zobaczyli.'),
],
epitet:[
 PQ(1,[['Który wyraz jest epitetem w wyrażeniu „błękitne niebo”?','błękitne',['niebo','oba wyrazy','żaden'],'Epitet określa rzeczownik: jakie niebo? błękitne.'],['Który wyraz jest epitetem w wyrażeniu „słodka herbata”?','słodka',['herbata','oba','żaden'],'Jaka herbata? słodka.'],['Który wyraz jest epitetem w wyrażeniu „mądry pies”?','mądry',['pies','oba','żaden'],'Jaki pies? mądry.'],['Który wyraz jest epitetem w wyrażeniu „miłe ręce”?','miłe',['ręce','oba','żaden'],'Jakie ręce? miłe.']]),
 O(2,'Na jakie pytania najczęściej odpowiada epitet?','jaki? jaka? jakie?',['kto? co?','co robi?','gdzie? kiedy?'],'Epitet najczęściej jest przymiotnikiem.'),
 O(2,'Do czego służą epitety w wierszu?','Pomagają wyobrazić sobie osoby, rzeczy i zjawiska',['Tworzą rymy','Dzielą wiersz na strofy','Zastępują tytuł'],'Dzięki epitetom łatwiej zobaczyć, usłyszeć, poczuć to, o czym jest utwór.'),
],
rzecz:[
 SQ(1,'Przyporządkuj rzeczowniki do rodzajów.',['męski (ten)','żeński (ta)','nijaki (to)'],GENDER,6,listExpl),
 PQ(1,[['Który wyraz jest rzeczownikiem?','radość',['radosny','radośnie','cieszyć się'],'Rzeczownik odpowiada na pytanie kto? co? – co? radość.'],['Który wyraz jest rzeczownikiem?','wiewiórka',['skakać','rudy','szybko'],'Kto? wiewiórka.'],['Który wyraz jest rzeczownikiem?','deszcz',['pada','mokry','dziś'],'Co? deszcz – nazwa zjawiska.']]),
 O(2,'Przez co odmienia się rzeczownik?','Przez liczby i przypadki',['Przez czasy','Przez osoby i czasy','Nie odmienia się'],'Rzeczownik ma liczbę pojedynczą i mnogą oraz 7 przypadków. Rodzaj ma stały.'),
],
przyp:[
 PQ(1,[['Na jakie pytania odpowiada mianownik?','kto? co?',['kogo? czego?','komu? czemu?','z kim? z czym?'],'Mianownik (M.): kto? co?'],['Na jakie pytania odpowiada dopełniacz?','kogo? czego?',['kto? co?','komu? czemu?','o kim? o czym?'],'Dopełniacz (D.): kogo? czego? (nie ma) kota.'],['Na jakie pytania odpowiada celownik?','komu? czemu?',['kogo? co?','kto? co?','z kim? z czym?'],'Celownik (C.): komu? czemu? (przyglądam się) kotu.'],['Na jakie pytania odpowiada narzędnik?','z kim? z czym?',['o kim? o czym?','kogo? czego?','kto? co?'],'Narzędnik (N.): (z) kim? (z) czym? (bawię się) z kotem.'],['Na jakie pytania odpowiada miejscownik?','o kim? o czym?',['kogo? co?','z kim? z czym?','komu? czemu?'],'Miejscownik (Ms.): (o) kim? (o) czym? (myślę) o kocie.']]),
 PQ(2,[['W jakim przypadku jest „z psem”?','narzędnik',['celownik','dopełniacz','miejscownik'],'(z) kim? z psem – narzędnik.'],['W jakim przypadku jest „o mamie”?','miejscownik',['narzędnik','celownik','mianownik'],'(o) kim? o mamie – miejscownik.'],['W jakim przypadku jest „Kasiu!”?','wołacz',['mianownik','celownik','biernik'],'Wołacz służy do zwracania się do kogoś.'],['W jakim przypadku jest „nie ma kota”?','dopełniacz',['biernik','mianownik','narzędnik'],'(nie ma) kogo? kota – dopełniacz.']]),
 Ord(3,'Ułóż przypadki w kolejności.',['mianownik','dopełniacz','celownik','biernik','narzędnik','miejscownik','wołacz'],'M., D., C., B., N., Ms., W.'),
],
wielka1:[
 SQ(1,'Wielka czy mała litera?',['wielka litera','mała litera'],WIELKA.filter(x=>!/anin|ak|aczka/.test(x[0])),6,listExpl),
 PQ(2,[['Który zapis jest poprawny?','Mieszkam w Krakowie przy ulicy Długiej.',['Mieszkam w krakowie przy ulicy długiej.','mieszkam w Krakowie przy Ulicy długiej.','Mieszkam w Krakowie Przy Ulicy Długiej.'],'Nazwy miast i ulic piszemy wielką literą, słowo „ulica” – małą.'],['Który zapis tytułu jest poprawny?','„Nowe szaty cesarza”',['„Nowe Szaty Cesarza”','„nowe szaty cesarza”','„nowe Szaty cesarza”'],'W tytule wielką literą piszemy pierwszy wyraz (i nazwy własne).'],['Który zapis jest poprawny?','Mój pies Reksio lubi kości.',['Mój Pies reksio lubi kości.','mój pies reksio lubi kości.','Mój pies reksio Lubi kości.'],'Imiona zwierząt piszemy wielką literą.']]),
 O(2,'Jak zapisać nazwę miesiąca w środku zdania?','małą literą – „w grudniu”',['wielką literą – „w Grudniu”','zawsze wielkimi literami','dowolnie'],'Nazwy dni tygodnia i miesięcy piszemy małą literą.'),
],
porown:[
 PQ(1,[['Które wyrażenie jest porównaniem?','szybki jak wiatr',['szybki samochód','bardzo szybki','jedzie szybko'],'Porównanie zestawia dwie rzeczy za pomocą „jak”.'],['Które wyrażenie jest porównaniem?','oczy niczym gwiazdy',['piękne oczy','niebieskie oczy','oczy i uszy'],'„Niczym” łączy dwie części porównania.'],['Które wyrażenie jest porównaniem?','uśmiechy jak pachnące jabłka',['słodkie jabłka','uśmiech mamy','pachnie ładnie'],'Uśmiech porównany do jabłek za pomocą „jak”.']]),
 O(2,'Którymi słowami łączymy części porównania?','jak, jakby, niby, niczym',['i, oraz, albo','bo, ponieważ','kto, co, gdzie'],'Porównanie łączą: jak, jakby, jakoby, niby, na kształt, niczym.'),
],
synon:[
 D(1,()=>{const [a,ok,bad]=P(SYN);return{q:`Wybierz synonim wyrazu <b>${a}</b>.`,ok,bad,expl:`${a} – ${ok}: wyrazy o podobnym znaczeniu.`};}),
 O(2,'Po co używamy synonimów?','Żeby nie powtarzać ciągle tego samego słowa',['Żeby tekst się rymował','Żeby zmienić znaczenie na przeciwne','Żeby tekst był dłuższy'],'Synonimy wzbogacają wypowiedź i pomagają unikać powtórzeń.'),
 O(2,'Synonimem wyrazu „ciekawy” jest:','interesujący',['nudny','smutny','daleki'],'Ciekawy = interesujący.'),
],
adresat:[
 PQ(1,[['„Mamo, dziękuję Ci za wszystko.” Kto jest adresatem?','mama',['dziecko','czytelnik','narrator'],'Osoba mówiąca zwraca się do mamy.'],['„Drogie dzieci, słuchajcie uważnie!” Kto jest adresatem?','dzieci',['nauczyciel','narrator','autor'],'Wypowiedź skierowana jest do dzieci.'],['„Słońce, nie chowaj się za chmury!” Kto jest adresatem?','słońce',['chmury','dzieci','podmiot mówiący'],'Adresatem może być też zjawisko przyrody.']]),
 O(2,'Kim może być adresat wiersza?','Osobą, grupą osób, przedmiotem, zjawiskiem lub pojęciem',['Tylko autorem','Tylko jedną osobą dorosłą','Tylko narratorem'],'Adresat to ten, do kogo skierowany jest utwór.'),
],
przym:[
 PQ(1,[['Który wyraz jest przymiotnikiem?','zielony',['zieleń','zielenieć','zielono'],'Jaki? zielony – nazywa cechę.'],['Który wyraz jest przymiotnikiem?','drewniane',['drewno','drzewo','drwal'],'Jakie? drewniane.'],['Który wyraz jest przymiotnikiem?','wesoła',['wesoło','wesele','weselić się'],'Jaka? wesoła.']]),
 SQ(2,'Rodzaj w liczbie mnogiej: męskoosobowy czy niemęskoosobowy?',['męskoosobowy (ci)','niemęskoosobowy (te)'],[['szybcy biegacze',0],['mili chłopcy',0],['mądrzy nauczyciele',0],['weseli tatusiowie',0],['szybkie biegaczki',1],['wesołe psy',1],['wysokie drzewa',1],['mądre dziewczynki',1]],4,listExpl),
 O(3,'Jak odmienia się przymiotnik?','Przez liczby, przypadki i rodzaje',['Tylko przez czasy','Przez osoby i czasy','Wcale się nie odmienia'],'zielony, zielona, zielone; zielonego, zielonemu…'),
],
rzz:[ GAP(1,RZZ,['rz','ż','sz']),GAP(2,RZZ,['rz','ż','sz']),
 O(3,'Dlaczego w wyrazie „drzewo” piszemy „rz”?','Bo po spółgłosce d piszemy rz',['Bo wymienia się na g','Bo jest na końcu wyrazu','To błąd – piszemy „dżewo”'],'Po p, b, t, d, k, g, ch, j, w piszemy rz.'),
 O(3,'Dlaczego „mrożony” piszemy przez „ż”?','Bo wymienia się na z: mróz',['Bo wymienia się na r','Bo po spółgłosce m','Bo to zakończenie -arz'],'ż wymienia się na g, dz, z, ź, s, h.')],
opispost:[
 Ord(1,'Ułóż elementy opisu postaci w kolejności.',['Przedstawienie postaci (kim jest)','Wygląd','Cechy charakteru i zainteresowania','Mój stosunek do tej osoby'],'Od przedstawienia, przez wygląd i charakter, do własnej oceny.'),
 SQ(2,'Wygląd czy charakter?',['wygląd','cechy charakteru'],[['kręcone włosy',0],['wysoki',0],['piegi',0],['niebieskie oczy',0],['uczynny',1],['odważny',1],['cierpliwy',1],['wesoły',1]],6,listExpl),
],
legenda:[
 O(1,'Czym jest legenda?','Opowieścią z przeszłości przekazywaną z pokolenia na pokolenie, z elementami prawdziwymi i fantastycznymi',['Prawdziwą relacją z gazety','Wierszem o przyrodzie','Instrukcją obsługi'],'Legenda wyjaśnia np. powstanie państw, miast, nazw i symboli.'),
 PQ(2,[['Jaki symbol Polski wyjaśnia legenda o Lechu, Czechu i Rusie?','biały orzeł (godło)',['syrenka','smok','niedźwiedź'],'Lech zobaczył białego orła w gnieździe na tle czerwonego nieba i tam założył gród Gniezno.'],['Jak nazwał Lech gród założony w miejscu, gdzie zobaczył orle gniazdo?','Gniezno',['Kraków','Poznań','Płock'],'Od słowa „gniazdo” – Gniezno.'],['Kto w legendzie gościł u siebie wędrowców i potem został księciem?','Piast Kołodziej',['Lech','Bazyliszek','Krak'],'Piast i Rzepicha ugościli wędrowców; ich syn Siemowit został księciem.'],['Jakim stworem z warszawskiej legendy był Bazyliszek?','potworem zamieniającym spojrzeniem w kamień',['dobrym smokiem','syreną z Wisły','gadającym kotem'],'Pokonano go lustrem – spojrzał na siebie i zamienił się w kamień.']]),
 SQ(3,'Element realistyczny czy fantastyczny w legendach?',['realistyczny','fantastyczny'],[['Gniezno – prawdziwe miasto',0],['bracia szukają miejsca do życia',0],['Warszawa nad Wisłą',0],['potwór zabija wzrokiem',1],['cudowne rozmnożenie jedzenia',1],['mówiący orzeł',1]],4,listExpl),
],
teatr:[
 PQ(1,[['Kto kieruje pracą aktorów i decyduje, jak ma wyglądać przedstawienie?','reżyser',['scenograf','suflerka','widz'],'Reżyser kieruje całym przedstawieniem.'],['Kto projektuje dekoracje na scenie?','scenograf',['reżyser','aktor','akustyk'],'Scenograf projektuje dekoracje.'],['Kto podpowiada aktorom zapomniany tekst?','sufler / suflerka',['reżyser','charakteryzator','bileter'],'Suflerka podpowiada tekst z ukrycia.'],['Kto robi aktorom makijaż i peruki?','charakteryzator',['scenograf','kostiumograf','akustyk'],'Charakteryzator zmienia wygląd aktora.'],['Kto projektuje stroje aktorów?','kostiumograf',['scenograf','reżyser','oświetleniowiec'],'Kostiumograf projektuje kostiumy.']]),
 PQ(1,[['Jak nazywamy rozmowę co najmniej dwóch osób?','dialog',['monolog','narracja','opis'],'Dialog – rozmowa co najmniej dwóch osób.'],['Jak nazywamy dłuższą wypowiedź jednej osoby?','monolog',['dialog','rym','strofa'],'Monolog – osoba mówi do siebie lub do milczącego odbiorcy.']]),
 O(2,'Co powinien zawierać plakat teatralny?','Tytuł przedstawienia, miejsce, datę i godzinę',['Tylko rysunek','Tylko nazwisko autora','Cały tekst sztuki'],'Plakat informuje, co, gdzie i kiedy można obejrzeć.'),
],
czas:[
 SQ(1,'W jakim czasie jest czasownik?',['przeszły','teraźniejszy','przyszły'],CZAS,6,listExpl),
 D(2,()=>{const [w,c]=P(CZAS);return{q:`W jakim czasie jest czasownik <b>${w}</b>?`,ok:CZASN[c],bad:CZASN.filter((_,i)=>i!==c).concat(['zaprzeszły']),expl:`${w} – czas ${CZASN[c]}.`};}),
 PQ(2,[['Na jakie pytania odpowiada czasownik?','co robi? co się z nim dzieje?',['kto? co?','jaki? jaka?','gdzie? kiedy?'],'Czasownik nazywa czynności i stany.'],['W jakiej osobie jest „czytamy”?','1. osoba liczby mnogiej',['2. osoba liczby pojedynczej','3. osoba liczby mnogiej','1. osoba liczby pojedynczej'],'(my) czytamy – 1. os. l. mn.'],['W jakiej osobie jest „słyszysz”?','2. osoba liczby pojedynczej',['1. osoba liczby pojedynczej','3. osoba liczby mnogiej','2. osoba liczby mnogiej'],'(ty) słyszysz – 2. os. l. poj.'],['W jakiej osobie jest „tańczą”?','3. osoba liczby mnogiej',['3. osoba liczby pojedynczej','1. osoba liczby mnogiej','2. osoba liczby mnogiej'],'(oni) tańczą – 3. os. l. mn.']]),
],
czasform:[
 PQ(1,[['Który wyraz jest nieosobową formą czasownika (bezokolicznikiem)?','marzyć',['planuję','pojedzie','myśli'],'Bezokolicznik nie mówi, kto wykonuje czynność: marzyć.'],['Który wyraz jest nieosobową formą czasownika?','piec',['piekę','piekła','pieczemy'],'piec – bezokolicznik.'],['Który wyraz jest osobową formą czasownika?','śpiewam',['śpiewać','mieszać','biegać'],'(ja) śpiewam – wiadomo, kto wykonuje czynność.']]),
 O(2,'Która forma to czas przyszły złożony?','będę pisała',['napiszę','pisałam','piszę'],'Złożony – dwa wyrazy: będę pisać / będę pisała. Prosty: napiszę.'),
 O(3,'Przez co odmienia się czasownik w czasie przeszłym?','Przez osoby, liczby i rodzaje',['Tylko przez osoby','Przez przypadki','Nie odmienia się'],'(on) przyszedł, (ona) przyszła, (ono) przyszło; (oni) rozmawiali, (one) rozmawiały.'),
],
wielka2:[
 SQ(1,'Wielka czy mała litera?',['wielka litera','mała litera'],WIELKA,6,listExpl),
 PQ(2,[['Który zapis jest poprawny?','Ten Krakowianin mówi po polsku.',['Ten krakowianin mówi po Polsku.','Ten Krakowianin mówi po Polsku.','ten krakowianin Mówi po polsku.'],'Mieszkańca miasta – wielką, przymiotnik „polski” – małą.'],['Który zapis jest poprawny?','Hiszpan mieszka w Hiszpanii.',['hiszpan mieszka w Hiszpanii.','Hiszpan mieszka w hiszpanii.','hiszpan mieszka w hiszpanii.'],'Nazwy państw i ich mieszkańców piszemy wielką literą.'],['Który zapis jest poprawny?','Lubię warszawskie parki.',['Lubię Warszawskie parki.','lubię warszawskie Parki.','Lubię Warszawskie Parki.'],'Przymiotnik od nazwy miasta piszemy małą literą.']]),
],
plan:[
 Ord(1,'Ułóż plan wydarzeń w kolejności.',['Burza nad Doliną Warty','Piorun uderza w stary dąb','Z drewna dębu powstają przedmioty','Kuki znajduje czerwone krzesło','Krzesło spełnia życzenia'],'Najpierw burza i piorun, potem powstaje krzesło, a na końcu jego magia.'),
 Ord(2,'Ułóż w kolejności wydarzenia z legendy o Lechu.',['Trzej bracia wędrują ze swoimi ludźmi','Rus i Czech wyruszają w inne strony','Lech widzi białego orła w gnieździe','Lech zakłada gród Gniezno'],'Kolejność wydarzeń w legendzie.'),
 O(2,'Czym różni się plan szczegółowy od ramowego?','Szczegółowy ma punkty podzielone na podpunkty',['Ramowy jest dłuższy','Szczegółowy nie ma kolejności','Nie ma różnicy'],'Ramowy – tylko główne wydarzenia; szczegółowy – z podpunktami.'),
],
basn:[
 PQ(1,[['Jak często zaczyna się baśń?','„Dawno, dawno temu…”',['„Dnia 5 maja 2025 roku…”','„W Warszawie na ulicy Długiej…”','„Szanowni Państwo…”'],'W baśni czas i miejsce są nieokreślone.'],['Jak zwykle kończy się baśń?','szczęśliwie, dobro zwycięża',['smutno, zło wygrywa','nie ma zakończenia','pytaniem do czytelnika'],'Baśń ukazuje zwycięstwo dobra nad złem.']]),
 SQ(2,'Cecha baśni czy nie?',['cecha baśni','nie jest cechą baśni'],[['magiczne przedmioty',0],['nieokreślony czas i miejsce',0],['pouczenie',0],['zwycięstwo dobra nad złem',0],['dokładna data wydarzeń',1],['prawdziwe nazwiska i adresy',1],['zawsze smutne zakończenie',1]],5,listExpl),
 O(3,'Czego uczy baśń o rybaku i jego żonie?','Że chciwość może sprawić, że stracimy wszystko',['Że warto łowić ryby','Że morze jest niebezpieczne','Że trzeba szybko budować domy'],'Żona chciała coraz więcej i w końcu wrócili do starej chatki.'),
],
realfant:[ SQ(1,'Element realistyczny czy fantastyczny?',['realistyczny','fantastyczny'],BASN,6,listExpl),
 O(2,'Co to jest element fantastyczny?','Coś, co nie mogłoby zdarzyć się naprawdę',['Coś, co zdarza się codziennie','Prawdziwe miejsce','Dokładna data'],'Fantastyczne = nieprawdopodobne, np. mówiące zwierzęta.')],
przysl:[
 PQ(1,[['Który wyraz jest przysłówkiem?','wolno',['wolny','wolność','zwalniać'],'Jak idzie? wolno.'],['Który wyraz jest przysłówkiem?','jutro',['jutrzejszy','dzień','spotkać'],'Kiedy? jutro.'],['Który wyraz jest przysłówkiem?','wszędzie',['wszystko','szukać','telefon'],'Gdzie? wszędzie.'],['Który wyraz jest przysłówkiem?','głośno',['głośny','głos','krzyczeć'],'Jak? głośno.']]),
 SQ(2,'Przyporządkuj wyrazy do części mowy.',POSN,POS,8,listExpl),
 O(3,'Czy przysłówek się odmienia?','Nie, jest nieodmienny',['Tak, przez przypadki','Tak, przez czasy','Tak, przez rodzaje'],'Przysłówek to nieodmienna część mowy, określa czasownik.'),
],
nie:[
 D(1,()=>{const [w,ok,e]=P(NIE);const alt=ok.includes(' ')?ok.replace(' ',''):ok.replace(/^nie/,'nie ');return{q:`Jak poprawnie zapisać: <b>${w}</b>?`,ok,bad:[alt,ok.replace(/^nie ?/,'nie-')],expl:`${ok} – ${e}.`};}),
 SQ(2,'Nie – łącznie czy osobno?',['łącznie','osobno'],NIE.map(x=>[x[0].replace('(nie)','nie_'),x[1].includes(' ')?1:0]),6,(ch,c)=>ch.map(p=>`${p[0].replace('nie_',p[1]?'nie ':'nie')} – ${c[p[1]]}`).join('; ')+'.'),
 O(3,'Z czym „nie” piszemy osobno?','z czasownikami',['z rzeczownikami','z przymiotnikami','z przysłówkami'],'nie idę, nie czytałam – osobno; nieprawda, niezdrowy, niedobrze – łącznie.'),
],
opisprzed:[
 Ord(1,'Ułóż elementy opisu przedmiotu w kolejności.',['Nazwa przedmiotu','Wygląd: kształt, wielkość, kolor, materiał','Przeznaczenie – do czego służy','Moja ocena i uczucia'],'Od nazwy, przez wygląd i przeznaczenie, do oceny.'),
 O(2,'Które części mowy szczególnie pomagają w opisie przedmiotu?','przymiotniki',['przysłówki czasu','spójniki','wykrzykniki'],'Przymiotniki nazywają cechy: okrągły, drewniany, czerwony.'),
],
antonim:[
 D(1,()=>{const pair=P(ANT),[a,b]=Math.random()<.5?pair:[pair[1],pair[0]];return{q:`Wybierz antonim wyrazu <b>${a}</b>.`,ok:b,bad:pickN(ANT.filter(p=>p!==pair).flat(),3),expl:`${a} – ${b}: wyrazy o przeciwnym znaczeniu.`};}),
 O(2,'Co to jest powtórzenie w utworze?','Celowe użycie tego samego słowa kilka razy, by coś podkreślić',['Błąd w tekście','Wyraz o przeciwnym znaczeniu','Wyraz o podobnym znaczeniu'],'Np. „Szybko, szybko, stygnie kawa!” – powtórzenie podkreśla pośpiech.'),
],
opow:[
 Ord(1,'Ułóż części opowiadania w kolejności.',['Wstęp: kiedy, gdzie, kto','Rozwinięcie: co działo się po kolei','Zakończenie: jak się skończyło i czego uczy'],'Wstęp – rozwinięcie – zakończenie.'),
 PQ(2,[['Które słowo wskazuje na szybki bieg wydarzeń?','nagle',['potem','najpierw','wreszcie'],'Nagle, wtem, znienacka, błyskawicznie – szybki bieg zdarzeń.'],['Które słowo porządkuje kolejność wydarzeń?','następnie',['wtem','znienacka','błyskawicznie'],'Najpierw, następnie, potem, wreszcie – kolejność.'],['Który początek pasuje do wstępu opowiadania?','Było słoneczne lipcowe popołudnie…',['Od tamtej pory wiem, że…','I tak wszystko się skończyło.','Ta przygoda nauczyła mnie, że…'],'Wstęp określa czas i miejsce.'],['Który zwrot pasuje do zakończenia?','Ta przygoda nauczyła mnie, że…',['Pewnego dnia…','Nagle usłyszałem…','Działo się to…'],'Zakończenie podsumowuje i ocenia wydarzenia.']]),
 O(3,'Jak zapisujemy każde kolejne zdarzenie w rozwinięciu?','W osobnym akapicie',['W jednym długim zdaniu','W tabeli','Wierszem'],'Akapity porządkują tekst.'),
],
typzd:[
 D(1,()=>{const [s,t]=P(SENT);return{q:`Jakie to zdanie: <b>${s}</b>`,ok:SENTN[t],bad:SENTN.filter((_,i)=>i!==t),expl:`To zdanie ${SENTN[t]}.`};}),
 O(2,'Zdanie „Znowu się spóźniłeś!” to wypowiedzenie…','oznajmujące, które wyraża uczucia',['rozkazujące, które wyraża rozkaz','pytające','rozkazujące, które wyraża prośbę'],'Informuje o spóźnieniu i wyraża emocje – jest oznajmujące i wykrzyknikowe.'),
 O(2,'Jak grzecznie zmienić polecenie „Posuń się trochę.”?','Czy mógłbyś się trochę posunąć?',['Posuń się natychmiast!','Ty, posuń się!','Nie posuwaj się.'],'Grzeczna prośba: proszę…, czy mógłbyś…, czy mogłabyś…'),
],
znaki:[
 D(1,()=>{const [s,t,z]=P(SENT);const zn={'.':'kropka','?':'pytajnik','!':'wykrzyknik'};return{q:`Jaki znak postawisz na końcu: <b>${s.slice(0,-1)} …</b>`,ok:zn[z],bad:Object.values(zn).filter(x=>x!==zn[z]),expl:`${s} – ${zn[z]}.`};}),
 O(2,'Gdzie stawiamy wykrzyknik?','Na końcu polecenia, rozkazu i zdania wyrażającego silne uczucia',['Tylko na końcu pytań','Na końcu każdego zdania','Nigdy w zdaniach oznajmujących'],'Np. Ustawcie się w szeregu! Zapomniałam o sprawdzianie!'),
],
chh:[ GAP(1,CHH,['ch','h','k']),GAP(2,CHH,['ch','h','k']),
 O(3,'W którym wyrazie występuje „ch” wymienne na „sz”?','fartuch',['schody','chmura','architekt'],'fartuch – fartuszek: ch wymienia się na sz.'),
 O(3,'Który wyraz z „h” na końcu to wyjątek od reguły „ch na końcu”?','druh',['brzuch','strach','groch'],'Na końcu piszemy ch, ale „druh” przez h – bo drużyna.')],
grzecz:[
 PQ(1,[['Który zwrot jest grzecznościowy?','dziękuję',['nara','spoko','siema'],'Zwroty grzecznościowe: proszę, dziękuję, przepraszam, dzień dobry, do widzenia.'],['Jak przywitasz się z dyrektorem szkoły?','Dzień dobry, Panie Dyrektorze.',['Cześć!','Siema!','Hej, co tam?'],'Do dorosłych mówimy grzecznie i pełnym zdaniem.'],['Które zdanie świadczy o grzeczności w bibliotece?','Przepraszam, na której półce znajdę lektury?',['W tej bibliotece niczego nie można znaleźć!','Polecacie same nudne książki.','Śpieszę się, szybko!'],'Zwrot „przepraszam” i spokojne pytanie to grzeczność językowa.']]),
 SQ(2,'Cecha dobrego rozmówcy czy nie?',['dobry rozmówca','zła cecha'],[['słucha spokojnie',0],['zadaje pytania',0],['utrzymuje kontakt wzrokowy',0],['przerywa wypowiedź',1],['ziewa',1],['rozgląda się dookoła',1]],4,listExpl),
 PQ(2,[['Uzupełnij: „Proszę …, słyszałem, że podczas wycieczki czekają na nas atrakcje.”','Panią',['Pani','pania','pani'],'Proszę (kogo?) Panią.'],['Uzupełnij: „Cześć, … ! Czy przeczytałaś już tę książkę?”','Olu',['Ola','Oli','Olą'],'Zwracamy się w wołaczu: Olu!'],['Uzupełnij: „Czy przeczytałaś już … wypożyczoną książkę?”','tę',['tą','te','ten'],'(kogo? co?) tę książkę – w bierniku „tę”.']]),
],
podmorz:[
 D(1,()=>{const [s,p]=P(PO);const w=s.replace(/[.!?]/,'').split(' ').filter(x=>x!==p&&!p.includes(x));return{q:`Który wyraz jest <b>podmiotem</b>? „${s}”`,ok:p,bad:pickN(w,3),expl:`Kto? co? – ${p}.`};}),
 D(2,()=>{const [s,p,o]=P(PO);const w=s.replace(/[.!?]/,'').split(' ').filter(x=>!o.includes(x)&&x!==p);return{q:`Który wyraz jest <b>orzeczeniem</b>? „${s}”`,ok:o,bad:pickN(w,2).concat([p]),expl:`Co robi? co się z nim dzieje? – ${o}.`};}),
 O(2,'Jak nazywamy główne części zdania?','podmiot i orzeczenie',['rzeczownik i przymiotnik','wers i strofa','wstęp i zakończenie'],'Podmiot – kto? co?, orzeczenie – co robi?'),
 O(3,'„Chłopiec ziewnął.” Co łączy podmiot i orzeczenie?','Mają ten sam rodzaj i liczbę',['Oba są przymiotnikami','Oba są w dopełniaczu','Nic ich nie łączy'],'Orzeczenie dostosowuje formę do podmiotu (rodzaj męski, liczba pojedyncza).'),
],
podziek:[
 Ord(1,'Ułóż elementy podziękowania w kolejności.',['Miejscowość i data','Zwrot do odbiorcy','Treść podziękowania','Zwrot grzecznościowy i podpis'],'Np. Leszno, 24 marca – Droga Pani Kasiu! – Dziękuję za… – Z wyrazami wdzięczności, Ola.'),
 PQ(2,[['Który zwrot pasuje na koniec podziękowania?','Z wyrazami wdzięczności',['Pewnego dnia','Dawno, dawno temu','Nagle'],'Zwroty grzecznościowe: z wdzięcznością, z wyrazami uznania, z wyrazami szacunku.'],['Który zwrot pasuje jako zwrot do odbiorcy?','Szanowni Państwo!',['Uściski!','Do zobaczenia wkrótce','Pozdrawiam'],'Zwrot do odbiorcy: Droga Pani…, Szanowni Państwo!, Kochani Rodzice!']]),
],
optym:[
 PQ(1,[['Kim jest optymista?','Kimś, kto widzi dobre strony i wierzy, że wszystko dobrze się skończy',['Kimś, kto spodziewa się najgorszego','Kimś, kto nie lubi marzyć','Lekarzem od oczu'],'Optymista patrzy na świat z nadzieją.'],['Kim jest pesymista?','Kimś, kto spodziewa się najgorszego',['Kimś, kto zawsze się uśmiecha','Marzycielem','Podróżnikiem'],'Pesymista przewiduje porażki.']]),
 O(2,'Co znaczy „bujać w obłokach”?','Marzyć o nierealnych rzeczach',['Latać samolotem','Huśtać się na huśtawce','Obserwować pogodę'],'Podobnie: chodzić z głową w chmurach, myśleć o niebieskich migdałach.'),
 SQ(2,'Cecha pomaga czy przeszkadza w spełnianiu marzeń?',['pomaga','przeszkadza'],[['wytrwałość',0],['odwaga',0],['pracowitość',0],['ciekawość',0],['lenistwo',1],['tchórzostwo',1],['rezygnacja',1],['znudzenie',1]],6,listExpl),
],
kleks:[
 PQ(1,[['Kto opowiada historię w „Akademii pana Kleksa”?','Adaś Niezgódka',['pan Kleks','szpak Mateusz','golarz Filip'],'Narratorem jest uczeń Adaś Niezgódka – narrator uczestniczący.'],['Kim był szpak Mateusz?','zaczarowanym księciem',['zwykłym ptakiem z parku','synem pana Kleksa','fryzjerem'],'Książę został zamieniony w szpaka.'],['Kto był fryzjerem pana Kleksa i dostarczał mu piegi?','golarz Filip',['Adaś','Alojzy','Mateusz'],'Golarz Filip – fryzjer i dostawca piegów.'],['Kim był Alojzy?','lalką skonstruowaną przez fryzjera',['uczniem z Psiego Raju','doktorem z Chin','szpakiem'],'Alojzy Bąbel – lalka zbudowana przez Filipa.'],['Na jaką literę zaczynały się imiona uczniów Akademii?','A',['K','M','B'],'Pan Kleks przyjmował tylko chłopców o imionach na A.']]),
 SQ(2,'Prawda czy fałsz o Akademii?',['prawda','fałsz'],[['Pan Kleks potrafi zmieniać swój wygląd',0],['W Akademii odbywa się lekcja kleksografii',0],['Adaś śni sen o siedmiu szklankach',0],['Adaś spotyka w Psim Raju swojego psa Reksa',0],['Pan Kleks interesuje się ocenami uczniów',1],['Akademia mieści się w zwykłym bloku',1],['Uczniami są dziewczynki o imionach na Z',1]],5,listExpl),
 O(3,'Co najbardziej różni Akademię pana Kleksa od zwykłej szkoły?','Niezwykłe lekcje i magia zamiast ocen i nudy',['Nie ma w niej żadnych uczniów','Uczy się tam tylko matematyki','Jest tam bardzo surowo i nudno'],'Lekcje kleksografii, przędzenia liter, wizyty w bajkach – to szkoła pełna wyobraźni.'),
],
mikolaj:[
 PQ(1,[['Kto ciągle coś je?','Alcest',['Ananiasz','Gotfryd','Rufus'],'Alcest wciąż zajada się bułkami z dżemem.'],['Kto ma bogatego tatę, który kupuje mu wszystko?','Gotfryd',['Kleofas','Euzebiusz','Alcest'],'Gotfryd ma strasznie bogatego tatę.'],['Kto jest prymusem i pupilkiem pani?','Ananiasz',['Kleofas','Euzebiusz','Alcest'],'Ananiasz to pierwszy uczeń i pieszczoszek pani.'],['Kto jest bardzo silny i lubi dawać w nos?','Euzebiusz',['Ananiasz','Gotfryd','Alcest'],'Euzebiusz jest silny i chętnie się bije.'],['Dlaczego chłopcy nazywają pana Dubon „Rosołem”?','Bo mówi „Spójrzcie mi w oczy”, a w rosole są oka',['Bo lubi rosół','Bo jest kucharzem','Bo pachnie zupą'],'Gra słów: oczy – oka w rosole.']]),
 O(2,'Kto jest narratorem w „Mikołajku”?','Mikołajek – narrator uczestniczący',['pani nauczycielka','narrator nieuczestniczący','tata Mikołajka'],'Mikołajek sam opowiada swoje przygody.'),
 O(2,'Czego uczy opowiadanie o Ludeczce?','Nie oceniaj książki po okładce',['Że dziewczynki są niemiłe','Że nie warto mieć gości','Że trzeba szybko biegać'],'Mikołajek zmienił zdanie o Ludeczce, gdy docenił jej dobry strzał.'),
],
krzeslo:[
 PQ(1,[['Gdzie przeszła burza na początku książki?','nad Doliną Warty',['nad Bałtykiem','w Tatrach','w Kopenhadze'],'Burza trwała trzy dni i trzy noce, piorun uderzył w stary dąb.'],['Kto znalazł czerwone krzesło w rzece?','Kuki',['Filip','Tosia','Max'],'Kuki – najmłodszy z rodzeństwa.'],['Kto gra na flecie i często ratuje braci z kłopotów?','Tosia',['Filip','Kuki','Wiki'],'Tosia jest opanowana i rozsądna.'],['W kogo zmieniła się ciotka Maryla?','w małą dziewczynkę Wiki',['w ptaka','w krzesło','w telefon'],'Przemiana sprawiła, że ciotka stała się przyjaciółką dzieci.'],['Kto chciał podstępem zdobyć zaczarowane krzesło?','Max Rozmus',['Filip','tata','Kuki'],'Max Rozmus jest chciwy i przebiegły.']]),
 O(2,'Dlaczego rodzice dzieci wyjechali?','Ciotka Maryla wypowiedziała przy krześle życzenie, by znaleźli pracę daleko',['Pojechali na wakacje','Uciekli przed burzą','Zgubili się w lesie'],'Życzenie się spełniło – rodzice popłynęli pracować na statku.'),
 SQ(3,'Mogłoby się zdarzyć naprawdę czy nie?',['realistyczne','fantastyczne'],[['Ciocia przyjeżdża samochodem',0],['Dzieci jadą pociągiem do Kopenhagi',0],['Statek odpływa z portu',0],['Rodzice zamienieni w telefony grają na jarmarku',1],['Dzieci uciekają ze szpitala na łóżku',1],['Dom unosi się w powietrze',1],['Wiki mówi po madagaskarsku',1]],5,listExpl),
],
ronja:[
 PQ(1,[['Kim jest ojciec Ronji?','zbójnik Mattis',['zbójnik Borka','król','młynarz'],'Ronja jest córką herszta zbójników Mattisa i Lovis.'],['Kim jest Birk?','synem Borki, herszta wrogiej bandy',['bratem Ronji','starym zbójnikiem','wilkiem'],'Birk to syn Borki – rywala Mattisa.'],['Co przedzieliło zamek Mattisa na dwie części?','piorun',['rzeka','zbójnicy','trzęsienie ziemi'],'W noc narodzin Ronji piorun rozłupał zamek – powstała Piekielna Czeluść.'],['Gdzie zamieszkali Ronja i Birk po ucieczce?','w Niedźwiedziej Grocie',['w zamku Borki','w mieście','na statku'],'Dzieci uciekły do lasu i zamieszkały w grocie.'],['Kto napisał „Ronję, córkę zbójnika”?','Astrid Lindgren',['Jan Brzechwa','Andrzej Maleszka','René Goscinny'],'Astrid Lindgren – szwedzka pisarka.']]),
 Ord(2,'Ułóż wydarzenia w kolejności.',['Narodziny Ronji','Pierwsza wyprawa do lasu','Poznanie Birka','Złożenie przysięgi braterstwa','Przenosiny do Niedźwiedziej Groty','Pojednanie rodzin'],'Od narodzin, przez przyjaźń z Birkiem i ucieczkę, do pojednania.'),
 O(2,'O czym mówi powiedzenie „Buduj mosty, nie mury”?','Lepiej łączyć ludzi i się godzić, niż tworzyć podziały',['Warto zostać budowlańcem','Mury są ważniejsze od mostów','Nie wolno przechodzić przez rzeki'],'Przyjaźń Ronji i Birka połączyła skłócone rodziny.'),
],
};
const T={};TOPICS.forEach(t=>T[t.id]=t);
export default {TOPICS,T,CHAPTERS,B};
