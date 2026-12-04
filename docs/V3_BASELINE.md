# KlasaUp 4 – baseline V2 przed migracją V3 (2026-12-04)

Źródło: `main` = `backup/pre-v3-2026-12-04` = `7545ec8ed9ec19f6d6646fe2a8e7dc73026bca60` (main nie przesunął się od utworzenia backupu).
Środowisko pomiaru: Linux (chmura Claude), Bun 1.4.4, Node 22.23, TypeScript (globalny `tsc`), Playwright 1.63 + Chromium 1243 (headless). WebKit lokalnie niedostępny – uruchamiany w CI V3.

## Build i testy (V2)

| Krok | Wynik | Czas |
|---|---|---|
| `bun run build.ts` | OK, `index.html` 1 300 733 B (gzip 405 407 B) | 0,1 s |
| `bun test` | **410 pass / 0 fail**, 1 030 395 asercji, 8 plików | 2,4 s |
| `tsc --noEmit` | OK | 0,4 s |
| E2E (nowy `tools/e2e.mjs`, Chromium, 6 szerokości × jasny/ciemny) | **116 kontroli, 0 błędów** | 31 s |
| E2E w CI na V2 (backup), 390 px | Chromium i WebKit 22/0; start mediana Chromium 178 ms, WebKit 290 ms | CI |
| Start (Chromium, 390×844, 9 prób, bez fontów Google) | gotowy widok: mediana **200 ms**, p95 **253 ms**; DOMContentLoaded mediana 168 ms, p95 212 ms | – |

Uwaga: pomiar w emulacji Chromium na serwerze, **nie** na fizycznym iPhonie.

## Treść (narzędzie `v2/tools/inventory.ts`)

| | Matematyka | Angielski | Historia | Przyroda | Razem |
|---|---|---|---|---|---|
| Działy | 10 | 9 | 5 | 6 | **30** |
| Lekcje | 10 | 9 | 30 | 31 | **80** |
| Umiejętności | 69 | 19 | 66 | 89 | **243** |
| Generatory v2 | (w module) | 219 | 630 | 795 | **1 644** |
| Gry | 36 | 36 | 10 | 15 | **97** |
| Sprawdziany powtórkowe | 1 | 0 | 0 | 0 | **1** (+ dodane ze zdjęć w danych użytkownika) |
| Fiszki startowe | 738 | 349 | 148 | 153 | **1 388** |

Moduł matematyki (`src/math_app.html`, 250 334 B): 10 działów, 69 tematów = 69 generatorów × 3 poziomy, 18 zadań Kangura, 17 ciekawostek.
Motywy: KlasaUp (domyślny po identyfikacji), Komiks, Płynne szkło, Sumi-e, Zeszyt w kratkę, Czysty × jasny/ciemny/systemowy.

## Magazyny danych (rzeczywisty odczyt kodu, nie dokumentacji)

### localStorage (web i WKWebView – osobne magazyny dla web i iOS)
| Klucz | Moduł | Kopia | Sync |
|---|---|---|---|
| `sprawdziany-v2` | core/store.ts (postępy, sesje, gry) | ✓ | ✓ (`mergeStore`) |
| `sprawdziany-memory-v2` | core/memory.ts (fiszki, FSRS, dziennik, XP) | ✓ | ✓ (`mergeMem`) |
| `sprawdziany-memory-v1` | tylko migracja → v2 | ✓ | ✓ |
| `sprawdziany-exams` | core/exams.ts (sprawdziany + prace domowe) | ✓ | ✓ |
| `sprawdziany-mytests` | core/mytests.ts (sprawdziany ze zdjęć) | ✓ | ✓ |
| `sprawdziany-plan` | content/plan.ts (plan, godziny, zajęcia, przerwa obiadowa) | ✓ | ✓ |
| `sprawdziany-lnotes` | content/plan.ts (karteczki) | ✓ | ✓ |
| `sprawdziany-custom` | core/custom.ts (własne przedmioty) | ✓ | ✓ |
| `sprawdziany-look`, `sprawdziany-mode` | themes.ts | ✓ | ✓ |
| `sprawdziany-look-ident-v1` | themes.ts (jednorazowe KlasaUp) | ✓ | lokalny |
| `sprawdziany-draft` | main.ts (wznawianie) | ✓ | lokalny |
| `sprawdziany-backup-prev` | backup.ts (Cofnij) | ✗ | lokalny |
| `sprawdziany-last-backup` | backup.ts | ✓ | lokalny |
| `sprawdziany-migrated-legacy` | store.ts | ✓ | lokalny |
| `lid4-v1` | moduł matematyki (sesje, tematy, poziomy, imię) | ✓ | ✓ |
| `school-tests-v1` | moduł matematyki (sprawdziany powtórkowe) | ✓ | ✓ |
| `kontakt-v1` | main.ts (kontakt rodzica) | ✓ | ✓ |
| `hist4-v1`, `prz4-v1`, `ang4-v1`, `subj-order-v1/v2` | dawne – tylko migracja | ✓ | ✓ |
| `klasaup-sync-auth`, `klasaup-sync-meta`, `klasaup-sync-server` | core/sync.ts (token, rev, własny serwer) | ✗ | ✗ |

### sessionStorage
`lvl4-fold-open` (zwijane sekcje, reset przy starcie), `lvl4-home-fold` (stary klucz), `klasaup-sync-note`.

### iOS natywnie (UserDefaults / pliki)
`level4.alarms.v2` (budziki), `level4.wakeup.*` (stare – migrowane), `school-archive-biometry`, powiadomienia `level4.alarm.<nr>.<dzień>`, `level4.test`; pliki `Application Support/SchoolArchive/*.paper` (wyłączone z backupu iCloud, ochrona plików).

## iOS – konfiguracja (z plików, nie z dziennika)
- Bundle ID `com.tomekkno.level4` (capacitor.config.json + kontrola w sign-adhoc.sh), nazwa „KlasaUp 4”, wersja marketingowa 0.1.0, CFBundleVersion = numer przebiegu Actions.
- Capacitor `^7.0.0` (lockfile brak – instalacja w CI), minimalny iOS 15.0 (install-native.mjs).
- Wszystkie workflowy iOS: `macos-26` + **Xcode 26.6** (wpis o Xcode 27 w dzienniku jest nieaktualny – przyczyna: crash UIScene).
- Workflowy: `LEVEL 4 iOS verification` (PR: web na Linuksie; ręcznie: build symulatora), `LEVEL 4 Ad Hoc` (ręcznie, podpisany IPA jako artefakt 7 dni), `LEVEL 4 TestFlight` (ręcznie, upload).
- Ostatni udany Ad Hoc: przebieg 46991748199 (main `905ffae`, 2026-12-02). Ostatni TestFlight: 47335928035 (main, 2026-12-04 12:37 UTC).
- Repozytorium jest **publiczne** (API: `private: false`) – artefakty Actions są dostępne dla zalogowanych użytkowników GitHub; to dotyczy też istniejącego workflowu Ad Hoc.
