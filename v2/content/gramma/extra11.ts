/* Zadania autorskie. Weryfikacja AI, bez oceny nauczyciela. */
export const X11_PAIRS = `
zw|typ|5|Połącz wyrażenie z rodzajem związku.|mokry ręcznik=zgoda;potrzebuję ciszy=rząd;oddycha głęboko=przynależność|
zw|nad|5|Znajdź wyraz nadrzędny w każdej parze.|wyjątkowo trudny=trudny;pomaga sąsiadom=pomaga;okno wagonu=okno;głęboka studnia=studnia|
zw|typ|5|Którego przypadka wymaga czasownik w podanym połączeniu?|unikam hałasu=dopełniacz;ufam przyjaciółce=celownik;kieruję zespołem=narzędnik;otwieram furtkę=biernik|
zw|nad|5|Dobierz pytanie od wyrazu nadrzędnego do określenia.|wrócił wczoraj=kiedy?;pobiegł do domu=dokąd?;zbladł ze strachu=z jakiego powodu?;szepnął cicho=jak?|
sl|bud|5|Dopasuj przyrostek do wyrazu pochodnego.|dom → domek=-ek;kawa → kawowy=-owy;kot → kocisko=-isko;ryba → rybka=-ka|
sl|rodz|5|Połącz wyrazy z tej samej rodziny mimo wymiany głosek.|droga=dróżka;ręka=ręczny;śnieg=śnieżny;ucho=uszko|
sl|zloz|5|Jakie wyrazy kryją się w złożeniach?|listonosz=list i nosić;wodospad=woda i spadać;łamigłówka=łamać i główka;długopis=długi i pisać|
sl|bud|5|Połącz wyraz z jego znaczeniem słowotwórczym.|czytelnia=miejsce do czytania;czytelnik=osoba, która czyta;czytanie=czynność;czytelny=taki, który można łatwo odczytać|
fo|gl|5|Ile głosek słyszysz w każdym wyrazie? Licz dwuznaki jako pojedyncze głoski w tych przykładach.|szum=3;czapka=5;szczotka=6;szafa=4|
fo|upod|5|Którą głoskę słyszysz na końcu wyrazu wypowiedzianego osobno?|sad=t;chleb=p;mróz=s;róg=k;staw=f|
fo|syl|5|Wskaż akcentowaną sylabę w neutralnej wymowie.|kolejka=lej;malowanie=wa;parasol=ra;herbata=ba|
fo|dzw|5|Dobierz bezdźwięczny odpowiednik każdej spółgłoski dźwięcznej.|dż=cz;ź=ś;dz=c;ż=sz;g=k|
nd|pi|5|Rozpoznaj przypadek rzeczownika po przyimku.|bez mapy=dopełniacz;ku bramie=celownik;przez ulicę=biernik;nad jeziorem=narzędnik;w lesie=miejscownik|
nd|sp|5|Jaką relację wyraża spójnik w zdaniu?|Został, ponieważ padało.=przyczyna;Wyszedł, chociaż padało.=przyzwolenie;Wróci, jeśli zdąży.=warunek;Przyszedł, żeby pomóc.=cel|
nd|pt|5|Co wnosi wyróżniona partykuła?|[Oby] się udało!=życzenie;[Czy] wrócisz?=pytanie;[Nie] czekaj.=przeczenie;[Niech] wejdzie.=polecenie|
nd|wy|4|Połącz wykrzyknik z jego funkcją w wypowiedzi.|Halo, słyszysz mnie?=nawiązanie kontaktu;Brr, jak zimno!=reakcja na chłód;Hura, wygraliśmy!=radość;Psst, ciszej!=prośba o ciszę|
sk|zl|5|Dobierz rodzaj zdania podrzędnego do pytania o jego treść.|Wiem, co zgubiłeś.=dopełnieniowe;Znalazła klucz, który zginął.=przydawkowe;Wróć, zanim zapadnie zmrok.=okolicznikowe czasu|
sk|zl|5|Określ rodzaj połączenia zdań współrzędnych.|Świeciło słońce, ale było zimno.=przeciwstawne;Zgaś lampę albo zasłoń okno.=rozłączne;Padał deszcz, więc schowaliśmy się pod dachem.=wynikowe;Burza minęła i wyszło słońce.=łączne|
sk|przek|5|Dobierz równoważnik zachowujący sens zdania.|Nie wolno wchodzić.=Zakaz wstępu.;Pociąg odjedzie o szóstej.=Odjazd pociągu o szóstej.;Proszę zachować ciszę.=Prośba o ciszę.|
sk|typ|5|Połącz wypowiedzenie z liczbą orzeczeń czasownikowych.|Nagły huk w piwnicy!=zero;Jutro będziemy trenować.=jedno;Gdy ucichł wiatr, ruszyliśmy.=dwa;Wiem, że wyjdziesz, gdy zadzwonię.=trzy|`;

