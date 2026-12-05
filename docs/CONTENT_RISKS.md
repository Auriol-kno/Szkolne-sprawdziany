# Ryzyka treści, licencji i prywatności przed publikacją (V3, 2026-12-04)

Lista do decyzji właściciela. **W migracji V3 niczego z tej listy nie usunięto** (handoff §2) – poprawiono tylko widoczne odwołania do stron materiałów, zgodnie z wcześniejszą decyzją rodzica.

## Prawa autorskie / pochodzenie treści
| # | Ryzyko | Gdzie | Uwagi / możliwe działanie |
|---|---|---|---|
| 1 | Zadania, klucze i podziały działów opracowane na podstawie materiałów szkolnych (zakres, kolejność, część poleceń i odpowiedzi) | `v2/content/{hist,przyroda,english}/data.js`, `v2/content/math/engine.js`, `v2/content/memory.ts` | Usunięcie wzmianek o źródłach nie zmienia statusu prawnego. Repo jest **publiczne**, a `index.html` na GitHub Pages zawiera całą treść. Do rozważenia: repo prywatne + Pages tylko z buildu, przegląd zadań przepisanych zbyt blisko oryginału, konsultacja prawna przed App Store. |
| 2 | Pytania odwołujące się do ilustracji/map, których nie ma w aplikacji („Mapa z zadania 6: litery A–D”, „Odpowiedź z mapy”, „Zadanie przy zdjęciu”, fragment „Odysei”) | `v2/content/hist/data.js` (ok. 8 zadań) | Uczeń nie widzi mapy – zadanie może być nierozwiązywalne bez materiału. Do przepisania na samodzielne lub do dodania własnej, prostej mapy SVG. |
| 3 | ~~Zadania „Wzorowane na: Kangur 2024/2025, zad. N (Écolier)”~~ **Załatwione 2026-12-05:** dział nazywa się „Łamigłówki konkursowe”, bez dopisków źródeł i nazwy konkursu; zadania to własne sformułowania z losowanymi liczbami (identyfikatory `k`/`kang` bez zmian – postępy zostają) | `v2/content/math/engine.js`, `ui.jsx`, `content/math/index.ts` | Została jedna ciekawostka opisująca sam konkurs (fakt ogólny). |
| 4 | Ciekawostki matematyczne (np. dawne miary, metoda indyjska) | `engine.js` `FUN` | Fakty ogólne – niskie ryzyko; etykiety stron zastąpiono tematami. |
| 5 | Fiszki startowe (1 388) – słówka i fakty z działów | `v2/content/memory.ts` | Fakty i słownictwo – niskie ryzyko; zestaw/układ może być pochodny. |
| 6 | Czcionki Google Fonts (Baloo 2, Nunito, Caveat, Fredoka, Inter, Bangers) z CDN | `build.ts`, `themes.ts` | Licencja OFL – można osadzić lokalnie; obecnie bez sieci działa fallback systemowy. |

## Prywatność
| # | Ryzyko | Gdzie | Uwagi |
|---|---|---|---|
| 7 | Imię ucznia jako domyślna nazwa w kodzie publicznym | `store.ts` `blank()`, `main.ts` (domyślne imię), `src/math_app.html` `blank()` i pole imienia | Zgoda rodzica obejmowała plan lekcji (bez nauczycieli). Zmiana domyślnej wartości na neutralną nie zmieni zapisanego imienia na telefonie – do decyzji. |
| 8 | Imię w treści zadań (lista imion w zadaniach, „Franek przeszedł…”, przykład w angielskim) | `engine.js`, `przyroda/data.js`, `english/data.js` | Popularne imię w puli imion – niskie ryzyko, ale łączy się z #7. |
| 9 | Artefakt Ad Hoc IPA w publicznym repo | workflow `LEVEL 4 Ad Hoc` (istniejący) | Artefakty publicznego repo może pobrać każdy zalogowany użytkownik GitHub przez 7 dni; profil Ad Hoc zawiera identyfikatory urządzeń. Instalacja działa tylko na zarejestrowanych urządzeniach. Do rozważenia: repo prywatne albo szyfrowanie artefaktu. |
| 10 | Klucz publishable Supabase w kodzie | `v2/src/core/sync.ts` | Jawny z założenia; bezpieczeństwo zależy od RLS (`supabase/schema.sql`). Klucza service-role w kodzie nie ma (sprawdzone). |
