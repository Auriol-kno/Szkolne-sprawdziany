# KlasaUp 4 – raport V3 (kandydat, 2026-12-04)

**Status: REVIEW – czeka na akceptację właściciela. Nic nie zostało scalone ani opublikowane** (main, GitHub Pages, TestFlight i App Store bez zmian; `backup/pre-v3-2026-12-04` nietknięty).

- Gałąź: `feature/klasaup-v3` (baseline `7545ec8` = main = backup). Commity etapów: A `998b90f`, B `9fb41bc`, C `087ba41`, E `53b44e7`, F `fa6f503`, G `e3af380` + `8447c35`, H/I – commit z tym raportem.
- Draft PR do `main` (bez merge) – link w opisie zadania / na GitHubie.

## Aktualizacja 2026-12-04 (po decyzjach właściciela)
- **Matematyka bez iframe** – ten sam interfejs i silnik w Shadow DOM dokumentu (`v2/src/mathHost.ts`); E2E sprawdza brak iframe, brak zmiennych globalnych, style i motyw. Zmiana odczuwalna: klawiatura ekranowa matematyki leży teraz nad dolnym paskiem (w V2 pasek zasłaniał jej dolny rząd), a wyniki matematyki uruchamiają automatyczną synchronizację jak pozostałe dane.
- **React** – przepisane ekrany: Dzisiaj, Plan, Postępy, przedmiot, dział, gry (lista), trening, próbny sprawdzian, wynik, sprawdzian powtórkowy, własny przedmiot. Dowody: zgodność DOM z V2 dla 17 stanów × jasny/ciemny (E2E) i zrzuty V2/V3 z zamrożonym czasem – 0 różnych pikseli (16 scen). Jeszcze w starym kodzie (kolejne etapy R4+): Nauka/Akademia pamięci, ustawienia, kalendarz, silniki gier, Math Adventure, wnętrze modułu matematyki.
- Vite: serwer deweloperski i kontrola w CI; produkcyjny plik nadal z Bun (jedna strona offline) – ADR 0001.
- Rozmiar `index.html` 1 300 733 → 1 377 804 B (+5,9 %; gzip 405 407 → 455 465 B, +12 %), React częściowo skompensowany minifikacją; start Chromium lokalnie +6 % (w budżecie 10 %).
- Poprawka zasady 40 px: przycisk „Wstecz” 38 → 40 px (w podwidokach przesuwa tło w kratkę o 2 px – stąd różnice pikseli w porównaniu wizualnym CI dla przedmiotu/działu/gier; bez tej poprawki 16/16 scen identycznych, sprawdzone lokalnie).
- **CI 195512f (run 47356525614): success** – Bun 638/0, E2E Chromium + WebKit (332 kontroli każdy, w tym zgodność DOM React), podgląd 60/0, Vite 7.3.8 build OK. Start V2 → V3 na tym samym runnerze: Chromium 180 → 199 ms (**+10,6 %**, przekroczony próg ostrzeżenia 10 %, poniżej progu błędu), WebKit 276 → 295 ms (+6,9 %). Koszt React ok. 19 ms – do zmniejszenia w kolejnym etapie (np. renderowanie pierwszego widoku przed załadowaniem reszty).
- **Nowy podpisany kandydat Ad Hoc** z React i matematyką bez iframe: run 47356548838 – success (CFBundleVersion 4.1), artefakt `LEVEL4-AdHoc-IPA` 3 647 801 B, zip sha256 `95a1347b9dd2a2a2d40f7134684c08e605f9533354b6f166b12aa81b06f99e7e`, ważny do 2026-12-11. Bez TestFlight.

## Co zmieniło się dla ucznia
Wygląd i funkcje – bez zmian (macierz: `docs/V3_PARITY_MATRIX.md`). Jedyne widoczne różnice: zniknęły numery stron materiałów z 6 ciekawostek matematyki („S. 126” → „figury” itp.), z podpisu jednego zadania Kangura i z 8 objaśnień w historii („Odpowiedź z klucza ze s. 152.” → „Odpowiedź z klucza.”) – zgodnie z wcześniejszą zasadą rodzica.

## Co zmieniło się w środku
| Obszar | Zmiana |
|---|---|
| Dane | StoragePort `kv` (cały kod przez jeden adapter), migracje z wersją schematu, snapshotem w IndexedDB, sumą kontrolną, idempotencją, powrotem po błędzie/przerwaniu; format V2 bez zmian – powrót do V2 bezpieczny (ADR 0002) |
| Start | `src/boot.ts`: migracja przed pierwszym odczytem danych, maks. 2,5 s czekania na IndexedDB |
| Matematyka | generatory w `content/math/engine.js` – jedno źródło dla iframe i testów; iframe zostaje do pełnego parytetu renderera |
| Testy | 410 → **638** testów Bun (nowe: 207 testów generatorów matematyki × 150 losowań + golden V2, 16 testów danych/migracji); E2E Playwright Chromium + WebKit |
| Podgląd | `bun run build.ts --preview` → `v2/dist-preview/` (baner, synchronizacja wyłączona, bez service workera, nie uruchamia się pod produkcyjnym adresem) |
| CI | workflow „KlasaUp V3 CI” tylko dla gałęzi V3 (bez sekretów, bez publikacji) |
| Decyzje | ADR 0001: bez React/Vite (pomiar pilotażu: +183 kB / +58 kB gzip dla jednego komponentu, zysk funkcjonalny zerowy); ADR 0002: StoragePort i migracje |

