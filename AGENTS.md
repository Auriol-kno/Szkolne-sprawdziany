# AGENTS.md – informacje dla AI i programistów pracujących nad projektem

Aplikacja do nauki dla ucznia **klasy 4**. Przedmioty: **Matematyka, Angielski, Historia, Przyroda**.
Zadania, działy i sprawdziany do ćwiczeń są opracowane według zakresu materiału klasy 4.
Język interfejsu i treści: **polski** (angielski tylko w zadaniach z angielskiego). Kolorystyka ma być spokojna, przyjazna dziecku.

Repo: `Auriol-kno/Szkolne-sprawdziany`, gałąź `main`, publikacja przez GitHub Pages (https://auriol-kno.github.io/Szkolne-sprawdziany/):
- **`/` → `index.html` = aplikacja (nowa wersja, źródła w `v2/`)** – z tego adresu korzysta telefon ucznia (ikona na ekranie)
- `/v2/` → przekierowanie na `/` (stary link)
- `/stara/` → przekierowanie na `/` (stara wersja usunięta 30.11.2026)
Oba adresy mają to samo origin, więc dzielą localStorage (wyniki).

## Struktura katalogów

```
index.html              APLIKACJA – plik WYGENEROWANY przez v2/build.ts, nie edytuj ręcznie
src/math_app.html         moduł matematyki (osobna aplikacja, osadzana w <iframe srcdoc>), też zakładka „Szkolne”
v2/
  index.html            przekierowanie na / (generuje build.ts)
  build.ts              bun run build.ts – bundluje TS, wkleja CSS i moduł matematyki do ../index.html
  src/main.ts           widoki i logika v2 (hub → przedmiot → dział → trening/sprawdzian/sprawdzian szkolny, ustawienia)
  content/plan.ts       plan lekcji (ekran startowy), ikony przedmiotów
  src/themes.ts         warianty (domyślny: KlasaUp – kolory logo; Komiks, Płynne szkło, Sumi-e, Zeszyt w kratkę, Czysty) wyglądu × tryb jasny/ciemny/systemowy; resolved() poprawia kontrast automatycznie
  src/core/types.ts     SCHEMAT TREŚCI (czytaj najpierw)
  src/core/kit.ts       narzędzia do generatorów zadań (R, P, D, O, SQ, Ord, NM, F, chk, gradeOf, seeded…)
  src/core/store.ts     postępy (localStorage 'sprawdziany-v2'), poziomy trudności
  src/core/school.ts    sprawdzanie i rysowanie sprawdzianów szkolnych
  src/core/games.ts     GRY: 14 silników (karty, pojedynek, pizza, ogród, sklepik, maszyna systemów, własny system, quiz z nagrodą, memory, sortownia, kolejność, wisielec, zegar, bingo); powłoka mountGame (atrybut data-g)
  src/core/exams.ts     zapowiedziane sprawdziany (localStorage 'sprawdziany-exams')
  content/games.ts      które gry są w którym dziale + dane gier (oś czasu, bogowie, postacie, tropy, termometr)
  src/core/mytests.ts   sprawdziany ze zdjęć (rodzic → AI → JSON): polecenie dla AI, import, warianty, arkusz do druku; localStorage 'sprawdziany-mytests'
  src/core/backup.ts    kopia zapasowa / synchronizacja (eksport/import JSON)
  src/core/fsrs.ts      FSRS-5 (harmonogram powtórek), src/core/memory.ts – fiszki (localStorage 'sprawdziany-memory-v2'), src/memoryUI.ts – widok Akademii pamięci
  content/memory.ts     fiszki startowe z treści 4 przedmiotów (STARTER_VERSION)
  src/legacy.css        style przejęte ze starej wersji, src/app.css – style v2
  content/index.ts      lista przedmiotów i PODZIAŁ NA DZIAŁY
  content/<przedmiot>/data.js   umiejętności (TOPICS), lekcje (CHAPTERS), generatory (B)
  content/math/index.ts         działy matematyki (zadania wciąż w src/math_app.html)
  content/math/sprawdziany/*.ts sprawdziany powtórkowe (wersja podstawowa + warianty)
  tests/content.test.ts bun test – treść i klucze sprawdzianów
  tests/contrast.test.ts bun test – kontrast (WCAG AA 4.5:1) każdego wariantu i trybu; nowy wariant musi przejść
  src/boot.ts           (V3) punkt startu: migracje danych → import main.tsx
  src/main.tsx          (V3, dawniej main.ts) widoki; w React (REACT_VIEWS): Dzisiaj, Plan, Postępy, Nauka (strona główna), przedmiot, dział, gry, trening, sprawdziany, wynik, własny przedmiot; reszta v*() → migracja ekran po ekranie
  src/memoryUI.tsx      (V3) Akademia pamięci; MemoryPanel i strona główna Nauki w React (memoryReact), sesja/fiszki/statystyki – dawne v*()
  src/ui/Fold.tsx       (V3) zwijana sekcja w React
  src/ui/react.tsx      (V3) showReact/hideReact (korzenie React: #main, #cal-root, #settings-root, #print-root), Legacy, raw(), HtmlTree (szablon → drzewo React dla widoków bez komponentu JSX; nie edytuj DOM w obszarach React – tylko w elementach nieprzezroczystych OPAQUE_ID/OPAQUE_CLASS)
  src/mathHost.ts       (V3) moduł matematyki bez iframe (Shadow DOM)
  src/infra/storage.ts  (V3) StoragePort `kv` – JEDYNY dostęp do localStorage w kodzie v2 (nie używaj localStorage bezpośrednio)
  src/infra/migrate.ts  (V3) wersja schematu, snapshot w IndexedDB, rollback (ADR 0002)
  src/infra/flags.ts    (V3) PREVIEW (build --preview)
  src/core/mathEngine.ts (V3) ładowanie silnika matematyki bez DOM (testy, przyszły renderer bez iframe)
  content/math/engine.js (V3) GENERATORY MATEMATYKI (wcześniej w src/math_app.html) – wstawiane do modułu przy budowaniu
  content/math/ui.jsx    (V3) INTERFEJS MODUŁU MATEMATYKI w React/JSX (h = createElement); src/math_app.html = CSS + układ + znaczniki /*@@MATH_ENGINE@@*/ /*@@MATH_UI@@*/
  tools/                (V3) e2e.mjs (Playwright), inventory.ts, golden.ts, perf-compare.mjs, pilot-react.ts
```
Dokumentacja V3: `docs/ARCHITECTURE.md`, `docs/adr/`, `docs/V3_PROGRESS.md`, `docs/V3_PARITY_MATRIX.md`, `docs/V3_BASELINE.md`, `docs/V3_RELEASE_REPORT.md`, `docs/CONTENT_RISKS.md`.

## Model treści

**Przedmiot → Dział (= zakres jednego sprawdzianu) → Lekcja (= kartkówka) → Umiejętność (= jeden typ zadania) → generatory zadań (poziom 1–3).**

- W `data.js`: `TOPICS` = umiejętności (`ch` = numer lekcji), `CHAPTERS` = nazwy lekcji, `B[idUmiejętności]` = lista generatorów `{l: poziom, f(): Question}`.
- W `content/index.ts` przypisujesz lekcje (numery `ch`) do działów. `tentative` = podział wstępny do potwierdzenia z materiałem.
- Typy zadań: `one` (wybór A–D), `sort` (przyporządkuj), `order` (ułóż kolejność), `num` (wpisz; `kind`: `n` liczba, `t` tekst z `alts`, `r` rzymska, `w` wiek).
- **Sprawdzian powtórkowy** (`SchoolTest`): `build(variant)` zwraca zadania. `orig` = wersja podstawowa, `v1`–`v5` = stałe warianty (ziarno w `seeded`), `rand` = losowy. Każde zadanie ma `skills` (id umiejętności z działu) → po sprawdzeniu aplikacja wskazuje słabe umiejętności. Pole `fr`/`err` = punkty i błąd ucznia ze szkoły (tylko oryginał), `result` = wynik ze szkoły.

## Jak dodać nowy materiał (typowe zadanie od rodzica)

1. Sprawdź w aplikacji: ⚙️ Ustawienia → „Materiały w aplikacji”, czy dział już istnieje (żeby nie dublować).
2. Nowe umiejętności/generatory dopisz w `v2/content/<przedmiot>/data.js` (nowe `ch` = nowa lekcja, dopisz nazwę w `CHAPTERS`).
3. Przypisz lekcje do działu w `v2/content/index.ts`.
4. Sprawdzian ze zdjęć: nowy plik w `v2/content/<przedmiot>/sprawdziany/` wg wzoru `math/sprawdziany/systemy-zapisywania-liczb.ts`, dodaj do `schoolTests` działu. 
5. Zbuduj i przetestuj (poniżej), commit, push na `main`.

## Budowanie i testy

```sh
cd v2 && bun run build.ts && bun test && tsc --noEmit   # aplikacja → index.html (i przekierowanie v2/index.html)
bun run build.ts --preview                              # podgląd V3 → v2/dist-preview/ (nie nadpisuje produkcji)
node tools/e2e.mjs --root .. [--browsers chromium,webkit] [--perf 9]   # E2E + pomiar startu (Playwright)
```
Zadania matematyki edytuj w `v2/content/math/engine.js` (nie w `src/math_app.html` – tam jest tylko UI modułu i znacznik `/*@@MATH_ENGINE@@*/`). Test `math-engine.test.ts` losuje każdy generator 150× na poziom i porównuje odcisk z V2 (`tests/fixtures/math-golden.json`); świadoma zmiana treści = wpis w `tools/golden.ts` (INTENTIONAL) i nowy odcisk.
Testy v2 uruchamiają każdy generator 150× (unikalne odpowiedzi, poprawny klucz, brak NaN/undefined) i sprawdzają, że klucz każdego wariantu sprawdzianu szkolnego daje maksimum punktów.
Zależności: `react`, `react-dom` (v2/package-lock.json) – `cd v2 && npm ci` przed budowaniem. W środowisku bez rejestru npm: dowiązania `v2/node_modules/{react,react-dom,scheduler}` do lokalnej kopii. Vite: `bun run build.ts --dev-html && npx vite` (tylko dev/CI).

## Zapisywane dane (localStorage, to samo origin co GitHub Pages)

- `sprawdziany-v2` – postępy v2 (umiejętności, sesje, najlepsze wyniki sprawdzianów szkolnych)
- `sprawdziany-draft` – rozpoczęte ćwiczenie / sprawdzian (wznawianie po odświeżeniu lub aktualizacji)
- `sprawdziany-look`, `sprawdziany-mode` – wygląd i tryb
- `sprawdziany-backup-prev` – stan sprzed ostatniego wczytania kopii (przycisk „Cofnij”)
- `sprawdziany-migrated-legacy` – znacznik jednorazowego przeniesienia postępów ze starej wersji (`migrateLegacy()` w store.ts)
- `sprawdziany-mytests` – sprawdziany dodane ze zdjęć (przez AI)
- `sprawdziany-memory-v2` – fiszki, harmonogram FSRS, historia, XP (`sprawdziany-memory-v1` – stara wersja, tylko do migracji)
- dawne klucze: `lid4-v1` (matematyka – nadal używany przez moduł), `hist4-v1`, `prz4-v1`, `ang4-v1`, `school-tests-v1`, `subj-order-v2`
- (V3) `klasaup-v3-schema` (wersja schematu), `klasaup-v3-migration` (dziennik migracji) – poza kopią i synchronizacją; snapshoty w IndexedDB `klasaup-v3-snapshots` (ostatnie 3)
Kopia w Ustawieniach eksportuje/importuje te klucze (format `{app:'szkolne-sprawdziany', format:1, date, data}`). Zmieniając format danych, podnieś `FORMAT` i dodaj migrację w `store.ts`/`backup.ts` – nie kasuj starych kluczy.

## Pułapki

- `index.html` i `v2/index.html` są generowane – edytuj źródła i przebuduj.
- Moduł matematyki to osobny dokument w iframe; ma własne `data-theme` (light/dark). Wygląd v2 wstrzykuje do niego CSS wariantów (`looksCSS()`), w wariancie „obecny” zostawia mu własne kolory.
- W `math_app.html` w treści skryptów nie może wystąpić `</script` (moduł jest wklejany jako tekst).
- Zadanie 7 sprawdzianu z 23.11 miało ucięte polecenie – przyjęto „Ile waży słoik z miodem?”.

## Stan prac (dziennik)

- 2026-11-26: Matematyka – zakładka „Szkolne”: sprawdzian „Systemy zapisywania liczb” (23.11, wynik w szkole 18,5/25) + 5 wariantów + losowy. Matematyka pierwsza na liście.
- 2026-11-26: Angielski – rozdział „Ulubione rzeczy ()”: słownictwo, this/that/these/those, pytania z be, krótki tekst.
- 2026-11-27: v2 – nowa struktura działów, wspólny silnik w TS, testy, sprawdziany szkolne jako dane.
- 2026-11-27: v2 – panel ⚙️ Ustawienia (z prawej): 6 wariantów wyglądu (Obecny, Zeszyt, Pastele, Kosmos, Las, Komiks) × tryb jasny/ciemny/systemowy; lista materiałów i sprawdzianów powtórkowych; kopia zapasowa (plik/tekst) i wznawianie przerwanych ćwiczeń.

- 2026-11-27: główny adres `/` = nowa wersja (stara w `/stara/`, `/v2/` przekierowuje). Jednorazowa migracja postępów Historii/Przyrody/Angielskiego ze starej wersji. Dwa nowe warianty: Płynne szkło (Liquid Glass) i Ekspresja (Material 3 Expressive). Test kontrastu + automatyczna korekta kolorów. Dotyk: `touch-action: manipulation`, reakcja na naciśnięcie, większy pasek w module matematyki na telefonie (przyciski miały 29 px wysokości).

- 2026-11-27: Matematyka – cały materiał. Nowe działy w module (src/math_app.html): 5. Ułamki zwykłe, 6. Ułamki dziesiętne, 7. Pola figur, 8. Prostopadłościany i sześciany – po 3 poziomy, droga do wyniku, rysunki SVG (części figur, oś z ułamkami, figury z kratek, wielokąty z wymiarami, prostopadłościany, siatki); dział „Powtórka – zadania uzupełniające”; Kangur + gra w skreślanie kółek (); ciekawostki. Nowe typy pól: `kind:'frac'` (całości/licznik/mianownik, `ans=[w,l,m]`, opcje `nowhole`, `form:'mixed'`, `exact`; przyjmuje ułamki równoważne) i `kind:'dec'` (przecinek lub kropka). Odpowiedzi sprawdzone z kluczem z materiału.

- 2026-11-28: Ekran startowy = plan lekcji (`v2/content/plan.ts`, domyślny + karteczki „poza szkołą”): przyciski dni Pn–Pt (start: dziś, w weekend poniedziałek), lekcje z ikonami SVG; przedmioty z ćwiczeniami (Matematyka, Angielski, Historia, Przyroda) są w kolorze przedmiotu z przyciskiem „Ćwicz”, pozostałe szare. Kafelki przedmiotów pod planem (nagłówek „Ćwiczenia”, „Następna lekcja: …”, ikony SVG zamiast emoji). **Domyślny wygląd: Komiks** (`DEFAULT_LOOK` w themes.ts; zapisany wybór użytkownika ma pierwszeństwo). Nowy przedmiot z ćwiczeniami w planie: dodaj `subj` w `PSUBJ`.

- 2026-11-28: **Angielski – cały materiał Unit 0–8** z materiałów. `v2/content/english/data.js` przepisany: 19 umiejętności (id `u0`…`u8g`, te same co w pliku rodzica – migracja `ang4-v1` je podchwyci), lekcja `ch` = Unit+1, 9 działów `ang-u0`…`ang-u8` w `content/index.ts`. Typ „write” z pliku → `num` z `kind:'t'` (alternatywy w `alts`), „build” (ułóż zdanie) → `order` z wyrazami; powtarzające się wyrazy są sklejane z następnym (`chunks()`), żeby kolejność była jednoznaczna. Przyciski 🔊 (czytanie na głos) na razie wyłączone (`TTS=false`) – v2 ich nie obsługuje. Zadanie „Healthy or not?” (2 opcje) zamienione na przyporządkowanie. Nowe style `.gap`, `.pl`, `.clock`, `.mono` w app.css. Stare zestawy „Zestaw startowy” i „Ulubione rzeczy ()” usunięte (zastąpione przez Unit 0–2).

- 2026-11-28: **Jedno miejsce na ustawienia** (⚙️ w pasku): kolejność sekcji Uczeń (imię – wspólne, zapisywane też w `lid4-v1`) → Wyślij wyniki rodzicowi (e-mail/SMS/kopiuj, kontakt w `kontakt-v1`, zestawienie ze wszystkich przedmiotów, bez ocen) → Kopia zapasowa postępów (+ „Wyczyść wyniki…”) → Wygląd → Plan lekcji i karteczki → Materiały → Sprawdziany powtórkowe → Stara wersja. Z „Postępów” usunięto imię i czyszczenie (jest przycisk do Ustawień). Moduł matematyki w v2 ukrywa własne „Ustawienia” i „Wyślij zestawienie” (`.set-p`, `.send-p`) i pokazuje przycisk `.v2-set` → `postMessage({type:'open-settings'})`; w starej wersji moduł działa po staremu. `kontakt-v1` wchodzi do kopii zapasowej.
- 2026-11-28: **5 japońskich wariantów wyglądu**: Sakura, Sumi-e, Tokyo Metro, Bento, Fale (Seigaiha) – jasny i ciemny, przechodzą test kontrastu (13 wariantów łącznie). Czcionki: Zen Maru Gothic, Shippori Mincho, Yuji Syuku, Dela Gothic One (w `FONTS`).
- 2026-11-28: Podpis „Made by tomek.kno” (wcześniej imię i nazwisko) – stopka aplikacji (`build.ts`) i dół panelu Ustawień.

- 2026-11-28: **Kopia zapasowa = też raport dla rodzica.** Plik kopii (`makeBackup(true)`) ma pole `raport` (czytelne, po polsku): podsumowanie, ustawienia aplikacji (wygląd, tryb, plan, żółte karteczki), użytkowanie (dni nauki, seria, liczba sesji), przedmioty → działy → umiejętności (wynik, stan, próby, poziom), matematyka (z `lid4-v1`: sesje, tematy), sprawdziany powtórkowe, pełna historia sesji z listą zadań (✓/½/✗) i czasem. Raport budowany w `main.ts` (`buildReport`, `setReporter`), przy wczytywaniu pomijany. Sesje v2 zapisują teraz `tasks` (umiejętność, punkty, maks.) i `sec`. Nowy przycisk „📤 Wyślij kopię” – systemowe Udostępnij z plikiem (e-mail jako załącznik); gdy telefon nie umie, plik się pobiera. Bez ocen w raporcie (zasada: tylko punkty i procenty).

- 2026-11-28: **Postępy w tabelach (.xlsx)** – Ustawienia → Kopia zapasowa → „📊 Postępy w tabelach”. Plik budowany w przeglądarce bez bibliotek (`v2/src/core/xlsx.ts`: ZIP „stored” + SpreadsheetML, pogrubiony żółty nagłówek, zamrożony 1. wiersz, autofiltr). Zakładki: Podsumowanie, Historia (sesje v2 + matematyka z `lid4-v1`), Zadania (każde zadanie: dobrze/częściowo/źle), Umiejętności, Sprawdziany powtórkowe, Ustawienia. Wyniki jako liczby (da się sortować i robić wykresy). Bez ocen. Udostępnianie przez `shareBlob` (Udostępnij z załącznikiem, inaczej pobranie). Sprawdzone openpyxl + LibreOffice.

- 2026-11-28: **Strona główna:** przedmioty z materiałami w osobnym panelu „Przedmioty i materiały” pod planem lekcji – kwadratowe przyciski (`.subj.sq`, 2 kolumny na telefonie, 4 na szerokim ekranie): ikona, nazwa, liczba działów, 📝 sprawdziany powtórkowe, dzień następnej lekcji, pasek % (gdy ćwiczone). **Ustawienia:** każda sekcja to osobna karta `.set-sec` z kolorowym paskiem i ikoną (`--sc`/`--scs` = kolory przedmiotów z wyglądu); opisy w ustawieniach to zwykły tekst (nie żółte karteczki).

- 2026-11-28: **Moduł matematyki: zakładka „Szkolne” scalona z „Sprawdzian”.** Nawigacja: Start, Trening, Sprawdzian, Ciekawe, Postępy. Widok „Sprawdziany” = najpierw grupa **„📝 Sprawdziany powtórkowe”** (`schoolSection()` w `src/math_app.html` – **tu dodajemy karty nowych sprawdzianów powtórkowych** z oryginałem i wariantami), niżej „✏️ Próbny sprawdzian” (wybór działów). `VIEW==='school'` bez otwartego testu pokazuje ten sam widok, nawigacja podświetla „Sprawdzian”; „Wróć do listy” z testu szkolnego wraca tutaj.

- 2026-11-29: Karteczki ucznia przy lekcjach: przy każdej lekcji w planie przycisk z ikoną karteczki → żółte pole „nie zapomnij…” (zapis od razu, Enter = zapisz, Esc = anuluj, max 300 znaków). Klucz `dzień-nr-przedmiot` (`lessonKey`, `LNOTES` w `content/plan.ts`), localStorage `sprawdziany-lnotes` (trafia do kopii, raportu i arkusza .xlsx). Dni z karteczkami mają kropkę na przycisku dnia. Górny pasek: stały układ (siatka) – przycisk Wstecz jest ikoną 44×44 z zarezerwowanym miejscem (`visibility:hidden` na starcie), nazwa w jednej linii z wielokropkiem, więc menu nie przeskakuje przy przejściu między ekranami.

- 2026-11-29: **Przyroda – dział II „W terenie i najbliższym otoczeniu”** wg zakresu materiału. Lekcje `ch` 6–11: II.1 Rośliny naszej okolicy, II.2 Zwierzęta naszej okolicy (z atlasem), II.3 Grzyby kapeluszowe, II.4 Niebezpieczne rośliny, grzyby i zwierzęta (z pierwszą pomocą i kodeksem grzybiarza), II.5 Skały najbliższej okolicy, II.6 Krajobraz wokół na nowych umiejętności (`bioroz`, `drzew`, `iglaste`, `zarod`, `slady`, `bezkr`, `kreg`, `atlas`, `grzyby`, `budgrz`, `pozgrz`, `trujrosl`, `niebzw`, `pomoc`, `grzybobr`, `skaly`, `powst`, `rodz`, `zast`, `krajob`) z zadaniami „Czas na zadania” z materiałów. Dział I dostał zakres (strona 40 „Biuro tropicieli przyrody” była już w zadaniach). **Brakuje stron od 78** (dalsza część lekcji „Krajobraz wokół nas”) – dział II ma `tentative`.

- 2026-11-29: **Przyroda – dokończony krajobraz i dział III „Materia i woda”.** Lekcja II.6: nowe umiejętności `ukszt` (formy terenu) i `typkraj` (krajobraz pierwotny/naturalny/antropogeniczny – brak na zdjęciach, ułożone z zadań), dodatkowe zadania w `krajob`. Dział III (`prz-d3`, lekcje `ch` 12–17): stany skupienia (`stany`, `drobiny`, `przykst`), przemiany wody (`topkrz`, `parskr`, `przemw`), rozpuszczanie (`rozp`, `przysp`, `rozpzyc`), mieszaniny (`mieszjn`, `rozdz`), właściwości wody (`wlwody` – **wstępne, z podsumowania**, bo brak), krążenie wody (`obieg`, `chmury`, `slodka`). Zadania z „Czasu na zadania” i „Biura tropicieli” (). Nazwa działu III robocza (brak ze stroną tytułową). Następny dział: IV „Planeta Ziemia” (od).

- 2026-11-29: **Przyroda – cały materiał (działy I–VI).** : I. Spotkania z przyrodą, II. W terenie i najbliższym otoczeniu, III. Materia i jej przemiany, IV. Planeta Ziemia (`prz-d4`, `ch` 18–23), V. Środowisko życia organizmów (`prz-d5`, `ch` 24–27), VI. Człowiek w środowisku (`prz-d6`, `ch` 28–31). Nazwy lekcji IV i V robocze. **Brakujące zdjęcia:.** „Festiwal przyrody” nie zamieniony na zadania.

- 2026-11-29: Przyroda – dosłane: zadania o typach krajobrazu (`typkraj`), Biuro tropicieli działu II (), lekcja III.5 „Badamy wodę” (`wlwody`, z doświadczeniami i „Czasem na zadania”). Zdjęcia materiału przyrody kompletne, usunięte oznaczenia „wstępne” w działach II i III.

- 2026-11-30: **Historia – cały materiał (rozdziały I–V)**. Nowe działy `his-r2` (II. Mała i duża ojczyzna, `ch` 10–15), `his-r3` (III. Z najdawniejszych dziejów, `ch` 20–26), `his-r4` (IV. Starożytna Grecja, `ch` 30–35), `his-r5` (V. Dzieje starożytnego Rzymu, `ch` 50–55); każdy z lekcją „sprawdź wiedzę” wg testów z materiału i klucza ze. Treść w `v2/content/hist/data.js` (sekcja „DALSZE ROZDZIAŁY”). Zdjęcia kompletne.
- 2026-11-30: **Stara wersja usunięta** (`stara/`, `build.py`, `test2.js`, `src/historia-engine.html`, `src/common_*.js`); `/stara/` przekierowuje na `/`. Klucze `hist4-v1` itd. zostają tylko do jednorazowej migracji.
- 2026-11-30: **Sprawdzian ze zdjęcia** (Ustawienia): przedmiot + dział → zdjęcia → „Wyślij do AI” (Udostępnij: zdjęcia + polecenie `aiPrompt`) → wklejony JSON (`importAI`, walidacja) → sprawdzian powtórkowy z oryginałem i v1–v5 (brakujące warianty cyklicznie, „Losowy” miesza zadania z wariantów). Każdy sprawdzian powtórkowy (też wbudowane) ma przyciski 🖨: czysty arkusz, wariant 1/2, losowy – widok `#print-root` + `@media print`, klucz odpowiedzi na osobnej stronie. Materiały pokazują materiał (`Subject.book`) – **tytuły i wydawnictwa materiałów do uzupełnienia przez rodzica**.

- 2026-11-30: **Gry w działach** (`content/games.ts`, `src/core/games.ts`): Matematyka – Systemy zapisywania liczb: Karty z kropkami (10↔2), Pojedynek robotów (10↔2 na czas), Wybuchające kropki, Kantor u kosmitów, Liczydło z przeskokiem, Własny system plemienia, Paczkowanie, Sklepik z resztą; Ułamki zwykłe: Pizzeria; Pola figur: Ogród z kratek. Historia: Oś czasu (r1, r4, r5), Mapa Wapowskiego (r2), Zbuduj piramidę + Memory Egipt (r3), Memory bogów i Kto to powiedział? (r4, r5). Przyroda: Sortownia (działy z zadaniami „sort”), Wyścig z czasem (każdy dział), Tropiciel (d2), Termometr i Obieg wody (d3). Angielski: Wisielec, Memory, Bingo (każdy Unit, słówka `VOC` z data.js), Ułóż zdanie (Unity z zadaniami „order”), Zegar (Unit 6). Wynik gry: `S.games['dział/gra']` (`recordGame`: zagrania, najlepszy %, ostatni) + sesja `mode:'game'`; kafelki „🎮 Gry” z gwiazdkami w dziale, gry w Postępach, w raporcie i arkuszu. Test `tests/games.test.ts` gra losowo w każdą grę 15×.
- 2026-11-30: **Zapowiedziane sprawdziany**: w przedmiocie karta „! Zapowiedziane sprawdziany” (data, dział, notatka), czerwony wykrzyknik z datą na kafelku przedmiotu, przy dziale i przy lekcji w planie (w tym tygodniu). Ikona kalendarza w pasku (z liczbą nadchodzących) → duży kalendarz miesiąca z zaznaczonymi dniami i ikonami przedmiotów, dodawanie na wybrany dzień.

- 2026-12-01: **Praca domowa** – jak sprawdziany (`kind:'hw'` w `sprawdziany-exams`, pole `done`): karta „Praca domowa” w przedmiocie, pomarańczowy „!” w kalendarzu, na kafelku przedmiotu („pd …”) i przy lekcji w planie; „✓ Zrobione” zamienia „!” na zielony „+” (zrobione widać jeszcze 7 dni). W kalendarzu legenda i przyciski „＋ Sprawdzian” / „＋ Praca domowa”.
- 2026-12-01: **Nowy pasek**: rząd 1 – nazwa + trybik (ustawienia, sama ikona); rząd 2 – menu: kalendarz (ikona prawdziwego kalendarza z dzisiejszą datą i licznikiem) jako pierwszy, Przedmioty, Postępy; rząd 3 – „‹ Wstecz” pod menu (tylko gdy jest dokąd wrócić). **Ciaśniej**: mniejsze odstępy między sekcjami (main/stack/card) i mniej powietrza w przyciskach (reguły `html body …` na końcu app.css). Kafelki przedmiotów rosną, gdy mają plakietki.

- 2026-12-01: Sprawdzian i praca domowa **dla każdego przedmiotu z planu lekcji** (w kalendarzu wybór z `planSubjects()`; przedmioty spoza aplikacji mają id `p:<kod z PSUBJ>`, np. `p:pol`, i ikonę z planu); znaczniki przy każdej lekcji w planie. **Kolory**: sprawdzian – czerwony „!”, praca domowa do zrobienia – pomarańczowy „!” (#F28C28, ciemny tekst), zrobiona – zielony „+” (#1D7A4C).

- 2026-12-01: **Gry jako osobna sekcja** „🎮 Gry” pod listą działów w widoku przedmiotu (pogrupowane według działów, `vSubjectGames`); gra uruchomiona stąd wraca „Wstecz” do przedmiotu (`GAME_FROM`). Gry są **tylko** tam (rodzic: nie w widoku działu); „Wstecz” z gry → przedmiot. Pasek wyniku tylko dla gier już granych.

- 2026-12-01: Przegląd gier: po złej odpowiedzi z klawiatury komunikat pokazuje „Twoja odpowiedź: …” i wyjaśnienie; poprawna odmiana (kropka/kropki/kropek, kratka/kratki/kratek…); „Ułóż zdanie” uznaje takie same wyrazy w dowolnej kolejności; Bingo bez powtórzonych słów. Test `tests/games-solve.test.ts` – „idealny gracz” w każdej grze musi mieć 100% (25 rozgrywek na grę).

- 2026-12-01: **Akademia pamięci (PR #3, gałąź feature/academy-memory)** – FSRS-5 (`src/core/fsrs.ts`, domyślne wagi, retencja 90%, kroki 1/5/10 min, powtórki od początku dnia, mak dni). Notatka → karty: zwykła, dwustronna (2 karty), luki `[tekst]`/`{{c1::…}}` (karta na lukę), obrazkowa z zasłonami (karta na zasłonę, obraz zmniejszony do 900 px JPEG, tylko lokalnie), pary (dopasowywanie). Oceny: Nie pamiętam/Trudne/Umiem/Bardzo łatwe z podglądem odstępu. Sesja dzienna: karty w nauce → zaległe (najpierw działy z zapowiedzianym sprawdzianem, potem przedmioty z jutrzejszą lekcją wg planu, najniższe R) → nowe (limit dzienny 5–20, rodzeństwo czeka do jutra). Przed sprawdzianem: powtórka najpóźniej dzień wcześniej + tryb „Powtórka przed sprawdzianem” (karty z R w dniu sprawdzianu < 90%). Fiszki z błędów (trening, próbny i szkolny sprawdzian) z deduplikacją. Statystyki: opanowanie (przedmiot/dział), retencja 30 dni, mapa aktywności 18 tyg., prognoza 7 dni, historia; XP, poziomy, 18 osiągnięć; pisanie odręczne (canvas, porównanie po odkryciu – bez rozpoznawania). Import CSV/TXT (typ;przedmiot;dział;przód;tył lub przód;tył), eksport CSV, Anki .txt (nagłówki #notetype/#deck) i JSON; APKG niewspierane (wymaga SQLite). Starter: 693 notatki (słówka Unit 0–8, daty, bogowie, ślady, przemiany wody, po 2 zadania z każdej umiejętności, fakty z matematyki). Panel pod planem lekcji, w przedmiocie i w dziale; prognoza w kalendarzu. Migracja z `sprawdziany-memory-v1` (klucz zostaje). `sw.js` – offline (najpierw sieć). Fiszki dźwiękowe wykluczone.

- 2026-12-02: **Komiks – niebieski zamiast żółtego**: pasek `--bar` i tekst aktywnego przycisku `--bar-on-fg` #4DA6FF, tło `--paper` #EAF3FF, kropki `--grid` #A9CBF2, wyróżnienie `--hl` #BFDFFF (ciemny: #163A5C). Żółte karteczki zostają żółte. Kontrast sprawdzony (test + Playwright).

- 2026-12-02: **Ustawienia – wszystkie sekcje zwijane** (`<details data-fold>`, zamknięte na starcie, strzałka › / ⌄; stan otwarcia zachowany przy odświeżeniu panelu). Komiks pozostaje domyślnym stylem (`DEFAULT_LOOK`). PR #3 scalony do main, uruchomiony TestFlight.

- 2026-12-02: **Akademia – poprawki po teście na iPhonie.** Czarne prostokąty na liście fiszek: klasa statusu `top` łapała styl paska `.top` z motywów → klasy `st-new/st-top/st-mid/st-low`. Sesja losowa (kolejność w obrębie priorytetu, nowe karty losowo). Wybór zakresu w zakładce Nauka: „Cały przedmiot” albo dział I, II, III… (cyfry rzymskie, liczba fiszek na dziś). Wszystkie fiszki startowe mają dział (fiszki z v1 przypisane – `V1_DECKS`); w edytorze i imporcie domyślnie pierwszy dział, bez „Ogólne”. Matematyka: 352 fiszki (`mathFacts()` w content/memory.ts, wyniki liczone w kodzie), `STARTER_VERSION = 2`. **Archiwum (iOS, ArchiveView.swift):** na górze edytora duże przyciski Cofnij / Dodaj stronę / Zapisz; sprawdzian może mieć wiele stron (`Paper.more`, zgodne ze starymi plikami), przełącznik stron, usuwanie strony, podgląd stron w archiwum (przesuwanie).

- 2026-12-02: **Gry w głównym menu** – przycisk z ikoną pada „Gry” w pasku (obok kalendarza i budzika), widok `games` (`vAllGames`): najpierw kafelki przedmiotów, potem gry wybranego przedmiotu według działów; „Wstecz” z gry wraca do Gier. Sekcja gier usunięta z widoku przedmiotu. Na wąskich ekranach (≤440 px) ikony 46 px i mniejsza czcionka „Przedmioty/Postępy” (bez ucinania od 320 px). **Ustawienia → „Fiszki: import i eksport”** (`memSettings()` w memoryUI.ts): eksport wybranego przedmiotu lub wszystkich (CSV / Anki .txt / JSON), „Wyślij e-mailem” (Udostępnij z załącznikiem, inaczej pobranie) i „Zapisz plik”; import pliku lub wklejonego tekstu do przedmiotu i działu. Zakładka „Import / eksport” usunięta z Akademii. Nazwa: **„(Fiszki) Akademia pamięci”**.

- 2026-12-02: **Gry przeniesione z paska na stronę główną** – panel „🎮 Gry” pod „Przedmioty i materiały” (`vGamesPanel`, kafelki przedmiotów z liczbą gier) → widok gier przedmiotu według działów; „Wstecz” z gry → Gry → strona główna. Przycisk Gry usunięty z paska. Pasek mieści się od 320 px.

- 2026-12-02: **KlasaUp 4 (gałąź feature/klasaup-redesign)** – nowa nazwa (web, iOS `appName` + `CFBundleDisplayName`). **Nowy układ** dla wszystkich motywów: nagłówek „KlasaUp 4” + data, po prawej budzik, kalendarz, ustawienia; dolny pasek zakładek Dzisiaj / Plan / Nauka / Postępy (`#tabbar`). Ekran „Dzisiaj” (`vHub`): karta „Twój dzień” (liczba lekcji, następna lekcja, najbliższy sprawdzian i praca domowa – stuknięcie otwiera Plan), „Przygotuj się na jutro” (przedmioty z jutrzejszych lekcji z liczbą fiszek i minutami, prace domowe na jutro), „Moje przedmioty” (pastelowe kafelki z opanowaniem = średnia ćwiczeń i fiszek), Gry. Zakładka Plan (`vPlanView`): plan z karteczkami + sprawdziany/prace domowe + kalendarz. Nauka = Akademia pamięci. **Nowy motyw „Czysty”** (jasne tło #F1F3F9, granat #2D3A63, pastelowe przedmioty, czcionka Inter). **Pełna kopia profilu** (FORMAT 2, plik `klasaup4-kopia-RRRR-MM-DD.json`): wszystkie klucze + raport + w iOS prywatne archiwum zdjęć (`archiveExport`/`archiveImport` w SchoolTools.swift, Face ID gdy archiwum zablokowane; wczytanie nie nadpisuje istniejących zdjęć). Usunięte „Kopiuj jako tekst” i „Wklej kopię”.

- 2026-12-02: **KlasaUp 4 – poprawki „Dzisiaj”**: sekcja „Karteczki na dziś” (`vTodayNotes`): zajęcia poza szkołą z planu, karteczki przy dzisiejszych lekcjach, własna karteczka ucznia na dziś (klucz `info-RRRR-MM-DD` w `sprawdziany-lnotes`, edycja na miejscu); „Prace domowe” (`vHomework`) – kompaktowe wiersze z ✓ Zrobione i „＋ Dodaj” (kalendarz), widoczne tylko gdy są prace. Mniejsze, ciaśniejsze karty i kafelki. Gry przeniesione do zakładki Nauka (pod „Przedmioty i działy”, kompaktowe kafelki). Ustawienia → Kopia: jedna kolumna jednakowych przycisków z opisem, lista „Zawiera:”, ostrzeżenie o danych.

- 2026-12-02: Domyślny styl nadal **Komiks**. „Dodaj karteczkę” na Dzisiaj = mała ikona karteczki z „+”. „Popraw fiszkę” usunięte z sesji nauki (edycja tylko w zakładce Fiszki → ✏️). Treść kafelków przedmiotów i gier odsunięta od kolorowej listewki (padding-top 22 px; w „Czystym” 12 px). **Numer kompilacji w stopce** pod „Made by tomek.kno”: `Kompilacja: web RRRRMMDD.GGMM` (czas budowania UTC, `STAMP` w build.ts); w aplikacji iOS prepare-web.mjs dopisuje `iOS 0.1.0 (numer przebiegu.próba)` – ten sam numer co build w TestFlight.

- 2026-12-02: **Własne przedmioty** (`src/core/custom.ts`, localStorage `sprawdziany-custom`, w pełnej kopii): Ustawienia → Plan lekcji → „Własne przedmioty” (dodaj/usuń; usunięcie zablokowane, gdy przedmiot jest w planie). Przedmiot trafia do `PSUBJ` (plan, kalendarz, „Przygotuj się na jutro”), na „Dzisiaj” (kafelek → widok `custom`: fiszki + materiały) i do Akademii (`setCustomSubjects`, id `c-…`; materiał = dział fiszek). Ustawienia → Materiały w aplikacji: dopisywanie materiałów (tytuł + notatka) do własnych przedmiotów; to samo w widoku przedmiotu. **Nowa ikona aplikacji** (kalendarz, schody, pióro, „4”): `ios-app/AppIcon-1024.png` → `generate-icons.swift` (AppIcon KlasaUp4.png, www), `icon-512.png`, `apple-touch-icon.png` (cache `?v=3`); logo w nagłówku = ta ikona. Test `tests/custom.test.ts`.

- 2026-12-02: Usunięty podpis „Made by tomek.kno” (stopka i panel Ustawień) – w stopce tylko numer kompilacji. **AI_HANDOFF.md** przepisany jako pełna dokumentacja przekazania: architektura, decyzje graficzne, wykonane zadania, znane błędy, plany.

- 2026-12-03: **Nowa identyfikacja KlasaUp 4 (logo K⁴).** Ikona = koncepcja K⁴ wybrana przez rodzica (K ze strzałką w górę, spirala złotego podziału, siatka konstrukcyjna, „4” w limonkowym kółku) – `ios-app/AppIcon-1024.png` (pełny kwadrat bez przezroczystości), `icon-512.png`, `apple-touch-icon.png`, cache `?v=4`, `sw.js` → `level4-offline-v2`. **Nowy motyw „KlasaUp”** (`id: 'klasaup'`, pierwszy w `LOOKS`) = domyślny: fiolet #5B12D6 / gradient paska, limonka #D4FF1F (aktywna zakładka, aktywny przycisk paska), tło z siatką 32 px jak na rysunku konstrukcyjnym; jasny i ciemny przechodzą test kontrastu. Jednorazowo (`sprawdziany-look-ident-v1`) każdy dostaje motyw KlasaUp, potem zapisany wybór ma pierwszeństwo. **Math Adventure – odnośnik połączony z logo:** emblemat `advEmblem()` w adventure.ts (tarcza z π z koncepcji gry + spirala, strzałka i „4” z K⁴) na banerze w zakładce Nauka (fioletowo-limonkowy, siatka), w nagłówku mapy („KlasaUp 4 / MATH ADVENTURE” zamiast „LEVEL 4”) i w pasku podczas misji. Mapa misji zostaje kosmiczna.

- 2026-12-03: **Nauka – zwijane sekcje** jak „Moje przedmioty”: Akademia pamięci, Przed sprawdzianem, Przedmioty i działy, Gry, Ustawienia nauki (`foldSec()` w memoryUI.ts, klucze `mem-*` w `lvl4-home-fold`; `memoryPanel(…, fold)`). **Dolny pasek zawsze na start zakładki** (`tabGo()` w main.ts): z gry, treningu, sprawdzianu, misji i sesji fiszek (Nauka → `openMemory('learn')`), zamyka ustawienia i kalendarz; rozpoczęte ćwiczenie zostaje w szkicu. **Math Adventure w kolorach motywu**: emblemat = sama tarcza z π (`advEmblem`), każdy wariant ma `adv: {deep, mid, cy, ink, mut}` w themes.ts → zmienne `--adv-*` (mapa, gry misji, baner, przyciski akcji w kolorze akcentu; gwiazdki i monety zostają złote); test kontrastu obejmuje te kolory. **Matematyka: +386 fiszek** (`mathFacts2()`, pary `MATH_PAIRS`, luki `MATH_CLOZE`; 738 fiszek z matematyki), `STARTER_VERSION = 3` – dopiszą się istniejącym profilom.

- 2026-12-03: **Logo K⁴ bez siatki i spirali (zostają okrąg i kwadrat)** – ikona narysowana od nowa wektorowo (`ios-app/AppIcon.svg` → `rsvg-convert AppIcon.svg -o AppIcon-1024.png`, z niej `icon-512.png` i `apple-touch-icon.png`): fioletowy gradient, białe K, limonkowa strzałka, „4” w limonkowym kółku, cienki biały okrąg i kwadrat. Cache `?v=6`, `sw.js` → `level4-offline-v4`.

- 2026-12-04: **Logo K⁴ – wariant A (wykładnik)**: „4” jako limonkowa cyfra-wykładnik przy górnym prawym rogu K (bez kółka), krótsza strzałka wskazująca na „4”, kwadrat obejmuje samo K, okrąg wokół całości. Źródło `ios-app/AppIcon.svg` (viewBox 0–100), z niego AppIcon-1024, icon-512, apple-touch-icon. Cache `?v=7`, `sw.js` → `level4-offline-v5`.

- 2026-12-04: **Nowe logo KlasaUP 4 (wybrane przez rodzica)**: napis „Klasa” biały + „UP” limonkowy, limonkowe podkreślenie, słupki (fiolet, 2× limonka) nad otwartą białą książką, duża biała „4”, ciemny fiolet. Plik rastrowy od rodzica przycięty do pełnego kwadratu (rogi dopełnione fioletem, iOS sam zaokrągla) → `ios-app/AppIcon-1024.png`, `icon-512.png`, `apple-touch-icon.png`; usunięty `ios-app/AppIcon.svg` (poprzednie K⁴). Cache `?v=8`, `sw.js` → `level4-offline-v6`.

- 2026-12-04: **Zwijane sekcje zamknięte na starcie**: stan w `sessionStorage` (`lvl4-fold-open`, true = otwarta) – przy każdym uruchomieniu wszystkie zamknięte (Dzisiaj, Nauka, Postępy), otwarte zostają do zamknięcia aplikacji. **Postępy** (zakładka i Nauka → Postępy) też w zwijanych sekcjach (`pg-*`, `st-*`). **Numer kompilacji** tylko na dole Ustawień (`.drawer-build`, tekst z ukrytego `#build`; stopka `.made` ukryta). **π na środku tarczy** (`advEmblem`: x 46, y 72). **Przerwa obiadowa**: `LUNCH[dzień] = [po lekcji nr, godzina] | null` w `content/plan.ts` (zapis w `sprawdziany-plan` → w kopii), edycja w Ustawieniach → Plan lekcji („Przerwa obiadowa – dzień”), w planie zielony wiersz „🍽 Przerwa obiadowa · godzina” po wybranej lekcji. Tylko web (bez TestFlight).

- 2026-12-04: **Zakładka Nauka**: nagłówek „Nauka” (bez paska poziomu i podzakładek), Fiszki to zwijana sekcja „🧠 Fiszki” (poziom/XP w środku, przyciski Ucz się / Przeglądaj fiszki / Postępy fiszek); widoki Fiszki i Postępy fiszek mają przycisk „← Nauka”. **Przedmioty i działy zawsze aktywne**: po wyczerpaniu dziennego limitu nowych fiszek (wszystkie przyciski były wyszarzone – „nic nie działa”) wybrany przedmiot/dział uruchamia **dodatkową porcję** (`buildSession(…, { extra: true })`: nowe fiszki z zakresu bez limitu dziennego, a gdy ich brak – powtórka na zapas najsłabiej pamiętanych); na przycisku „+”, w panelu przedmiotu „Dodatkowa porcja”; test w memory.test.ts. **Przerwa obiadowa** pełna zieleń #15803D z białym tekstem.

- 2026-12-04: **Nauka – nowy układ**: na górze „Moje przedmioty” (przeniesione z ekranu Dzisiaj, `vMySubjects()` → `initMemory({ subjects })`), pod nimi sekcja „🧠 Fiszki” z zagnieżdżonymi: Przed sprawdzianem, Przedmioty i działy, Ustawienia nauki (`memoryPanel(…, fold, inner)`), na dole Gry. Strony przedmiotu, gier i własnych przedmiotów należą do zakładki Nauka (podświetlenie i „wstecz”). **Fiszki zachęcają zamiast zniechęcać**: nowa fiszka najpierw „Poznaj” (od razu z odpowiedzią, bez oceny, pytanie wraca za ~4 karty, `INTRO`); 3 przyciski dla dziecka „Jeszcze nie / Prawie / Umiem!” z „wróci jeszcze dziś / jutro / za 3 dni”; „Jeszcze nie” wraca najwyżej raz w sesji (potem jutro); seria 🔥 od 3 dobrych odpowiedzi; pasek „Dziś: X odpowiedzi · zostało Y” zamiast opanowania 0 % z tysięcy fiszek, w działach „poznane X z Y”; „Szybka piątka ⚡”; po dziennym celu „Cel na dziś zrobiony! 🎉” i zawsze aktywna „Dodatkowa porcja ＋”; ekran końca sesji z liczbą umianych, najlepszą serią i wyjaśnieniem, że powtórki utrwalają.

- 2026-12-04: **Synchronizacja (opcjonalna) przez Supabase** – projekt `eoqpnqwhwafzanrhorib` (klucz publishable w `src/core/sync.ts`, jawny z założenia; dane chroni RLS). Schemat: `supabase/schema.sql` (rodziny, członkowie owner/child/viewer, jednorazowe kody 24 h, jeden wiersz `app_state` z kluczami localStorage, `rev` do wykrywania równoczesnych zapisów). Bez bibliotek: `Cloud` (fetch: GoTrue OTP e-mail, konto anonimowe dla urządzeń z kodem, PostgREST, RPC). Łączenie (`reconcile`): zmiana po jednej stronie wygrywa; fiszki (`mergeMem`: nowsza ocena karty, suma dziennika) i wyniki (`mergeStore`: suma sesji, lepsze wyniki) łączone; przy pierwszym spotkaniu różnych wartości innych kluczy aplikacja pyta raz („z chmury / z tego urządzenia”); podgląd tylko pobiera. Klucze tylko lokalne: backup-prev, draft, look-ident, last-backup, migrated-legacy; logowanie w `klasaup-sync-auth`, stan w `klasaup-sync-meta` (poza kopią). UI: Ustawienia → ☁️ Synchronizacja (`src/syncUI.ts`), auto-synchronizacja 12 s po zmianie, przy powrocie do aplikacji i po odzyskaniu sieci; pobrane zmiany → przeładowanie (po skończonym ćwiczeniu). Testy: `tests/sync.test.ts` + `tests/fake-supabase.ts` (udawany serwer, 3 urządzenia, konflikt wersji). Konfiguracja w panelu Supabase: SQL z pliku, włączone anonimowe logowanie (Sign In / Providers → Allow anonymous sign-ins), URL Configuration: Site URL i Redirect URLs = `https://auriol-kno.github.io/Szkolne-sprawdziany/`. Rodzic loguje się **linkiem z domyślnego e-maila** (szablonów nie da się edytować bez własnego SMTP): `sendLink(email, redirect)` → powrót z `#access_token=…` → `fromHash()` (sesja z JWT) → rodzina → pierwsza synchronizacja; w aplikacji iOS (link otwiera Safari) rodzic loguje się w przeglądarce, a iPhone łączy się kodem rodzinnym. `verifyCode()` zostaje na przyszłość (własny SMTP z `{{ .Token }}` albo SMS).

- 2026-12-04: **Synchronizacja – własna baza (opcja dodatkowa)**: w Ustawieniach → Synchronizacja „⚙️ Własna baza danych” – inna rodzina może podać adres swojego projektu Supabase i klucz publishable (`Cloud.setServer`, zapis w `klasaup-sync-server`, poza synchronizacją i kopią); domyślnie projekt twórcy (`SB_URL`/`SB_KEY`). Instrukcja dla własnej bazy: `supabase/schema.sql` (w trzech częściach, jeśli SQL Editor ucina długi tekst; ostrzeżenie „Run without RLS” to fałszywy alarm – RLS włącza sam skrypt).

- 2026-12-04: **Ustawienia → „🔄 Synchronizacja i kopia zapasowa”** (`data-fold="syncbk"`, na samym dole listy ustawień) z trzema osobnymi podsekcjami `details.set-sub`: „Wyślij wyniki rodzicowi” (`vSendBody()`, wcześniej osobna sekcja), „Kopia zapasowa postępów” (`data-fold="backup"`) i „Synchronizacja (opcjonalnie)” (`vSync()`). Sekcja „Uczeń” zawiera już tylko imię.

- 2026-12-04: Synchronizacja – poprawki: wykrywanie aplikacji iOS (`NATIVE` w syncUI: `isNativePlatform` / `getPlatform` / `nativePromise` / `capacitor:`) – w aplikacji nie ma logowania e-mailem (link otwiera Safari), tylko kod rodzinny; komunikaty Supabase po polsku (`plError`: limit e-maili – darmowa poczta Supabase wysyła kilka na godzinę, wyłączone logowanie anonimowe itd.).

- 2026-12-04: **Konto rodzica: e-mail + hasło** (działa w aplikacji iOS i w przeglądarce, bez wysyłania e-maili przy logowaniu): `signInPassword` (`/auth/v1/token?grant_type=password`), `signUpPassword` (gdy w Supabase włączone „Confirm email” – raz link potwierdzający, potem logowanie hasłem), `setPassword` (PUT `/auth/v1/user`; w Ustawieniach „🔑 Hasło do konta rodzica” – dla kont założonych linkiem). Link logowania z e-maila zostaje tylko w przeglądarce jako opcja „Bez hasła?”.

- 2026-12-04: Konto rodzica – poprawki: „Załóż konto” na zajęty adres (Supabase zwraca użytkownika bez `identities` i nie wysyła e-maila) → komunikat „To konto już istnieje…”; **„Nie pamiętam hasła / konto bez hasła”** (`recover()` → e-mail z linkiem; w aplikacji iOS link prowadzi na stronę web, która po powrocie z `type=recovery` sama otwiera Ustawienia → Synchronizacja → 🔑 Hasło).

- 2026-12-04: **V3 (gałąź feature/klasaup-v3, Claude; nie scalone)** – modernizacja ewolucyjna wg docs/V3_CLAUDE_HANDOFF_2026-12-04.md: StoragePort `kv`, migracje danych z snapshotem w IndexedDB i rollbackiem (start przez `src/boot.ts`), silnik matematyki wydzielony do `content/math/engine.js` (+ testy 69×3×150 i golden V2), podgląd `--preview` (bez synchronizacji), E2E Playwright + CI „KlasaUp V3 CI” (Chromium + WebKit), ADR 0001 (bez React/Vite – pomiar), usunięte widoczne odwołania do stron materiałów (ciekawostki matematyki, Kangur, 8 objaśnień w historii). Raport: docs/V3_RELEASE_REPORT.md.

- 2026-12-04: **V3 – dodatki od rodzica**: na planie lekcji (zakładka Plan, dzisiejszy dzień) czerwony pasek „teraz” przesuwający się z godziną – w trakcie lekcji (np. „lekcja 6 · zostało 5 min”), w przerwie i godzinę przed pierwszą lekcją (`NowLine`/`nowPos` w main.tsx, lekcja = 45 min, odświeżanie co 30 s); w Nauce ikona (książki) przy „Moje przedmioty” (`.sec-ic`); w widoku przedmiotu fiszki na samym dole, pod działami. **Matematyka bez iframe** (Shadow DOM, `mathHost.ts`) i ekrany w **React** (Dzisiaj, Plan, Postępy, przedmiot, dział, gry, trening, sprawdziany, wynik, własny przedmiot). Scalone do main na polecenie rodzica.

- 2026-12-04: **R7**: komponenty JSX także dla sesji/listy/edytora/statystyk fiszek, kalendarza, Ustawień, Math Adventure i nagłówka; HtmlTree tylko w wydruku. Wcześniej: **Cały interfejs renderuje React** (R5–R6): Nauka i panel fiszek jako komponenty JSX; pozostałe widoki (sesja i edytor fiszek, ustawienia, kalendarz, wydruk, Math Adventure, gry) przez `HtmlTree` z dotychczasowych szablonów; silniki gier i moduł matematyki w kontenerach React. Wygląd bez zmian (zrzuty identyczne).

- 2026-12-04: **R8–R9**: pozostałe fragmenty (pytania, Ustawienia w całości, synchronizacja, wydruk, gry – GameHost) i **cały interfejs modułu matematyki** (content/math/ui.jsx) przepisane na React. Wygląd bez zmian; dawne funkcje zwracające HTML zostają tylko jako wzorzec testów zgodności.

- 2026-12-04: **Konto i baza pod płatną wersję**: w Ustawieniach → Synchronizacja przycisk **„🗑️ Usuń konto”** (każda rola, z potwierdzeniem; wymóg App Store 5.1.1(v)). Funkcja `delete_my_account()` w `supabase/schema.sql`: rodzic usuwa konto i dane rodziny z chmury, urządzenie dziecka/podgląd – tylko swoje konto; dane w telefonach zostają. **Trzeba ją raz uruchomić w Supabase → SQL Editor (cały schema.sql)** – bez tego aplikacja pokaże komunikat „Ta baza nie umie jeszcze usuwać kont…”. Ochrona bazy: wyzwalacz odrzuca zapis rodziny > 20 MB (`KLASAUP_TOO_BIG` → polski komunikat). Fiszki z obrazkiem: obrazek zmniejszany do ~120 KB (JPEG, maks. 800 px, potem niższa jakość/wymiary), twardy limit 160 tys. znaków, najwyżej 40 fiszek z obrazkiem (stare fiszki dalej można edytować). Przyciski w Synchronizacji i w potwierdzeniach ≥ 40 px. Testy: sync (usuwanie konta w udawanym Supabase), memory (limity), E2E Chromium 476/476.

- 2026-12-04: **Przygotowanie do App Store**: `privacy.html` i `support.html` (GitHub Pages; e-mail kontaktowy tomek.kno@gmail.com), teksty sklepu i notatka dla recenzenta w `ios-app/appstore/metadata` (pl + en-US), zrzuty 1320 × 2868 z `v2/tools/appstore-shots.mjs` (przykładowy plan, bez nazwisk), workflow **LEVEL 4 App Store – opis i zrzuty** (fastlane deliver przez klucz ASC; bez buildu i bez zgłaszania do recenzji; ręczne kroki w `ios-app/appstore/README.md`). Wersja w sklepie: `ios-app/VERSION` = 1.0 (było 0.1.0; musi zgadzać się z App Store Connect). `PrivacyInfo.xcprivacy` deklaruje dane synchronizacji (e-mail, treści, obrazki), `ITSAppUsesNonExemptEncryption=false`. **Nowa instalacja** (`src/infra/install.ts`, znacznik `klasaup-install-v1` ustawiany w `boot.ts` przed migracjami: pusty magazyn → `new`) dostaje pusty plan z przyciskiem „Uzupełnij plan lekcji” i imię „Uczeń”; urządzenia z danymi (telefon Franka) – bez zmian (porównanie wizualne 0 px różnicy). Nazwiska nauczycieli nadal są w `content/plan.ts` (DEF_PLAN dla istniejących urządzeń) – usunięcie to krok 2 prywatności, do decyzji rodzica. Service worker v7: strony informacyjne nie podmieniają kopii offline. E2E Chromium 477/477 (z krokiem „nowa instalacja”).

- 2026-12-05: **Android** (`android-app/`, gałąź feature/android): Capacitor 8 / targetSdk 36, workflow **KlasaUp Android** (APK + AAB, test na emulatorze API 36). W aplikacji webowej: `window.__klasaupBack()` (systemowy Wstecz), funkcje natywne iOS (budzik, archiwum) tylko gdy `getPlatform()==='ios'`, pliki i wydruk na Androidzie przez mostek `AndroidFiles` (`androidNative()` w `core/backup.ts`), marginesy `var(--safe-area-inset-*, env(...))` (na iOS/web bez zmian). Klucz podpisu wydania – do zapisania w sekretach przez właściciela.
- 2026-12-05: **Naprawa: zniknięty plan lekcji na telefonie Franka.** Przyczyna: nowe urządzenie (znacznik `klasaup-install-v1=new`) od razu zapisywało pusty plan i imię „Uczeń” (Krok 1), a synchronizacja rodziny rozesłała pusty plan dalej; kopia zapasowa nie miała planu (był domyślny w kodzie), więc go nie przywracała. Teraz: nowe urządzenie nie zapisuje domyślnego planu/imienia (pobiera je z chmury); `restore()` ustawia znacznik `old` i usuwa pusty plan, gdy kopia nie ma planu → wraca plan domyślny i synchronizuje się. Też: niedokończone ćwiczenie podpisane złym przedmiotem („Matematyka: this/that…”) – `syncSubj()` (SUBJ zawsze właściciel DZ) i naprawa starych zapisów w `loadDraft`. Testy: storage (3 nowe), E2E 477/477, visual diff 0 px. Plus: iPhone powiększał stronę po dotknięciu pola z czcionką < 16 px (interfejs „pływał” i wchodził pod pasek stanu) – `maximum-scale=1` w meta viewport.

## Zasady od rodzica (obowiązkowe)

- **Na ekranach aplikacji nigdy nie pokazujemy oceny, którą uczeń dostał w szkole** (ani punktów/procentu ze szkolnego sprawdzianu). Dane `result` w sprawdzianach szkolnych są tylko do zapisu – nie wyświetlaj ich. Można pokazać „Do poprawy: …” (bez oceny).
- Na ekranach przeglądowych (start, działy, postępy, ustawienia, podsumowanie dla rodzica) nie pokazujemy też ocen z próbnych sprawdzianów – tylko punkty/procenty. Ocena 1–6 pojawia się wyłącznie na ekranie wyniku zaraz po oddaniu próbnego sprawdzianu.
- Każdy napis musi być czytelny w każdym wariancie wyglądu i trybie (WCAG AA). Na telefonie `:hover` „przykleja się” po stuknięciu – nie zmieniaj w nim koloru tekstu; aktywny przycisk paska ma zawsze `--bar-on`/`--bar-on-fg`.

## Wygląd – zasady

- Dodając wariant w `themes.ts` podaj paletę `light` i `dark` (zmienne + kolory przedmiotów); `tests/contrast.test.ts` sprawdzi czytelność.
- Kolory, których tekst leży na przezroczystym tle (szkło), muszą mieć nieprzezroczysty odpowiednik w `--card`/`--bar` do testu kontrastu.
- Minimalna wysokość przycisku na telefonie: 40 px.
- Sprawdzenie na żywo: skrypt Playwright, który dla każdego wariantu × trybu przechodzi ekrany i liczy kontrast każdego napisu do rzeczywistego tła (także po stuknięciu w przyciski). Ostatni wynik: 0 problemów w aplikacji i module matematyki.

- 2026-11-27: czytelność – naprawiony niewidoczny aktywny przycisk paska po stuknięciu (sticky hover na iOS, wszystkie motywy); poprawki kontrastu drobnych napisów. Usunięte oceny ze szkoły i oceny z ekranów przeglądowych (aplikacja i moduł matematyki). Test składni skryptu modułu matematyki (`tests/syntax.test.ts`).

## Plan (kolejne etapy)

1. Przenieść generatory matematyki z `src/math_app.html` do `v2/content/math/` (bez iframe).
2. Historia – zrobiona cała (30.11). Przyroda: cały materiał (działy I–VI) zrobiony 29.11; materiał kompletny. (Angielski – zrobione 28.11.)
3. Kolejne sprawdziany powtórkowe we wszystkich przedmiotach.
4. Postępy wg umiejętności i podsumowanie dla rodzica.
Plan jest też na tablicy (Whiteboard) „Szkolne sprawdziany – plan rozwoju”.

- 2026-12-01: **Menu + nowy budzik.** Przycisk budzika w pasku = ikona SVG 52×52 jak kalendarz (siatka `52px 52px 1fr 1fr`, wszystko w jednym rzędzie). `ios-app/native/AlarmView.swift` od nowa wg makiety: ciemny granat, przełącznik Alarm 1/2, duża tarcza (przeciąganie bliższej wskazówki, przejście przez 12 zmienia godzinę / rano↔wieczór, haptyka), cyfrowa godzina → koło wyboru, „Ustaw alarm”, karty „Twoje alarmy (mak)” z nazwą (ołówek → zmiana nazwy), dniami Pn–Nd i przełącznikiem. Zapis `UserDefaults` `level4.alarms.v2`, powiadomienia `level4.alarm.<nr>.<dzień>`, tytuł = nazwa budzika; stare `level4.wakeup.*` przenoszone automatycznie. Dzwonek = próbne powiadomienie za 5 s.

- 2026-12-02: **Zostały 4 style**: Komiks (domyślny), Płynne szkło, Sumi-e, Zeszyt w kratkę. Usunięte: Obecny, Pastele, Kosmos, Las, Ekspresja, Sakura, Tokyo Metro, Bento, Fale, Neon, Chalkboard. Kto miał usunięty styl, dostaje Komiks (`getLook` → `DEFAULT_LOOK`). Kolory dawnego „Obecnego” zostały jako `BASE_LOOK` tylko do testu kontrastu.

- 2026-12-02: **Minuty macOS.** Darmowy limit Actions (konto Free, repo prywatne) to ok. 200 min macOS/mies. Zadanie `verify` (kompilacja iOS) uruchamia się tylko ręcznie (workflow_dispatch); przy PR działa tylko `web` na Linuksie. TestFlight/Ad Hoc – ręcznie, jak dotąd. Manifest prywatności `ios-app/PrivacyInfo.xcprivacy` dodawany przez `install-native.mjs`.

- 2026-12-03: **Crash na starcie z Xcode 27.** iOS 27 SDK wymaga cyklu życia UIScene; Capacitor 7 go nie ma, więc build z Xcode 27 nie startuje. Wszystkie workflowy iOS wróciły na `macos-26` + Xcode 26.6 (App Store przyjmuje do kwietnia 2027). Przed kwietniem 2027: Capacitor ≥ 8.5 + SceneDelegate (`npx cap migrate`), potem powrót na `xcode-27`.

- 2026-12-03: **Gry z matematyki we wszystkich działach** (`v2/content/mathgames.ts`): po 4 gry w c1, c3, c4, c6, c8 i uzupełnione do 4 w c5, c7 (26 nowych). Generatory zadań `{q, a, opts?, ex}` + silnik `mathq` (klawiatura / wybór / wyścig 60 s; skórki rakieta i gwiazdki) oraz memory i order (tryb `plain` dla liczb). Te same generatory mają zasilić dużą planszówkę z całej matematyki (koncepcja do wyboru: A Wyspa Liczb, B Kosmiczna wyprawa, C Miasto Matematyki). Ekran „Dzisiaj”: „Moje przedmioty” zwijane (`details[data-home-fold]`, stan w `lvl4-home-fold`).

- 2026-12-03: **Math Adventure** (`v2/src/adventure.ts`, styl `.adv*` w app.css): kosmiczna mapa misji z matematyki, wejście banerem w panelu „Gry” (zakładka Nauka) i w widoku wszystkich gier. Planety = działy (c1–c8), misje = gry działu, misja bossa = mieszanka generatorów działu (`mathq` mode `mix`), Wielki finał = wszystkie działy. Gwiazdki/procent planety liczone z `S.games` (te same wyniki co w zwykłych grach), planeta otwiera się przy ≥1★ poprzedniej. XP = Σ(zagrania·20 + najlepszy %), poziom co 500 XP. Gry w trybie misji mają kosmiczną kolorystykę (`.adv-game`).

- 2026-12-03: **Sygnał dobrze/źle w grach** (`signal()` w core/games.ts): zielony/czerwony błysk krawędzi ekranu, podskok dobrej odpowiedzi, potrząśnięcie przy błędzie, ✓/✗ w komunikacie, `navigator.vibrate` gdzie działa (iOS web nie wibruje). Math Adventure: czytelna karteczka „najlepszy wynik” i stopka.

- 2026-12-03: Math Adventure – mapa od dołu: 1. planeta tuż nad statkiem, kolejne wyżej, Wielki finał na szczycie; przy bieżącej planecie znacznik 🚀, po wejściu mapa przewija się do niej.

- 2026-12-03: **Bez wzmianek o źródłach materiałów.** Z aplikacji, treści zadań, komentarzy i dokumentacji usunięte odwołania do podręczników (zakresy stron, „z podręcznika”, tytuły), notatek ucznia i zdjęć sprawdzianów; „Sprawdzian z klasy” → „Sprawdzian powtórkowy”, „Oryginał” → „Wersja podstawowa”, plan „ze zdjęcia” → „domyślny”. Pole `pages` działów puste; `book` = neutralny zakres (np. „Matematyka kl. 4 – cały rok”). Funkcja „Sprawdzian ze zdjęcia” (dla rodzica) zostaje.

## LEVEL 4 — archiwum, budzik i okna iOS
Źródła widoków SwiftUI są w ios-app/native/. Polecenie npm run ios:init po wygenerowaniu projektu rejestruje SchoolTools i dodaje opisy uprawnień. Te same źródła obsługują kompilacje Ad Hoc i TestFlight. Web przekazuje jedynie nazwy przedmiotów i działów. Obrazy i opisy użytkownika pozostają po stronie natywnej. Pliki .paper w Application Support/SchoolArchive zawierają wyłącznie końcowy raster i metadane wpisane przez użytkownika. Folder jest wyłączony z backupu, zapis jest atomowy z pełną ochroną pliku. PHPicker importuje wybrane zdjęcie; oryginał w galerii podlega ustawieniom użytkownika. Budzik korzysta z dwóch identyfikatorów UNCalendarNotificationTrigger na dzień tygodnia. Obie funkcje wymagają iOS 15+. Dawne sprawdziany pozostają w sprawdziany-mytests. Wygląd obejmuje 15 wariantów. Panel ustawień, kalendarz i pasek wydruku uwzględniają bezpieczny obszar ekranu.
Przy wydaniu sprawdzić aparat, ręczne maskowanie, Face ID po powrocie z tła i pobudkę na zablokowanym iPhonie. Testy Bun obejmują treści, gry i palety; nie potwierdzają działania urządzenia.

- 2026-12-02 — migracja Apple: runner xcode-27, Xcode 27.2, kontrola SDK >=27, minimalny iOS 15 w generowanym projekcie i Podfile; weryfikacja CI i podpisanego IPA nadal wymagana. Bez zmiany Bundle ID, danych i certyfikatów.
