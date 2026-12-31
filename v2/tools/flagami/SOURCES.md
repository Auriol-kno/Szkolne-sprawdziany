# Flagami 2.0 – źródła i stan przeglądu (30 grudnia 2026)

- **Lista krajów i stolic:** 193 państwa członkowskie ONZ, Watykan, Palestyna i Kosowo. Polskie nazwy według wykazu KSNG (GUGiK, 2025), do porównania przed wydaniem komercyjnym. Stolice sporne lub podwójne mają dopisek na karcie, a Izrael, Palestyna i Nauru nie mają pytań o stolicę.
- **Informacje o krajach (980) i pytania:** opracowane dla tej gry i przejrzane przez osobną redakcję AI. Większości nie porównano pojedynczo ze źródłami. Potrzebny jest końcowy przegląd człowieka.
- **Języki, waluty, sąsiedzi:** mledoze/countries (npm `world-countries`), ODbL 1.0, z ręcznymi poprawkami w `tools/data.mjs`.
- **Mapy:** Natural Earth przez npm `world-atlas` (domena publiczna), uproszczone. Krym jest pokazany jako część Ukrainy, Cypr i Somalia w granicach uznanych międzynarodowo.
- **Flagi:** 50 pierwotnych z FlagCDN / Flagpedia, pozostałe z mledoze/countries. Syria, Afganistan i Kirgistan z flag-icons (MIT). Afganistan ma flagę używaną w ONZ. Złożone herby zapisano jako WebP.
- **Font:** Nunito, SIL OFL 1.1 (`assets/Fonts/LICENSE`). Znak F i samolot pochodzą z projektu Flagami.
- **Ilustracje krajów (196):** własne rysunki SVG w `scenes/`, narysowane przez agentów AI dla tej gry, bez zewnętrznych grafik. Pominięto obiekty, co do których były wątpliwości prawnoautorskie (np. Atomium, Mała Syrenka, Merlion, Chrystus Odkupiciel). Część motywów nie pochodzi z listy informacji o kraju i nie była sprawdzana w źródłach.
- **Druga nazwa kraju** w nawiasie (np. „Mjanma (Birma)”) to czwarte pole w `levels.txt`.
