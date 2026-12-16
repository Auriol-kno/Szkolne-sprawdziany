# GRAMMA · 13 grudnia 2026

Lokalna gałąź `work/gramma` od `a4191a6`. Wersja iOS 1.0.6 przygotowana do wydania. Wynik wysyłki potwierdza osobny przebieg GitHub Actions.

## Bank i kontrola treści

Bank ma **3615 aktywnych zadań z 5000 (72,3%)**. Do celu brakuje 1385. W partii 12 przybyło 2000 zadań. Porównanie z wersją 941af20 potwierdziło zachowanie wszystkich 1615 wcześniejszych identyfikatorów, treści i kluczy.

| Zakres | Aktywny bank | Dodane w partii 12 |
|---|---:|---:|
| Poziom 1 | 311 | 83 |
| Poziom 2 | 549 | 142 |
| Poziom 3 | 1008 | 521 |
| Poziom 4 | 952 | 638 |
| Poziom 5 | 795 | 616 |
| Razem | **3615** | **2000** |

| Typ | Aktywny bank | Nowe |
|---|---:|---:|
| Dopasowywanie par | 596 | 535 |
| Sortowanie | 513 | 445 |
| Wybór odpowiedzi | 1365 | 370 |
| Luki | 548 | 350 |
| Wskazywanie wyrazów | 187 | 100 |
| Mapa zdania | 150 | 100 |
| Detektyw | 147 | 50 |
| Konstruktor | 109 | 50 |

| Dział | Aktywny bank | Nowe |
|---|---:|---:|
| Części mowy | 359 | 200 |
| Przypadki | 536 | 250 |
| Rzeczownik | 222 | 150 |
| Czasownik | 467 | 300 |
| Przymiotnik | 194 | 120 |
| Przysłówek | 136 | 60 |
| Liczebnik | 160 | 80 |
| Zaimek | 135 | 40 |
| Nieodmienne części mowy | 180 | 100 |
| Części zdania | 233 | 100 |
| Składnia | 186 | 100 |
| Związki wyrazowe | 161 | 100 |
| Słowotwórstwo | 157 | 100 |
| Fonetyka | 274 | 200 |
| Wielki test | 215 | 100 |

### Zakres sprawdzenia partii 12

Wszystkie nowe pozycje są zapisane z góry. Ćwiczenia odmiany i klasyfikacji wykorzystują wspólne formaty poleceń, z innymi zestawami wyrazów i form. Przed włączeniem porównano materiał po uproszczeniu interpunkcji i wielkości liter. Pary i zestawy sortowania w partii porównano też niezależnie od kolejności. Liczba zadań nie oznacza liczby różnych reguł gramatycznych.

Podczas przygotowania materiału użyto Morfeusza 2 ze słownikiem SGJP (pl.sgjp.sgjp-2026.11.16). W drugim przebiegu porównano klucze z analizą form w złożonym banku. Z 24 wskazań część dotyczyła niejednoznacznych słów, część ograniczeń rozpoznawania form bez kontekstu. Zmieniono m.in. „rozpoznają” i „piekli” w zadaniach o czasie oraz „płytka” w klasyfikacji przymiotników. Dopisano liczbę przy rzeczownikach w sortowaniu przypadków. Po poprawkach nie pozostały rozbieżności w zastosowanych kontrolach. Słownik służył do weryfikacji form, nie rozstrzyga znaczenia ani całej składni zdania.

| Wynik przeglądu | Liczba | Znaczenie |
|---|---:|---|
| Poprawne technicznie | 3615 | Walidator, unikalność ID, zgodność klucza z silnikiem oraz odrzucanie pustej odpowiedzi. |
| Wycofane wcześniej w partii 11 | 43 | 41 powtórzeń pytania i klucza, w tym warianty cyfr i słów. Dwie pozycje o wymowie „ząb” i „dzięki” wymagają ponownego opracowania. |
| Do sprawdzenia przez niezależnego recenzenta | 3615 | Wszystkie aktywne mają status `ai`. W partii 12 po korektach przyjęto 2000 i nie usuwano wcześniejszych zadań. |
| Poprawne po kontroli nauczyciela | 0 | Brak niezależnej akceptacji. |

