# LEVEL 4 — dziennik współpracy AI

Dopisuj wpisy chronologicznie. Nie umieszczaj sekretów ani danych osobowych.

| Data | Wykonawca | Zadanie | Status | Dowód / następny krok |
|---|---|---|---|---|
| 2026-12-01 | ChatGPT | Integracja iOS i identyfikacja LEVEL 4 | VERIFIED (CI) | PR #1 scalony; TestFlight #3–5 success; fizyczne testy i status grupy zewnętrznej otwarte. |
| 2026-12-01 | Nieustalony | L4-001 — poprawka safe-area | REVIEW | Kod 3e2a789a; workflow #5 success. Potwierdzić na iPhonie. |
| 2026-12-01 | ChatGPT | L4-006 — wspólny protokół AI | VERIFIED (dokumentacja) | AI_HANDOFF.md, docs/AI_COLLABORATION.md, docs/AI_WORKLOG.md. Nie zmienia kodu aplikacji. |

| 2026-12-02 | ChatGPT | Migracja Apple SDK 27 / iOS 15 | REVIEW | fix/apple-sdk27-ios15; oczekuje CI, bez publikacji. |
| 2026-12-04 | Claude (Claude Code) | V3 – modernizacja wg docs/V3_CLAUDE_HANDOFF_2026-12-04.md (etapy A–I) | REVIEW | Gałąź feature/klasaup-v3, commity A–I; raport docs/V3_RELEASE_REPORT.md; CI „KlasaUp V3 CI”, Ad Hoc z gałęzi V3; bez merge i bez TestFlight. Następny krok: przegląd ChatGPT + akceptacja właściciela, testy na iPhonie. |

## Szablon wpisu

- Data / wykonawca / ID:
- Gałąź / commit / PR:
- Zakres zmian:
- Testy wykonane (wynik i link):
- Status / blokady:
- Następny krok:

## 2026-12-17 · Codex · L4-110

[PR #37](https://github.com/Auriol-kno/Szkolne-sprawdziany/pull/37), feature/smart-sync-i18n. Import lokalny, kontrola rodzicielska, częściowa lokalizacja. Build web, tsc i 816 testów Bun przeszły. [Handoff i zakres weryfikacji](SMART-SYNC.md). Bez scalenia i dystrybucji.
