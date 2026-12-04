# V3 – postęp prac (gałąź `feature/klasaup-v3`)

Wspólny plik Claude ↔ ChatGPT. **Blokada modułu**: wpisz „LOCK <moduł> – <wykonawca> – data” w sekcji Blokady przed edycją, usuń po commicie.
Zasady: bez zmian `main` i `backup/pre-v3-2026-12-04`, bez force push, każdy etap = osobny commit z zielonymi testami.

## Blokady
_(brak)_

## Etapy

| Etap | Commit | Zadanie | Pliki | Testy | Status | Następny krok / blocker |
|---|---|---|---|---|---|---|
| A | (ten commit) | Baseline, inwentaryzacja, macierz, silnik matematyki do testów, E2E | docs/V3_BASELINE.md, docs/V3_PARITY_MATRIX.md, v2/tools/{inventory.ts,golden.ts,e2e.mjs}, v2/src/core/{mathEngine,mathSource,mathGolden}.ts, v2/tests/math-engine.test.ts, fixtures/math-golden.json | bun 620 pass / 1 fail (oczekiwany: strony w ciekawostkach – naprawa w E); E2E Chromium 116/0 | DONE | B |
