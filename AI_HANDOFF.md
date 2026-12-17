# KlasaUp 4 — dokumentacja przekazania projektu (wspólna dla AI i programistów)

Aktualizacja: 2026-12-02 · Repozytorium: `Auriol-kno/Szkolne-sprawdziany` · gałąź główna: `main`
Ostatni zweryfikowany stan: PR #9 scalony (`492c9c0`), TestFlight build **0.1.0 (15.1)** wysłany (workflow #15, success).

Przed pracą przeczytaj: **AGENTS.md** (zasady rodzica, model treści, pełny dziennik zmian), ten plik oraz `docs/AI_COLLABORATION.md` (protokół współpracy) i `docs/AI_WORKLOG.md`. Zawsze sprawdź aktualny `main`, otwarte PR i wyniki Actions – ten plik może być starszy niż kod.

---

## 1. Produkt w skrócie

Aplikacja do nauki dla ucznia klasy 4 (dane ucznia są tylko na urządzeniu). Przedmioty z treścią: **Matematyka, Angielski, Historia, Przyroda** + **własne przedmioty** dodawane przez użytkownika. Najważniejsze: **plan lekcji i kalendarz** (najwyższy priorytet), ćwiczenia i sprawdziany z działów, sprawdziany powtórkowe (wersja podstawowa + warianty), gry, **(Fiszki) Akademia pamięci** (FSRS), budzik i prywatne archiwum zdjęć sprawdzianów (iOS).

- Web: GitHub Pages – https://auriol-kno.github.io/Szkolne-sprawdziany/ (`/` = `index.html`, generowany).
- iOS: Capacitor 7, Bundle ID `com.tomekkno.level4`, nazwa na ekranie „KlasaUp 4”, dystrybucja TestFlight.
- Bez zależności npm w web (TypeScript + Bun), bez zewnętrznych API/AI w działaniu aplikacji.

## 2. Architektura

```
index.html                 WYGENEROWANY (v2/build.ts) – cała aplikacja w jednym pliku (CSS + JS + moduł matematyki)
sw.js                      service worker: najpierw sieć, offline – ostatnia kopia strony
icon-512.png, apple-touch-icon.png   ikona web (z ios-app/AppIcon-1024.png)
v2/build.ts                bundluje src/main.ts, wkleja CSS i src/math_app.html; STAMP = numer kompilacji w stopce
v2/src/main.ts             widoki, nawigacja, zdarzenia (data-act), Ustawienia, kalendarz, plan, raport/xlsx
v2/src/memoryUI.ts         widok Akademii pamięci (Nauka/Fiszki/Postępy), sekcja „Fiszki: import i eksport” w Ustawieniach
v2/src/themes.ts           5 motywów × jasny/ciemny/systemowy; resolved() poprawia kontrast (WCAG AA)
v2/src/app.css, legacy.css style (sekcje „KlasaUp 4 – układ…” na końcu app.css)
v2/src/core/
  types.ts     schemat treści (Przedmiot → Dział → Lekcja → Umiejętność → generatory)
  kit.ts       narzędzia generatorów (seeded, esc, plural…)
  store.ts     postępy ćwiczeń ('sprawdziany-v2')
  school.ts    sprawdziany powtórkowe
  games.ts     14 silników gier
  exams.ts     sprawdziany i prace domowe z kalendarza ('sprawdziany-exams')
  fsrs.ts      FSRS-5 (wagi domyślne, retencja 0,9, mak dni)
  memory.ts    fiszki: notatki/karty, sesje, statystyki, osiągnięcia, CSV/Anki ('sprawdziany-memory-v2')
  custom.ts    własne przedmioty + materiały ('sprawdziany-custom'); rejestracja w PSUBJ i w fiszkach
  backup.ts    pełna kopia profilu (FORMAT 2) + archiwum zdjęć z iOS
  mytests.ts   sprawdziany dodane ze zdjęć (JSON od rodzica)
  xlsx.ts      arkusz postępów bez bibliotek
v2/content/    treść: index.ts (działy), plan.ts (plan 4f, PSUBJ, ikony), games.ts, memory.ts (fiszki startowe, STARTER_VERSION=2),
               english|hist|przyroda/data.js (generatory), math/ (działy; zadania w src/math_app.html – iframe)
v2/tests/      bun test: treść i klucze, kontrast motywów, gry (losowo i „idealny gracz”), fiszki/FSRS, własne przedmioty, składnia modułu matematyki
ios-app/       capacitor.config.json (appName „KlasaUp 4”), install-native.mjs (wkleja Swift, Info.plist: opisy uprawnień, CFBundleDisplayName),
               prepare-web.mjs (kopiuje web; dopisuje numer buildu iOS do stopki), generate-icons.swift (ikona z AppIcon-1024.png),
               native/SchoolTools.swift (plugin: open, archiveExport, archiveImport), AlarmView.swift, ArchiveView.swift
.github/workflows/  level4-ios.yml (PR/dispatch: job `web` + kompilacja symulatora), level4-testflight.yml (ręcznie, main), level4-adhoc.yml
```

