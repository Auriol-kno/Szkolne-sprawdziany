# GRAMMA – moduł gramatyki polskiej (stan na 2026-12-13, gałąź `feature/gramma-polish-language`, NIE scalone, NIE na TestFlight)

## Co jest
- **Treść** (`v2/content/gramma/`): `types.ts` (schemat), `dzialy.ts` (15 działów, 5 poziomów, słownik analizy), `lessons.ts` (26 lekcji, 11 elementów każda), `bank.ts` (generatory) oraz `extras.ts` + `extra1…extra10.ts` (dodatkowe partie zadań, dopisywane wierszami), całość składana leniwie przez `getBank()`.
- **Silnik** (`v2/src/core/gramma.ts`): walidator struktury, sprawdzanie odpowiedzi (szyk swobodny w konstruktorze), powtórki w pudełkach Leitnera, XP bez podwójnego liczenia, opanowanie ≠ XP, dobór bez powtórzeń, wyzwanie dnia, odznaki, reset logiczny z archiwum (idempotentny po `opId`).
- **Interfejs** (`v2/src/gramma.tsx`): ekran główny (NAUKA / GRA), encyklopedia z wyszukiwarką, lekcje, wybór poziomu i działu, 8 typów zadań rozwiązywanych dotykiem, podsumowanie, statystyki mechanik, reset z podglądem skutków, czasomierz opcjonalny.
- **Zgłoszenia** (`v2/src/core/report.ts` + sekcja „Zgłoś błąd lub pomysł” na końcu Ustawień): błąd aplikacji / błąd w zadaniu / pomysł → gotowa wiadomość e-mail (bez imienia ucznia i wyników). Przycisku „Zgłoś błąd w zadaniu” przy zadaniu w grze NIE ma (zrezygnowano); błąd w zadaniu zgłasza się z Ustawień.
- Zapis: klucz `sprawdziany-gramma` (kopia zapasowa i synchronizacja rodziny działają bez zmian). Wyniki sesji trafiają też do `recordGame('gramma')` i `addSession` (przedmiot „polski”), więc widać je w statystykach gier i raporcie dla rodzica.

## Stan zadań (uczciwie)
| | |
|---|---|
| Zadań w banku | **1599** (minimum na pierwsze wydanie: 1500 – spełnione; cel: 5000 – NIE osiągnięty, ok. 32%) |
| Zweryfikowane przez człowieka | **0** – wszystkie mają status `ai` (sprawdzone przez AI, do kontroli polonisty) |
| Dział „Wielki test” | **126 zadań** (mieszane, wszystkie poziomy) |
| Poziomy 1–5 | 239 / 421 / 466 / 286 / 113 |
| Typy | choice 1003, gap 198, fix 97, pick 79, map 42, sort 39, build 38, pairs 29 |
| Działy | prz 284, cz 166, cm 152, test 126, cs 114, zm 94, lb 80, ps 75, pm 74, rz 72, sk 68, nd 68, fo 65, zw 45, sl 42 |

Zadania nie są powielane (test sprawdza duplikaty treści i identyfikatorów), ale różnorodność jest nierówna: najwięcej jest wyboru jednokrotnego, mało zadań typu para, sortowanie i konstruktor, a poziom 5 i działy zw, sl, fo, nd są cienkie. „Komplet” w sensie celu 5000 zadań to jeszcze dużo pracy.

Weryfikacja: każde zadanie przeszło walidator struktury i przegląd AI (część pozycji niejednoznacznych usunięto lub przepisano w trakcie). To NIE jest kontrola polonisty ani nauczyciela. Podsumowanie: 1599 sprawdzonych strukturalnie i przeglądem AI, 0 zatwierdzonych przez człowieka; odrzucone w przeglądzie: kilkadziesiąt pozycji (niejednoznaczne lub błędne), bez rejestru poszczególnych odrzuceń.

## Czego jeszcze NIE ma (nie deklarujemy jako zrobione)
1. Bank osiągnął minimum 1500, ale nie cel 5000; brak kontroli polonisty; drugie, niezależne sprawdzenie merytoryczne nie zostało przeprowadzone.
2. **Ochrona resetu zgodą rodzica**: jest ekran potwierdzenia z podglądem skutków, ale brak prawdziwej blokady (aplikacja nie ma PIN-u; rola rodzica istnieje tylko w synchronizacji). Do ustalenia z właścicielem.
3. Reset innych gier (Math Lab, Konstelacja, Math Adventure) z jednego miejsca – nie dodany.
4. Panel rodzica: wyniki GRAMMA wchodzą do wspólnych statystyk, ale nie ma osobnego widoku z czasem i dokładnością per mechanika (są w ekranie „Statystyki i reset” modułu).
5. Wysyłka zgłoszeń to `mailto:` – użytkownik musi nacisnąć „Wyślij” w poczcie; adres docelowy to e-mail rodzica z urządzenia albo wpisany ręcznie (stała `REPORT_TO` w `core/report.ts` = tomek.kno@gmail.com, więc zgłoszenia idą na ten adres).
6. E2E (`tools/e2e.mjs`) zawiesza się w środowisku sandboxowym – nie uruchomiony do końca. Zamiast tego własny test dymny w Chromium (ciemny i jasny tryb): wejście do GRAMMA, lekcja, sesja, podsumowanie, formularz zgłoszeń, zero błędów JS.
7. Brak testów dostępności czytnikiem ekranu; kontrola kontrastu własnych klas `.gr-*` tylko wzrokowa (test `contrast.test.ts` dotyczy motywów).

## Testy (2026-12-13)
`bun test` – 781 testów przechodzi (24 pliki), `tsc --noEmit` czysty, `bun run build.ts` OK. Nowe: `tests/report.test.ts`, `tests/gramma-bank.test.ts`, `tests/gramma-engine.test.ts`.

## Jak dodać zadania
Dopisz wiersze w `bank.ts` (generatory `pickTasks`, `caseTasks`, `gapTasks`, `fixTasks`, `choiceTasks`, `sortTasks`, `pairTasks`, `buildTasks`, `mapTasks`); status `ai` tylko po sprawdzeniu, `human` wyłącznie po prawdziwej kontroli polonisty. `tests/gramma-bank.test.ts` waliduje 100% banku.