Wiersze kontroli technicznej i merytorycznej dotyczą tego samego zbioru. Testy nie wykrywają wszystkich podobieństw znaczeniowych ani błędnych interpretacji gramatycznych. Do przekazania poloniście służy arkusz GRAMMA-recenzja-3615.xlsx (kolumna L oznacza nową partię). Warto rozwiązać zadania przed odsłonięciem klucza i uzasadnienia, zaznaczyć decyzję oraz zapisać poprawkę przy ID. Arkusz nie zmienia statusu w aplikacji.

Katalog `v2/content/gramma/` zawiera definicje, 27 lekcji, generatory w `bank.ts`, partie `extra1.ts` do `extra12.ts` i ich łączenie w `extras.ts`. W `retired.ts` są ID wycofanych pytań i powiązania z zachowanymi zadaniami lub powód wyłączenia. Dawne zapisy wyników pozostają na urządzeniu. Nowe pytania wymagają kontroli merytorycznej przed dodaniem. W trakcie gry treść pochodzi z banku.

W dziesięciu mapach poprawiono zapis wyrażeń przyimkowych i zachowano dawne ID w wersji zadania 2. Błędne cząstki bez kodu zatrzymują tworzenie banku. Jawny kod „-” oznacza element bez wyboru, np. spójnik. Wybór i Detektyw mieszają położenie opcji, zachowując klucz. Konstruktor ocenia zestaw cząstek i ewentualny pierwszy wyraz, nie ocenia naturalności całego szyku. Wielki test ma własną lekcję `test-mix`, przykłady, pytanie kontrolne i przejście do ćwiczeń.

## Panel rodzica i reset

W Postępach wybierz „Panel rodzica · GRAMMA i reset gier”. Widok pokazuje poprawne odpowiedzi, liczbę prób, odsetek i sumę sekund na mechanikę w bieżącym cyklu. Silnik ogranicza czas do 120 sekund na odpowiedź. Lista powtórek grupuje błędy i zadania z osiągniętym terminem według działu i poziomu, bez podwójnego liczenia. Podgląd statystyk jest dostępny bez hasła.

Każdy reset gry wymaga połączenia z rodziną i weryfikacji online e-maila oraz hasła rodzica na skonfigurowanym serwerze Supabase. Na urządzeniu dziecka rodzic wpisuje oba pola. Osobna sesja w pamięci sprawdza aktualną rolę owner lub parent w tej samej rodzinie oraz uprawnienia urządzenia. Hasło i token rodzica z potwierdzenia nie są zapisywane w lokalnym magazynie. Brak konta, niedostępna sieć i tryb podglądu blokują operację. Na połączonych urządzeniach potwierdzenie obejmuje też ogólne czyszczenie wyników i przywracanie ustawień fabrycznych. Na urządzeniach niepołączonych ogólne czyszczenie aplikacji działa jak dotychczas. Ochrona dotyczy interfejsu aplikacji. Nie zabezpiecza przed usunięciem danych w systemie ani zmianą lokalnego magazynu poza aplikacją.

