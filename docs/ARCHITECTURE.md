# KlasaUp 4 – architektura (V3)

Ewolucja V2, nie przepisanie. TypeScript + Bun, bez zależności npm w aplikacji web; iOS = Capacitor 7 + SwiftUI.
Szczegóły decyzji: `docs/adr/`. Stan migracji: `docs/V3_PROGRESS.md`. Zgodność funkcji: `docs/V3_PARITY_MATRIX.md`.

## Warstwy i granice (mapowanie na istniejące katalogi – bez duplikowania drzewa)

| Warstwa docelowa (handoff §1) | Gdzie w repo | Zasada |
|---|---|---|
| app/shell (routing, nawigacja, pasek) | `v2/src/main.ts` (`render`, `go`, `tabGo`, `act`) | jedyny właściciel DOM `#main`; widoki to funkcje zwracające HTML |
| design-system (tokeny, motywy, kontrast) | `v2/src/themes.ts`, `v2/src/app.css`, `v2/src/legacy.css` | każdy wariant: light+dark, test kontrastu |
| features (today, plan, calendar, subjects, practice, exams, flashcards, games, adventure, progress, settings, sync, backup) | `main.ts` (v*), `memoryUI.ts`, `adventure.ts`, `syncUI.ts` | UI nie liczy ocen ani nie zapisuje danych samodzielnie – woła domain/infra |
| domain/learning (typy, generatory, ocenianie, FSRS) | `v2/src/core/{types,kit,school,games,fsrs,memory,exams,mytests,custom,mathEngine}.ts` | czyste funkcje, testy Bun |
| content (dane) | `v2/content/**`, `v2/content/math/engine.js` (generatory matematyki) | dane + generatory, bez DOM |
| infrastructure/storage | `v2/src/infra/storage.ts` (StoragePort `kv`), `v2/src/infra/migrate.ts` (wersje schematu, snapshot, rollback) | jedyne miejsce dostępu do trwałych danych |
| infrastructure/sync | `v2/src/core/sync.ts` (Cloud, reconcile, merge) | opcjonalne; podgląd V3 domyślnie odłączony |
| infrastructure/native | `v2/src/core/backup.ts` (archiwum iOS przez `SchoolTools`), `ios-app/native/*.swift` | dane prywatne zostają na urządzeniu |
| tests | `v2/tests/*.test.ts` (unit/integration), `v2/tools/e2e.mjs` (E2E Playwright), `v2/tests/fixtures` | dane syntetyczne |

## Przepływ budowania
`v2/build.ts` → bundle `src/main.ts` (Bun) + CSS + moduł matematyki złożony z `src/math_app.html` (szablon UI iframe) i `v2/content/math/engine.js` (generatory) → `/index.html` (produkcja, GitHub Pages z `main`).
`bun run build.ts --preview` → `v2/dist-preview/index.html` (podgląd V3: baner, synchronizacja wyłączona, bez service workera) – nigdy nie nadpisuje produkcji.

## Dane
Format V2 bez zmian (klucze w `docs/V3_BASELINE.md`). Cały kod czyta/zapisuje przez `kv` (adapter localStorage). Migracje: `infra/migrate.ts` – wersja schematu `klasaup-v3-schema` (poza kopią i synchronizacją), snapshot w IndexedDB przed migracją, sumy kontrolne, idempotencja, rollback. Kopia JSON FORMAT 2 nadal czytelna przez V2.
