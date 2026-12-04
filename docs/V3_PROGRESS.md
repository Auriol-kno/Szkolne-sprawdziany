# V3 – postęp prac (gałąź `feature/klasaup-v3`)

Wspólny plik Claude ↔ ChatGPT. **Blokada modułu**: wpisz „LOCK <moduł> – <wykonawca> – data” w sekcji Blokady przed edycją, usuń po commicie.
Zasady: bez zmian `main` i `backup/pre-v3-2026-12-04`, bez force push, każdy etap = osobny commit z zielonymi testami.

## Blokady
_(brak)_

## Etapy

| Etap | Commit | Zadanie | Pliki | Testy | Status | Następny krok / blocker |
|---|---|---|---|---|---|---|
| A | (ten commit) | Baseline, inwentaryzacja, macierz, silnik matematyki do testów, E2E | docs/V3_BASELINE.md, docs/V3_PARITY_MATRIX.md, v2/tools/{inventory.ts,golden.ts,e2e.mjs}, v2/src/core/{mathEngine,mathSource,mathGolden}.ts, v2/tests/math-engine.test.ts, fixtures/math-golden.json | bun 620 pass / 1 fail (oczekiwany: strony w ciekawostkach – naprawa w E); E2E Chromium 116/0 | DONE | B |
| B | 9fb41bc | StoragePort `kv` zamiast bezpośredniego localStorage | v2/src/infra/storage.ts, core/*, content/plan.ts, main.ts, themes.ts, docs/ARCHITECTURE.md, docs/adr/0002 | bun 620/1 (jak A), tsc OK, E2E 44/0 | DONE | C |
| C | 087ba41 | Pilotaż React + ADR 0001 (zostaje modularny TS) | docs/adr/0001, v2/tools/pilot* | pomiar: TS 482 B vs React 183 151 B | DONE | D pominięty (ADR 0001) |
| D | – | Migracja ekranów na React | – | – | NIE WYKONYWANY (ADR 0001) | podział main.ts na features/* stopniowo w przyszłości |
| E | (ten commit) | Silnik matematyki jako jedno źródło (`content/math/engine.js`) dla iframe i testów; usunięte widoczne odwołania do stron materiałów | v2/content/math/engine.js, src/math_app.html (szablon UI), build.ts, tests/{math-engine,syntax}.test.ts, tools/golden.ts, content/hist/data.js | bun 622/0, tsc OK, golden V2 = V3 (poza świadomą zmianą tekstu kang/2-3), E2E: trening w iframe + klucz 69×3 w iframe | DONE | F |
