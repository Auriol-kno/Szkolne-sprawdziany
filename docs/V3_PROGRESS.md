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
| F | (ten commit) | Migracje danych: wersja schematu, snapshot w IndexedDB, suma kanoniczna, idempotencja, przerwanie, rollback; start przez `src/boot.ts` (migracja przed pierwszym odczytem danych, limit 2,5 s); tryb podglądu (`--preview`) | v2/src/infra/{migrate,flags}.ts, v2/src/boot.ts, build.ts, main.ts, syncUI.ts, tests/storage.test.ts, tools/e2e.mjs | bun 638/0, tsc OK, E2E prod 48/0 + preview 26/0 | DONE | G. **Znalezisko E2E:** pierwsza wersja migracji biegła równolegle ze startem aplikacji – weryfikacja wykrywała zapisy aplikacji i cofała je; poprawione (boot przed importem aplikacji + odroczenie, gdy dane zmienią się w trakcie snapshotu) i pokryte testami. |
| G | e3af380, 8447c35 | CI „KlasaUp V3 CI” (Linux: build, test, tsc, E2E Chromium+WebKit, start V2 vs V3, artefakt podglądu); Ad Hoc z gałęzi V3 istniejącym workflow | .github/workflows/klasaup-v3-ci.yml, v2/tools/perf-compare.mjs | CI 47348390284 success; Ad Hoc 47347639100 success | DONE | – |
| H | (ten commit) | Regresja, podgląd (prywatna strona Claude + artefakt CI), podpisany kandydat | – | 638/0, E2E 128+128/0, start +2,2 % / −2,4 % | DONE | testy na iPhonie (lista w raporcie) |
| I | (ten commit) | Raport, macierz, ryzyka treści, draft PR | docs/V3_RELEASE_REPORT.md, docs/CONTENT_RISKS.md, AGENTS.md, docs/AI_WORKLOG.md | – | REVIEW | akceptacja właściciela („scal”) |
| E2 | (ten commit) | Matematyka BEZ iframe (decyzja właściciela): ten sam UI i silnik w Shadow DOM dokumentu, skrypt modułu w zakresie funkcji (bez zmiennych globalnych), timery zatrzymywane przy wyjściu, zapis przez `kv` (wyniki matematyki teraz też wyzwalają auto-synchronizację) | v2/src/mathHost.ts, main.ts, themes.ts, tools/e2e.mjs, handoff §3 | bun 638/0, tsc OK, E2E 48/0 (brak iframe, style w cieniu, motyw, klawiatura ekranowa, Kangur) | DONE | React |
| R1 | (ten commit) | React (decyzja właściciela): infrastruktura (react 19.2.8 + lockfile, `ui/react.tsx`, shim typów, minifikacja, dev.html + Vite w CI) i zakładki **Dzisiaj, Plan, Postępy** w React; `npm ci` dodane do workflowów iOS/web | v2/src/main.tsx, v2/src/ui/react.tsx, v2/src/types/react-shim.d.ts, v2/package*.json, build.ts, vite.config.ts, tsconfig, .github/workflows/*, tools/{e2e,visual-diff}.mjs, docs/adr/0001 | bun 638/0, tsc OK, E2E 68/0 (320/390/1280) + zgodność DOM React=V2 (5 stanów × 2 tryby), zrzuty V2/V3: 0 różnych pikseli (4 zakładki × 2 tryby), start +6 % | DONE | R2: przedmiot, dział, gry |