- GRAMMA używa `sprawdziany-gramma`, zachowuje 30 ostatnich resetów i sprawdza opId. Cykl zeruje postęp całego modułu. Dział i poziom pozostawiają zbiorcze statystyki mechanik. Wspólna historia sesji i wyniki `recordGame('gramma')` pozostają.
- Math Lab zeruje treningi, odblokowania, rankingi i rekordy w `sprawdziany-obwod`, zachowuje pseudonim. Konstelacja zeruje ukończone gwiazdy w `sprawdziany-konstelacja`.
- Math Adventure korzysta z wyników gier działowych matematyki w `sprawdziany-v2`. Reset obejmuje je razem z mapą. Zachowuje sesje i inne przedmioty. Znaczniki `gameResets` zapobiegają przywróceniu dawnych wyników w konflikcie dwóch nowych klientów. Starszy klient może nie rozumieć tego pola.
- Trzy pozostałe gry mają wspólne archiwum 30 operacji w `sprawdziany-game-archive`. Brak osobnego interfejsu przywracania pojedynczego resetu. Zmiana wyników w trakcie potwierdzania wymaga nowego podglądu.

Zgłoszenia są nadal w Ustawieniach i używają `mailto:` ze stałym adresem z `core/report.ts`. Użytkownik wysyła wiadomość sam. Brak przycisku zgłoszenia w grze.

## Jak odtworzyć testy

W katalogu `v2/` z zależnościami projektu, TypeScript, Bun i Playwright uruchom:

```sh
npx tsc --noEmit
bun test
bun run build.ts
node tools/e2e.mjs --root .. --widths 390
node tools/gramma-e2e.mjs
```

Zmienna CHROMIUM_PATH pozwala wskazać działający Chromium. W tym środowisku brakowało binarnego pliku Playwright, a systemowy skrypt startowy wskazywał nieistniejący plik. Wcześniej pominięta przeglądarka dawała mylące 0 błędów przy 0 kontrolach. Po uruchomieniu Chromium wystąpiło 16 błędów na szerokości 390 px. Test wielokrotnie czekał na dawny kafelek polskiego, który jest już pełnym przedmiotem. Test notatek przedmiotu bez ćwiczeń używa teraz muzyki. Uzgodniono też wejścia GRAMMA w starym widoku i React, ikonę polskiego oraz nawigację do karty planu. Skrypt wypisuje szerokość i tryb przy każdej iteracji. Nie potwierdzono jednej przyczyny wcześniejszego zawieszenia.

Test GRAMMA używa przechwyconych żądań i danych syntetycznych. Obejmuje nową lekcję, 10 odpowiedzi, panel, blokadę bez konta, złe i poprawne hasło, nowy cykl, reset Konstelacji oraz kontrolę sesji dziecka. Wirtualny czytnik uruchamia się po wskazaniu w SCREEN_READER pliku JS z pakietem @guidepup/virtual-screen-reader udostępniającym obiekt virtual jako window.reader.

## Otwarte przed wydaniem

Kontrola polonisty, rozwój banku, rzeczywiste konto testowe i synchronizacja dwóch urządzeń, VoiceOver na iPhonie i pełna macierz motywów oraz rozmiarów ekranu. Publikacja iOS wymaga osobnego uruchomienia workflow LEVEL 4 TestFlight.

## Wynik lokalny z 13 grudnia

Po partii 12 przeszły 792 testy w 26 plikach, bez błędów. TypeScript i kompilacja poprawne. Testy obejmują cały bank, w tym odrzucanie niepoprawnych wariantów odpowiedzi i przeliczenie liter oraz sylab w nowej partii.

W Chromium sprawdzono 10 pytań Wielkiego testu, panel, symulowane potwierdzenie resetu i wirtualny czytnik. Osobna runda z wybranymi nowymi pozycjami objęła osiem typów zadań, w obu wariantach wynik 8/8. Szerokość 320 px w trybie jasnym i 390 px w ciemnym. Kontrast wyłączonego „Sprawdź” odpowiednio 7,47:1 i 11,12:1. Pełny wcześniejszy przebieg 106 kontroli całej aplikacji dotyczył partii 11.

## Wejście do gier – 13 grudnia 2026

