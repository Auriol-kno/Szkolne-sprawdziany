# ADR 0001 – Interfejs: React (migracja ekran po ekranie), Vite jako narzędzie deweloperskie

Status: **przyjęty – decyzja właściciela 2026-12-04** (zastępuje wcześniejszą wersję „zostajemy przy modularnym TS”).

## Kontekst
Handoff §1: React + Vite jako kierunek. Pierwszy pilotaż (zwijana sekcja) pokazał koszt: React 19 + react-dom = 183 151 B (58 095 B gzip) bez zysku funkcjonalnego. Właściciel zdecydował o przepisaniu ekranów na React.

## Decyzja
- Ekrany przepisujemy na React 19 (`react`, `react-dom` 19.2.8, `v2/package-lock.json`), **ekran po ekranie**, z identycznym DOM/klasami CSS. Jeden korzeń React na `#main` (`v2/src/ui/react.tsx`: `showReact`/`hideReact`, `flushSync` – DOM gotowy zaraz po `render()`).
- Zdarzenia bez zmian: atrybuty `data-act` + jeden delegowany handler w `main.tsx`. Nieprzepisane fragmenty osadza `<Legacy html>` (element główny tworzy React, bez dodatkowego opakowania).
- Dawne funkcje `v*()` zostają do akceptacji jako wzorzec testu zgodności (`__klasaupParity` w E2E: DOM React = DOM V2 po normalizacji) – potem do usunięcia.
- Bundel produkcyjny: Bun (`build.ts`, `minify: true`, `NODE_ENV=production`) – jedna strona offline z modułem matematyki. **Vite**: serwer deweloperski (`bun run build.ts --dev-html && npx vite`) i kontrolna kompilacja w CI; w środowisku bez rejestru npm (sesje Claude) nie da się go zainstalować, dlatego nie jest wymagany do budowania produkcji.
- Typy React: lokalny shim `src/types/react-shim.d.ts` (brak @types/react bez rejestru) – do zastąpienia @types/react.

## Konsekwencje (pomiar)
- `index.html`: 1 300 733 B (V2) → 1 377 804 B (+5,9 %; gzip 405 407 → 455 465 B, +12 %) – narzut React (~200 kB) częściowo skompensowany minifikacją.
- Start (Chromium, 390×844, 11 prób, lokalnie): mediana 216 → 229 ms (+6 %, w budżecie 10 %); pomiar CI w raporcie.
- Zrzuty ekranu V2 vs V3 (zamrożony czas, te same dane): 0 różnych pikseli na przepisanych zakładkach (`tools/visual-diff.mjs`).
- Kolejność dalszej migracji: przedmiot/dział → gry → Nauka (memoryUI) → ustawienia/kalendarz → trening/sprawdzian → Math Adventure → UI modułu matematyki (obecnie ten sam kod w Shadow DOM).