**Nawigacja (KlasaUp 4):** nagłówek = logo + „KlasaUp 4” + data; po prawej 📅 kalendarz, ⏰ budzik, ⚙️ ustawienia. Dolny pasek: **Dzisiaj / Plan / Nauka / Postępy**. Widoki: `hub` (Dzisiaj), `plan`, `memory` (Nauka), `progress`, `subject`/`dzial`/`run`/`result`/`school`/`math`, `games`/`game`, `custom` (własny przedmiot). „Wstecz” pojawia się poza zakładkami głównymi.

**Dzisiaj:** Twój dzień (lekcje, następna lekcja, najbliższy sprawdzian) → Karteczki na dziś (zajęcia poza szkołą, karteczki przy lekcjach, karteczka ucznia `info-RRRR-MM-DD`) → Prace domowe (tylko gdy są) → Przygotuj się na jutro (fiszki przedmiotów z jutrzejszych lekcji) → Moje przedmioty (opanowanie = średnia ćwiczeń i fiszek; + własne przedmioty). **Nauka:** Akademia pamięci + Gry.

**Dane (localStorage, prefiks `sprawdziany-`):** `v2`, `draft`, `look`, `mode`, `plan`, `lnotes`, `exams`, `mytests`, `memory-v2` (`memory-v1` tylko do migracji), `custom`, `backup-prev`, `last-backup`; stare klucze `lid4-v1` (moduł matematyki), `hist4-v1`… do migracji. Pełna kopia eksportuje wszystkie te klucze + raport + (iOS) archiwum zdjęć. Nie kasować kluczy przy zmianach formatu – migracje w `store.ts`/`memory.ts`/`backup.ts`.

**Prywatność:** zdjęcia sprawdzianów tylko w iOS (Application Support/SchoolArchive, poza backupem iCloud, Face ID opcjonalnie); do pliku kopii trafiają wyłącznie na żądanie użytkownika (Face ID, gdy archiwum zablokowane). Brak wysyłki danych do usług zewnętrznych.

## 3. Zaakceptowane decyzje graficzne i UX

- **Styl główny: Komiks** (`DEFAULT_LOOK`), **niebieski pasek** `#4DA6FF` zamiast żółtego. Pozostałe motywy: Płynne szkło, Sumi-e, Zeszyt w kratkę, **Czysty** (jasne tło `#F1F3F9`, granat `#2D3A63`, pastele, czcionka Inter). Każdy w trybie jasnym i ciemnym.
- **Nazwa „KlasaUp 4”**; **ikona**: granatowy kwadrat z kalendarzem, zielonymi schodami, piórem i białą „4” (`ios-app/AppIcon-1024.png`, bez przezroczystości – iOS sam zaokrągla rogi). Logo w nagłówku = ta ikona.
- Układ wg wzoru rodzica (czysty, przejrzysty): karta „Twój dzień”, sekcje kompaktowe, pastelowe kafelki przedmiotów z paskiem opanowania; treść kafelków nie może dotykać kolorowej listewki u góry.
- Kalendarz i budzik obok siebie w nagłówku; gry tylko w zakładce Nauka (nie na Dzisiaj, nie w widoku przedmiotu).
- Żółte karteczki (odręczna czcionka) dla notatek; „Dodaj karteczkę” = mała ikona karteczki z „+”.
- Ustawienia: wszystkie sekcje zwijane; Kopia zapasowa = jedna kolumna jednakowych przycisków z opisem, bez „Kopiuj jako tekst/Wklej kopię”.
- Fiszki: przyciski Nie pamiętam / Trudne / Umiem / Bardzo łatwe z podglądem odstępu; edycja fiszek tylko w zakładce Fiszki (nie w trakcie nauki); wybór zakresu: „Cały przedmiot” lub dział I, II, III… (cyfry rzymskie).
- Stopka: tylko numer kompilacji („Kompilacja: web RRRRMMDD.GGMM”, w iOS + „iOS 0.1.0 (przebieg.próba)”). Bez podpisu autora.
- Zasady rodzica (AGENTS.md): **nie pokazywać ocen ze szkoły**; oceny z próbnych sprawdzianów tylko na ekranie wyniku; każdy tekst czytelny (WCAG AA) we wszystkich motywach; przyciski na telefonie ≥ 40 px; `:hover` nie zmienia koloru tekstu (iOS).

## 4. Wykonane zadania (stan na 2026-12-02)

