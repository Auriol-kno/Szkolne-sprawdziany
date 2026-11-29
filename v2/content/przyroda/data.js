import {R,P,plural,esc,shuffle,pickN,today,LV,CUR,toRoman,fromRoman,cent,rk,near,rnear,wnear,D,O,SQ,Ord,SQd,OrdD,NM,F,listExpl,chk} from '../../src/core/kit';
/* Dane przedmiotu: TOPICS = umiejętności (ch = numer lekcji), CHAPTERS = lekcje, B = generatory zadań wg poziomu. */
const TOPICS=[
 {id:'zywe',ch:1,name:'Ożywione i nieożywione',hint:'Organizm oddycha, odżywia się, wydala, rośnie, reaguje na bodźce, rusza się i rozmnaża. Rzeczy zrobione przez ludzi nie należą do przyrody.'},
 {id:'czynn',ch:1,name:'Czynności życiowe',hint:'7 czynności: oddychanie, odżywianie, wydalanie, wzrost i rozwój, reakcja na bodźce, ruch, rozmnażanie.'},
 {id:'zmysly',ch:2,name:'Zmysły, narządy i mózg',hint:'Wzrok – oczy, słuch – uszy, węch – nos, dotyk – skóra, smak – język. Informacje płyną nerwami do mózgu.'},
 {id:'przyrz',ch:2,name:'Przyrządy do obserwacji',hint:'Lupa i mikroskop – rzeczy małe. Lornetka i teleskop – rzeczy daleko. Latarka – gdy ciemno. Aparat lub telefon – do zdjęć i nagrań.'},
 {id:'pomiar',ch:2,name:'Mierzenie i dokumentowanie',hint:'Zastanów się, co mierzysz: wysokość, obwód, odległość, masę, temperaturę, ilość płynu czy wiatr.'},
 {id:'obs',ch:2,name:'Obserwacja',hint:'Podczas obserwacji niczego nie zmieniasz. Etapy: cel, planowanie, obserwacja właściwa, zapisanie wyników.'},
 {id:'metoda',ch:3,name:'Metoda naukowa i hipoteza',hint:'Obserwacja i pytanie badawcze → hipoteza → doświadczenie lub obserwacja → wyniki → wniosek.'},
 {id:'dosw',ch:3,name:'Doświadczenie czy obserwacja',hint:'W doświadczeniu celowo coś zmieniasz, zawsze tylko jedną rzecz naraz. W obserwacji tylko patrzysz i niczego nie zmieniasz.'},
 {id:'fakty',ch:3,name:'Fakty i opinie',hint:'Fakt można sprawdzić i udowodnić. Opinia to czyjeś przekonanie, ocena albo odczucie.'},
 {id:'cien',ch:4,name:'Słońce i cień',hint:'Cień jest zawsze po przeciwnej stronie niż Słońce. Im wyżej Słońce, tym krótszy cień. Około 12:00 cień wskazuje północ.'},
 {id:'kier',ch:4,name:'Kierunki świata i kompas',hint:'Twarzą na północ: za plecami południe, po prawej wschód, po lewej zachód. Czerwona igła kompasu wskazuje północ.'},
 {id:'roza',ch:4,name:'Róża wiatrów',hint:'Kierunki pośrednie leżą między głównymi: NE północny wschód, SE południowy wschód, SW południowy zachód, NW północny zachód.'},
 {id:'kodeks',ch:5,name:'Kodeks młodego przyrodnika',hint:'Trzy zasady: zachowaj bezpieczeństwo, okaż szacunek przyrodzie, zabieraj śmieci ze sobą.'},
 {id:'smieci',ch:5,name:'Śmieci w przyrodzie',hint:'Od najkrótszego: obierki, papier, guma do żucia, opona, puszka, torba foliowa, szkło (około 4000 lat).'},
 {id:'wyprawa',ch:5,name:'Planowanie wyjścia w teren',hint:'Cel → transport → czas → poziom trudności → lista rzeczy → pogoda, telefon, opiekun.'},
 /* ---------- dział II: W terenie i najbliższym otoczeniu (str. 41–77) ---------- */
 {id:'bioroz',ch:6,name:'Bioróżnorodność',hint:'Bioróżnorodność to występowanie wielu gatunków roślin, zwierząt i grzybów na jednym obszarze. Im więcej gatunków, tym zdrowsze i odporniejsze środowisko.'},
 {id:'drzew',ch:6,name:'Rośliny drzewiaste i zielne',hint:'Drzewo: pień i korona. Krzew: brak pnia, rozgałęzienia od ziemi. Krzewinka: niski krzew 50–60 cm. Pnącze: elastyczne pędy, płoży się lub wspina. Roślina zielna: miękka, zielona, niezdrewniała łodyga.'},
 {id:'iglaste',ch:6,name:'Iglaste i liściaste',hint:'Liściaste mają płaskie liście, które opadają na zimę. Iglaste mają liście w postaci igieł, które u większości gatunków nie opadają na zimę.'},
 {id:'zarod',ch:6,name:'Rośliny zarodnikowe i nasienne',hint:'Zarodnikowe (mchy, paprocie, skrzypy) rozsiewają zarodniki i lubią wilgoć i cień. Nasienne wytwarzają kwiaty i nasiona: wszystkie drzewa, krzewy i rośliny zielne oprócz mchów, skrzypów i paproci.'},
 {id:'slady',ch:7,name:'Ślady i tropy zwierząt',hint:'Trop to odcisk kończyn w podłożu (ziemi, śniegu). Pióro – ptak, pajęczyna – pająk, mrowisko – mrówki, obgryziona szyszka – wiewiórka, dziura w liściu – gąsienica.'},
 {id:'bezkr',ch:7,name:'Bezkręgowce: owady, pajęczaki, mięczaki',hint:'Owady: 6 nóg, czułki, zwykle skrzydła, ciało z 3 części. Pajęczaki: 8 nóg, ciało z 2 części. Mięczaki: miękkie ciało, nagie lub w muszli. Bezkręgowce nie mają wewnętrznego szkieletu.'},
 {id:'kreg',ch:7,name:'Kręgowce: ryby, płazy, gady, ptaki, ssaki',hint:'Ryby: woda, łuski, płetwy. Płazy: woda i ląd, wilgotna skóra. Gady: sucha skóra z łuskami. Ptaki: pióra, skrzydła, dziób. Ssaki: futro, karmią młode mlekiem.'},
 {id:'atlas',ch:7,name:'Zwierzęta naszej okolicy',hint:'Przypomnij sobie atlas „Bliscy znajomi” ze str. 52–53: czym się żywi, jak wygląda, gdzie mieszka.'},
 {id:'grzyby',ch:8,name:'Świat grzybów',hint:'Grzyby to osobna grupa organizmów – nie rośliny i nie zwierzęta. Nie mają kwiatów ani nasion, tylko zarodniki. Rozkładają opadłe liście i drewno, użyźniają glebę.'},
 {id:'budgrz',ch:8,name:'Budowa grzyba kapeluszowego',hint:'Strzępki tworzą grzybnię (ukrytą w podłożu). Ściśle połączone strzępki tworzą owocnik: kapelusz i trzon. Owocnik służy do rozsiewania zarodników.'},
 {id:'pozgrz',ch:8,name:'Pożyteczne grzyby',hint:'Drożdże – chleb, ciasta. Grzyby pleśniowe – niektóre sery. Pędzlak – antybiotyki (penicylina). Grzyby z lasu i uprawiane – kuchnia.'},
 {id:'trujrosl',ch:9,name:'Trujące rośliny',hint:'Barszcz Sosnowskiego (nie podchodź!), cis pospolity, konwalia majowa, śnieguliczka biała, pokrzyk wilcza jagoda. Nie jedz nieznanych owoców, myj ręce po spacerze.'},
 {id:'niebzw',ch:9,name:'Niebezpieczne zwierzęta',hint:'Jadowite (żmija, sieciarz, pszczoła, osa) wstrzykują jad zębami lub żądłem. Ropucha i salamandra mają truciznę w skórze. Najważniejsze: nie dotykaj dzikich zwierząt.'},
 {id:'pomoc',ch:9,name:'Pierwsza pomoc',hint:'Numer alarmowy 112. Użądlenie: umyj wodą z mydłem, zimny okład. Żmija: wezwij pomoc, połóż poszkodowanego, kończyna nieruchomo poniżej serca. Barszcz: zimna woda z mydłem, chroń przed słońcem.'},
 {id:'grzybobr',ch:9,name:'Bezpieczne grzybobranie',hint:'Zbieraj z dorosłym, tylko grzyby z rurkami pod kapeluszem, wykręcaj je zamiast ucinać, noś w przewiewnym koszyku.'},
 {id:'skaly',ch:10,name:'Czym są skały i jakie mają cechy',hint:'Skała to nieożywiony element przyrody zbudowany z minerałów. Cechy skał: kolor, twardość i spójność (sypkie, zwięzłe, lite).'},
 {id:'powst',ch:10,name:'Jak powstają skały',hint:'Magmowe – z magmy. Osadowe – z odłożonych szczątków organizmów lub materiału niesionego przez wodę lub wiatr. Przeobrażone – z innych skał pod wpływem temperatury i nacisku.'},
 {id:'rodz',ch:10,name:'Poznane skały',hint:'Piasek, glina, węgiel kamienny, wapień – osadowe. Marmur – przeobrażona (z wapienia). Granit – magmowa.'},
 {id:'zast',ch:10,name:'Zastosowanie skał',hint:'Glina – ceramika, cegły. Marmur – rzeźby. Piasek – szkło. Granit – blaty, schody, kostka. Wapień i piasek – cement i beton.'},
 {id:'krajob',ch:11,name:'Krajobraz i jego elementy',hint:'Krajobraz tworzą elementy przyrody nieożywionej (np. wygląd terenu, wody), ożywionej (rośliny, zwierzęta) i wytwory człowieka (budynki, drogi).'}
];
const T=Object.fromEntries(TOPICS.map(t=>[t.id,t]));
const CHAPTERS={1:'1. Przyroda wokół nas',2:'2. Jak zostać dobrym obserwatorem',3:'3. Jak zostać dobrym badaczem',4:'4. Kierunki świata',5:'5. Kodeks przyrodnika',
 6:'II.1. Rośliny naszej okolicy',7:'II.2. Zwierzęta naszej okolicy',8:'II.3. Grzyby kapeluszowe',9:'II.4. Niebezpieczne rośliny, grzyby i zwierzęta',10:'II.5. Skały najbliższej okolicy',11:'II.6. Krajobraz wokół nas'};

/* ---------- dane z podręcznika ---------- */
const ALIVE=['dąb','pies','bakteria','grzyb','mucha','jeż','mech','człowiek','ryba','ślimak','mimoza','sikorka','lis','świerk'];
const NONLIVE=['Słońce','kamień','chmura','woda','powietrze','skała','piasek','gwiazda','Księżyc','śnieg'];
const MADE=['most','droga','samochód','budynek','pole uprawne','odkurzacz','latarka','plecak','ławka'];
const LIFE=[
 ['oddychanie','uwalnianie energii z pokarmu, zwykle przy udziale tlenu',['Płuca człowieka pobierają tlen, który pomaga uwolnić energię z pokarmu.','Ryba pobiera tlen z wody przez skrzela.']],
 ['odżywianie','pobieranie pokarmu lub samodzielne wytwarzanie pożywienia',['Gąsienice zjadają liście kapusty.','Roślina na parapecie sama wytwarza pożywienie dzięki światłu.','Jeż zjada dżdżownice.']],
 ['wydalanie','usuwanie z organizmu produktów zbędnych i szkodliwych',['Pies załatwia się na trawniku.','Człowiek poci się w upale.']],
 ['wzrost i rozwój','zwiększanie rozmiarów, zmiany w wyglądzie i funkcjach',['Z nasiona fasoli wyrasta kiełek, a potem cała roślina.','Kijanka zmienia się w żabę.','Szczeniak z miesiąca na miesiąc robi się większy.']],
 ['reakcja na bodźce','zmiany w zachowaniu spowodowane zmianami w otoczeniu',['Mimoza składa listki, gdy dotkniesz jej piórkiem.','Mrużysz oczy, gdy nagle zapala się jasne światło.','Ślimak chowa czułki po dotknięciu.']],
 ['ruch','zmiany pozycji ciała, przemieszczanie się',['Biegaczka przebiega trasę wokół stadionu.','Lis skrada się przez łąkę.']],
 ['rozmnażanie','wydawanie na świat potomstwa',['Lisica rodzi młode.','Z jaj złożonych przez kurę wykluwają się pisklęta.']]
];
const LN=LIFE.map(x=>x[0]);
const SENSE=[['wzrok','oczy','oczu'],['słuch','uszy','uszu'],['węch','nos','nosa'],['dotyk','skóra','skóry'],['smak','język','języka']];
const SN=SENSE.map(x=>x[0]);
const SENSE_EX=[['szorstkość kory dębu',3],['zapach żywicy',2],['czerwony kolor muchomora',0],['śpiew kukułki',1],['słodki smak miodu',4],['chłód kamienia',3],['szum wiatru',1],['zapach mokrej ziemi po deszczu',2],['kształt liścia klonu',0],['ukłucie komara',3],['kwaśny smak cytryny',4],['ślady zwierzęcia na śniegu',0],['trzeszczenie gałęzi',1],['zapach zepsutego jedzenia',2],['słony smak chipsów',4]];
const TOOLS=[
 ['lupa','oglądanie niewielkich obiektów (powiększa 8–10 razy)',['Chcesz policzyć, ile nóg ma mrówka.','Chcesz naszkicować małego żuka biegającego w trawie.']],
 ['lornetka','przyglądanie się obiektom oddalonym nawet o kilometr',['Obserwujesz bociana w gnieździe na wysokim, dalekim słupie.','Chcesz przyjrzeć się sarnom pasącym się w oddali.']],
 ['teleskop','obserwowanie ciał niebieskich, np. planet i gwiazd',['Chcesz zobaczyć pierścienie planety na nocnym niebie.']],
 ['mikroskop','powiększanie bardzo małych obiektów, np. bakterii, nawet 2000 razy',['Chcesz zobaczyć bakterie.']],
 ['latarka','oświetlanie miejsc lub obiektów, by dostrzec więcej szczegółów',['Wieczorem idziesz ciemną leśną ścieżką.']],
 ['aparat lub smartfon','dokumentowanie obserwacji: zdjęcia, nagrania dźwięków i filmów',['Chcesz nagrać śpiew ptaka i pokazać go w klasie.']]
];
const MEAS=[
 ['linijka','wysokość roślin',['Sprawdzasz, ile urosła fasola w doniczce.']],
 ['termometr','temperatura powietrza',['Chcesz wiedzieć, jak ciepło jest rano na dworze.']],
 ['waga','masa obiektu',['Chcesz sprawdzić, ile waży kamień.']],
 ['naczynie z podziałką','ilość płynów',['Odmierzasz 100 ml wody do podlania rośliny.']],
 ['wiatromierz','siła i kierunek wiatru',['Chcesz sprawdzić, jak mocno i skąd wieje wiatr.']],
 ['taśma miernicza','odległość między dwoma obiektami',['Mierzysz odległość między dwoma drzewami w parku.']],
 ['centymetr krawiecki','obwód krzewów i pni drzew',['Mierzysz obwód pnia starego dębu.']]
];
const OBS_ST=[['Cel','Określasz, czego chcesz się dowiedzieć, np. jakie ptaki przylatują do karmnika.'],['Planowanie','Wybierasz miejsce i czas, przygotowujesz lornetkę i włączasz nagrywanie.'],['Obserwacja właściwa','Patrzysz i słuchasz uważnie, niczemu nie przeszkadzając.'],['Zapisanie wyników','Notujesz, rysujesz albo nagrywasz to, co zarejestrowały twoje zmysły.']];
const SCI_ST=[['Obserwacja i pytanie badawcze','Zauważasz coś ciekawego i pytasz, dlaczego tak jest.'],['Hipoteza','Podajesz próbną odpowiedź: „Wydaje mi się, że dzieje się tak, ponieważ…”.'],['Doświadczenie lub obserwacja','Sprawdzasz hipotezę i powtarzasz badanie kilka razy.'],['Wyniki','Opisujesz, co udało się zaobserwować, gromadzisz dane.'],['Wniosek','Sprawdzasz, czy wyniki potwierdzają hipotezę. Jeśli nie, odrzucasz ją.']];
const FACTS=['W torbie są 3 książki.','Kot ma 4 łapy.','Człowiek ma pięć głównych zmysłów.','Lupa powiększa 8–10 razy.','W tym plecaku jest pięć książek.','Biurko ma długość 150 cm.','W karmniku siedzą teraz dwie sikorki.','Bakterie są organizmami żywymi.','Termometr za oknem pokazuje 12°C.','Pająk ma osiem nóg.'];
const OPIN=['Ta torba jest brzydka.','Koty są fajniejsze niż psy.','Ten plecak jest piękny.','Przyroda to najciekawszy przedmiot.','Jeże są śliczne.','Zima to najlepsza pora roku.','Pająki są obrzydliwe.','Śpiew kukułki jest nudny.','Mech jest najprzyjemniejszy w dotyku.','Lekcje w terenie są fajniejsze niż w klasie.'];
const DIRS=['północ','wschód','południe','zachód'];
const LET=[['N','North','północ'],['S','South','południe'],['E','East','wschód'],['W','West','zachód']];
const D8=[['N','północ'],['NE','północny wschód'],['E','wschód'],['SE','południowy wschód'],['S','południe'],['SW','południowy zachód'],['W','zachód'],['NW','północny zachód']];
const D8N=D8.map(x=>x[1]);
const TRASH=[['skorupki po jajkach, obierki po owocach i warzywach','2–12 miesięcy'],['papier','do 6 miesięcy'],['guma do żucia','około 5 lat'],['zużyta opona samochodowa','50–100 lat'],['puszka aluminiowa','100–200 lat'],['torba foliowa','100–400 lat'],['szkło','około 4000 lat']];
const TRASH_ORD=['papier','skorupki po jajkach, obierki po owocach i warzywach','guma do żucia','zużyta opona samochodowa','puszka aluminiowa','torba foliowa','szkło'];
const BEHAV=[['Trzyma się grupy i opiekuna.',0],['Zbiera śmieci do worka.',0],['Obserwuje ptaki przez lornetkę.',0],['Sprawdza trasę na mapie.',0],['Robi zdjęcia roślin.',0],['Spaceruje po wyznaczonym szlaku.',0],['Biwakuje w wyznaczonym miejscu.',0],['Oddala się od grupy.',1],['Hałasuje i krzyczy.',1],['Depcze grzyby.',1],['Płoszy zwierzęta.',1],['Rzuca śmieci na ziemię.',1],['Zrywa owoce i od razu je zjada.',1],['Rozpala ognisko w lesie.',1],['Wspina się na złamane drzewo.',1]];
const RULES=[['Trzymaj się grupy.',0],['Patrz pod nogi.',0],['Ubierz się odpowiednio.',0],['Informuj opiekuna o problemach.',0],['Zachowaj ciszę.',1],['Nie zbliżaj się do zwierząt.',1],['Nie niszcz roślin, grzybów ani zwierząt.',1],['Zabierz opakowania po napojach i batonach.',2],['Nie zostawiaj śladów swojej obecności.',2],['Wrzucaj odpady do odpowiednich koszy.',2]];
const PLAN=['Cel wyprawy','Sposób transportu','Czas wyprawy','Poziom trudności','Lista potrzebnych rzeczy','Pogoda, telefon i opiekun'];
const PLAN_D=['Planujesz, co chcesz zobaczyć.','Ustalasz, jak dotrzesz na miejsce i jak będziesz się przemieszczać.','Sprawdzasz, ile masz czasu: kilka godzin czy cały dzień.','Oceniasz teren: płaski, górzysty, po ulicach, przez las.','Przygotowujesz odzież, obuwie, mapę, kompas, apteczkę, wodę i worek na śmieci.','Sprawdzasz prognozę pogody, ładujesz telefon i prosisz opiekunów, by ci towarzyszyli.'];
const PACK=[['mapa lub plan',0],['kompas',0],['apteczka',0],['butelka wody',0],['przekąski',0],['worek na śmieci',0],['naładowany telefon',0],['wygodne buty zakrywające stopy',0],['głośnik z muzyką',1],['balony',1],['klapki',1],['krótkie spodenki',1],['konsola do gier',1]];
const sortedPick=(arr,n)=>pickN(arr.map((_,i)=>i),n).sort((a,b)=>a-b).map(i=>arr[i]);
function sides(face){return{przed:DIRS[face],prawa:DIRS[(face+1)%4],tyl:DIRS[(face+2)%4],lewa:DIRS[(face+3)%4]}}

