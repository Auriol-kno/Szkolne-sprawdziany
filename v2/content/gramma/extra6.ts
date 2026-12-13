/* GRAMMA – bank, partia 6: Wielki test (test/mix) oraz uzupełnienie działów, w których było najmniej zadań.
   Format wyboru: dział|sd|poziom|treść z [wyróżnieniem]|opcja*;opcja;…|wyjaśnienie */
export const X6_CHOICE = `test|mix|1|Który wyraz jest rzeczownikiem: „biegać, dom, szybko, zielony”?|dom*;biegać;szybko;zielony|Dom odpowiada na pytanie co? – to rzeczownik.
test|mix|1|Który wyraz jest czasownikiem: „stół, czytać, mały, wolno”?|czytać*;stół;mały;wolno|Czytać – co robić? – to czasownik.
test|mix|1|Który wyraz jest przymiotnikiem: „kot, pisać, wysoki, jutro”?|wysoki*;kot;pisać;jutro|Wysoki – jaki? – to przymiotnik.
test|mix|1|Który wyraz jest przysłówkiem: „szybko, szybki, szybkość, szybować”?|szybko*;szybki;szybkość;szybować|Szybko – jak? – to przysłówek.
test|mix|1|Ile sylab ma wyraz „samochód”?|trzy*;dwie;cztery;pięć|Sa-mo-chód – trzy sylaby.
test|mix|1|W którym zdaniu jest błąd w zapisie?|Ala ma kota.;Ala ma Kota.*;Warszawa jest stolicą.;Wisła jest rzeką.|Kot to nazwa pospolita (małą literą), więc „Kota” w środku zdania jest błędem.
test|mix|1|Które zdanie jest pytające?|Czy lubisz lody?*;Lubię lody.;Jedz lody!;Jak pyszne lody!|Zdanie pytające pyta i kończy się znakiem zapytania.
test|mix|1|Które zdanie jest rozkazujące?|Zamknij drzwi!*;Zamknąłem drzwi.;Czy zamknąłeś drzwi?;Drzwi są zamknięte.|Zdanie rozkazujące wyraża polecenie.
test|mix|1|Jaki rodzaj ma rzeczownik „okno”?|nijaki*;męski;żeński;męskoosobowy|To okno – rodzaj nijaki.
test|mix|1|Jaki rodzaj ma rzeczownik „lampa”?|żeński*;męski;nijaki;niemęskoosobowy|Ta lampa – rodzaj żeński.
test|mix|1|Jaki rodzaj ma rzeczownik „pies”?|męski*;żeński;nijaki;niemęskoosobowy|Ten pies – rodzaj męski.
test|mix|1|W którym przypadku jest rzeczownik w pytaniu „kto? co?”?|w mianowniku*;w dopełniaczu;w celowniku;w narzędniku|Na pytania kto? co? odpowiada mianownik.
test|mix|2|W zdaniu „Ola czyta książkę” podmiotem jest…|Ola*;czyta;książkę;nie ma podmiotu|Kto czyta? – Ola.
test|mix|2|W zdaniu „Ola czyta książkę” orzeczeniem jest…|czyta*;Ola;książkę;nie ma orzeczenia|Co robi Ola? – czyta.
test|mix|2|W zdaniu „Mama kupiła świeży chleb” przydawką jest…|świeży*;mama;kupiła;chleb|Jaki chleb? – świeży. To przydawka.
test|mix|2|W zdaniu „Wczoraj padał deszcz” okolicznikiem jest…|wczoraj*;padał;deszcz;nie ma okolicznika|Kiedy padał deszcz? – wczoraj. To okolicznik czasu.
test|mix|2|Który wyraz jest nieodmienny?|bardzo*;kot;piszę;mały|Bardzo ma zawsze jedną formę, to przysłówek.
test|mix|2|Który wyraz jest odmienny?|dziecko*;nad;lecz;jutro|Dziecko ma formy: dziecka, dziecku, dzieckiem… To rzeczownik.
test|mix|2|Wskaż poprawną formę: „Nie ma ___”.|mamy*;mamie;mamą;mama|Po „nie ma” stoi dopełniacz: nie ma mamy.
test|mix|2|Wskaż poprawną formę: „Daję prezent ___”.|mamie*;mamy;mamą;mamę|Daję komu? – celownik: mamie.
test|mix|2|Wskaż poprawną formę: „Idę z ___ do kina”.|siostrą*;siostry;siostrze;siostrę|Z kim? – narzędnik: z siostrą.
test|mix|2|Wskaż poprawną formę: „Mówię o ___”.|siostrze*;siostry;siostrą;siostrę|O kim? – miejscownik: o siostrze.
test|mix|2|Który czasownik jest w czasie przeszłym?|czytał*;czyta;będzie czytać;czytaj|Czytał – co robił? – czas przeszły.
test|mix|2|Który czasownik jest w czasie przyszłym?|będę pisać*;piszę;pisałem;pisz|Będę pisać – czas przyszły złożony.
test|mix|2|Który czasownik jest w trybie rozkazującym?|zrób*;zrobiłem;zrobię;zrobiłbym|Zrób! – to polecenie, czyli tryb rozkazujący.
test|mix|2|Który czasownik jest w 1. osobie liczby pojedynczej?|czytam*;czytasz;czyta;czytamy|Ja czytam – 1. osoba l. poj.
test|mix|2|Który czasownik jest dokonany?|napisać*;pisać;pisywać;piszący|Napisać – co zrobić? – dokonany.
test|mix|2|Który czasownik jest niedokonany?|pisać*;napisać;zrobić;kupić|Pisać – co robić? – niedokonany.
test|mix|2|Stopień wyższy przymiotnika „dobry” to…|lepszy*;dobrzejszy;najlepszy;bardziej dobry|Dobry – lepszy – najlepszy.
test|mix|2|Stopień wyższy przysłówka „szybko” to…|szybciej*;szybszy;najszybciej;bardziej szybko|Szybko – szybciej – najszybciej.
test|mix|2|Które słowo piszemy przez „ó”?|stół*;stul;stuł;stoł|Stół, bo wymienia się na „stoły” (ó – o).
test|mix|2|Które słowo piszemy przez „rz”?|rzeka*;żeka;szeka;reka|Rzeka – „rz” po wymianie: rzeczny.
test|mix|2|Które słowo piszemy przez „ż”?|żaba*;rzaba;zaba;szaba|Żaba – to wyraz z „ż”.
test|mix|2|Które słowo piszemy przez „ch”?|chmura*;hmura;kmura;gmura|Chmura – piszemy „ch”.
test|mix|2|Które słowo piszemy przez „h”?|herbata*;cherbata;kerbata;gherbata|Herbata – piszemy „h”.
test|mix|2|Ile głosek ma wyraz „kot”?|trzy*;dwie;cztery;pięć|K-o-t – trzy głoski.
test|mix|2|Ile liter ma wyraz „dzień”?|pięć*;trzy;cztery;sześć|D-z-i-e-ń – pięć liter.
test|mix|2|Które zdanie jest poprawne?|Ala ma dwie siostry.*;Ala ma dwa siostry.;Ala ma dwoje siostry.;Ala ma dwóch siostry.|Siostry – rodzaj żeński: dwie siostry.
test|mix|2|Które zdanie jest poprawne?|Mam dwóch braci.*;Mam dwa braci.;Mam dwie braci.;Mam dwoje braci.|Bracia – rodzaj męskoosobowy: dwóch braci.
test|mix|2|Które zdanie jest poprawne?|Nie mam książki.*;Nie mam książka.;Nie mam książką.;Nie mam książkę.|Po przeczeniu stoi dopełniacz.
test|mix|2|Które zdanie jest poprawne?|Rozmawiam z kolegą.*;Rozmawiam z kolega.;Rozmawiam z kolegę.;Rozmawiam z kolegi.|Z kim? – narzędnik: z kolegą.
test|mix|3|Wyraz złożony to…|wodospad*;woda;wodny;wodnik|Wodospad powstał z „woda” + „spadać”.
test|mix|3|Które zdanie jest złożone?|Mama gotuje, a tata czyta.*;Mama gotuje.;Tata czyta gazetę.;Dziecko śpi.|Mama gotuje, a tata czyta – ma dwa orzeczenia (gotuje, czyta).
test|mix|3|Które zdanie jest pojedyncze?|Dziecko śpi spokojnie.*;Dziecko śpi, a mama czyta.;Gdy wróciłem, spał.;Padało, więc zostałem.|Ma jedno orzeczenie: śpi.
test|mix|3|W którym zdaniu przecinek jest poprawny?|Lubię lody, ale nie lubię zimna.*;Lubię lody ale, nie lubię zimna.;Lubię, lody ale nie lubię zimna.;Lubię lody ale nie, lubię zimna.|Przed spójnikiem „ale” stawiamy przecinek.
test|mix|3|Który wyraz jest przyimkiem?|nad*;i;ojej;nie|Nad stołem – przyimek.
test|mix|3|Który wyraz jest spójnikiem?|lecz*;przed;hura;nie|Lecz łączy zdania lub wyrazy.
test|mix|3|Który wyraz jest wykrzyknikiem?|ojej*;nad;i;lecz|Ojej! – wyraża emocje.
test|mix|3|Który wyraz jest partykułą?|czy*;nad;hura;kot|W pytaniu „Czy lubisz lody?” czy to partykuła.
test|mix|3|Który wyraz jest zaimkiem?|on*;stół;pisać;dobry|On zastępuje rzeczownik.
test|mix|3|Który wyraz jest liczebnikiem?|pięć*;piątka;pięciokąt;pięcioboczny|Pięć odpowiada na pytanie ile?
test|mix|3|W zdaniu „Czytając książkę, zasnął.” słowo „czytając” to…|imiesłów przysłówkowy*;rzeczownik;przymiotnik;przyimek|Czytając – imiesłów przysłówkowy współczesny.
test|mix|3|Wskaż poprawną formę: „Widzę ___”.|kota*;kot;kotu;kotem|Widzę kogo? – biernik: kota.
test|mix|3|Wskaż poprawną formę: „Boję się ___”.|burzy*;burzę;burzą;burza|Boję się czego? – dopełniacz: burzy.
test|mix|3|Wskaż poprawną formę: „Dziękuję ___”.|koleżance*;koleżanki;koleżanką;koleżankę|Dziękuję komu? – celownik: koleżance.
test|mix|3|Wskaż poprawną formę: „Mieszkam w ___”.|Warszawie*;Warszawa;Warszawy;Warszawą|W czym? – miejscownik: w Warszawie.
test|mix|3|Wskaż poprawną formę: „Czekam na ___”.|ciebie*;tobie;ciebią;ty|Czekam na kogo? – biernik: ciebie.
test|mix|3|Wskaż poprawną formę: „Rozmawiam z ___”.|nim*;niego;jego;on|Z kim? – narzędnik: z nim.
test|mix|3|Które zdanie ma poprawną formę czasownika?|Oni poszli do domu.*;Oni poszedł do domu.;Oni poszła do domu.;Oni poszło do domu.|Oni – rodzaj męskoosobowy: poszli.
test|mix|3|Które zdanie ma poprawną formę czasownika?|Dziewczynki poszły do domu.*;Dziewczynki poszli do domu.;Dziewczynki poszedł do domu.;Dziewczynki poszło do domu.|Dziewczynki – rodzaj niemęskoosobowy: poszły.
test|mix|3|Które zdanie ma poprawną formę przymiotnika?|Mam nowy rower.*;Mam nowa rower.;Mam nowe rower.;Mam nowego rower.|Rower – rodzaj męski: nowy rower.
test|mix|3|Które zdanie jest poprawne ortograficznie?|Zrobię to naprawdę.*;Zrobię to na prawdę.;Zrobię to naprawde.;Zrobię to naprawdą.|Przysłówek „naprawdę” piszemy łącznie i przez „ę”.
test|mix|3|Które zdanie jest poprawne ortograficznie?|Nie wiem tego.*;Niewiem tego.;Nie wiem tego;Ni wiem tego.|Partykułę „nie” z czasownikami piszemy osobno.
test|mix|3|Które zdanie jest poprawne ortograficznie?|Mówimy po polsku.*;Mówimy popolsku.;Mówimy po-polsku.;Mówimy pó polsku.|Wyrażenie „po polsku” piszemy osobno.
test|mix|4|W zdaniu „Dzięki pomocy udało się” rzeczownik „pomocy” jest w…|celowniku*;dopełniaczu;bierniku;narzędniku|Przyimek „dzięki” łączy się z celownikiem: dzięki czemu? – pomocy.
test|mix|4|Który wyraz jest imiesłowem przymiotnikowym?|czytany*;czytając;czytać;czytał|Czytany – odmienia się jak przymiotnik.
test|mix|4|Forma bezosobowa czasownika to…|zbudowano*;zbudował;zbudowałem;zbudują|Forma na -no jest bezosobowa.
test|mix|4|W zdaniu „Gdy wrócił, było już ciemno.” zdanie podrzędne to…|Gdy wrócił*;było już ciemno;całe zdanie;nie ma podrzędnego|Gdy wrócił – okolicznik czasu w formie zdania.
test|mix|4|Wskaż zdanie z orzecznikiem w orzeczeniu imiennym.|Mama jest lekarzem.*;Mama czyta książkę.;Mama biega po parku.;Mama pije herbatę.|Jest lekarzem – orzeczenie imienne (łącznik + orzecznik).
test|mix|4|Wskaż wyraz, który nie należy do rodziny wyrazów „las”.|lis*;leśny;leśnik;podleśny|Lis to inny wyraz, bez rdzenia les-/las-.
test|mix|4|Wskaż rodzaj liczebnika w zdaniu: „Piąty uczeń odpowiada”.|porządkowy*;główny;zbiorowy;ułamkowy|Piąty – który z kolei? – liczebnik porządkowy.
test|mix|4|Wskaż poprawny zapis: „W tym roku skończę ___ lat.”|dziewięć*;dziewiąć;dziewienć;dziewieć|Dziewięć – zapis z „ę”.
test|mix|4|Które zdanie jest poprawne?|Mam troje dzieci.*;Mam trzy dzieci.;Mam trzech dzieci.;Mam trzej dzieci.|Dzieci – liczebnik zbiorowy: troje dzieci.
test|mix|4|Które zdanie jest poprawne?|Widzę ich.*;Widzę oni.;Widzę im.;Widzę nich.|Widzę kogo? – biernik: ich.
test|mix|4|Które zdanie jest poprawne?|Idę z nimi.*;Idę z ich.;Idę z oni.;Idę z im.|Z kim? – narzędnik l. mn.: z nimi.
test|mix|5|W zdaniu „Wczoraj wieczorem Tomek czytał ciekawą książkę.” okolicznikami czasu są…|wczoraj i wieczorem*;wieczorem i książkę;Tomek i czytał;ciekawą i książkę|Kiedy? – wczoraj, wieczorem. Oba to okoliczniki czasu.
test|mix|5|W zdaniu „Dwa małe koty śpią na kanapie.” przydawkami są…|dwa i małe*;koty i śpią;na kanapie;śpią i kanapie|Jakie koty? – małe; ile? – dwa. To przydawki.
test|mix|5|Wskaż poprawną formę: „Opowiadam o ___.” (koń)|koniu*;koniem;konia;koń|O kim? – miejscownik: o koniu.
test|mix|5|Wskaż poprawną formę wołacza od „kot”.|kocie*;kotu;koto;kota|Wołacz od „kot” to „kocie”.
test|mix|5|Wskaż poprawną formę dopełniacza l. mn. od „książka”.|książek*;książków;książki;książkom|Nie ma czego? – książek.
test|mix|5|Wskaż poprawną formę narzędnika l. mn. od „dziecko”.|dziećmi*;dzieckami;dzieciami;dzieciom|Z kim? – z dziećmi.
test|mix|5|Wskaż poprawną formę: „Przyglądam się ___.” (obraz)|obrazowi*;obrazu;obrazem;obraz|Przyglądam się czemu? – obrazowi (celownik).
sk|typ|2|Które zdanie jest wykrzyknikowe?|Jak pięknie tu jest!*;Czy jest tu pięknie?;Tu jest pięknie.;Chodź tu.|Zdanie wykrzyknikowe wyraża emocje.
sk|typ|2|Które zdanie jest oznajmujące?|Mama poszła do sklepu.*;Czy mama poszła?;Mama, idź!;Jak daleko!|Zdanie oznajmujące stwierdza fakt.
sk|typ|3|Które zdanie jest pytające?|Kiedy wrócisz?*;Wrócę jutro.;Wróć szybko!;Jak świetnie!|Pytanie zaczyna się od zaimka pytającego i kończy znakiem zapytania.
sk|zl|3|W zdaniu „Mama gotuje, a tata czyta.” są…|dwa orzeczenia*;jedno orzeczenie;trzy orzeczenia;brak orzeczenia|Gotuje i czyta – dwa orzeczenia, więc zdanie jest złożone.
sk|zl|3|Które zdanie jest złożone?|Gdy wróciłem, było ciemno.*;Wróciłem do domu.;Ciemno było na ulicy.;Wróciłem późno.|Ma dwa orzeczenia: wróciłem, było.
sk|rown|3|W zdaniu „Padał deszcz, więc zostałem w domu.” związek między zdaniami wyraża…|wynik*;przeciwstawienie;wybór;łączenie|Spójnik „więc” wskazuje na wynik.
sk|rown|3|W zdaniu „Lubię lody, ale nie jem ich zimą.” spójnik „ale” wskazuje na…|przeciwstawienie*;łączenie;wybór;wynik|Ale łączy dwie przeciwstawne treści.
sk|przek|4|Zdanie „Powiedział, że przyjdzie.” zawiera…|mowę zależną*;mowę niezależną;pytanie;zdanie wykrzyknikowe|Mowa zależna nie ma cudzysłowu ani dwukropka.
sk|przek|4|Zdanie „Powiedział: „Przyjdę.”” zawiera…|mowę niezależną*;mowę zależną;orzeczenie imienne;przydawkę|Mowa niezależna jest zapisana w cudzysłowie po dwukropku.
zw|typ|2|Który związek jest frazeologiczny?|mieć muchy w nosie*;kot na dachu;pies w budzie;szary kot|Mieć muchy w nosie to związek frazeologiczny: być w złym humorze.
zw|typ|3|Wyrażenie „lać jak z cebra” oznacza…|mocno padać*;lać wodę;pić z cebra;płakać z radości|To związek frazeologiczny: bardzo mocno padać (o deszczu).
zw|nad|3|Wyrażenie „rzucać grochem o ścianę” oznacza…|mówić na próżno*;zbierać groch;budować ścianę;gotować groch|To związek frazeologiczny: robić coś bezskutecznie.
zw|nad|4|W zdaniu „Poszedł jak burza” związek „jak burza” to…|porównanie*;przydawka;orzeczenie;partykuła|Jak burza – szybko; to porównanie.
sl|bud|3|Wyraz „podwórko” zawiera przedrostek…|pod-*;-wór;-ko;-ek|Pod-wór-ko: pod- to przedrostek, -ko to przyrostek.
sl|bud|3|Wyraz „nauczycielka” ma przyrostek…|-ka*;na-;-czyć;-iel|Nauczyciel-ka: -ka to przyrostek.
sl|rodz|2|Wyrazy „las” i „leśny” należą do…|jednej rodziny wyrazów*;różnych rodzin;jednego zdania;jednego rzeczownika|Mają ten sam rdzeń: les-/las-.
sl|zloz|3|Skrótowcem jest…|PKP*;stół;kolej;pociąg|PKP – Polskie Koleje Państwowe.
fo|gl|2|Ile głosek ma wyraz „dom”?|trzy*;dwie;cztery;pięć|D-o-m – trzy głoski.
fo|gl|3|Ile liter i ile głosek ma wyraz „dzięki”?|sześć liter, cztery głoski*;sześć liter, sześć głosek;pięć liter, cztery głoski;sześć liter, pięć głosek|D-z-i-ę-k-i to 6 liter; „dzi” to jedna głoska (dź), więc głoski są cztery: dź-ę-k-i.
fo|syl|2|Ile sylab ma wyraz „książka”?|dwie*;trzy;jedną;cztery|Książ-ka – dwie sylaby.
fo|upod|4|W wyrazie „ławka” głoskę „w” wymawiamy jak…|f*;w;b;p|Upodobnienie: ławka czytamy [łafka].
nd|pi|3|Przyimek „bez” łączy się z…|dopełniaczem*;celownikiem;biernikiem;narzędnikiem|Bez kogo? czego? – dopełniacz.
nd|pi|3|Przyimek „dzięki” łączy się z…|celownikiem*;dopełniaczem;biernikiem;narzędnikiem|Dzięki komu? czemu? – celownik.
nd|pi|3|Przyimek „przez” łączy się z…|biernikiem*;dopełniaczem;celownikiem;narzędnikiem|Przez kogo? co? – biernik.
nd|sp|3|Spójnik „albo” jest spójnikiem…|rozłącznym*;łącznym;przeciwstawnym;wynikowym|Albo wskazuje na wybór.
nd|wy|2|Który wyraz wyraża zdziwienie?|ojej*;nad;i;lecz|Ojej to wykrzyknik.
nd|pt|2|Który wyraz jest partykułą przeczącą?|nie*;tak;i;bo|Nie przeczy treści zdania.
rz|konk|3|Który rzeczownik jest abstrakcyjny?|odwaga*;kot;stół;jabłko|Odwaga to cecha, nie rzecz widoczna.
rz|zyw|3|Który rzeczownik jest żywotny?|pies*;stół;okno;kamień|Pies jest istotą żywą.
rz|wl|3|Który rzeczownik piszemy wielką literą?|Wisła*;rzeka;miasto;góra|Wisła – nazwa własna jednej rzeki.
rz|rodz|3|Rzeczownik „imię” ma rodzaj…|nijaki*;żeński;męski;męskoosobowy|To imię – rodzaj nijaki.
rz|rodz|3|Rzeczownik „kość” ma rodzaj…|żeński*;męski;nijaki;niemęskoosobowy|Ta kość – rodzaj żeński.
`;