export const X11_SORT = `
zw|typ|5|Sprawdź, czy przymiotnik dopasowuje formę, czy rzeczownik wymaga dopełniacza.|zgoda;rząd|srebrną tacą:0;dach stodoły:1;grzbiet książki:1;wąskimi ulicami:0;starych murów:0;szczyt góry:1|Przymiotnik przyjmuje przypadek i liczbę rzeczownika. W drugiej grupie pytamy o określenie słowami „czego?”.
zw|typ|5|Oddziel określenia sposobu od dopełnień wymaganych w konkretnym przypadku.|przynależność;rząd|liczy sprawnie:0;szuka schronienia:1;dziękuje gościom:1;odpowiada uprzejmie:0;zarządza portem:1;pracuje wytrwale:0|Przysłówki określają sposób. Czasowniki szukać, dziękować i zarządzać wymagają odpowiednio dopełniacza, celownika i narzędnika.
zw|nad|5|Gdzie w parze stoi wyraz nadrzędny?|na początku;na końcu|zupełnie nowy:1;śpiew ptaków:0;śmiało pyta:1;pomagam bratu:0;plan wyprawy:0;wysokim drzewem:1|Pytaj od wyrazu nadrzędnego. Nowy w jakim stopniu? Śpiew czyj? Pyta jak?
sl|rodz|5|Oddziel formy wyrazu „ogród” od nowych wyrazów z tej rodziny.|forma wyrazu;wyraz pochodny|ogrodem:0;ogródek:1;ogrodnik:1;ogrodami:0;ogrodowy:1;ogrodach:0|Odmiana zmienia formę. Ogrodnik nazywa osobę, ogródek to mały ogród, a ogrodowy jest przymiotnikiem.
sl|bud|5|Jaką funkcję ma przyrostek w podanych nazwach?|osoba;miejsce|pływak:0;lakiernia:1;spawacz:0;kwiaciarnia:1;drukarnia:1;nauczyciel:0|Rozróżnij wykonawcę czynności i miejsce pracy lub sprzedaży.
sl|zloz|5|Znajdź samogłoskę łączącą człony złożenia.|-o-;-i-|samolot:0;woziwoda:1;wodociąg:0;łamigłówka:1|Wskaż granicę dwóch podstaw słowotwórczych.
fo|gl|5|Jaką rolę pełni litera i w tych słowach?|samogłoska i znak miękkości;tylko znak miękkości|sito:0;siatka:1;cisza:0;ciasto:1;ziarno:1;zima:0|Przed spółgłoską w tych słowach i tworzy sylabę. Przed samogłoską oznacza tylko miękkość poprzedniej spółgłoski.
fo|upod|5|Czy na końcu słowa wypowiedzianego osobno zachodzi ubezdźwięcznienie?|tak;nie|klub:0;las:1;próg:0;plac:1;choć:1;wóz:0|Na końcu słyszymy p zamiast b, k zamiast g i s zamiast z. W pozostałych przykładach końcowa spółgłoska już jest bezdźwięczna.
fo|syl|5|Policz sylaby, uważając na i przed samogłoską.|dwie;trzy;cztery|siano:0;ziemniaki:1;malowanie:2;ciocia:0;niedziela:1;gotowanie:2|Porównaj podział na sylaby – sia-no, ziem-nia-ki, ma-lo-wa-nie, cio-cia, nie-dzie-la, go-to-wa-nie.
nd|pi|5|Ten sam przyimek, różne przypadki. Określ przypadek po „na”.|biernik;miejscownik|na półkę:0;na dachu:1;na polanę:0;na schodach:1;na scenie:1;na stół:0|Kierunek w tych przykładach łączy się z biernikiem, a miejsce z miejscownikiem.
nd|sp|5|Które spójniki wprowadzają zdanie podrzędne?|podrzędne;współrzędne|ponieważ:0;lecz:1;chociaż:0;albo:1;więc:1;jeżeli:0|Ponieważ wprowadza przyczynę, chociaż przyzwolenie, a jeżeli warunek.
nd|pt|5|Jak działa słowo „czy” w tych wypowiedzeniach?|partykuła pytająca;spójnik wyboru|Czy to działa?:0;Sok czy woda?:1;Czy już pora?:0;Pies czy kot?:1;Dziś czy jutro?:1;Czy mogę wejść?:0|Na początku tych pytań czy wprowadza pytanie o rozstrzygnięcie. Między możliwościami łączy je jako spójnik.
sk|rown|5|Oddziel zdania z osobową formą czasownika od równoważników.|zdanie;równoważnik|Natychmiast wyjdź!:0;Uwaga na schody!:1;Kto tam?:1;Będę czekać.:0;Czas na przerwę.:1;Zaczekajmy.:0|Wyjdź, będę i zaczekajmy to formy czasownika. Pozostałe wypowiedzenia nie mają orzeczenia.
sk|zl|5|Rozpoznaj, czy jedno zdanie składowe odpowiada na pytanie postawione od drugiego.|podrzędnie złożone;współrzędnie złożone|Wstał, gdy zapiał kogut.:0;Zadzwonił, ale nikt nie odebrał.:1;Zwolnij, bo jest ślisko.:0;Dzwonek zabrzmiał i drzwi się otworzyły.:1|Gdy zapiał kogut odpowiada na pytanie „kiedy?”, a bo jest ślisko na pytanie „dlaczego?”.
sk|typ|5|Policz orzeczenia. Uważaj na czas przyszły złożony.|jedno;dwa|Będziemy rysować mapę.:0;Kto wie, gdzie jesteśmy?:1;Będę czytał do wieczora.:0;Kiedy wstaniesz, zadzwoń.:1;Jutro będzie padać.:0|Formy będziemy rysować, będę czytał i będzie padać tworzą po jednym orzeczeniu.`;

