# KlasaUp 4 – wytyczne kolorów

Jedno miejsce z kolorami marki i zasadami, żeby logo, aplikacja, gry i App Store się nie rozjeżdżały.
Przy każdej zmianie kolorów: popraw ten plik, uruchom `cd v2 && node tools/brand-check.mjs` i dopisz wpis w `AGENTS.md`.

## 1. Marka (logo, ikona aplikacji)

| Rola | Kolor | Gdzie |
|---|---|---|
| Limonka (akcent marki) | **#D4FF1F** | logo („UP”, podkreślenie, słupki), aktywna zakładka w menu (`--lime`, `--bar-on`), akcent Math Adventure (`adv.cy`) w motywie KlasaUp |
| Cień limonki w logo | #B8E50E | dolna część słupków (tylko w grafice) |
| Tło ikony – fiolet | gradient pionowy #4F0291 (góra) → #47027F (dół) | ikona na całą powierzchnię, **bez** zaokrąglonych rogów i ramki |
| Fiolet paska aplikacji | #8B2CF5 → #5B12D6 → #4510B8 (`--bar-grad`), jednolity #5B12D6 (`--bar`) | górny pasek, karta „Twój dzień” |
| Biel | #FFFFFF | napis „Klasa”, „4”, książka |
| Lawendowy słupek | #AE67FC | najniższy słupek w logo |
| Tekst na limonce | #2B0B73 (jasny tryb), #1A0B40 (ciemny) | `--lime-fg`, `--bar-on-fg` – na limonce zawsze ciemny tekst, nigdy biały |

Zasady ikony:
- Źródło: `ios-app/AppIcon-1024.png` (RGB, bez przezroczystości). Z niego: `icon-512.png`, `apple-touch-icon.png` (180 px); iOS generuje resztę rozmiarów w CI (`ios-app/generate-icons.swift`).
- iOS sam zaokrągla rogi – w grafice nie może być zaokrąglonego kwadratu, obwódki ani cienia (inaczej wychodzi podwójna ramka).
- W aplikacji logo w nagłówku (`.brand-logo`) ma tylko `border-radius:7px`, bez obwódki i cienia.
- Po zmianie obrazków podbij wersję w adresach (`icon-512.png?v=…`, `apple-touch-icon.png?v=…` w `v2/build.ts` i `v2/src/main.tsx`) i nagraj zrzuty do App Store (`ios-app/appstore/README.md`).

## 2. Motywy aplikacji (`v2/src/themes.ts`)

Każdy motyw ma tryb jasny i ciemny. Kolory tekstu przedmiotów i `--muted` są automatycznie poprawiane do kontrastu **4,6 : 1** (`resolved()`), a test `tests/contrast.test.ts` sprawdza czytelność – nie wyłączać.

| Motyw | id | Charakter | Akcent / pasek |
|---|---|---|---|
| **KlasaUp** (domyślny) | `klasaup` | kolory logo, siatka konstrukcyjna | fiolet #5B12D6, limonka #D4FF1F |
| Komiks | `komiks` | grube kontury, cień | niebieski pasek #4DA6FF |
| **AquaSplash** (od 2026-12-07, zamiast „Płynnego szkła”) | `aqua` | miękkie plamy koloru jak akwarela | wzornik niżej |
| Sumi-e | `sumie` | czarny tusz, czerwona pieczątka | czerwień hanko |
| Zeszyt w kratkę | `zeszyt` | kratka, niebieska okładka | granat |
| Czysty | `czysty` | jasno, granatowe akcenty | granat |

### AquaSplash – wzornik
| Barwa | Kolor wzornika | Jako tekst/ikona (jasny tryb) | Jako tekst/ikona (ciemny tryb) | Przedmiot |
|---|---|---|---|---|
| Turkus | **#5FBABD** | #1F7F82 | #7FD3D5 | matematyka, pasek, karta „Twój dzień” |
| Róż | **#FFA8B0** | #B83A52 | #FFA8B0 | angielski, aktywna zakładka (`--lime`) |
| Brzoskwinia | **#F7CB9E** | #A3561A | #F7CB9E | historia, podświetlenie (`--hl` #FDE3C9) |
| Lawenda | **#C5C8D9** | #4C5690 | #C5C8D9 | przyroda, plamy w tle |

Pastele ze wzornika służą jako tła, plamy (`--splash`) i wypełnienia z ciemnym tekstem; jako tekst na białym zawsze ciemniejszy odcień z tabeli.
Zapisany dawniej motyw `szklo` przełącza się sam na `aqua` (`getLook`).

## 3. Kolory stałe (niezależne od motywu)

| Element | Kolory | Plik |
|---|---|---|
| Statusy | czerwony #B8372D / #FF8B80, zielony #1D7A4C / #6CD29A, bursztyn #97620F / #F0BC5A (jasny / ciemny) | `themes.ts` (`LIGHT_STATUS`, `DARK_STATUS`) |
| Karteczki (6 kolorów) | żółta #FFF3A8, różowa #FFD3E2, niebieska #CFE6FF, zielona #D3F5C4, pomarańczowa #FFDDB8, fioletowa #E4D6FF; tekst #26323A | `app.css` (`.nc-*`) |
| Komunikacja rodzinna | sekcja szara #EEF0F4 / #24272F, przycisk „+” biały z szarą obwódką #8E95A5; wykrzyknik nowej wiadomości #E8710A, „Przeczytane” #1D7A4C | `app.css` (`.np-*`) |
| Notatki z lekcji („zeszyt”) | niebieski #1E64B0 / tło #EAF3FF (ciemny: #5BA4F0 / #13284A), kartka w linie #DCE9F8 z marginesem #F2A3A3 – nigdy żółte, żeby nie myliły się z karteczkami | `app.css` (`.ln-*`, `.les-ln`) |
| Karteczka (przypomnienie) | zawsze żółta #FFF3A8 / obwódka #8A6D00 (przycisk w planie i na Dzisiaj) | `app.css` (`.les-nb`, `.tn-add`) |
| Kalendarz | święto róż #FFE1EC / #C2185B, dzień wolny niebieski #E3F2FF / #5B8FCF, weekend szary #F1F0F6, nagłówek Sb/Nd czerwony #B42318 (ciemny tryb: osobne, przygaszone odcienie) | `app.css` |
| Podgląd innego dnia | pomarańczowy baner #E8710A / #FFE8D6 | `app.css` (`.hub-other`) |
| Math Lab (neon) | tło #0A0418, cyjan #00F0FF, róż #FF2BD6, żółty ZASIL #FFE500, zieleń #7CFF4F; jasna wersja: lawenda #E2D7F5 | `app.css` (`.obw`) |

## 4. Zasady
1. Limonka marki to zawsze **#D4FF1F** – ten sam kolor w logo, menu i akcentach. Nie wprowadzać innych odcieni „neonowej zieleni” do elementów marki.
2. Na limonce, żółtym i pastelach – ciemny tekst; na fiolecie paska – biały.
3. Tekst ≥ 4,5 : 1, duże napisy i ikony ≥ 3 : 1 (WCAG AA). Kolory, które trzeba odróżnić, różnią się też jasnością, nie tylko barwą.
4. Nowy kolor stały → dopisz go tutaj; nowy motyw → tabela w punkcie 2 i podgląd `.lp[data-look="…"]` w `app.css`.
