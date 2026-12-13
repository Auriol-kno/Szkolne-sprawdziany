/* GRAMMA – bank, partia 7: uzupełnienie cienkich działów (zw, sl, sk, fo, nd, rz) i mieszane zadania Wielkiego testu (luki, Detektyw). */
export const X7_CHOICE = `zw|typ|1|Związek wyrazów to…|dwa lub więcej wyrazów połączonych znaczeniem*;jeden wyraz;samo zdanie;litera z kropką|Związek wyrazów składa się z co najmniej dwóch wyrazów.
zw|typ|1|Który zapis jest związkiem wyrazów?|czerwony kwiat*;kwiat;czerwony;czerwono|„Czerwony kwiat” – dwa wyrazy połączone znaczeniem.
zw|typ|2|W związku „zielona trawa” wyrazem nadrzędnym jest…|trawa*;zielona;oba wyrazy jednakowo;żaden|Trawa jest wyrazem nadrzędnym, a „zielona” określa trawę.
zw|nad|2|W związku „mały kot” wyrazem podrzędnym jest…|mały*;kot;oba;żaden|„Mały” określa kota, więc jest podrzędny.
zw|nad|2|W związku „czytać książkę” wyrazem nadrzędnym jest…|czytać*;książkę;oba;żaden|Pytamy od czasownika: czytać co? – książkę.
zw|nad|2|W związku „piękny widok” pytanie od wyrazu nadrzędnego brzmi…|jaki widok?*;co widok?;kto widok?;kiedy widok?|Pytamy: widok jaki? – piękny.
zw|nad|3|W związku „idę do szkoły” wyrazem podrzędnym jest…|do szkoły*;idę;oba;żaden|Idę dokąd? – do szkoły.
zw|nad|3|W związku „bardzo szybko” wyrazem nadrzędnym jest…|szybko*;bardzo;oba;żaden|Szybko jak? – bardzo. Bardzo określa przysłówek „szybko”.
zw|typ|3|Który związek jest frazeologiczny?|łamać sobie głowę*;łamać patyk;ciężka głowa;głowa ucznia|Łamać sobie głowę – intensywnie myśleć.
zw|typ|3|Wyrażenie „mieć węża w kieszeni” oznacza…|być skąpym*;mieć zwierzę;mieć dużo pieniędzy;chować się|To związek frazeologiczny: być bardzo oszczędnym lub skąpym.
zw|typ|3|Wyrażenie „wpaść jak śliwka w kompot” oznacza…|trafić w złą sytuację*;wpaść do kompotu;zjeść śliwkę;przyjść nagle|To związek frazeologiczny: niespodziewanie znaleźć się w kłopotliwej sytuacji.
zw|typ|3|Wyrażenie „wziąć nogi za pas” oznacza…|uciec*;zapiąć pas;zrobić wymarsz;zdjąć buty|To związek frazeologiczny: szybko uciec.
zw|typ|4|Który wyraz jest wyrazem podrzędnym w związku „czyta głośno”?|głośno*;czyta;oba;żaden|Czyta jak? – głośno.
zw|nad|4|Związek „dom brata” składa się z wyrazu nadrzędnego…|dom*;brata;oba;żaden|Dom czyj? – brata.
zw|nad|4|W związku „widzę kota” wyraz „kota” jest w…|bierniku*;mianowniku;celowniku;narzędniku|Widzę kogo? – kota.
zw|nad|5|Który związek jest związkiem zgody?|nowy dom*;kupić dom;dom brata;idę do domu|W „nowy dom” przymiotnik zgadza się z rzeczownikiem w rodzaju i liczbie.
zw|nad|5|Który związek jest związkiem rządu?|czytać książkę*;nowy dom;mała dziewczynka;zielona trawa|Czasownik „czytać” rządzi formą rzeczownika (biernik).
sl|rodz|1|Który wyraz należy do rodziny wyrazów „dom”?|domek*;stół;drzwi;okno|Domek ma ten sam rdzeń: dom.
sl|rodz|2|Który wyraz należy do rodziny wyrazów „morze”?|morski*;mrówka;mur;mara|Morski ma rdzeń mor-: morze, morski.
sl|rodz|2|Który wyraz nie należy do rodziny wyrazów „woda”?|wół*;wodny;wodnik;podwodny|Wół to inny wyraz bez rdzenia wod-.
sl|rodz|3|Który wyraz należy do rodziny wyrazów „pisać”?|pismo*;pisk;piszczeć;pić|Pismo, napis, podpis – ten sam rdzeń pis-.
sl|bud|2|Wyraz „zielony” ma rdzeń…|ziel-*;zie;on;zielo|Ziel-ony: ziel- to rdzeń, -ony to końcówka.
sl|bud|2|Który wyraz ma przedrostek?|odjechać*;jechać;jazda;jeździec|Od-jechać: od- to przedrostek.
sl|bud|3|Który wyraz ma przyrostek -ek?|domek*;dom;domowy;domownik|Dom-ek: -ek to przyrostek zdrabniający.
sl|bud|3|Który wyraz jest zdrobnieniem?|kotek*;kot;kocur;kotka|Kotek – zdrobnienie od „kot”.
sl|bud|3|Który wyraz jest zgrubieniem?|domisko*;dom;domek;domowy|Domisko – zgrubienie od „dom”.
sl|zloz|2|Który wyraz jest złożony?|samochód*;szkoła;lampa;stół|Samochód: sam + chód.
sl|zloz|3|Który wyraz powstał ze złożenia?|wodospad*;woda;spadek;wodny|Wodospad: woda + spadać.
sl|zloz|3|Który zapis jest skrótowcem?|PKP*;pan;pani;profesor|PKP – Polskie Koleje Państwowe.
sl|zloz|4|Złożenie „czerwono-biały” piszemy…|z łącznikiem*;łącznie;osobno;ze spacją|Przymiotniki równorzędne łączymy łącznikiem.
sl|zloz|4|Wyraz „dziesięciopiętrowy” to…|złożenie*;zdrobnienie;rdzeń;skrót|Dziesięć + piętro + -owy – wyraz złożony.
sk|typ|1|Zdanie kończymy…|znakiem końca zdania*;przecinkiem;cudzysłowem;spacją|Na końcu zdania stawiamy kropkę, znak zapytania lub wykrzyknik.
sk|typ|2|Które zdanie ma poprawny znak końcowy?|Czy to twój rower?*;Czy to twój rower.;Czy to twój rower!;Czy to twój rower,|Zdanie pytające kończymy znakiem zapytania.
sk|typ|2|Które zdanie wyraża polecenie?|Posprzątaj pokój.*;Posprzątałem pokój.;Pokój jest czysty.;Czy pokój jest czysty?|Posprzątaj – polecenie.
sk|zl|2|Zdanie pojedyncze ma…|jedno orzeczenie*;dwa orzeczenia;trzy orzeczenia;brak orzeczenia|Zdanie pojedyncze ma jedno orzeczenie.
sk|zl|3|Które zdanie jest pojedyncze?|Ola czyta książkę.*;Ola czyta, a Ewa pisze.;Gdy Ola czyta, jest cicho.;Ola czyta, bo lubi.|Ma jedno orzeczenie – „czyta”.
sk|zl|3|Które zdanie jest złożone?|Ola czyta, a Ewa pisze.*;Ola czyta.;Ewa pisze list.;Cicho siedzą.|Dwa orzeczenia: czyta, pisze.
sk|zl|4|Ile orzeczeń ma zdanie „Wróciłem, bo było zimno”?|dwa*;jedno;trzy;żadnego|Wróciłem i było – dwa orzeczenia.
sk|rown|3|Które zdanie jest podrzędnie złożone?|Wiem, że przyjdziesz.*;Czytam i piszę.;Czytam, ale nie piszę.;Piszę list.|Zdanie „że przyjdziesz” zależy od zdania „Wiem”.
sk|rown|4|W zdaniu „Wiem, że przyjdziesz” zdanie podrzędne to…|że przyjdziesz*;Wiem;całe zdanie;nie ma podrzędnego|„Że przyjdziesz” uzupełnia „wiem”.
sk|rown|4|Przecinek przed „ale” stawiamy…|zawsze*;nigdy;tylko po przecinku;tylko w pytaniu|Przed „ale” zawsze stawiamy przecinek.
sk|przek|4|Zdanie „Ola powiedziała: „Idę do domu”.” to…|mowa niezależna*;mowa zależna;orzeczenie imienne;przydawka|Mowa niezależna jest cytatem w cudzysłowie po dwukropku.
sk|przek|5|Zamień na mowę zależną: Ola powiedziała: „Idę do domu”.|Ola powiedziała, że idzie do domu.*;Ola powiedziała, że idę do domu.;Ola powiedziała że idzie do domu.;Ola powiedziała: idzie do domu.|W mowie zależnej zmieniamy osobę, stawiamy przecinek i „że”.
fo|gl|1|Głoska to…|najmniejszy dźwięk mowy*;litera;sylaba;wyraz|Głoska to najmniejszy dźwięk wyodrębniony w mowie.
fo|gl|1|Ile głosek ma wyraz „ma”?|dwie*;jedną;trzy;cztery|M-a – dwie głoski.
fo|gl|2|Ile liter ma wyraz „deszcz”?|sześć*;cztery;pięć;siedem|D-e-s-z-c-z – sześć liter.
fo|gl|2|Ile głosek ma wyraz „deszcz”?|cztery*;sześć;pięć;trzy|d-e-sz-cz – cztery głoski (sz i cz to po jednej głosce).
fo|gl|2|Ile głosek ma wyraz „szkoła”?|pięć*;sześć;cztery;siedem|sz-k-o-ł-a – pięć głosek (sz to jedna głoska).
fo|syl|1|Ile sylab ma wyraz „mama”?|dwie*;jedną;trzy;cztery|Ma-ma – dwie sylaby.
fo|syl|1|Ile sylab ma wyraz „komputer”?|trzy*;dwie;cztery;pięć|Kom-pu-ter – trzy sylaby.
fo|syl|2|Ile sylab ma wyraz „rodzina”?|trzy*;dwie;cztery;pięć|Ro-dzi-na – trzy sylaby.
fo|dzw|2|Która para zawiera głoskę dźwięczną i bezdźwięczną?|b – p*;b – d;p – t;k – s|B jest dźwięczne, p jest bezdźwięczne.
fo|dzw|3|Która głoska jest bezdźwięczna?|t*;d;b;g|T jest bezdźwięczne; d, b, g są dźwięczne.
fo|dzw|3|Która głoska jest bezdźwięczna?|s*;z;ż;w|S jest bezdźwięczne; z, ż, w są dźwięczne.
fo|upod|4|W wyrazie „chleb” końcową głoskę wymawiamy jak…|p*;b;t;k|Utrata dźwięczności na końcu wyrazu: chleb [chlep].
nd|pi|2|Który wyraz jest przyimkiem?|przed*;i;lecz;nie|Przed domem – przyimek.
nd|pi|2|Który wyraz jest przyimkiem?|nad*;ale;czy;ojej|Nad stołem – przyimek.
nd|pi|3|Przyimek „do” łączy się z…|dopełniaczem*;celownikiem;biernikiem;narzędnikiem|Do kogo? czego? – dopełniacz.
nd|pi|3|Przyimek „ku” łączy się z…|celownikiem*;dopełniaczem;biernikiem;narzędnikiem|Ku komu? czemu? – celownik.
nd|pi|3|Przyimek „na” (np. na stole) łączy się z…|miejscownikiem*;mianownikiem;celownikiem;wołaczem|Na czym? – miejscownik: na stole.
nd|sp|2|Który wyraz jest spójnikiem?|ale*;przed;ojej;nie|Ale łączy zdania lub wyrazy.
nd|sp|2|Który wyraz jest spójnikiem?|oraz*;nad;hura;nie|Oraz łączy wyrazy.
nd|sp|3|Spójnik „ale” jest spójnikiem…|przeciwstawnym*;łącznym;rozłącznym;wynikowym|Ale łączy przeciwstawne treści.
nd|sp|3|Spójnik „więc” jest spójnikiem…|wynikowym*;łącznym;rozłącznym;przeciwstawnym|Więc wskazuje wynik.
nd|sp|3|Spójnik „i” jest spójnikiem…|łącznym*;przeciwstawnym;rozłącznym;wynikowym|I łączy treści.
nd|pt|2|Który wyraz jest partykułą pytającą?|czy*;nad;lecz;ojej|Czy lubisz lody? – czy to partykuła.
nd|pt|3|Który wyraz jest partykułą?|tylko*;nad;ojej;kot|W zdaniu „Mam tylko dwa jabłka” tylko ogranicza liczbę.
nd|wy|2|Który wyraz jest wykrzyknikiem?|hurra*;nad;kot;wolno|Hurra! – wyraża radość.
nd|wy|2|Który wyraz jest wykrzyknikiem?|auć*;przed;i;czy|Auć! – wyraża ból.
nd|wy|3|Który wyraz jest wykrzyknikiem?|fuj*;nad;lecz;nie|Fuj! – wyraża obrzydzenie.
rz|zyw|2|Który rzeczownik jest nieżywotny?|stół*;kot;chłopiec;ptak|Stół nie jest istotą żywą.
rz|zyw|3|Który rzeczownik jest osobowy?|nauczyciel*;pies;kot;stół|Nauczyciel to osoba.
rz|wl|2|Który wyraz piszemy wielką literą?|Gdańsk*;miasto;rzeka;ulica|Gdańsk to nazwa własna.
rz|wl|2|Który wyraz piszemy małą literą?|rzeka*;Wisła;Polska;Kraków|Rzeka to nazwa pospolita.
rz|konk|2|Który rzeczownik jest konkretny?|rower*;radość;smutek;miłość|Rower to rzecz, którą można zobaczyć.
rz|konk|2|Który rzeczownik jest abstrakcyjny?|miłość*;kot;rower;stół|Miłość to uczucie, którego nie widać.
rz|konk|3|Który rzeczownik jest abstrakcyjny?|przyjaźń*;przyjaciel;kolega;koleżanka|Przyjaźń to pojęcie, a nie osoba.
rz|rodz|2|Rzeczownik „kot” ma rodzaj…|męski*;żeński;nijaki;niemęskoosobowy|Ten kot – rodzaj męski.
rz|rodz|2|Rzeczownik „szkoła” ma rodzaj…|żeński*;męski;nijaki;męskoosobowy|Ta szkoła – rodzaj żeński.
rz|rodz|3|Rzeczownik „zwierzę” ma rodzaj…|nijaki*;męski;żeński;męskoosobowy|To zwierzę – rodzaj nijaki.
rz|rodz|3|Rzeczownik „dziewczynka” ma rodzaj…|żeński*;męski;nijaki;męskoosobowy|Ta dziewczynka – rodzaj żeński.
test|mix|2|Które zdanie jest poprawne ortograficznie?|W lesie rośnie wysokie drzewo.*;W lesie rośnie wysokie dzewo.;W lesie rośnie wysokie drzeewo.;W lesie rośnie wysokie rzewo.|Drzewo – piszemy „drz”.
test|mix|2|Które zdanie jest poprawne ortograficznie?|Chłopiec ma nowy rower.*;Hłopiec ma nowy rower.;Chłopiec ma nowy rowur.;Chlopiec ma nowy rower.|Chłopiec – piszemy „ch” i „ł”.
test|mix|3|Które zdanie jest poprawne ortograficznie?|Jutro pójdę do lekarza.*;Jutro pujdę do lekarza.;Jutro pójdę do lekaża.;Jutro pójde do lekarza.|Pójdę – piszemy „ó” i „ę”.
test|mix|3|Które zdanie jest poprawne ortograficznie?|Mama kupiła chleb w sklepie.*;Mama kupiła hleb w sklepie.;Mama kupiła chlep w sklepie.;Mama kupiła chleb w skleppie.|Chleb – piszemy „ch” i „b”.
test|mix|3|Które zdanie jest poprawne ortograficznie?|Żaba skacze po trawie.*;Rzaba skacze po trawie.;Żaba skacze po trawe.;Zaba skacze po trawie.|Żaba – piszemy „ż”.
test|mix|3|Które zdanie jest poprawne ortograficznie?|Szczęśliwy chłopiec biegnie.*;Szczęśliwy hłopiec biegnie.;Szczęśliwy chłopiec bieknie.;Szczęsliwy chłopiec biegnie.|Szczęśliwy i chłopiec – poprawna pisownia.
test|mix|4|Które zdanie jest poprawne?|Bez ciebie nie pójdę.*;Bez ciebie nie pujdę.;Bez ciebie niepójdę.;Bez cię bie nie pójdę.|Bez ciebie – dopełniacz; nie pójdę – „nie” osobno.
test|mix|4|Które zdanie zawiera okolicznik miejsca?|Dzieci bawią się w parku.*;Dzieci bawią się wesoło.;Dzieci bawią się wczoraj.;Dzieci bawią się w zabawę.|Gdzie? – w parku.
test|mix|4|Które zdanie zawiera okolicznik sposobu?|Ola mówi cicho.*;Ola mówi wczoraj.;Ola mówi w domu.;Ola mówi z koleżanką.|Jak? – cicho.
test|mix|4|Które zdanie zawiera okolicznik czasu?|Pada deszcz od rana.*;Pada deszcz mocno.;Pada deszcz w ogrodzie.;Pada deszcz na pole.|Od kiedy? – od rana.
test|mix|5|Wskaż zdanie złożone podrzędnie.|Cieszę się, że przyszedłeś.*;Cieszę się i śpiewam.;Cieszę się, ale płaczę.;Cieszę się z prezentu.|Zdanie „że przyszedłeś” jest podrzędne.
test|mix|5|Wskaż zdanie złożone współrzędnie.|Ola czyta, a Ewa pisze.*;Cieszę się, że przyszedłeś.;Gdy wróciłem, spała.;Wiem, że idziesz.|Dwa równorzędne zdania połączone spójnikiem „a”.
`;
export const X7_GAP = `test|mix|1|Ala ma ___ kota. (jeden)|jednego|Biernik rodzaju męskiego (żywotny): jednego kota.
test|mix|1|Wczoraj ___ do kina. (ja, pójść)|poszedłem;poszłam|Czas przeszły: poszedłem (r. męski) lub poszłam (r. żeński).
test|mix|2|Nie lubię ___ zimy. (zima)|zimy|Po przeczeniu – dopełniacz: zimy.
test|mix|2|Pomagam ___ w nauce. (brat)|bratu|Komu? – celownik: bratu.
test|mix|2|Idziemy z ___ na spacer. (pies)|psem|Z kim? – narzędnik: z psem.
test|mix|2|Opowiadam o ___ . (wakacje)|wakacjach|O czym? – miejscownik l. mn.: o wakacjach.
test|mix|2|Wczoraj ___ (my, grać) w piłkę.|graliśmy|Czas przeszły, 1. os. l. mn.: graliśmy.
test|mix|3|Jutro ___ (ona, pójść) do szkoły.|pójdzie|Czas przyszły prosty: pójdzie.
test|mix|3|Nie mam ___ (siostra).|siostry|Po przeczeniu – dopełniacz: siostry.
test|mix|3|Dziękuję ___ (mama) za obiad.|mamie|Komu? – celownik: mamie.
test|mix|3|Spotkałem ___ (kolega) w parku.|kolegę|Spotkałem kogo? – biernik: kolegę.
test|mix|3|Rozmawiam z ___ (kolega).|kolegą|Z kim? – narzędnik: z kolegą.
test|mix|3|To jest ___ (dobry, st. najwyższy) uczeń w klasie.|najlepszy|Dobry – lepszy – najlepszy.
test|mix|3|Mów ___ (głośno, st. wyższy).|głośniej|Głośno – głośniej.
test|mix|4|Gdybym miał czas, ___ (ja, czytać, tryb przypuszczający) książkę.|czytałbym;czytałabym|Tryb przypuszczający: czytałbym (r. męski) lub czytałabym (r. żeński).
test|mix|4|Na stole leżą ___ (4) jabłka.|cztery|Cztery jabłka.
test|mix|4|Mam ___ (2) braci.|dwóch|Bracia – rodzaj męskoosobowy: dwóch.
test|mix|4|W domu nie ma ___ (rodzice).|rodziców|Nie ma kogo? – dopełniacz l. mn.: rodziców.
test|mix|4|Rozmawiam z ___ (koledzy).|kolegami|Z kim? – narzędnik l. mn.: z kolegami.
test|mix|5|Opowiadam ___ (dzieci) bajkę.|dzieciom|Komu? – celownik l. mn.: dzieciom.
test|mix|5|Idę z ___ (dziecko) do lekarza.|dzieckiem|Z kim? – narzędnik: dzieckiem.
`;
export const X7_FIX = `test|mix|2|Ala ma *dwa* siostry.|dwie;dwa;dwoje|Siostry – rodzaj żeński: dwie siostry.
test|mix|3|Widzę *tą* książkę na stole.|tę;ta;tej|Widzę co? – biernik: tę książkę.
test|mix|3|Nie mam *książkę*.|książki;książka;książką|Po przeczeniu – dopełniacz: książki.
test|mix|3|Rozmawiam z *kolegę*.|kolegą;koledze;kolega|Z kim? – narzędnik: z kolegą.
test|mix|3|Dziękuję *koleżanką*.|koleżance;koleżankę;koleżanki|Dziękuję komu? – celownik: koleżance.
test|mix|3|Jedziemy do *Warszawa*.|Warszawy;Warszawa;Warszawą|Do czego? – dopełniacz: do Warszawy.
test|mix|3|Chłopcy *szedł* do parku.|szli;szedł;szła|Chłopcy – rodzaj męskoosobowy: szli.
test|mix|4|*Włanczam* telewizor.|Włączam;Włanczam;Włonczam|Piszemy „włączam” przez „łą”.
test|mix|4|Mam *dwóch* siostry.|dwie;dwa;dwoje|Siostry – rodzaj żeński: dwie siostry.
test|mix|4|*Niewiedziałem* tego.|Nie wiedziałem;Niewiedziałem;Ni wiedziałem|Partykułę „nie” z czasownikami piszemy osobno.
test|mix|5|Wczoraj *poszłem* do kina.|poszedłem;poszłem;poszedł|Czasownik „pójść” w czasie przeszłym: poszedłem.
`;