export const X11_PICK = `
5|sp|Ponieważ/sp zapadł/cz zmrok/rz , zapaliliśmy/cz latarki/rz i/sp ruszyliśmy/cz dalej/ps .
5|pi|Między/pi półkami/rz z/pi książkami/rz znalazłem/cz przejście/rz do/pi czytelni/rz .
5|pt|Nie/pt wiem/cz , czy/sp zdążę/cz , ale/sp nie/pt zrezygnuję/cz .
5|cz|Czy/pt umiałbyś/cz wyjaśnić/cz , dlaczego/zm balon/rz unosi/cz się/zm ?
5|pm|Na/pi stromym/pm zboczu/rz górskiego/pm szlaku/rz leżały/cz mokre/pm kamienie/rz .
5|rz|Odwaga/rz i/sp cierpliwość/rz pomogły/cz załodze/rz przetrwać/cz burzę/rz .
5|ps|Wyjątkowo/ps ciepły/pm wiatr/rz poruszał/cz bardzo/ps delikatnie/ps gałęziami/rz .
5|lb|Pierwsze/lb trzy/lb rzędy/rz zajęli/cz zawodnicy/rz z/pi dwóch/lb drużyn/rz .`;

export const X11_MAP = `
5|Wczoraj:ok młoda:przyd badaczka:pod pokazała:orz uczniom:dop skamieniałość:dop
5|Pod_mostem:ok cicho:ok płynęła:orz szeroka:przyd rzeka:pod
5|Z_powodu_ulewy:ok organizatorzy:pod odwołali:orz wieczorny:przyd koncert:dop
5|Mały:przyd statek:pod jest_symbolem:orz portu:przyd
5|Jutro:ok nasi:przyd sąsiedzi:pod będą_sadzić:orz drzewa:dop
5|Na_scenie:ok aktorka:pod recytowała:orz wiersz:dop poety:przyd
5|Przed_świtem:ok piekarz:pod upiekł:orz świeży:przyd chleb:dop
5|Żółte:przyd liście:pod drzew:przyd powoli:ok opadały:orz na_ziemię:ok`;

export const X11_BUILD = `
zw|typ|5|uczniowie;przyglądali się;niezwykłemu;zjawisku|niezwykłym;zjawiska|.
zw|typ|5|dyrygent;kierował;szkolną;orkiestrą|szkolnej;orkiestrę|.
nd|pi|5|wbrew;ponurym;prognozom;zaświeciło słońce|ponurych;prognozami|.
nd|pi|5|dzięki;wspólnej;pracy;ukończyliśmy projekt|wspólną;pracę|.
sk|typ|5|czy;obie;drużyny;dotarły do mety|obaj;drużynom|?
sl|rodz|4|w;czytelni;czytelnicy;przeglądają czasopisma|czytelnię;czytelnikami|.
fo|dzw|4|spółgłoska b;ma;bezdźwięczny;odpowiednik|bezdźwięcznego;odpowiednikiem|.
sk|typ|5|pięcioro;dzieci;zbudowało;model rakiety|dzieciom;zbudowali|.`;
