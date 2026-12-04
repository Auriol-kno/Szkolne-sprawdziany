# V3 – macierz zgodności funkcji (V2 → V3)

Legenda: **AUTO** – test Bun, **E2E** – `v2/tools/e2e.mjs` (Chromium + WebKit, CI run 47348390284), **KOD** – kod funkcji nie zmieniony w V3 (diff pusty), **RĘCZNIE** – wymaga człowieka/urządzenia, **NIEZWERYFIKOWANE** – brak dowodu w tym środowisku.

| Funkcja | Pliki | Test | V2 | V3 |
|---|---|---|---|---|
| Plan lekcji (start, dni Pn–Pt, ikony, „Ćwicz”) | content/plan.ts, main.ts | E2E zakładka Plan | E2E ✓ | E2E ✓ |
| Dzisiaj / Plan / Nauka / Postępy (dolny pasek, powrót na start zakładki) | main.ts `tabGo` | E2E 4 zakładki × 6 szerokości × 2 tryby | E2E ✓ | E2E ✓ |
| Kalendarz sprawdzianów i prac domowych | main.ts, core/exams.ts | E2E kalendarz | E2E ✓ | E2E ✓ |
| Przerwa obiadowa, karteczki, karteczka „na dziś” | content/plan.ts, main.ts | KOD, E2E (dane syntetyczne) | ✓ | ✓ |
| Własne przedmioty | core/custom.ts | AUTO custom.test.ts | ✓ | ✓ |
| Ustawienia (zwijane sekcje, uczeń, wygląd, plan, materiały) | main.ts | E2E ustawienia | E2E ✓ | E2E ✓ |
| 4 przedmioty: działy, lekcje, umiejętności, poziomy, generatory | content/*, core/kit.ts | AUTO content.test.ts (150×/generator) | ✓ | ✓ |
| Matematyka: 69 generatorów × 3 poziomy, droga do wyniku, ułamki, przecinek/kropka, rysunki SVG | src/math_app.html → content/math/engine.js | AUTO math-engine.test.ts (150×, klucz = max, golden V2) | brak testów | AUTO ✓ (nowe) |
| Matematyka – UI (trening, sprawdzian, Kangur, ciekawostki, postępy) | src/math_app.html → v2/src/mathHost.ts (Shadow DOM) | E2E: brak iframe, Kangur, klawiatura, motyw; syntax.test.ts | ✓ (iframe) | ✓ bez iframe |
| Sprawdziany powtórkowe: podstawowy, v1–v5, losowy, klucze, wydruk | core/school.ts, content/math/sprawdziany | AUTO content.test.ts | ✓ | ✓ |
| Sprawdziany ze zdjęcia (polecenie AI, import JSON, warianty) | core/mytests.ts | KOD | ✓ | ✓ |
| Wznawianie szkiców | main.ts (`sprawdziany-draft`) | KOD | ✓ | ✓ |
| Wyniki, historia sesji, raport, eksport XLSX | main.ts, core/xlsx.ts | KOD (+ ręcznie openpyxl w V2) | ✓ | ✓ |
| Wyślij wyniki rodzicowi (e-mail/SMS/kopiuj) | main.ts | KOD | ✓ | ✓ |
| Kopia JSON / import / Cofnij (FORMAT 2) | core/backup.ts | AUTO storage.test.ts (zgodność V2) | KOD | AUTO ✓ |
| Gry (97) i ich reguły | core/games.ts, content/games.ts, content/mathgames.ts | AUTO games.test.ts, games-solve.test.ts | ✓ | ✓ |
| Math Adventure (planety c1–c8, bossowie, finał, XP, gwiazdki, odblokowanie, przewijanie) | src/adventure.ts | E2E wejście; KOD | ✓ | ✓ |
| Efekty odpowiedzi i haptyka w grach | core/games.ts `signal()` | KOD | ✓ | ✓ (haptyka iOS: RĘCZNIE) |
| Akademia pamięci: FSRS-5, fiszki, dziennik, XP, limity, dodatkowa porcja, szybka piątka, Poznaj, 3 oceny | core/fsrs.ts, core/memory.ts, memoryUI.ts | AUTO memory.test.ts | ✓ | ✓ |
| Fiszki: import CSV/TXT, eksport CSV/Anki/JSON | core/memory.ts, memoryUI.ts | AUTO (parseCSV/toCSV) | ✓ | ✓ |
| Zwijane sekcje (sessionStorage, reset na starcie) | main.ts, memoryUI.ts | KOD | ✓ | ✓ |
| Logo KlasaUP 4 (PNG), fiolet #5B12D6 / limonka #D4FF1F | ios-app/AppIcon-1024.png, themes.ts | KOD (pliki bez zmian) | ✓ | ✓ |
| Motywy × jasny/ciemny/systemowy, kontrast WCAG AA | src/themes.ts | AUTO contrast.test.ts, E2E jasny/ciemny | ✓ | ✓ |
| Brak ocen ze szkoły na ekranach; ocena próbna tylko po oddaniu | main.ts, math_app.html | KOD | ✓ | ✓ |
| Brak odwołań do stron materiałów w UI | math_app.html (ciekawostki) | AUTO math-engine.test.ts | ✗ (6 kart „s. NNN”) | ✓ poprawione |
| Synchronizacja Supabase (e-mail+hasło, rejestracja, odzyskanie, link web, kody, role, RLS, rev, reconcile, mergeMem/mergeStore, konflikt, auto-sync, odroczenie) | core/sync.ts, syncUI.ts | AUTO sync.test.ts + fake-supabase (3 urządzenia) | ✓ | ✓ (+ podgląd odłączony) |
| Synchronizacja na prawdziwym Supabase (RLS między rodzinami, token refresh) | supabase/schema.sql | – | NIEZWERYFIKOWANE | NIEZWERYFIKOWANE (bez zgody na produkcyjny projekt) |
| Migracja danych V2 → V3 (snapshot, sumy kontrolne, idempotencja, przerwanie, rollback) | src/infra/migrate.ts | AUTO storage.test.ts | – | AUTO ✓ |
| Offline (service worker) | sw.js | KOD | ✓ | ✓ |
| iOS: budzik (2 alarmy, dni, nazwy, tarcza, powiadomienia) | ios-app/native/AlarmView.swift | – | RĘCZNIE | RĘCZNIE (kod bez zmian) |
| iOS: archiwum (PHPicker, maskowanie, Face ID, .paper) | ArchiveView.swift, SchoolTools.swift | – | RĘCZNIE | RĘCZNIE (kod bez zmian) |
| iOS: start, powrót z tła, safe area, klawiatura | Capacitor 7, Xcode 26.6 | CI build | RĘCZNIE | RĘCZNIE |
| Aktualizacja aplikacji iOS z danymi (ten sam bundle ID) | – | – | – | RĘCZNIE (wymagany eksport kopii przed instalacją) |
| Ekrany React: Dzisiaj, Plan, Postępy, przedmiot, dział, gry, trening, sprawdzian, wynik, sprawdzian powtórkowy, własny przedmiot | v2/src/main.tsx (REACT_VIEWS), v2/src/ui/react.tsx | E2E zgodność DOM 17 stanów × 2 tryby; tools/visual-diff.mjs 0 różnych pikseli | – | AUTO ✓ |