Wspólna lista poziomych przycisków w obu widokach. GRAMMA ma dymki i płytki ó, ż, ą oraz dostępny opis nauki i gry. Pozostałe gry mają własne motywy. Bez zmian w banku i wynikach. Po wykryciu 2 px nadmiaru w Konstelacji zmniejszono pierścień. Chromium po poprawce, 320 i 430 px w jasnym motywie oraz 390 i 768 px w ciemnym, po cztery wejścia bez poziomego przepełnienia. Urządzenie iOS pozostaje do sprawdzenia.

## 14 grudnia 2026 – kafle i powrót na start

Wyśrodkowano większe symbole × i π na kaflach obok GRAMMA. Chromium, 320/390/430/768 px, 8 wejść do gier matematycznych.

Odtworzono niezamierzone przeładowanie przy symulowanym pobraniu zmian na liście gier, mapie Math Adventure i w ustawieniach. Synchronizacja wciąż zapisuje pobrane zmiany. Widoki trzymające dane w pamięci mogą pokazać je dopiero po odświeżeniu na ekranie startowym. Nie zmieniano resetów ani przywracania kopii.

Kontrola regresji w Chromium z zastąpionym wynikiem cloud.sync (pulled zawiera klucz planu). Po 700 ms lista, mapa, ustawienia oraz wejście ze startu do gier lub bezpośrednio dalej do GRAMMA w czasie opóźnienia pozostały na miejscu. Po powrocie logo na start nastąpiło jedno odświeżenie. To odtworzenie jednej przyczyny, bez diagnozy procesu WebView na urządzeniu.

Wersja iOS 1.0.7 obejmuje nowe kafle gier i zmianę momentu przeładowania po synchronizacji. Status wysyłki potwierdza workflow LEVEL 4 TestFlight.

### 2026-12-14 – CHRONO w tym samym menu gier

Kafel CHRONO otwiera app/chrono/index.html. Gra ma 7 etapów, 21 zagadek, 42 pamiątki, 139 robotów, 7 strażników i 137 dodatkowych przeszkód. Przytrzymaj F lub ⚡, by naprawiać roboty. Opcjonalny wyścig liczy czas podczas ruchu świata. Wynik obejmuje 100 pkt za pamiątkę, 150 za zagadkę, 50 za robota, 250 za strażnika i 10 za sekundę zapasu w najlepszej próbie etapu.

Pauza, wyjście i flagi zapisują rundę. Lokalny klucz impuls-campaign-v1 zawiera też 10 najlepszych wyników z pseudonimami. W KlasaUP reset w panelu rodzica korzysta z istniejącego potwierdzenia hasłem i archiwum. Osobny prywatny adres ma własny zapis, bez połączenia z kontem rodzica. Mapa przedstawia umowny szlak. Bank GRAMMA bez zmian.

Test kampanii uruchamia się przez `node v2/tools/chrono.cjs`. Sprawdza oba tryby trudności, zagadki po wczytaniu, strażników, finał, wpis do rankingu i powrót do rundy. Testy automatyczne nie zastępują oceny gry przez dzieci.

### 2026-12-14 – CHRONO w LEVEL 4 1.0.8

Wspólna lista gier i reset rodzica pozostają bez zmian. CHRONO używa analogowego panelu pod lewym kciukiem. Ruch w górę wywołuje skok, ruch w dół przyspiesza opadanie i pozwala zejść z górnej półki. Powiększono osobny przycisk skoku. Dodano 21 zagadek przy flagach 1, 3 i 5, razem 42. Dotychczasowe zagadki zachowują numery 0–20. Nowe cele poboczne nagradzają zbieranie przedmiotów i naprawę robotów po 300 pkt za etap. Testy obejmują kampanię, punktację i wznawianie. Bez zmian w banku GRAMMA.

### 2026-12-14 – CHRONO w LEVEL 4 1.0.9

Bez zmian w zadaniach GRAMMA. Wspólny panel rodzica uwzględnia obie kampanie CHRONO. Stary zapis można kontynuować. Mapa Polski pokazuje postęp gry i nie przedstawia miejsc wydarzeń antycznych.

