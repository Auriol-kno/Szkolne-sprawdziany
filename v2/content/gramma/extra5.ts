/* GRAMMA – bank, partia 5: sortowanie (B), pary (H), konstruktor zdań (D), mapa zdania (G), laboratorium przypadków (C).
   Formaty: patrz komentarze przy SORT / PAIRS / BUILD / MAP / CASE w bank.ts. */
export const X5_SORT = `cm|rozp|1|Przypisz wyrazy do części mowy.|rzeczownik;czasownik;przymiotnik|dom:0;biegać:1;mały:2;kot:0;pisać:1;zielony:2|Dom i kot – co? (rzeczowniki); biegać i pisać – co robić? (czasowniki); mały i zielony – jaki? (przymiotniki).
cm|rozp|2|Przypisz wyrazy do części mowy.|rzeczownik;czasownik;przysłówek|stół:0;czytać:1;szybko:2;ptak:0;spać:1;wolno:2|Stół i ptak – rzeczowniki; czytać i spać – czasowniki; szybko i wolno – przysłówki (jak?).
cm|odm|1|Rozdziel wyrazy na odmienne i nieodmienne.|odmienne;nieodmienne|okno:0;pisać:0;wysoki:0;nad:1;lecz:1;jutro:1;bardzo:1;trzy:0|Okno, pisać, wysoki i trzy się odmieniają. Nad, lecz, jutro i bardzo mają zawsze jedną formę.
cm|odm|3|Rozdziel wyrazy na odmienne i nieodmienne.|odmienne;nieodmienne|nikt:0;szósty:0;dwoje:0;niech:1;wokół:1;niestety:1;rzeka:0|Nikt (zaimek), szósty i dwoje (liczebniki) oraz rzeka odmieniają się. Niech, wokół i niestety są nieodmienne.
prz|pyt|1|Przypisz pytania do przypadków.|mianownik;dopełniacz;celownik;narzędnik|kto? co?:0;kogo? czego?:1;komu? czemu?:2;z kim? z czym?:3;Kto idzie?:0;Komu pomagam?:2|Każde pytanie należy do jednego przypadka: kto? co? – mianownik, kogo? czego? – dopełniacz, komu? czemu? – celownik, z kim? z czym? – narzędnik.
prz|formy|3|Przypisz formy wyrazów do przypadków (l. poj.).|dopełniacz;celownik;narzędnik|lasu:0;lasowi:1;lasem:2;stołu:0;stołowi:1;stołem:2|Nie ma lasu (D), daję lasowi (C), idę z lasem (N). Tak samo: stołu, stołowi, stołem.
rz|rodz|1|Przypisz rzeczowniki do rodzajów.|męski;żeński;nijaki|pies:0;kot:0;lampa:1;książka:1;okno:2;dziecko:2|Ten pies, ten kot; ta lampa, ta książka; to okno, to dziecko.
rz|rodz|2|Przypisz rzeczowniki do rodzajów.|męski;żeński;nijaki|noc:1;dzień:0;imię:2;kość:1;zwierzę:2;ogród:0|Ta noc, ta kość; ten dzień, ten ogród; to imię, to zwierzę.
rz|wl|1|Przypisz wyrazy do nazw własnych i pospolitych.|nazwa własna;nazwa pospolita|Wisła:0;rzeka:1;Gdańsk:0;miasto:1;Tomek:0;chłopiec:1|Wisła, Gdańsk i Tomek nazywają jedną konkretną rzecz lub osobę, więc piszemy je wielką literą.
rz|konk|2|Przypisz rzeczowniki do konkretnych i abstrakcyjnych.|konkretny;abstrakcyjny|stół:0;radość:1;pies:0;odwaga:1;jabłko:0;przyjaźń:1|Stół, pies i jabłko to rzeczy lub zwierzęta, które można zobaczyć. Radość, odwaga i przyjaźń to uczucia lub cechy.
cz|czas|1|Przypisz formy czasowników do czasów.|przeszły;teraźniejszy;przyszły|czytał:0;czytam:1;będę czytać:2;napisała:0;piszę:1;napiszemy:2|Czytał i napisała – czas przeszły; czytam i piszę – teraźniejszy; będę czytać i napiszemy – przyszły.
cz|asp|2|Przypisz czasowniki do aspektów.|dokonany;niedokonany|napisać:0;pisać:1;zrobić:0;robić:1;kupić:0;kupować:1|Napisać, zrobić, kupić – co zrobić? (dokonane). Pisać, robić, kupować – co robić? (niedokonane).
cz|tryb|3|Przypisz formy czasowników do trybów.|oznajmujący;rozkazujący;przypuszczający|czytam:0;czytaj:1;czytałbym:2;idziesz:0;idź:1;poszłabym:2|Czytam i idziesz stwierdzają fakt; czytaj i idź to polecenia; czytałbym i poszłabym mają -by.
cz|im|4|Przypisz formy do imiesłowów.|imiesłów przysłówkowy;imiesłów przymiotnikowy|czytając:0;czytający:1;przeczytawszy:0;przeczytany:1;biegnąc:0;biegnący:1|Czytając, przeczytawszy i biegnąc określają czasownik. Czytający, przeczytany i biegnący odmieniają się jak przymiotniki.
pm|stop|2|Przypisz formy do stopni.|równy;wyższy;najwyższy|szybki:0;szybszy:1;najszybszy:2;ładny:0;ładniejszy:1;najładniejszy:2|Szybki i ładny – stopień równy; szybszy i ładniejszy – wyższy; najszybszy i najładniejszy – najwyższy.
ps|rozp|2|Przypisz przysłówki do pytań.|jak?;gdzie?;kiedy?|szybko:0;blisko:1;dziś:2;wolno:0;wysoko:1;wczoraj:2|Szybko i wolno – jak? Blisko i wysoko – gdzie? Dziś i wczoraj – kiedy?
lb|rodz|2|Przypisz liczebniki do rodzajów.|główny;porządkowy;zbiorowy|pięć:0;piąty:1;pięcioro:2;trzy:0;trzeci:1;troje:2|Pięć i trzy – ile?; piąty i trzeci – który z kolei?; pięcioro i troje – liczebniki zbiorowe.
zm|rodz|2|Przypisz zaimki do rodzajów.|osobowy;dzierżawczy;wskazujący|ja:0;mój:1;ten:2;ty:0;twój:1;tamten:2;my:0;nasz:1;taki:2|Ja, ty, my – osobowe; mój, twój, nasz – dzierżawcze; ten, tamten, taki – wskazujące.
nd|pi|2|Przypisz wyrazy nieodmienne do części mowy.|przyimek;spójnik;partykuła;wykrzyknik|nad:0;i:1;nie:2;ojej:3;przed:0;lecz:1;czy:2;hura:3|Nad i przed – przyimki; i i lecz – spójniki; nie i czy – partykuły; ojej i hura – wykrzykniki.
fo|dzw|2|Przypisz głoski do dźwięcznych i bezdźwięcznych.|dźwięczne;bezdźwięczne|b:0;p:1;d:0;t:1;g:0;k:1;z:0;s:1|B, d, g, z są dźwięczne. P, t, k, s są bezdźwięczne.
sl|bud|4|Przypisz cząstki wyrazów do przedrostków i przyrostków.|przedrostek;przyrostek|przed-:0;-ek:1;pod-:0;-arz:1;za-:0;-ka:1|Przed-, pod-, za- stoją przed podstawą; -ek, -arz, -ka – po niej.
sk|typ|2|Przypisz zdania do rodzajów wypowiedzeń.|oznajmujące;pytające;rozkazujące|Mam psa.:0;Czy masz psa?:1;Weź psa!:2;Pada deszcz.:0;Kiedy pada?:1;Zamknij okno!:2|Zdanie oznajmujące stwierdza, pytające pyta, rozkazujące wyraża polecenie.
`;
export const X5_PAIRS = `prz|kont|1|Połącz przypadek z przykładem.|mianownik=Kot śpi.;dopełniacz=Nie ma kota.;celownik=Daję kotu jedzenie.;biernik=Widzę kota.;narzędnik=Idę z kotem.;miejscownik=Mówię o kocie.|
cm|rozp|1|Połącz część mowy z przykładem.|rzeczownik=dom;czasownik=biegać;przymiotnik=wysoki;przysłówek=szybko;liczebnik=siedem|
cz|asp|3|Połącz czasownik niedokonany z dokonanym.|robić=zrobić;pisać=napisać;czytać=przeczytać;kupować=kupić;mówić=powiedzieć|
cz|os|2|Połącz formę czasownika z osobą.|czytam=1. osoba l. poj.;czytasz=2. osoba l. poj.;czyta=3. osoba l. poj.;czytamy=1. osoba l. mn.;czytacie=2. osoba l. mn.;czytają=3. osoba l. mn.|
pm|stop|2|Połącz przymiotnik ze stopniem wyższym.|dobry=lepszy;zły=gorszy;duży=większy;mały=mniejszy;długi=dłuższy|
ps|stop|2|Połącz przysłówek ze stopniem wyższym.|dobrze=lepiej;źle=gorzej;mało=mniej;dużo=więcej;daleko=dalej|
lb|form|2|Połącz liczbę z zapisem słownym.|12=dwanaście;40=czterdzieści;200=dwieście;500=pięćset;1000=tysiąc|
nd|sp|2|Połącz spójnik z jego rodzajem.|ale=przeciwstawny;i=łączny;albo=rozłączny;więc=wynikowy|
nd|pi|3|Połącz przyimek z przypadkiem, którego wymaga.|dla=dopełniacz;ku=celownik;przez=biernik|
zm|rodz|2|Połącz zaimek z jego rodzajem.|ja=osobowy;mój=dzierżawczy;ten=wskazujący;kto=pytający;nikt=przeczący|
sl|zloz|3|Połącz wyraz z rodzajem wyrazu złożonego.|drogowskaz=złożenie;PKO=skrótowiec;Nowy Sącz=zestawienie|
cs|ok|2|Połącz rodzaj okolicznika z pytaniem.|miejsca=gdzie?;czasu=kiedy?;sposobu=jak?;przyczyny=dlaczego?;celu=po co?|
sk|typ|2|Połącz zdanie z jego rodzajem.|Czy już jesteś?=pytające;Chodź tu!=rozkazujące;Mam psa.=oznajmujące;Jak pięknie!=wykrzyknikowe|
fo|syl|2|Połącz wyraz z liczbą sylab.|kot=1;mama=2;samochód=3;pomarańcza=4;matematyka=5|
`;
export const X5_BUILD = `prz|formy|1|Daję;prezent;mamie|mamę;mamy|.
prz|formy|2|Rozmawiam;z koleżanką;o wakacjach|z koleżanka;o wakacje|.
prz|formy|2|Tata;gotuje;obiad;dla rodziny|dla rodzinie;obiada|.
prz|formy|3|Kot;śpi;na kanapie|na kanapę;kanapie|.
prz|formy|3|Dzieci;bawią się;na podwórku|na podwórko;podwórku|.
cz|os|2|Wczoraj;poszliśmy;do kina|poszłam;do kino|.
cz|czas|3|Jutro;pojedziemy;nad morze|pojechaliśmy;nad morzem|.
pm|rozp|2|Mały kot;pije;mleko|mała kot;mleka|.
lb|form|3|Mam;dwie siostry i trzech braci|dwa siostry i trzy braci;dwie siostry i trzech bracia|.
zm|form|3|Daję;ci;książkę|cię;książka|.
sk|typ|2|Czy;lubisz;lody|lubię;lodów|?|Czy
sk|typ|2|Czy;mama;wróciła;z pracy|wróciło;z praca|?|Czy
cs|po|3|Uczniowie;piszą;sprawdzian|uczeń;sprawdzianu|.
cs|ok|3|Rano;babcia;piecze;ciasto|piekł;ciasta|.
`;
export const X5_MAP = `1|Ola:pod czyta:orz książkę:dop
1|Kot:pod śpi:orz na kanapie:ok
1|Dzieci:pod grają:orz w piłkę:dop
1|Dziś:ok świeci:orz słońce:pod
2|Czerwony:przyd samochód:pod stoi:orz przed domem:ok
2|Mama:pod kupiła:orz świeży:przyd chleb:dop
2|Wczoraj:ok uczniowie:pod pisali:orz sprawdzian:dop
3|Nasz:przyd nowy:przyd sąsiad:pod kupił:orz duży:przyd dom:dop
3|Rano:ok babcia:pod piecze:orz pyszne:przyd ciasto:dop
3|Po lekcjach:ok dzieci:pod pobiegły:orz na boisko:ok
3|Chłopiec:pod pomaga:orz starszej:przyd pani:dop
3|Uczniowie:pod odpowiadają:orz na pytania:dop
4|Mój:przyd młodszy:przyd brat:pod często:ok gra:orz w szachy:dop
4|W ogrodzie:ok kwitną:orz piękne:przyd róże:pod
4|Z radości:ok Ola:pod podskoczyła:orz do góry:ok
4|Ewa:pod jest_zmęczona:orz po całym:przyd dniu:ok
4|Moja:przyd mama:pod jest_lekarzem:orz
5|Dwa:przyd małe:przyd koty:pod śpią:orz na kanapie:ok
5|Wczoraj:ok wieczorem:ok Tomek:pod czytał:orz ciekawą:przyd książkę:dop
`;
export const X5_CASE = `1|[Pies] szczeka na podwórku.|0|Kto szczeka? – pies. To podmiot w mianowniku.
1|Mam [psa].|3|Mam kogo? – psa. To biernik.
1|Nie ma [psa].|1|Nie ma kogo? – psa. Po „nie ma” stoi dopełniacz. Forma ta sama co w bierniku, ale pytanie inne.
1|Daję [psu] wodę.|2|Daję komu? – psu.
1|Idę z [psem].|4|Idę z kim? – z psem.
1|Mówię o [psie].|5|Mówię o kim? – o psie.
1|[Piesku], siad!|6|Zwracam się do psa – wołacz.
2|Kupiłem [lody].|3|Kupiłem co? – lody.
2|Nie kupiłem [lodów].|1|Nie kupiłem czego? – lodów (po przeczeniu).
2|Cieszę się z [lodów].|1|Cieszę się z czego? – z lodów. Przyimek „z” (tu: powód) łączy się z dopełniaczem.
2|Dziękuję [kucharzowi].|2|Dziękuję komu? – kucharzowi.
2|Zostaję w [domu].|5|Zostaję w czym? – w domu (miejscownik).
2|Idę do [domu].|1|Idę do czego? – do domu (dopełniacz).
2|Patrzę na [niebo].|3|Patrzę na co? – na niebo (biernik).
2|Mieszkam z [rodzicami].|4|Mieszkam z kim? – z rodzicami.
2|Marzę o [wakacjach].|5|Marzę o czym? – o wakacjach.
2|Pomagam [dziadkowi].|2|Pomagam komu? – dziadkowi.
3|Cieszę się [sukcesem].|4|Cieszę się czym? – sukcesem (narzędnik).
3|Zazdroszczę [koledze] roweru.|2|Zazdroszczę komu? – koledze.
3|Wierzę [przyjacielowi].|2|Wierzę komu? – przyjacielowi.
3|Czekam na [wiosnę].|3|Czekam na co? – na wiosnę (biernik).
3|Obawiam się [spóźnienia].|1|Obawiam się czego? – spóźnienia.
3|Spotkałem [znajomą].|3|Spotkałem kogo? – znajomą.
3|Zapytałem [nauczyciela] o zadanie.|3|Zapytałem kogo? – nauczyciela (biernik).
3|Przyglądam się [obrazom].|2|Przyglądam się czemu? – obrazom.
4|Zaopiekuję się [kotem].|4|Zaopiekuję się kim? – kotem (narzędnik).
4|Dzięki [pomocy] udało się.|2|Przyimek „dzięki” łączy się z celownikiem: dzięki czemu? – pomocy.
4|Wbrew [przepisom] zaparkował.|2|Przyimek „wbrew” łączy się z celownikiem.
4|Wśród [drzew] stał domek.|1|Przyimek „wśród” łączy się z dopełniaczem.
4|Podczas [lekcji] panowała cisza.|1|Przyimek „podczas” łączy się z dopełniaczem.
4|[Chłopcze], uważaj!|6|Zwracam się do chłopca – wołacz.
5|[Ptaki] odleciały na południe.|0|Co odleciało? – ptaki. To podmiot (mianownik l. mn.).
5|Nie ma już [ptaków].|1|Nie ma kogo? – ptaków (dopełniacz l. mn.).
5|Karmię [ptaki].|3|Karmię kogo? – ptaki (biernik l. mn.).
5|Opowiadam o [ptakach].|5|Opowiadam o kim? – o ptakach (miejscownik l. mn.).
`;
