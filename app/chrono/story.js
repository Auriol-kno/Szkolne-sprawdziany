// Rok, tytuł, tło, list, kronika, pamiątki, sześć odcinków drogi.
// . kamień, r ruiny, m przeszłość, ! pękający, + sprężyna, ^ górny skrót, ~ ruch.
const chapters=[
[966,'Sygnał z grodu',0,'W starej pracowni zgasły zegary. Twoja siostra Mira zniknęła w błysku. Z jej bransoletki dobiega szept. „Znajdź sześć liter. Zacznij przy drewnianym grodzie!”','Mieszko I przyjął chrzest w 966 roku. Był księciem z dynastii Piastów.','Paciorek|Gliniany dzban|Grzebień|Zapinka|Drewniana łyżka|Pierścień',
['..m..','..^..r','.m..r.','..!..m.','.^.r..m','m..r.!..'],
['Wrota grodu','Na belce widnieje 966. Kto właśnie przyjął chrzest?','Mieszko I|Kazimierz Wielki|Mikołaj Kopernik','Mira narysowała obok daty literę M i książęcą czapkę.'],
['Zerwany most','Dotknij trzech belek od najkrótszej do najdłuższej.','II|IV|VI','Rzymskie liczby oznaczają 2, 4 oraz 6.',1],
['Wiadomość w glinie','Złóż imię księcia z odłamków.','MIE|SZ|KO','To imię zaczyna się od MIE, kończy na KO.',1]],
[1025,'Korona wśród mgieł',0,'Z gęstej mgły wychodzi kruk ze srebrną obrączką. To Atrament, kompan Miry. W dziobie trzyma skrawek papieru. „Zegar kradnie wspomnienia. Odszukaj koronę”.','W 1025 roku Bolesław Chrobry został pierwszym królem Polski. Był synem Mieszka I.','Złota nić|Srebrny denar|Klamra|Kielich|Pióro kruka|Korona',
['.m.^.r.','.!..m.!.','..+.r.m.','r.^.!.m..','m..r.+..','.+.m.!..r'],
['Złoty krąg','Wybierz podpis do portretu pierwszego króla Polski.','Bolesław Chrobry|Mieszko I|Kazimierz Wielki','Jego ojciec, Mieszko I, był księciem. Syn nosił przydomek Chrobry.'],
['Dwa pokolenia','Ułóż od najwcześniejszego wydarzenia.','Chrzest Mieszka I|Rok 1000|Koronacja Chrobrego','Chrzest odbył się w 966 roku, a koronacja w 1025.',1],
['Zegar korony','Ile lat dzieli daty 966 i 1025?','59|69|49','Od 966 do 1000 mijają 34 lata. Dodaj jeszcze 25.']],
[1364,'Pieczęć na zamku',3,'Za bramą czeka pusta księga. Na chwilę pojawia się w niej pismo Miry. „Znalazłam źródło szczeliny. Ktoś wyrywa z kroniki całe lata”.','Kazimierz Wielki założył w Krakowie uczelnię w 1364 roku. Dokumenty uwierzytelniano między innymi pieczęcią.','Pieczęć|Pergamin|Klucz|Grosz krakowski|Kałamarz|Księga',
['m..!.r.^.','..~..m.r.','r.+.!..m.','..^..r.~..','m..!.+.r.','..~.m.^.r.!'],
['Skryba','Z dokumentu zniknął ślad w wosku. Czego potrzebuje skryba?','Tłoka pieczętnego|Kompasu|Wagi','Szukaj narzędzia do odciśnięcia pieczęci.'],
['Koła zębate','Odtwórz rok założenia krakowskiej uczelni. Wybieraj cyfry od lewej.','1|3|6|4','Tysiąc trzysta sześćdziesiąt cztery.',1],
['Skradzione słowo','Kruk znalazł trzy tabliczki. Którą umieścisz nad wejściem do uczelni?','Kraków|Gniezno|Toruń','Kazimierz Wielki założył Akademię Krakowską.']],
[1543,'Dachy astronomów',1,'Nad dachami stanęły gwiazdy. W szkicu Miry planety tworzą szyfr. „Im szybciej biegnę, tym dalej jestem od domu. Spójrz na niebo!”','W 1543 roku ukazało się dzieło Mikołaja Kopernika „O obrotach sfer niebieskich”. W jego modelu Ziemia obiega Słońce.','Mapa nieba|Cyrkiel|Sfera|Szkic orbity|Gwiezdny pył|Druk',
['..~.r.+.m.','m.^.!..~.r.','..+.m.~..r.','r..~.!.+.m.','..m.^.~.r..','.+.r.!..m.~..'],
['Planetarium','Co znajduje się w centrum układu planet w modelu Kopernika?','Słońce|Ziemia|Księżyc','Helios to po grecku Słońce. Model nosi nazwę heliocentrycznego.'],
['Orbity','Ustaw planety od najbliższej Słońcu.','Merkury|Wenus|Ziemia|Mars','Pierwsze litery to M, W, Z, M. Czerwona planeta zamyka kolejkę.',1],
['Szyfr obserwatorium','Każda litera przeskoczyła o jedno miejsce w alfabecie A–Z. Cofnij L P Q o jeden krok.','K O P|M Q R|K P O','Przed L jest K, przed P jest O, przed Q jest P. To początek nazwiska astronoma.']],
[1791,'Miasto drukarzy',1,'Czarna plama pożera słowa na kartkach. Pod nią widać drugi tekst. „To ja uruchomiłam zegar. Chciałam zatrzymać nasz ostatni dzień wakacji”.','3 maja 1791 roku w Warszawie Sejm Wielki uchwalił Konstytucję 3 maja.','Czcionka|Arkusz|Matryca|Drzeworyt|List|Ustawa',
['.m.~.+.r.^.','..!.~.m..r.!','r..+.~.!.m..','..^.r.!..~.m.','m.~.r.+..!.m.','..!.m.^.r.~.+.'],
['Lustrzany druk','Na matrycy rok zapisano od końca jako 1971. Odczytaj go od prawej.','1791|1917|1719','Ostatnia cyfra staje się pierwsza, a przedostatnia druga.'],
['Rozsypany nagłówek','Odtwórz pełną datę uchwalenia Konstytucji 3 maja. Zacznij od dnia.','3|maja|1791','Trzeci dzień piątego miesiąca 1791 roku.',1],
['Prasa drukarska','Jedna prasa drukuje 4 arkusze na minutę. Ile wydrukują trzy takie prasy w dwie minuty?','24|12|18','Jedna w dwie minuty wydrukuje 8. Pomnóż przez trzy.']],
[1918,'Ostatni pociąg',2,'Odjeżdża ostatni pociąg. Na bilecie widzisz swoje imię. Mira nadaje depeszę. „Jestem w sercu zegara. Tylko ty możesz uruchomić czas”.','W 1918 roku Polska odzyskała niepodległość. Narodowe Święto Niepodległości obchodzimy 11 listopada.','Bilet|Gwizdek|Depesza|Latarnia|Rozkład jazdy|Kokarda',
['..+.m..~.!..r','r.~..!.m.^..r','..~.r.+.m.!.~.','m.!.+.r.~..^.m.','..^.!.~.m..+.r.','r..~.m.!.+.~.r..'],
['Depesza z peronu','Wybierz miesiąc polskiego Święta Niepodległości.','Listopad|Maj|Sierpień','To jedenasty miesiąc roku.'],
['Zwrotnica','Pociąg rusza o 14.45. Jedzie 35 minut. O której dotrze do tunelu?','15.20|15.10|15.30','Kwadrans do pełnej godziny i jeszcze 20 minut.'],
['Bilet przez stulecia','Ułóż bilety od najstarszego.','1364|1543|1791|1918','Zacznij od uczelni. Potem Kopernik, konstytucja i niepodległość.',1]],
[0,'Serce zegara',3,'Mira czeka za ostatnią bramą. Atrament upuszcza sześć liter na tarczę. Wszystkie miejsca przenikają się. Połącz wspomnienia, by znów popłynął czas.','Przypomnij sobie sześć pieczęci. Ustaw wydarzenia od najwcześniejszego i przywróć czas.','Wskazówka|Wahadło|Sprężyna|Tarcza|Iskra|Serce',
['m..~.!.r.+.^..m','..+.r.~.m..!.r..','r.!.~.m.^.+.r..m.','..~.m.!.r.~.m.^..','m.+..r.!.~.m.+.r.','..r.~.m.!.+.r.~.m..'],
['Pierwsza wskazówka','Wybierz od najwcześniejszego wydarzenia.','Chrzest Mieszka|Koronacja Chrobrego|Uczelnia w Krakowie','966, 1025, 1364. Książę, król, uczelnia.',1],
['Druga wskazówka','Ułóż drugą połowę osi czasu.','Dzieło Kopernika|Konstytucja 3 maja|Odzyskanie niepodległości','1543, 1791, 1918. Astronomia, ustawa, niepodległość.',1],
['Ostatnie hasło','Wpisz literami z pieczęci słowo, które otworzy drogę do domu.','P|O|W|R|Ó|T','P jak Piastowie. Dalej O, W, R, Ó i T.',1]]
];

