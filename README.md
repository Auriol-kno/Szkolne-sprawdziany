# LEVEL 4

Aplikacja do nauki dla klasy 4: Matematyka, Angielski, Historia, Przyroda.

## Adresy

- Aplikacja: https://auriol-kno.github.io/Szkolne-sprawdziany/ (źródła w `v2/`)

Szczegóły dla programistów i AI: [AGENTS.md](AGENTS.md).

## Budowa

Przedmiot → dział (sprawdzian) → lekcja (kartkówka) → umiejętność. TypeScript, jeden silnik, testy. Matematyka – na razie osobny moduł w ramce (`src/math_app.html`), sprawdziany z klasy natywnie. Poprzednia wersja aplikacji została usunięta 30.11.2026 (`/stara/` przekierowuje na główny adres).

## Jak dodać treść

- **Nowe zadania / lekcja**: `v2/content/<przedmiot>/data.js` – `TOPICS` (umiejętności, `ch` = numer lekcji), `CHAPTERS` (lekcje), `B` (generatory wg poziomu 1–3).
- **Podział na działy**: `v2/content/index.ts` – które lekcje należą do którego działu.
- **Sprawdzian ze zdjęcia (bez programowania)**: w aplikacji ⚙️ Ustawienia → „Sprawdzian ze zdjęcia” – zdjęcia idą do AI z gotowym poleceniem, odpowiedź (JSON) wkleja się z powrotem; powstaje czysty arkusz do druku, 5 wariantów i klucz.
- **Sprawdzian z klasy (na stałe w kodzie)**: nowy plik w `v2/content/<przedmiot>/sprawdziany/` (wzór: `math/sprawdziany/systemy-zapisywania-liczb-2026-11-23.ts`) i dopisanie go do działu (`schoolTests`).

## Budowanie i testy

```sh
cd v2 && bun run build.ts && bun test && tsc --noEmit   # aplikacja -> index.html
```

`src/math_app.html` – moduł matematyki.

## iOS

[Integracja Capacitor](ios-app/README.md).