const B={
zywe:[
 D(1,()=>{const ok=P(MADE.filter(x=>x!=='pole uprawne'));return{q:'Który z tych obiektów <b>nie należy</b> do przyrody?',ok,bad:pickN([...ALIVE,...NONLIVE],3),expl:`${ok[0].toUpperCase()+ok.slice(1)} zrobił człowiek, więc to wytwór człowieka. Przyroda to wszystko, co nas otacza i nie zostało stworzone przez człowieka.`}}),
 D(1,()=>{const ok=P(ALIVE);return{q:'Który z tych elementów przyrody jest <b>ożywiony</b>?',ok,bad:pickN(NONLIVE,3),expl:`${ok[0].toUpperCase()+ok.slice(1)} to organizm, czyli istota żywa. Pozostałe to elementy nieożywione.`}}),
 D(1,()=>{const ok=P(NONLIVE);return{q:'Który z tych elementów przyrody jest <b>nieożywiony</b>?',ok,bad:pickN(ALIVE,3),expl:`${ok[0].toUpperCase()+ok.slice(1)} nie żyje, ale należy do przyrody, bo nie stworzył tego człowiek.`}}),
 O(1,'Co to jest przyroda?','Wszystko, co nas otacza i nie zostało stworzone przez człowieka',['Tylko rośliny i zwierzęta','Wszystko, co nas otacza, razem z domami i drogami','Tylko to, co rośnie w lesie'],'Do przyrody należą np. rośliny, zwierzęta, skały, woda, powietrze, a nawet gwiazdy i planety. Budynki, drogi i mosty to wytwory człowieka.'),
 SQ(1,'Podziel elementy na ożywione i nieożywione.',['ożywione','nieożywione'],[...ALIVE.map(x=>[x,0]),...NONLIVE.map(x=>[x,1])],4,listExpl),
 SQ(2,'Podziel elementy na ożywione i nieożywione.',['ożywione','nieożywione'],[...ALIVE.map(x=>[x,0]),...NONLIVE.map(x=>[x,1])],6,listExpl),
 O(2,'Bakterie to:','organizmy żywe, choć nie widać ich gołym okiem',['elementy nieożywione, bo są niewidoczne','wytwór człowieka','część powietrza, która nie żyje'],'Elementy ożywione to obiekty, które żyją, także te niewidoczne gołym okiem, np. bakterie.'),
 O(2,'W doświadczeniu oświetlano latarką i dotykano piórkiem kamień, ślimaka i mimozę. Co stało się z kamieniem?','Nie zaszła w nim żadna zmiana',['Schował się','Zmienił kolor','Przesunął się w stronę światła'],'Kamień jest nieożywiony, więc nie reaguje na światło ani dotyk. Poruszyły się za to części rośliny, zwierzęcia i człowieka.'),
 O(2,'Czy ryba przeżyłaby bez wody?','Nie, bo elementy ożywione potrzebują elementów nieożywionych',['Tak, bo ryba jest żywa, a woda nie','Tak, jeśli będzie miała dużo jedzenia','Nie, bo woda jest organizmem'],'Elementy ożywione i nieożywione są ze sobą powiązane. Ryba (ożywiona) potrzebuje wody (nieożywionej), a roślina potrzebuje słońca i powietrza.'),
 SQ(3,'Rozdziel na trzy grupy.',['przyroda ożywiona','przyroda nieożywiona','wytwór człowieka'],[...ALIVE.map(x=>[x,0]),...NONLIVE.map(x=>[x,1]),...MADE.map(x=>[x,2])],6,(ch,c)=>listExpl(ch,c)+' Pole uprawne też jest wytworem człowieka.'),
 O(3,'Czym według doświadczenia z latarką i piórkiem istoty żywe różnią się od obiektów nieożywionych?','Zdolnością do reagowania na bodźce, np. dotyk i światło',['Tym, że są twarde','Tym, że leżą na ziemi','Tym, że są ciepłe'],'Ślimak, mimoza i człowiek zareagowali na dotyk i światło, a kamień nie. To wniosek z tego doświadczenia.'),
 O(3,'Chmura porusza się po niebie i zmienia kształt. Czy jest organizmem?','Nie, bo nie wykonuje wszystkich czynności życiowych',['Tak, bo się porusza','Tak, bo rośnie','Tak, bo zmienia kształt'],'Sam ruch nie wystarczy, żeby żyć. Organizm wykonuje wszystkie czynności życiowe: oddycha, odżywia się, wydala, rośnie, reaguje na bodźce, porusza się i rozmnaża.'),
 SQ(3,'Kot Darwin myśli, że odkurzacz to zwierzę. Oceń każde zdanie.',['dowód, że nie żyje','nie wystarczy, by odróżnić'],[['Nie rośnie i nie rozwija się.',0],['Nie wydaje na świat potomstwa.',0],['Nie oddycha.',0],['Działa tylko po włączeniu do prądu.',0],['Wydaje dźwięki.',1],['Jest ciepły.',1],['„Zjada” śmieci.',1]],5,'Dźwięki, ciepło i „jedzenie” śmieci tylko udają cechy życia. Odkurzacz nie rośnie, nie rozmnaża się i nie oddycha, więc nie jest żywy.')
],
czynn:[
 D(1,()=>{const f=P(LIFE);return{q:`Jaką czynność życiową opisuje zdanie?<br><b>${P(f[2])}</b>`,ok:f[0],bad:pickN(LN.filter(x=>x!==f[0]),3),expl:`To ${f[0]}, czyli ${f[1]}.`}}),
 D(1,()=>{const ok=P(['świecenie','topnienie','rdzewienie','parowanie']);return{q:'Która z tych czynności <b>nie jest</b> czynnością życiową?',ok,bad:pickN(LN,3),expl:`${ok[0].toUpperCase()+ok.slice(1)} nie jest czynnością życiową. Czynności życiowe to: ${LN.join(', ')}.`}}),
 O(1,'Ile jest czynności życiowych?','7',['5','3','10'],'Siedem: '+LN.join(', ')+'.'),
 D(2,()=>{const f=P(LIFE);return{q:`Która czynność życiowa to <b>${f[1]}</b>?`,ok:f[0],bad:pickN(LN.filter(x=>x!==f[0]),3),expl:`${f[0][0].toUpperCase()+f[0].slice(1)} to ${f[1]}.`}}),
 {l:2,f:()=>{const fs=pickN(LIFE,3);const pool=fs.flatMap((f,ci)=>f[2].map(e=>[e,ci]));return SQ(2,'Przyporządkuj każdy przykład do czynności życiowej.',fs.map(f=>f[0]),pool,Math.min(4,pool.length),fs.map(f=>`${f[0][0].toUpperCase()+f[0].slice(1)} to ${f[1]}.`).join(' ')).f()}},
 O(2,'Organizm to:','każda żywa istota, która wykonuje wszystkie czynności życiowe',['każdy obiekt, który się porusza','każda rzecz, która jest ciepła','tylko zwierzęta i ludzie'],'Organizmami są też rośliny, grzyby i bakterie.'),
 O(2,'Co się dzieje z organizmem, którego potrzeby nie są zaspokojone?','Gorzej się rozwija, marnieje, a w końcu umiera',['Nic się nie zmienia','Rośnie szybciej','Zaczyna świecić'],'Roślina potrzebuje światła i wody, a zwierzę pożywienia, wody i powietrza. Bez tego organizm marnieje.'),
 O(2,'Czego potrzebuje zwierzę?','pożywienia, wody i powietrza',['tylko światła','tylko wody','niczego, jeśli śpi'],'Tak podaje podręcznik. Roślina potrzebuje przede wszystkim światła i wody.'),
 {l:3,f:()=>{const fs=pickN(LIFE,4);const pool=fs.flatMap((f,ci)=>f[2].map(e=>[e,ci]));return SQ(3,'Przyporządkuj każdy przykład do czynności życiowej.',fs.map(f=>f[0]),pool,Math.min(5,pool.length),fs.map(f=>`${f[0][0].toUpperCase()+f[0].slice(1)} to ${f[1]}.`).join(' ')).f()}},
 O(3,'Mimoza nie chodzi. Czy wykonuje ruch?','Tak, porusza liśćmi, np. składa je po dotknięciu',['Nie, rośliny nigdy się nie ruszają','Tak, nocą przesuwa się po doniczce','Nie, ruch mają tylko zwierzęta'],'Ruch to zmiana pozycji ciała. Rośliny poruszają liśćmi i pochylają się do światła.'),
 O(3,'Czy każdą czynność życiową można zobaczyć gołym okiem?','Nie, u niektórych istot części czynności nie da się tak zaobserwować',['Tak, zawsze','Tak, ale tylko u roślin','Nie, bo rośliny nie wykonują czynności życiowych'],'Np. bakterie żyją i wykonują czynności życiowe, ale nie widać ich bez mikroskopu.'),
 O(3,'Mrużysz oczy, gdy w ciemnym pokoju nagle zapala się jasne światło. Która to czynność życiowa?','reakcja na bodźce',['ruch','oddychanie','wzrost i rozwój'],'Światło to bodziec, czyli zmiana w otoczeniu. Mrużenie oczu to reakcja na ten bodziec.')
],
zmysly:[
 D(1,()=>{const s=P(SENSE);return{q:`Jaki jest narząd zmysłu <b>${s[0]}u</b>?`,ok:s[1],bad:pickN(SENSE.filter(x=>x!==s).map(x=>x[1]),3),expl:`${s[0][0].toUpperCase()+s[0].slice(1)} działa dzięki narządowi: ${s[1]}.`}}),
 D(1,()=>{const s=P(SENSE);return{q:`Narządem jakiego zmysłu jest <b>${s[1]}</b>?`,ok:s[0],bad:pickN(SN.filter(x=>x!==s[0]),3),expl:`${s[1][0].toUpperCase()+s[1].slice(1)} to narząd zmysłu: ${s[0]}.`}}),
 SQ(1,'Który zmysł cię o tym informuje?',SN,SENSE_EX,4,listExpl),
 O(1,'Ile głównych zmysłów ma człowiek?','5',['3','4','7'],'Pięć: wzrok, słuch, dotyk, węch i smak.'),
 O(1,'Który zmysł dostarcza najwięcej informacji o otoczeniu?','wzrok',['słuch','smak','węch'],'Wzrok jest głównym zmysłem człowieka. Dzięki niemu rozróżniasz kolory, kształty i ruch.'),
 SQ(2,'Który zmysł cię o tym informuje?',SN,SENSE_EX,6,listExpl),
 O(2,'Jak informacje od narządów zmysłów trafiają do mózgu?','Nerwami',['Krwią','Mięśniami','Kośćmi'],'Nerwy to przewody, którymi płyną sygnały między mózgiem a resztą ciała.'),
 O(2,'Co robi mózg z informacjami od zmysłów?','Analizuje je, porównuje, segreguje, zapamiętuje i wydaje polecenia',['Tylko je wyrzuca','Wysyła je do oczu','Nic, pracują same zmysły'],'Mózg to centrum dowodzenia. Np. łączy sygnały „rude zwierzę”, „zapach dzikiego zwierzęcia” i „szelest” i rozpoznaje lisa.'),
 D(2,()=>{const s=P([['słuch','twój system ostrzegania'],['dotyk','zmysł bliskiego kontaktu'],['smak','zmysł kontrolny'],['węch','twój wykrywacz zapachów']]);return{q:`Który zmysł podręcznik nazywa: <b>${s[1]}</b>?`,ok:s[0],bad:pickN(SN.filter(x=>x!==s[0]),3),expl:`${s[0][0].toUpperCase()+s[0].slice(1)} to ${s[1]}.`}}),
 O(2,'Z zawiązanymi oczami stukasz przedmiotem o ławkę i słyszysz głośny, twardy dźwięk. Co to najpewniej jest?','kamień',['piórko','mech','gałązka świerku'],'Twarde przedmioty, jak kamień, wydają głośny dźwięk. Piórko nie wydaje żadnego odgłosu.'),
 O(2,'Dotykasz kubka z gorącą herbatą. Który narząd zmysłu poczuł ciepło?','skóra',['oko','nos','język'],'Narządem dotyku jest skóra. Informuje o temperaturze, bólu i rodzaju powierzchni.'),
 O(3,'Która część organizmu każe ci szybko cofnąć rękę od gorącego kubka?','mózg',['skóra','ucho','serce'],'Skóra wysyła sygnał nerwami do mózgu, a mózg wydaje polecenie: cofnij rękę, żeby się nie oparzyć.'),
 D(3,()=>{const hot=R(0,1);return{q:`Trzymasz rękę w <b>bardzo ${hot?'ciepłej':'zimnej'}</b> wodzie, a potem wkładasz ją do miski z wodą letnią. Jak wyda ci się letnia woda?`,ok:hot?'chłodna':'ciepła',bad:[hot?'ciepła':'chłodna','dokładnie taka, jaka jest','wrząca'],expl:`Ręka przyzwyczaiła się do ${hot?'ciepła, więc letnia woda wydaje się chłodna':'zimna, więc letnia woda wydaje się ciepła'}. Odczucie zależy od tego, gdzie ręka była wcześniej.`}}),
 O(3,'Dlaczego nie warto polegać na informacjach tylko z jednego zmysłu?','Bo łatwo popełnić błąd; pełny obraz daje współpraca wszystkich zmysłów',['Bo zmysły zawsze kłamią','Bo wzrok nie daje żadnych informacji','Bo mózg pracuje tylko z jednym zmysłem'],'Kot Darwin wziął sztuczny kwiat za prawdziwy. Dopiero węch pozwolił mu je odróżnić.'),
 O(3,'Jak badacz przyrody powinien używać zmysłu smaku?','Rzadko, zawsze ostrożnie i pod opieką osoby dorosłej',['Do rozpoznawania każdej rośliny','Tylko do grzybów w lesie','Nigdy nie ma takiej potrzeby'],'Smak ostrzega przed jedzeniem szkodliwym lub trującym, ale próbowanie nieznanych rzeczy jest niebezpieczne.')
],
przyrz:[
 D(1,()=>{const t=P(TOOLS);return{q:`Który przyrząd pomoże ci najbardziej? <b>${P(t[2])}</b>`,ok:t[0],bad:pickN(TOOLS.filter(x=>x!==t).map(x=>x[0]),3),expl:`${t[0][0].toUpperCase()+t[0].slice(1)} służy do: ${t[1]}.`}}),
 D(2,()=>{const t=P(TOOLS);return{q:`Do czego służy <b>${t[0]}</b>?`,ok:t[1],bad:pickN(TOOLS.filter(x=>x!==t).map(x=>x[1]),3),expl:`${t[0][0].toUpperCase()+t[0].slice(1)}: ${t[1]}.`}}),
 SQ(2,'Wybierz przyrząd do każdej sytuacji.',['lupa','lornetka','mikroskop','latarka'],TOOLS.filter(t=>['lupa','lornetka','mikroskop','latarka'].includes(t[0])).flatMap(t=>t[2].map(e=>[e,['lupa','lornetka','mikroskop','latarka'].indexOf(t[0])])),4,listExpl),
 O(2,'Kiedy zmysły bywają niewystarczające?','Gdy obiekt jest za mały, za daleko albo gdy jest ciemno',['Tylko w nocy','Nigdy','Gdy jest ciepło'],'Wtedy pomagają przyrządy do obserwacji: lupa, lornetka, teleskop, mikroskop, latarka.'),
 O(3,'Ile razy powiększa lupa?','8–10 razy',['2000 razy','100 razy','wcale nie powiększa'],'Lupa powiększa 8–10 razy, a mikroskop optyczny nawet 2000 razy.'),
 O(3,'Który przyrząd powiększa nawet 2000 razy?','mikroskop optyczny',['lupa','lornetka','latarka'],'Mikroskop pozwala zobaczyć bardzo małe obiekty, np. bakterie.'),
 O(3,'Lornetka pozwala przyglądać się obiektom oddalonym nawet o:','kilometr',['jeden metr','tysiąc kilometrów','jeden centymetr'],'Lornetka przydaje się np. do obserwowania ptaków albo saren z daleka.'),
 SQ(3,'Wybierz przyrząd do każdej sytuacji.',TOOLS.map(t=>t[0]),TOOLS.flatMap((t,i)=>t[2].map(e=>[e,i])),5,listExpl)
],
pomiar:[
 D(1,()=>{const m=P(MEAS);return{q:`Jaki przyrząd wybierzesz? <b>${m[2][0]}</b>`,ok:m[0],bad:pickN(MEAS.filter(x=>x!==m).map(x=>x[0]),3),expl:`${m[0][0].toUpperCase()+m[0].slice(1)} mierzy: ${m[1]}.`}}),
 D(2,()=>{const m=P(MEAS);return{q:`Co mierzy <b>${m[0]}</b>?`,ok:m[1],bad:pickN(MEAS.filter(x=>x!==m).map(x=>x[1]),3),expl:`${m[0][0].toUpperCase()+m[0].slice(1)} – ${m[1]}.`}}),
 O(2,'Lumo zmierzył biurko krokami: 3 kroki. Aura taśmą: 150 cm. Który wynik bardziej przyda się stolarzowi?','150 cm, bo centymetr jest zawsze taki sam, a kroki różnych osób są różne',['3 kroki, bo łatwiej zapamiętać','Oba tak samo','Żaden, stolarz mierzy na oko'],'Pomiar przyrządem z podziałką jest dokładny i każdy zrozumie go tak samo.'),
 O(2,'Co to znaczy dokumentować pracę badacza?','Robić notatki, rysunki, zdjęcia i nagrania',['Wyrzucać zebrane okazy','Opowiadać o wynikach z pamięci','Tylko mierzyć linijką'],'Dokumentowanie pozwala wrócić do wyników i pokazać je innym.'),
 SQ(3,'Dopasuj przyrząd do pomiaru.',['termometr','waga','wiatromierz','centymetr krawiecki'],MEAS.filter(m=>['termometr','waga','wiatromierz','centymetr krawiecki'].includes(m[0])).map(m=>[m[1][0].toUpperCase()+m[1].slice(1),['termometr','waga','wiatromierz','centymetr krawiecki'].indexOf(m[0])]),4,listExpl),
 O(3,'Dwa pomarańczowe koła wyglądają na różnej wielkości. Jak sprawdzić, czy wzrok cię nie oszukuje?','Zmierzyć oba koła linijką',['Popatrzeć dłużej','Zapytać kolegę, które wydaje mu się większe','Zamknąć jedno oko'],'Wzrok można oszukać. Pomiar przyrządem daje pewny wynik.'),
 O(3,'Chcesz zmierzyć obwód pnia dębu. Dlaczego centymetr krawiecki, a nie linijka?','Bo jest giętki i da się nim owinąć pień',['Bo jest dłuższy od taśmy mierniczej','Bo linijka mierzy tylko płyny','Bo mierzy też temperaturę'],'Centymetr krawiecki pozwala zmierzyć obwód krzewów i pni drzew.')
],
obs:[
 O(1,'Obserwacja to:','uważne przyglądanie się bez wpływania na obiekt, jego zachowanie i przebieg zjawiska',['celowe zmienianie warunków i sprawdzanie skutku','zgadywanie odpowiedzi','zbieranie okazów do domu'],'Podczas obserwacji używasz zmysłów i przyrządów, ale niczego nie zmieniasz.'),
 D(1,()=>{const s=P(OBS_ST);return{q:`Który to etap obserwacji? <b>${s[1]}</b>`,ok:s[0],bad:OBS_ST.filter(x=>x!==s).map(x=>x[0]),expl:`To etap: ${s[0]}. Kolejność: ${OBS_ST.map(x=>x[0].toLowerCase()).join(' → ')}.`}}),
 Ord(2,'Ułóż etapy obserwacji we właściwej kolejności.',OBS_ST.map(x=>x[0]),'Najpierw cel, potem planowanie, obserwacja właściwa i na końcu zapisanie wyników.'),
 O(2,'Rzucasz kamieniem w zarośla, żeby sprawdzić, czy są w nich zwierzęta. Czy to obserwacja?','Nie, bo przeszkadzasz zwierzętom i wpływasz na ich zachowanie',['Tak, bo patrzysz na zarośla','Tak, bo używasz kamienia jako przyrządu','Nie, bo obserwacja jest tylko w nocy'],'Obserwacja to przyglądanie się bez wpływania na przyrodę.'),
 O(2,'Po co zapisywać wyniki obserwacji?','Bo pamięć bywa ulotna, a notatka zostaje na dłużej',['Żeby nauczyciel miał co poprawiać','Nie trzeba, wystarczy pamiętać','Żeby obserwacja trwała krócej'],'Możesz napisać opis, narysować rysunek, zrobić zdjęcie albo nagrać film.'),
 O(3,'Lumo chce zbadać, kiedy w ciągu dnia przy karmniku jest najwięcej ptaków. Jak powinien to zrobić?','Zapisywać co pół godziny liczbę ptaków',['Rysować dokładne obrazki ptaków','Sprawdzać co pół godziny, ile ziarna ubywa','Policzyć ptaki raz, w południe'],'Liczba ptaków zapisana o różnych porach pokaże, kiedy jest ich najwięcej. Ubywanie ziarna nie mówi, ile było ptaków.'),
 O(3,'Ktoś wyjada ziarno z karmnika, a kot Darwin zaprzecza. Jak to najlepiej wyjaśnić?','Ukryć się, obserwować karmnik przez lornetkę i nagrywać telefonem',['Zapytać Darwina jeszcze raz','Zabrać karmnik do domu','Postawić przy karmniku głośne radio'],'Dobra obserwacja: cel, plan, ciche ukrycie się, przyrządy i udokumentowanie wyników.'),
 Ord(3,'Ułóż etapy obserwacji we właściwej kolejności.',OBS_ST.map(x=>x[0]),'Cel → planowanie → obserwacja właściwa → zapisanie wyników.')
],
metoda:[
 O(1,'Hipoteza to:','próbna odpowiedź, którą trzeba sprawdzić',['pewny fakt','zapis wyników','przyrząd do pomiaru'],'Hipotezę zaczyna się często od słów: „Wydaje mi się, że dzieje się tak, ponieważ…”.'),
 O(1,'Badacz to ktoś, kto:','obserwuje, zadaje pytania, proponuje odpowiedzi i sprawdza je',['zawsze zna odpowiedź','tylko czyta książki','zbiera kamienie'],'Badacze przyrody stosują metodę naukową.'),
 D(1,()=>{const s=P(SCI_ST);return{q:`Który to etap metody naukowej? <b>${s[1]}</b>`,ok:s[0],bad:pickN(SCI_ST.filter(x=>x!==s).map(x=>x[0]),3),expl:`To etap: ${s[0]}.`}}),
 Ord(2,'Ułóż etapy metody naukowej we właściwej kolejności.',SCI_ST.map(x=>x[0]),'Obserwacja i pytanie badawcze → hipoteza → doświadczenie lub obserwacja → wyniki → wniosek.'),
 SQ(2,'Aura mówi: „Woda w kałuży zamieniła się w lód. W nocy musiało być poniżej zera”. Oceń każde zdanie.',['obserwacja','hipoteza'],[['Woda w kałuży zamieniła się w lód.',0],['W nocy musiało być poniżej zera.',1]],2,'Lód w kałuży Aura widzi, więc to obserwacja. Temperatury w nocy nie widziała, tylko się jej domyśla, więc to hipoteza.'),
 O(2,'Kot Darwin widzi, że rośliny na parapecie pochylają się w stronę okna. Która hipoteza najlepiej to wyjaśnia?','Rośliny pochylają się ku światłu, bo potrzebują go do życia',['Rośliny lubią dotykać szyby','Rośliny są ciężkie i przewracają się, bo parapet jest pochylony','Rośliny boją się kota'],'Rośliny potrzebują światła, a reakcja na bodźce to czynność życiowa.'),
 O(2,'Co robisz, jeśli wyniki nie potwierdzają hipotezy?','Odrzucasz hipotezę',['Zmieniasz wyniki','Udajesz, że badania nie było','Uznajesz hipotezę za prawdziwą'],'Hipoteza potwierdzona przez wyniki zostaje. Niepotwierdzoną się odrzuca.'),
 O(2,'Lumo zastanawia się, dlaczego czasem robi dużo zadań w godzinę, a czasem ani jednego. Która wypowiedź jest hipotezą?','„Wydaje mi się, że to dlatego, że gdy jest cicho, mogę się lepiej skupić.”',['„Dlaczego czasem udaje mi się zrobić dużo zadań?”','„Wczoraj zrobiłem pięć zadań.”','„Zadania są nudne.”'],'Pierwsze pytanie to pytanie badawcze, „pięć zadań” to wynik, a „nudne” to opinia.'),
 O(3,'Czy odrzucona hipoteza oznacza porażkę badacza?','Nie, bo badacz dowiaduje się czegoś nowego i może sprawdzić inną hipotezę',['Tak, badanie było niepotrzebne','Tak, badacz musi zrezygnować','Nie, bo hipotez nigdy się nie odrzuca'],'Odrzucenie błędnej hipotezy przybliża do prawdy.'),
 O(3,'Dlaczego doświadczenie lub obserwację trzeba powtórzyć kilka razy?','Żeby upewnić się, że wynik nie jest zwykłym przypadkiem',['Bo za pierwszym razem zawsze wychodzi źle','Żeby badanie trwało dłużej','Nie trzeba powtarzać'],'Gdyby badacze nie sprawdzali hipotez wiele razy, mogliby uznać przypadek za prawdę.'),
 O(3,'Jak sprawdzić hipotezę, że rośliny pochylają się do światła?','Obrócić doniczkę i po kilku dniach zobaczyć, czy roślina znowu pochyli się do okna',['Wyprostować roślinę ręką','Postawić roślinę na równym stole w tym samym miejscu i nic nie zmieniać','Zapytać kota Darwina'],'Gdy zmienisz tylko kierunek światła względem rośliny, zobaczysz, czy to światło ją przyciąga.'),
 Ord(3,'Ułóż etapy metody naukowej we właściwej kolejności.',SCI_ST.map(x=>x[0]),'Obserwacja i pytanie badawcze → hipoteza → doświadczenie lub obserwacja → wyniki → wniosek.')
],
dosw:(()=>{const SIT=[['Liczysz z daleka ptaki na pustym placu.',0],['Rozsypujesz ziarno na placu i liczysz, ile ptaków przyleci.',1],['Siedzisz cicho przy oknie i notujesz, kiedy sikorka przylatuje do karmnika.',0],['Stawiasz jedną roślinę w ciemnej szafie, a drugą na oknie.',1],['Dotykasz piórkiem liścia mimozy i patrzysz, co się stanie.',1],['Przez lornetkę oglądasz bociana w gnieździe.',0],['Wkładasz rękę do zimnej wody, a potem do letniej.',1],['Nagrywasz telefonem lisa w lesie, nie podchodząc do niego.',0],['Świecisz latarką na kamień i sprawdzasz, czy coś się zmieni.',1]];return[
 O(1,'Doświadczenie to:','celowe wpływanie na badany obiekt lub zjawisko, aby sprawdzić skutek',['przyglądanie się bez żadnych zmian','zgadywanie odpowiedzi','zapisywanie wyników'],'Np. rozsypujesz ziarno na placu i sprawdzasz, ile ptaków przyleci.'),
 SQ(1,'Doświadczenie czy obserwacja?',['obserwacja','doświadczenie'],SIT,3,listExpl),
 SQ(2,'Doświadczenie czy obserwacja?',['obserwacja','doświadczenie'],SIT,5,listExpl),
 O(2,'Rozsypujesz ziarno na placu i jednocześnie stawiasz atrapę jastrzębia, która wydaje dźwięki. Co jest nie tak?','Zmieniasz dwie rzeczy naraz, więc nie wiesz, która wpłynęła na ptaki',['Nic, to dobre doświadczenie','Ptaki nie jedzą ziarna','Trzeba było zrobić to w nocy'],'W doświadczeniu zmieniaj tylko jedną rzecz naraz.'),
 O(2,'Co łączy obserwację i doświadczenie?','Obserwacja jest częścią każdego doświadczenia',['Nic ich nie łączy','W obu celowo coś zmieniasz','Oba robi się tylko w laboratorium'],'Trzeba uważnie obserwować przebieg doświadczenia, żeby opisać wyniki i wyciągnąć wnioski.'),
 O(3,'Która z tych rzeczy <b>nie jest</b> zasadą bezpiecznego doświadczenia?','Próbuj smaku substancji, żeby je rozpoznać',['Dbaj o porządek','Przestrzegaj instrukcji','Myj ręce przed i po'],'Zasady: porządek, instrukcja, mycie rąk, odzież ochronna (rękawiczki, okulary, fartuch).'),
 SQ(3,'Doświadczenie czy obserwacja?',['obserwacja','doświadczenie'],SIT,6,listExpl)
]})(),
fakty:[
 O(1,'Fakt to:','informacja, którą można sprawdzić i udowodnić',['czyjeś odczucie','ocena, z którą nie wszyscy się zgadzają','to, co lubimy'],'Np. „Kot ma 4 łapy” – wystarczy policzyć.'),
 O(1,'Opinia to:','przekonanie lub odczucie jakiejś osoby',['informacja, którą zawsze można udowodnić','wynik pomiaru','zdanie z podręcznika'],'Różne osoby mogą mieć odmienne opinie na ten sam temat.'),
 SQ(1,'Fakt czy opinia?',['fakt','opinia'],[...FACTS.map(x=>[x,0]),...OPIN.map(x=>[x,1])],4,'Fakty da się sprawdzić (policzyć, zmierzyć). Opinie to oceny: piękny, brzydki, fajniejszy, nudny.'),
 SQ(2,'Fakt czy opinia?',['fakt','opinia'],[...FACTS.map(x=>[x,0]),...OPIN.map(x=>[x,1])],6,'Fakty da się sprawdzić (policzyć, zmierzyć). Opinie to oceny: piękny, brzydki, fajniejszy, nudny.'),
 O(2,'Jak sprawdzić zdanie „W tym plecaku jest pięć książek”?','Zajrzeć do środka i policzyć książki',['Zapytać, czy plecak się podoba','Nie da się tego sprawdzić','Zważyć plecak'],'To fakt, bo można go łatwo potwierdzić.'),
 O(3,'Dlaczego badacz powinien opierać się na faktach?','Bo fakty nie zależą od poglądów i wrażeń',['Bo opinie są zawsze fałszywe','Bo fakty są ciekawsze','Bo tak jest szybciej'],'Dobry badacz odróżnia fakty od opinii, a pomaga mu w tym metoda naukowa.'),
 SQ(3,'Fakt czy opinia?',['fakt','opinia'],[...FACTS.map(x=>[x,0]),...OPIN.map(x=>[x,1])],7,'Fakty da się sprawdzić (policzyć, zmierzyć). Opinie to oceny: piękny, brzydki, fajniejszy, nudny.')
],
cien:[
 O(1,'Stoisz tyłem do Słońca. Gdzie jest twój cień?','Przed tobą',['Za tobą','Nie ma go','Nad tobą'],'Cień jest zawsze po przeciwnej stronie niż źródło światła.'),
 O(1,'Cień zawsze wskazuje kierunek:','przeciwny do źródła światła',['w stronę Słońca','zawsze na wschód','zawsze w lewo'],'Znając położenie Słońca, zawsze znasz kierunek cienia, i odwrotnie.'),
 O(1,'Kiedy w ciągu dnia twój cień jest najkrótszy?','Około godziny 12:00',['Rano','Wieczorem','Zawsze jest taki sam'],'W południe Słońce jest najwyżej, a im wyżej Słońce, tym krótszy cień.'),
 O(2,'Im wyżej na niebie jest Słońce, tym cień jest:','krótszy',['dłuższy','taki sam','bardziej kolorowy'],'Słońce nisko – długi cień. Słońce wysoko – krótki cień.'),
 SQ(2,'Jaki będzie cień o tej porze dnia?',['dłuższy','najkrótszy'],[['rano',0],['około 12:00',1],['po południu',0]],3,'Rano i po południu Słońce jest nisko, więc cień jest dłuższy niż w południe.'),
 D(2,()=>{const s=sides(0);const k=P([['przed sobą','przed'],['za plecami','tyl'],['po prawej stronie','prawa'],['po lewej stronie','lewa']]);return{q:`Około godziny 12:00 stoisz tyłem do Słońca. Jaki kierunek masz <b>${k[0]}</b>?`,ok:s[k[1]],bad:DIRS.filter(d=>d!==s[k[1]]),expl:`Około 12:00 Słońce jest na południu. Stojąc tyłem do niego, przed sobą masz północ, za plecami południe, po prawej wschód, a po lewej zachód.`}}),
 O(2,'Około godziny 12:00 cień wskazuje:','północ',['południe','wschód','zachód'],'W południe Słońce jest na południu, więc cień pada w przeciwną stronę, na północ.'),
 O(3,'Kot Darwin około 12:00 siedzi pyszczkiem na wschód. W którą stronę pada jego cień?','na północ',['na wschód','na zachód','na południe'],'Kierunek cienia zależy od Słońca, nie od tego, jak się ustawisz. Około 12:00 cień zawsze wskazuje północ.'),
 O(3,'Jak bez przyrządów wyznaczyć kierunki świata?','Obserwując Słońce i cień o określonej porze dnia',['Patrząc, gdzie jest najwięcej chmur','Słuchając, skąd śpiewają ptaki','Nie da się tego zrobić'],'Kierunki świata są stałe i związane z położeniem Słońca na niebie.'),
 O(3,'O której stronie świata Słońce wschodzi?','na wschodzie',['na zachodzie','na północy','na południu'],'Słońce wędruje po niebie od wschodu, przez południe (około 12:00), na zachód.')
],
kier:[
 D(1,()=>{const l=P(LET);return{q:`Co oznacza litera <b>${l[0]}</b> na kompasie?`,ok:l[2],bad:LET.filter(x=>x!==l).map(x=>x[2]),expl:`${l[0]} to ${l[1]} – ${l[2]}. Litery pochodzą z języka angielskiego.`}}),
 O(1,'Przyrząd, który wskazuje kierunki świata, to:','kompas',['termometr','lornetka','wiatromierz'],'Kompas jest mały, poręczny i nie wymaga zasilania.'),
 O(1,'Która część igły kompasu wskazuje północ?','czerwona',['niebieska','obie naraz','żadna'],'Czerwona końcówka (czasem z grotem) pokazuje północ, a niebieska południe.'),
 D(2,()=>{const s=sides(0);const k=P([['za plecami (od strony grzbietu)','tyl'],['po prawej stronie','prawa'],['po lewej stronie','lewa']]);return{q:`Kot Darwin siedzi pyszczkiem na północ. Jaki kierunek ma <b>${k[0]}</b>?`,ok:s[k[1]],bad:DIRS.filter(d=>d!==s[k[1]]),expl:'Twarzą na północ: od grzbietu południe, po prawej wschód, po lewej zachód.'}}),
 Ord(2,'Ułóż kroki korzystania z kompasu.',['Połóż kompas płasko na poziomym podłożu.','Poczekaj, aż igła przestanie się obracać.','Obróć kompas, aż czerwona igła stanie przy literze N.'],'Najpierw kompas płasko, potem czekasz na igłę, na końcu obracasz tarczę tak, by czerwona igła była przy N.'),
 O(2,'Dlaczego polecenie „skręć w lewo” bywa mylące?','Bo dla dwóch osób stojących naprzeciw siebie lewo to różne strony',['Bo nikt nie wie, gdzie jest lewo','Bo lewo zawsze oznacza zachód','Nie jest mylące'],'Dlatego wprowadzono stałe kierunki świata: północ, południe, wschód i zachód.'),
 O(2,'Z jakiego języka pochodzą oznaczenia N, S, E, W?','z angielskiego',['z polskiego','z łaciny','z niemieckiego'],'N – North, S – South, E – East, W – West.'),
 D(3,()=>{const f=R(1,3),s=sides(f);const k=P([['po prawej','prawa'],['po lewej','lewa'],['za plecami','tyl']]);return{q:`Stoisz twarzą na <b>${DIRS[f]}</b>. Jaki kierunek masz <b>${k[0]}</b>?`,ok:s[k[1]],bad:DIRS.filter(d=>d!==s[k[1]]),expl:`Twarzą na ${s.przed}: po prawej ${s.prawa}, po lewej ${s.lewa}, za plecami ${s.tyl}. Kierunki idą zgodnie z ruchem wskazówek zegara: północ, wschód, południe, zachód.`}}),
 O(3,'Niebieska część igły kompasu wskazuje:','południe',['północ','wschód','zachód'],'Czerwona igła wskazuje północ, więc niebieska, po przeciwnej stronie, wskazuje południe.'),
 O(3,'Aura położyła kompas na stole, ale tarcza jest obrócona: litera N nie stoi przy czerwonej igle. Gdzie jest północ?','Tam, gdzie wskazuje czerwona igła',['Tam, gdzie stoi litera N','Tam, gdzie wskazuje niebieska igła','Nie da się tego ustalić'],'Igła ustawia się sama i czerwona końcówka zawsze pokazuje północ. Tarczę trzeba dopiero obrócić tak, by litera N stanęła przy czerwonej igle.'),
 O(3,'Wyznaczasz kompasem północ na jednym końcu boiska, a potem na drugim. Co zauważysz?','Północ jest w tym samym kierunku w obu miejscach',['Na drugim końcu północ jest odwrotnie','Kompas przestaje działać','Północ zmienia się co kilka kroków'],'Kierunki świata są stałe. Nie zależą od tego, gdzie stoisz ani jak się obrócisz.'),
 O(3,'W Polsce w południe Słońce pokazuje, gdzie jest południe. W którą stronę zwrócony jest wtedy twój cień?','na północ',['na południe','na wschód','na zachód'],'Cień pada w stronę przeciwną do Słońca, więc wskazuje północ.')
],
roza:[
 D(1,()=>{const d=P(D8.filter(x=>x[0].length===2));return{q:`Co oznacza skrót <b>${d[0]}</b> na róży wiatrów?`,ok:d[1],bad:pickN(D8N.filter(x=>x!==d[1]),3),expl:`${d[0]} to ${d[1]}. Kierunki pośrednie łączą nazwy dwóch kierunków głównych.`}}),
 O(1,'Rysunek kierunków świata z kierunkami głównymi i pośrednimi to:','róża wiatrów',['kompas','wiatromierz','mapa'],'Róża wiatrów pokazuje 4 kierunki główne (N, E, S, W) i pośrednie (NE, SE, SW, NW).'),
 D(2,()=>{const i=P([1,3,5,7]);return{q:`Jaki kierunek leży między kierunkami <b>${D8N[i-1]}</b> a <b>${D8N[(i+1)%8]}</b>?`,ok:D8N[i],bad:pickN(D8N.filter(x=>x!==D8N[i]),3),expl:`Między nimi leży ${D8N[i]} (${D8[i][0]}).`}}),
 D(2,()=>{const d=P(D8);return{q:`Jaki skrót ma kierunek <b>${d[1]}</b>?`,ok:d[0],bad:pickN(D8.filter(x=>x!==d).map(x=>x[0]),3),expl:`${d[1][0].toUpperCase()+d[1].slice(1)} to ${d[0]}. Litery pochodzą z języka angielskiego.`}}),
 D(2,()=>{const t=P([['lipa','na wschód od grabu'],['klon','na zachód od grabu'],['dąb','na północ od grabu'],['buk','na południe od grabu']]);return{q:`Na planie grab rośnie w środku. Dąb jest na północ, buk na południe, klon po lewej (zachód), a lipa po prawej (wschód). Które drzewo rośnie <b>${t[1]}</b>?`,ok:t[0],bad:['dąb','buk','klon','lipa'].filter(x=>x!==t[0]),expl:'Na planie północ jest u góry, południe na dole, zachód po lewej, a wschód po prawej.'}}),
 D(3,()=>{const i=R(0,7);return{q:`Jaki kierunek jest dokładnie <b>przeciwny</b> do kierunku ${D8N[i]} (${D8[i][0]})?`,ok:D8N[(i+4)%8],bad:pickN(D8N.filter((_,k)=>k!==(i+4)%8&&k!==i),3),expl:`Naprzeciwko ${D8[i][0]} na róży wiatrów leży ${D8[(i+4)%8][0]}, czyli ${D8N[(i+4)%8]}.`}}),
 D(3,()=>{const s=R(0,3),n=R(1,3),end=DIRS[(s+n)%4];return{q:`Obchodzisz prostokątne boisko wzdłuż krawędzi. Zaczynasz, idąc na <b>${DIRS[s]}</b>. W którym kierunku idziesz po skręcie w prawo po raz <b>${['pierwszy','drugi','trzeci'][n-1]}</b>?`,ok:end,bad:DIRS.filter(d=>d!==end),expl:`Skręt w prawo to krok zgodnie z ruchem wskazówek zegara: północ → wschód → południe → zachód. Z kierunku ${DIRS[s]} po ${n} ${plural(n,'skręcie','skrętach','skrętach')} idziesz na ${end}.`}}),
 O(3,'Około południa stoisz plecami do Słońca, a trasa prowadzi na południowy zachód. W którą stronę idziesz?','Między południem a zachodem, czyli ukośnie do tyłu w lewo',['Prosto przed siebie','Ukośnie do przodu w prawo','Prosto w prawo'],'Przed tobą jest północ, za plecami południe, po lewej zachód. Południowy zachód leży między plecami a lewą ręką.')
],
kodeks:[
 SQ(1,'Jak zachowuje się ta osoba na wycieczce w lesie?',['dobrze','źle'],BEHAV,4,'Dobry gość lasu trzyma się grupy, jest cicho, nie niszczy roślin i grzybów, nie płoszy zwierząt i zabiera swoje śmieci.'),
 O(1,'Które trzy zasady tworzą kodeks młodego przyrodnika?','Zachowaj bezpieczeństwo, okaż szacunek przyrodzie, zabieraj śmieci ze sobą',['Biegaj, krzycz, zbieraj grzyby','Zrywaj kwiaty, karm zwierzęta, zostawiaj ślady','Chodź sam, idź na skróty, rozpal ognisko'],'Las, park i łąka to dom zwierząt, roślin i grzybów. Ty jesteś tam gościem.'),
 SQ(2,'Jak zachowuje się ta osoba na wycieczce w lesie?',['dobrze','źle'],BEHAV,6,'Dobry gość lasu trzyma się grupy, jest cicho, nie niszczy roślin i grzybów, nie płoszy zwierząt i zabiera swoje śmieci.'),
 O(2,'W ciepły jesienny dzień idziesz z klasą do lasu. Dlaczego krótkie spodenki to zły pomysł?','Bo odsłonięte nogi narażają na kleszcze, owady i parzące rośliny',['Bo w lesie zawsze pada śnieg','Bo są zbyt kolorowe','To dobry pomysł, bo jest ciepło'],'Do lasu zakłada się ubranie i buty zakrywające ciało.'),
 O(2,'W trawie siedzi zajączek i wygląda na opuszczonego. Co robisz?','Nie podchodzę i nie dotykam go, obserwuję z daleka',['Zabieram go do domu','Głaszczę go, żeby się nie bał','Karmię go kanapką'],'Nie zbliżaj się do zwierząt, nawet jeśli wydają się opuszczone. Matka zwykle jest w pobliżu.'),
 O(2,'Kolega namawia, żeby zejść ze szlaku i sprawdzić dziwną jaskinię. Co robisz?','Zostaję z grupą, a o jaskini mówię opiekunowi',['Idę z kolegą, ale szybko','Idę sam, żeby było ciszej','Wchodzę do jaskini z latarką w telefonie'],'Trzymaj się grupy i pozostawaj w zasięgu wzroku opiekuna.'),
 O(2,'Dlaczego klapki są niebezpieczne na leśnej ścieżce?','Łatwo potknąć się o korzenie i kamienie, a stopy nie są osłonięte',['Bo są za ciężkie','Bo płoszą ptaki','Nie są niebezpieczne'],'Patrz pod nogi i wkładaj wygodne buty zakrywające stopy.'),
 SQ(3,'Prawda czy fałsz?',['prawda','fałsz'],[['W lesie należy zachować ciszę, bo hałas płoszy i stresuje zwierzęta.',0],['Skórkę od banana wolno wyrzucić pod drzewo.',1],['Jagody można jeść prosto z krzaczka, bo w lesie jest czysto.',1],['W lesie wolno robić zdjęcia i filmy.',0],['W lesie wolno rozpalać ognisko w dowolnym miejscu.',1],['Wiele roślin i grzybów jest pod ochroną albo może być trujących.',0]],4,'Ciszę zachowujemy dla zwierząt. Żadnych śmieci nie zostawiamy, nawet skórki od banana. Nieumytych i nieznanych owoców nie jemy. Ognia w lesie nie rozpalamy.'),
 SQ(3,'Do której grupy kodeksu pasuje zasada?',['bezpieczeństwo','szacunek','nie śmieć'],RULES,5,listExpl),
 O(3,'Lumo chce wziąć do lasu głośnik i balony na „imprezę dla zwierząt”. Co się stanie, gdy balon pęknie i zostanie w lesie?','Zostanie śmieciem, który zwierzę może połknąć albo się w nim zaplątać',['Nic, balon szybko zniknie','Zwierzęta będą miały zabawkę','Balon nawiezie glebę'],'Nie zostawiaj śladów swojej obecności. Głośnik też jest złym pomysłem, bo hałas płoszy zwierzęta.')
],
smieci:[
 D(1,()=>{const t=P(TRASH);return{q:`Ile mniej więcej rozkłada się w przyrodzie: <b>${t[0]}</b>?`,ok:t[1],bad:pickN(TRASH.filter(x=>x!==t).map(x=>x[1]),3),expl:`${t[0][0].toUpperCase()+t[0].slice(1)}: ${t[1]}.`}}),
 O(1,'Który z tych śmieci rozkłada się najdłużej?','szklana butelka',['papier','guma do żucia','puszka aluminiowa'],'Szkło rozkłada się około 4000 lat.'),
 O(1,'Gdzie należy wyrzucać śmieci?','Tylko w wyznaczonych miejscach, do odpowiednich pojemników',['Pod drzewo, bo się rozłożą','Do strumienia','Gdziekolwiek, byle nikt nie widział'],'Segregowanie pozwala ponownie wykorzystać odzyskane materiały.'),
 D(2,()=>{const a=R(8,12);return{q:`${P(['Lumo','Franek','Kuba'])} ma ${a} lat i wyrzucił w lesie gumę do żucia. Ile lat będzie miał, gdy guma zniknie z lasu?`,ok:String(a+5),bad:[String(a+1),String(a+50),String(a)],expl:`Guma rozkłada się około 5 lat: ${a} + 5 = ${a+5}.`}}),
 O(2,'Aura ma 9 lat i zostawiła w lesie foliową torebkę. Czy torebka zniknie w ciągu jej życia, jeśli nikt jej nie sprzątnie?','Nie, bo torba foliowa rozkłada się 100–400 lat',['Tak, za rok','Tak, za 5 lat','Tak, jeśli będzie padać'],'Torebka przetrwa znacznie dłużej niż życie człowieka.'),
 O(2,'Dlaczego porzucona szklana butelka jest groźna dla zwierząt?','Owady i małe gryzonie wchodzą do środka, ale nie umieją się wydostać',['Bo jest za ciężka','Bo przyciąga burze','Nie jest groźna'],'Butelka to śmiertelna pułapka dla małych zwierząt.'),
 O(2,'Co zanieczyszczają śmieci w przyrodzie?','ziemię, wodę i powietrze',['tylko powietrze','tylko wodę','niczego nie zanieczyszczają'],'Śmieci sprawiają też, że okolica staje się nieuporządkowana i nieprzyjazna.'),
 {l:2,f:()=>{const s=sortedPick(TRASH_ORD,4);return Ord(2,'Ułóż od tego, co rozkłada się <b>najszybciej</b>, do tego, co najdłużej.',s,s.map(x=>`${x}: ${TRASH.find(t=>t[0]===x)[1]}`).join('; ')+'.').f()}},
 {l:3,f:()=>{const s=sortedPick(TRASH_ORD,5);return Ord(3,'Ułóż od tego, co rozkłada się <b>najszybciej</b>, do tego, co najdłużej.',s,s.map(x=>`${x}: ${TRASH.find(t=>t[0]===x)[1]}`).join('; ')+'.').f()}},
 O(3,'Dlaczego nie wolno wyrzucać śmieci w lesie? Wybierz najlepszy powód.','Bo latami zanieczyszczają środowisko i szkodzą zwierzętom',['Bo las jest prywatny','Bo śmieci szybko się rozkładają','Bo leśniczy da mandat, a poza tym nic się nie stanie'],'Nawet puszka leży w lesie 100–200 lat, a zwierzęta mogą się nią zranić albo w niej uwięznąć.')
],
wyprawa:[
 D(1,()=>{const i=R(0,5);return{q:`Który to etap przygotowań do wyprawy? <b>${PLAN_D[i]}</b>`,ok:PLAN[i],bad:pickN(PLAN.filter((_,k)=>k!==i),3),expl:`To etap ${i+1}: ${PLAN[i].toLowerCase()}.`}}),
 SQ(1,'Spakuj plecak na wyprawę do lasu.',['zabieram','zostawiam'],PACK,4,'Na wyprawę bierzesz mapę, kompas, apteczkę, wodę, przekąski, worek na śmieci i naładowany telefon. Głośnik, balony i klapki zostają w domu.'),
 O(1,'Po co przed wyjściem w teren sprawdza się prognozę pogody?','Żeby dobrać ubiór i nie dać się zaskoczyć burzy czy ulewie',['Żeby wiedzieć, ile kosztuje bilet','Żeby wybrać kolor plecaka','Nie trzeba jej sprawdzać'],'Sprawdzenie pogody to ostatni etap przed wyruszeniem, razem z naładowaniem telefonu.'),
 {l:2,f:()=>{const s=sortedPick(PLAN,4);return Ord(2,'Ułóż etapy przygotowań do wyprawy we właściwej kolejności.',s,'Kolejność: '+PLAN.join(' → ')+'.').f()}},
 SQ(2,'Spakuj plecak na wyprawę do lasu.',['zabieram','zostawiam'],PACK,6,'Na wyprawę bierzesz mapę, kompas, apteczkę, wodę, przekąski, worek na śmieci i naładowany telefon. Głośnik, balony i klapki zostają w domu.'),
 O(2,'Co sprawdzasz na etapie „poziom trudności”?','Po jakim terenie będziesz iść: płaskim, górzystym, przez las',['Ile kosztują przekąski','Jaką ocenę dostaniesz','Kto pójdzie pierwszy'],'Trudność trasy wpływa na czas wyprawy i potrzebny sprzęt.'),
 Ord(3,'Ułóż wszystkie etapy przygotowań do wyprawy.',PLAN,'Kolejność: '+PLAN.join(' → ')+'.'),
 O(3,'Na którym etapie przygotowań prosisz opiekunów, żeby ci towarzyszyli?','na ostatnim, tuż przed wyruszeniem',['na pierwszym, razem z celem','przy wyborze transportu','wcale, bo dzieci chodzą same'],'Ostatni etap: pogoda, naładowany telefon i ustalenie szczegółów z opiekunem.')
]};
B.zywe.push(O(3,'Automatyczna kosiarka sama jeździ po ogrodzie, „reaguje” na płot i „je” trawę. Czy jest organizmem?','Nie, bo nie rośnie, nie rozmnaża się i nie oddycha',['Tak, bo się porusza','Tak, bo je trawę','Tak, bo reaguje na płot'],'Organizm wykonuje wszystkie czynności życiowe. Kosiarka tylko ścina trawę, a nie odżywia się nią, i nie rozmnaża się.'));
B.zmysly.push(O(3,'Lumo widzi krzak z nieznanymi, apetycznymi czerwonymi jagodami. Co powinien zrobić?','Nie próbować ich ani nie dotykać, obejrzeć z bliska i zapytać opiekuna',['Spróbować jednej, żeby poznać smak','Zjeść, bo w lesie wszystko jest czyste','Zerwać całą garść na później'],'Nieznane rośliny mogą być trujące. Przy nieznanych obiektach nie używa się smaku, a dotyku tylko ostrożnie.'));
B.metoda.push(O(3,'Aura sprawdza, czy fasola potrzebuje światła do wzrostu i jak działa na nią woda z solą. Na ile pytań badawczych szuka odpowiedzi?','2',['1','3','4'],'Pytanie 1: czy fasola potrzebuje światła? Pytanie 2: jak wpływa na nią słona woda?'));
B.dosw.push(O(3,'Aura chce sprawdzić, jak słona woda wpływa na fasolę. Jak powinna ułożyć doświadczenie?','Dwie doniczki w tym samym świetle; jedną podlewa zwykłą wodą, drugą słoną',['Jedną doniczkę w ciemności ze słoną wodą, drugą na oknie ze zwykłą','Obie podlewa słoną wodą','Sadzi różne rośliny w różnej ziemi'],'Zmieniamy tylko jedną rzecz naraz. Ziemia, nasiona i światło muszą być takie same.'));
/* ================= DZIAŁ II: W terenie i najbliższym otoczeniu (str. 41–77) ================= */
const cap=s=>s[0].toUpperCase()+s.slice(1);
/* --- II.1 Rośliny naszej okolicy (s. 42–47) --- */
const FORMS=[['drzewo','pień i korona z gałęzi'],['krzew','brak pnia, liczne rozgałęzienia od ziemi'],['krzewinka','niski krzew o wysokości 50–60 cm'],['pnącze','wydłużone, elastyczne pędy, które płożą się albo wspinają na podpory'],['roślina zielna','miękka, zielona łodyga, która nie jest zdrewniała']];
const FN=FORMS.map(f=>f[0]);
const PFORM=[['dąb szypułkowy',0],['sosna zwyczajna',0],['lipa drobnolistna',0],['bez czarny',1],['jałowiec pospolity',1],['dzika róża',1],['borówka czarna',2],['bluszcz pospolity',3],['tasznik pospolity',4],['kocanka piaskowa',4],['koniczyna biała',4],['mniszek lekarski',4]];
const LEAF=[['dąb szypułkowy',0],['lipa drobnolistna',0],['bez czarny',0],['dzika róża',0],['sosna zwyczajna',1],['jałowiec pospolity',1],['świerk',1]];
const SEEDP=[['mech',0],['paproć',0],['skrzyp',0],['dąb szypułkowy',1],['sosna zwyczajna',1],['mniszek lekarski',1],['lipa drobnolistna',1],['dzika róża',1],['koniczyna biała',1],['tasznik pospolity',1]];
const WOODY=[['Ma twardy, zdrewniały pień i gałęzie pokryte korą.',0],['Dobrze znosi silne mrozy i długi brak wody.',0],['Rośnie przez wiele lat i co roku jest większa.',0],['Ma miękką, zieloną łodygę.',1],['Jej część nad ziemią zwykle obumiera w zimie.',1],['Na wiosnę odradza się z korzeni lub cebulek.',1]];
/* --- II.2 Zwierzęta naszej okolicy (s. 48–55) --- */
const TRACK=[['pióro','ptak'],['pajęczyna','pająk'],['mrowisko','mrówki'],['nora w ziemi','lis lub borsuk'],['obgryziona szyszka','wiewiórka'],['dziura w liściu','gąsienica'],['pusta muszla','ślimak']];
const TRN=TRACK.map(t=>t[1]);
const INV=[['owady','6 nóg, czułki i zwykle skrzydła; ciało z 3 części: głowa, tułów, odwłok'],['pajęczaki','8 nóg; ciało z 2 części: głowotułów i odwłok'],['mięczaki','miękkie ciało, nagie albo osłonięte muszlą']];
const INVN=INV.map(x=>x[0]);
const INVA=[['pszczoła miodna',0],['mrówka rudnica',0],['mucha domowa',0],['paź królowej',0],['kowal bezskrzydły',0],['krzyżak ogrodowy',1],['tygrzyk paskowany',1],['kleszcz pospolity',1],['sieciarz jaskiniowy',1],['ślimak winniczek',2],['wstężyk ogrodowy',2],['ślinik wielki',2],['szczeżuja pospolita',2]];
const VERT=[['ryby','żyją w wodzie, mają łuski i płetwy'],['płazy','żyją w wodzie i na lądzie, mają wilgotną skórę'],['gady','żyją głównie na lądzie, mają suchą skórę pokrytą łuskami lub tarczkami'],['ptaki','mają ciało pokryte piórami, skrzydła i dziób'],['ssaki','zwykle mają sierść lub futro i karmią młode mlekiem']];
const VN=VERT.map(x=>x[0]);
const VERTA=[['karaś pospolity',0],['żaba wodna',1],['żaba trawna',1],['ropucha szara',1],['jaszczurka żyworodna',2],['żmija zygzakowata',2],['zaskroniec zwyczajny',2],['sikora bogatka',3],['jaskółka dymówka',3],['wróbel domowy',3],['bocian biały',3],['lis pospolity',4],['jeż europejski',4],['wiewiórka pospolita',4],['zając szarak',4],['jeleń szlachetny',4]];
const BK=[['dżdżownica ziemna',0],['krzyżak ogrodowy',0],['ślimak winniczek',0],['pszczoła miodna',0],['kowal bezskrzydły',0],['żaba wodna',1],['wiewiórka pospolita',1],['wróbel domowy',1],['karaś pospolity',1],['jaszczurka żyworodna',1]];
const ATLAS=[['krzyżak ogrodowy','pajęczak, który tka sieci o regularnym, kolistym układzie'],['kowal bezskrzydły','czerwony owad z czarnym wzorem, żyje w dużych grupach u podnóża drzew'],['ślimak winniczek','mięczak ze spiralną muszlą, wydziela śluz, żeby nie poranić się o podłoże'],['dżdżownica ziemna','spulchnia ziemię, dzięki czemu rośliny lepiej rosną'],['jaskółka dymówka','ptak z wydłużonymi końcówkami ogona, lepi gniazda z błota i siana na budynkach'],['mazurek','ptak z brązową czapeczką i czarną plamką na policzku'],['wiewiórka pospolita','ssak, który buduje gniazda z gałązek na drzewach i chętnie zasiedla dziuple'],['jeż europejski','ssak, który żywi się owadami i dżdżownicami'],['żaba trawna','płaz, który zjada głównie pająki, dżdżownice i owady']];
const ATN=ATLAS.map(a=>a[0]);
/* --- II.3 Grzyby (s. 56–61) --- */
const FUNGI=[['trufla letnia',0],['siedzuń sosnowy',0],['lakówka ametystowa',0],['czubajka kania',0],['opieńka miodowa',0],['koźlarz pomarańczowożółty',0],['pieprznik jadalny',0],['maślak żółty',0],['koźlarz czarnobrązowy',0],['czarka szkarłatna',1],['muchomor czerwony',2],['tęgoskór cytrynowy',2],['krwistoborowik szatański',2],['muchomor jadowity',2],['muchomor zielonawy',2]];
const FCAT=['jadalny','niejadalny','trujący'];
const FPROT=['smardz jadalny','gwiazdosz brodawkowy','buławka pałeczkowata','piestrzenica kasztanowata'];
const USEF=[['drożdże','pieczenie chleba i ciast'],['grzyby pleśniowe','produkcja niektórych serów'],['pędzlak','produkcja antybiotyków, np. penicyliny'],['grzyby leśne i uprawiane','składnik potraw w kuchni']];
const FFACT=[['Grzyby kapeluszowe mają rurki lub blaszki na spodzie kapelusza.',0],['Grzybnia składa się ze strzępek.',0],['Niektóre gatunki grzybów są pod ochroną.',0],['Grzyby nie wytwarzają kwiatów ani nasion.',0],['Owocnik grzyba kapeluszowego ma kapelusz i trzon.',0],['Grzyby kapeluszowe są ładniejsze od innych rodzajów grzybów.',1],['Grzyby to tajemnicze organizmy.',1],['Trujące grzyby nie powinny istnieć w przyrodzie.',1],['Kania jest najsmaczniejszym grzybem.',1],['Grzybobranie to najfajniejsza jesienna zabawa.',1]];
/* --- II.4 Niebezpieczne rośliny, grzyby i zwierzęta (s. 62–69) --- */
const POIS=[['barszcz Sosnowskiego','do tej rośliny nie wolno nawet podchodzić – jej sok w słońcu powoduje silne oparzenia skóry'],['cis pospolity','prawie wszystkie części tej rośliny są silnie trujące'],['konwalia majowa','trujące są kwiaty, liście i owoce, a nawet woda w wazonie z tą rośliną'],['śnieguliczka biała','zjedzenie jej białych, kulistych owoców powoduje silne bóle brzucha'],['pokrzyk wilcza jagoda','jej owoce zawierają truciznę – niebezpieczne jest zjedzenie nawet kilku']];
const PON=POIS.map(p=>p[0]);
const VENOM=[['żmija zygzakowata',0],['sieciarz jaskiniowy',0],['pszczoła miodna',0],['osa pospolita',0],['ropucha szara',1],['salamandra plamista',1]];
const DANGER=[['sieciarz jaskiniowy','jeden z najbardziej jadowitych pająków w Polsce; mieszka w ciemnych, wilgotnych miejscach, np. w piwnicach'],['ropucha szara','ma truciznę w skórze – po dotknięciu trzeba szybko umyć ręce'],['salamandra plamista','jej żółto-czarne plamy ostrzegają: „Jestem trująca!”'],['pszczoła miodna','owad pokryty meszkiem; żądli tylko w obronie ula, a jej żądło z haczykami zostaje w skórze'],['osa pospolita','gładki owad w jaskrawe pasy; przyciąga ją jedzenie i może żądlić wiele razy'],['żmija zygzakowata','jadowity wąż z ciemnym zygzakiem wzdłuż grzbietu']];
const DGN=DANGER.map(d=>d[0]);
const AID=[['Umyj miejsce wodą z mydłem.',0],['Przyłóż zimny okład z lodu.',0],['Przy problemach z oddychaniem natychmiast dzwoń po pogotowie.',0],['Natychmiast wezwij pomoc medyczną.',1],['Połóż poszkodowanego.',1],['Trzymaj kończynę nieruchomo, poniżej poziomu serca.',1],['Załóż jałowy opatrunek, nie za ciasno.',1],['Przemyj skórę zimną wodą z mydłem.',2],['Chroń odsłoniętą skórę przed słońcem.',2],['Przy pęcherzach na skórze idź do lekarza.',2]];
const KODEKS=[['Wyruszam na grzyby z dorosłym, który się na nich zna.',0],['Zbieram tylko grzyby z rurkami pod kapeluszem.',0],['Przed zerwaniem lekko stukam w kapelusz.',0],['Delikatnie wykręcam grzyba z ziemi.',0],['Noszę grzyby w przewiewnym koszyku.',0],['Ucinam grzyba nożem tuż przy ziemi.',1],['Wkładam grzyby do foliowej torby.',1],['Zbieram każdego grzyba, który ładnie wygląda.',1],['Idę na grzyby sam, bez dorosłych.',1],['Zbieram grzyby z blaszkami, bo jest ich więcej.',1]];
/* --- II.5 Skały (s. 70–75) --- */
const ROCKS=[
 {n:'piasek',typ:'osadowa',sp:'sypka',z:'z rozpadu innych skał',w:'różnokolorowe drobne ziarenka (0,1–2 mm)',g:'w glebie, na plażach i w korytach rzek w całej Polsce',u:'do wyrobu szkła, cementu i betonu'},
 {n:'glina',typ:'osadowa',sp:'zwięzła',z:'z rozpadu innych skał',w:'brązowa, czerwona lub żółta mieszanina pyłu, piasku, żwiru i głazów',g:'pod glebą pól i lasów liściastych w całej Polsce',u:'do wyrobu naczyń, rzeźb, dachówek i cegieł'},
 {n:'węgiel kamienny',typ:'osadowa',sp:'zwięzła',z:'ze szczątków roślin, które miliony lat temu osadziły się na terenach podmokłych',w:'czarny, błyszczący, czasem z odciśniętymi kształtami roślin',g:'głęboko pod ziemią, np. na Wyżynie Śląskiej',u:'jako paliwo, bo łatwo się spala'},
 {n:'wapień',typ:'osadowa',sp:'lita',z:'miliony lat temu na dnach mórz, ze szczątków zwierząt morskich',w:'biały, beżowy, szary lub żółtawy, czasem z odciśniętymi muszlami',g:'na wyżynach i w górach, np. w Jurze Krakowsko-Częstochowskiej',u:'do produkcji cementu i betonu'},
 {n:'marmur',typ:'przeobrażona',sp:'lita',z:'z wapieni pod wpływem temperatury i nacisku',w:'z wzorami jak żyłki, najczęściej biały lub szary',g:'głównie w Sudetach, np. koło Kłodzka',u:'do tworzenia rzeźb'},
 {n:'granit',typ:'magmowa',sp:'lita',z:'z magmy we wnętrzu Ziemi',w:'z wyraźnie widocznymi wielobarwnymi minerałami',g:'w wysokich górach, np. w Tatrach',u:'do blatów kuchennych, schodów, posadzek i kostki brukowej'}
];
const RN=ROCKS.map(r=>r.n);
const RTYPES=[['magmowe','powstały z magmy, czyli gorącego, płynnego materiału z wnętrza Ziemi'],['osadowe','powstały z odłożonych szczątków organizmów lub materiału niesionego przez wodę lub wiatr'],['przeobrażone','uformowały się w głębi Ziemi z innych skał pod wpływem ogromnej temperatury albo nacisku']];
const RTN=RTYPES.map(r=>r[0]);
const RSP=[['sypkie','minerały nie są ze sobą połączone, skałę można przesypywać w dłoniach'],['zwięzłe','minerały są połączone niezbyt trwale, skała kruszy się albo mięknie pod wpływem wody'],['lite','minerały są połączone tak mocno, że trudno skruszyć skałę nawet młotkiem']];
const RSPN=RSP.map(r=>r[0]);
const ROCK_ST=['Narysuj tabelę badacza.','Ponumeruj markerem okazy skał.','Oceń kolor skały.','Sprawdź młotkiem, czy skała jest sypka, czy w jednym kawałku.','Zrób rysę gwoździem, aby ocenić twardość.','Zanurz skałę w wodzie i obserwuj zmiany.','Zapisz inne spostrzeżenia, np. zapach albo ślady na dłoniach.'];
const ROCK_TF=[['Skały mogą występować w wielu kolorach.',0],['Skały składają się z minerałów.',0],['Większość skał powstała miliony lat temu.',0],['Skały znajdziemy w głębi Ziemi i na jej powierzchni.',0],['Skały zawsze są twarde i zwarte.',1],['Skały można odnaleźć tylko pod powierzchnią Ziemi.',1],['Woda nie ma wpływu na skały.',1],['Wszystkie skały powstają w wyniku dużego nacisku we wnętrzu Ziemi.',1]];
/* --- II.6 Krajobraz (s. 76–77) --- */
const KCARD=[['Wygląd terenu','Teren jest płaski, w oddali widać niewielkie wzniesienia.'],['Roślinność i zwierzęta','Rosną tu drzewa liściaste, na stawie pływają kaczki.'],['Wody','Pod mostem przepływa rzeka.'],['Wytwory człowieka','Stoją tu kamienice, lampy uliczne i bloki mieszkalne.'],['Na niebie','Nie pada deszcz, chmur jest niewiele.']];
const KCN=KCARD.map(k=>k[0]);
const KEL=[['wzniesienie',0],['rzeka',0],['jezioro',0],['chmury',0],['skały',0],['dolina',0],['drzewa liściaste',1],['łąka z kwiatami',1],['ptaki',1],['las sosnowy',1],['sarny',1],['bloki mieszkalne',2],['most',2],['droga',2],['pole uprawne',2],['lampy uliczne',2],['zakład przemysłowy',2]];
const KELC=['przyroda nieożywiona','przyroda ożywiona','wytwór człowieka'];

