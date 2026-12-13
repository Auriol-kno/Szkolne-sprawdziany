# GRAMMA – moduł gramatyki polskiej (stan na 2026-12-13, gałąź `feature/gramma-polish-language`, NIE scalone, NIE na TestFlight)

## Co jest
- **Treść** (`v2/content/gramma/`): `types.ts` (schemat), `dzialy.ts` (15 działów, 5 poziomów, słownik analizy), `lessons.ts` (26 lekcji, 11 elementów każda), `bank.ts` (zadania, generowane leniwie przez `getBank()`).
- **Silnik** (`v2/src/core/gramma.ts`): walidator struktury, sprawdzanie odpowiedzi (szyk swobodny w konstruktorze), powtórki w pudełkach Leitnera, XP bez podwójnego liczenia, opanowanie ≠ XP, dobór bez powtórzeń, wyzwanie dnia, odznaki, reset logiczny z archiwum (idempotentny po `opId`).
- **Interfejs** (`v2/src/gramma.tsx`): ekran główny (NAUKA / GRA), encyklopedia z wyszukiwarką, lekcje, wybór poziomu i działu, 8 typów zadań rozwiązywanych dotykiem, podsumowanie, statystyki mechanik, reset z podglądem skutków, czasomierz opcjonalny.
- **Zgłoszenia** (`v2/src/core/report.ts` + sekcja „Zgłoś błąd lub pomysł” na końcu Ustawień): błąd aplikacji / błąd w zadaniu / pomysł → gotowa wiadomość e-mail (bez imienia ucznia i wyników). Zadanie zgłoszone z gry znika z puli.
- Zapis: klucz `sprawdziany-gramma` (kopia zapasowa i synchronizacja rodziny działają bez zmian). Wyniki sesji trafiają też do `recordGame('gramma')` i `addSession` (przedmiot „polski”), więc widać je w statystykach gier i raporcie dla rodzica.

## Stan zadań (uczciwie)
| | |
|---|---|
| Zadań w banku | **525** (minimum na pierwsze wydanie: 1500, cel: 5000) |
| Zweryfikowane przez człowieka | **0** – wszystkie mają status `ai` (sprawdzone przez AI, do kontroli polonisty) |
| Dział „Wielki test” | **0 zadań** |
| Poziomy 1–5 | 89 / 137 / 139 / 106 / 54 |
| Typy | choice 284, pick 79, gap 49, fix 34, build 24, map 23, sort 17, pairs 15 |
| Działy | cm 104, prz 110, cz 71, cs 46, zm 30, pm 27, lb 25, fo 21, rz 19, sk 19, ps 16, nd 13, zw 13, sl 11 |

## Czego jeszcze NIE ma (nie deklarujemy jako zrobione)
1. Bank poniżej minimum 1500; brak kontroli polonisty; drugie, niezależne sprawdzenie merytoryczne nie zostało przeprowadzone.
2. **Ochrona resetu zgodą rodzica**: jest ekran potwierdzenia z podglądem skutków, ale brak prawdziwej blokady (aplikacja nie ma PIN-u; rola rodzica istnieje tylko w synchronizacji). Do ustalenia z właścicielem.
3. Reset innych gier (Math Lab, Konstelacja, Math Adventure) z jednego miejsca – nie dodany.
4. Panel rodzica: wyniki GRAMMA wchodzą do wspólnych statystyk, ale nie ma osobnego widoku z czasem i dokładnością per mechanika (są w ekranie „Statystyki i reset” modułu).
5. Wysyłka zgłoszeń to `mailto:` – użytkownik musi nacisnąć „Wyślij” w poczcie; adres docelowy to e-mail rodzica z urządzenia albo wpisany ręcznie (stała `REPORT_TO` w `core/report.ts` jest pusta).
6. E2E (`tools/e2e.mjs`) zawiesza się w środowisku sandboxowym – nie uruchomiony do końca. Zamiast tego własny test dymny w Chromium (ciemny i jasny tryb): wejście do GRAMMA, lekcja, sesja, podsumowanie, formularz zgłoszeń, zero błędów JS.
7. Brak testów dostępności czytnikiem ekranu; kontrola kontrastu własnych klas `.gr-*` tylko wzrokowa (test `contrast.test.ts` dotyczy motywów).

## Testy (2026-12-13)
`bun test` – 771 + 14 nowych przechodzi, `tsc --noEmit` czysty, `bun run build.ts` OK. Nowe: `tests/report.test.ts`, `tests/gramma-bank.test.ts`, `tests/gramma-engine.test.ts`.

## Jak dodać zadania
Dopisz wiersze w `bank.ts` (generatory `pickTasks`, `caseTasks`, `gapTasks`, `fixTasks`, `choiceTasks`, `sortTasks`, `pairTasks`, `buildTasks`, `mapTasks`); status `ai` tylko po sprawdzeniu, `human` wyłącznie po prawdziwej kontroli polonisty. `tests/gramma-bank.test.ts` waliduje 100% banku.