// Dodatkowe zadania przy flagach 1, 3 i 5. Pierwsza opcja lub pełna kolejność.
const missions=[
[
 ['Skrzynia w grodzie','Archeolog szuka przedmiotu sprzed tysiąca lat. Który z nich mógł należeć do mieszkańca grodu Mieszka?','Gliniane naczynie|Plastikowy kubek|Zegarek elektroniczny','W grodzie garncarze lepili naczynia z gliny.'],
 ['Tajemnica kroniki','Rok 966 ukrył się w jednym ze stuleci. Otwórz właściwy tom.','X wiek|IX wiek|XI wiek','Dziesiąty wiek obejmuje lata od 901 do 1000.'],
 ['Trop zwiadowcy','Stań twarzą na północ. Skręć w prawo, a potem jeszcze raz w prawo. Dokąd patrzysz?','Na południe|Na zachód|Na wschód','Pierwszy obrót prowadzi na wschód. Drugi odwraca cię plecami do północy.']
],[
 ['Wizyta w Gnieźnie','W 1000 roku spotkali się Bolesław i cesarz Otton III. Ile lat później Bolesław został królem?','25|15|35','Porównaj datę spotkania z rokiem koronacji 1025.'],
 ['Królewski skarbiec','Ułóż oznaczenia szkatuł od największej liczby do najmniejszej.','XIX|XIV|IX|IV','Odczytaj kolejno 19, 14, 9 i 4.',1],
 ['Posłaniec','Co potwierdzi, że list wysłała królewska kancelaria? Wybierz najsilniejszą wskazówkę.','Oryginalna pieczęć króla|Długość listu|Kolor sznurka','Pieczęć służyła do uwierzytelniania dokumentu.']
],[
 ['Sala wykładowa','W roku 1364 Kazimierz Wielki założył uczelnię. Ile pełnych stuleci minęło od roku 1000?','3|4|13','364 lata to trzy pełne stulecia i jeszcze 64 lata.'],
 ['Księga bez numerów','Skryba pomieszał karty. Ułóż je rosnąco według rzymskiej numeracji.','VIII|XI|XV|XX','Karty mają numery 8, 11, 15 i 20.',1],
 ['Biblioteka','W którym źródle szukać nazwisk osób uczących się na dawnej uczelni?','W spisie studentów|Na planie ulic|W wykazie cen zboża','Spis studentów zawiera wpisy osób przyjętych na uczelnię.']
],[
 ['Nocna obserwacja','W dzienniku są cztery fazy Księżyca. Zacznij od nowiu i ułóż je zgodnie z upływem czasu.','Nów|Pierwsza kwadra|Pełnia|Ostatnia kwadra','Od nowiu oświetlona część widocznej tarczy rośnie aż do pełni, potem maleje.',1],
 ['Złamany szyfr','Każda liczba to pozycja litery w alfabecie A–Z bez polskich znaków. Odczytaj 13 · 1 · 18 · 19.','MARS|MASK|MAKI','M to 13, A to 1, R to 18, S to 19.'],
 ['Cień wieży','Na dachu widać cień skierowany na wschód. Po której stronie nieba jest Słońce?','Zachodniej|Wschodniej|Północnej','Cień pada w stronę przeciwną do źródła światła.']
],[
 ['Wiadomość z drukarni','Wybierz zapis miesiąca uchwalenia Konstytucji 3 maja cyfrą rzymską.','V|III|IV','Maj jest piątym miesiącem. Trójka oznacza dzień.'],
 ['Rozsypane czcionki','Odtwórz słowo oznaczające najważniejszy akt prawny państwa.','KON|STY|TU|CJA','Połącz fragmenty słowa KONSTYTUCJA.',1],
 ['Kolportaż','Masz 36 egzemplarzy. Połowę dostaje rynek, a resztę dzielisz równo między trzy ulice. Ile trafi na jedną ulicę?','6|9|12','Po dostawie na rynek zostaje 18 sztuk. Podziel je na trzy części.']
],[
 ['Zaginiony rozkład','Ułóż odjazdy od najwcześniejszego. Wszystkie są tego samego dnia.','07.55|08.05|08.50|09.00','Najpierw porównaj godziny, potem minuty.',1],
 ['Telegram','Odczytaj depeszę. Kropka to E, kreska to T, a kropka z kreską to A. Znaki rozdzielają ukośniki. Co znaczy · / – / ·– / – ?','ETAT|TETA|TEAT','Podstaw po jednej literze za każdą grupę znaków.'],
 ['Kalendarz podróżnika','W którym roku przypadła setna rocznica odzyskania niepodległości przez Polskę w 1918 roku?','2018|2008|2028','Stulecie to sto lat. Dodaj 100 do 1918.']
],[
 ['Mechanizm pamięci','Wpisz do mechanizmu wieki odpowiadające kolejno datom 966, 1364, 1791 i 1918.','X|XIV|XVIII|XX','Rok 966 należy do X wieku, a rok 1918 do XX. Między nimi są XIV i XVIII.',1],
 ['Fałszywa pamiątka','W skrzyni z 1025 roku jest przedmiot z przyszłości. Wskaż go.','Bilet kolejowy|Gliniany dzban|Drewniana łyżka','W czasach Chrobrego kolej jeszcze nie istniała.'],
 ['Ostatni obrót','Zegar stoi na 11.50. Przesuń wskazówki o trzy kwadranse do przodu. Którą godzinę pokażą?','12.35|12.15|12.45','Trzy kwadranse to 45 minut. Po 10 minutach jest południe, zostaje 35 minut.']
]]
