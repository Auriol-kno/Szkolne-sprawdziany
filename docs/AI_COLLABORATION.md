# LEVEL 4 — protokół współpracy AI

Dotyczy ChatGPT, Claude, Codex, Cursor i innych wykonawców. GitHub jest wspólnym źródłem prawdy; nie zakładaj bezpośredniej komunikacji między modelami.

## Start sesji
1. Odczytaj AGENTS.md, AI_HANDOFF.md i ostatnie wpisy docs/AI_WORKLOG.md.
2. Sprawdź najnowszą gałąź main, otwarte PR, issues i wyniki Actions. Nie opieraj pracy na starej kopii ani pamięci czatu.
3. Dla konkretnego zadania użyj issue lub identyfikatora L4-xxx, ustal zakres i przypisz wykonawcę (jeśli nieznany wpisz nazwę bieżącego narzędzia).
4. Przed edycją sprawdź aktywne PR i deklaracje pracy. Nie nadpisuj równoległych zmian. Zgłoś konflikt i skoordynuj przez komentarz w issue/PR.

## Implementacja
- Osobna gałąź feature/<id>-<opis> lub fix/<id>-<opis>; małe commity i PR. Bez force push, bez resetowania main i bez usuwania cudzych zmian.
- AGENTS.md opisuje funkcje i ustalenia użytkownika. Aktualizuj je przy zmianie architektury lub wymagań. Nie zmieniaj reguł użytkownika bez zgody.
- Zmieniaj źródła, nie ręcznie generowany index.html. Uruchom cd v2 && bun run build.ts && bun test && bunx --package typescript tsc --noEmit. Dla web zatwierdź przebudowane artefakty; dla iOS zweryfikuj też workflow LEVEL 4 iOS verification.
- Zachowaj istniejące localStorage, format kopii i kompatybilność. Przy migracji dodaj test. Web/iOS mają osobne magazyny danych.
- Przy zmianach UI sprawdź jasny/ciemny motyw, wszystkie warianty, safe area, przewijanie, dotyk, powrót, małe ekrany i iPhone. Rozróżnij test symulatora od urządzenia.
- Nie publikuj prawdziwych danych ucznia, prywatnych zdjęć podręczników, kluczy, certyfikatów ani haseł. Sekrety tylko w GitHub Actions; nie odczytuj ani nie drukuj ich wartości. Zmiany workflow podpisywania wymagają szczególnej weryfikacji.
- Przed merge sprawdź aktualny HEAD PR i wyniki testów. Scalanie i publikację dystrybucyjną wykonuj zgodnie z bieżącą zgodą właściciela; domyślnie nie publikuj automatycznie.
- Workflow TestFlight: .github/workflows/level4-testflight.yml, ręczny dispatch na main. Nie myl success uploadu z zatwierdzeniem Apple.

## Przekazanie
Wpis w docs/AI_WORKLOG.md i aktualizacja AI_HANDOFF.md: ID, cel, zakres plików, commit/PR, testy i linki do runów, wynik, ograniczenia, następny krok. Statusy: TODO / IN_PROGRESS / BLOCKED / REVIEW / VERIFIED / RELEASED. RELEASED oznacza potwierdzoną dostępność dla wskazanej grupy, nie sam upload. Aktualizuj po rzeczywistej pracy, nie po obietnicy. Komentarze w PR i issues służą do koordynacji równoległej. Przy konflikcie dokumentacji z kodem sprawdź źródła i zgłoś rozbieżność.
