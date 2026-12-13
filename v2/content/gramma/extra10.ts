/* GRAMMA – bank, partia 10: poziom 5 i cienkie działy (zw, sl, fo, nd, sk, cs), pary, sortowanie, konstruktor. */
export const X10_CHOICE = `zw|nad|5|W związku „książka brata” wyrazem podrzędnym jest…|brata*;książka;oba;żaden|Książka czyja? – brata.
zw|nad|5|W związku „dwa koty” wyrazem nadrzędnym jest…|koty*;dwa;oba;żaden|Pytamy od rzeczownika: ile kotów? – dwa.
zw|typ|5|Który związek jest związkiem przynależności?|dom sąsiada*;nowy dom;czytać książkę;szybko biec|Dom czyj? – sąsiada.
zw|typ|4|Wyrażenie „kupić kota w worku” oznacza…|kupić coś nieznanego*;kupić zwierzę;kupować worki;być kotem|To związek frazeologiczny: kupić coś, nie wiedząc, jakie jest.
zw|typ|4|Wyrażenie „mieć dwie lewe ręce” oznacza…|być niezdarnym*;mieć lewe ręce;być leworęcznym;być silnym|To związek frazeologiczny: nie umieć niczego zrobić zręcznie.
zw|typ|4|Wyrażenie „nosić głowę wysoko” oznacza…|być dumnym*;mieć długą szyję;być wysokim;spać bez poduszki|To związek frazeologiczny: być pewnym siebie, dumnym.
sl|bud|4|Wyraz „przedszkole” ma przedrostek…|przed-*;-szkol-;-e;szkoł-|Przed-szkol-e: przed- to przedrostek.
sl|bud|4|Wyraz „podręcznik” ma przyrostek…|-nik*;pod-;-ręcz-;-ek|Pod-ręcz-nik: -nik to przyrostek.
sl|bud|5|Wyraz „nauczycielka” ma przyrostek…|-ka*;na-;-ucz-;-iciel|Na-ucz-yciel-ka: -ka to przyrostek tworzący formę żeńską.
sl|zloz|4|Który wyraz jest zestawieniem?|Nowy Sącz*;samochód;parostatek;PKP|Zestawienie to dwa osobne wyrazy tworzące nazwę: Nowy Sącz.
sl|zloz|5|Co oznacza skrót „np.”?|na przykład*;nie przychodzić;następny punkt;nowy plan|Np. – na przykład.
sl|zloz|5|Co oznacza skrót „tzw.”?|tak zwany*;to znaczy wyraz;to jest zwykle;także zwany|Tzw. – tak zwany.
sk|typ|4|Zdanie „Jak tu pięknie!” jest…|wykrzyknikowe*;pytające;rozkazujące;oznajmujące bez emocji|Wyraża emocje, kończy się wykrzyknikiem.
sk|zl|5|Ile zdań składowych ma „Wróciłem, bo padało, a było zimno”?|trzy*;dwa;jedno;cztery|Wróciłem; bo padało; a było zimno – trzy orzeczenia.
sk|rown|5|W zdaniu „Czytam, ponieważ lubię” zdanie podrzędne wyraża…|przyczynę*;cel;czas;miejsce|Ponieważ lubię – przyczyna.
sk|rown|5|W zdaniu „Uczę się, żeby zdać test” zdanie podrzędne wyraża…|cel*;przyczynę;czas;miejsce|Żeby zdać test – po co się uczę? – cel.
sk|rown|5|W zdaniu „Gdy wróciłem, spałeś” zdanie podrzędne wyraża…|czas*;przyczynę;cel;miejsce|Gdy wróciłem – kiedy? – czas.
cs|ok|4|W zdaniu „Z radości podskoczył” okolicznik wyraża…|przyczynę*;miejsce;czas;sposób|Dlaczego podskoczył? – z radości.
cs|ok|4|W zdaniu „Biegł, żeby zdążyć” część „żeby zdążyć” wyraża…|cel*;przyczynę;miejsce;czas|Po co biegł? – żeby zdążyć.
cs|mapa|4|W zdaniu „Mój młodszy brat gra w szachy” przydawkami są…|mój i młodszy*;brat i gra;w szachy;gra i szachy|Jaki brat? – mój, młodszy.
cs|mapa|4|W zdaniu „Mama kupiła świeży chleb” dopełnieniem jest…|chleb*;mama;kupiła;świeży|Kupiła co? – chleb.
cs|mapa|5|W zdaniu „Ola jest uczennicą” orzeczeniem jest…|jest uczennicą*;jest;uczennicą;Ola|Orzeczenie imienne: łącznik + orzecznik.
cs|po|4|W zdaniu „Pada deszcz” podmiotem jest…|deszcz*;pada;oba;nie ma podmiotu|Co pada? – deszcz.
cs|po|5|W zdaniu „Pada.” brak wyrażonego podmiotu, więc zdanie jest…|bezpodmiotowe*;wykrzyknikowe;pytające;złożone|Nie da się zadać pytania kto? co? – zdanie bezpodmiotowe.
fo|gl|3|Ile głosek ma wyraz „dżem”?|trzy*;cztery;dwie;pięć|dż-e-m – trzy głoski.
fo|gl|4|Ile głosek ma wyraz „rzeka”?|cztery*;pięć;trzy;sześć|ż-e-k-a – cztery głoski (rz to jedna głoska).
fo|syl|3|Ile sylab ma wyraz „samochód”?|trzy*;dwie;cztery;pięć|Sa-mo-chód – trzy sylaby.
fo|syl|3|Ile sylab ma wyraz „przedszkole”?|trzy*;dwie;cztery;pięć|Przed-szko-le – trzy sylaby.
fo|syl|4|Ile sylab ma wyraz „nauczycielka”?|pięć*;cztery;sześć;trzy|Na-u-czy-ciel-ka – pięć sylab.
fo|dzw|4|Która para głosek to para dźwięczna – bezdźwięczna?|d – t*;b – d;p – k;s – sz|D jest dźwięczne, t bezdźwięczne.
fo|dzw|4|Która para głosek to para dźwięczna – bezdźwięczna?|z – s*;t – k;p – t;ch – k|Z jest dźwięczne, s bezdźwięczne.
nd|pi|4|Przyimek „wbrew” łączy się z…|celownikiem*;dopełniaczem;biernikiem;narzędnikiem|Wbrew komu? czemu? – celownik.
nd|sp|4|Który spójnik wyraża cel?|żeby*;ponieważ;więc;gdy|Żeby – po co?
nd|sp|4|Który spójnik wyraża przyczynę?|ponieważ*;żeby;gdy;chociaż|Ponieważ – dlaczego?
nd|sp|4|Który spójnik wyraża czas?|gdy*;ponieważ;żeby;więc|Gdy – kiedy?
`;
export const X10_SORT = `sk|zl|3|Przypisz zdania do rodzajów.|pojedyncze;złożone|Ola czyta.:0;Ola czyta, a Ewa pisze.:1;Pada deszcz.:0;Gdy pada, siedzę w domu.:1|Pojedyncze – jedno orzeczenie; złożone – dwa lub więcej.
cs|ok|3|Przypisz okoliczniki do rodzajów.|czas;miejsce;sposób|wczoraj:0;w parku:1;cicho:2;rano:0;na stole:1;szybko:2|Kiedy? – czas; gdzie? – miejsce; jak? – sposób.
cs|mapa|3|Przypisz wyrazy do części zdania.|podmiot;orzeczenie;dopełnienie|Ola:0;czyta:1;książkę:2;Tomek:0;pisze:1;list:2|Kto? – podmiot; co robi? – orzeczenie; co? – dopełnienie.
cm|rozp|3|Przypisz wyrazy do części mowy.|rzeczownik;czasownik;przymiotnik;przysłówek|radość:0;biegać:1;wysoki:2;szybko:3;stół:0;pisać:1;mały:2;wolno:3|Radość, stół – rzeczowniki; biegać, pisać – czasowniki; wysoki, mały – przymiotniki; szybko, wolno – przysłówki.
rz|rodz|3|Przypisz rzeczowniki do liczby.|liczba pojedyncza;liczba mnoga|dom:0;domy:1;kot:0;koty:1;okno:0;okna:1|Dom, kot, okno – jeden; domy, koty, okna – wiele.
cz|os|3|Przypisz formy do liczby.|liczba pojedyncza;liczba mnoga|czytam:0;czytamy:1;piszesz:0;piszecie:1;idzie:0;idą:1|Czytam, piszesz, idzie – jedna osoba; czytamy, piszecie, idą – wiele.
pm|stop|4|Przypisz formy do stopni.|równy;wyższy;najwyższy|dobry:0;lepszy:1;najlepszy:2;zły:0;gorszy:1;najgorszy:2|Dobry, zły – stopień równy; lepszy, gorszy – wyższy; najlepszy, najgorszy – najwyższy.
ps|stop|4|Przypisz formy do stopni.|równy;wyższy;najwyższy|dobrze:0;lepiej:1;najlepiej:2;wysoko:0;wyżej:1;najwyżej:2|Dobrze, wysoko – równy; lepiej, wyżej – wyższy; najlepiej, najwyżej – najwyższy.
zm|rodz|4|Przypisz zaimki do rodzajów.|osobowy;dzierżawczy;wskazujący;pytający|ja:0;mój:1;ten:2;kto:3;my:0;nasz:1;tamten:2;co:3|Ja, my – osobowe; mój, nasz – dzierżawcze; ten, tamten – wskazujące; kto, co – pytające.
nd|sp|4|Przypisz spójniki do rodzajów.|łączny;przeciwstawny;wynikowy|i:0;ale:1;więc:2;oraz:0;lecz:1;dlatego:2|I, oraz – łączą; ale, lecz – przeciwstawiają; więc, dlatego – wskazują wynik.
fo|dzw|3|Przypisz głoski do dźwięcznych i bezdźwięcznych.|dźwięczne;bezdźwięczne|d:0;t:1;g:0;k:1;b:0;p:1;z:0;s:1|D, g, b, z – dźwięczne; t, k, p, s – bezdźwięczne.
sl|zloz|3|Przypisz wyrazy do rodzaju.|złożenie;skrótowiec|samochód:0;parostatek:0;PKP:1;ONZ:1|Samochód i parostatek – złożenia; PKP i ONZ – skrótowce.
prz|formy|4|Przypisz formy do liczby.|liczba pojedyncza;liczba mnoga|kota:0;kotów:1;dziecku:0;dzieciom:1;domu:0;domów:1|Kota, dziecku, domu – jedno; kotów, dzieciom, domów – wiele.
lb|rodz|3|Przypisz liczebniki do rodzajów.|główny;porządkowy|trzy:0;trzeci:1;pięć:0;piąty:1;dziesięć:0;dziesiąty:1|Trzy, pięć, dziesięć – ile?; trzeci, piąty, dziesiąty – który z kolei?
`;
export const X10_PAIRS = `zw|typ|3|Połącz związek frazeologiczny ze znaczeniem.|mieć muchy w nosie=być w złym humorze;kupić kota w worku=kupić coś nieznanego;wziąć nogi za pas=uciec;lać jak z cebra=mocno padać|
sl|zloz|3|Połącz skrót z rozwinięciem.|np.=na przykład;tzw.=tak zwany;itd.=i tak dalej;m.in.=między innymi|
sl|bud|3|Połącz wyraz z jego rodziną.|dom=domek;las=leśny;woda=wodny;pisać=pismo|
fo|syl|3|Połącz wyraz z liczbą sylab.|kot=1;okno=2;samochód=3;nauczyciel=4;matematyka=5|
cz|tryb|3|Połącz formę czasownika z trybem.|czytam=oznajmujący;czytaj=rozkazujący;czytałbym=przypuszczający|
cz|czas|3|Połącz formę czasownika z czasem.|czytałem=przeszły;czytam=teraźniejszy;będę czytać=przyszły|
prz|pyt|3|Połącz przypadek z pytaniem.|mianownik=kto? co?;dopełniacz=kogo? czego?;celownik=komu? czemu?;biernik=kogo? co?;narzędnik=z kim? z czym?;miejscownik=o kim? o czym?|
rz|rodz|3|Połącz rzeczownik z rodzajem.|stół=męski;lampa=żeński;okno=nijaki|
nd|sp|4|Połącz spójnik z funkcją.|żeby=cel;ponieważ=przyczyna;gdy=czas;więc=wynik|
zm|rodz|3|Połącz zaimek z rodzajem zaimka.|ja=osobowy;mój=dzierżawczy;ten=wskazujący;kto=pytający|
lb|form|4|Połącz liczbę z zapisem słownym.|13=trzynaście;15=piętnaście;30=trzydzieści;100=sto;300=trzysta|
cs|ok|3|Połącz okolicznik z jego rodzajem.|wczoraj=czasu;w parku=miejsca;cicho=sposobu;z radości=przyczyny|
`;
export const X10_BUILD = `nd|sp|3|Padał deszcz;więc;zostałem w domu|bo;zostałeś|.
nd|sp|3|Lubię lody;ale;nie lubię zimna|więc;nie lubi|.
sk|zl|4|Wiem;że;przyjdziesz|ze;przyjdzie|.
sk|zl|4|Cieszę się;że;wygrałeś|ze;wygrali|.
cs|ok|3|Wczoraj;byliśmy;w kinie|byli;kino|.
cs|ok|3|Dzieci;bawią się;w parku|bawi się;park|.
cz|os|3|My;czytamy;książki|czytam;książka|.
cz|os|3|Oni;piszą;listy|piszę;lista|.
zm|form|3|Daję;im;prezent|ich;prezenty|.
zm|form|3|Rozmawiam;z nim;o szkole|z niego;o szkołę|.
prz|formy|3|Tata;jedzie;do Warszawy|do Warszawę;Warszawa|.
sk|typ|3|Kiedy;wrócisz;do domu|wracasz;domu|?|Kiedy
lb|form|3|Mam;trzy siostry;i dwóch braci|trzech siostry;dwie braci|.
`;
