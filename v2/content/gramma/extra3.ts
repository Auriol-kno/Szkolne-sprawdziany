/* GRAMMA – bank, partia 3: zadania wyboru (części zdania, składnia, związki wyrazowe, słowotwórstwo, fonetyka). Format jak w extra1.ts. */
export const X3_CHOICE = `cs|po|1|W zdaniu „Kot pije mleko” podmiotem jest…|kot*;pije;mleko;nie ma podmiotu|Kto pije? – kot. Podmiot odpowiada na pytania kto? co?
cs|po|1|W zdaniu „Kot pije mleko” orzeczeniem jest…|pije*;kot;mleko;kot pije|Co robi kot? – pije. Orzeczenie mówi, co robi podmiot.
cs|po|1|W zdaniu „Ola czyta książkę” podmiotem jest…|Ola*;czyta;książkę;Ola czyta|Kto czyta? – Ola.
cs|po|1|W zdaniu „Dzieci bawią się w ogrodzie” orzeczeniem jest…|bawią się*;dzieci;ogrodzie;w ogrodzie|Co robią dzieci? – bawią się. „Się” należy do orzeczenia.
cs|po|2|W zdaniu „Pada deszcz” podmiotem jest…|deszcz*;pada;nie ma podmiotu;pada deszcz|Co pada? – deszcz.
cs|po|2|W zdaniu „Wczoraj byłem w kinie” podmiot jest…|domyślny (ja)*;wczoraj;kinie;w kinie|Forma „byłem” wskazuje na „ja”, którego w zdaniu nie ma – to podmiot domyślny.
cs|po|2|Podmiot to…|część zdania, o której mówi orzeczenie*;wyraz zawsze stojący na początku zdania;część zdania odpowiadająca na pytanie „gdzie?”;wyraz, który zawsze jest rzeczownikiem|Podmiot może być też zaimkiem lub liczebnikiem, a nie musi stać na początku zdania.
cs|po|2|Na jakie pytania odpowiada podmiot?|kto? co?*;kogo? czego?;jaki? jaka?;jak? gdzie?|Podmiot stoi zwykle w mianowniku: kto? co?
cs|po|2|Na jakie pytania odpowiada orzeczenie?|co robi? co się z nim dzieje? kim jest?*;kto? co?;jaki? który?;gdzie? kiedy?|Orzeczenie mówi, co robi podmiot albo co się z nim dzieje.
cs|po|3|W zdaniu „Mój starszy brat jest lekarzem” orzeczeniem jest…|jest lekarzem*;jest;lekarzem;brat jest|Orzeczenie imienne składa się ze spójki „jest” i orzecznika „lekarzem”.
cs|po|3|Orzeczenie imienne składa się z…|spójki „być” i orzecznika*;samego czasownika;dwóch rzeczowników;przysłówka i przymiotnika|Np. jest wesoły – spójka + orzecznik.
cs|po|3|W zdaniu „Ola jest zmęczona” orzeczeniem jest…|jest zmęczona*;Ola;zmęczona;Ola jest|To orzeczenie imienne: spójka „jest” + orzecznik „zmęczona”.
cs|po|3|W zdaniu „Uczniowie piszą sprawdzian” podmiotem jest…|uczniowie*;piszą;sprawdzian;piszą sprawdzian|Kto pisze? – uczniowie.
cs|po|3|W zdaniu „Czytanie rozwija wyobraźnię” podmiotem jest…|czytanie*;rozwija;wyobraźnię;wyobraźnię rozwija|Co rozwija? – czytanie. Podmiotem bywa też rzeczownik odczasownikowy.
cs|przyd|1|W zdaniu „Mały kot pije mleko” przydawką jest…|mały*;kot;pije;mleko|Jaki kot? – mały. Przydawka określa rzeczownik.
cs|przyd|1|Przydawka odpowiada na pytania…|jaki? który? czyj? ile?*;kto? co?;kogo? czego?;gdzie? kiedy?|Przydawka określa rzeczownik.
cs|przyd|2|W zdaniu „Mój brat czyta ciekawą książkę” przydawkami są…|mój i ciekawą*;brat i książkę;czyta;mój i brat|Czyj brat? – mój. Jaką książkę? – ciekawą.
cs|przyd|2|W zdaniu „Zjadłem dwie kanapki” przydawką jest…|dwie*;zjadłem;kanapki;nie ma przydawki|Ile kanapek? – dwie. Liczebnik może być przydawką.
cs|przyd|3|W zdaniu „Wysoki chłopiec otworzył drzwi” przydawką jest…|wysoki*;chłopiec;otworzył;drzwi|Jaki chłopiec? – wysoki.
cs|dop|1|Dopełnienie odpowiada na pytania…|kogo? czego? komu? czemu? kogo? co? kim? czym? o kim? o czym?*;kto? co?;jaki? jaka?;gdzie? kiedy? jak?|Dopełnienie to wyraz odpowiadający na pytania przypadków zależnych.
cs|dop|1|W zdaniu „Ola czyta książkę” dopełnieniem jest…|książkę*;Ola;czyta;nie ma dopełnienia|Czyta co? – książkę.
cs|dop|2|W zdaniu „Pomagam mamie” dopełnieniem jest…|mamie*;pomagam;nie ma dopełnienia;pomagam mamie|Pomagam komu? – mamie.
cs|dop|2|W zdaniu „Boję się ciemności” dopełnieniem jest…|ciemności*;boję się;nie ma dopełnienia;boję|Boję się czego? – ciemności.
cs|dop|3|W zdaniu „Rozmawiam z kolegą o wakacjach” dopełnieniami są…|z kolegą i o wakacjach*;rozmawiam;tylko z kolegą;nie ma dopełnień|Rozmawiam z kim? – z kolegą. O czym? – o wakacjach.
cs|ok|1|Okolicznik odpowiada na pytania…|gdzie? kiedy? jak? dlaczego?*;kto? co?;jaki? który?;kogo? czego?|Okolicznik określa czasownik: miejsce, czas, sposób, przyczynę…
cs|ok|1|W zdaniu „Dziś pada deszcz” okolicznikiem jest…|dziś*;pada;deszcz;nie ma okolicznika|Kiedy pada deszcz? – dziś. To okolicznik czasu.
cs|ok|2|W zdaniu „Kot śpi na kanapie” okolicznikiem jest…|na kanapie*;kot;śpi;nie ma okolicznika|Gdzie śpi kot? – na kanapie. To okolicznik miejsca.
cs|ok|2|W zdaniu „Biegnie szybko” okolicznikiem jest…|szybko*;biegnie;nie ma okolicznika;biegnie szybko|Jak biegnie? – szybko. To okolicznik sposobu.
cs|ok|2|W zdaniu „Wczoraj poszliśmy do kina” okolicznikiem czasu jest…|wczoraj*;do kina;poszliśmy;kina|Kiedy poszliśmy? – wczoraj.
cs|ok|3|W zdaniu „Z radości skakał do góry” okolicznikiem przyczyny jest…|z radości*;skakał;do góry;nie ma okolicznika|Dlaczego skakał? – z radości.
cs|ok|3|Na pytanie „w jakim celu?” odpowiada okolicznik…|celu*;miejsca;czasu;sposobu|Okolicznik celu: w jakim celu? po co?
cs|mapa|2|Który wyraz w zdaniu „Ala i Ola czytają” nie jest samodzielną częścią zdania?|i*;Ala;Ola;czytają|Spójnik łączy części zdania, ale sam nią nie jest.
cs|mapa|2|Który wyraz w zdaniu „Mama wróciła do domu” nie jest samodzielną częścią zdania?|do*;mama;wróciła;wróciła do|Przyimek „do” tworzy z „domu” jedną część zdania (okolicznik miejsca).
cs|mapa|3|Różnica między częścią mowy a częścią zdania polega na tym, że…|części mowy dzielimy według form i znaczenia wyrazów, a części zdania według ich roli w zdaniu*;części mowy to podmiot i orzeczenie, a części zdania – rzeczownik i czasownik;to dwie nazwy tego samego;części zdania są tylko w zdaniach złożonych|Rzeczownik (część mowy) w zdaniu może być podmiotem, dopełnieniem lub okolicznikiem (części zdania).|Mylenie części mowy z częścią zdania. Zacznij od orzeczenia, potem podmiot, potem pytaj o określenia.
cs|mapa|3|W zdaniu „Mama gotuje obiad” rzeczownik „mama” jest częścią zdania…|podmiotem*;orzeczeniem;dopełnieniem;okolicznikiem|Kto gotuje? – mama. To podmiot.
cs|mapa|3|W zdaniu „Czytam książkę” rzeczownik „książkę” jest częścią zdania…|dopełnieniem*;podmiotem;przydawką;okolicznikiem|Czytam co? – książkę. To dopełnienie.
cs|mapa|3|W zdaniu „Książka leży na stole” rzeczownik „książka” jest częścią zdania…|podmiotem*;dopełnieniem;przydawką;okolicznikiem|Co leży? – książka. To podmiot.
cs|mapa|3|W zdaniu „Lubię ciepłe lato” wyraz „ciepłe” jest częścią mowy… a częścią zdania…|przymiotnikiem, przydawką*;przymiotnikiem, podmiotem;przysłówkiem, okolicznikiem;rzeczownikiem, przydawką|Ciepłe – jakie lato? To przymiotnik pełniący funkcję przydawki.
sk|typ|1|Które zdanie jest pytające?|Czy lubisz lody?*;Lubię lody.;Jedz lody!;Ale pyszne lody!|Zdanie pytające kończy się znakiem zapytania i często zaczyna się od „czy”.
sk|typ|1|Które zdanie jest rozkazujące?|Zamknij drzwi!*;Drzwi są zamknięte.;Czy zamknąłeś drzwi?;Jakie ciężkie drzwi!|Zdanie rozkazujące wyraża polecenie lub prośbę.
sk|typ|1|Które zdanie jest oznajmujące?|Dziś świeci słońce.*;Czy świeci słońce?;Wyjdź na dwór!;Jak pięknie!|Zdanie oznajmujące coś stwierdza.
sk|typ|1|Które zdanie jest wykrzyknikowe?|Ale piękny widok!*;Czy widzisz góry?;Patrz na góry.;Góry są wysokie.|Zdanie wykrzyknikowe wyraża silne uczucia.
sk|typ|2|Jaki znak stawiamy na końcu zdania pytającego?|znak zapytania*;kropkę;wykrzyknik;przecinek|Zdanie pytające kończymy znakiem zapytania.
sk|typ|2|Które zdanie jest zdaniem pojedynczym?|Pada deszcz.*;Pada deszcz, więc zostaję w domu.;Kiedy pada deszcz, czytam książkę.;Wyszedłem i zamknąłem drzwi.|Zdanie pojedyncze ma jedno orzeczenie.
sk|typ|3|Ile orzeczeń ma zdanie „Wyszedł z domu i zamknął drzwi”?|2*;1;3;0|Wyszedł i zamknął – dwa orzeczenia, więc dwa zdania składowe.
sk|typ|3|Ile zdań składowych ma zdanie „Wiem, że on przyjdzie”?|2*;1;3;4|Wiem i przyjdzie – dwa orzeczenia.
sk|zl|3|Które zdanie jest złożone?|Kiedy wrócisz, zadzwoń.*;Zadzwoń.;Wróć do domu.;Mam psa.|Zdanie złożone ma co najmniej dwa orzeczenia: wrócisz, zadzwoń.
sk|zl|3|Zdanie „Poszliśmy na spacer, ale zaczęło padać” to zdanie…|złożone współrzędnie*;pojedyncze;złożone podrzędnie;równoważnik zdania|Zdania składowe są równorzędne i połączone spójnikiem „ale”.
sk|zl|4|Zdanie „Wiem, że ona ma rację” to zdanie…|złożone podrzędnie*;złożone współrzędnie;pojedyncze;równoważnik zdania|Zdanie „że ona ma rację” zależy od „wiem”, więc jest podrzędne.
sk|zl|4|Które zdanie jest złożone współrzędnie?|Lubię tenis, a on lubi piłkę.*;Wiem, że on lubi piłkę.;Lubię tenis.;Ponieważ pada, zostaję w domu.|W zdaniu współrzędnym żadne zdanie składowe nie zależy od drugiego.
sk|zl|4|Które zdanie jest złożone podrzędnie?|Zostanę w domu, ponieważ pada.*;Zostanę w domu, a ty idź.;Pada, więc zostanę w domu.;Zostanę w domu.|Zdanie „ponieważ pada” zależy od „zostanę w domu”.
sk|zl|5|Ile zdań składowych ma zdanie „Gdy zadzwonił telefon, wstałem, bo czekałem na wiadomość”?|3*;2;1;4|Orzeczenia: zadzwonił, wstałem, czekałem – trzy zdania składowe.
sk|rown|2|Równoważnik zdania to wypowiedzenie, które…|nie ma osobowej formy czasownika*;ma orzeczenie;ma podmiot i orzeczenie;zawsze kończy się wykrzyknikiem|Równoważnik zdania nie ma osobowej formy czasownika, np. „Piękny dzień.”
sk|rown|3|Które wypowiedzenie jest równoważnikiem zdania?|Piękny dzień.*;Dzień jest piękny.;Dzień był piękny.;Dzień będzie piękny.|Brak osobowej formy czasownika – to równoważnik zdania.
sk|rown|3|Które wypowiedzenie jest równoważnikiem zdania?|Cisza.*;Nastała cisza.;Cisza zapadła.;Zapadnie cisza.|Tylko „Cisza.” nie ma osobowej formy czasownika.
sk|przek@7-8|4|Które zdanie zawiera mowę niezależną?|Ola powiedziała: „Jutro przyjdę.”*;Ola powiedziała, że jutro przyjdzie.;Ola powiedziała, że przyjdzie.;Ola mówiła o jutrze.|W mowie niezależnej przytaczamy wypowiedź w cudzysłowie, bez zmian.
sk|przek@7-8|4|Zdanie „Ola powiedziała, że jutro przyjdzie” zawiera mowę…|zależną*;niezależną;ani zależną, ani niezależną;tylko pytanie|Cudza wypowiedź jest włączona do zdania spójnikiem „że” i przekształcona.
sk|przek@7-8|5|Jak zapisać w mowie zależnej: Marek powiedział: „Przyjdę po obiedzie.”?|Marek powiedział, że przyjdzie po obiedzie.*;Marek powiedział, że przyjdę po obiedzie.;Marek powiedział: przyjdzie po obiedzie.;Marek powiedział że przyjdą po obiedzie.|W mowie zależnej zmienia się osoba czasownika (przyjdę → przyjdzie).
zw|typ|1|W związku wyrazowym „zielona trawa” wyrazem nadrzędnym jest…|trawa*;zielona;oba są równorzędne;żaden|Od wyrazu nadrzędnego zadajemy pytanie: jaka trawa? – zielona.
zw|typ|2|Związek „czytam książkę” to związek…|rządu*;zgody;przynależności;główny|Forma wyrazu „książkę” zależy od czasownika czytać (czytać co? – biernik).
zw|typ|2|Związek „wysoki dom” to związek…|zgody*;rządu;przynależności;główny|Przymiotnik zgadza się z rzeczownikiem w rodzaju, liczbie i przypadku (wysoki dom, wysokiego domu).
zw|typ|2|Związek „biegnie szybko” to związek…|przynależności*;zgody;rządu;główny|Przysłówek „szybko” się nie odmienia, dlatego jest to związek przynależności.
zw|typ|3|Związek „pomagam mamie” to związek…|rządu*;zgody;przynależności;główny|Czasownik „pomagać” rządzi celownikiem: pomagać komu? – mamie.
zw|typ|3|Związek „bez cukru” to związek…|rządu*;zgody;przynależności;główny|Przyimek „bez” rządzi dopełniaczem: bez kogo? czego? – bez cukru.
zw|typ|3|Związek „moi bracia” to związek…|zgody*;rządu;przynależności;główny|Zaimek „moi” zgadza się z rzeczownikiem (l. mn., rodzaj męskoosobowy).
zw|typ|4|Który zestaw wyrazów tworzy związek główny?|podmiot i orzeczenie*;przydawka i rzeczownik;orzeczenie i okolicznik;dopełnienie i przydawka|Związek główny to związek między podmiotem a orzeczeniem.
zw|nad|2|W związku „ciekawa książka” wyrazem podrzędnym jest…|ciekawa*;książka;oba są podrzędne;żaden|Książka – wyraz nadrzędny, bo od niego pytamy: jaka książka? – ciekawa.
zw|nad|3|W związku „czytam książkę” wyrazem nadrzędnym jest…|czytam*;książkę;oba są nadrzędne;żaden|Od „czytam” pytamy: czytam co? – książkę.
zw|nad|3|W związku „idę szybko” wyrazem nadrzędnym jest…|idę*;szybko;oba są nadrzędne;żaden|Od „idę” pytamy: idę jak? – szybko.
sl|rodz|3|Wyraz „kotek” jest pochodny od wyrazu…|kot*;kotka;kocić;kotlet|Kotek to mały kot – podstawą jest „kot”, a przyrostek -ek tworzy zdrobnienie.
sl|bud|3|W wyrazie „przedszkole” przedrostkiem (prefiksem) jest…|przed-*;-szkole;-ole;szk-|Przedszkole – miejsce przed szkołą: przed- + szkoła.
sl|bud|3|W wyrazie „pisarz” przyrostkiem (sufiksem) jest…|-arz*;pis-;-sarz;-z|Pisarz – ten, kto pisze: pis- + -arz.
sl|bud|4|Który wyraz należy do rodziny wyrazów „dom”?|domek*;domino;dumny;domysł|Domek – mały dom. Pozostałe wyrazy mają inne pochodzenie.
sl|bud|4|Który wyraz NIE należy do rodziny wyrazów „morze”?|morał*;morski;nadmorski;zamorski|Morał nie jest związany ze znaczeniem „morze”.
sl|bud|4|Który wyraz należy do rodziny wyrazów „las”?|leśniczy*;laska;lasować;lasso|Leśniczy – ten, kto opiekuje się lasem (podstawa: las, oboczność a:e).
sl|zloz|4|Wyraz „drogowskaz” jest…|złożeniem*;zrostem;zestawieniem;skrótowcem|Drogowskaz powstał z dwóch podstaw: droga + wskazać, połączonych głoską -o-.
sl|zloz|4|Wyraz „czerwonoskóry” jest…|złożeniem*;zrostem;zestawieniem;skrótowcem|Czerwono- + skóra: dwie podstawy połączone głoską -o-.
sl|zloz|5|Wyraz „dwunastoletni” jest…|złożeniem*;zrostem;zestawieniem;skrótowcem|Dwunasto- + -letni: dwie podstawy połączone głoską -o-.
sl|zloz|5|Wyraz „PKO” jest…|skrótowcem*;złożeniem;zrostem;zestawieniem|Skrótowiec powstaje z początkowych liter lub głosek wyrazów.
sl|zloz|5|Wyraz „zadzwonić” zawiera przedrostek…|za-*;-nić;dzwon-;zadz-|Za- + dzwonić.
fo|gl|1|Ile głosek ma wyraz „kot”?|3*;2;4;1|k-o-t – trzy głoski.
fo|gl|1|Ile głosek ma wyraz „dom”?|3*;2;4;1|d-o-m – trzy głoski.
fo|gl|1|Ile głosek ma wyraz „mama”?|4*;2;3;5|m-a-m-a – cztery głoski.
fo|gl|2|Ile głosek ma wyraz „szkoła”?|5*;6;4;7|sz-k-o-ł-a – pięć głosek (sz to jedna głoska).|Liczenie liter zamiast głosek („sz”, „ch”, „dz” to jedna głoska).
fo|gl|2|Ile głosek ma wyraz „chleb”?|4*;5;3;6|ch-l-e-b – cztery głoski (ch to jedna głoska).|Liczenie liter zamiast głosek („sz”, „ch”, „dz” to jedna głoska).
fo|gl|2|Ile głosek ma wyraz „dżem”?|3*;4;2;5|dż-e-m – trzy głoski (dż to jedna głoska).|Liczenie liter zamiast głosek („sz”, „ch”, „dz” to jedna głoska).
fo|gl|3|Ile głosek ma wyraz „ciasto”?|5*;6;4;3|ć-a-s-t-o – pięć głosek („ci” to jedna głoska ć).|Liczenie liter zamiast głosek („sz”, „ch”, „dz” to jedna głoska).
fo|syl|1|Ile sylab ma wyraz „mama”?|2*;1;3;4|ma-ma – dwie sylaby (tyle, ile samogłosek).
fo|syl|1|Ile sylab ma wyraz „kot”?|1*;2;3;0|kot – jedna sylaba.
fo|syl|1|Ile sylab ma wyraz „samochód”?|3*;2;4;5|sa-mo-chód – trzy sylaby.
fo|syl|2|Ile sylab ma wyraz „matematyka”?|5*;4;6;3|ma-te-ma-ty-ka – pięć sylab.
fo|syl|2|Ile sylab ma wyraz „ołówek”?|3*;2;4;5|o-łó-wek – trzy sylaby.
fo|syl|2|Ile sylab ma wyraz „zeszyt”?|2*;1;3;4|ze-szyt – dwie sylaby.
fo|syl|3|Ile sylab ma wyraz „pierwiastek”?|3*;2;4;5|pier-wia-stek – trzy sylaby („ia” po spółgłosce miękkiej to jedna sylaba).
fo|syl|3|Na którą sylabę pada akcent w większości wyrazów polskich?|na przedostatnią*;na ostatnią;zawsze na pierwszą;na dowolną|W polszczyźnie akcent pada zwykle na przedostatnią sylabę.
fo|syl|4|W którym wyrazie akcent pada na trzecią sylabę od końca?|matematyka*;szkoła;kot;mama|W wyrazie „matematyka” akcent pada na sylabę „ma” (ma-te-MA-ty-ka). To wyjątek od reguły.
fo|dzw|2|Który wyraz zaczyna się od głoski dźwięcznej?|dom*;pies;kot;szafa|D jest dźwięczne, a p, k, sz – bezdźwięczne.
fo|dzw|2|Która głoska jest bezdźwięczna?|p*;b;d;g|P jest bezdźwięczne, a b, d, g – dźwięczne.
fo|dzw|2|Która głoska jest dźwięczna?|z*;s;k;t|Z jest dźwięczne, a s, k, t – bezdźwięczne.
fo|dzw|2|Która para głosek to para dźwięczna – bezdźwięczna?|b – p*;b – d;p – t;k – t|B jest dźwięczne, a p – bezdźwięczne, i tworzą parę.
fo|dzw|3|Jak wymawiamy koniec wyrazu „chleb”?|[chlep]*;[chleb];[chlem];[chlef]|Na końcu wyrazu głoska dźwięczna staje się bezdźwięczna: b → p.
fo|dzw|3|Jak wymawiamy koniec wyrazu „ząb”?|[ząp]*;[ząb];[ząm];[zął]|Na końcu wyrazu b → p.
fo|upod@7-8|4|Jak wymawiamy wyraz „kładka”?|[kłatka]*;[kładka];[kłacka];[kłagka]|Przed bezdźwięczną k głoska d staje się bezdźwięczna (t).
fo|upod@7-8|4|Jak wymawiamy wyraz „prośba”?|[proźba]*;[prośba];[prozba];[prośpa]|Przed dźwięczną b głoska ś staje się dźwięczna (ź).
fo|upod@7-8|4|Jak wymawiamy wyraz „łódka”?|[łutka]*;[łódka];[łotka];[łudka]|Przed bezdźwięczną k głoska d staje się bezdźwięczna (t).
fo|upod@7-8|5|Zjawisko, w którym głoska upodabnia się do sąsiedniej pod względem dźwięczności, to…|upodobnienie fonetyczne*;oboczność;uproszczenie grupy spółgłoskowej;wymiana głosek|Upodobnienie pod względem dźwięczności: głoska zmienia się pod wpływem sąsiedniej.
`;
