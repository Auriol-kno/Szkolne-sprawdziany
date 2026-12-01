# LEVEL 4 — wspólny punkt przekazania projektu AI

Aktualizacja: 2026-12-01. Repozytorium: Auriol-kno/Szkolne-sprawdziany. Główna gałąź: main.
Przeczytaj AGENTS.md oraz docs/AI_COLLABORATION.md przed zmianami. Ten plik jest bieżącym przekazaniem; zweryfikuj git HEAD, otwarte PR i Actions przed użyciem informacji.

## Stan zweryfikowany
- Marka LEVEL 4; web GitHub Pages oraz iOS Capacitor 7, Bundle ID com.tomekkno.level4.
- PR #1 scalony; TestFlight workflow #3, #4, #5 zakończone success. Ostatni zweryfikowany kod aplikacji: 3e2a789a12e867720cef95bb3d358030457ebb66.
- Ostatnia publikacja: https://github.com/Auriol-kno/Szkolne-sprawdziany/actions/runs/46635612729 (workflow #5). Nie utożsamiaj uploadu z dostępnością dla testerów.
- Użytkownik potwierdził instalację iOS i zgłosił obcinanie powitania przez górny pasek. Poprawka safe-area jest w źródłach; fizyczny test poprawki pozostaje otwarty.
- Web deployment #52 success; wygląd rzeczywiście opublikowanej strony wymaga osobnego sprawdzenia.
- Nie potwierdzono statusu zewnętrznej grupy TestFlight ani Beta App Review.

## Następne zadania
- [ ] L4-001: potwierdzić na fizycznym iPhonie poprawkę nagłówka we wszystkich motywach, przy powrocie i obrocie.
- [ ] L4-002: potwierdzić dostępność najnowszego buildu w TestFlight i grupę zewnętrzną.
- [ ] L4-003: sprawdzić zgodność web/iOS (nazwa, ikony, generowany index.html).
- [ ] L4-004: sprawdzić działanie offline i eksport/import postępów pomiędzy web/iOS.
- [ ] L4-005: audyt prywatności i praw do materiałów szkolnych przed szerszym udostępnieniem; opublikować zgodną z rzeczywistym działaniem politykę prywatności.
- Dalsze zadania edukacyjne wg AGENTS.md.

## Przekazanie
Przy każdym zadaniu zapisz w docs/AI_WORKLOG.md: datę, AI/wykonawcę, ID, gałąź, commit/PR, rzeczywiste testy, stan, blokady, następny krok. Nie deklaruj testu lub publikacji, których nie potwierdzono. Nie zapisuj danych osobowych ucznia, sekretów ani materiałów prywatnych w repozytorium publicznym.

## Akademia pamięci – PR #3 (feature/academy-memory), stan 2026-12-01
- Zrobione: etap główny (FSRS-5, sesje dzienne, 4 oceny, typy kart, CRUD, zestawy przedmiot/dział, fiszki z błędów, duplikaty, sprawdziany/plan/kalendarz, statystyki, mapa, lokalny zapis, kopia, offline, starter) i etap 2 (obrazki z zasłonami, CSV/Anki-txt, pary, odręczne, XP/poziomy/osiągnięcia). Szczegóły: AGENTS.md dziennik.
- Testy: `bun run build.ts`, `bun test` (335 pass, w tym tests/memory.test.ts), `tsc --noEmit` OK; Playwright: telefon 390 px i komputer 1280 px × 4 motywy × jasny/ciemny – kontrast tekstów Akademii ≥ 4,5, brak przewijania w poziomie, przyciski ≥ 40 px, brak błędów konsoli; dane innych kluczy i `sprawdziany-memory-v1` nienaruszone.
- Otwarte: APKG (brak SQLite bez zależności), akceptacja rodzica i scalenie, test na fizycznym iPhonie. Workflow iOS pomija tę gałąź (job `verify` z warunkiem), job `web` uruchamia testy.
