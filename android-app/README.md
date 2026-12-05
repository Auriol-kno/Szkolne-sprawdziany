# KlasaUp 4 – Android

Aplikacja na Androida z tego samego kodu co wersja webowa i iPhone (Capacitor 8, targetSdk 36 – wymóg Google Play dla nowych aplikacji).
Projekt `android/` generuje się od nowa w CI (`npm run android:init`), tak jak projekt iOS.

| Plik | Co robi |
|---|---|
| `capacitor.config.json` | id `com.tomekkno.level4`, nazwa, SystemBars (`native` + `viewport-fit=cover`; kolor ikon pasków ustawia `syncSystemBars()` w `themes.ts`) |
| `prepare-web.mjs` | kopiuje zbudowany `index.html` do `www/`, dopisuje „Android 1.0 (N)” w stopce |
| `configure-android.mjs` | SDK 36, versionCode = numer przebiegu, podpis z sekretów, ikony, nazwa, kod natywny |
| `native/MainActivity.java` | systemowy Wstecz → `window.__klasaupBack()` (cofa w aplikacji, na starcie zamyka) |
| `native/AndroidFilesPlugin.java` | zapis/udostępnianie plików (kopia, eksport fiszek, Excel) i wydruk / PDF |
| `res/`, `make-icons.mjs` | ikony adaptacyjne z `ios-app/AppIcon-1024.png` |
| `VERSION` | wersja (versionName) |

Build: GitHub Actions → **KlasaUp Android** (APK + AAB w artefaktach, potem test na emulatorze API 36).
Podpis wydania: sekrety `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` (bez nich – APK testowy z kluczem debug).

Na razie tylko na iPhonie: budzik i prywatne archiwum zdjęć z Face ID (na Androidzie pokazują komunikat).
