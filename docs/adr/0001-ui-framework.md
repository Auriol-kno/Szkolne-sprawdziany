# ADR 0001 – Interfejs: zostajemy przy modularnym TypeScript (bez React/Vite na teraz)

Status: przyjęty (V3, 2026-12-04). Rewizja: przy przepisywaniu dużego ekranu albo gdy pojawi się realny problem utrzymania.

## Kontekst
Handoff §1 wskazuje React + Vite jako *preferowany kierunek po małym pilotażu*, nie obowiązek. V2: ~4 tys. linii TS, zero zależności npm, build Bun 0,1 s, jedna samodzielna strona działająca offline (GitHub Pages i Capacitor), start w Chromium: mediana 200 ms (390×844).

## Pilotaż (pomiar)
Izolowany komponent „zwijana sekcja” (details + zapis stanu w sessionStorage, jak `foldSec`) zbudowany Bunem:
- wersja TS (obecna): 482 B (321 B gzip);
- wersja React 19 + react-dom/client (minify): **183 151 B** (58 095 B gzip) dodatkowego kodu przed pierwszym renderem, czyli ok. +14 % rozmiaru całego `index.html` i dodatkowe parsowanie JS przy każdym starcie.
- zachowanie (dotyk, klawiatura) identyczne w obu – zysk funkcjonalny zerowy.
Szczegóły i skrypt: `v2/tools/pilot-react.ts` (wynik w `docs/V3_RELEASE_REPORT.md`).

## Decyzja
Nie wprowadzamy React/Vite w tej migracji. Powody: brak poprawy utrzymania dla małego komponentu, wyraźny koszt startu i rozmiaru (cel „nie gorzej niż V2”), wymóg budowania offline bez rejestru npm, ryzyko dwóch rendererów w jednym DOM. Modularność osiągamy granicami (StoragePort, silnik matematyki bez DOM, domain bez UI) i testami.

## Konsekwencje
- Etap D (migracja ekranów na React) nie jest wykonywany; ekrany zostają w `main.ts`/`memoryUI.ts`. Dalszy podział `main.ts` na pliki `features/*` – stopniowo, po jednym widoku z testem E2E.
- Jeśli w przyszłości React: osobny punkt montowania poza `#main`, adapter do `kv`, budżet: +10 % rozmiaru/startu = ostrzeżenie.
