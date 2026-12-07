# App Store – materiały i publikacja

Wszystko, co trafia na stronę aplikacji w App Store:

| Co | Gdzie |
|---|---|
| Nazwa, podtytuł, opis, słowa kluczowe, tekst promocyjny, „Co nowego” (`release_notes.txt`), adresy (pl) | `metadata/pl` |
| Kategoria, prawa autorskie | `metadata/primary_category.txt`, `metadata/copyright.txt` |
| Dane i notatka dla recenzenta Apple | `metadata/review_information` |
| Zrzuty ekranu iPhone 6,9" (1320 × 2868) i iPad 13" (2064 × 2752, `ipad-*`), JPEG | `screenshots/pl` |
| Polityka prywatności / pomoc (GitHub Pages) | `/privacy.html`, `/support.html` |
| Wersja w sklepie (musi zgadzać się z buildem) | `ios-app/VERSION` |

Zrzuty od nowa (przykładowy plan, bez prawdziwych danych): `cd v2 && bun run build.ts && node tools/appstore-shots.mjs .. ../ios-app/appstore/screenshots/pl` (iPad: dodaj `--ipad`)
Tylko język polski: wersja en-US jest zablokowana przez Apple (nazwa „KlasaUp 4” zajęta w tym języku przez inną aplikację).

## Wysyłka do App Store Connect
GitHub → Actions → **LEVEL 4 App Store – opis i zrzuty** → Run workflow (pole: telefon dla recenzenta).
Workflow nie wysyła buildu i nie zgłasza do recenzji. Przerwie pracę, jeśli w plikach został `__EMAIL__`.

## Ręcznie w App Store Connect (nie da się przez API)
1. **App Privacy** → Data Types: *Email Address* i *Other User Content*, *Photos or Videos* (obrazki w fiszkach) – wszystkie: App Functionality, Linked to user: tak, Tracking: nie.
2. **App Information → Age Rating**: wszystkie treści „Brak/None”, bez czatu i bez nieograniczonego internetu → 4+. Nie zaznaczać „Made for Kids” (Kids Category).
3. **Pricing and Availability**: Free, kraje (np. Polska).
4. **Business → Compliance (DSA)**: aplikacja bezpłatna bez zakupów → „nie jestem traderem”.
5. **Wersja 1.0** → Build: wybrać build z wersją 1.0 → **Add for Review** → **Submit**.
6. Szyfrowanie (Export Compliance): tylko standardowe szyfrowanie (HTTPS) – zwolnione.

## Aktualizacja (nowa wersja, np. 1.0.1)
1. `ios-app/VERSION` = numer wersji w sklepie; build z TestFlight (workflow **level4-testflight**) ma tę wersję.
2. Zrzuty (10 na iPhone, 9 na iPad – bez duplikatu „komunikacja”, bo na iPadzie mieści się na „Dzisiaj”) i `release_notes.txt` w repozytorium → workflow **LEVEL 4 App Store – opis i zrzuty** wgrywa je do wersji z `VERSION`.
3. App Store Connect → wersja → **Build**: usuń stary build, wybierz najnowszy (po przetworzeniu przez Apple) → **Save** → **Add for Review** → **Submit to App Review**.
4. Po akceptacji: **Release This Version** (ręczne wydanie – workflow ustawia `automatic_release false`).
