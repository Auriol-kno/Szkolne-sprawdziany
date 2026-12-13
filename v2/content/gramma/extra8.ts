/* GRAMMA – bank, partia 8: poziomy 4–5 oraz mieszane typy w działach cz, pm, ps, lb, zm, cm, prz. */
export const X8_CHOICE = `cz|czas|4|Który czasownik jest w czasie przyszłym złożonym?|będę czytać*;przeczytam;czytałem;czytaj|Będę czytać – czas przyszły złożony (będę + bezokolicznik).
cz|czas|4|Który czasownik jest w czasie przyszłym prostym?|przeczytam*;będę czytać;czytam;czytałem|Przeczytam – czasownik dokonany, czas przyszły prosty.
cz|czas|4|Czasownik dokonany w czasie teraźniejszym…|nie występuje*;występuje zawsze;występuje tylko w trybie rozkazującym;występuje tylko w liczbie mnogiej|Czasowniki dokonane nie mają czasu teraźniejszego – ich forma „zrobię” oznacza przyszłość.
cz|asp|4|Para aspektów: czasownik niedokonany – dokonany to…|robić – zrobić*;robić – robić;zrobić – zrobić;zrobić – robić się|Robić (co robić?) – zrobić (co zrobić?).
cz|asp|4|Który czasownik jest dokonany?|przeczytać*;czytać;czytywać;czytam|Przeczytać – co zrobić?
cz|tryb|4|Który czasownik jest w trybie rozkazującym?|przeczytaj*;przeczytałem;przeczytam;przeczytałby|Przeczytaj – polecenie.
cz|tryb|4|Który czasownik jest w trybie przypuszczającym?|poszedłby*;poszedł;idź;pójdzie|Poszedłby – z końcówką -by.
cz|tryb|5|Który tryb wyraża życzenie lub wątpliwość?|przypuszczający*;oznajmujący;rozkazujący;żaden|Tryb przypuszczający: chciałbym, poszłabym.
cz|str|4|Które zdanie jest w stronie czynnej?|Ola czyta książkę.*;Książka jest czytana przez Olę.;Książka została przeczytana.;Dzieci biegną do domu.|Podmiot („Ola”) wykonuje czynność.
cz|str|4|Które zdanie jest w stronie biernej?|Książka jest czytana przez Olę.*;Ola czyta książkę.;Ola przeczytała książkę.;Ola będzie czytać.|Podmiot („książka”) doznaje czynności.
cz|str|5|Które zdanie jest w stronie zwrotnej?|Ola myje się.*;Ola myje okno.;Okno jest myte.;Ola będzie myć.|Czynność wraca do wykonawcy: Ola myje się.
cz|nieos|4|Które zdanie jest bezosobowe?|Wczoraj padało.*;Ola czyta książkę.;Ewa śpiewa.;Dzieci grają.|Padało – forma bezosobowa, nie ma podmiotu.
cz|nieos|4|Które zdanie ma formę bezosobową na -no/-to?|Zbudowano most.*;Zbudował most.;Zbuduję most.;Zbuduj most.|Zbudowano – forma bezosobowa.
cz|im|4|Który wyraz jest imiesłowem przysłówkowym współczesnym?|czytając*;czytający;przeczytawszy;czytany|Czytając – kończy się na -ąc.
cz|im|5|Który wyraz jest imiesłowem przymiotnikowym biernym?|zrobiony*;robiąc;zrobiwszy;zrobił|Zrobiony – odmienia się jak przymiotnik.
cz|im|5|Który wyraz jest imiesłowem przymiotnikowym czynnym?|czytający*;czytany;czytając;czytał|Czytający – dziecko czytające.
cz|os|4|Wskaż 3. osobę liczby mnogiej czasownika „pisać”.|piszą*;piszesz;piszemy;piszecie|Oni piszą.
cz|os|4|Wskaż 2. osobę liczby mnogiej czasownika „czytać”.|czytacie*;czytają;czytamy;czytasz|Wy czytacie.
pm|stop|4|Stopień najwyższy przymiotnika „piękny” to…|najpiękniejszy*;piękniejszy;naj piękny;bardziej piękny|Piękny – piękniejszy – najpiękniejszy.
pm|stop|4|Stopień wyższy przymiotnika „wysoki” to…|wyższy*;wysokszy;najwyższy;bardziej wysoki|Wysoki – wyższy – najwyższy.
pm|stop|4|Stopień wyższy przymiotnika „zły” to…|gorszy*;zlejszy;najgorszy;bardziej zły|Zły – gorszy – najgorszy.
pm|stop|4|Stopień wyższy przymiotnika „mały” to…|mniejszy*;małszy;najmniejszy;bardziej mały|Mały – mniejszy – najmniejszy.
pm|rozp|2|Przymiotnik odpowiada na pytanie…|jaki?*;ile?;kto?;kiedy?|Przymiotnik określa cechę: jaki?
pm|rozp|3|W zdaniu „Mam nowy rower” przymiotnikiem jest…|nowy*;mam;rower;nie ma przymiotnika|Jaki rower? – nowy.
ps|stop|4|Stopień wyższy przysłówka „daleko” to…|dalej*;daleńszy;najdalej;bardziej daleko|Daleko – dalej – najdalej.
ps|stop|4|Stopień najwyższy przysłówka „dobrze” to…|najlepiej*;lepiej;najlepszy;dobrzej|Dobrze – lepiej – najlepiej.
ps|stop|4|Stopień wyższy przysłówka „wysoko” to…|wyżej*;wyższy;najwyżej;bardziej wysoko|Wysoko – wyżej – najwyżej.
ps|stop|5|Stopień wyższy przysłówka „ładnie” to…|ładniej*;ładniejszy;najładniej;bardziej ładny|Ładnie – ładniej – najładniej.
ps|pp|3|Wyrażenie „po prostu” piszemy…|osobno*;łącznie;przez myślnik;ze spacją na końcu|Po prostu – dwa wyrazy.
ps|pp|3|Wyrażenie „na pewno” piszemy…|osobno*;łącznie;z myślnikiem;z kropką|Na pewno – osobno.
ps|pp|4|Wyraz „naprawdę” piszemy…|łącznie*;osobno;z myślnikiem;z dużej litery|Naprawdę – łącznie, bo to przysłówek.
ps|pp|4|Wyrażenie „na przykład” piszemy…|osobno*;łącznie;z myślnikiem;z kropką|Na przykład – dwa wyrazy.
lb|rodz|3|Który wyraz jest liczebnikiem porządkowym?|piąty*;pięć;pięcioro;pięciokrotnie|Piąty – który z kolei?
lb|rodz|3|Który wyraz jest liczebnikiem zbiorowym?|czworo*;cztery;czwarty;czterokrotnie|Czworo dzieci – liczebnik zbiorowy.
lb|form|3|Wskaż poprawną formę: „Mam ___ książek.”|pięć*;pięcioro;piąty;piątka|Pięć kotów – liczebnik główny.
lb|form|3|Wskaż poprawną formę: „Mam ___ ołówków.”|dziesięć*;dziesiąty;dziesięcioro;dziesięciokrotnie|Dziesięć ołówków.
lb|form|4|Wskaż poprawny zapis liczby 200.|dwieście*;dwuście;dwiestu;dwiesta|Dwieście – 200.
lb|form|4|Wskaż poprawny zapis liczby 500.|pięćset*;pięcset;piećset;pięsiet|Pięćset – 500.
lb|form|4|Wskaż poprawny zapis liczby 1000.|tysiąc*;tysiont;tysionc;tyśiąc|Tysiąc – 1000.
lb|form|5|Które zdanie jest poprawne?|Mam pięcioro rodzeństwa.*;Mam pięć rodzeństwa.;Mam pięcioro rodzeństw.;Mam pięciu rodzeństwa.|Rodzeństwo – liczebnik zbiorowy: pięcioro rodzeństwa.
zm|rodz|3|Który wyraz jest zaimkiem osobowym?|ja*;mój;ten;który|Ja – zaimek osobowy.
zm|rodz|3|Który wyraz jest zaimkiem dzierżawczym?|mój*;ja;ten;kto|Mój – zaimek dzierżawczy.
zm|rodz|3|Który wyraz jest zaimkiem wskazującym?|ten*;ja;mój;kto|Ten – zaimek wskazujący.
zm|rodz|3|Który wyraz jest zaimkiem pytającym?|kto*;ten;ja;mój|Kto? – zaimek pytający.
zm|rodz|4|Który wyraz jest zaimkiem zwrotnym?|się*;ja;ten;mój|Się – zaimek zwrotny (myję się).
zm|zast|4|Zaimki zastępują…|rzeczowniki, przymiotniki lub liczebniki*;tylko czasowniki;tylko przyimki;tylko spójniki|Zaimki zastępują inne części mowy.
zm|form|4|Wskaż poprawną formę: „Idę z ___ do kina.” (on)|nim*;niego;jego;jemu|Z kim? – narzędnik: z nim.
zm|form|4|Wskaż poprawną formę: „Daję ___ prezent.” (oni)|im*;ich;nich;ci|Daję komu? – celownik: im.
zm|form|4|Wskaż poprawną formę: „Widzę ___.” (ona)|ją*;jej;nią;ona|Widzę kogo? – biernik: ją.
zm|form|5|Wskaż poprawną formę: „Rozmawiam o ___.” (oni)|nich*;ich;nimi;im|O kim? – miejscownik: o nich.
cm|odm|4|Który wyraz jest nieodmienny?|jutro*;kot;mały;piszę|Jutro nie zmienia formy.
cm|odm|4|Który wyraz jest odmienny?|dobry*;bardzo;ale;nad|Dobry – dobrego, dobremu…
cm|kont|4|W zdaniu „Pisanie jest trudne” wyraz „pisanie” to…|rzeczownik*;czasownik;przysłówek;przymiotnik|Pisanie jest rzeczownikiem odczasownikowym (to pisanie).
cm|kont|4|W zdaniu „Ta praca jest bardzo ważna” wyraz „bardzo” to…|przysłówek*;rzeczownik;czasownik;zaimek|Bardzo – przysłówek.
prz|pyt|3|Na pytanie „kogo? czego?” odpowiada…|dopełniacz*;celownik;narzędnik;miejscownik|Kogo? czego? – dopełniacz.
prz|pyt|3|Na pytanie „komu? czemu?” odpowiada…|celownik*;dopełniacz;biernik;wołacz|Komu? czemu? – celownik.
prz|pyt|3|Na pytanie „z kim? z czym?” odpowiada…|narzędnik*;miejscownik;mianownik;wołacz|Z kim? z czym? – narzędnik.
prz|pyt|3|Na pytanie „o kim? o czym?” odpowiada…|miejscownik*;narzędnik;mianownik;celownik|O kim? o czym? – miejscownik.
prz|pyt|3|Który przypadek odpowiada na „o!”?|wołacz*;mianownik;biernik;miejscownik|Wołacz służy do zwracania się do kogoś.
prz|temat|4|Temat fleksyjny wyrazu „stołu” to…|stoł-*;stołu;st-;stół|Temat wyrazu odmiennego – bez końcówki -u.
prz|formy|5|Dopełniacz l. mn. rzeczownika „okno” to…|okien*;oknów;okna;oknom|Nie ma czego? – okien.
prz|formy|5|Narzędnik l. mn. rzeczownika „dom” to…|domami*;domów;domom;domach|Z czym? – z domami.
prz|formy|5|Miejscownik l. mn. rzeczownika „las” to…|lasach*;lasami;lasom;lasów|W czym? – w lasach.
prz|formy|5|Celownik l. mn. rzeczownika „przyjaciel” to…|przyjaciołom*;przyjaciele;przyjaciółmi;przyjaciół|Komu? – przyjaciołom.
`;
