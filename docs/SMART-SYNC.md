# L4-110 · KlasaUp 4 Smart Sync

Stan prac 17 grudnia 2026 r. [PR #37](https://github.com/Auriol-kno/Szkolne-sprawdziany/pull/37) jest roboczy. Bazą jest PR #36, 1.0.18, c8df742169ac76176ef0860671f8b6e47925d68a. Celem jest 1.1.0. Numer podpisanego buildu nada workflow TestFlight.

## Przekazanie dla Claude

- Kod źródłowy jest w v2. Wygeneruj app/index.html przez bun run build.ts. Plik strony publicznej w katalogu głównym pozostaje niezależny.
- src/boot.ts wykrywa pusty magazyn przed migracją. Wybór języka w klasaup-language jest lokalny. src/i18n.ts udostępnia funkcje ui dla kluczy katalogu i t dla par tekstów. Korzystaj z istniejących ID, nie tłumacz kluczy danych i nie zapisuj przetłumaczonych nazw jako identyfikatorów. Polski i angielski korzystają z tych samych wyników.
- Przed wydaniem sprawdź teksty dynamiczne i starsze szablony HTML, nazwy działów, powiadomienia i natywne widoki Swift. Rozbuduj tłumaczenia banków content, osadzonej matematyki oraz app/chrono. GRAMMA uczy polskiego. Zachowaj polskie przykłady, odmianę i odpowiedzi. Porównaj znaczenie, kolejność i klucze odpowiedzi pytań historycznych. Nie oznaczaj całego materiału jako zweryfikowanego na podstawie testów struktury.
- Widok angielski strony startowej ma etykiety tekstowe, bo grafiki PL zawierają napisy. Potrzebne jest dopasowanie wyglądu do wersji polskiej. Sprawdź również, która grafika zawiera napis „Poćwicz fiszki”. W kodzie powiększono ikonę skrótu powtórek i symbol na panelu fiszek.
- Panel limitów korzysta z istniejących komponentów GRAMMA i ParentConfirm. Wejście z Ustawień zastępuje przycisk w Postępach. Weryfikacja hasła dla zmiany limitu wymaga połączenia z kontem rodziny. Nie migruj kluczy *-minutes ani *-spent.

## Format i prywatność

KU1 to prefiks KU1: i Base64 z JSON UTF-8 skompresowanym zlib. Walidator przyjmuje wyłącznie wersję 1, klasę, dziesięć par godzin, do 50 lekcji i 20 zajęć wspólnych. Dzień 0 oznacza poniedziałek. Numer lekcji 0–9 wskazuje dzwonek. Standardowe przedmioty używają stałych ID. Nazwy własne mają prefiks ~ i wymagają osobnego zaznaczenia przy eksporcie. Osobne zajęcia wspólne wprowadza się w formularzu eksportu. Po imporcie trafiają do karteczek i nie są samoczynnie wysyłane dalej.

Generator z core/qr.ts stosuje korekcję M do wersji 20. Po przekroczeniu pojemności udostępniany jest plik .ku1.txt z tym samym ładunkiem. Limit pliku wynosi 24 000 bajtów, limit rozwiniętej treści jest mniejszy niż 16 KiB. Suma Adler-32 wykrywa uszkodzenia. Nie uwierzytelnia źródła. Kod jest jawny. Przed wysłaniem sprawdź nazwy, sale i zajęcia, bo pola swobodnego tekstu mogą zawierać dane wpisane ręcznie.

core/classPlan.ts sprawdza duplikaty, zakresy, wersję, rozmiar i nieaktualny podgląd. Nie eksportuje nauczycieli, profilu, prywatnych karteczek, postępów ani danych konta. Import zastępuje tygodniowy plan i dzwonki. Zachowuje wpisy prywatne i nauczycieli pasujących do tych samych przedmiotów, dni i godzin lekcyjnych. Lokalna kopia klasaup-class-backup pozwala cofnąć ostatnią zmianę do czasu kolejnej edycji. Nie usuwa nowych definicji przedmiotów. Historia klasaup-class-history zawiera do 20 znaczników czasu. Istniejące mechanizmy synchronizacji rodzinnej nadal obejmują zapisany plan użytkownika.

## Testy i wydanie

W katalogu v2 uruchom npm ci, bun run build.ts, bun test, tsc --noEmit i bun run tools/audit-i18n.ts --strict. Kontrola kluczy obejmuje katalog. Audyt heurystyczny wskazuje również starsze wzorce testowe i nie wykrywa wszystkich tekstów generowanych. Tryb strict ma nadal zgłaszać zaległości.

Testy Playwright wymagają Chromium i zmiennej CHROMIUM_PATH. Uruchom node tools/smart-e2e.cjs, node tools/gramma-e2e.mjs, node tools/premium.cjs i node tools/e2e.mjs --root .. --widths 320,390,768. Test OCR podstawia wynik Apple Vision. Potwierdź na iPhonie i iPadzie odmowę uprawnień, zdjęcie papierowego planu, zrzut z dziennika, odczyt QR aparatem, import z biblioteki, zapis w Zdjęciach i arkusz udostępniania. Sprawdź także VoiceOver, orientacje, rozmiar tekstu i płynność gier.

Przy PR workflow LEVEL 4 iOS verification wykonuje tylko job web. Pełny build iOS wymaga workflow_dispatch. Przed scaleniem porównaj HEAD z main i potwierdź testy. Workflow TestFlight ma wyjątek push przypisany do 1.0.18. Dla 1.1.0 po aktualizacji ios-app/VERSION uruchom ręcznie LEVEL 4 TestFlight na main. Sprawdź upload IPA, potem przetworzenie w App Store Connect. Do recenzji wybierz ten sam przetestowany build. Zweryfikuj deklarację języków i prywatności, informacje dla recenzenta oraz działanie logowania i trybu lokalnego.

## What’s New · wersja robocza

### Polski

Udostępniaj plan lekcji kodem QR bez konta i internetu. Zeskanuj kod aparatem lub wybierz obraz z biblioteki zdjęć, także przy pierwszym uruchomieniu. Przed zapisaniem zobaczysz, które lekcje się zmienią. Prywatne zajęcia pozostaną na swoim miejscu. Limity czasu gier znajdziesz teraz w Ustawieniach w sekcji Kontrola rodzicielska.

### English

Share a class schedule with a QR code, even offline and without an account. Scan the code or choose an image from your photo library, including during setup. Review lesson changes before saving and keep your personal activities in place. You’ll now find game time limits under Parental Controls in Settings.