Kampania historii korzysta z 30 tematów CHAPTERS w kolejności z v2/content/hist/data.js, w tym z tematów dodatkowych i powtórek. Każdy ma 50 kart. Wśród 1500 różnych poleceń 794 pochodzą z ćwiczeń aplikacji, w tym pojedynczych elementów klasyfikacji, a 706 to zagadki dodatkowe. Część zagadek utrwala to samo pojęcie na różne sposoby. Słowniczek w Notatniku Miry obejmuje też terminy wykraczające poza bazę ćwiczeń. Dwie rundy po 8 i 10 kart dają 540 zadań na przejście. Test porównuje tytuły i liczebność, nie poprawność każdego faktu. Przegląd AI, bez kontroli nauczyciela i porównania z konkretnym podręcznikiem.

### 2026-12-14 – Sześć trybów CHRONO

W menu gier CHRONO znajduje się po Math Lab i Math Adventure. Bez zmian w bankach GRAMMA i historii. Nowe rundy szlaku przeplatają platformy z pościgiem, podziemiami, areną, budową i rejsem. Przy wyborze drogi temat pozostaje ten sam. Każde dwie rozwiązane zagadki dają materiały na jeden budynek. Po 4 lub 5 budynkach następuje zwycięstwo i odblokowanie dalszej trasy. Osady zostają w muzeum bieżącej kampanii. Kolejność budowy jest wyborem gracza, bez oddzielnej symulacji gospodarki.

Zapis w impuls-campaign-v1 zachowuje starsze rozpoczęte platformówki. W nowych rundach zawiera stan misji, wybór drogi, moce, osady i odkryte komnaty. Reset rodzica nadal obejmuje całą kampanię. Test node v2/tools/chrono.cjs obejmuje oba poziomy ułatwień, stary zapis, sekrety, wybór drogi i warunek zwycięstwa osady.

### 2026-12-14 – LEVEL 4 1.0.10

Przygotowanie wersji iOS do TestFlight z sześcioma trybami CHRONO. Bez zmian w GRAMMA.

### 2026-12-15 – Kurier i dostęp do CHRONO

GRAMMA → Kurier · Rzeczownik. Osobny scenariusz na około 30 minut (szacunek, bez pomiaru u dziecka). Osiem pytań rozpoznawania, 14 zadań o kolejności i pytaniach przypadków, 28 form odmiany i 42 zdania po trzy decyzje. Łącznie 92 zadania i 176 decyzji przed powtórkami. Dla liczby mnogiej ustalamy rodzaj hasła w liczbie pojedynczej. Wołacz nie ma pytania. Zapis lokalny gramma-kurier-v1, bez ocen i danych osobowych. Osobna trasa z powtórką, bez zmiany liczebności głównego banku i XP. Status ai. Analizator Morfeusz 2 dopuszcza przyjęte formy w 42 zdaniach i 28 polach odmiany. Kontekst analizowany przez AI, brak recenzji nauczyciela.

Postępy → Panel rodzica → CHRONO. Potwierdzenie konta przez istniejący mechanizm online. Limit 0–1440 minut na urządzenie, puste pole usuwa limit. Czas na pierwszym planie, w tym pytania, bez pauzy. Klucze chrono-minutes i chrono-spent poza resetem wyników. Ochrona lokalna zależy od pamięci i zegara urządzenia. Próba rodzica jest osobną sesją bez zapisu, kończy się też po ukryciu aplikacji. Brak synchronizacji limitów między urządzeniami.

### 2026-12-15 – LEVEL 4 1.0.11 · osobne limity gier

Postępy → Panel rodzica → Czas gry na tym urządzeniu. Lista obejmuje sześć głównych pozycji (w tym osobno GRAMMA i Kuriera) oraz 113 gier przedmiotowych. Przy zmianie limitu rodzic potwierdza swoje konto. Wpisanie 0 blokuje grę, puste pole usuwa limit. Licznik działa również przed ustaleniem limitu. Zmiana limitu nie zeruje dzisiejszego czasu. Odnowienie następuje według lokalnej daty urządzenia. Czas na innym urządzeniu nie wchodzi do tego zestawienia.

