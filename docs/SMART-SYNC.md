# L4-110 · KlasaUp 4 Smart Sync

[PR #37](https://github.com/Auriol-kno/Szkolne-sprawdziany/pull/37) rozwija 1.0.18 z PR #36. Wydanie 1.1.0 ma polski interfejs. Kopia dotychczasowych tłumaczeń jest na gałęzi archive/smart-sync-i18n-035139b (035139b). Przenoś z niej tylko potrzebne zmiany po wznowieniu lokalizacji.

## Jak przekazać plan klasie

W Ustawieniach otwórz „Synchronizacja danych klasy”. Jeśli masz zapisane lekcje, wybierz „Wygeneruj QR mojego planu”. Oznaczenie klasy i wspólne zajęcia są opcjonalne. Puste wiersze bez nazwy są pomijane. Sprawdź podgląd przed udostępnieniem.

Na drugim urządzeniu wybierz „Zeskanuj QR klasy” lub „Wczytaj QR ze zdjęć”. Sprawdź różnice i potwierdź import. Po zmianie planu przekaż klasie nowy kod.

## Przekazanie dla Claude

Źródła są w v2. Plik src/boot.ts wykrywa pierwsze uruchomienie przed migracją. SmartScanner korzysta z istniejącego planShots i Apple Vision. Odczyt angielskich nazw dni i przedmiotów na zdjęciach działa niezależnie od języka interfejsu. Powiększono logo i skróty do powtórek.

- Panel limitów korzysta z istniejących komponentów GRAMMA i ParentConfirm. Wejście z Ustawień zastępuje przycisk w Postępach. Weryfikacja hasła dla zmiany limitu wymaga połączenia z kontem rodziny. Nie migruj kluczy *-minutes ani *-spent.

## Format i prywatność

KU1 to prefiks KU1: i Base64 z JSON UTF-8 skompresowanym zlib. Walidator przyjmuje wyłącznie wersję 1, klasę, dziesięć par godzin, do 50 lekcji i 20 zajęć wspólnych. Dzień 0 oznacza poniedziałek. Numer lekcji 0–9 wskazuje dzwonek. Standardowe przedmioty używają stałych ID. Nazwy własne mają prefiks ~ i wymagają osobnego zaznaczenia przy eksporcie. Osobne zajęcia wspólne wprowadza się w formularzu eksportu. Po imporcie trafiają do karteczek i nie są samoczynnie wysyłane dalej.

Generator z core/qr.ts stosuje korekcję M do wersji 20. Po przekroczeniu pojemności udostępniany jest plik .ku1.txt z tym samym ładunkiem. Limit pliku wynosi 24 000 bajtów, limit rozwiniętej treści jest mniejszy niż 16 KiB. Suma Adler-32 wykrywa uszkodzenia. Nie uwierzytelnia źródła. Kod jest jawny. Przed wysłaniem sprawdź nazwy, sale i zajęcia, bo pola swobodnego tekstu mogą zawierać dane wpisane ręcznie.

core/classPlan.ts sprawdza duplikaty, zakresy, wersję, rozmiar i nieaktualny podgląd. Nie eksportuje nauczycieli, profilu, prywatnych karteczek, postępów ani danych konta. Import zastępuje tygodniowy plan i dzwonki. Zachowuje wpisy prywatne i nauczycieli pasujących do tych samych przedmiotów, dni i godzin lekcyjnych. Lokalna kopia klasaup-class-backup pozwala cofnąć ostatnią zmianę do czasu kolejnej edycji. Nie usuwa nowych definicji przedmiotów. Historia klasaup-class-history zawiera do 20 znaczników czasu. Istniejące mechanizmy synchronizacji rodzinnej nadal obejmują zapisany plan użytkownika.

## Testy i wydanie

W katalogu v2 uruchom npm ci, bun run build.ts, bun test i tsc --noEmit. Plik app/index.html jest generowany automatycznie.

Testy Playwright wymagają Chromium i zmiennej CHROMIUM_PATH. Uruchom node tools/smart-e2e.cjs, node tools/gramma-e2e.mjs, node tools/premium.cjs i node tools/e2e.mjs --root .. --widths 320,390,768. Test OCR podstawia wynik Apple Vision. Potwierdź na iPhonie i iPadzie odmowę uprawnień, zdjęcie papierowego planu, zrzut z dziennika, odczyt QR aparatem, import z biblioteki, zapis w Zdjęciach i arkusz udostępniania. Sprawdź także VoiceOver, orientacje, rozmiar tekstu i płynność gier.

Przy PR workflow LEVEL 4 iOS verification wykonuje job web. Dla zatwierdzonego scalenia 1.1.0 z bazą c8df742 uruchamia się także LEVEL 4 TestFlight na main. Sprawdź podpisanie, upload IPA i przetworzenie w App Store Connect. Do recenzji wybierz przetestowany build. Zweryfikuj deklarację prywatności, informacje dla recenzenta oraz działanie logowania i trybu lokalnego.

## What’s New · wersja robocza

### Polski

Udostępniaj plan lekcji kodem QR bez konta i internetu. Zeskanuj kod aparatem lub wybierz obraz z biblioteki zdjęć, także przy pierwszym uruchomieniu. Przed zapisaniem zobaczysz, które lekcje się zmienią. Prywatne zajęcia pozostaną na swoim miejscu. Limity czasu gier znajdziesz teraz w Ustawieniach w sekcji Kontrola rodzicielska.

### English

Share a class schedule with a QR code, even offline and without an account. Scan the code or choose an image from your photo library, including during setup. Review lesson changes before saving and keep your personal activities in place. You’ll now find game time limits under Parental Controls in Settings.
