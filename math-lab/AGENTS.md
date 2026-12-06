# Math Lab — wymagania integracji KlasaUP 4

Wymaganie właściciela: Math Lab ma działać zgodnie z architekturą i sposobem działania całej KlasaUP 4. Osobna domena Vercel służy wyłącznie eksperymentom. Nie scalać do main, nie publikować iOS/Android bez zgody właściciela.

## Przed każdą zmianą
Przeczytaj główny AGENTS.md, aktualne docs/ARCHITECTURE.md i odpowiednie źródła najnowszej gałęzi main. Porównaj Math Adventure, nawigację Nauka, Akademię pamięci, motywy, punktację i interfejsy zapisu. Nie zakładaj zgodności na podstawie samej nazwy API.

## Architektura docelowa
- React/TypeScript zgodnie z V3; silnik ćwiczeń niezależny od DOM, UI i adapterów platformy. Obecny samodzielny HTML/JS to prototyp, nie architektura docelowa.
- Współdziel istniejące komponenty i motywy (`v2/src/themes.ts`), tryby jasny/ciemny/systemowy, kontrast, nawigację i zachowanie Wstecz. Math Lab docelowo obok Math Adventure w zakładce Nauka.
- Wykorzystaj istniejące FSRS-5 i Akademię pamięci (`core/fsrs.ts`, `core/memory.ts`), po weryfikacji API; nie dubluj kart ani historii powtórek. Rozróżniaj odpowiedzi wspomagane od samodzielnego przypominania; nie uznawaj pojedynczej odpowiedzi za trwałe opanowanie.
- Uzgodnij punktację z istniejącym modelem store/games/adventure, bez dublowania nagród ani arbitralnej zmiany znaczenia XP/SP.
- W kodzie v2 korzystaj wyłącznie z StoragePort `kv` (`infra/storage.ts`), nie z bezpośredniego localStorage. Dane eksperymentu na osobnej domenie pozostają izolowane; adapter testowy nie może zapisywać danych produkcyjnego profilu. Migracja postępów testowych wymaga jawnego importu i deduplikacji; przeglądarki izolują domeny.
- Docelowo uwzględnij backup, wersjonowanie schematu, synchronizację Supabase i rozwiązywanie konfliktów zgodnie z istniejącymi regułami; bez nowego konta, backendu, AI ani sekretów po stronie klienta. Offline, WWW, iOS i Android.
- Nie edytuj ręcznie generowanego głównego index.html. Nie usuwaj istniejących funkcji ani danych.

## Nauka
Zakres 1–10, 55 nieuporządkowanych par i trening obu kolejności. Modele graficzne, strategie obliczeń, skojarzenia, samodzielne przypominanie, rozłożone powtórki, natychmiastowa korekta. Brak przymusowego limitu czasu i kar za niewiedzę. Mechanika wynalazków nie może zasłaniać celu nauki. Bez dodatkowych fiszek audio.

## Warunki akceptacji przed integracją
Testy jednostkowe silnika i harmonogramu, testy wszystkich wyników, obie kolejności, deduplikacja, zapis i odczyt, import/eksport, migracje i konflikty, offline, responsywność i dostępność; testy kontrastu istniejących motywów, Chromium/WebKit, regresje Math Adventure, Akademii pamięci, planu i kalendarza. Uruchom istniejący build/test/tsc według głównego AGENTS.md. Zaktualizuj dokumentację przekazania dla Claude. Dopiero po akceptacji użytkownika PR i osobna decyzja o wydaniu mobilnym.
