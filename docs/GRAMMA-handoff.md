# GRAMMA – przekazanie pracy (stan 2026-12-13, main, iOS 1.0.5 na TestFlight)

Dokument do wklejenia innemu asystentowi (np. ChatGPT) lub do własnej orientacji. Pełny stan i braki: `docs/GRAMMA.md`.

## Zasady nadrzędne
- Nie scalaj, nie pushuj i nie publikuj bez wyraźnego „scal” od właściciela. Pracuj na gałęzi roboczej.
- Nie deklaruj ukończenia funkcji, która nie jest zaimplementowana i sprawdzona. Nie ukrywaj nieudanych testów.
- Nie oznaczaj zadania jako zweryfikowanego przez człowieka (`human`), jeśli takiej kontroli nie było. Wszystkie obecne zadania mają status `ai`.
- Zadań nie wolno mnożyć przez duplikację ani podmianę imion. Raport musi być uczciwy, także gdy cel nie zostanie osiągnięty.
- Żadnych danych osobowych uczniów w repozytorium. Aplikacja nie pokazuje uczniowi ocen szkolnych. Kontrast WCAG AA, przyciski min. 40–44 px.
- Po każdej zmianie dopisz wpis w dzienniku w `AGENTS.md` i zaktualizuj `docs/GRAMMA.md`.
- Nie generuj odpowiedzi przez AI w trakcie rozgrywki; zadania muszą być wcześniej sprawdzone merytorycznie.

## Co jest zrobione
- Moduł GRAMMA: ekran główny (NAUKA = encyklopedia z wyszukiwarką, GRA), 5 poziomów, 15 działów (cm, prz, rz, cz, pm, ps, lb, zm, nd, cs, sk, zw, sl, fo, test = „Wielki test”), 26 lekcji, 8 typów zadań: choice, gap, fix (Detektyw), pick, map, sort, pairs, build. Opcjonalny czasomierz, brak kar.
- Silnik (`v2/src/core/gramma.ts`): walidator, sprawdzanie odpowiedzi, pudełka Leitnera (0/1/3/7/14/30 dni), XP bez podwójnego liczenia, bank błędnych, wyzwanie dnia, odznaki, reset logiczny z archiwum i podglądem (idempotentny przez opId). Zapis: klucz `sprawdziany-gramma`; wyniki idą też do `recordGame('gramma')` i `addSession`.
- Zgłoszenia: sekcja „Zgłoś błąd lub pomysł” na końcu Ustawień (`v2/src/core/report.ts`), mailto na tomek.kno@gmail.com, bez danych ucznia. Przycisk zgłoszenia przy zadaniu w grze został celowo usunięty (decyzja właściciela) – nie przywracać.
- Bank: 1599 zadań, wszystkie status `ai`, 0 zweryfikowanych przez człowieka. Minimum 1500 spełnione, cel 5000 nie (ok. 32%). „Wielki test” 126 zadań. Najcieńsze: poziom 5, działy zw, sl, fo, nd; mało pairs, sort, build, map, pick.
- Testy: `bun test` 781 pass, `tsc --noEmit` czysty, build OK; `tests/gramma-bank.test.ts` waliduje 100% banku.

## Jak dodawać zadania
Katalog `v2/content/gramma/`: generatory w `bank.ts`, partie w `extra1.ts … extra10.ts`, składane przez `extras.ts` (XCHOICE, XGAP, XFIX, XSORT, XPAIRS, XBUILD, XCASE, XPICK, XMAP jako `J(...)`). Nowa partia = nowy `extraN.ts` podpięty w `extras.ts`. Formaty wierszy (separator `|`, w polach bez `;` i `|`):
- choice: `dział|sd(@klasy)|poziom|treść z [wyróżnieniem]|opcja*;opcja;…|wyjaśnienie|typowy błąd(opc.)` (jedna gwiazdka = poprawna)
- gap: `d|sd|lvl|tekst z ___|ok1;ok2|wyjaśnienie`
- fix: `d|sd|lvl|zdanie z *błędnym* wyrazem|poprawna;błędna;błędna|wyjaśnienie` (pierwsza poprawna, różna od błędnego wyrazu)
- sort: `d|sd|lvl|polecenie|kat1;kat2|element:nrKat;…|wyjaśnienie`
- pairs: `d|sd|lvl|polecenie|lewa=prawa;…|` (prawe strony różne)
- build: `d|sd|lvl|cząstki;średnikiem|błędne;cząstki|znak końcowy|pierwszy wyraz(opc.)`
- case: `lvl|tekst z [wyrazem]|nr przypadku 0–6|wyjaśnienie`
- pick: `lvl|cel|Słowo/kod …`; map: `lvl|cząstka:kod …` (kody: pod orz przyd dop ok)

Poprawne `sd`: cm rozp,odm,kont; prz pyt,kont,formy,temat; rz rodz,wl,zyw,konk; cz os,czas,tryb,asp,str,nieos,im; pm rozp,stop; ps rozp,stop,pp; lb rodz,form; zm rodz,zast,form; nd pi,sp,pt,wy; cs po,przyd,dop,ok,mapa; sk typ,zl,rown,przek; zw typ,nad; sl rodz,bud,zloz; fo gl,syl,dzw,upod; test mix.

Po każdej partii: `npx tsc --noEmit`, `bun test` (całość), `bun run build.ts`. Każde zadanie musi mieć jedną jednoznaczną poprawną odpowiedź (uwaga na głoski vs litery, formy rzadkie, sporne przypadki).

## Do dokończenia
1. Rozbudowa banku w stronę 5000 bez powielania: najpierw poziom 5 i cienkie działy, potem więcej typów pairs, sort, build, map, pick.
2. Niezależna weryfikacja merytoryczna (najlepiej polonista/nauczyciel); dopiero po realnej kontroli status `human`. Raport: poprawne / odrzucone / do sprawdzenia.
3. Prawdziwa ochrona resetów zgodą rodzica (np. PIN rodzica) – obecnie tylko ekran potwierdzenia.
4. Reset pozostałych gier (Math Lab, Konstelacja, Math Adventure) z jednego miejsca.
5. Osobny widok w panelu rodzica (czas, dokładność per mechanika, działy do powtórki).
6. Dostępność: test czytnikiem ekranu; kontrast wyłączonego przycisku „Sprawdź” w trybie jasnym.
7. Naprawa/ustalenie przyczyny zawieszania `tools/e2e.mjs` w sandboxie; weryfikacja na prawdziwym urządzeniu.
8. Opcjonalnie wysyłka zgłoszeń bez klienta poczty (np. Supabase) – tylko za zgodą właściciela.
9. Osobna lekcja dla „Wielkiego testu” (obecnie mapowany na „cm-mapa”).

## TestFlight
Workflow `.github/workflows/level4-testflight.yml` (ręczny, środowisko `testflight`). Przed każdą wysyłką podnieś numer w `ios-app/VERSION` (obecnie 1.0.5; Apple odrzuca wersję niewyższą od zatwierdzonej – błąd 90062). Jednorazowy błąd pobierania CocoaPods (cdn.cocoapods.org) ustąpił po ponowieniu. Wysyłaj tylko po zgodzie właściciela.
