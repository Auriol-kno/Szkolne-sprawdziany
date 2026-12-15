// ai · własne przesyłki, niezależne od numeracji banku GRAMMA.
export const cases=[
 ['Mianownik','kto? co?','jest / są','M.'],
 ['Dopełniacz','kogo? czego?','nie ma','D.'],
 ['Celownik','komu? czemu?','przyglądam się','C.'],
 ['Biernik','kogo? co?','widzę','B.'],
 ['Narzędnik','z kim? z czym?','idę z','N.'],
 ['Miejscownik','o kim? o czym?','myślę o','Ms.'],
 ['Wołacz','bez pytania','o! wołam, zwracam się do kogoś','W.']
]
export const families=['męski','żeński','nijaki']
export const numbers=['pojedyncza','mnoga']
export const loads=[
 ['Który wyraz nazywa osobę?','pilot','pilotuje','szybki'],
 ['Który wyraz nazywa uczucie?','radość','wesoło','radosny'],
 ['Który wyraz nazywa zjawisko?','burza','grzmi','ciemny'],
 ['Co jest nazwą czynności?','bieganie','biegam','biegnij'],
 ['Który wyraz nazywa roślinę?','jodła','rośnie','zielona'],
 ['Gdzie ukrył się rzeczownik?','cisza','cicho','cichy'],
 ['Który wyraz nazywa zwierzę?','ryś','skacze','zwinny'],
 ['Który wyraz jest nazwą miejsca?','Kraków','daleko','krakowski']
]
export const tables=[
 ['rower','roweru','rowerowi','rower','rowerem','rowerze','rowerze'],
 ['malina','maliny','malinie','malinę','maliną','malinie','malino'],
 ['okno','okna','oknu','okno','oknem','oknie','okno'],
 ['koty','kotów','kotom','koty','kotami','kotach','koty']
]
// Zdanie, hasło z zaimkiem pomocniczym, przypadek, liczba, podpowiedź składniowa.
export const deliveries:[string,string,number,number,string][]=[
 ['Alicja zrywała [maliny].','ta malina',3,1,'zrywała co?'],
 ['Na dachu usiadł [gołąb].','ten gołąb',0,0,'co usiadło na dachu?'],
 ['W koszu zabrakło [jabłek].','to jabłko',1,1,'zabrakło czego?'],
 ['Pomagam [siostrze] w nauce.','ta siostra',2,0,'pomagam komu?'],
 ['Jedziemy [pociągiem] nad morze.','ten pociąg',4,0,'jedziemy czym?'],
 ['Marzę o [wyprawach].','ta wyprawa',5,1,'marzę o czym?'],
 ['[Mamo], spójrz na tęczę!','ta mama',6,0,'zwracam się do mamy'],
 ['Na polanie wyrosły [grzyby].','ten grzyb',0,1,'co wyrosło?'],
 ['Kot wskoczył na [krzesło].','to krzesło',3,0,'wskoczył na co?'],
 ['Nie widzę [wieży].','ta wieża',1,0,'nie widzę czego?'],
 ['Rozdajemy [dzieciom] balony.','to dziecko',2,1,'rozdajemy komu?'],
 ['Pod [mostami] płyną kajaki.','ten most',4,1,'płyną pod czym?'],
 ['W [lesie] pachniało żywicą.','ten las',5,0,'pachniało w czym?'],
 ['[Koleżanki], poczekajcie na mnie!','ta koleżanka',6,1,'zwracam się do koleżanek'],
 ['Na niebie błysnęła [błyskawica].','ta błyskawica',0,0,'co błysnęło?'],
 ['Wracam z [boiska].','to boisko',1,0,'wracam z czego?'],
 ['Kibicuję [drużynom] z Krakowa.','ta drużyna',2,1,'kibicuję komu?'],
 ['Wczoraj spotkałem [trenera].','ten trener',3,0,'spotkałem kogo?'],
 ['Przed [oknem] rośnie lipa.','to okno',4,0,'rośnie przed czym?'],
 ['Rozmawiamy o [planetach].','ta planeta',5,1,'rozmawiamy o czym?'],
 ['[Przyjacielu], dziękuję za list!','ten przyjaciel',6,0,'zwracam się do przyjaciela'],
 ['Na plaży leżały [muszle].','ta muszla',0,1,'co leżało?'],
 ['Wróciliśmy bez [plecaków].','ten plecak',1,1,'wróciliśmy bez czego?'],
 ['Nadaję [kocięciu] imię.','to kocię',2,0,'nadaję komu?'],
 ['Przez [pole] biegnie ścieżka.','to pole',3,0,'biegnie przez co?'],
 ['Przywitałam się z [sąsiadkami].','ta sąsiadka',4,1,'przywitałam się z kim?'],
 ['Odpoczywamy na [krześle].','to krzesło',5,0,'odpoczywamy na czym?'],
 ['[Dzieci], czas na obiad!','to dziecko',6,1,'zwracam się do dzieci'],
 ['Z kieszeni wypadło [pióro].','to pióro',0,0,'co wypadło?'],
 ['Nie kupiłem [malin].','ta malina',1,1,'nie kupiłem czego?'],
 ['Przyglądam się [motylowi].','ten motyl',2,0,'przyglądam się komu?'],
 ['Zamknij [okna].','to okno',3,1,'zamknij co?'],
 ['Piszę [kredą] na tablicy.','ta kreda',4,0,'piszę czym?'],
 ['Czytam o [wynalazkach].','ten wynalazek',5,1,'czytam o czym?'],
 ['[Babciu], opowiedz mi bajkę!','ta babcia',6,0,'zwracam się do babci'],
 ['W oddali zaszumiały [drzewa].','to drzewo',0,1,'co zaszumiało?'],
 ['Szukamy [klucza] do skrzyni.','ten klucz',1,0,'szukamy czego?'],
 ['Dzięki [latarkom] znaleźliśmy wyjście.','ta latarka',2,1,'dzięki czemu?'],
 ['Przenosimy [stoły] do sali.','ten stół',3,1,'przenosimy co?'],
 ['Płyniemy między [jeziorami].','to jezioro',4,1,'płyniemy między czym?'],
 ['Usiedliśmy przy [rzece].','ta rzeka',5,0,'usiedliśmy przy czym?'],
 ['[Żeglarze], wracajcie do portu!','ten żeglarz',6,1,'zwracam się do żeglarzy']
]
