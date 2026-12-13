/* GRAMMA – bank, partia 2: zadania wyboru (przymiotnik, przysłówek, liczebnik, zaimek, wyrazy nieodmienne). Format jak w extra1.ts. */
export const X2_CHOICE = `pm|rozp|1|Które pytanie zadajemy do przymiotnika?|jaki?*;co robi?;gdzie?;ile?|Przymiotnik nazywa cechę i odpowiada na pytania jaki? jaka? jakie? który?
pm|rozp|1|Jaki przymiotnik pasuje do rzeczownika „trawa”?|zielona*;zielony;zielone;zielonych|Trawa jest rodzaju żeńskiego, więc: zielona trawa.
pm|rozp|1|Jaki przymiotnik pasuje do rzeczownika „dom”?|duży*;duża;duże;dużą|Dom jest rodzaju męskiego, więc: duży dom.
pm|rozp|1|Jaki przymiotnik pasuje do rzeczownika „okno”?|otwarte*;otwarty;otwarta;otwartą|Okno jest rodzaju nijakiego, więc: otwarte okno.
pm|rozp|2|Który wyraz jest przymiotnikiem?|ciekawy*;ciekawie;ciekawość;ciekawić|Ciekawy – jaki? Ciekawie to przysłówek, ciekawość to rzeczownik, a ciekawić – czasownik.
pm|rozp|2|Który wyraz jest przymiotnikiem?|szybki*;szybko;szybkość;szybciej|Szybki – jaki? Szybko i szybciej to przysłówki, szybkość to rzeczownik.
pm|rozp|2|Który wyraz jest przymiotnikiem?|wesoły*;wesoło;wesołość;rozweselić|Wesoły – jaki? Pozostałe wyrazy to przysłówek, rzeczownik i czasownik.
pm|rozp|3|Który przymiotnik pasuje do rzeczownika „dzieci”?|wesołe*;weseli;wesoła;wesoły|Dzieci należą do rodzaju niemęskoosobowego: wesołe dzieci.
pm|rozp|3|Który przymiotnik pasuje do rzeczownika „chłopcy”?|weseli*;wesołe;wesoła;wesoły|Chłopcy – rodzaj męskoosobowy: weseli chłopcy (przy odmianie ł zmienia się w l).
pm|stop|1|Stopień wyższy od „wysoki” to…|wyższy*;najwyższy;wysoko;wysokość|Wysoki – wyższy – najwyższy.
pm|stop|1|Stopień najwyższy od „mały” to…|najmniejszy*;mniejszy;maleńki;mało|Mały – mniejszy – najmniejszy (stopniowanie nieregularne).
pm|stop|1|Stopień wyższy od „dobry” to…|lepszy*;gorszy;najlepszy;dobrzejszy|Dobry – lepszy – najlepszy.
pm|stop|1|Stopień wyższy od „zły” to…|gorszy*;lepszy;najgorszy;złeszy|Zły – gorszy – najgorszy.
pm|stop|2|Stopień wyższy od „duży” to…|większy*;dużeszy;największy;dużniejszy|Duży – większy – największy.
pm|stop|2|Stopień wyższy od „długi” to…|dłuższy*;długiejszy;najdłuższy;długszy|Długi – dłuższy – najdłuższy.
pm|stop|2|Stopień wyższy od „krótki” to…|krótszy*;krótkiejszy;najkrótszy;krótkszy|Krótki – krótszy – najkrótszy.
pm|stop|2|Stopień najwyższy od „piękny” to…|najpiękniejszy*;piękniejszy;najpięknejszy;najpięknyszy|Piękny – piękniejszy – najpiękniejszy.
pm|stop|3|Który przymiotnik nie ma stopnia wyższego?|drewniany*;ładny;szybki;mały|Przymiotniki relacyjne (od rzeczowników: drewniany, szkolny) wskazują związek z czymś, a nie cechę w różnym nasileniu.
pm|stop|3|Który przymiotnik się nie stopniuje?|szkolny*;wesoły;ciężki;głęboki|Szkolny wskazuje związek ze szkołą, a nie cechę, którą można mieć bardziej lub mniej.
pm|stop|3|Stopień wyższy od „ciepły” to…|cieplejszy*;ciepłeszy;ciepliejszy;ciepłniejszy|Ciepły – cieplejszy – najcieplejszy.
pm|stop|3|Stopień wyższy od „lekki” to…|lżejszy*;lekszy;lekkiejszy;lekczejszy|Lekki – lżejszy – najlżejszy.
pm|stop|3|Stopień wyższy od „ciężki” to…|cięższy*;ciężkiejszy;ciężeszy;ciężniejszy|Ciężki – cięższy – najcięższy.
pm|stop|3|Stopień wyższy od „stary” to…|starszy*;starzejszy;staryszy;starniejszy|Stary – starszy – najstarszy.
pm|stop|3|Stopień wyższy od „młody” to…|młodszy*;młodniejszy;młodyszy;mładszy|Młody – młodszy – najmłodszy.
pm|stop|3|Jak stopniujemy przymiotnik „zmęczony”?|bardziej zmęczony*;zmęczeńszy;zmęczniejszy;zmęczejszy|Przymiotniki utworzone od imiesłowów (zmęczony) stopniujemy opisowo: bardziej zmęczony, najbardziej zmęczony.
pm|stop|4|Który zapis jest poprawny?|Ten plecak jest cięższy niż mój.*;Ten plecak jest bardziej cięższy niż mój.;Ten plecak jest najcięższy niż mój.;Ten plecak jest cięższy od niż mój.|Nie łączymy dwóch sposobów stopniowania (bardziej cięższy) i nie dajemy stopnia najwyższego przy porównaniu dwóch rzeczy.
pm|stop|4|Który zapis jest poprawny?|To najlepszy film, jaki widziałem.*;To najbardziej lepszy film, jaki widziałem.;To bardziej najlepszy film, jaki widziałem.;To naj lepszy film, jaki widziałem.|Najlepszy to już stopień najwyższy od „dobry” – nie dodajemy „bardziej”.
pm|stop|4|Który zapis jest poprawny?|Anna jest młodsza od Marka.*;Anna jest bardziej młodsza od Marka.;Anna jest najmłodsza od Marka.;Anna jest młodsza niż od Marka.|Po stopniu wyższym używamy „od” + dopełniacz (od Marka) albo „niż” + mianownik, ale nie obu naraz.
pm|stop|5|W zdaniu „Wisła jest najdłuższą rzeką Polski” przymiotnik „najdłuższą” jest w stopniu…|najwyższym*;wyższym;równym;nie stopniuje się|Najdłuższa – porównanie ze wszystkimi rzekami kraju, więc stopień najwyższy.
pm|stop|5|W zdaniu „Wisła jest dłuższa niż Warta” przymiotnik „dłuższa” jest w stopniu…|wyższym*;najwyższym;równym;nie stopniuje się|Porównujemy dwie rzeki, więc stopień wyższy od „długi”.
ps|rozp|1|Które pytania zadajemy do przysłówka?|jak? gdzie? kiedy?*;kto? co?;jaki? który?;czyj? ile?|Przysłówek określa czynność: jak? gdzie? kiedy? w jakim stopniu?
ps|rozp|1|Który wyraz jest przysłówkiem?|szybko*;szybki;szybkość;szybować|Szybko – jak? Szybki to przymiotnik, szybkość to rzeczownik, szybować to czasownik.
ps|rozp|1|Który wyraz jest przysłówkiem?|wszędzie*;wszystko;wszyscy;wszelki|Wszędzie – gdzie? Pozostałe wyrazy to zaimki.
ps|rozp|1|Który wyraz jest przysłówkiem?|jutro*;jutrzejszy;poranek;jutrzenka|Jutro – kiedy? Jutrzejszy to przymiotnik, poranek i jutrzenka to rzeczowniki.
ps|rozp|2|Który wyraz jest przysłówkiem?|zawsze*;każdy;wszyscy;każda|Zawsze – kiedy? Pozostałe wyrazy to zaimki.
ps|rozp|2|Który wyraz jest przysłówkiem w zdaniu „Pies głośno szczeka”?|głośno*;pies;szczeka;nie ma przysłówka|Głośno – jak szczeka? Określa czasownik.
ps|rozp|2|Który wyraz jest przysłówkiem w zdaniu „Mama stale pracuje w ogrodzie”?|stale*;mama;pracuje;ogrodzie|Stale – jak często? Określa czasownik „pracuje”.
ps|rozp|2|Który wyraz jest przymiotnikiem, a nie przysłówkiem?|cichy*;cicho;ciszej;najciszej|Cichy – jaki? Pozostałe wyrazy to przysłówki: cicho, ciszej, najciszej.
ps|rozp|3|W zdaniu „Mówi bardzo wolno” wyraz [bardzo] jest…|przysłówkiem*;przymiotnikiem;zaimkiem;partykułą|Bardzo – w jakim stopniu? Określa przysłówek „wolno”.
ps|rozp|3|W zdaniu „Ta zupa jest dziś gorąca” wyraz [dziś] jest…|przysłówkiem*;przymiotnikiem;rzeczownikiem;przyimkiem|Dziś – kiedy? Określa, kiedy zupa jest gorąca.
ps|stop|1|Stopień wyższy od przysłówka „szybko” to…|szybciej*;szybszy;najszybciej;bardziej szybki|Szybko – szybciej – najszybciej.
ps|stop|1|Stopień wyższy od przysłówka „dobrze” to…|lepiej*;lepszy;gorzej;dobrzej|Dobrze – lepiej – najlepiej.
ps|stop|1|Stopień wyższy od przysłówka „źle” to…|gorzej*;gorszy;najgorzej;źlej|Źle – gorzej – najgorzej.
ps|stop|2|Stopień wyższy od przysłówka „daleko” to…|dalej*;dalszy;dalekiej;dależej|Daleko – dalej – najdalej.
ps|stop|2|Stopień wyższy od przysłówka „blisko” to…|bliżej*;bliższy;bliskiej;najbliżej|Blisko – bliżej – najbliżej.
ps|stop|2|Stopień wyższy od przysłówka „wysoko” to…|wyżej*;wyższy;wysokiej;najwyżej|Wysoko – wyżej – najwyżej.
ps|stop|2|Stopień wyższy od przysłówka „ładnie” to…|ładniej*;ładniejszy;ładnijej;ładnieszy|Ładnie – ładniej – najładniej.
ps|stop|2|Stopień wyższy od przysłówka „wolno” to…|wolniej*;wolniejszy;woleniej;wolnej|Wolno – wolniej – najwolniej.
ps|stop|3|Stopień najwyższy od przysłówka „mało” to…|najmniej*;mniej;najmało;najmniejszy|Mało – mniej – najmniej (stopniowanie nieregularne).
ps|stop|3|Stopień wyższy od przysłówka „dużo” to…|więcej*;większy;dużej;najwięcej|Dużo – więcej – najwięcej.
ps|stop|3|Stopień wyższy od przysłówka „cicho” to…|ciszej*;cichszy;cichej;cicheszy|Cicho – ciszej – najciszej.
ps|stop|3|Stopień wyższy od przysłówka „głośno” to…|głośniej*;głośniejszy;głośnej;głośneszy|Głośno – głośniej – najgłośniej.
ps|stop|3|Stopień wyższy od przysłówka „długo” to…|dłużej*;dłuższy;długiej;długszej|Długo – dłużej – najdłużej.
ps|stop|3|Stopień wyższy od przysłówka „krótko” to…|krócej*;krótszy;krótkiej;krótcej|Krótko – krócej – najkrócej.
ps|stop|3|Stopień wyższy od przysłówka „chętnie” to…|chętniej*;chętniejszy;chętnej;chętnijej|Chętnie – chętniej – najchętniej.
ps|stop|4|Który zapis jest poprawny?|Mówił ciszej niż wczoraj.*;Mówił bardziej ciszej niż wczoraj.;Mówił cichszy niż wczoraj.;Mówił najciszej niż wczoraj.|Przysłówek „ciszej” to już stopień wyższy, więc nie dodajemy „bardziej”.
ps|stop|4|Który zapis jest poprawny?|Ona biega szybciej niż ja.*;Ona biega bardziej szybciej niż ja.;Ona biega szybszy niż ja.;Ona biega najszybciej niż ja.|„Szybciej” to stopień wyższy przysłówka. „Szybszy” byłby przymiotnikiem.
ps|stop|5|W zdaniu „Marek biega najszybciej w klasie” wyraz [najszybciej] jest przysłówkiem w stopniu…|najwyższym*;wyższym;równym;nie stopniuje się|Najszybciej – porównanie z całą klasą, więc stopień najwyższy.
ps|pp|2|Który zapis jest poprawny?|Mówimy po polsku.*;Mówimy popolsku.;Mówimy Po polsku.;Mówimy po Polsku.|Wyrażenie „po polsku” piszemy osobno i małą literą.
ps|pp|2|Który zapis jest poprawny?|Rozmawiali po cichu.*;Rozmawiali pocichu.;Rozmawiali Po cichu.;Rozmawiali po-cichu.|„Po cichu” piszemy osobno.
ps|pp|2|Który zapis jest poprawny?|To naprawdę smaczne.*;To na prawdę smaczne.;To na-prawdę smaczne.;To naprawde smaczne.|Przysłówek „naprawdę” piszemy łącznie i przez „ę”.
ps|pp|2|Który zapis jest poprawny?|Wreszcie przyszedł.*;W reszcie przyszedł.;Wreście przyszedł.;Wreszcie-przyszedł.|Przysłówek „wreszcie” piszemy łącznie.
ps|pp|3|Który zapis jest poprawny?|Zjadłem dopiero obiad.*;Zjadłem do piero obiad.;Zjadłem dopiero obiat.;Zjadłem do-piero obiad.|„Dopiero” piszemy łącznie.
ps|pp|3|Który zapis jest poprawny?|Na pewno przyjdę.*;Napewno przyjdę.;Na-pewno przyjdę.;Nape wno przyjdę.|Wyrażenie „na pewno” piszemy osobno.
ps|pp|3|Który zapis jest poprawny?|Po prostu usiądź.*;Poprostu usiądź.;Po-prostu usiądź.;Pro prostu usiądź.|Wyrażenie „po prostu” piszemy osobno.
ps|pp|3|Który zapis jest poprawny?|Ucz się wszędzie.*;Ucz się wszendzie.;Ucz się wszedzie.;Ucz się wsędzie.|Przysłówek „wszędzie” pisze się przez „ę” i „dz”.
ps|pp|4|Który zapis jest poprawny?|Na przykład dziś.*;Naprzykład dziś.;Na-przykład dziś.;Na przyklad dziś.|Wyrażenie „na przykład” piszemy osobno.
ps|pp|4|Który zapis jest poprawny?|W ogóle nie wiem.*;Wogóle nie wiem.;W-ogóle nie wiem.;W ogule nie wiem.|Wyrażenie „w ogóle” piszemy osobno, z „ó”.
lb|rodz|1|Który wyraz jest liczebnikiem głównym?|siedem*;siódmy;siedmioro;siódemka|Siedem – ile? Siódmy – który z kolei? to liczebnik porządkowy.
lb|rodz|1|Który wyraz jest liczebnikiem porządkowym?|piąty*;pięć;pięcioro;piątka|Piąty – który z kolei?
lb|rodz|1|Który wyraz jest liczebnikiem zbiorowym?|czworo*;czterech;czwarty;czwórka|Czworo (dzieci) – liczebnik zbiorowy.
lb|rodz|2|Który wyraz jest liczebnikiem ułamkowym?|jedna druga*;dwa;drugi;dwoje|Jedna druga to ułamek – liczebnik ułamkowy.
lb|rodz|2|Do jakiego rodzaju liczebników należy „dziesiąty”?|porządkowych*;głównych;zbiorowych;ułamkowych|Dziesiąty – który z kolei? To liczebnik porządkowy.
lb|rodz|2|Do jakiego rodzaju liczebników należy „troje”?|zbiorowych*;głównych;porządkowych;ułamkowych|Troje (dzieci) – liczebnik zbiorowy.
lb|rodz|2|Który wyraz jest liczebnikiem nieokreślonym?|kilka*;pięć;pierwszy;dwoje|Kilka – ile? Nie wiemy dokładnie ile.
lb|rodz|3|Który wyraz jest liczebnikiem nieokreślonym?|wiele*;sto;ósmy;oboje|Wiele – ile? Liczebnik nieokreślony nie podaje dokładnej liczby.
lb|form|1|Który zapis jest poprawny?|dwie dziewczynki*;dwa dziewczynki;dwoje dziewczynki;dwóch dziewczynki|Dziewczynki są rodzaju żeńskiego, więc dwie dziewczynki.
lb|form|1|Który zapis jest poprawny?|dwa koty*;dwie koty;dwoje koty;dwóch koty|Koty są rodzaju niemęskoosobowego (zwierzę), więc dwa koty.
lb|form|2|Który zapis jest poprawny?|dwaj chłopcy*;dwie chłopcy;dwa chłopcy;dwoje chłopcy|Chłopcy są rodzaju męskoosobowego, więc dwaj chłopcy.
lb|form|2|Który zapis jest poprawny?|dwoje dzieci*;dwa dzieci;dwie dzieci;dwóch dzieci|Z rzeczownikiem „dzieci” używamy liczebnika zbiorowego: dwoje dzieci.
lb|form|2|Który zapis jest poprawny?|pięć dziewczynek*;pięć dziewczynki;pięciu dziewczynek;pięć dziewczynkami|Po liczebniku 5 rzeczownik stoi w dopełniaczu l. mn.: pięć dziewczynek.
lb|form|2|Który zapis jest poprawny?|trzy książki*;trzy książek;trzej książki;troje książki|Trzy książki – liczebnik 3 łączy się z mianownikiem l. mn.
lb|form|3|Który zapis jest poprawny?|Przyszło pięciu chłopców.*;Przyszło pięciu chłopcy.;Przyszła pięć chłopców.;Przyszli pięć chłopcem.|Z rzeczownikiem męskoosobowym używamy formy „pięciu” + dopełniacz: pięciu chłopców.
lb|form|3|Który zapis jest poprawny?|Przyszły trzy uczennice.*;Przyszło trzy uczennice.;Przyszły trzech uczennic.;Przyszła trzy uczennice.|Trzy uczennice – żeński rzeczownik wymaga formy trzy, orzeczenie w l. mn.: przyszły.
lb|form|3|Który zapis jest poprawny?|Nie ma dwóch kolegów.*;Nie ma dwa kolegów.;Nie ma dwóch koledzy.;Nie ma dwu kolegę.|Przeczenie „nie ma” + dopełniacz: dwóch kolegów.
lb|form|3|Który zapis jest poprawny?|Rozmawiam z pięcioma kolegami.*;Rozmawiam z pięć kolegami.;Rozmawiam z pięciu kolegów.;Rozmawiam z pięcioma koledzy.|Z + narzędnik: z pięcioma kolegami.
lb|form|3|Który zapis jest poprawny?|Daję prezent trzem dzieciom.*;Daję prezent trzech dzieci.;Daję prezent troje dzieciom.;Daję prezent trzy dzieciom.|Komu? – celownik: trzem dzieciom (liczebnik główny trzy zmienia się przez przypadki).
lb|form|4|Który zapis jest poprawny?|Jestem dwudziestym uczniem na liście.*;Jestem dwudziesty uczniem na liście.;Jestem dwudziestemu uczniem na liście.;Jestem dwudzieścia uczniem na liście.|Jestem kim? – narzędnik: dwudziestym uczniem. Liczebnik porządkowy zgadza się z rzeczownikiem.
lb|form|4|Jak poprawnie przeczytać datę w zdaniu „Spotkanie jest [5] maja”?|piątego*;piąty;piątym;pięć|Datę dzienną czytamy liczebnikiem porządkowym w dopełniaczu: piątego maja.
lb|form|4|Jak poprawnie przeczytać liczbę 40?|czterdzieści*;czterdziesci;czterdzieście;czterdziesto|40 – czterdzieści.
lb|form|4|Jak poprawnie przeczytać liczbę 200?|dwieście*;dwusta;dwa sta;dwiesta|200 – dwieście.
lb|form|4|Jak poprawnie przeczytać liczbę 500?|pięćset*;pięcset;pięćsot;pięć sto|500 – pięćset.
lb|form|4|Jak poprawnie przeczytać liczbę 15?|piętnaście*;pietnaście;piętnaśćie;piętnastu|15 – piętnaście.
lb|form|4|Jak poprawnie przeczytać liczbę 13?|trzynaście*;trzynaśćie;trzydzieści;trzynasty|13 – trzynaście.
lb|form|4|Jak poprawnie przeczytać liczbę 300?|trzysta*;trzysto;trzystu;trzechsta|300 – trzysta.
lb|form|4|Jak poprawnie przeczytać liczbę 400?|czterysta*;czterysto;czteryset;czterystu|400 – czterysta.
zm|rodz|1|Który wyraz jest zaimkiem osobowym?|ona*;ładna;pani;trzy|Ona zastępuje rzeczownik o rodzaju żeńskim.
zm|rodz|1|Który wyraz jest zaimkiem dzierżawczym?|mój*;ten;kto;nikt|Mój wskazuje, do kogo coś należy (czyj?).
zm|rodz|1|Który wyraz jest zaimkiem wskazującym?|tamten*;mój;nikt;jaki|Tamten wskazuje osobę lub rzecz.
zm|rodz|1|Który wyraz jest zaimkiem pytającym?|kto*;mój;ten;ktoś|Kto – pytanie o osobę.
zm|rodz|2|Który wyraz jest zaimkiem nieokreślonym?|ktoś*;nikt;kto;ten|Ktoś – nie wiadomo kto.
zm|rodz|2|Który wyraz jest zaimkiem przeczącym?|nikt*;ktoś;który;mój|Nikt – przeczy istnieniu kogokolwiek.
zm|rodz|2|Który wyraz jest zaimkiem zwrotnym?|się*;ten;mój;nikt|„Się” wraca do wykonawcy czynności: myję się.
zm|rodz|2|Który wyraz jest zaimkiem dzierżawczym?|nasz*;nas;my;nami|Nasz – czyj? To zaimek dzierżawczy, a nas, my, nami to formy zaimka osobowego.
zm|rodz|3|Który wyraz jest zaimkiem względnym w zdaniu „Wiem, który to zrobił”?|który*;wiem;zrobił;to|Który łączy zdania i zastępuje rzeczownik – zaimek względny.
zm|zast|1|Który zaimek zastępuje rzeczownik „Marek”?|on*;ona;ono;oni|Marek to rzeczownik męski, więc on.
zm|zast|1|Który zaimek zastępuje rzeczownik „Ewa”?|ona*;on;ono;oni|Ewa to rzeczownik żeński, więc ona.
zm|zast|1|Który zaimek zastępuje rzeczownik „dziecko”?|ono*;on;ona;one|Dziecko – rodzaj nijaki, więc ono.
zm|zast|2|Który zaimek zastępuje wyrazy „Marek i Ola”?|oni*;one;on;ona|W grupie mieszanej osobowej używamy form męskoosobowych: oni.
zm|zast|2|Który zaimek zastępuje wyrazy „dwie siostry”?|one*;oni;ona;on|Siostry – rodzaj niemęskoosobowy, więc one.
zm|zast|3|Który zaimek zastępuje wyraz „koty” (zwierzęta)?|one*;oni;ona;ono|Koty to rodzaj niemęskoosobowy, więc one.
zm|form|1|Który zapis jest poprawny?|Widzę go.*;Widzę gu.;Widzę niego.;Widzę nim.|Po czasowniku, bez przyimka, używamy formy „go”. Początkowe „n” (niego, nim) pojawia się dopiero po przyimku.
zm|form|1|Który zapis jest poprawny?|Idę z nim.*;Idę z jego.;Idę z go.;Idę z niemu.|Po przyimku „z” używamy formy narzędnika: z nim.
zm|form|2|Który zapis jest poprawny?|Daję to jemu.*;Daję to jego.;Daję to go.;Daję to niego.|Komu? – celownik: jemu (lub mu: daję mu to).
zm|form|2|Który zapis jest poprawny?|To jest dla niej.*;To jest dla jej.;To jest dla ją.;To jest dla ona.|Po przyimku „dla” używamy formy dopełniacza z początkowym „n”: dla niej.
zm|form|2|Który zapis jest poprawny?|Mówię o nim.*;Mówię o on.;Mówię o jego.;Mówię o go.|Miejscownik zaimka „on” to „nim” (o nim).
zm|form|2|Który zapis jest poprawny?|Zadzwonię do niej.*;Zadzwonię do jej.;Zadzwonię do ona.;Zadzwonię do ją.|Po „do” stoi dopełniacz z „n” po przyimku: do niej.
zm|form|3|Który zapis jest poprawny?|Czytam tę książkę.*;Czytam tą książkę.;Czytam ta książkę.;Czytam ty książkę.|Czytam co? – biernik: tę książkę. Forma „tą” to narzędnik.
zm|form|3|Który zapis jest poprawny?|Idę tą drogą.*;Idę tę drogą.;Idę ta drogą.;Idę tej drogą.|Idę czym? – narzędnik: tą drogą.
zm|form|3|Który zapis jest poprawny?|Spotkałem ją wczoraj.*;Spotkałem jej wczoraj.;Spotkałem ona wczoraj.;Spotkałem jemu wczoraj.|Spotkałem kogo? – biernik: ją.
zm|form|4|Który zapis jest poprawny?|Zabrałem swój plecak.*;Zabrałem swój plecaku.;Zabrałem swojego plecak.;Zabrałem swoja plecak.|Plecak to rodzaj męski nieżywotny: biernik wygląda jak mianownik – swój plecak.
zm|form|4|W którym zdaniu na pewno chodzi o rzecz należącą do Marka?|Marek wziął swoją książkę.*;Marek wziął jego książkę.;Marek wziął twoją książkę.;Marek wziął ich książkę.|Zaimek „swoją” wraca do podmiotu zdania (Marka). „Jego” mogłoby oznaczać kogoś innego.
zm|form|4|Który zapis jest poprawny?|Dziękuję ci za pomoc.*;Dziękuję cię za pomoc.;Dziękuję tobą za pomoc.;Dziękuję ty za pomoc.|Dziękuję komu? – celownik: ci (lub tobie).
nd|pi|1|Który wyraz jest przyimkiem?|przed*;przedszkole;przedni;przedtem|Przed – w zestawieniu z rzeczownikiem pokazuje miejsce lub czas.
nd|pi|1|Który wyraz jest przyimkiem?|nad*;nadzieja;nadal;nadać|Nad domem – przyimek.
nd|pi|1|Który wyraz jest przyimkiem?|pod*;podróż;podać;podłoga|Pod stołem – przyimek.
nd|pi|2|Z jakim przypadkiem łączy się przyimek „do”?|z dopełniaczem*;z celownikiem;z narzędnikiem;z biernikiem|Do kogo? czego? – dopełniacz: do domu.
nd|pi|2|Z jakim przypadkiem łączy się przyimek „dzięki”?|z celownikiem*;z dopełniaczem;z biernikiem;z miejscownikiem|Dzięki komu? czemu? – celownik: dzięki pomocy.
nd|sp|1|Który wyraz jest spójnikiem?|ale*;nad;jutro;się|Ale łączy wyrazy lub zdania.
nd|sp|1|Który wyraz jest spójnikiem?|oraz*;obok;przy;bez|Oraz łączy wyrazy lub zdania.
nd|sp|2|Który wyraz jest spójnikiem w zdaniu „Mama lub tata odbierze mnie ze szkoły”?|lub*;mnie;ze;tata|Lub łączy dwa równorzędne wyrazy: mama i tata.
nd|sp|2|Który wyraz jest spójnikiem w zdaniu „Poszedłem do domu, bo było zimno”?|bo*;do;było;zimno|Bo łączy dwa zdania składowe.
nd|sp|3|Który wyraz jest spójnikiem w zdaniu „Wiem, że on przyjdzie”?|że*;wiem;on;przyjdzie|Że łączy zdanie nadrzędne z podrzędnym.
nd|pt|1|Który wyraz jest partykułą w zdaniu „Nie lubię szpinaku”?|nie*;lubię;szpinaku;nie ma partykuły|Nadaje czasownikowi znaczenie przeczące, ale sama nie jest częścią zdania.
nd|pt|2|Który wyraz jest partykułą w zdaniu „Czy będziesz jutro w szkole?”|czy*;będziesz;jutro;szkole|Czy pokazuje, że to pytanie.
nd|pt|2|Który wyraz jest partykułą w zdaniu „Niech żyje król!”?|niech*;żyje;król;nie ma partykuły|Niech tworzy formę trybu rozkazującego w 3. osobie.
nd|pt|2|Który zapis jest poprawny?|Nie lubię szpinaku.*;Nielubię szpinaku.;Ni elubię szpinaku.;Nie-lubię szpinaku.|Partykułę „nie” z czasownikami piszemy osobno.
nd|pt|3|Który zapis jest poprawny?|Mieszkamy niedaleko szkoły.*;Mieszkamy nie daleko szkoły.;Mieszkamy ni daleko szkoły.;Mieszkamy nie-daleko szkoły.|Przysłówek „niedaleko” piszemy łącznie.
nd|pt|3|Który zapis jest poprawny?|Nie jest to trudne.*;Niejest to trudne.;Nie-jest to trudne.;Ni jest to trudne.|„Nie” z czasownikiem (jest) piszemy osobno.
nd|wy|1|Który wyraz jest wykrzyknikiem?|Ojej!*;oraz;ale;nad|Ojej! wyraża zdziwienie lub żal.
nd|wy|1|Który wyraz jest wykrzyknikiem?|Hura!*;lub;po;się|Hura! wyraża radość.
nd|wy|2|Który wyraz jest wykrzyknikiem naśladującym głos zwierzęcia?|Hau!*;Ojej!;Fuj!;Ach!|Hau! naśladuje szczekanie psa.
nd|wy|2|Który wyraz jest wykrzyknikiem?|Brr!*;bo;bez;bardzo|Brr! wyraża uczucie zimna.
nd|wy|3|W zdaniu „Och, jak pięknie!” wyraz [Och] jest…|wykrzyknikiem*;spójnikiem;partykułą;przyimkiem|Och wyraża zachwyt i stoi osobno.
`;
