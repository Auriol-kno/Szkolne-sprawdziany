/* GRAMMA – bank, partia 9: luki i Detektyw w działach cs, nd, sk, zm, lb, cz (poziomy 3–5) oraz przypadki. */
export const X9_GAP = `nd|pi|3|Idę ___ szkoły. (przyimek: kierunek, dopełniacz)|do|Idę do szkoły – przyimek „do” łączy się z dopełniaczem.
nd|pi|3|Siedzę ___ stołem. (przyimek: pod lub nad – miejsce niżej)|pod|Pod stołem – przyimek miejsca.
nd|pi|3|Lecę ___ morze. (przyimek: kierunek ponad)|nad|Nad morze – przyimek „nad”.
nd|sp|3|Lubię lody, ___ nie lubię zimna. (spójnik przeciwstawny)|ale;lecz|Spójnik przeciwstawny: ale lub lecz.
nd|sp|3|Padał deszcz, ___ zostałem w domu. (spójnik wynikowy)|więc;dlatego|Spójnik wynikowy: więc, dlatego.
nd|sp|3|Pójdę do kina ___ do teatru. (spójnik rozłączny)|albo;lub|Spójnik rozłączny: albo, lub.
nd|wy|2|___! To boli. (wykrzyknik bólu)|Auć;Ojej;Aj|Wykrzyknik wyrażający ból.
sk|zl|3|Wiem, ___ przyjdziesz. (spójnik podrzędny)|że|Spójnik „że” łączy zdanie podrzędne.
sk|zl|3|Cieszę się, ___ wygrałeś. (spójnik podrzędny)|że|Spójnik „że”.
sk|rown|3|Czytam książkę, ___ piszę list. (spójnik łączny)|i;oraz|Spójnik łączny: i, oraz.
zm|form|3|Dałem ___ książkę. (zaimek: ona, celownik)|jej|Komu? – jej.
zm|form|3|Opowiadam ___ bajkę. (zaimek: oni, celownik)|im|Komu? – im.
zm|form|4|Pomagam ___ w nauce. (zaimek: on, celownik)|mu;jemu|Komu? – mu (lub jemu).
zm|form|4|Idziemy do ___ . (zaimek: on, po przyimku, dopełniacz)|niego|Po przyimku – forma z n-: do niego.
zm|form|4|Nie ma ___ w domu. (zaimek: ona, dopełniacz)|jej|Po „nie ma” – dopełniacz: jej.
lb|form|3|Zjadłem ___ ciastka. (2)|dwa|Ciastka – rodzaj niemęskoosobowy: dwa.
lb|form|3|Mam ___ rodzeństwa. (3, zbiorowy)|troje|Rodzeństwo – liczebnik zbiorowy: troje.
lb|form|4|Wczoraj odwiedziło mnie ___ kolegów. (5)|pięciu|Kolegów – męskoosobowy: pięciu kolegów.
lb|form|4|Mam ___ lat. (14)|czternaście|14 – czternaście.
lb|form|4|W klasie jest ___ dziewcząt. (11)|jedenaście|11 – jedenaście.
cz|czas|4|Jutro ___ (my, być, czas przyszły) w górach.|będziemy|My – będziemy.
cz|czas|4|W przyszłym tygodniu ___ (ja, napisać, czas przyszły prosty) test.|napiszę|Czasownik dokonany: napiszę.
cz|os|3|Dzieci ___ (grać, czas teraźniejszy) w ogrodzie.|grają|3. osoba l. mn.: grają.
cz|os|3|My ___ (czytać, czas teraźniejszy) książki.|czytamy|1. osoba l. mn.: czytamy.
cz|tryb|4|Nie ___ (ty, krzyczeć, tryb rozkazujący)!|krzycz|Tryb rozkazujący: krzycz.
cz|tryb|4|___ (ty, pójść, tryb rozkazujący) do szkoły!|idź;chodź|Tryb rozkazujący: idź.
cz|im|5|(Biec) ___ do domu, zgubił czapkę. (imiesłów przysłówkowy współczesny)|biegnąc|Biec – biegnąc.
cz|im|5|(Zrobić) ___ zadanie, poszedł na spacer. (imiesłów przysłówkowy uprzedni)|zrobiwszy|Zrobić – zrobiwszy.
cs|ok|3|Mama gotuje ___ . (okolicznik sposobu: jak?)|smacznie;dobrze|Okolicznik sposobu: jak gotuje? – smacznie.
cs|ok|3|___ spadł śnieg. (okolicznik czasu: kiedy?)|Wczoraj;Rano|Okolicznik czasu: kiedy? – wczoraj, rano.
cs|ok|3|Kot śpi ___ . (okolicznik miejsca: gdzie?)|na kanapie;w koszyku|Okolicznik miejsca: gdzie? – na kanapie.
cs|przyd|3|Mam ___ psa. (przydawka: jaki?)|małego;dużego;czarnego|Przydawka: jakiego psa?
cs|dop|3|Czytam ___ . (dopełnienie: co?)|książkę;gazetę|Dopełnienie: czytam co? – książkę.
cs|dop|4|Pomagam ___ . (dopełnienie: komu?)|mamie;koledze|Dopełnienie w celowniku: komu? – mamie.
`;
export const X9_FIX = `cs|ok|3|Mama gotuje *smaczny*.|smacznie;smaczne;smaczna|Gotuje jak? – okolicznik sposobu to przysłówek: smacznie.
cs|przyd|3|Widzę *mały* psa.|małego;mały;małym|Widzę jakiego psa? – małego (biernik, rodzaj męski żywotny).
nd|pt|3|*Niewiem*, co zrobić.|Nie wiem;Niewiem;Nie-wiem|Partykułę „nie” z czasownikiem piszemy osobno.
nd|pi|3|Przed *szkole* stoi autobus.|szkołą;szkole;szkoły|Przed czym? – narzędnik: przed szkołą.
zm|form|3|Idę do *jej* wczoraj.|niej;ją;nią|Po przyimku forma z n-: do niej.
zm|form|3|Rozmawiam z *jego*.|nim;niego;jemu|Z kim? – narzędnik: z nim.
lb|form|3|Mam *dwoje* braci.|dwóch;dwa;dwie|Bracia – męskoosobowy: dwóch braci.
lb|form|4|Zjadłem pięć *ciastko*.|ciastek;ciastko;ciasteczko|Po „pięć” – dopełniacz l. mn.: ciastek.
cz|czas|4|Wczoraj *pójdę* do kina.|poszedłem;pójdę;idę|Wczoraj – czas przeszły: poszedłem.
cz|czas|4|Jutro *poszłam* do szkoły.|pójdę;poszłam;szłam|Jutro – czas przyszły: pójdę.
sk|zl|4|Wiem *ze* przyjdziesz.|że;ze;ze,|Piszemy „że” – spójnik.
`;
export const X9_CASE = `3|Dziękuję [lekarzowi] za pomoc.|2|Dziękuję komu? – lekarzowi.
3|Czekam na [lekarza].|3|Czekam na kogo? – na lekarza.
3|Mówimy o [lekarzu].|5|O kim? – o lekarzu.
3|Rozmawiam z [lekarzem].|4|Z kim? – z lekarzem.
4|Podziwiam [odwagę] strażaka.|3|Podziwiam co? – odwagę.
4|Cieszę się [odwagą] strażaka.|4|Cieszę się czym? – odwagą.
4|Nie brakuje mu [odwagi].|1|Brakuje mu czego? – odwagi.
4|Zawdzięczam wszystko [mamie].|2|Zawdzięczam komu? – mamie.
5|Idę z [dziećmi] do kina.|4|Z kim? – z dziećmi.
5|Opowiadam [dzieciom] bajkę.|2|Komu? – dzieciom.
5|Nie ma [dzieci] w domu.|1|Nie ma kogo? – dzieci (dopełniacz l. mn.).
5|Mówimy o [dzieciach].|5|O kim? – o dzieciach.
`;