Object.assign(B,{
bioroz:[
 O(1,'Bioróżnorodność to:','występowanie wielu gatunków roślin, zwierząt i grzybów na jednym obszarze',['występowanie tylko jednego gatunku rośliny na danym terenie','liczba drzew w parku','różne kolory kwiatów na jednej łące'],'Bioróżnorodność to różnorodność biologiczna – wiele różnych gatunków w jednym miejscu.'),
 O(1,'Które środowisko jest zdrowsze i bardziej odporne na susze i powodzie?','to, w którym żyje więcej gatunków',['to, w którym rośnie tylko jeden gatunek','to, w którym nie ma zwierząt','to, w którym nie ma grzybów'],'Im więcej gatunków, tym środowisko jest zdrowsze i bardziej odporne na negatywne zjawiska.'),
 O(2,'Po czym poznasz, że w parku panuje bioróżnorodność?','Słychać śpiew ptaków, na kwiatach są pszczoły, a w stawie żaby',['Rośnie tam tylko trawa','Wszystkie drzewa są tego samego gatunku','Jest tam dużo ławek i latarni'],'Wiele różnych gatunków roślin i zwierząt w jednym miejscu to bioróżnorodność.'),
 O(2,'Bioróżnorodność jest wtedy, gdy na danym terenie rośnie tylko jeden gatunek rośliny. Prawda czy fałsz?','Fałsz',['Prawda','Prawda, ale tylko w lesie','Nie da się tego ocenić'],'Bioróżnorodność oznacza wiele gatunków roślin, zwierząt i grzybów na jednym obszarze.'),
 O(2,'Według czego można porządkować rośliny, jak zbiory w pudełku skarbów?','według budowy i sposobu rozmnażania',['według koloru doniczki','według ceny w sklepie','według tego, które lubimy'],'Rośliny dzieli się na grupy według tego, jak są zbudowane, i według tego, jak się rozmnażają.'),
 O(3,'Na jednym polu rośnie tylko kukurydza, a na sąsiedniej łące dziesiątki gatunków roślin. Gdzie skutki suszy będą mniejsze?','na łące, bo jest tam większa bioróżnorodność',['na polu kukurydzy, bo jest równiej','tak samo w obu miejscach','na polu, bo rośliny są większe'],'Środowisko z wieloma gatunkami jest bardziej odporne na susze i powodzie.'),
 O(3,'Czego dowiedzieliśmy się z wyprawy po okazy do pudełka skarbów?','Na jednym terenie rośnie wiele różnych roślin',['W okolicy rośnie tylko jeden gatunek','Wszystkie rośliny mają igły','Rośliny nie mają żadnych części'],'Zebrane okazy były różnorodne: liście, szyszki, igły, kwiaty, nasiona, kawałki kory.'),
 O(3,'Na wyprawie po okazy do pudełka skarbów co najlepiej zbierać?','to, co leży już na ziemi',['całe rośliny z korzeniami','jak najwięcej kwiatów z jednej rośliny','gałęzie odłamane z drzew'],'Nie wolno niszczyć przyrody. Można wziąć tylko część rośliny, najlepiej to, co leży na ziemi.')
],
drzew:[
 D(1,()=>{const f=P(FORMS);return{q:`Jaka to grupa roślin? <b>${cap(f[1])}.</b>`,ok:f[0],bad:pickN(FN.filter(x=>x!==f[0]),3),expl:`${cap(f[0])}: ${f[1]}.`}}),
 D(1,()=>{const p=P(PFORM);return{q:`Do jakiej grupy należy <b>${p[0]}</b>?`,ok:FN[p[1]],bad:pickN(FN.filter((_,i)=>i!==p[1]),3),expl:`${cap(p[0])} to ${FN[p[1]]}: ${FORMS[p[1]][1]}.`}}),
 SQ(1,'Roślina drzewiasta czy zielna?',['drzewiasta','zielna'],PFORM.map(p=>[p[0],p[1]<4?0:1]),4,'Drzewa, krzewy, krzewinki i niektóre pnącza to rośliny drzewiaste. Tasznik, kocanka, koniczyna i mniszek to rośliny zielne.'),
 SQ(2,'Która cecha pasuje do jakiej rośliny?',['drzewiasta','zielna'],WOODY,4,'Drzewiaste mają twarde, zdrewniałe części pokryte korą i rosną przez wiele lat. Zielne mają miękką łodygę, która zwykle obumiera w zimie.'),
 SQ(2,'Przyporządkuj rośliny do grup.',FN.slice(0,4),PFORM.filter(p=>p[1]<4),5,listExpl),
 O(2,'Czym różni się krzew od drzewa?','Krzew nie ma pnia, rozgałęzia się już od ziemi',['Krzew jest zawsze wyższy od drzewa','Krzew nie ma liści','Krzew ma miękką, zieloną łodygę'],'Drzewo ma pień i koronę z gałęzi, a krzew ma liczne rozgałęzienia od samej ziemi.'),
 O(2,'Co się dzieje zimą z wieloletnią rośliną zielną?','Jej część nad ziemią zamiera, a na wiosnę odradza się z korzeni lub cebulek',['Rośnie dalej tak samo jak latem','Zamienia się w krzew','Zrzuca igły'],'Gatunki jednoroczne giną, a wieloletnie zamierają i odradzają się na wiosnę.'),
 O(3,'Dlaczego rośliny drzewiaste dobrze znoszą silne mrozy i brak wody?','Bo mają twarde, zdrewniałe części chronione warstwą kory',['Bo mają miękkie, zielone łodygi','Bo co roku obumierają','Bo nie mają korzeni'],'Taka budowa pozwala im rosnąć przez wiele lat i co roku być coraz większymi.'),
 SQ(3,'Przyporządkuj rośliny do grup.',FN,PFORM,6,listExpl),
 O(3,'Borówka czarna ma około 50 cm wysokości i zdrewniałe łodyżki. To:','krzewinka',['drzewo','pnącze','roślina zielna'],'Krzewinki to niskie krzewy o wysokości 50–60 cm.')
],
iglaste:[
 SQ(1,'Liściasta czy iglasta?',['liściasta','iglasta'],LEAF,4,listExpl),
 O(1,'Rośliny iglaste mają liście w postaci:','igieł',['płaskich blaszek','kolców','kwiatów'],'Sosna i jałowiec mają liście w postaci igieł.'),
 O(2,'Czym różnią się rośliny liściaste od iglastych?','Liściaste mają płaskie liście opadające na zimę, iglaste mają igły, które zwykle zostają',['Liściaste nie mają liści','Iglaste zrzucają igły każdego dnia','Niczym się nie różnią'],'U większości gatunków iglastych igły nie opadają na zimę.'),
 O(2,'Sosna jest rośliną iglastą, a jej liście mają kształt igieł. Prawda czy fałsz?','Prawda',['Fałsz','Fałsz, bo sosna jest liściasta','Fałsz, bo sosna nie ma liści'],'Sosna zwyczajna to drzewo iglaste.'),
 D(2,()=>{const k=R(0,1);return{q:`Który z tych krzewów jest <b>${k?'iglasty':'liściasty'}</b>?`,ok:k?'jałowiec pospolity':'bez czarny',bad:k?['bez czarny','dzika róża','borówka czarna']:['jałowiec pospolity','sosna zwyczajna','świerk'],expl:'Bez czarny to krzew liściasty, a jałowiec pospolity to krzew iglasty.'}}),
 SQ(3,'Liściasta czy iglasta?',['liściasta','iglasta'],LEAF,6,listExpl),
 O(3,'Co zwykle rośnie na roślinach iglastych, oprócz igieł?','szyszki',['kasztany','żołędzie','kwiaty chabru'],'Niektóre drzewa i krzewy mają szyszki i igły, a inne płaskie liście, kwiaty i owoce.')
],
zarod:[
 SQ(1,'Roślina zarodnikowa czy nasienna?',['zarodnikowa','nasienna'],SEEDP,4,'Mchy, paprocie i skrzypy rozmnażają się przez zarodniki. Pozostałe rośliny wytwarzają nasiona.'),
 O(1,'Które rośliny w twojej okolicy są zarodnikowe?','mchy, paprocie i skrzypy',['dęby, sosny i lipy','mniszki i koniczyny','róże i bzy'],'Rośliny zarodnikowe rozsiewają miliony zarodników, które wiatr roznosi daleko.'),
 O(1,'Gdzie paproć ma zarodniki?','zwykle na spodniej stronie liści',['w kwiatach','w szyszkach','w korzeniach'],'Paprocie mają duże liście, a zarodniki ukryte zwykle na ich spodzie.'),
 O(2,'Jakie miejsca zwykle lubią rośliny zarodnikowe?','wilgotne i zacienione',['suche i słoneczne','tylko piaszczyste plaże','tylko szczyty gór'],'Mchy, paprocie i skrzypy lubią wilgoć i cień.'),
 O(2,'Paproć ma kolorowe kwiaty, które kwitną raz w roku. Prawda czy fałsz?','Fałsz',['Prawda','Prawda, ale tylko latem','Prawda, kwiaty są niebieskie'],'Paproć to roślina zarodnikowa – nie wytwarza kwiatów ani nasion.'),
 D(2,()=>{const x=P([['Skrzyp','wygląda jak mała choinka złożona z członów; zarodniki ma na szczytach pędów'],['Mech','tworzy poduszki na kamieniach, glebie i korze drzew; zarodniki ma na końcach bezlistnych łodyżek'],['Paproć','ma duże liście, a zarodniki zwykle na ich spodniej stronie']]);return{q:`Jaka to roślina? <b>${x[1]}</b>.`,ok:x[0].toLowerCase(),bad:pickN(['skrzyp','mech','paproć','mniszek lekarski','sosna zwyczajna'].filter(y=>y!==x[0].toLowerCase()),3),expl:`${x[0]} ${x[1]}.`}}),
 O(2,'Która grupa roślin jest najliczniejsza?','rośliny nasienne',['rośliny zarodnikowe','mchy','skrzypy'],'Rośliny nasienne wytwarzają kwiaty i nasiona. Należą do nich wszystkie drzewa, krzewy i rośliny zielne oprócz mchów, skrzypów i paproci.'),
 O(3,'Kot Darwin znalazł roślinę z miękką zieloną łodygą. Latem ma żółte kwiaty, które zmieniają się w białe „dmuchawce” z nasionami. Jaka to roślina?','roślina zielna i nasienna',['drzewo i roślina zarodnikowa','krzew i roślina nasienna','roślina zielna i zarodnikowa'],'To mniszek lekarski. Miękka zielona łodyga – roślina zielna; ma kwiaty i nasiona – roślina nasienna.'),
 SQ(3,'Roślina zarodnikowa czy nasienna?',['zarodnikowa','nasienna'],SEEDP,6,'Mchy, paprocie i skrzypy rozmnażają się przez zarodniki. Pozostałe rośliny wytwarzają nasiona.'),
 O(3,'Paprocie setki milionów lat temu były wielkie jak drzewa. Jak nazywa się czarna skała, która powstała z ich szczątków?','węgiel kamienny',['granit','marmur','piasek'],'Węgiel kamienny powstał ze szczątków roślin, które miliony lat temu osadziły się na terenach podmokłych.')
],
slady:[
 D(1,()=>{const t=P(TRACK);return{q:`Jakie zwierzę mogło zostawić ten ślad: <b>${t[0]}</b>?`,ok:t[1],bad:pickN(TRN.filter(x=>x!==t[1]),3),expl:`${cap(t[0])} to ślad, który zostawia ${t[1]}.`}}),
 O(1,'Trop to:','odcisk kończyn zwierzęcia w podłożu, np. w ziemi lub śniegu',['pióro zgubione przez ptaka','nora w ziemi','ścieżka w lesie wyznaczona przez człowieka'],'Czasem tylko dzięki tropom dowiadujemy się, że w okolicy żyją jakieś zwierzęta.'),
 O(2,'Stoisz obok sosny. Na ziemi leży dużo łusek z szyszek i ogryzione szyszki, a na pniu widać rysy od pazurków. Kto zostawił te ślady?','wiewiórka pospolita',['dzik euroazjatycki','bocian biały','jeż europejski'],'Wiewiórka zjada nasiona z szyszek i wspina się po pniach drzew.'),
 O(2,'Dziura w liściu może być dowodem:','żerowania gąsienicy',['przelotu ptaka','deszczu','wiatru'],'Gąsienice zjadają liście, zostawiając w nich dziury.'),
 SQ(2,'Co mówi ślad o zwierzęciu?',['część ciała','pożywienie','dom'],[['pióro',0],['pusta muszla',0],['obgryziona szyszka',1],['dziura w liściu',1],['mrowisko',2],['nora w ziemi',2],['pajęczyna',1]],4,'Pióro i muszla to części ciała zwierząt. Obgryziona szyszka i dziura w liściu to ślady posiłku, pajęczyna to pułapka na pożywienie. Mrowisko i nora to domy.'),
 O(2,'Jak zachować się podczas szukania śladów zwierząt?','Zachować spokój, nie płoszyć i nie dotykać zwierząt',['Głośno wołać zwierzęta','Rozkopywać nory','Zabierać jaja z gniazd'],'Jesteś gościem w domu przyrody.'),
 O(3,'Do czego badacze wykorzystują tropienie zwierząt?','Do ochrony przyrody: ustalają trasy wędrówek, siedliska i zachowania zwierząt',['Do polowania na rzadkie gatunki','Do łapania zwierząt do domu','Tropienie do niczego się nie przydaje'],'Umiejętność tropienia przydaje się też w obserwacji natury i w sztuce przetrwania (survivalu).'),
 D(3,()=>{const t=pickN(TRACK,3);return{q:`W lesie znalazłeś: ${t.map(x=>x[0]).join(', ')}. Który wniosek jest prawidłowy?`,ok:'W okolicy żyje wiele różnych zwierząt',bad:['W okolicy żyje tylko jeden gatunek zwierzęcia','Te ślady zostawił człowiek','W lesie nie ma żadnych zwierząt'],expl:`Każdy ślad zostawiło inne zwierzę: ${t.map(x=>x[0]+' – '+x[1]).join(', ')}.`}})
],
bezkr:[
 D(1,()=>{const g=P(INV);return{q:`Jaka to grupa bezkręgowców? <b>${cap(g[1])}.</b>`,ok:g[0],bad:pickN(INVN.filter(x=>x!==g[0]),2).concat(['ssaki']),expl:`${cap(g[0])}: ${g[1]}.`}}),
 SQ(1,'Owad, pajęczak czy mięczak?',INVN,INVA,4,listExpl),
 O(1,'Ile nóg ma owad?','6',['8','4','10'],'Owady mają 6 nóg, a pajęczaki 8.'),
 O(1,'Ile nóg ma pająk?','8',['6','4','10'],'Pająki to pajęczaki – mają 8 nóg.'),
 O(2,'Bezkręgowce to zwierzęta, które:','nie mają sztywnego szkieletu wewnętrznego',['mają kręgosłup','mają pióra','karmią młode mlekiem'],'Często chroni je twardy pancerz (szkielet zewnętrzny), a ślimak ma muszlę.'),
 O(2,'Kot Darwin znalazł zwierzę, które ma 8 nóg i tka sieci. Mówi, że to owad, bo jest małe. Czy ma rację?','Nie, to pajęczak, bo ma 8 nóg; owady mają 6',['Tak, każde małe zwierzę to owad','Tak, bo tka sieci','Nie, to mięczak'],'O przynależności decyduje budowa ciała, a nie wielkość.'),
 O(2,'Z ilu części składa się ciało owada?','z 3: głowy, tułowia i odwłoka',['z 2: głowotułowia i odwłoka','z 1 części','z 5 części'],'Pajęczaki mają ciało z 2 części: głowotułowia i odwłoka.'),
 D(2,()=>{const a=P(INVA);return{q:`Do której grupy należy <b>${a[0]}</b>?`,ok:INVN[a[1]],bad:INVN.filter((_,i)=>i!==a[1]).concat(['płazy']),expl:`${cap(a[0])} to ${INVN[a[1]]}: ${INV[a[1]][1]}.`}}),
 SQ(3,'Owad, pajęczak czy mięczak?',INVN,INVA,6,listExpl),
 O(3,'Kleszcz pospolity to:','pajęczak',['owad','mięczak','płaz'],'Kleszcz ma 8 nóg, więc należy do pajęczaków.')
],
kreg:[
 D(1,()=>{const v=P(VERT);return{q:`Jaka to grupa kręgowców? <b>${cap(v[1])}.</b>`,ok:v[0],bad:pickN(VN.filter(x=>x!==v[0]),3),expl:`${cap(v[0])} ${v[1]}.`}}),
 O(1,'Kręgowce to zwierzęta, które mają:','sztywny szkielet wewnętrzny z kręgosłupem i czaszką',['tylko muszlę','tylko pancerz na zewnątrz','miękkie ciało bez kości'],'Do kręgowców należą ryby, płazy, gady, ptaki i ssaki.'),
 SQ(1,'Bezkręgowiec czy kręgowiec?',['bezkręgowiec','kręgowiec'],BK,4,listExpl),
 SQ(2,'Do której grupy kręgowców należy zwierzę?',VN,VERTA,5,listExpl),
 D(2,()=>{const a=P(VERTA);return{q:`Do której grupy kręgowców należy <b>${a[0]}</b>?`,ok:VN[a[1]],bad:pickN(VN.filter((_,i)=>i!==a[1]),3),expl:`${cap(a[0])} – ${VN[a[1]]}: ${VERT[a[1]][1]}.`}}),
 D(2,()=>{const x=P([['człowiek','ssaki'],['pies','ssaki'],['jaszczurka','gady']]);return{q:`Do której grupy kręgowców zaliczysz: <b>${x[0]}</b>?`,ok:x[1],bad:pickN(VN.filter(v=>v!==x[1]),3),expl:'Człowiek i pies to ssaki (futro lub włosy, karmienie młodych mlekiem). Jaszczurka to gad (sucha skóra z łuskami).'}}),
 O(3,'Dlaczego wieloryb i słoń mogą urosnąć do dużych rozmiarów?','Bo ich ciało opiera się na sztywnym szkielecie wewnętrznym',['Bo nie mają kości','Bo mają muszlę','Bo żyją tylko w wodzie'],'Szkielet wewnętrzny z kręgosłupem podtrzymuje ciało kręgowca.'),
 O(3,'Wieloryb żyje w oceanie. Do której grupy należy?','ssaki',['ryby','płazy','gady'],'Istnieją też ssaki wodne, np. wieloryb i morświn. Karmią młode mlekiem.'),
 SQ(3,'Do której grupy kręgowców należy zwierzę?',VN,VERTA,7,listExpl)
],
atlas:[
 D(1,()=>{const a=P(ATLAS);return{q:`Które zwierzę to opis? <b>${cap(a[1])}.</b>`,ok:a[0],bad:pickN(ATN.filter(x=>x!==a[0]),3),expl:`${cap(a[0])} – ${a[1]}.`}}),
 O(1,'Mięczak, który może schować się w spiralnej muszli, np. podczas zagrożenia, to:','ślimak winniczek',['krzyżak ogrodowy','dżdżownica ziemna','kowal bezskrzydły'],'Ślimak winniczek nosi na grzbiecie spiralną muszlę.'),
 O(1,'Ssak, który buduje gniazda z gałązek na drzewach, to:','wiewiórka pospolita',['jeż europejski','jaskółka dymówka','żaba trawna'],'Wiewiórka chętnie zasiedla też dziuple.'),
 O(2,'Pajęczak, który tka sieci o regularnym układzie, to:','krzyżak ogrodowy',['kowal bezskrzydły','mrówka rudnica','ślimak winniczek'],'Krzyżak tka koliste sieci o regularnym układzie.'),
 O(2,'Dlaczego dżdżownice są pożyteczne?','Spulchniają ziemię, dzięki czemu rośliny lepiej rosną',['Zjadają szkodniki na drzewach','Zapylają kwiaty','Odstraszają drapieżniki'],'Dżdżownica to bezkręgowiec żyjący w glebie.'),
 D(2,()=>{const a=P(ATLAS);return{q:`Jakie zwierzę z twojej okolicy to: <b>${a[1]}</b>?`,ok:a[0],bad:pickN(ATN.filter(x=>x!==a[0]),3),expl:`${cap(a[0])} – ${a[1]}.`}}),
 O(3,'Po czym odróżnisz mazurka od innych wróbli?','po brązowej czapeczce i czarnej plamce na policzku',['po czerwonym brzuchu','po długim, rozwidlonym ogonie','po żółtym dziobie'],'Mazurek ma brązową czapeczkę i czarną plamkę na policzku.'),
 SQ(3,'Czym się żywi zwierzę?',['owady i dżdżownice','nasiona z szyszek'],[['jeż europejski',0],['żaba trawna',0],['wiewiórka pospolita',1]],3,'Jeż żywi się owadami i dżdżownicami, żaba trawna pająkami, dżdżownicami i owadami, a wiewiórka m.in. nasionami z szyszek.')
],
grzyby:[
 O(1,'Grzyby to:','odrębna grupa organizmów – ani rośliny, ani zwierzęta',['rośliny, bo rosną w ziemi','zwierzęta, bo się poruszają','elementy przyrody nieożywionej'],'Grzyby nie wytwarzają kwiatów ani nasion, tylko zarodniki.'),
 O(1,'Gdzie najczęściej rosną grzyby?','w miejscach wilgotnych i zacienionych',['na suchych pustyniach','tylko w wodzie','tylko na szczytach gór'],'Można je spotkać w leśnym podłożu, na drewnie czy pniach drzew.'),
 SQ(1,'Jadalny, niejadalny czy trujący?',FCAT,FUNGI,4,listExpl),
 O(2,'Jak odżywiają się grzyby?','Pobierają substancje z opadłych liści, drewna i szczątków zwierząt',['Łapią owady','Wytwarzają pożywienie dzięki światłu jak rośliny','Wcale się nie odżywiają'],'Dzięki temu rozkładają martwe organizmy, użyźniają glebę i „sprzątają” las.'),
 O(2,'Jak niektóre grzyby współpracują z drzewami?','Drzewo daje grzybowi pożywienie, a grzyb pomaga drzewu pobierać wodę z gleby',['Grzyb zjada korzenie drzewa','Grzyb osłania drzewo przed słońcem','Nie współpracują'],'Grzyby żyją we współpracy z korzeniami drzew.'),
 O(2,'Grzyby są roślinami, bo rosną w ziemi. Prawda czy fałsz?','Fałsz',['Prawda','Prawda, ale tylko kapeluszowe','Prawda, bo są zielone'],'Grzyby to odrębna grupa organizmów.'),
 O(2,'Czym różnią się grzyby niejadalne od trujących?','Niejadalne są niesmaczne, a trujące wywołują zatrucie lub śmierć',['Niczym','Niejadalne są zawsze czerwone','Trujące są zawsze najmniejsze'],'Dla ludzi część grzybów jest jadalna, część niejadalna, a część trująca.'),
 O(3,'Wyobraź sobie, że z lasów zniknęły wszystkie grzyby. Co by się stało?','Opadłe liście i drewno rozkładałyby się bardzo wolno, a gleba byłaby uboższa',['Las rósłby szybciej','Nic by się nie zmieniło','Zwierzęta miałyby więcej jedzenia'],'Grzyby uczestniczą w rozkładzie martwych organizmów i użyźniają glebę. Są też pokarmem dla ślimaków, jeleni i myszy.'),
 D(3,()=>{const f=P(FPROT);return{q:`Który z tych grzybów jest <b>pod ochroną</b>?`,ok:f,bad:['czubajka kania','opieńka miodowa','muchomor czerwony'],expl:`Smardz jadalny, gwiazdosz brodawkowy, buławka pałeczkowata i piestrzenica kasztanowata są chronione.`}}),
 SQ(3,'Jadalny, niejadalny czy trujący?',FCAT,FUNGI,6,listExpl),
 SQ(3,'Fakt czy opinia?',['fakt','opinia'],FFACT,5,'Fakty można sprawdzić i udowodnić. Opinie to oceny i odczucia: ładniejsze, tajemnicze, najfajniejsze.')
],
budgrz:[
 O(1,'Z jakich części składa się owocnik grzyba kapeluszowego?','z kapelusza i trzonu',['z korzenia i liści','z kwiatu i łodygi','z igieł i szyszek'],'To owocników szukają w lesie grzybiarze.'),
 O(1,'Do czego służy owocnik?','do rozsiewania zarodników',['do pobierania wody','do oddychania','do odstraszania zwierząt'],'Owocnik służy tylko do jednego celu – rozsiewania zarodników.'),
 O(1,'Cienkie nitki, z których zbudowany jest grzyb, to:','strzępki',['korzenie','włosy','igły'],'Strzępki ułożone w luźną sieć tworzą grzybnię.'),
 Ord(2,'Ułóż od najmniejszej części do całego owocnika.',['strzępki','grzybnia lub owocnik ze ściśle połączonych strzępek','kapelusz i trzon'],'Strzępki tworzą grzybnię, a ściśle połączone – owocnik z kapeluszem i trzonem.'),
 O(2,'Gdzie jest główna część grzyba?','ukryta w podłożu, np. w glebie lub drewnie – to grzybnia',['w kapeluszu','w trzonie','na liściach drzew'],'To, co zbierasz do koszyka, to tylko mała część grzyba.'),
 O(2,'Grzybnia to właściwe ciało grzyba ukryte w ziemi. Prawda czy fałsz?','Prawda',['Fałsz','Fałsz, to kapelusz','Fałsz, to trzon'],'Grzybnia może żyć pod ziemią setki lat i zajmować ogromny obszar.'),
 O(2,'Kapelusz pieczarki położono blaszkami na białej kartce i przykryto szklanką. Co pojawiło się rano na kartce?','ciemny wzór z zarodników, jak promienie słońca',['kropla wody','nic','zielona pleśń'],'Spomiędzy blaszek wydostały się zarodniki i zabarwiły papier.'),
 O(3,'Co nazywamy „leśnym internetem”?','komunikację grzybów przez grzybnię za pomocą substancji chemicznych i impulsów elektrycznych',['sieć pajęczą','zasięg telefonu w lesie','drogi leśne'],'Grzyby „rozmawiają” ze sobą i z roślinami o zagrożeniach, szkodnikach i pożywieniu.'),
 SQ(3,'Gdzie to jest?',['nad ziemią','w podłożu'],[['kapelusz',0],['trzon',0],['blaszki lub rurki',0],['grzybnia',1],['większość strzępek',1]],4,'Owocnik (kapelusz, trzon, blaszki lub rurki) wyrasta nad ziemię. Grzybnia ze strzępek jest ukryta w podłożu.')
],
pozgrz:[
 D(1,()=>{const u=P(USEF);return{q:`Do czego wykorzystuje się: <b>${u[0]}</b>?`,ok:u[1],bad:pickN(USEF.filter(x=>x!==u).map(x=>x[1]),3),expl:`${cap(u[0])}: ${u[1]}.`}}),
 O(1,'Dzięki którym grzybom chałka jest puszysta?','drożdżom',['muchomorom','grzybom pleśniowym','kurkom'],'Drożdże wykorzystuje się podczas pieczenia chleba i ciast.'),
 O(2,'Penicylina to:','antybiotyk wytwarzany dzięki grzybom',['trujący grzyb','rodzaj sera','skała'],'Część grzybów wytwarza składniki do produkcji witamin i leków, m.in. antybiotyków.'),
 O(2,'Do produkcji jakiej żywności używa się grzybów pleśniowych?','niektórych serów',['cukru','soli','miodu'],'Np. ser pleśniowy.'),
 SQ(2,'Gdzie pomagają grzyby?',['żywność','leki'],[['chleb',0],['ser pleśniowy',0],['ciasto drożdżowe',0],['antybiotyki',1],['witaminy',1],['penicylina',1]],4,'Drożdże i grzyby pleśniowe – żywność. Pędzlak i inne – antybiotyki i witaminy.'),
 O(3,'Które dwa przykłady pokazują, że grzyby są ważne dla człowieka?','pieczenie chleba i produkcja antybiotyków',['budowa domów i dróg','produkcja szkła i cegieł','wydobycie węgla i soli'],'Grzyby pomagają w kuchni, przy produkcji żywności i leków.')
],
trujrosl:[
 D(1,()=>{const p=P(POIS);return{q:`Która roślina pasuje do opisu? <b>${cap(p[1])}.</b>`,ok:p[0],bad:pickN(PON.filter(x=>x!==p[0]),3),expl:`${cap(p[0])}: ${p[1]}.`}}),
 O(1,'Kot Darwin bawi się białymi kulkami zerwanymi z krzewu w parku. Czy może je zjeść?','Nie, to owoce śnieguliczki białej – powodują silne bóle brzucha',['Tak, białe owoce są zawsze jadalne','Tak, ale tylko po umyciu','Tak, jeśli są miękkie'],'Nie wolno jeść nieznanych owoców.'),
 O(1,'Co zrobić, gdy po dotknięciu rośliny pojawi się wysypka, obrzęk albo ból?','Jak najszybciej skontaktować się z lekarzem',['Samemu wziąć dowolne leki','Poczekać kilka dni','Posmarować błotem'],'Nie wolno samodzielnie przyjmować żadnych leków, nawet tych bez recepty.'),
 O(2,'Po każdym spacerze trzeba:','umyć ręce, zanim dotkniesz twarzy albo zaczniesz jeść',['zjeść zebrane owoce','zostawić rośliny w kieszeni','nic nie trzeba'],'Na dłoniach mogą zostać szkodliwe substancje z roślin.'),
 SQ(2,'Borówka czarna czy wilcza jagoda?',['borówka czarna','wilcza jagoda'],[['owoce granatowe',0],['niska krzewinka',0],['owoce czarne z zieloną „gwiazdką” z liści u podstawy',1],['duży, rozłożysty krzew',1],['owoce trujące',1],['owoce jadalne',0]],4,'Borówka czarna to niska krzewinka z granatowymi owocami. Wilcza jagoda to duży krzew z czarnymi, trującymi owocami z zieloną „gwiazdką”.'),
 O(2,'Owoce wilczej jagody są czarne. Prawda czy fałsz?','Prawda',['Fałsz, są granatowe','Fałsz, są białe','Fałsz, są czerwone'],'Owoce borówki czarnej są granatowe, a wilczej jagody czarne i trujące.'),
 O(2,'Dlaczego do barszczu Sosnowskiego nie wolno nawet podchodzić?','Jego sok pod wpływem słońca powoduje silne oparzenia skóry',['Bo kłuje jak kaktus','Bo gryzie','Bo jest pod ochroną'],'Barszcz Sosnowskiego jest duży, wyższy od dorosłego człowieka.'),
 O(3,'Dlaczego niektóre rośliny wytwarzają trucizny?','Żeby nie zostać zjedzonym',['Żeby szybciej rosnąć','Żeby przyciągać ludzi','Bez żadnego powodu'],'Trucizna chroni roślinę przed zjadaniem.'),
 O(3,'Dlaczego woda z wazonu z konwaliami jest niebezpieczna?','Bo konwalia cała jest trująca i szkodliwe składniki przechodzą do wody',['Bo jest za zimna','Bo zawiera nasiona','Nie jest niebezpieczna'],'Trujące są kwiaty, liście i owoce konwalii.'),
 SQ(3,'Jak szkodzi roślina?',['po zjedzeniu','po dotknięciu i słońcu'],[['cis pospolity',0],['śnieguliczka biała',0],['pokrzyk wilcza jagoda',0],['konwalia majowa',0],['barszcz Sosnowskiego',1]],4,'Barszcz Sosnowskiego parzy skórę. Cis, śnieguliczka, wilcza jagoda i konwalia są trujące po zjedzeniu.')
],
niebzw:[
 SQ(1,'Jadowite czy z trucizną w ciele?',['jadowite','trucizna w ciele'],VENOM,4,'Żmija, sieciarz, pszczoła i osa wstrzykują jad zębami lub żądłem. Ropucha i salamandra mają truciznę w skórze.'),
 O(1,'Najważniejsza zasada bezpieczeństwa w kontakcie z dzikimi zwierzętami:','nie dotykać żadnych dzikich zwierząt',['karmić je z ręki','głaskać tylko małe','łapać je do słoika'],'Jadowite mogą zaatakować, a zwierząt z trucizną w ciele nie wolno dotykać ani jeść.'),
 D(1,()=>{const d=P(DANGER);return{q:`Które zwierzę to opis? <b>${cap(d[1])}.</b>`,ok:d[0],bad:pickN(DGN.filter(x=>x!==d[0]),3),expl:`${cap(d[0])}: ${d[1]}.`}}),
 SQ(2,'Zaskroniec czy żmija?',['zaskroniec','żmija'],[['dwie żółte plamy po bokach głowy',0],['okrągła źrenica',0],['niegroźny',0],['pionowa, wąska źrenica',1],['ciemny zygzak wzdłuż grzbietu',1],['jadowita',1]],4,'Zaskroniec ma żółte plamy po bokach głowy i okrągłą źrenicę. Żmija ma zygzak na grzbiecie i pionową źrenicę. Nigdy nie podchodź blisko do węża!'),
 O(2,'Był włochaty, użądlił raz i zostawił żądło w skórze. Kto to?','pszczoła miodna',['osa pospolita','sieciarz jaskiniowy','kowal bezskrzydły'],'Żądło pszczoły ma haczyki – zostaje w ciele ofiary, a owad ginie.'),
 O(2,'Chciał zjeść szynkę z kanapki. Był żółto-czarny i gładki. Użądlił dwa razy i odleciał. Kto to?','osa pospolita',['pszczoła miodna','salamandra plamista','krzyżak ogrodowy'],'Osa ma gładkie żądło – może żądlić wiele razy. Przyciąga ją jedzenie.'),
 O(2,'Twój pies złapał w zębach ropuchę. Co robisz?','Natychmiast przepłukuję mu pysk wodą',['Nic, ropucha jest niegroźna','Daję mu jeść','Ropuchę zabieram do domu'],'Ropucha szara ma truciznę w skórze.'),
 O(3,'Dlaczego salamandra jest jaskrawo ubarwiona?','Jaskrawe barwy odstraszają drapieżniki – ostrzegają, że jest trująca',['Żeby lepiej się ukryć','Żeby przyciągać ludzi','Bez powodu'],'Zwierzęta z trucizną w ciele są zwykle jaskrawe i mają wyraziste wzory.'),
 O(3,'Do czego zwierzętom jadowitym służy jad?','do zdobywania pożywienia lub obrony przed wrogiem',['do budowy gniazd','do oddychania','do pływania'],'Jadowite zwierzęta mają zęby jadowe lub żądło, by wstrzyknąć jad.'),
 O(3,'W terenie żmiję najłatwiej rozpoznać po:','zygzaku wzdłuż grzbietu i braku żółtych plam po bokach głowy',['kształcie źrenicy, oglądanej z bliska','długości ogona','kolorze języka'],'Nigdy nie podchodź blisko do węża, żeby obejrzeć jego źrenice.')
],
pomoc:[
 O(1,'Numer alarmowy to:','112',['911','123','997 000'],'W Polsce i w całej Unii Europejskiej dzwonimy na 112.'),
 SQ(1,'Kiedy to robisz?',['użądlenie owada','ukąszenie żmii','kontakt z barszczem'],AID,4,listExpl),
 O(2,'Co zrobić najpierw po użądleniu przez osę?','Umyć miejsce wodą z mydłem i przyłożyć zimny okład',['Wycisnąć jad zębami','Posmarować miodem','Nic nie robić'],'Zimny okład z lodu lub octu zmniejsza ból i obrzęk.'),
 O(2,'Kiedy po użądleniu trzeba iść do lekarza?','Gdy pojawi się duża opuchlizna, zawroty głowy, wysypka, bladość, mdłości lub szybkie bicie serca',['Zawsze, nawet gdy nic się nie dzieje','Nigdy','Tylko gdy użądliła pszczoła'],'To objawy reakcji alergicznej. Przy problemach z oddychaniem natychmiast wzywamy pogotowie.'),
 O(2,'Jak ułożyć ukąszoną przez żmiję kończynę?','nieruchomo, poniżej poziomu serca',['wysoko nad głową','w gorącej wodzie','trzeba nią mocno machać'],'Poszkodowany powinien leżeć, a my wzywamy pomoc medyczną.'),
 O(3,'Po kontakcie z barszczem Sosnowskiego trzeba:','przemyć skórę zimną wodą z mydłem i chronić ją przed słońcem',['wystawić skórę na słońce','posmarować dowolnym kremem z apteki bez porady lekarza','nic nie robić'],'Oparzone miejsce ma być czyste i schładzane. Przy pęcherzach – do lekarza.'),
 SQ(3,'Kiedy to robisz?',['użądlenie owada','ukąszenie żmii','kontakt z barszczem'],AID,6,listExpl),
 O(3,'Opatrunek na ukąszenie żmii zakładamy:','jałowy, nie uciskając zbyt mocno',['bardzo ciasno','z liści','wcale go nie zakładamy'],'Trzeba zabezpieczyć miejsce ukąszenia i ograniczyć ruch kończyny.')
],
grzybobr:[
 SQ(1,'Dobrze czy źle?',['dobrze','źle'],KODEKS,4,'Kodeks grzybiarza: z dorosłym, tylko grzyby z rurkami, stuknij w kapelusz, wykręcaj, przewiewny koszyk.'),
 O(1,'W czym nosić zebrane grzyby?','w przewiewnym koszyku',['w foliowej torbie','w plastikowym wiaderku','w kieszeni kurtki'],'W folii grzyby zaparzają się, szybko psują i wytwarzają szkodliwe substancje.'),
 O(2,'Po czym odróżnisz borowika od muchomora?','Borowik ma pod kapeluszem rurki, muchomor – blaszki i pierścień na trzonie',['Borowik jest zawsze czerwony','Muchomor jest zawsze mniejszy','Po zapachu'],'Początkujący grzybiarz zbiera tylko grzyby z rurkami – wśród nich jest znacznie mniej trujących.'),
 O(2,'Dlaczego grzyba lepiej wykręcić, niż uciąć nożem?','Żeby zobaczyć jego podziemną część, np. „jajko” muchomora zielonawego',['Bo nóż się tępi','Bo tak jest szybciej','Nie ma różnicy'],'Śmiertelnie trujący muchomor zielonawy wyrasta z pochwy przypominającej jajko.'),
 O(2,'Po co przed zerwaniem stuknąć lekko w kapelusz?','Żeby wysypały się zarodniki, z których wyrosną nowe grzyby',['Żeby sprawdzić, czy jest pusty','Żeby przegonić ślimaki','Żeby był smaczniejszy'],'Tak pomagasz grzybom się rozmnażać.'),
 SQ(2,'Jadalny czy trujący?',['jadalny','trujący'],[['pieprznik jadalny',0],['maślak żółty',0],['koźlarz czarnobrązowy',0],['krwistoborowik szatański',1],['muchomor jadowity',1],['muchomor zielonawy',1]],4,listExpl),
 O(3,'Trujące grzyby zawsze mają jaskrawe kolory. Prawda czy fałsz?','Fałsz',['Prawda','Prawda, zawsze są czerwone','Prawda, zawsze są żółte'],'Np. śmiertelnie trujący muchomor zielonawy i muchomor jadowity mają blade, niepozorne kolory.'),
 O(3,'Muchomor zielonawy ma blaszki. Prawda czy fałsz?','Prawda',['Fałsz, ma rurki','Fałsz, nie ma kapelusza','Fałsz, ma kolce'],'Muchomory mają pod kapeluszem blaszki.'),
 O(3,'Jakie pytanie zadasz sobie, zanim zerwiesz grzyba?','Czy na pewno znam ten gatunek i czy ma rurki pod kapeluszem?',['Czy jest największy w lesie?','Czy ma ładny kolor?','Czy zmieści się do kieszeni?'],'Jeśli nie masz pewności – zostaw grzyba.')
],
skaly:[
 O(1,'Skała to:','nieożywiony element przyrody zbudowany z minerałów',['organizm żywy','wytwór człowieka','rodzaj grzyba'],'Minerały to naturalne substancje występujące w przyrodzie.'),
 O(1,'Podstawowe cechy skał to:','kolor, twardość i spójność',['zapach, smak i wiek','długość, szerokość i waga','liczba nóg i skrzydeł'],'Dzięki tym cechom można określić rodzaj skały.'),
 D(1,()=>{const r=P(RSP);return{q:`Jak nazywamy takie skały? <b>${cap(r[1])}.</b>`,ok:r[0],bad:RSPN.filter(x=>x!==r[0]).concat(['magmowe']),expl:`Skały ${r[0]}: ${r[1]}.`}}),
 D(2,()=>{const r=P(ROCKS);return{q:`Jaką spójność ma <b>${r.n}</b>?`,ok:r.sp,bad:['sypka','zwięzła','lita','płynna'].filter(x=>x!==r.sp).slice(0,3),expl:`${cap(r.n)} jest skałą ${r.sp}.`}}),
 Ord(2,'Ułóż kroki doświadczenia „Tajemnice skał”.',ROCK_ST.slice(0,5),'Najpierw tabela i numery okazów, potem kolor, spójność i twardość.'),
 O(2,'Jak sprawdzić twardość skały?','Spróbować zrobić na niej rysę stalowym gwoździem',['Powąchać ją','Polizać ją','Zważyć ją'],'Jeśli powstanie zagłębienie, skała jest miękka. Jeśli nie – twarda.'),
 SQ(2,'Prawda czy fałsz?',['prawda','fałsz'],ROCK_TF,4,'Skały mają różne kolory, składają się z minerałów i są wszędzie – w głębi Ziemi i na powierzchni. Nie wszystkie są twarde, a woda może je zmieniać.'),
 O(3,'Gdzie mogą występować skały?','w głębi Ziemi i na jej powierzchni – jako drobinki, kamyki, bloki, a nawet góry',['tylko pod ziemią','tylko w górach','tylko w kopalniach'],'Większość skał na świecie powstała dziesiątki, a nawet setki milionów lat temu.'),
 SQ(3,'Prawda czy fałsz?',['prawda','fałsz'],ROCK_TF,6,'Skały mają różne kolory, składają się z minerałów i są wszędzie – w głębi Ziemi i na powierzchni. Nie wszystkie są twarde, a woda może je zmieniać.'),
 Ord(3,'Ułóż wszystkie kroki doświadczenia „Tajemnice skał”.',ROCK_ST,'Tabela → numery → kolor → spójność → twardość → woda → inne spostrzeżenia.')
],
powst:[
 D(1,()=>{const r=P(RTYPES);return{q:`Jak nazywamy skały, które <b>${r[1]}</b>?`,ok:r[0],bad:RTN.filter(x=>x!==r[0]).concat(['sypkie']),expl:`Skały ${r[0]} ${r[1]}.`}}),
 O(1,'Magma to:','gorący i płynny materiał z wnętrza Ziemi',['zamarznięta woda','rodzaj piasku','szczątki roślin'],'Z magmy powstały skały magmowe, np. granit.'),
 D(2,()=>{const r=P(ROCKS);return{q:`Jaki to typ skały: <b>${r.n}</b>?`,ok:r.typ,bad:['magmowa','osadowa','przeobrażona','sypka'].filter(x=>x!==r.typ).slice(0,3),expl:`${cap(r.n)} to skała ${r.typ} – powstała ${r.z}.`}}),
 SQ(2,'Jaki to typ skały?',['magmowa','osadowa','przeobrażona'],ROCKS.map(r=>[r.n,['magmowa','osadowa','przeobrażona'].indexOf(r.typ)]),4,listExpl),
 D(2,()=>{const r=P(ROCKS.filter(x=>['węgiel kamienny','wapień','marmur'].includes(x.n)));return{q:`Z czego powstał <b>${r.n}</b>?`,ok:r.z,bad:ROCKS.filter(x=>x.n!==r.n&&x.z!==r.z).slice(0,6).map(x=>x.z).filter((v,i,a)=>a.indexOf(v)===i).slice(0,3),expl:`${cap(r.n)} powstał ${r.z}.`}}),
 O(3,'Jak powstał węgiel kamienny?','Szczątki roślin sprzed milionów lat osadziły się na terenach podmokłych i zamieniły w skałę',['Zastygła magma','Z piasku pod wpływem wiatru','Ze szczątków zwierząt morskich'],'Czasem w węglu widać odciśnięte kształty roślin.'),
 O(3,'Wszystkie skały powstają w wyniku dużego nacisku we wnętrzu Ziemi. Prawda czy fałsz?','Fałsz',['Prawda','Prawda, ale tylko piasek','Prawda, ale tylko glina'],'Tak powstają tylko skały przeobrażone. Magmowe powstają z magmy, a osadowe z osadów.'),
 SQ(3,'Jaki to typ skały?',['magmowa','osadowa','przeobrażona'],ROCKS.map(r=>[r.n,['magmowa','osadowa','przeobrażona'].indexOf(r.typ)]),6,listExpl)
],
rodz:[
 D(1,()=>{const r=P(ROCKS);return{q:`Jaka to skała? <b>${cap(r.w)}.</b>`,ok:r.n,bad:pickN(RN.filter(x=>x!==r.n),3),expl:`${cap(r.n)}: ${r.w}.`}}),
 D(2,()=>{const r=P(ROCKS);return{q:`Która skała występuje: <b>${r.g}</b>?`,ok:r.n,bad:pickN(RN.filter(x=>x!==r.n),3),expl:`${cap(r.n)} występuje ${r.g}.`}}),
 O(2,'Która skała po nasączeniu wodą staje się plastyczna?','glina',['granit','piasek','marmur'],'Dlatego z gliny można lepić.'),
 O(2,'Która skała łatwo się spala i brudzi dłonie?','węgiel kamienny',['granit','marmur','piasek'],'Węgiel kamienny to czarna, błyszcząca skała osadowa.'),
 O(2,'Dzięki której skale powstają jaskinie?','wapień – woda z dwutlenkiem węgla powoli go rozpuszcza',['granit','piasek','glina'],'Marmur też powoli rozpuszcza się w takiej wodzie.'),
 SQ(2,'Rozpuszcza się w wodzie czy nie?',['powoli rozpuszcza się w wodzie z dwutlenkiem węgla','nie rozpuszcza się w wodzie'],[['wapień',0],['marmur',0],['granit',1],['piasek',1],['węgiel kamienny',1]],4,'Wapień i marmur powoli rozpuszcza woda z dwutlenkiem węgla. Granit, piasek i węgiel się nie rozpuszczają.'),
 O(3,'W skale widać odciśnięte muszle. Jaka to najpewniej skała?','wapień',['granit','marmur','węgiel kamienny'],'Wapień powstał na dnach mórz ze szczątków zwierząt morskich.'),
 O(3,'Wielkość ziarenek piasku to:','od 0,1 do 2 mm',['od 1 do 2 cm','od 10 do 20 cm','ponad 1 m'],'Piasek to różnokolorowe drobne ziarenka.'),
 D(3,()=>{const r=P(ROCKS);return{q:`<b>${cap(r.n)}</b> to skała ${r.typ} i ${r.sp}. Gdzie występuje w Polsce?`,ok:r.g,bad:pickN(ROCKS.filter(x=>x.g!==r.g).map(x=>x.g),3),expl:`${cap(r.n)} występuje ${r.g}.`}})
],
zast:[
 D(1,()=>{const r=P(ROCKS);return{q:`Do czego wykorzystuje się <b>${r.n}</b>?`,ok:r.u,bad:pickN(ROCKS.filter(x=>x.n!==r.n).map(x=>x.u),3),expl:`${cap(r.n)} – ${r.u}.`}}),
 SQ(1,'Z jakiej skały zrobiono przedmiot?',['glina','marmur','piasek'],[['gliniana miska',0],['cegła',0],['dachówka',0],['rzeźba popiersia',1],['szklany wazon',2],['butelka',2]],4,'Glina – ceramika, marmur – rzeźby, piasek – szkło.'),
 O(2,'Dlaczego marmur jest używany do tworzenia rzeźb?','Jest niezbyt twardy i bardzo ozdobny',['Jest sypki','Łatwo się spala','Jest bardzo miękki jak glina'],'Marmur ma piękne wzory i występuje w wielu barwach.'),
 O(2,'Która skała jest najlepsza na kuchenny blat albo schody?','granit',['piasek','glina','węgiel kamienny'],'Granit jest wytrzymały i twardy.'),
 O(2,'Z jakich skał robi się cement i beton?','z wapienia i piasku',['z marmuru i węgla','z granitu i gliny','z węgla i gliny'],'Z cementu i betonu powstają budynki, drogi i chodniki.'),
 O(3,'Dlaczego z gliny można robić naczynia?','Bo po zmieszaniu z wodą daje się formować',['Bo jest bardzo twarda','Bo jest sypka','Bo łatwo się spala'],'Glinę po nasączeniu wodą da się lepić.'),
 SQ(3,'Która skała jest potrzebna?',['glina','marmur','piasek','granit'],[['cegły do budowy domu',0],['dzbanek',0],['posąg w parku',1],['szyba w oknie',2],['kostka brukowa',3],['schody przed szkołą',3]],5,listExpl)
],
krajob:[
 O(1,'Wszystko, co widzisz za oknem – wytwory natury i człowieka razem – można określić jednym słowem:','krajobraz',['bioróżnorodność','skała','pogoda'],'Krajobraz tworzą elementy przyrody nieożywionej, ożywionej i wytwory człowieka.'),
 SQ(1,'Do której grupy należy element krajobrazu?',KELC,KEL,4,listExpl),
 D(2,()=>{const k=P(KCARD);return{q:`Do której rubryki karty krajoznawcy pasuje opis? <b>${k[1]}</b>`,ok:k[0],bad:pickN(KCN.filter(x=>x!==k[0]),3),expl:`To opis rubryki „${k[0]}”.`}}),
 O(2,'Które pytanie pomoże opisać wygląd terenu?','Czy okolica jest płaska, czy widać wzniesienia lub obniżenia?',['Czy pada deszcz?','Ile jest samochodów?','Jakie ptaki śpiewają?'],'Wygląd terenu to np. równina, wzniesienia, doliny.'),
 SQ(2,'Do której grupy należy element krajobrazu?',KELC,KEL,6,listExpl),
 O(3,'Dlaczego badacz zwraca uwagę nawet na najdrobniejsze elementy otoczenia?','Bo one też budują krajobraz',['Bo są najładniejsze','Bo tylko one się liczą','Nie zwraca na nie uwagi'],'Krajobraz to wszystkie elementy przyrody i wytwory człowieka razem.'),
 Ord(3,'Ułóż rubryki karty krajoznawcy w kolejności z podręcznika.',KCN,'Wygląd terenu → Roślinność i zwierzęta → Wody → Wytwory człowieka → Na niebie.')
]
});

export default {TOPICS,T,CHAPTERS,B};