## Wyniki testów (dowody)
| Test | Wynik | Gdzie |
|---|---|---|
| Bun (lokalnie i CI) | 638 pass / 0 fail | CI run 47348390284 |
| tsc --noEmit | OK | jw. |
| E2E produkcja, Chromium | 128 kontroli / 0 błędów (6 szerokości 320–1280 × jasny/ciemny, migracja IndexedDB, trening matematyki w iframe, klucz 69 generatorów × 3 poziomy w iframe, Math Adventure, ustawienia, kalendarz, brak poziomego przewijania, przyciski ≥ 40 px) | jw. |
| E2E produkcja, WebKit | 128 / 0 | jw. |
| E2E podgląd (Chromium + WebKit) | 26 / 0 każdy | jw. |
| Start V2 → V3 (ten sam runner, 9 prób, 390×844) | Chromium mediana 178 → 182 ms (+2,2 %), p95 189 → 188 ms; WebKit 290 → 283 ms (−2,4 %), p95 303 → 296 ms – w budżecie (próg ostrzeżenia 10 %) | jw. |
| Rozmiar `index.html` | 1 300 733 → 1 318 485 B (+1,4 %; opakowanie modułów przez boot) | lokalnie |
| Golden matematyki | 207/207 kombinacji temat × poziom identyczne z V2 (świadoma zmiana tekstu: kang/2–3) | `tests/fixtures/math-golden.json` |
| Migracja na syntetycznej kopii V2 | dane bajt w bajt bez zmian; błąd, częściowy zapis, przerwanie, brak miejsca, timeout, zapis w trakcie snapshotu, rollback – OK | `tests/storage.test.ts` |
| **Znaleziony i naprawiony błąd** | pierwsza wersja migracji działała równolegle ze startem aplikacji i mogła cofnąć zapis wykonany w tym czasie – wykryte przez E2E, naprawione (boot + odroczenie), test regresji | commit F |

Artefakt CI z podglądem, zrzutami ekranów (Chromium/WebKit, 390 i 1280 px, jasny/ciemny) i raportami JSON: `klasaup-v3-preview-and-reports` (run 47348390284, ważny do 2026-12-18).

## Podgląd web (odizolowany od produkcji)
- Prywatna strona Claude „KlasaUp 4 – podgląd V3” (widoczna tylko dla właściciela) – osobny adres, osobne dane, synchronizacja wyłączona. W tym podglądzie nie działają pobierania plików (kopia, .xlsx) – ograniczenie przeglądarki artefaktów, nie aplikacji.
- Alternatywnie: plik `v2/dist-preview/index.html` z artefaktu CI.

## iOS – podpisany kandydat Ad Hoc
- Workflow „LEVEL 4 Ad Hoc” (istniejący, bez zmian) uruchomiony z `feature/klasaup-v3` (commit `e3af380`; późniejszy `8447c35` zmienia tylko narzędzia testowe i dokumenty – kod aplikacji identyczny): **run 47347639100 – success**.
- Xcode 26.6 (17F113), SDK iOS 26.5, macos-26; Bundle ID `com.tomekkno.level4` (kontrola w sign-adhoc.sh), wersja 0.1.0, CFBundleVersion `3.1` (numer przebiegu Ad Hoc).
- Kroki weryfikacji w workflow: ARCHIVE/EXPORT SUCCEEDED, `codesign --verify --deep --strict`, profil z zarejestrowanymi urządzeniami – OK.
- Artefakt `LEVEL4-AdHoc-IPA` (3 603 095 B, zip sha256 `204fb5b94b814a30f82eaffc9dd059f2bf7373c9b04d83901d6134cb9b88bc8d`), ważny do 2026-12-11. **Do TestFlight nic nie wysłano.**
- Nie sprawdzono (sieć tej sesji nie pobiera artefaktów): SHA256 samego pliku .ipa i data ważności profilu – widoczne po pobraniu artefaktu.

## Wymaga człowieka / iPhone'a (NIEZWERYFIKOWANE)
1. Instalacja kandydata na iPhonie **po eksporcie kopii** (Ustawienia → Kopia zapasowa → pełna kopia) i sprawdzenie, że postępy, fiszki, plan, karteczki i archiwum zdjęć są na miejscu.
2. Start aplikacji, powrót z tła, safe area, klawiatura, obroty.
3. Budzik (2 alarmy, dni, na zablokowanym telefonie, przy wyciszonych/odmówionych powiadomieniach), haptyka.
4. Archiwum: aparat/PHPicker, ręczne maskowanie, Face ID po powrocie z tła.
5. Synchronizacja na prawdziwym projekcie Supabase (role, dwie rodziny, token refresh) – wymaga zgody na testowy projekt.
6. Ad Hoc ma numer kompilacji 3.1 – niższy niż kompilacje TestFlight; jeśli iPhone odmówi instalacji „starszej” wersji, potrzebny nowy przebieg z wyższym numerem (decyzja właściciela).

## Powrót
Produkcja (main, Pages, TestFlight) nie była zmieniana – nic nie trzeba cofać. Dane V3 są w formacie V2, więc instalacja z main po kandydacie czyta wszystko; nowy klucz `klasaup-v3-schema` jest przez V2 ignorowany. Źródła V2: `backup/pre-v3-2026-12-04`.

## Ryzyka do decyzji
`docs/CONTENT_RISKS.md` – treści pochodne materiałów w publicznym repo, zadania wymagające map spoza aplikacji, Kangur, imię ucznia jako wartość domyślna w kodzie, publiczne artefakty Ad Hoc.

## Następne kroki (po akceptacji)
1. Przegląd diffu przez ChatGPT (drugie AI) i test kandydata na iPhonie.
2. Komenda właściciela „scal” → merge do main → GitHub Pages; TestFlight osobnym poleceniem.
3. Dalej (osobne etapy): renderer matematyki bez iframe na `engine.js` (parytet ekran po ekranie), podział `main.ts` na `features/*`, Capacitor ≥ 8.5 + UIScene przed kwietniem 2027.
