/* GRAMMA – bank, partia 1: zadania wyboru (części mowy, przypadki, rzeczownik, czasownik).
   Format jak CHOICE w bank.ts: „dział|sd|poziom|treść z [wyróżnieniem]|opcja*;opcja;…|wyjaśnienie|typowy błąd (opcjonalnie)”. Gwiazdka = poprawna. */
export const X1_CHOICE = `cm|rozp|1|Jaką częścią mowy jest wyraz [szkoła]?|rzeczownik*;czasownik;przymiotnik;przysłówek|Szkoła – co? To nazwa miejsca, więc rzeczownik.
cm|rozp|1|Jaką częścią mowy jest wyraz [biegać]?|czasownik*;rzeczownik;przysłówek;liczebnik|Biegać – co robić? To czynność, więc czasownik.
cm|rozp|1|Jaką częścią mowy jest wyraz [zielony]?|przymiotnik*;rzeczownik;czasownik;przysłówek|Zielony – jaki? To cecha, więc przymiotnik.
cm|rozp|1|Jaką częścią mowy jest wyraz [wolno]?|przysłówek*;przymiotnik;rzeczownik;zaimek|Wolno – jak? Wyraz określa czynność i się nie odmienia, więc przysłówek.
cm|rozp|1|Jaką częścią mowy jest wyraz [pięć]?|liczebnik*;rzeczownik;przysłówek;przyimek|Pięć – ile? To liczba, więc liczebnik.
cm|rozp|1|Jaką częścią mowy jest wyraz [ona]?|zaimek*;rzeczownik;liczebnik;partykuła|Ona zastępuje rzeczownik (np. „Ola”), więc to zaimek.
cm|rozp|1|Jaką częścią mowy jest wyraz [na] w zdaniu „Książka leży na stole”?|przyimek*;spójnik;partykuła;przysłówek|Na łączy się z rzeczownikiem „stole” i pokazuje miejsce – przyimek.
cm|rozp|1|Jaką częścią mowy jest wyraz [i] w zdaniu „Mama i tata wrócili”?|spójnik*;przyimek;partykuła;zaimek|I łączy dwa wyrazy równorzędne – spójnik.
cm|rozp|1|Jaką częścią mowy jest wyraz [Hurra]!|wykrzyknik*;spójnik;przysłówek;partykuła|Hurra wyraża radość – wykrzyknik.
cm|rozp|2|Jaką częścią mowy jest wyraz [nie] w zdaniu „Nie wiem”?|partykuła*;przyimek;spójnik;wykrzyknik|Nie przeczy czasownikowi „wiem” i nie jest samodzielną częścią zdania – partykuła.
cm|rozp|2|Jaką częścią mowy jest wyraz [dziś]?|przysłówek*;rzeczownik;przymiotnik;przyimek|Dziś – kiedy? Nie odmienia się i określa czynność – przysłówek.
cm|rozp|2|Jaką częścią mowy jest wyraz [trzeci] w zdaniu „Trzeci uczeń odpowiadał”?|liczebnik*;przymiotnik;rzeczownik;zaimek|Trzeci – który z kolei? To liczebnik porządkowy.|Mylenie liczebnika porządkowego z przymiotnikiem: pytanie „który z kolei?” wskazuje liczebnik.
cm|rozp|2|Jaką częścią mowy jest wyraz [czytanie] w zdaniu „Czytanie to moje hobby”?|rzeczownik*;czasownik;przysłówek;przymiotnik|Czytanie – co? Nazywa czynność, ale odmienia się przez przypadki (czytania, czytaniu…) – rzeczownik.|Branie nazwy czynności za czasownik. Czasownik odpowiada na pytanie „co robić?” i ma osobę lub czas.
cm|rozp|2|Jaką częścią mowy jest wyraz [wczoraj] w zdaniu „Wczoraj padał deszcz”?|przysłówek*;rzeczownik;przymiotnik;przyimek|Wczoraj – kiedy? To określenie czasu, które się nie odmienia.
cm|rozp|2|Jaką częścią mowy jest wyraz [drewniany] w zdaniu „Stół jest drewniany”?|przymiotnik*;rzeczownik;przysłówek;czasownik|Drewniany – jaki? Odmienia się przez rodzaje: drewniany, drewniana, drewniane.
cm|rozp|2|Jaką częścią mowy jest wyraz [cicho] w zdaniu „Mówił cicho”?|przysłówek*;przymiotnik;rzeczownik;zaimek|Cicho – jak mówił? Określa czasownik, nie rzeczownik.
cm|rozp|2|Jaką częścią mowy jest wyraz [za] w zdaniu „Dziękuję za pomoc”?|przyimek*;spójnik;partykuła;przysłówek|Za stoi przed rzeczownikiem „pomoc” i tworzy z nim wyrażenie – przyimek.
cm|rozp|2|Jaką częścią mowy jest wyraz [ale] w zdaniu „Lubię kawę, ale nie herbatę”?|spójnik*;przyimek;partykuła;przysłówek|Ale łączy dwa zdania składowe – spójnik.
cm|rozp|2|Jaką częścią mowy jest wyraz [Ach] w zdaniu „Ach, jak tu pięknie!”?|wykrzyknik*;partykuła;spójnik;zaimek|Ach wyraża zachwyt i stoi osobno – wykrzyknik.
cm|rozp|2|Jaką częścią mowy jest wyraz [ten] w zdaniu „Ten pies jest mój”?|zaimek*;rzeczownik;liczebnik;przymiotnik|Ten wskazuje, o którego psa chodzi, nie nazywa cechy – zaimek wskazujący.
cm|rozp|3|Jaką częścią mowy jest wyraz [dwoje] w zdaniu „Dwoje dzieci wyszło z domu”?|liczebnik*;rzeczownik;przymiotnik;przysłówek|Dwoje – ile? To liczebnik zbiorowy (dwoje, troje, czworo).
cm|rozp|3|Jaką częścią mowy jest wyraz [kto] w pytaniu „Kto to zrobił?”|zaimek*;rzeczownik;spójnik;partykuła|Kto to zaimek pytający, który zastępuje rzeczownik.
cm|rozp|3|Jaką częścią mowy jest wyraz [czy] w zdaniu „Czy już jesteś gotowy?”|partykuła*;spójnik;przyimek;przysłówek|Czy na początku pytania nie łączy zdań, tylko pokazuje, że to pytanie – partykuła.|Branie „czy” za spójnik. Spójnik łączy części zdania, partykuła tylko zmienia jego charakter.
cm|rozp|3|Jaką częścią mowy jest wyraz [tak] w zdaniu „Powiedział tak głośno, że wszyscy usłyszeli”?|przysłówek*;spójnik;partykuła;zaimek|Tak głośno – w jakim stopniu? Wyraz określa przysłówek „głośno”, więc sam jest przysłówkiem.
cm|rozp|3|Jaką częścią mowy jest wyraz [kilka] w zdaniu „Kilka osób czekało”?|liczebnik*;rzeczownik;zaimek;przysłówek|Kilka – ile? To liczebnik nieokreślony.
cm|rozp|3|Jaką częścią mowy jest wyraz [pierwszy] w zdaniu „Pierwszy był Adam”?|liczebnik*;przymiotnik;rzeczownik;przysłówek|Pierwszy – który z kolei? Liczebnik porządkowy.
cm|odm|1|Który wyraz się odmienia (zmienia formę)?|stół*;przez;ale;tam|Stół, stołu, stołowi… Pozostałe wyrazy mają zawsze jedną formę.
cm|odm|1|Który wyraz jest nieodmienny?|pod*;mały;pisać;trzy|Pod nie zmienia formy. Mały, pisać i trzy się odmieniają.
cm|odm|2|Ile jest odmiennych części mowy?|5*;3;4;6|Odmienne: rzeczownik, czasownik, przymiotnik, liczebnik, zaimek.
cm|odm|2|Ile jest nieodmiennych części mowy?|5*;3;4;6|Nieodmienne: przysłówek, przyimek, spójnik, partykuła, wykrzyknik.
cm|odm|2|Który zestaw zawiera wyłącznie części mowy odmienne?|rzeczownik, czasownik, przymiotnik*;przyimek, spójnik, partykuła;przysłówek, wykrzyknik, zaimek;liczebnik, przyimek, rzeczownik|Odmienne są: rzeczownik, czasownik, przymiotnik, liczebnik i zaimek.
cm|odm|2|Który zestaw zawiera wyłącznie części mowy nieodmienne?|przysłówek, przyimek, spójnik*;rzeczownik, przysłówek, spójnik;przyimek, liczebnik, partykuła;zaimek, wykrzyknik, spójnik|Nieodmienne: przysłówek, przyimek, spójnik, partykuła i wykrzyknik.
cm|odm|3|Który wyraz jest odmienny?|nikt*;nigdy;nad;lecz|Nikt, nikogo, nikomu… to zaimek. Nigdy to przysłówek, nad – przyimek, lecz – spójnik.
cm|odm|3|Który wyraz jest nieodmienny?|bardzo*;który;trzeci;kilku|Bardzo to przysłówek. Który, trzeci i kilku się odmieniają.
cm|kont|3|W zdaniu „Mój brat jest wysoki” wyraz [mój] to…|zaimek*;rzeczownik;przymiotnik;liczebnik|Mój wskazuje przynależność (czyj?) – to zaimek dzierżawczy.
cm|kont|4|W zdaniu „Pływanie jest zdrowe” wyraz [pływanie] to…|rzeczownik*;czasownik;przymiotnik;przysłówek|Pływanie – co? Odmienia się (pływania, pływaniu), więc to rzeczownik, choć nazywa czynność.
cm|kont|4|Wyraz [obok] w zdaniu „Obok stoi dom” to…|przysłówek*;przyimek;spójnik;rzeczownik|Obok nie ma po sobie rzeczownika w dopełniaczu, określa „stoi” – przysłówek. W zdaniu „Stoi obok domu” byłby przyimkiem.|Automatyczne uznanie „obok” za przyimek. O części mowy decyduje rola w zdaniu.
cm|kont|4|Wyraz [po] w zdaniu „Mów po polsku” to…|przyimek*;przysłówek;spójnik;partykuła|Po łączy się z „polsku” i tworzy wyrażenie przyimkowe.
cm|kont|5|Wyraz [co] w zdaniu „Wiem, co zrobiłeś” to…|zaimek*;spójnik;partykuła;przysłówek|Co zastępuje rzeczownik (zrobiłeś co?), więc jest zaimkiem względnym, a nie spójnikiem.
prz|pyt|1|Pytania „kogo? czego?” zadajemy w przypadku…|dopełniacz*;biernik;celownik;mianownik|Kogo? czego? to pytania dopełniacza.
prz|pyt|1|Pytania „komu? czemu?” zadajemy w przypadku…|celownik*;dopełniacz;narzędnik;biernik|Komu? czemu? – celownik.
prz|pyt|1|Pytania „kogo? co?” zadajemy w przypadku…|biernik*;dopełniacz;mianownik;miejscownik|Kogo? co? – biernik.
prz|pyt|1|Pytania „kto? co?” zadajemy w przypadku…|mianownik*;biernik;wołacz;celownik|Kto? co? – mianownik.
prz|pyt|1|Pytania „z kim? z czym?” zadajemy w przypadku…|narzędnik*;miejscownik;celownik;dopełniacz|Z kim? z czym? – narzędnik.
prz|pyt|1|Pytania „o kim? o czym?” zadajemy w przypadku…|miejscownik*;narzędnik;celownik;biernik|O kim? o czym? – miejscownik.
prz|pyt|1|Który przypadek służy do zwracania się do kogoś?|wołacz*;mianownik;biernik;celownik|Wołacz: „Mamo!”, „Tomku!”.
prz|pyt|2|Ile jest przypadków w języku polskim?|7*;5;6;8|Mianownik, dopełniacz, celownik, biernik, narzędnik, miejscownik i wołacz.
prz|pyt|2|Który przypadek odpowiada na pytanie „kim? czym?”|narzędnik*;miejscownik;celownik;dopełniacz|Kim? czym? – narzędnik: pisze długopisem.
prz|formy|1|Który wyraz jest dopełniaczem l. poj. od wyrazu „dom”?|domu*;domie;domowi;domem|Nie ma domu – dopełniacz. Domowi to celownik, domie nie istnieje.
prz|formy|1|Który wyraz jest narzędnikiem l. poj. od wyrazu „kot”?|kotem*;kotu;kocie;kota|Idę z kotem – narzędnik.
prz|formy|1|Który wyraz jest miejscownikiem l. poj. od wyrazu „kot”?|kocie*;kotem;kotu;koty|Mówię o kocie – miejscownik (przy odmianie zmienia się spółgłoska t → c).
prz|formy|1|Który wyraz jest wołaczem od wyrazu „mama”?|mamo*;mamą;mamie;mamy|Mamo! – tak zwracamy się do mamy.
prz|formy|1|Który wyraz jest wołaczem od wyrazu „tata”?|tato*;tatą;tacie;taty|Tato! – wołacz.
prz|formy|2|Który wyraz jest dopełniaczem l. poj. od wyrazu „pies”?|psa*;psu;psem;psie|Nie ma psa – dopełniacz.
prz|formy|2|Który wyraz jest miejscownikiem l. poj. od wyrazu „pies”?|psie*;psa;psu;psem|Mówię o psie – miejscownik.
prz|formy|2|Który wyraz jest celownikiem l. poj. od wyrazu „chłopiec”?|chłopcu*;chłopca;chłopcem;chłopce|Daję chłopcu – celownik.
prz|formy|2|Który wyraz jest narzędnikiem l. poj. od wyrazu „chłopiec”?|chłopcem*;chłopcu;chłopca;chłopce|Idę z chłopcem – narzędnik.
prz|formy|2|Który wyraz jest celownikiem l. poj. od wyrazu „ręka”?|ręce*;ręki;ręką;rękę|Daję coś ręce – celownik. Ręce to też mianownik l. mn., ale tu pytamy o l. poj.
prz|formy|2|Który wyraz jest narzędnikiem l. poj. od wyrazu „noga”?|nogą*;nodze;nogi;nogę|Kopię nogą – narzędnik.
prz|formy|2|Który wyraz jest miejscownikiem l. poj. od wyrazu „noga”?|nodze*;nogą;nogi;nogę|Opowiadam o nodze – miejscownik (g → dz).
prz|formy|2|Który wyraz jest miejscownikiem l. poj. od wyrazu „miasto”?|mieście*;miasta;miastu;miastem|W mieście – miejscownik, z oboczności a:e i st:ść.
prz|formy|2|Który wyraz jest dopełniaczem l. poj. od wyrazu „dziecko”?|dziecka*;dziecku;dzieckiem;dziecko|Nie ma dziecka – dopełniacz.
prz|formy|3|Który wyraz jest wołaczem od wyrazu „kot”?|kocie*;kotem;kota;koto|Kocie! – wołacz ma końcówkę -ie, taką jak miejscownik.
prz|formy|3|Który wyraz jest wołaczem od wyrazu „nauczyciel”?|nauczycielu*;nauczycielem;nauczycielowi;nauczycielie|Nauczycielu! – wołacz.
prz|formy|3|Który wyraz jest celownikiem l. poj. od wyrazu „ogród”?|ogrodowi*;ogrodu;ogrodem;ogrodzie|Przyglądam się ogrodowi – celownik.
prz|formy|3|Który wyraz jest miejscownikiem l. poj. od wyrazu „ogród”?|ogrodzie*;ogrodu;ogrodem;ogrodowi|W ogrodzie – miejscownik (d → dz).
prz|formy|3|Który wyraz jest narzędnikiem l. poj. od wyrazu „pani”?|panią*;pani;panie;panu|Idę z panią – narzędnik.
prz|formy|3|Który wyraz jest dopełniaczem l. mn. od wyrazu „okno”?|okien*;okna;oknom;oknami|Nie ma okien – dopełniacz l. mn. (wstawia się samogłoskę e).
prz|formy|3|Który wyraz jest narzędnikiem l. mn. od wyrazu „dziecko”?|dziećmi*;dzieckami;dziecmi;dzieci|Idę z dziećmi – narzędnik l. mn. (nieregularny).
prz|formy|3|Który wyraz jest dopełniaczem l. mn. od wyrazu „przyjaciel”?|przyjaciół*;przyjacieli;przyjaciele;przyjacielów|Wielu przyjaciół – dopełniacz l. mn.
prz|formy|3|Który wyraz jest narzędnikiem l. mn. od wyrazu „człowiek”?|ludźmi*;człowiekami;ludziami;człowiekiem|Rozmawiam z ludźmi – l. mn. od „człowiek” to „ludzie”, narzędnik: ludźmi.
prz|formy|3|Który wyraz jest narzędnikiem l. mn. od wyrazu „koń”?|końmi*;koniami;koniem;koni|Jadę z końmi – narzędnik l. mn. (forma „końmi” jest podstawowa).
prz|formy|3|Który wyraz jest miejscownikiem l. mn. od wyrazu „ptak”?|ptakach*;ptakami;ptaków;ptakom|O ptakach – miejscownik l. mn. ma końcówkę -ach.
prz|formy|3|Który wyraz jest celownikiem l. mn. od wyrazu „kot”?|kotom*;kotami;kotach;kotów|Daję kotom – celownik l. mn. ma końcówkę -om.
prz|formy|4|Który zapis jest poprawny?|Mieszkam w Krakowie.*;Mieszkam w Krakowu.;Mieszkam w Krakowa.;Mieszkam w Krakówie.|Miejscownik od „Kraków” to „w Krakowie”.
prz|formy|4|Który zapis jest poprawny?|Jadę do Gdańska.*;Jadę do Gdańsku.;Jadę do Gdańskiem.;Jadę do Gdańsk.|Jadę do kogo? czego? – dopełniacz: do Gdańska.
prz|formy|4|Który zapis jest poprawny?|Rozmawiam o Marii.*;Rozmawiam o Mariu.;Rozmawiam o Marią.;Rozmawiam o Mario.|O kim? – miejscownik: o Marii.
prz|formy|4|Który zapis jest poprawny?|Spotkałem Ewę.*;Spotkałem Ewa.;Spotkałem Ewy.;Spotkałem Ewie.|Spotkałem kogo? – biernik: Ewę.
prz|formy|4|Który zapis jest poprawny?|Idę z Tomkiem.*;Idę z Tomek.;Idę z Tomka.;Idę z Tomku.|Z kim? – narzędnik: z Tomkiem.
prz|formy|4|Który zapis jest poprawny?|Dałem to Kasi.*;Dałem to Kasię.;Dałem to Kasią.;Dałem to Kasia.|Komu? – celownik: Kasi.
prz|formy|4|Który zapis jest poprawny?|Nie ma w domu mamy.*;Nie ma w domu mamie.;Nie ma w domu mamę.;Nie ma w domu mamą.|Nie ma kogo? – dopełniacz: mamy.
prz|kont|3|W zdaniu „Pożyczyłem książkę koledze” wyraz [koledze] jest w przypadku…|celownik*;miejscownik;biernik;wołacz|Pożyczyłem komu? – koledze. To celownik, chociaż forma jest taka sama jak miejscownik.|Zgadywanie przypadka po końcówce. Forma „koledze” jest i celownikiem, i miejscownikiem – decyduje pytanie.
prz|kont|3|W zdaniu „Opowiadam o koledze” wyraz [koledze] jest w przypadku…|miejscownik*;celownik;biernik;wołacz|Opowiadam o kim? – miejscownik (po przyimku „o”).|Zgadywanie przypadka po końcówce. Forma „koledze” jest i celownikiem, i miejscownikiem – decyduje pytanie.
prz|kont|3|W zdaniu „Czytam [książkę]” wyraz „książkę” jest w przypadku…|biernik*;dopełniacz;narzędnik;mianownik|Czytam co? – książkę. To biernik.
prz|kont|3|W zdaniu „Nie czytam [książki]” wyraz „książki” jest w przypadku…|dopełniacz*;biernik;mianownik;celownik|Po przeczeniu: nie czytam czego? – książki. Zmienia się przypadek względem „czytam książkę”.
prz|kont|4|W zdaniu „Czekam na [autobus]” wyraz w nawiasie jest w przypadku…|biernik*;dopełniacz;mianownik;narzędnik|Czekam na kogo? co? – autobus. Dla rzeczowników nieżywotnych biernik wygląda jak mianownik.
prz|kont|4|W zdaniu „Mam dwa [koty]” wyraz „koty” jest w przypadku…|biernik*;mianownik;dopełniacz;wołacz|Mam kogo? – dwa koty (biernik l. mn.).
prz|kont|4|W zdaniu „Został sam z [myślami]” wyraz „myślami” jest w przypadku…|narzędnik*;miejscownik;celownik;dopełniacz|Z kim? z czym? – z myślami. Przyimek „z” + narzędnik.
prz|kont|4|W zdaniu „Zbliżał się do [domu]” wyraz „domu” jest w przypadku…|dopełniacz*;celownik;miejscownik;biernik|Zbliżał się do kogo? czego? – do domu. Przyimek „do” zawsze łączy się z dopełniaczem.
prz|kont|4|W zdaniu „Przyglądał się [dzieciom]” wyraz „dzieciom” jest w przypadku…|celownik*;dopełniacz;narzędnik;biernik|Przyglądał się komu? czemu? – dzieciom. Czasownik „przyglądać się” łączy się z celownikiem.
prz|kont|5|W zdaniu „Piszę [piórem], a nie długopisem” oba wyrazy w nawiasie i wokół są w przypadku…|narzędnik*;miejscownik;dopełniacz;celownik|Piszę czym? – piórem, długopisem. Oba w narzędniku.
prz|temat|3|Temat wyrazu „książka” w odmianie (książk-) a końcówka w wyrazie „książką” to…|-ą*;-k;-ką;-ą-k|W wyrazie „książką” końcówką jest -ą, bo to ta część się zmienia przy odmianie.
prz|temat|4|Który wyraz ma końcówkę zerową w mianowniku l. poj.?|stół*;woda;okno;mama|Stół nie ma końcówki w mianowniku (tzw. końcówka zerowa), a woda, okno, mama mają -a, -o, -a.
rz|rodz|1|Jaki rodzaj ma wyraz [pantofel]?|męski*;żeński;nijaki;męskoosobowy|Ten pantofel – rodzaj męski.
rz|rodz|1|Jaki rodzaj ma wyraz [bluzka]?|żeński*;męski;nijaki;niemęskoosobowy|Ta bluzka – rodzaj żeński.
rz|rodz|1|Jaki rodzaj ma wyraz [okno]?|nijaki*;męski;żeński;męskoosobowy|To okno – rodzaj nijaki.
rz|rodz|2|Jaki rodzaj ma wyraz [noc]?|żeński*;męski;nijaki;męskoosobowy|Ta noc – rodzaj żeński, chociaż nie kończy się na -a.|Ocenianie rodzaju po końcówce. Sprawdzaj zaimkiem: ten / ta / to.
rz|rodz|2|Jaki rodzaj ma wyraz [dzień]?|męski*;żeński;nijaki;niemęskoosobowy|Ten dzień – rodzaj męski.
rz|rodz|2|Jaki rodzaj ma wyraz [imię]?|nijaki*;żeński;męski;niemęskoosobowy|To imię – rodzaj nijaki, chociaż nie kończy się na -o.|Ocenianie rodzaju po końcówce. Sprawdzaj zaimkiem: ten / ta / to.
rz|rodz|2|Jaki rodzaj ma wyraz [kość]?|żeński*;męski;nijaki;męskoosobowy|Ta kość – rodzaj żeński.
rz|rodz|2|Jaki rodzaj ma wyraz [zwierzę]?|nijaki*;męski;żeński;niemęskoosobowy|To zwierzę – rodzaj nijaki.
rz|rodz|3|Który zaimek pasuje do wyrazu „kolano” w liczbie pojedynczej?|to*;ten;ta;ci|To kolano – rodzaj nijaki.
rz|rodz|3|Jak brzmi liczba mnoga zaimka „ten” przy wyrazie „chłopcy”?|ci*;te;ta;tych|Ci chłopcy – rodzaj męskoosobowy.
rz|rodz|3|Jak brzmi liczba mnoga zaimka „ta” przy wyrazie „dziewczyny”?|te*;ci;ta;ten|Te dziewczyny – rodzaj niemęskoosobowy.
rz|rodz|3|Jak brzmi liczba mnoga zaimka „ten” przy wyrazie „stoły”?|te*;ci;ten;tych|Te stoły – rodzaj niemęskoosobowy (rzeczy).
rz|wl|1|Który zapis jest poprawny?|Mieszkam nad Wisłą.*;Mieszkam nad wisłą.;mieszkam Nad Wisłą.;Mieszkam Nad Wisłą.|Nazwy rzek piszemy wielką literą.
rz|wl|1|Który zapis jest poprawny?|Mój kot ma na imię Mruczek.*;Mój Kot ma na imię mruczek.;Mój kot ma na imię mruczek.;mój kot ma na imię Mruczek.|Imiona (także zwierząt) piszemy wielką literą.
rz|wl|2|Który rzeczownik jest nazwą własną?|Gdańsk*;miasto;rzeka;góra|Gdańsk nazywa konkretne miasto – to nazwa własna, pisana wielką literą.
rz|wl|2|Który rzeczownik jest nazwą pospolitą?|rzeka*;Odra;Wisła;Warta|Rzeka to nazwa wszystkich rzek. Odra, Wisła, Warta to nazwy własne.
rz|wl|3|Który zapis jest poprawny?|Jadę do Polski.*;Jadę do polski.;Jadę Do Polski.;jadę do Polski.|Nazwy państw piszemy wielką literą.
rz|wl|3|Który zapis jest poprawny?|Rozmawiamy po polsku.*;Rozmawiamy po Polsku.;Rozmawiamy Po polsku.;Rozmawiamy po POLSKU.|Przymiotniki od nazw własnych i przysłówki typu „po polsku” piszemy małą literą.
rz|zyw|2|Który rzeczownik nazywa istotę żywą?|pies*;kamień;stół;chmura|Pies jest istotą żywą, pozostałe wyrazy nazywają rzeczy.
rz|zyw|3|Który rzeczownik nazywa rzecz (jest nieżywotny)?|kamień*;kot;ptak;sąsiad|Kamień nie jest istotą żywą.
rz|konk|2|Który rzeczownik jest abstrakcyjny (nazywa uczucie lub cechę)?|odwaga*;stół;drzewo;rower|Odwagi nie można dotknąć ani zobaczyć jak przedmiotu.
rz|konk|2|Który rzeczownik jest konkretny?|rower*;radość;przyjaźń;mądrość|Rower można zobaczyć i dotknąć. Radość, przyjaźń i mądrość są abstrakcyjne.
rz|konk|3|Który rzeczownik jest zbiorowy?|las*;drzewo;liść;gałąź|Las to nazwa zbioru drzew.
rz|konk|3|Który rzeczownik jest zbiorowy?|rodzeństwo*;brat;siostra;dziecko|Rodzeństwo nazywa grupę, a nie jedną osobę.
cz|os|1|Jaka to osoba i liczba: [czytamy]?|1. os. l. mn.*;2. os. l. mn.;3. os. l. mn.;1. os. l. poj.|Czytamy – my czytamy. To 1. osoba liczby mnogiej.
cz|os|1|Jaka to osoba i liczba: [piszesz]?|2. os. l. poj.*;3. os. l. poj.;2. os. l. mn.;1. os. l. poj.|Piszesz – ty piszesz. To 2. osoba liczby pojedynczej.
cz|os|1|Jaka to osoba i liczba: [skaczecie]?|2. os. l. mn.*;1. os. l. mn.;3. os. l. mn.;2. os. l. poj.|Skaczecie – wy skaczecie. To 2. osoba liczby mnogiej.
cz|os|1|Jaka to osoba i liczba: [grają]?|3. os. l. mn.*;3. os. l. poj.;1. os. l. mn.;2. os. l. mn.|Grają – oni grają. To 3. osoba liczby mnogiej.
cz|os|1|Jaka to osoba i liczba: [jestem]?|1. os. l. poj.*;1. os. l. mn.;2. os. l. poj.;3. os. l. poj.|Jestem – ja jestem. To 1. osoba liczby pojedynczej.
cz|os|2|Jaka to osoba i liczba: [jesteśmy]?|1. os. l. mn.*;1. os. l. poj.;2. os. l. mn.;3. os. l. mn.|Jesteśmy – my jesteśmy.
cz|czas|1|W jakim czasie jest czasownik [czyta]?|teraźniejszy*;przeszły;przyszły;nie ma czasu|Czyta – co robi teraz? Czas teraźniejszy.
cz|czas|1|W jakim czasie jest czasownik [napisał]?|przeszły*;teraźniejszy;przyszły;nie ma czasu|Napisał – co zrobił? Czas przeszły.
cz|czas|1|W jakim czasie jest czasownik [będzie czytał]?|przyszły*;przeszły;teraźniejszy;nie ma czasu|Będzie czytał – co będzie robił? Czas przyszły złożony.
cz|czas|2|W jakim czasie jest czasownik [zrobimy]?|przyszły*;teraźniejszy;przeszły;nie ma czasu|Zrobimy – co zrobimy? Czasownik dokonany nie ma czasu teraźniejszego, więc „zrobimy” to czas przyszły.|Branie formy „zrobimy” za teraźniejszą. Czasownik dokonany nie ma czasu teraźniejszego.
cz|czas|2|W jakim czasie jest czasownik [będziemy grać]?|przyszły*;teraźniejszy;przeszły;nie ma czasu|Będziemy grać – co będziemy robić? Czas przyszły złożony.
cz|czas|2|W jakim czasie jest czasownik [poszła]?|przeszły*;teraźniejszy;przyszły;nie ma czasu|Poszła – co zrobiła? Czas przeszły, rodzaj żeński.
cz|tryb|2|W jakim trybie jest czasownik [Chodź]! w zdaniu „Chodź tutaj!”?|rozkazujący*;oznajmujący;przypuszczający;nie ma trybu|Chodź to rozkaz lub prośba – tryb rozkazujący.
cz|tryb|2|W jakim trybie jest czasownik [idę]?|oznajmujący*;rozkazujący;przypuszczający;nie ma trybu|Idę – stwierdza fakt. Tryb oznajmujący.
cz|tryb|2|W jakim trybie jest czasownik [poszedłbym]?|przypuszczający*;oznajmujący;rozkazujący;nie ma trybu|Poszedłbym – co bym zrobił, gdyby? Ma cząstkę -by – tryb przypuszczający.
cz|tryb|3|W jakim trybie jest czasownik [zrób] w zdaniu „Zrób zadanie!”?|rozkazujący*;oznajmujący;przypuszczający;nie ma trybu|Zrób zadanie – polecenie, tryb rozkazujący.
cz|tryb|3|W jakim trybie jest czasownik [przeczytałabym]?|przypuszczający*;oznajmujący;rozkazujący;nie ma trybu|Przeczytałabym – ma końcówkę -by, więc to tryb przypuszczający.
cz|asp|1|Który czasownik jest dokonany?|napisać*;pisać;pisanie;piszący|Napisać – co zrobić? Odpowiada na pytanie „co zrobić?”, więc jest dokonany.
cz|asp|1|Który czasownik jest niedokonany?|pisać*;napisać;przeczytać;zobaczyć|Pisać – co robić? Odpowiada na pytanie „co robić?”, więc jest niedokonany.
cz|asp|2|Który czasownik jest dokonany?|przeczytać*;czytać;patrzeć;grać|Przeczytać – co zrobić? Czynność jest zakończona.
cz|asp|2|Który czasownik jest niedokonany?|patrzeć*;zobaczyć;przyjść;kupić|Patrzeć – co robić? Czynność trwa.
cz|asp|3|Który z czasowników tworzy parę aspektową z „robić”?|zrobić*;robienie;zrobiony;robiący|Robić – zrobić to para: niedokonany – dokonany.
cz|asp|3|Który z czasowników tworzy parę aspektową z „kupować”?|kupić*;kupiony;kupowany;kupowanie|Kupować – kupić (niedokonany – dokonany).
cz|str|2|W którym zdaniu czasownik jest w stronie czynnej?|Robotnicy budują dom.*;Dom jest budowany przez robotników.;Dom został zbudowany.;Dom był budowany.|W stronie czynnej wykonawca (robotnicy) jest podmiotem.
cz|str|3|W którym zdaniu czasownik jest w stronie biernej?|Książka została przeczytana.*;Przeczytałem książkę.;Czytam książkę.;Będę czytał książkę.|W stronie biernej podmiot (książka) jest tym, na czym wykonuje się czynność.
cz|str|3|Które zdanie ma stronę bierną?|List jest pisany przez Kasię.*;Kasia pisze list.;Kasia napisała list.;Kasia będzie pisać list.|Jest pisany – forma bierna z imiesłowem biernym „pisany”.
cz|nieos|3|Które zdanie jest bezosobowe?|Wybudowano nowy most.*;Robotnicy wybudowali most.;Most jest nowy.;Most stoi nad rzeką.|Forma na -no (wybudowano) nie wskazuje, kto coś zrobił – to forma bezosobowa.
cz|nieos|3|Które zdanie ma formę bezosobową?|Mówi się o tym od rana.*;Mówię o tym od rana.;Mówimy o tym od rana.;Mówili o tym od rana.|Konstrukcja „mówi się” nie mówi, kto mówi – forma bezosobowa.
cz|im|4|Który wyraz jest imiesłowem przysłówkowym współczesnym?|czytając*;czytający;czytany;przeczytawszy|Czytając – co robiąc? Imiesłów przysłówkowy współczesny kończy się na -ąc.
cz|im|4|Który wyraz jest imiesłowem przysłówkowym uprzednim?|przeczytawszy*;czytając;czytany;czytający|Przeczytawszy – co zrobiwszy? Kończy się na -wszy i oznacza czynność wcześniejszą od orzeczenia.
cz|im|4|Który wyraz jest imiesłowem przymiotnikowym czynnym?|czytający*;czytając;przeczytany;przeczytawszy|Czytający – jaki? Odmienia się jak przymiotnik i oznacza tego, kto wykonuje czynność.
cz|im|4|Który wyraz jest imiesłowem przymiotnikowym biernym?|przeczytany*;czytający;czytając;przeczytawszy|Przeczytany – jaki? Tego, na czym ktoś wykonał czynność.
cz|im|5|W zdaniu „Wracając do domu, spotkałem Anię” wyraz [wracając] jest…|imiesłowem przysłówkowym współczesnym*;imiesłowem przymiotnikowym czynnym;czasownikiem w czasie przeszłym;rzeczownikiem|Wracając – co robiąc? Wyraz ma końcówkę -ąc i określa czasownik „spotkałem”.
cz|im|5|W zdaniu „Zdziwiony hałasem, wyszedł na korytarz” wyraz [zdziwiony] jest…|imiesłowem przymiotnikowym biernym*;imiesłowem przysłówkowym współczesnym;czasownikiem w czasie przeszłym;przysłówkiem|Zdziwiony – jaki? Odmienia się jak przymiotnik (zdziwiony, zdziwiona) i nazywa tego, kogo coś zdziwiło.
`;
