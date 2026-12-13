/* GRAMMA – bank, partia 4: uzupełnianie luk (I) i Detektyw gramatyczny (E).
   GAP: „dział|sd|poziom|zdanie z jedną luką ___ (podpowiedź)|forma1;forma2|wyjaśnienie” (jedna luka na zdanie).
   FIX: „dział|sd|poziom|zdanie z *błędnym* wyrazem|poprawna;błędna;błędna|wyjaśnienie” (pierwsza opcja jest poprawna). */
export const X4_GAP = `prz|formy|1|Nie ma ___ (mama) w domu.|mamy|Nie ma kogo? – dopełniacz: mamy.
prz|formy|1|Daję prezent ___ (tata).|tacie|Komu? – celownik: tacie.
prz|formy|1|Widzę ___ (kot) na dachu.|kota|Widzę kogo? – biernik: kota.
prz|formy|1|Mówię o ___ (siostra).|siostrze|O kim? – miejscownik: siostrze (s → śr, zapis „sr” → „strze”: siostrze).
prz|formy|1|Bawię się z ___ (brat).|bratem|Z kim? – narzędnik: bratem.
prz|formy|1|Czytam ___ (książka).|książkę|Czytam co? – biernik: książkę.
prz|formy|1|Pomagam ___ (babcia).|babci|Komu? – celownik: babci.
prz|formy|2|Rozmawiam z ___ (nauczycielka).|nauczycielką|Z kim? – narzędnik: nauczycielką.
prz|formy|2|Idę do ___ (lekarz).|lekarza|Do kogo? – dopełniacz: lekarza.
prz|formy|2|Kupiłem prezent dla ___ (siostra).|siostry|Dla kogo? – dopełniacz: siostry.
prz|formy|2|Siedzę na ___ (ławka).|ławce|Na czym? – miejscownik: ławce (k → c).
prz|formy|2|Mieszkam w ___ (Warszawa).|Warszawie|W czym? – miejscownik: w Warszawie (w → wie).
prz|formy|2|Jadę do ___ (Kraków).|Krakowa|Do czego? – dopełniacz: do Krakowa.
prz|formy|2|Piszę ___ (długopis).|długopisem|Czym? – narzędnik: długopisem.
prz|formy|2|Przyglądam się ___ (obraz).|obrazowi|Komu? czemu? – celownik: obrazowi.
prz|formy|2|Nie lubię ___ (zupa) jarzynowej.|zupy|Po przeczeniu stoi dopełniacz: nie lubię czego? – zupy.
prz|formy|3|Spotkałem ___ (Ewa) w parku.|Ewę|Spotkałem kogo? – biernik: Ewę.
prz|formy|3|Gratuluję ___ (Marek) sukcesu.|Markowi|Gratuluję komu? – celownik: Markowi.
prz|formy|3|Wracam z ___ (las).|lasu|Z kogo? czego? – dopełniacz: z lasu.
prz|formy|3|Boję się ___ (burza).|burzy|Boję się czego? – dopełniacz: burzy.
prz|formy|3|Opowiadam o ___ (podróż).|podróży|O czym? – miejscownik: o podróży.
prz|formy|3|Jestem ___ (uczeń).|uczniem|Jestem kim? – narzędnik: uczniem.
prz|formy|3|Zbliżam się do ___ (dom).|domu|Do czego? – dopełniacz: domu.
prz|formy|3|Dziękuję ___ (koleżanka) za pomoc.|koleżance|Komu? – celownik: koleżance.
prz|formy|3|Widzę ___ (dziecko) na placu.|dziecko|Widzę kogo? – biernik: dziecko (taki sam jak mianownik).
prz|formy|3|Nie widzę ___ (dziecko).|dziecka|Nie widzę kogo? – dopełniacz: dziecka.
prz|formy|4|Idę z ___ (dziecko) na spacer.|dzieckiem|Z kim? – narzędnik: dzieckiem.
prz|formy|4|Opowiadam ___ (dzieci) bajkę.|dzieciom|Komu? – celownik l. mn.: dzieciom.
prz|formy|4|Idę do ___ (koledzy).|kolegów|Do kogo? – dopełniacz l. mn.: kolegów.
prz|formy|4|Rozmawiam z ___ (koledzy).|kolegami|Z kim? – narzędnik l. mn.: kolegami.
prz|formy|4|Opowiadam o ___ (koledzy).|kolegach|O kim? – miejscownik l. mn.: kolegach.
prz|formy|4|Widzę dużo ___ (ptak).|ptaków|Dużo kogo? – dopełniacz l. mn.: ptaków.
prz|formy|4|Mam dużo ___ (książka).|książek|Dużo czego? – dopełniacz l. mn.: książek.
prz|formy|4|Idę z ___ (przyjaciel).|przyjacielem|Z kim? – narzędnik: przyjacielem.
prz|formy|4|W domu nie ma ___ (przyjaciele).|przyjaciół|Nie ma kogo? – dopełniacz l. mn.: przyjaciół.
prz|formy|5|Opowiadam o ___ (koń).|koniu|O kim? – miejscownik: o koniu.
prz|formy|5|Jadę na ___ (koń).|koniu|Jadę na czym? – miejscownik: na koniu.
prz|formy|5|Rozmawiam z ___ (ludzie).|ludźmi|Z kim? – narzędnik l. mn.: ludźmi.
prz|formy|5|Szukam ___ (klucze) do domu.|kluczy|Szukam czego? – dopełniacz l. mn.: kluczy.
prz|formy|5|Wołam: ___! (kot)|kocie|Wołacz od „kot”: kocie.
cz|os|1|Ja ___ (czytać) książkę.|czytam|1. osoba l. poj.: czytam.
cz|os|1|Ty ___ (pisać) list.|piszesz|2. osoba l. poj.: piszesz.
cz|os|1|My ___ (grać) w piłkę.|gramy|1. osoba l. mn.: gramy.
cz|os|1|Wy ___ (śpiewać) piosenkę.|śpiewacie|2. osoba l. mn.: śpiewacie.
cz|os|1|Oni ___ (biegać) po parku.|biegają|3. osoba l. mn.: biegają.
cz|os|2|Ona wczoraj ___ (pójść, czas przeszły) do kina.|poszła|Ona – rodzaj żeński: poszła.
cz|os|2|Dziecko ___ (spać, czas przeszły) w łóżku.|spało|Dziecko – rodzaj nijaki: spało.
cz|os|2|Dziewczynki ___ (czytać, czas przeszły) książki.|czytały|Dziewczynki – rodzaj niemęskoosobowy: czytały.
cz|os|2|Chłopcy ___ (czytać, czas przeszły) książki.|czytali|Chłopcy – rodzaj męskoosobowy: czytali.
cz|czas|2|Jutro ___ (ja, pójść, czas przyszły) do lekarza.|pójdę|Jutro – czas przyszły: pójdę.
cz|czas|2|Jutro ___ (my, być, czas przyszły) w kinie.|będziemy|My – czas przyszły: będziemy.
cz|czas|3|Wczoraj ___ (ona, napisać) list.|napisała|Czas przeszły, rodzaj żeński: napisała.
cz|czas|3|Zaraz ___ (ja, zrobić) zadanie.|zrobię|Czasownik dokonany: czas przyszły prosty – zrobię.
cz|czas|3|Zawsze ___ (on, czytać) wieczorem.|czyta|Czas teraźniejszy, 3. osoba l. poj.: czyta.
cz|tryb|3|___ (ty, zrobić) zadanie!|zrób|Tryb rozkazujący: zrób.
cz|tryb|3|___ (ty, przeczytać) tę książkę!|przeczytaj|Tryb rozkazujący: przeczytaj.
cz|tryb|4|Gdybym miał czas, ___ (ja, pójść, tryb przypuszczający) do kina.|poszedłbym;poszłabym|Tryb przypuszczający: poszedłbym (r. męski) lub poszłabym (r. żeński).
cz|im|4|(Czytać) ___ książkę, zasnął.|czytając|Imiesłów przysłówkowy współczesny: czytając.
cz|im|4|(Przeczytać) ___ list, odłożył go na stół.|przeczytawszy|Imiesłów przysłówkowy uprzedni: przeczytawszy.
cz|nieos|4|Wczoraj ___ (zbudować, forma na -no) most.|zbudowano|Forma bezosobowa na -no: zbudowano.
lb|form|2|Mam ___ (2) siostry.|dwie|Siostry – rodzaj żeński: dwie.
lb|form|2|Mam ___ (2) braci.|dwóch|Bracia – rodzaj męskoosobowy: dwóch braci.
lb|form|2|Na stole leżą ___ (3) jabłka.|trzy|Trzy jabłka.
lb|form|3|Zjadłem ___ (5) ciastek.|pięć|Po liczebniku 5 rzeczownik stoi w dopełniaczu: pięć ciastek.
lb|form|3|W szkole uczy się ___ (100) dzieci.|sto|100 – sto.
lb|form|3|Rozmawiam z ___ (3) kolegami.|trzema|Z + narzędnik: z trzema kolegami.
zm|form|2|Daję ___ (ona) książkę.|jej|Komu? – celownik: jej.
zm|form|2|Widzę ___ (on) w oknie.|go;jego|Biernik: go (lub jego).
zm|form|2|Idę z ___ (ona) do kina.|nią|Z + narzędnik: z nią.
zm|form|2|Rozmawiam o ___ (oni).|nich|Miejscownik: o nich.
zm|form|2|To prezent dla ___ (my).|nas|Dla + dopełniacz: dla nas.
zm|form|2|Dziękuję ___ (wy).|wam|Komu? – celownik: wam.
zm|form|3|Bez ___ (ty) nie pójdę.|ciebie|Bez + dopełniacz: bez ciebie.
zm|form|3|Czekam na ___ (ty).|ciebie|Czekam na kogo? – biernik: ciebie.
zm|form|3|Opowiedz ___ (ja) bajkę.|mi;mnie|Komu? – celownik: mi (lub mnie).
zm|form|3|Idź ze ___ (ja) do domu.|mną|Z + narzędnik: ze mną.
zm|form|4|Nie widzę ___ (ona) tu.|jej|Po przeczeniu stoi dopełniacz: jej.
pm|stop|2|Ta torba jest ___ (ciężki, st. wyższy) niż tamta.|cięższa|Ciężki – cięższy; torba jest rodzaju żeńskiego: cięższa.
pm|stop|2|Ten dom jest ___ (duży, st. wyższy) niż nasz.|większy|Duży – większy.
pm|stop|2|To jest ___ (dobry, st. najwyższy) film.|najlepszy|Dobry – lepszy – najlepszy.
pm|stop|3|Ten sok jest ___ (słodki, st. wyższy) od tamtego.|słodszy|Słodki – słodszy.
pm|stop|3|Mój brat jest ___ (wysoki, st. wyższy) ode mnie.|wyższy|Wysoki – wyższy.
pm|stop|3|Ta droga jest ___ (krótki, st. wyższy).|krótsza|Krótki – krótszy; droga – r. żeński: krótsza.
ps|stop|2|Anna biega ___ (szybko, st. wyższy) niż Ola.|szybciej|Szybko – szybciej.
ps|stop|2|Mów ___ (cicho, st. wyższy), proszę.|ciszej|Cicho – ciszej.
ps|stop|3|On gra ___ (dobrze, st. wyższy) od brata.|lepiej|Dobrze – lepiej.
ps|stop|3|Mieszkam ___ (blisko, st. wyższy) szkoły niż ty.|bliżej|Blisko – bliżej.
ps|stop|3|Mama pracuje ___ (długo, st. wyższy) niż tata.|dłużej|Długo – dłużej.
ps|stop|3|Ona śpiewa ___ (ładnie, st. najwyższy) w klasie.|najładniej|Ładnie – ładniej – najładniej.
rz|rodz|2|___ (ten, ta czy to) okno jest otwarte.|to|Okno – rodzaj nijaki: to okno.
rz|rodz|2|___ (ten, ta czy to) noc była długa.|ta|Noc – rodzaj żeński: ta noc.
rz|rodz|2|___ (ten, ta czy to) dzień był ciepły.|ten|Dzień – rodzaj męski: ten dzień.
rz|rodz|3|___ (ci czy te) chłopcy grają w piłkę.|ci|Chłopcy – rodzaj męskoosobowy: ci chłopcy.
rz|rodz|3|___ (ci czy te) dziewczynki rysują.|te|Dziewczynki – rodzaj niemęskoosobowy: te dziewczynki.
`;
export const X4_FIX = `cz|os|2|Ona *poszedł* do domu.|poszła;poszło;poszli|Ona – rodzaj żeński: poszła.
cz|os|2|Oni *idzie* do szkoły.|idą;idziesz;idę|Oni – 3. osoba l. mn.: idą.
cz|os|2|Ty *pisze* list.|piszesz;piszę;piszą|Ty – 2. osoba l. poj.: piszesz.
cz|os|2|Dzieci *bawił* się na podwórku.|bawiły;bawili;bawiło|Dzieci – rodzaj niemęskoosobowy: bawiły się.
cz|czas|3|Jutro *poszedłem* do lekarza.|pójdę;szedłem;idę|Jutro – czas przyszły: pójdę.
prz|formy|2|Nie mam *książka*.|książki;książkę;książce|Nie mam czego? – dopełniacz: książki.
prz|formy|2|Rozmawiam z *koleżanka*.|koleżanką;koleżankę;koleżanki|Z kim? – narzędnik: koleżanką.
prz|formy|2|Widzę *kotem* na dachu.|kota;kotu;kocie|Widzę kogo? – biernik: kota.
prz|formy|2|Pomagam *babcię*.|babci;babcią;babcia|Pomagam komu? – celownik: babci.
prz|formy|3|Mieszkam w *Warszawa*.|Warszawie;Warszawę;Warszawą|W czym? – miejscownik: w Warszawie.
prz|formy|3|Idę do *szkołę*.|szkoły;szkole;szkołą|Do czego? – dopełniacz: do szkoły.
prz|formy|3|Rozmawiamy o *wakacje*.|wakacjach;wakacjami;wakacjom|O czym? – miejscownik l. mn.: o wakacjach.
prz|formy|3|Daję prezent *mamą*.|mamie;mamę;mamy|Komu? – celownik: mamie.
prz|formy|4|Opowiadam *dzieci* bajkę.|dzieciom;dziećmi;dzieciami|Komu? – celownik l. mn.: dzieciom.
prz|formy|4|Rozmawiam z *dzieci*.|dziećmi;dzieciom;dzieciach|Z kim? – narzędnik l. mn.: z dziećmi.
prz|formy|4|Bawię się z *koty*.|kotami;kotom;kotach|Z kim? – narzędnik l. mn.: z kotami.
prz|formy|4|Nie ma w domu *rodzice*.|rodziców;rodzicom;rodzicach|Nie ma kogo? – dopełniacz l. mn.: rodziców.
prz|formy|5|Jadę na *koń*.|koniu;koniem;konia|Jadę na czym? – miejscownik: na koniu.
prz|formy|5|Piszę *ołówka*.|ołówkiem;ołówku;ołówek|Piszę czym? – narzędnik: ołówkiem.
prz|formy|5|Czekam na *koleżanką*.|koleżankę;koleżanki;koleżance|Czekam na kogo? – biernik: koleżankę.
lb|form|3|*Dwa* dziewczynki grają w piłkę.|Dwie;Dwoje;Dwóch|Dziewczynki – rodzaj żeński: dwie dziewczynki.
lb|form|3|Mam *dwie* koty.|dwa;dwoje;dwóch|Koty – rodzaj niemęskoosobowy: dwa koty.
lb|form|4|Idę z *dwóch* kolegami.|dwoma;dwa;dwóm|Z + narzędnik: z dwoma kolegami.
zm|form|3|Czytam *tą* książkę.|tę;ta;tej|Czytam co? – biernik: tę książkę.
zm|form|3|Idę *tę* drogą.|tą;ta;tej|Idę czym? – narzędnik: tą drogą.
zm|form|3|Dałem *go* piłkę.|mu;ich;niego|Dałem komu? – celownik: mu.
zm|form|3|Rozmawiam z *on*.|nim;niego;jemu|Z kim? – narzędnik: z nim.
zm|form|4|Spotkałem *jej* wczoraj.|ją;ona;jemu|Spotkałem kogo? – biernik: ją.
zm|form|4|Poszedłem do *jej* wczoraj.|niej;ją;nią|Po przyimku używamy formy z n: do niej.
pm|stop|3|To jest *najlepiejszy* film.|najlepszy;lepszy;najlepiej|Dobry – lepszy – najlepszy.
pm|stop|3|Mój plecak jest *cięższiejszy* od twojego.|cięższy;ciężeszy;ciężniejszy|Ciężki – cięższy – najcięższy.
ps|stop|3|Mów *ciszejszy*.|ciszej;cichszy;cicho|Przysłówek w stopniu wyższym: ciszej.
ps|stop|3|On biega *szybszy* niż ja.|szybciej;szybki;szybko|Określamy czasownik, więc przysłówek: szybciej.
ps|stop|3|Ona gra *lepsza* od brata.|lepiej;lepszy;dobrze|Określamy czasownik, więc przysłówek: lepiej.
ps|pp|3|Zrobię to *naprawde*.|naprawdę;na prawdę;naprawda|Przysłówek „naprawdę” piszemy łącznie i przez „ę”.
ps|pp|3|Mówimy *popolsku*.|po polsku;po-polsku;pó polsku|Wyrażenie „po polsku” piszemy osobno.
rz|rodz|2|*Ten* okno jest otwarte.|To;Ta;Te|Okno – rodzaj nijaki: to okno.
rz|rodz|2|*Ta* kot śpi.|Ten;To;Te|Kot – rodzaj męski: ten kot.
rz|rodz|3|*Te* chłopcy grają.|Ci;Ta;Ten|Chłopcy – rodzaj męskoosobowy: ci chłopcy.
rz|rodz|3|*Ci* dziewczynki rysują.|Te;Ta;Ten|Dziewczynki – rodzaj niemęskoosobowy: te dziewczynki.
nd|pt|2|Ja *niewiem* tego.|nie wiem;ni wiem;niewiemy|Partykułę „nie” z czasownikami piszemy osobno.
`;
