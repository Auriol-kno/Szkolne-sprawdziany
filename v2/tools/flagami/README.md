# Flagami • web 0.2 • 50 krajów

Otwórz `dist/Flagami_50.html` w nowoczesnej przeglądarce z obsługą JavaScript. Wszystkie zasoby znajdują się w tym pliku. Zapis przy otwieraniu lokalnego pliku zależy od przeglądarki. Do stałych testów można uruchomić `python3 -m http.server 8080 --directory dist --bind 127.0.0.1` i wejść na `http://127.0.0.1:8080/Flagami_50.html`. Podgląd załącznika na telefonie może nie wykonywać JavaScript.

Dla osoby wdrażającej przeznaczony jest plik `CLAUDE_Flagami.md`. Gra nie jest jeszcze opublikowana w KlasaUP 4.

## Jak grać

1. Wybierz etap. „Poznaj kraje” pozwala przejrzeć karty bez limitu czasu przed pojedynkiem.
2. Zaczynasz Ty. Odkrywaj po dwie karty. Para daje 1 punkt i kolejny ruch. Przy pomyłce kolejka przechodzi na drugą stronę. Komputer Aero korzysta z pamięci ostatnich odsłonięć. Nie zna zawartości zakrytych pól, których jeszcze nie widział.
3. Po zebraniu wszystkich par zobaczysz pięć kart ze stolicami, mapami i ciekawostkami. Wejdą do albumu. Przełączaj widok regionu i świata. Każdy etap ma pięć krajów do nauki. Pierwszą planszę uzupełnia szósta para z Francją, którą poznasz na etapie drugim. Na dalszych planszach wracają losowe kraje z wcześniejszych etapów.
4. Odpowiedz na 5 pytań, po jednym dla każdego omawianego kraju. Są 3 odpowiedzi do wyboru. Prawidłowa daje 2 punkty, błąd lub przekroczenie czasu daje 0. Aero losuje odpowiedź na początku każdego pytania zgodnie z trudnością. Po odpowiedzi porównaj wyniki i przeczytaj wyjaśnienie. Zegar nie odmierza czasu podczas lektury. Pauza i przejście do tła zatrzymują quiz.
5. O pojedynku decyduje suma punktów. Karta końcowa pokazuje ostatnią parę zwycięzcy, przy remisie Twoją. Jeśli zwycięzca nie zdobył pary, pokazujemy ostatnią parę drugiego gracza z podpisem właściciela. **3/5 w quizie** zalicza poziom niezależnie od wyniku pojedynku. Nie tracisz odblokowanych etapów. Po czterech ukończonych podejściach do danego poziomu zobaczysz wszystkie jego 20 pytań.

| Etap | Kraje do nauki | Pary | Sekundy na pytanie | Pamięć Aero w kartach | Szansa poprawnej odpowiedzi Aero |
|---|---|---:|---:|---:|---:|
| 1 | Polska, Japonia, Szwecja, Włochy, Czechy | 6 | 30 | 2 | 28% |
| 2 | Francja, Niemcy, Hiszpania, Wielka Brytania, Portugalia | 6 | 28 | 3 | 35% |
| 3 | Norwegia, Dania, Finlandia, Islandia, Irlandia | 6 | 26 | 4 | 40% |
| 4 | Austria, Szwajcaria, Węgry, Słowacja, Chorwacja | 8 | 24 | 4 | 45% |
| 5 | Grecja, Bułgaria, Rumunia, Litwa, Estonia | 8 | 22 | 5 | 50% |
| 6 | Chiny, Indie, Korea Południowa, Tajlandia, Wietnam | 8 | 20 | 6 | 55% |
| 7 | Egipt, Maroko, Kenia, Tanzania, Tunezja | 8 | 18 | 7 | 60% |
| 8 | Kanada, Stany Zjednoczone, Meksyk, Kuba, Kostaryka | 10 | 16 | 8 | 65% |
| 9 | Brazylia, Argentyna, Peru, Chile, Kolumbia | 10 | 14 | 9 | 70% |
| 10 | Australia, Nowa Zelandia, Nepal, Kambodża, Mongolia | 10 | 12 | 10 | 78% |

## Kod i testy

- `src/engine.js` zawiera reguły i parametry, `src/game.js` odpowiada za interfejs, czas, zapis i mapy, a `src/style.css` za wygląd. Pytania mają stałe identyfikatory, np. `jp-fact`. Cztery rodzaje obejmują rozpoznanie flagi, stolicę, kraj na podstawie stolicy i ciekawostkę.
- `src/countries.json`, `src/questions.json`, `src/atlas.json` są gotowe do użycia. Zmiany treści wprowadzaj w `countries.txt` (kraj, stolica, ID UNESCO, fakt, pytanie, odpowiedź, dwa błędne warianty, rozdzielone znakiem |), `codes` i `flag-descriptions.txt`. Zachowaj kolejność istniejących kodów. Zmiany zapisu wymagają zgodnej migracji.
- Z katalogu pakietu uruchom `python3 tools/build.py` (Python 3.10+). Powstają samodzielny HTML i `dist/payload.ts` dla adaptera React. Nie trzeba pobierać map. Tylko przy ponownym generowaniu danych uruchom wcześniej `python3 tools/data.py /ścieżka/do/rozpakowanego/ne_50m_admin_0_countries` z bibliotekami pyshp 2.3.1 i shapely 2.1.2.
- `node tests/engine.cjs` symuluje 1000 rozdań i sprawdza pytania, punktację, pamięć oraz odblokowywanie. `CHROME=/ścieżka/do/chromium python3 tests/smoke.py` wymaga Playwright dla Pythona. Test przyspiesza animacje tury, dobiera znane pary i przechodzi 10 etapów. Sprawdza też ruch Aero, pauzę, upływ czasu, mapy, ponowne wczytanie, błędny zapis, brak połączeń HTTP i szerokości 320, 390, 844 i 1024 px. `tests/look.py` tworzy pomocnicze zrzuty ekranów.
- Test adaptera w `tests/host` wymaga oddzielnego katalogu z React, React DOM, esbuild i źródłami hosta. Skopiuj tam zawartość `tests/host`, pliki hosta `src/playGate.tsx`, `src/core/playTime.ts`, `src/infra/storage.ts` i moduł do `src/flagami` według instrukcji. Uruchom `npx esbuild harness.tsx --bundle --outfile=test.js --jsx=automatic --minify` i `CHROME=/ścieżka/do/chromium python3 host.py`.
- Testy silnika, przeglądarki i odrębnego komponentu React przeszły. Pełny build repozytorium, Safari, kontrola profili w docelowej aplikacji i testy z dziećmi pozostają do wykonania. Trudność jest punktem wyjścia do prób z graczami w wieku 9–15 lat.
- Samodzielna gra zapisuje lokalnie `flagami.web.v2`. Przy pierwszym starcie próbuje odczytać identyfikatory krajów albumu ze starego `flagami-v1` w pamięci tego samego origin. Nie usuwa starego klucza. W ramce korzysta z aktywnego magazynu hosta bez importu obcych profili. Automatyczna synchronizacja między urządzeniami nie jest częścią pakietu.