GRAMMA mierzy tylko zadania, nauka i panel rodzica pozostają dostępne. W Math Lab, Konstelacji, Kurierze i Math Adventure liczy się cały widoczny ekran modułu. Misja Math Adventure podlega również limitowi gry przedmiotowej, jeśli taki ustawiono. W CHRONO pozostaje osobna obsługa pauzy i podglądu. Koniec czasu zamyka dostęp do bieżącej rozgrywki. Wznowienie zależy od istniejącego zapisu danej gry.

### 2026-12-16 – współdzielony ekran gier
Blokada przewijania dotyczy tylko otwartej ramki CHRONO. Po jej zamknięciu wraca możliwość przewijania listy gier. Bez zmian w banku GRAMMA i Kurierze.

### LEVEL 4 1.0.12 · SIGNAL
Pod CHRONO znajduje się osobna gra Łowcy sygnałów. Jej 499 kroków nie powiększa banku GRAMMA. W panelu rodzica w sekcji czasu gry wybierz SIGNAL, by zobaczyć trafienia, znaki do powtórki i tryb próbny. Znak po błędzie znika z powtórek po dwóch kolejnych trafieniach. Reset zachowuje limit i wykorzystany czas.

### LEVEL 4 1.0.13 · Konstelacja wiedzy
W Gry → Konstelacja wiedzy nad mapą są Kalendarz pełni i Gwiazdozbiory. Nie zmieniono banku GRAMMA ani wyników szkolnych gwiazd. Obowiązuje limit Konstelacji. Karty mają własny lokalny zapis luna-cards, poza resetem punktów mapy. Obserwacja jest deklaracją, bez dostępu do GPS i aparatu.

- Kalendarz lat 2000–2099 wylicza pełnie w czasie polskim, druga pełnia miesiąca ma oznaczenie niebieskie. Używamy północnoamerykańskich i europejskich nazw zwyczajowych według Royal Museums Greenwich (What are the names of full moons throughout the year?) oraz The Old Farmer’s Almanac. Żniwiarzy to pełnia najbliższa równonocy wrześniowej, Myśliwych jest kolejna.
- Astronomy Engine 2.1.19, 20 miast. Rekomendacja obserwacji co 15 min w przedziale 16–22, Słońce poniżej −4°, Księżyc nad horyzontem. Brak danych meteorologicznych. Godzina pełni i okno obserwacji mogą wypadać w różnych dniach.
- Mapa nieba wykorzystuje 2557 gwiazd do 5,4 mag oraz 26 wzorów z D3-Celestial (stars.6.json i constellations.lines.json). Jasne obiekty i planety, ślady, symulacja nocy i roku. Nie uwzględnia lokalnych przeszkód ani ruchu własnego gwiazd.
- Atlas zawiera 24 miejsca. Źródła: NASA Science, USGS Gazetteer, NASA SVS CGI Moon Kit https://svs.gsfc.nasa.gov/4720/ (LROC 2019, 2048 × 1024, JPEG oraz LOLA ldem_16, uśrednienie do 8 próbek na stopień, jednostka 100 m z przesunięciem +100, JPEG). Panorama pokazuje przybliżony profil horyzontu z wyolbrzymieniem rzeźby i ilustracyjnym pierwszym planem. Oświetlenie globu jest modelem fazy. Widok atlasowy ułatwia czytanie także odwrotnej strony. Licencje w v2/content/lunaCredits.ts oraz w interfejsie.

