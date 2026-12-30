# Źródła i przygotowanie do wydania • 30 grudnia 2026

Każdy rekord w `src/countries.json` zawiera link do opisu miejsca, link do pliku flagi oraz status redakcyjny. `src/questions.json` wiąże pytanie z krajem po polu `country`. Zestawienie adresów dla wszystkich 50 krajów jest także poniżej. Gra korzysta z lokalnych plików. Podczas gry dziecko nie jest odsyłane do serwisów źródłowych.

- **Nazwy państw i stolic** sprawdzono w [wykazie KSNG, wydanie VIII, 2025, GUGiK](https://www.gov.pl/web/gugik/urzedowy-wykaz-nazw-panstw-i-terytoriow-niesamodzielnych-wyd-viii-2025). Gra stosuje krótkie nazwy polskie i uproszczone grupowanie według części świata.
- **Ciekawostki** przygotowano po polsku na podstawie informacji o obiektach Światowego Dziedzictwa UNESCO. Pytania i warianty odpowiedzi opracowano dla tej gry. Nie dołączono zdjęć, logotypów ani dokumentów UNESCO. Przed sprzedażą sprawdź niezależnie fakty, sformułowania oraz ewentualne wymagania atrybucji i licencji dla każdego użytego opisu. Informacje na stronach wpisów mogą ulec zmianie.
- **Flagi** pochodzą z [FlagCDN](https://flagcdn.com/) / [Flagpedia](https://flagpedia.net/download). Wersje SVG są w `assets/flags`. Przed komercjalizacją sprawdź warunki dla konkretnych grafik, w tym herbów i odmian flag państwowych oraz zasady używania symboli na rynkach docelowych.
- **Mapy** opracowano na podstawie [Natural Earth 1:50m Admin 0 Countries](https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/) v5.1.1, [warunki udostępniania](https://www.naturalearthdata.com/about/terms-of-use/). [Archiwum danych](https://naturalearth.s3.amazonaws.com/50m_cultural/ne_50m_admin_0_countries.zip) miało SHA-256 `5fed433373581fa648920435f937d95f2d3c0200e067409c6478dcdf1b853139`. Mapy mają uproszczone linie brzegowe i granice. Małe wyspy i terytoria odległe mogą wykraczać poza kadr regionu. Kolor i okrąg na mapie świata wskazują kraj, nie położenie opisywanego zabytku. Przed publikacją przejrzyj granice sporne.
- **Typografia i znaki** pochodzą z wcześniejszego projektu Flagami. Nunito ma dołączony tekst SIL Open Font License 1.1 w `assets/Fonts/LICENSE` oraz w wynikowym HTML. Papierowy samolot i znak F są w `assets`. Przed wydaniem sprawdź prawa do identyfikacji i dostępność nazwy na wybranych rynkach.

To wersja do integracji i testów. Pole `review: draft` oznacza oczekiwanie na końcowy przegląd redakcyjny. Pakiet nie stanowi opinii prawnej ani potwierdzenia gotowości do App Store.

| Kraj | Źródło ciekawostki | Grafika |
|---|---|---|
| Polska | [UNESCO 32](https://whc.unesco.org/en/list/32/) | [pl.svg](https://flagcdn.com/pl.svg) |
| Japonia | [UNESCO 1418](https://whc.unesco.org/en/list/1418/) | [jp.svg](https://flagcdn.com/jp.svg) |
| Szwecja | [UNESCO 555](https://whc.unesco.org/en/list/555/) | [se.svg](https://flagcdn.com/se.svg) |
| Włochy | [UNESCO 394](https://whc.unesco.org/en/list/394/) | [it.svg](https://flagcdn.com/it.svg) |
| Czechy | [UNESCO 616](https://whc.unesco.org/en/list/616/) | [cz.svg](https://flagcdn.com/cz.svg) |
| Francja | [UNESCO 600](https://whc.unesco.org/en/list/600/) | [fr.svg](https://flagcdn.com/fr.svg) |
| Niemcy | [UNESCO 292](https://whc.unesco.org/en/list/292/) | [de.svg](https://flagcdn.com/de.svg) |
| Hiszpania | [UNESCO 320](https://whc.unesco.org/en/list/320/) | [es.svg](https://flagcdn.com/es.svg) |
| Wielka Brytania | [UNESCO 373](https://whc.unesco.org/en/list/373/) | [gb.svg](https://flagcdn.com/gb.svg) |
| Portugalia | [UNESCO 263](https://whc.unesco.org/en/list/263/) | [pt.svg](https://flagcdn.com/pt.svg) |
| Norwegia | [UNESCO 59](https://whc.unesco.org/en/list/59/) | [no.svg](https://flagcdn.com/no.svg) |
| Dania | [UNESCO 697](https://whc.unesco.org/en/list/697/) | [dk.svg](https://flagcdn.com/dk.svg) |
| Finlandia | [UNESCO 583](https://whc.unesco.org/en/list/583/) | [fi.svg](https://flagcdn.com/fi.svg) |
| Islandia | [UNESCO 1152](https://whc.unesco.org/en/list/1152/) | [is.svg](https://flagcdn.com/is.svg) |
| Irlandia | [UNESCO 659](https://whc.unesco.org/en/list/659/) | [ie.svg](https://flagcdn.com/ie.svg) |
| Austria | [UNESCO 786](https://whc.unesco.org/en/list/786/) | [at.svg](https://flagcdn.com/at.svg) |
| Szwajcaria | [UNESCO 1037](https://whc.unesco.org/en/list/1037/) | [ch.svg](https://flagcdn.com/ch.svg) |
| Węgry | [UNESCO 400](https://whc.unesco.org/en/list/400/) | [hu.svg](https://flagcdn.com/hu.svg) |
| Słowacja | [UNESCO 618](https://whc.unesco.org/en/list/618/) | [sk.svg](https://flagcdn.com/sk.svg) |
| Chorwacja | [UNESCO 95](https://whc.unesco.org/en/list/95/) | [hr.svg](https://flagcdn.com/hr.svg) |
| Grecja | [UNESCO 404](https://whc.unesco.org/en/list/404/) | [gr.svg](https://flagcdn.com/gr.svg) |
| Bułgaria | [UNESCO 217](https://whc.unesco.org/en/list/217/) | [bg.svg](https://flagcdn.com/bg.svg) |
| Rumunia | [UNESCO 588](https://whc.unesco.org/en/list/588/) | [ro.svg](https://flagcdn.com/ro.svg) |
| Litwa | [UNESCO 994](https://whc.unesco.org/en/list/994/) | [lt.svg](https://flagcdn.com/lt.svg) |
| Estonia | [UNESCO 822](https://whc.unesco.org/en/list/822/) | [ee.svg](https://flagcdn.com/ee.svg) |
| Chiny | [UNESCO 438](https://whc.unesco.org/en/list/438/) | [cn.svg](https://flagcdn.com/cn.svg) |
| Indie | [UNESCO 252](https://whc.unesco.org/en/list/252/) | [in.svg](https://flagcdn.com/in.svg) |
| Korea Południowa | [UNESCO 1324](https://whc.unesco.org/en/list/1324/) | [kr.svg](https://flagcdn.com/kr.svg) |
| Tajlandia | [UNESCO 574](https://whc.unesco.org/en/list/574/) | [th.svg](https://flagcdn.com/th.svg) |
| Wietnam | [UNESCO 672](https://whc.unesco.org/en/list/672/) | [vn.svg](https://flagcdn.com/vn.svg) |
| Egipt | [UNESCO 86](https://whc.unesco.org/en/list/86/) | [eg.svg](https://flagcdn.com/eg.svg) |
| Maroko | [UNESCO 170](https://whc.unesco.org/en/list/170/) | [ma.svg](https://flagcdn.com/ma.svg) |
| Kenia | [UNESCO 801](https://whc.unesco.org/en/list/801/) | [ke.svg](https://flagcdn.com/ke.svg) |
| Tanzania | [UNESCO 403](https://whc.unesco.org/en/list/403/) | [tz.svg](https://flagcdn.com/tz.svg) |
| Tunezja | [UNESCO 499](https://whc.unesco.org/en/list/499/) | [tn.svg](https://flagcdn.com/tn.svg) |
| Kanada | [UNESCO 304](https://whc.unesco.org/en/list/304/) | [ca.svg](https://flagcdn.com/ca.svg) |
| Stany Zjednoczone | [UNESCO 75](https://whc.unesco.org/en/list/75/) | [us.svg](https://flagcdn.com/us.svg) |
| Meksyk | [UNESCO 483](https://whc.unesco.org/en/list/483/) | [mx.svg](https://flagcdn.com/mx.svg) |
| Kuba | [UNESCO 204](https://whc.unesco.org/en/list/204/) | [cu.svg](https://flagcdn.com/cu.svg) |
| Kostaryka | [UNESCO 820](https://whc.unesco.org/en/list/820/) | [cr.svg](https://flagcdn.com/cr.svg) |
| Brazylia | [UNESCO 445](https://whc.unesco.org/en/list/445/) | [br.svg](https://flagcdn.com/br.svg) |
| Argentyna | [UNESCO 303](https://whc.unesco.org/en/list/303/) | [ar.svg](https://flagcdn.com/ar.svg) |
| Peru | [UNESCO 274](https://whc.unesco.org/en/list/274/) | [pe.svg](https://flagcdn.com/pe.svg) |
| Chile | [UNESCO 715](https://whc.unesco.org/en/list/715/) | [cl.svg](https://flagcdn.com/cl.svg) |
| Kolumbia | [UNESCO 285](https://whc.unesco.org/en/list/285/) | [co.svg](https://flagcdn.com/co.svg) |
| Australia | [UNESCO 154](https://whc.unesco.org/en/list/154/) | [au.svg](https://flagcdn.com/au.svg) |
| Nowa Zelandia | [UNESCO 551](https://whc.unesco.org/en/list/551/) | [nz.svg](https://flagcdn.com/nz.svg) |
| Nepal | [UNESCO 121](https://whc.unesco.org/en/list/121/) | [np.svg](https://flagcdn.com/np.svg) |
| Kambodża | [UNESCO 668](https://whc.unesco.org/en/list/668/) | [kh.svg](https://flagcdn.com/kh.svg) |
| Mongolia | [UNESCO 1081](https://whc.unesco.org/en/list/1081/) | [mn.svg](https://flagcdn.com/mn.svg) |