| Obszar | Stan | Gdzie |
|---|---|---|
| Treść 4 przedmiotów (pełny materiał), sprawdziany powtórkowe, gry | gotowe | AGENTS.md – dziennik |
| Plan lekcji z karteczkami, kalendarz sprawdzianów i prac domowych | gotowe | main.ts, plan.ts, exams.ts |
| Akademia pamięci: FSRS-5, typy fiszek (zwykła, dwustronna, luki, obrazkowa z zasłonami, pary), pisanie odręczne, fiszki z błędów, powtórki przed sprawdzianem, statystyki, mapa aktywności, XP/osiągnięcia, CSV/Anki/JSON, ~1000 fiszek startowych (352 z matematyki) | gotowe | PR #3–#6 |
| Gry: panel w Nauce → przedmiot → gry wg działów | gotowe | PR #6, #7 |
| KlasaUp 4: nowy układ, motyw Czysty, pełna kopia profilu z archiwum zdjęć (iOS) | gotowe | PR #7 |
| Poprawki: karteczka „+”, odstęp od listewki, numer kompilacji | gotowe | PR #8 |
| Własne przedmioty + materiały (plan, Dzisiaj, fiszki), nowa ikona | gotowe | PR #9 |
| Archiwum iOS: duże przyciski Cofnij / Dodaj stronę / Zapisz, sprawdziany wielostronicowe | gotowe | PR #4 |
| Budzik iOS (2 alarmy, tarcza) | gotowe | AlarmView.swift |

Weryfikacja przy każdej zmianie: `cd v2 && bun run build.ts && bun test && tsc --noEmit` (ostatnio 343 testy) + Playwright (5 motywów × jasny/ciemny × telefon 390 px / komputer 1280 px: kontrast, przewijanie poziome, błędy konsoli) + workflow „LEVEL 4 iOS verification” przy zmianach Swift.

## 5. Znane błędy i ograniczenia

- **Brak testów na fizycznym iPhonie** dla: pełnej kopii ze zdjęciami (Face ID + archiveExport/Import), nowej ikony (iOS może pamiętać starą – wtedy reinstalacja, po wcześniejszej kopii), pisania odręcznego i rysowania zasłon palcem, safe area przy nowym dolnym pasku.
- **APKG (Anki)** nieobsługiwany – tylko eksport tekstowy dla Anki.
- **Własne przedmioty:** brak generatorów zadań i gier (tylko materiały + fiszki); sprawdziany z kalendarza dla własnego przedmiotu (`p:c-…`) nie wpływają na kolejność fiszek; usunięcie przedmiotu usuwa jego fiszki przy następnym wczytaniu.
- **Ostrzeżenia Apple od kwietnia 2027:** konfiguracja migracji przygotowana na gałęzi fix/apple-sdk27-ios15; niepotwierdzona do czasu CI i weryfikacji IPA.
- Kolejka runnerów macOS na GitHub bywa zajęta – TestFlight czasem trzeba uruchomić ponownie (rerun), to nie błąd kodu.
- Matematyka nadal w osobnym module `src/math_app.html` (iframe); motywy wstrzykiwane przez `looksCSS()`.
- Pełny plik kopii z wieloma zdjęciami może być duży (dziesiątki MB) – wysyłka e-mailem może przekroczyć limit załącznika.
- Numer kompilacji web to czas budowania (UTC), nie numer wersji.

## 6. Plany dalszego rozwoju (priorytety)

1. Test na iPhonie: kopia ze zdjęciami, ikona, dolny pasek, budzik na zablokowanym telefonie (L4-001, L4-004).
2. Podnieść minimalny iOS do 15 i przygotować build na Xcode 27 (przed kwietniem 2027).
3. Przenieść generatory matematyki z `src/math_app.html` do `v2/content/math/` (bez iframe).
4. Kolejne sprawdziany powtórkowe we wszystkich przedmiotach.
5. Własne przedmioty: proste ćwiczenia z materiałów (np. quiz z fiszek), sprawdziany z kalendarza w kolejności fiszek.
6. Fiszki w raporcie dla rodzica i arkuszu .xlsx; dopasowanie wag FSRS do historii ucznia (lokalnie).
7. Polityka prywatności zgodna z działaniem aplikacji przed szerszym udostępnieniem (L4-005).

## 7. Zasady pracy (skrót)

Osobna gałąź na zmianę → PR → testy → scalenie **tylko za zgodą właściciela** → (na żądanie) TestFlight z `main` (`level4-testflight.yml`, workflow_dispatch). Nie edytuj `index.html` ręcznie. Nie kasuj danych użytkownika. Bez płatnych API i zewnętrznego AI w aplikacji. Po każdej zmianie: wpis w dzienniku AGENTS.md i aktualizacja tego pliku.

## Aktualizacja konfiguracji wydania
2026-12-02 — migracja Apple: runner xcode-27, Xcode 27.2, kontrola SDK >=27, minimalny iOS 15 w generowanym projekcie i Podfile; weryfikacja CI i podpisanego IPA nadal wymagana. Bez zmiany Bundle ID, danych i certyfikatów.

## L4-110 · 2026-12-17 · Smart Sync

[PR #37](https://github.com/Auriol-kno/Szkolne-sprawdziany/pull/37) · [Opis wydania i weryfikacja](docs/SMART-SYNC.md). Wersja 1.1.0 jest polska. Prace PL/EN odłożone na gałęzi archive/smart-sync-i18n-035139b. Zachowaj identyfikatory materiałów i klucze wyników.