## 2026-12-16 · Konstelacja wiedzy w 1.0.14
Rozszerzenie jest osobne od banku GRAMMA. Język polski ma tu 15 + 25 + 20 tematów. Razem osiem gałęzi, 370 gwiazd, w tym 295 dodatkowych i 1513 relacji. 435 pozycji opracowano na bazie fiszek matematyki i angielskiego, pozostałe 1078 przygotowano dla rozszerzenia. Status AI, bez weryfikacji nauczycielskiej. Testy unikalności dokładnych par nie oceniają poprawności merytorycznej. Część zagadnień wykracza poza klasę 4.

Pierwsza mapa zachowuje licznik 75. Badacz od 5 gwiazd Odkrywcy. Specjalista od 15 gwiazd Badacza lub ukończonego Odkrywcy. Jedna gwiazda otwiera kolejny poziom gałęzi. Misje dnia, sekrety, mosty i powtórki 1/3/7/14/30 dni. W statystykach sesji astronomia i świat trafiają do przyrody, technologia do matematyki. Podgląd rodzica bez zapisu po potwierdzeniu konta w sekcji czasu gry. Tryb słuchowy korzysta z głosu urządzenia i ma tekst zastępczy.

## 2026-12-16 · Kandydat 1.0.15
Zmiana oznaczenia wydania i nazwy uruchomienia GitHub Actions po próbach wysyłki #80. Treść i zapis GRAMMA oraz Konstelacji bez zmian. Wymaga nowego uruchomienia z właściwego commitu.
Dla 1.0.15 dopuszczono jednorazowe uruchomienie przy scaleniu z ustalonej bazy i z określonym tytułem.

## 2026-12-16 · Konstelacja 1000 · 1.0.16
Zachowano wszystkie 370 gwiazd. 630 kolejnych wypraw zawiera 2520 różnych treści pytań w obrębie nowego banku. 2184 pochodzą z materiałów szkolnych i GRAMMA, 336 to ćwiczenia matematyczne. Wyprawy dodają 171 gwiazd polskiego, 135 przyrody, 125 angielskiego, 115 historii i 84 matematyki. Liczebność banku GRAMMA pozostaje bez zmian. Materiał AI, 0 nowych oznaczeń human. Kontrola struktury i unikalności nie zastępuje recenzji nauczyciela.

Po 5 podstawowych gwiazdach rozwijają się odnogi zależne od umiejętności. Dalsze wyprawy rosną w dwóch równoległych ciągach od wybranego tematu. Zaliczone gwiazdy pozostają dostępne. W razie pomyłki lub podpowiedzi w dopasowaniach wymagane są odwrócone pytania. W wyprawie trzeba zatwierdzić cztery poprawne odpowiedzi z rzędu. Przy błędzie gra pokazuje odpowiedź i tasuje zestaw. Dla rodzica dostępny rozdział IV bez zapisu.

## 2026-12-16 · Konstelacja 1.0.17
Zmiana wyświetlania mapy 1000 gwiazd. Kryształy, kolory przedmiotów, automatyczny najazd, bezwładność, zapamiętywanie kadru i lista z wyszukiwaniem. Bez zmian danych GRAMMA ani statusu weryfikacji. W Chromium sprawdzono przejście do nowej odnogi, gesty oraz ponowne wejście z 1000 zapisanych gwiazd. Brak pomiaru na fizycznym iPhonie.

### 2026-12-16 · 1.0.18
Ekran GRAMMY ma komiksową ilustrację, wyraźniejsze stany odpowiedzi i poprawiony kontrast nieaktywnego przycisku „Sprawdź”. Zgłoszenia pozostają w Ustawieniach. Kurier pokazuje miasto i trasę z siedmioma skrótami przypadków. Podczas dostawy wskazuje przypadek po zdobyciu pierwszej pieczątki. Bez zmian w banku, statusach kontroli, limitach i formacie zapisu. Test ekranów startowych w Chromium uruchamia się po zbudowaniu aplikacji z katalogu v2 poleceniem `node tools/premium.cjs` z ustawionym CHROMIUM_PATH.
