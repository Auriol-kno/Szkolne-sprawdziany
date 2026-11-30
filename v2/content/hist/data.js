import {R,P,plural,esc,shuffle,pickN,today,LV,CUR,toRoman,fromRoman,cent,rk,near,rnear,wnear,D,O,SQ,Ord,SQd,OrdD,NM,F,listExpl,chk} from '../../src/core/kit';
/* Dane przedmiotu: TOPICS = umiejętności (ch = numer lekcji), CHAPTERS = lekcje, B = generatory zadań wg poziomu. */
const TOPICS=[
 {id:'hist',ch:1,name:'Co to jest historia',hint:'Historia to przeszłość, opowieść o niej i nauka o przeszłości. Historycy badają ludzi, którzy żyli naprawdę, i wydarzenia, do których naprawdę doszło, a najważniejsza jest dla nich prawda. W baśniach bohaterowie i zdarzenia są wymyślone, w legendach prawda miesza się z nieprawdą. Historia pomaga zrozumieć świat i przewidywać skutki działań.'},
 {id:'zrodla',ch:1,name:'Rodzaje źródeł historycznych',hint:'Źródłem jest każdy ślad działalności człowieka. Materialne pisane: książki, kroniki, dokumenty, listy, gazety, mapy. Materialne niepisane: budowle, obrazy, rzeźby, odzież, zdjęcia, przedmioty. Niematerialne: tradycja, obyczaje, przekazy ustne. Archeolodzy szukają materialnych śladów na wykopaliskach.'},
 {id:'wiary',ch:1,name:'Wiarygodność źródeł i praca historyka',hint:'Wiarygodność źródła to na ile zawarte w nim informacje są pewne. Historyk ustala, kto, kiedy i w jakim celu je stworzył, porównuje je z innymi źródłami i ustaleniami archeologów. Fakt można sprawdzić, a opinia to czyjś pogląd.'},
 {id:'przyczyny',ch:1,name:'Przyczyny i skutki',hint:'Przyczyny: dlaczego do czegoś doszło. Skutki: co z tego wynikło. Związki przyczynowo-skutkowe to zależności między wydarzeniami, w których jedno prowadziło do drugiego (np. wynalezienie druku przez Gutenberga).'},
 {id:'rodzina',ch:2,name:'Jak poznać historię rodziny',hint:'Źródła wiedzy o rodzinie: opowieści krewnych i pamiątki rodzinne (zdjęcia, dokumenty, listy, przedmioty codziennego użytku). Krewni mają wspólnego przodka.'},
 {id:'drzewo',ch:2,name:'Drzewo genealogiczne',hint:'Najstarsi przodkowie są na dole (pień), najmłodsi na górze. Obrączki łączą małżonków. Genealogia bada historię rodziny.'},
 {id:'tradycje',ch:2,name:'Tradycje rodzinne',hint:'Tradycja to zwyczaje, wspólny zawód, zamiłowania, przepisy. Wzmacnia więzi i pozwala utrzymać bliski kontakt.'},
 {id:'chrono',ch:3,name:'Chronologia i oś czasu',hint:'Chronologia to nauka o mierzeniu czasu. Porządek chronologiczny: od najdawniejszego do najnowszego. Na osi czasu najstarsze po lewej, najnowsze po prawej.'},
 {id:'jedn',ch:3,name:'Jednostki czasu',hint:'Rok = 365 lub 366 dni, wiek (stulecie) = 100 lat, tysiąclecie = 1000 lat = 10 wieków.'},
 {id:'ery',ch:3,name:'Ery i prehistoria',hint:'Nasza era (n.e.) liczy się od narodzin Jezusa z Nazaretu, wcześniejsze czasy to p.n.e. Nie było roku zerowego. Historia zaczyna się od wynalezienia pisma, wcześniej była prehistoria.'},
 {id:'epoki',ch:3,name:'Epoki historyczne',hint:'Starożytność (ok. 3400 p.n.e. – 476), średniowiecze (476 – 1492), nowożytność (1492 – 1918), współczesność (od 1918).'},
 {id:'rzym',ch:3,name:'Liczby rzymskie',hint:'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Mniejsza cyfra przed większą się odejmuje (IV = 4, IX = 9, XL = 40).'},
 {id:'oblicz',ch:4,name:'Obliczanie upływu lat',hint:'Ta sama era n.e.: późniejsza − wcześniejsza. P.n.e.: wcześniejsza (większa) − późniejsza (mniejsza). Różne ery: dodaj obie daty i odejmij 1.'},
 {id:'wiek',ch:4,name:'Który to wiek',hint:'Odrzuć dwie ostatnie cyfry i dodaj 1 (1410 → 14 + 1 → XV wiek). Jeśli rok kończy się dwoma zerami, nie dodajesz 1 (1400 → XIV wiek). Dotyczy też p.n.e.'},
 {id:'zegary',ch:5,name:'Jak dawniej mierzono czas',hint:'Słońce i cień (zegar słoneczny), klepsydra z piaskiem, zegary mechaniczne ze średniowiecza (ciężarki, koła zębate, dzwony), zegarki kieszonkowe, na rękę, cyfrowe.'},
 {id:'kal',ch:5,name:'Kalendarz',hint:'Księżycowy (ok. 29 dni, 12 miesięcy) → egipski (365 dni) → juliański (Juliusz Cezar, 29 lutego co 4 lata) → gregoriański (Grzegorz XIII, 1582, pominięto 10 dni).'}
];
const T=Object.fromEntries(TOPICS.map(t=>[t.id,t]));
const CHAPTERS={1:'Lekcje 1–2: Historia, źródła, przyczyny i skutki',2:'Lekcja 3: Historia mojej rodziny',3:'Lekcja 4: Czas w historii',4:'Lekcja 5: Obliczanie czasu w historii',5:'Tajemnice sprzed wieków'};

/* ---------- drzewo genealogiczne ---------- */
const treeHTML=(rows,desc)=>`<div class="tree">${rows.map((r,i)=>`<div class="tr">${i===0?'<span class="tl">góra – najmłodsi</span>':''}${i===rows.length-1?'<span class="tl">dół – najstarsi</span>':''}${r.map(b=>`<span class="tb">${b}</span>`).join('')}</div>`).join('')}<p class="tdesc">${desc}</p></div>`;
const FEM=['Anna','Joanna','Kasia','Teresa','Helena','Zofia','Maria','Ewa','Halina','Irena','Jadwiga','Ola','Danuta','Krystyna'];
const MAS=['Tomasz','Piotr','Stefan','Zbigniew','Jan','Kuba','Marek','Adam','Henryk','Paweł','Ryszard','Andrzej','Józef','Leon'];
function fam(){const f=pickN(FEM,5),m=pickN(MAS,5);return{sis:f[0],mama:f[1],bab:f[2],sb:f[3],pb:f[4],bro:m[0],tata:m[1],stryj:m[2],dz:m[3],pd:m[4]}}
const famHTML=p=>treeHTML([[p.sis,'Ja',p.bro],[`${p.mama} 💍 ${p.tata}`,p.stryj],[p.sb,`${p.bab} 💍 ${p.dz}`],[`${p.pb} 💍 ${p.pd}`]],
  `💍 = małżeństwo. ${p.pb} i ${p.pd} mają córki: ${p.sb} i ${p.bab}. ${p.bab} i ${p.dz} mają synów: ${p.tata} i ${p.stryj}. ${p.tata} i ${p.mama} mają dzieci: ${p.sis}, Ja i ${p.bro}.`);
const ROLES_JA=['siostra','brat','mama','tata','stryj (brat taty)','babcia','dziadek','siostra babci','prababcia','pradziadek'];
const ROLES_TATA=['mama','tata','brat','ciocia (siostra mamy)','babcia','dziadek','żona','syn'];
function famRole(l){return D(l,()=>{const p=fam();
  if(l===3){const c=[['bab','mama'],['dz','tata'],['stryj','brat'],['sb','ciocia (siostra mamy)'],['pb','babcia'],['pd','dziadek']],x=P(c);
    return{q:famHTML(p)+`<br>Kim jest <b>${p[x[0]]}</b> dla osoby o imieniu <b>${p.tata}</b>?`,ok:x[1],bad:pickN(ROLES_TATA.filter(r=>r!==x[1]),3),expl:`${p[x[0]]} to ${x[1]} dla osoby ${p.tata}. ${p.tata} jest synem ${p.bab} i ${p.dz}, więc jego rodzicami są oni, a siostra jego mamy to ciocia.`}}
  const pool=l===1?[['sis','siostra'],['bro','brat'],['mama','mama'],['tata','tata'],['bab','babcia'],['dz','dziadek']]:[['stryj','stryj (brat taty)'],['pb','prababcia'],['pd','pradziadek'],['sb','siostra babci'],['bab','babcia'],['dz','dziadek']];
  const x=P(pool);return{q:famHTML(p)+`<br>Kim jest <b>${p[x[0]]}</b> dla osoby „Ja”?`,ok:x[1],bad:pickN(ROLES_JA.filter(r=>r!==x[1]),3),expl:`${p[x[0]]} to ${x[1]} osoby „Ja”. Czytaj drzewo od dołu: starsze pokolenia mają dzieci poziom wyżej.`}})}

/* ---------- dane z podręcznika ---------- */
const POSTACIE=[['Maria Skłodowska-Curie',0],['Mikołaj Kopernik',0],['Kazimierz Wielki',0],['Juliusz Cezar',0],['Krzysztof Kolumb',0],['Kleopatra VII',0],['Bolesław Chrobry',0],['Halina Konopacka',0],['Czerwony Kapturek',1],['Syrenka Warszawska',1],['Smok Wawelski',1]];
const SRC=[['książka',0],['dokument',0],['gazeta',0],['paszport dziadka',0],['średniowieczna kronika',0],['list sprzed wielu lat',0],['ruiny zamku',1],['starożytny miecz',1],['budowla',1],['dzieło sztuki',1],['dawny przedmiot codziennego użytku',1],['taniec ludowy',2],['tradycja rodzinna',2],['obyczaj',2],['opowieść przekazywana ustnie',2],['mapa',0],['zbiór praw',0],['napis na pomniku',0],['pamiętnik',0],['obraz',1],['rzeźba',1],['biżuteria',1],['zdjęcie',1],['film',1],['pieśń',2],['zwyczaje wigilijne',2]];
const SRCN=['materialne pisane','materialne niepisane','niematerialne'];
const TRAD=['wspólne obchody świąt','wykonywanie w rodzinie tego samego zawodu','zamiłowanie do muzyki lub sportu','przepis na ulubione ciasto przekazywany przez dziesięciolecia','coroczne wspólne wyjazdy'];
const NOTRAD=['jednorazowa wycieczka klasowa','przypadkowa rozmowa z nieznajomym','zakupy w sklepie','nowy film w kinie'];
const EV=[
 {t:'wynalezienie pisma (ok. 3400 r. p.n.e.)',v:-3400},{t:'śmierć Juliusza Cezara (44 r. p.n.e.)',v:-44},
 {t:'pierwsze igrzyska w Koloseum (80 r. n.e.)',v:80},{t:'upadek Rzymu (476 r.)',v:476},
 {t:'wynalezienie druku przez Gutenberga (połowa XV w.)',v:1450},{t:'zdobycie Konstantynopola przez Turków (1453 r.)',v:1453},
 {t:'odkrycie Ameryki przez Kolumba (1492 r.)',v:1492},{t:'Kopernik ogłasza, że Ziemia kręci się wokół Słońca (1543 r.)',v:1543},
 {t:'koniec I wojny światowej (1918 r.)',v:1918}];
const EPO=['starożytność','średniowiecze','nowożytność','współczesność'];
const EPDESC=[['czasy pierwszych państw',0],['czasy piramid i faraonów',0],['czasy potęgi Cesarstwa Rzymskiego',0],['czasy zamków i katedr',1],['czasy początków państwa polskiego',1],['czasy narodzin uniwersytetów',1],['czasy wielkich odkryć geograficznych',2],['czasy rozwoju nauki',2],['czasy maszyny parowej, fabryk i kolei',2],['czasy rozwoju komunikacji i technologii',3],['czasy podboju kosmosu',3],['czasy komputerów i internetu',3]];
const epokaOf=(y,bc)=>bc||y<476?0:y<1492?1:y<1918?2:3;
const PAIRS=[['ok. 3400 roku p.n.e.','wynalezienie pisma'],['476 roku','upadek Rzymu'],['1492 roku','odkrycie Ameryki'],['1918 roku','koniec I wojny światowej']];
const WHO=['Pewien król','Pewien wódz','Pewien filozof','Pewien cesarz','Pewien poeta'];

const B={
hist:[
 O(1,'Które trzy znaczenia ma słowo „historia”?','przeszłość, opowieść i nauka o przeszłości',['przeszłość, przyszłość i teraźniejszość','książka, film i gra','wydarzenie, data i miejsce'],'Historia to przeszłość, opowieść o niej, a także nauka o przeszłości.'),
 O(1,'Czym zajmują się historycy?','badają losy ludzi, którzy żyli naprawdę, i opisują wydarzenia, do których naprawdę doszło',['wymyślają legendy i bajki o dawnych czasach','badają tylko rośliny i zwierzęta','przepowiadają przyszłość'],'Historycy badają postacie historyczne, opisują prawdziwe wydarzenia i czerpią wiedzę ze źródeł historycznych.'),
 O(1,'Skąd historycy czerpią wiedzę o przeszłości?','ze źródeł historycznych',['z własnych wymysłów','z prognoz pogody','z kolorowych ilustracji w bajkach'],'Źródła historyczne to np. książki, dokumenty, budowle, przedmioty i opowieści.'),
 SQ(1,'Postać historyczna czy postać z legendy lub bajki?',['postać historyczna','postać z legendy lub bajki'],POSTACIE,4,listExpl),
 SQ(2,'Postać historyczna czy postać z legendy lub bajki?',['postać historyczna','postać z legendy lub bajki'],POSTACIE,6,listExpl),
 O(2,'Dlaczego Syrenka Warszawska nie jest postacią historyczną?','Bo nie żyła naprawdę, to bohaterka legendy',['Bo żyła zbyt dawno','Bo nie miała imienia','Bo jest tylko pomnikiem, a pomniki nie są źródłem'],'Postacie historyczne to ludzie, którzy naprawdę żyli, jak Maria Skłodowska-Curie i Mikołaj Kopernik.'),
 SQ(2,'Które znaczenie słowa „historia” ma to zdanie?',['przeszłość','opowieść','nauka o przeszłości'],[['Wszystko, co wydarzyło się dawno temu.',0],['Czasy, w których żyli nasi przodkowie.',0],['Babcia opowiada historię ze swojego dzieciństwa.',1],['Dziadek snuje historię o dawnym domu.',1],['Naukowcy badają dzieje ludzi i wydarzeń.',2],['To przedmiot szkolny i dziedzina badań.',2]],4,'Przeszłość to to, co minęło. Opowieść to relacja o tym. Nauka o przeszłości to zajęcie historyków.'),
 O(3,'Co odróżnia postać historyczną od bohatera legendy?','Postać historyczna żyła naprawdę, a wiedzę o niej czerpiemy ze źródeł',['Postać historyczna zawsze była królem','Bohaterowie legend mają zawsze prawdziwe imiona','Nie ma między nimi różnicy'],'Historycy opisują tylko to, co wydarzyło się naprawdę.'),
 O(3,'Historyk chce opisać wydarzenie sprzed wieków. Co jest mu potrzebne, by wiedzieć, że naprawdę się wydarzyło?','źródła historyczne',['tylko własna wyobraźnia','tylko ilustracja z bajki','nic, wystarczy je wymyślić'],'Historycy czerpią wiedzę o przeszłości ze źródeł historycznych.'),
 O(1,'Smok Wawelski to postać:','legendarna',['baśniowa','historyczna'],'Smok Wawelski jest bohaterem legendy, czyli wymyślonej opowieści, w której mogą pojawiać się prawdziwe miejsca.'),
 D(1,()=>{const x=P([['Królewna Śnieżka','baśniowa','legendarna','historyczna','Postacie baśniowe są wymyślone, a ich losy toczą się w nieokreślonym miejscu i czasie: dawno, dawno temu.'],['Robin Hood','legendarna','baśniowa','historyczna','Postacie legendarne są wymyślone, ale w legendach występują też prawdziwe osoby, miejsca i wydarzenia.'],['Stanisław August Poniatowski','historyczna','baśniowa','legendarna','Stanisław August Poniatowski był królem Polski i żył naprawdę, więc to postać historyczna.']]);return{q:`<b>${x[0]}</b> to postać:`,ok:x[1],bad:[x[2],x[3]],expl:x[4]}}),
 O(1,'Po co nam historia?','Pozwala lepiej zrozumieć świat, w którym żyjemy',['Pozwala przewidywać pogodę','Uczy wymyślać bajki','Nie jest do niczego potrzebna'],'Praca historyków pomaga zrozumieć, jak różne okoliczności zmieniały życie ludzi, ich zajęcia i zwyczaje.'),
 O(2,'Co jest najważniejsze dla historyków?','prawda',['wymyślanie ciekawych opowieści','piękne ilustracje','jak najdłuższe książki'],'Historycy opisują tylko prawdziwe postacie i wydarzenia, więc najważniejsza jest dla nich prawda.'),
 O(2,'Co różni baśń od legendy?','W baśni wszystko jest wymyślone, a w legendzie prawda miesza się z nieprawdą',['Baśnie opisują tylko prawdziwe wydarzenia','W legendach nigdy nie ma prawdziwych miejsc','Baśnie to dzieła historyków'],'W baśniach są wymyśleni bohaterowie i nieprawdziwe zdarzenia, a w legendach pojawiają się też prawdziwe osoby, miejsca i wydarzenia.'),
 D(2,()=>{const x=P([[1492,'Krzysztof Kolumb odkrył Amerykę','Maria Skłodowska-Curie dostała Nagrodę Nobla','Polska odzyskała niepodległość'],[1911,'Maria Skłodowska-Curie dostała Nagrodę Nobla za odkrycia naukowe','Krzysztof Kolumb odkrył Amerykę','Polska odzyskała niepodległość'],[1918,'Polska odzyskała niepodległość','Krzysztof Kolumb odkrył Amerykę','Maria Skłodowska-Curie dostała Nagrodę Nobla']]);return{q:`Co wydarzyło się w roku <b>${x[0]}</b>?`,ok:x[1],bad:[x[2],x[3]],expl:`W ${x[0]} roku: ${x[1][0].toLowerCase()+x[1].slice(1)}.`}}),
 O(3,'Dlaczego znajomość historii pomaga unikać błędów?','Bo znając przyczyny dawnych wydarzeń, łatwiej przewidzieć skutki własnych działań',['Bo historia daje gotowe rozwiązania na każdy problem','Bo historia się nie zmienia, a świat też','Bo trzeba pamiętać wszystkie daty'],'Historia pozwala uczyć się na błędach przodków, ale nie daje gotowych rozwiązań, bo świat się zmienia i każda epoka jest inna.'),
 O(3,'Czy historia jest nauczycielką życia?','I tak, i nie: uczy na błędach i wzorach, ale nie daje gotowych rozwiązań',['Tak, bo daje gotowe rozwiązania na każdą sytuację','Nie, bo nie można się z niej niczego nauczyć','Tak, ale tylko dla historyków'],'Świat się zmienia, a każda epoka jest inna, dlatego historia nie podaje gotowych rozwiązań.'),
 O(3,'Czego uczysz się na lekcjach historii?','zbierać informacje o przeszłości i sprawdzać, czy są prawdziwe',['wymyślać legendy','zapamiętywać same daty bez znaczenia','przewidywać pogodę'],'Na historii uczysz się też rozpoznawać przyczyny i skutki wydarzeń oraz tworzyć własną opowieść ze sprawdzonych faktów.')
],
zrodla:[
 O(1,'Do jakiej grupy źródeł należą ustne opowieści o przeszłości?','niematerialnych',['materialnych – pisanych','materialnych – niepisanych','żadnej, bo opowieści nie są źródłem'],'Ustne opowieści, tradycje i obyczaje to źródła niematerialne.'),
 D(1,()=>{const x=P(SRC);return{q:`Do jakiej grupy źródeł należy: <b>${x[0]}</b>?`,ok:SRCN[x[1]],bad:SRCN.filter((_,i)=>i!==x[1]),expl:`${x[0][0].toUpperCase()+x[0].slice(1)} to źródło: ${SRCN[x[1]]}.`}}),
 O(1,'Książki, dokumenty i gazety to źródła:','materialne pisane',['materialne niepisane','niematerialne'],'Źródła pisane to książki, dokumenty i gazety.'),
 SQ(2,'Przyporządkuj do właściwego typu źródeł.',SRCN,SRC,5,listExpl),
 O(2,'Budowle, dzieła sztuki i dawne przedmioty to źródła:','materialne niepisane',['materialne pisane','niematerialne'],'To źródła materialne, ale bez tekstu, więc niepisane.'),
 O(2,'Taniec ludowy jest źródłem:','niematerialnym',['materialnym pisanym','materialnym niepisanym'],'Taniec ludowy, tradycja, obyczaje i opowieści to źródła niematerialne.'),
 SQ(3,'Przyporządkuj do właściwego typu źródeł.',SRCN,SRC,7,listExpl),
 O(3,'Które ze źródeł mogło zostać odnalezione na wykopaliskach archeologicznych?','starożytny miecz',['taniec ludowy','opowieść przekazywana ustnie','zwyczaj obchodzenia świąt'],'Miecz to przedmiot (źródło materialne niepisane), więc można go wykopać. Tańca, opowieści i zwyczaju nie da się wykopać, bo są niematerialne.'),
 O(3,'Pamiętnik babci należy do źródeł:','materialnych pisanych',['materialnych niepisanych','niematerialnych'],'Pamiętnik jest przedmiotem z tekstem, czyli to źródło materialne pisane.'),
 O(1,'Co jest źródłem historycznym?','każdy ślad działalności człowieka z przeszłości',['tylko gruba kronika','tylko budowla','tylko to, co napisał król'],'Źródłem może być wszystko, od kroniki po garnek, od budowli po gazetę i wspomnienia starszej osoby.'),
 O(1,'Kto pomaga historykom w odkrywaniu przeszłości, szukając śladów pod ziemią?','archeolodzy',['piekarze','kronikarze z XXI wieku','żeglarze'],'Archeolodzy szukają materialnych śladów działalności człowieka, m.in. na wykopaliskach.'),
 O(2,'Czym są wykopaliska?','pracami, które pozwalają odnaleźć przedmioty ukryte pod ziemią',['dawnymi budowlami','książkami o przeszłości','zbiorem praw'],'Wykopaliska to ważna metoda pracy archeologów. Wymagają dużej cierpliwości.'),
 O(2,'Czego dowiadujemy się dzięki archeologom?','jak dawniej budowano domy, jakich używano narzędzi i co jedzono',['kto wygra następne wybory','jaka będzie pogoda','jak wyglądają baśnie'],'Przedmioty znajdowane przez archeologów to źródła historyczne.'),
 O(2,'Najstarsze źródło z nazwą „Polska” to:','moneta z czasów Bolesława Chrobrego',['kronika Kadłubka','list z XX wieku','gazeta'],'Ta moneta sprzed tysiąca lat ma zaledwie 19 mm średnicy. Źródło historyczne może być bardzo małe.'),
 NM(2,()=>({q:'Moneta z czasów Bolesława Chrobrego, pierwsze źródło z nazwą „Polska”, ma średnicę tylko... Ile milimetrów?',fields:[F('średnica monety (mm)',19,'n')],expl:'Moneta ma zaledwie 19 mm średnicy.',hint:'Mniej niż 2 cm.'})),
 O(3,'Co wytwarzamy obecnie, może w przyszłości stać się:','źródłem historycznym',['legendą','baśnią','wykopaliskiem'],'Wszystko, co wytwarzamy, może stać się źródłem historycznym.'),
 O(3,'Potrawy wigilijne należą do źródeł:','niematerialnych (to część tradycji)',['materialnych pisanych','materialnych niepisanych'],'Zwyczaje wigilijne, w tym potrawy, są częścią naszej tradycji.'),
 O(3,'Co pokazują historykom stare gazety?','czym dawniej interesowali się ludzie',['jaka będzie pogoda','jak zbudować zamek','kto napisał baśnie'],'Stare gazety to źródła materialne pisane. Dzieła sztuki z kolei pomagają badać historię mody.')
],
wiary:[
 O(1,'Wiarygodność źródła to:','to, na ile zawarte w nim informacje są pewne',['to, jak dawno źródło powstało','to, jak duże jest źródło','to, ile kosztuje źródło'],'Historycy oceniają wiarygodność, by wiedzieć, czy źródłu można ufać.'),
 O(1,'Kto ocenia wiarygodność źródeł historycznych?','historycy',['piekarze','kierowcy','tylko nauczyciele matematyki'],'Ocena wiarygodności to ważny etap pracy historyka.'),
 O(1,'Dlaczego trzeba być ostrożnym przy badaniu źródeł?','Bo kroniki bywają nieprawdziwe, dokumenty fałszowane, a świadkowie nie pamiętają szczegółów',['Bo wszystkie źródła mówią prawdę','Bo źródła są zawsze zbyt małe','Bo nikt ich nie czyta'],'Świadkowie wydarzeń czasem przedstawiają swoje opinie jako fakty.'),
 SQ(1,'Fakt czy opinia?',['fakt','opinia'],[['Krzysztof Kolumb odkrył Amerykę w 1492 roku.',0],['Polska odzyskała niepodległość w 1918 roku.',0],['Maria Skłodowska-Curie dostała Nagrodę Nobla w 1911 roku.',0],['Dawniej było lepiej niż dziś.',1],['Najpiękniejszą budowlą świata jest zamek.',1],['Historia jest nudna.',1]],4,(ch,c)=>ch.map(p=>p[0]+' – '+c[p[1]]).join(' ')+' Fakt można sprawdzić w źródłach, a opinia to czyjś pogląd.'),
 O(2,'Od czego zaczyna historyk ocenę wiarygodności źródła?','od ustalenia, kto, kiedy i w jakim celu je stworzył',['od wyrzucenia źródła','od porównania z baśnią','od zgadywania'],'Potem historyk porównuje treść źródła z innymi relacjami i dostępnymi wiadomościami.'),
 O(2,'Jak historyk sprawdza, czy źródło mówi prawdę, po ustaleniu autora i celu?','porównuje jego treść z innymi źródłami',['pyta tylko jednego świadka','wierzy w każde słowo','czeka na lepszą pogodę'],'Porównanie z innymi źródłami to ważny etap oceny wiarygodności.'),
 Ord(2,'Ułóż etapy pracy historyka nad wzmianką z kroniki o bitwie na Psim Polu.',['Wzmianka w kronice','Pierwsze pytania o wiarygodność opisu','Porównanie z innymi źródłami','Badanie, co napisali inni historycy i archeolodzy','Wyciągnięcie wniosków i napisanie książki lub artykułu'],'Historyk czyta wzmiankę, zadaje pytania, porównuje źródła, bada stan wiedzy, a na końcu wyciąga wnioski.'),
 O(2,'Dlaczego historycy uznali wzmiankę Kadłubka o bitwie na Psim Polu za niewiarygodną?','Bo wcześniejsi kronikarze o niej milczą, a archeolodzy nie znaleźli śladów starcia',['Bo kronika była za gruba','Bo Kadłubek nie umiał pisać','Bo bitwa odbyła się w nocy'],'Wniosek: do bitwy na Psim Polu nie doszło.'),
 O(3,'W jaki sposób praca archeologów wspiera działania historyków?','Archeolodzy szukają materialnych śladów, które potwierdzają lub podważają opisy ze źródeł pisanych',['Archeolodzy piszą kroniki za historyków','Archeolodzy zastępują historyków','Nie wspierają ich wcale'],'Na Psim Polu archeolodzy nie znaleźli żadnych śladów starcia, co pomogło ocenić kronikę.'),
 O(3,'Które pytanie pomaga ocenić wiarygodność kroniki?','Czy zapis kronikarza potwierdzają inne źródła?',['Czy kronika ma ładną okładkę?','Czy kronikarz lubił zwierzęta?','Czy kronika jest ciężka?'],'Historyk sprawdza, czy inne źródła potwierdzają opis wydarzenia.'),
 O(3,'Świadek opowiada o wydarzeniu i swoją opinię przedstawia jako fakt. Co robi historyk?','sprawdza relację w innych źródłach',['przyjmuje ją bez sprawdzania','wyrzuca wszystkie relacje świadków','zmienia fakty na własne'],'Świadkowie już nie pamiętają szczegółów lub mylą opinie z faktami.')
],
przyczyny:[
 O(1,'Jednym z ulubionych pytań historyków jest:','dlaczego?',['ile to kosztuje?','kto jest najsilniejszy?','jaka będzie pogoda?'],'Historycy starają się ustalić, dlaczego doszło do danego faktu.'),
 O(1,'Przyczyny wydarzenia to:','działania lub zdarzenia, które do niego doprowadziły',['dalsze przemiany, jakie ono wywołało','jego data','miejsce, w którym się odbyło'],'Przyczyny odpowiadają na pytanie: dlaczego do tego doszło?'),
 O(1,'Skutki wydarzenia to:','dalsze przemiany, jakie ono wywołało',['działania, które do niego doprowadziły','nazwiska uczestników','jego opis w kronice'],'Skutki odpowiadają na pytanie: co z tego wynikło?'),
 O(1,'Kto wynalazł druk?','niemiecki drukarz Jan Gutenberg',['Mikołaj Kopernik','Kleopatra','Bolesław Chrobry'],'Druk to jeden z najważniejszych wynalazków ludzkości.'),
 SQ(2,'Przyczyna czy skutek wynalezienia druku?',['przyczyna','skutek'],[['powolne, ręczne wytwarzanie książek',0],['bardzo wysoka cena książek',0],['obniżenie cen książek',1],['rozwój szkolnictwa',1],['rozwój kultury i literatury',1]],4,(ch,c)=>ch.map(p=>p[0]+' – '+c[p[1]]).join('; ')+'.'),
 Ord(2,'Ułóż wydarzenia w porządku przyczynowo-skutkowym.',['Książki powstają ręcznie, są bardzo drogie','Jan Gutenberg wynajduje druk','Książki tanieją, rozwija się szkolnictwo'],'Przyczyna (drogie, ręcznie robione książki) prowadzi do wydarzenia (druk), a ono do skutków (tańsze książki, rozwój szkolnictwa i kultury).'),
 O(2,'Co było wydarzeniem w schemacie przyczyn i skutków druku?','wynalezienie druku przez Jana Gutenberga',['wysoka cena książek','rozwój szkolnictwa','ręczne przepisywanie książek'],'Przyczyny były przed wydarzeniem, a skutki po nim.'),
 O(3,'Związki przyczynowo-skutkowe to:','związki między wydarzeniami z przeszłości, z których jedno bezpośrednio prowadziło do drugiego',['wszystkie wydarzenia z jednego roku','związki rodzinne między królami','daty ułożone od najstarszej do najnowszej'],'Zrozumienie tych związków ułatwiają schematy z podręcznika.'),
 O(3,'Dlaczego wynalezienie druku było jednym z najważniejszych wynalazków ludzkości?','Obniżyło ceny książek i przyczyniło się do rozwoju szkolnictwa, kultury i literatury',['Bo wynalazł go król Polski','Bo książki stały się droższe','Bo zlikwidowano szkoły'],'Druk sprawił, że książki stały się tańsze i bardziej dostępne.'),
 SQ(3,'Przyczyna czy skutek wynalezienia druku?',['przyczyna','skutek'],[['powolne, ręczne wytwarzanie książek',0],['bardzo wysoka cena książek',0],['obniżenie cen książek',1],['rozwój szkolnictwa',1],['rozwój kultury i literatury',1]],5,(ch,c)=>ch.map(p=>p[0]+' – '+c[p[1]]).join('; ')+'.')
],
rodzina:[
 O(1,'Skąd najczęściej czerpiemy wiadomości o historii rodziny?','z opowieści krewnych i pamiątek rodzinnych',['z prognozy pogody','tylko z gazet','z podręcznika do matematyki'],'Główne źródła historii rodziny to opowieści krewnych i pamiątki rodzinne.'),
 O(1,'Krewni to:','osoby połączone więzami krwi, pochodzące od wspólnego przodka',['wszyscy ludzie mieszkający w jednej wsi','koledzy z klasy','sąsiedzi'],'Krewni mają wspólnego przodka.'),
 O(1,'Pokolenie to:','grupa osób w podobnym wieku',['wszyscy ludzie z jednej rodziny','osoby o tym samym nazwisku','jeden dom'],'Np. dzieci to jedno pokolenie, a rodzice kolejne.'),
 O(1,'Które z poniższych to pamiątka rodzinna?','zdjęcie pradziadka',['bilet na dzisiejszy autobus','paragon ze sklepu','ulotka reklamowa'],'Pamiątki rodzinne to przedmioty związane z rodziną: zdjęcia, dokumenty, listy.'),
 O(2,'Dlaczego do zrozumienia zegarka dziadka potrzebna jest opowieść?','Bo dopiero opowieść mówi, dla kogo był ważny i z jakimi wydarzeniami się wiąże',['Bo zegarek bez opowieści się psuje','Bo opowieść zastępuje baterię','Nie potrzeba jej'],'Aby zrozumieć pamiątkę, trzeba poznać towarzyszące jej opowieści.'),
 O(2,'Jak dawniej przekazywano rodzinne historie?','ustnie, z pokolenia na pokolenie',['przez internet','w gazetach codziennych','nie przekazywano ich wcale'],'Dziś taką relację możemy łatwo nagrać.'),
 O(2,'Jak dziś najłatwiej ocalić rodzinną opowieść od zapomnienia?','nagrać ją',['zapomnieć o niej','schować ją do szuflady','przekazać tylko jednej osobie'],'Nagranie pozwala zachować opowieść dla przyszłych pokoleń.'),
 SQ(2,'Opowieść krewnych czy pamiątka rodzinna?',['opowieść krewnych','pamiątka rodzinna'],[['Dziadek wspomina swoje dzieciństwo.',0],['Babcia opowiada o swojej pracy.',0],['Pradziadek opisuje dawny dom.',0],['Stare zdjęcia.',1],['Listy sprzed lat.',1],['Zegarek po prapradziadku.',1],['Pamiętnik.',1],['Dokumenty rodziny.',1]],5,listExpl),
 O(3,'Genealogia to:','nauka zajmująca się badaniem historii rodziny i więzi między jej członkami',['nauka o pogodzie','sztuka rysowania portretów','nauka o mierzeniu czasu'],'Genealogia pomaga zrozumieć, kim kto jest w rodzinie.'),
 O(3,'Które źródło wiedzy o rodzinie jest niematerialne?','opowieść babci',['zdjęcie','list','dokument'],'Opowieść to źródło niematerialne. Zdjęcie, list i dokument są przedmiotami.')
],
drzewo:[
 O(1,'Drzewo genealogiczne to:','schemat przedstawiający powiązania między członkami rodziny z różnych pokoleń',['rysunek prawdziwego drzewa w ogrodzie','lista zakupów rodziny','mapa miejscowości'],'Pokazuje, kto jest z kim spokrewniony.'),
 O(1,'Gdzie na drzewie genealogicznym umieszczamy najstarszych krewnych?','na dole, na pniu drzewa',['na górze','pośrodku zawsze','nie umieszczamy ich'],'Z najstarszych przodków „wyrasta” reszta rodziny.'),
 O(1,'Gdzie na drzewie genealogicznym umieszczamy najmłodszych krewnych?','na górze, na szczycie drzewa',['na dole','na pniu','obok najstarszych'],'Na szczycie drzewa są najmłodsi.'),
 famRole(1),
 famRole(1),
 O(2,'Jakie informacje zwykle umieszczamy na drzewie genealogicznym?','imiona, nazwiska i daty życia bliskich',['adresy i numery telefonów','oceny szkolne','ceny pamiątek'],'Można dodać też zawody, dokonania i zdjęcia.'),
 D(2,()=>{const p=fam();return{q:famHTML(p)+'<br>Ile pokoleń przedstawiono na tym drzewie?',ok:'4',bad:['2','3','5'],expl:'Cztery poziomy: najstarsi na dole, potem dziadkowie i ich dzieci, rodzice, a na górze najmłodsi.'}}),
 D(2,()=>{const p=fam();return{q:famHTML(p)+'<br>Kto należy do najstarszego pokolenia na tym drzewie?',ok:`${p.pb} i ${p.pd}`,bad:[`${p.bab} i ${p.dz}`,`${p.mama} i ${p.tata}`,`${p.sis} i ${p.bro}`],expl:`Najstarsi przodkowie są na samym dole, na pniu: ${p.pb} i ${p.pd}.`}}),
 famRole(2),
 famRole(2),
 SQ(3,'Odczytaj z drzewa Ani, kim są dla niej wymienione osoby.<div class="tree"><div class="tr"><span class="tl">góra – najmłodsi</span><span class="tb">Ania</span><span class="tb">Tomek</span><span class="tb">Zuzia</span></div><div class="tr"><span class="tb">Jan 💍 Barbara</span><span class="tb">Andrzej 💍 Laura</span></div><div class="tr"><span class="tl">dół – najstarsi</span><span class="tb">Antonina 💍 Ryszard</span></div><p class="tdesc">💍 = małżeństwo. Antonina i Ryszard mają dzieci: Barbarę i Andrzeja. Jan i Barbara mają dzieci: Anię, Tomka i Zuzię. Laura jest żoną Andrzeja.</p></div>',['mama','tata','dziadek','babcia','wujek','ciocia (żona wujka)'],[['Barbara',0],['Jan',1],['Ryszard',2],['Antonina',3],['Andrzej',4],['Laura',5]],4,(ch,c)=>listExpl(ch,c)+' Barbara jest mamą Ani, a jej rodzice to Antonina i Ryszard.'),
 famRole(3),
 famRole(3)
],
tradycje:[
 O(1,'Rodzinna tradycja to:','element łączący członków rodziny, np. zwyczaje',['każda rzecz kupiona w sklepie','tylko stare meble','przypadkowe spotkanie'],'Tradycje wzmacniają poczucie więzi.'),
 D(1,()=>{const ok=P(NOTRAD);return{q:'Które z poniższych <b>nie jest</b> rodzinną tradycją?',ok,bad:pickN(TRAD,3),expl:`„${ok}” nie jest tradycją rodzinną. Tradycją są np. wspólne obchody świąt i przepis na ciasto przekazywany przez pokolenia.`}}),
 D(1,()=>{const ok=P(TRAD);return{q:'Które z poniższych może być częścią rodzinnej tradycji?',ok,bad:pickN(NOTRAD,3),expl:`„${ok}” może być częścią rodzinnej tradycji.`}}),
 O(2,'Kiedy najczęściej przypominamy sobie o rodzinnej tradycji?','w czasie planowania spotkań świątecznych',['podczas lekcji matematyki','gdy robimy zakupy','nigdy'],'Staramy się wtedy, by przebiegały jak zwykle.'),
 O(2,'Po co są tradycje rodzinne?','wzmacniają więzi i pozwalają rodzinie utrzymać stały, bliski kontakt',['żeby rodzina się nie spotykała','żeby kłócić się o święta','nie służą do niczego'],'Tradycje łączą członków rodziny.'),
 O(2,'Co oprócz zwyczajów może składać się na tradycję rodzinną?','wykonywanie tego samego zawodu, zamiłowanie do muzyki lub sportu, przepis na ciasto',['tylko liczba pokoi w domu','tylko kolor ścian','tylko nazwisko'],'Tradycja to nie tylko zwyczaje.'),
 O(3,'Rodzina od pokoleń piecze na święta ciasto według tego samego przepisu. Co to jest?','rodzinna tradycja',['przypadek','dowód, że dziadek był królem','źródło materialne pisane'],'Przepis przekazywany przez dziesięciolecia jest częścią tradycji rodzinnej.'),
 O(3,'Do jakiej grupy źródeł historycznych należy tradycja rodzinna?','do źródeł niematerialnych',['do źródeł materialnych pisanych','do źródeł materialnych niepisanych','do żadnej'],'Tradycja, obyczaje i opowieści to źródła niematerialne.')
],
chrono:[
 O(1,'Chronologia to:','nauka o mierzeniu czasu',['nauka o roślinach','zbiór legend','mapa'],'Pomaga ustalać daty wydarzeń.'),
 O(1,'Porządek chronologiczny to układ wydarzeń:','od najdawniejszego do najnowszego',['od najnowszego do najdawniejszego','alfabetyczny','losowy'],'Dzięki temu łatwiej zrozumieć, jak wydarzenia mogły na siebie wpływać.'),
 O(1,'Na osi czasu najstarsze wydarzenia umieszczamy:','po lewej stronie',['po prawej stronie','na górze','pośrodku'],'Najnowsze są po prawej.'),
 O(1,'Co pokazuje strzałka na końcu osi czasu?','w którą stronę płynie czas',['gdzie jest północ','które wydarzenie jest najważniejsze','ile lat trwa epoka'],'Czas płynie od lewej do prawej.'),
 O(1,'Skąd pochodzi słowo „chronologia”?','od imienia greckiego boga Chronosa, który miał rządzić czasem',['od nazwy rzeki Nil','od imienia rzymskiego cesarza','od słowa „zegar”'],'Artyści ukazywali Chronosa jako skrzydlatego starca z kosą.'),
 O(2,'Co dają nam daty ułożone w porządku chronologicznym?','łatwiej zrozumieć, jak wydarzenia na siebie wpływały, oraz ustalić ich przyczyny i skutki',['nic, daty są niepotrzebne','tylko ładniejszy rysunek','wiemy, kto był mądrzejszy'],'Chronologia pomaga w poznaniu przyczyn i skutków.'),
 O(2,'Rysujesz oś czasu rodziny. Gdzie zaznaczysz narodziny dziadków?','po lewej stronie, bo urodzili się najwcześniej',['po prawej stronie','na samym końcu strzałki','w środku, zawsze'],'Po lewej narodziny dziadków, w środku rodziców, po prawej nasze.'),
 O(2,'Na osi czasu rodziny: narodziny babci 1951, mamy 1984, moje 2016. Kto urodził się najpóźniej?','ja (2016)',['babcia (1951)','mama (1984)','wszyscy w tym samym roku'],'Im większa data (w naszej erze), tym później.'),
 OrdD(2,'Ułóż wydarzenia w porządku chronologicznym.',()=>{const e=pickN(EV.filter(x=>x.v>0),4).sort((a,b)=>a.v-b.v);return{steps:e.map(x=>x.t),expl:'Od najdawniejszego: '+e.map(x=>x.t).join(' → ')+'.'}}),
 SQ(3,'Górna czy dolna oś na osi czasu w podręczniku?',['górna oś','dolna oś'],[['nazwy epok historycznych',0],['daty początkowe i końcowe epok',0],['kolorem oznaczona epoka omawianego tematu',0],['stulecia',1],['najważniejsze wydarzenia',1],['okres, o którym będzie mowa na lekcji',1]],4,listExpl),
 OrdD(3,'Ułóż wydarzenia w porządku chronologicznym. Uważaj na daty p.n.e.!',()=>{const e=[...EV.filter(x=>x.v<0),...pickN(EV.filter(x=>x.v>0),4)].sort((a,b)=>a.v-b.v);return{steps:e.map(x=>x.t),expl:'W p.n.e. większa liczba oznacza wcześniejszy rok. Kolejność: '+e.map(x=>x.t).join(' → ')+'.'}}),
 O(3,'Który rok jest najdawniejszy?','3400 rok p.n.e.',['44 rok p.n.e.','1 rok n.e.','80 rok n.e.'],'Przed naszą erą liczby maleją w stronę 1 roku n.e., więc 3400 p.n.e. jest najdawniejszy.')
],
jedn:[
 O(1,'Ile dni ma rok?','365 lub 366',['100','12','30'],'Rok przestępny ma 366 dni.'),
 O(1,'Wiek, inaczej stulecie, to:','100 lat',['10 lat','1000 lat','365 dni'],'Wiek = 100 lat.'),
 O(1,'Tysiąclecie to:','1000 lat, czyli 10 wieków',['100 lat','10 lat','10 000 lat'],'Tysiąclecie = 10 wieków.'),
 O(1,'W którym wieku żyjemy?','dwudziestym pierwszym',['dziewiętnastym','dwudziestym','dwudziestym drugim'],'Trwa XXI wiek.'),
 O(2,'Jak inaczej nazywamy wiek?','stulecie',['tysiąclecie','dziesięciolecie','rok'],'Wiek i stulecie to to samo.'),
 NM(2,()=>{const a=R(2,9),b=R(2,5),c=R(2,6);return{q:'Zamień jednostki czasu.',fields:[F(`${a} ${plural(a,'wiek','wieki','wieków')} to`,a*100,'n',{unit:'lat'}),F(`${b} tysiąclecia to`,b*10,'n',{unit:'wieków'}),F(`${c*100} lat to`,c,'n',{unit:'wieków'})],expl:`Wiek to 100 lat, tysiąclecie to 10 wieków. ${a}·100 = ${a*100}, ${b}·10 = ${b*10}, ${c*100}:100 = ${c}.`}}),
 NM(2,()=>{const a=R(2,6)*1000,b=R(2,9)*100;return{q:'Ile to jest?',fields:[F(`${a/1000} ${plural(a/1000,'tysiąclecie','tysiąclecia','tysiącleci')} to`,a,'n',{unit:'lat'}),F(`${b} lat to`,b/100,'n',{unit:'wieków'}),F(`${a/1000} ${plural(a/1000,'tysiąclecie','tysiąclecia','tysiącleci')} to`,a/100,'n',{unit:'wieków'})],expl:'1 tysiąclecie = 1000 lat = 10 wieków.'}}),
 NM(3,()=>({q:'Ile pełnych wieków upłynęło od 1 roku n.e. do dziś?',fields:[F('Pełnych wieków:',Math.floor((CUR-1)/100),'n',{unit:'wieków'})],expl:`Od 1 roku n.e. do ${CUR} roku upłynęło ${CUR-1} lat, czyli ${Math.floor((CUR-1)/100)} pełnych wieków.`,hint:'Odejmij 1 od obecnego roku (nie było roku zerowego), a potem podziel przez 100 i weź pełne wieki.'})),
 O(3,'Kiedy skończyło się drugie tysiąclecie?','31 grudnia 2000 roku',['31 grudnia 1999 roku','1 stycznia 2000 roku','31 grudnia 2001 roku'],'Tysiąclecia zachowują się jak wieki: kończą się w roku z trzema zerami na końcu.'),
 O(3,'Jakimi jednostkami czasu posługujemy się na lekcjach historii?','dzień, miesiąc, rok, wiek (stulecie) i tysiąclecie',['tylko godzinami i minutami','tylko dniami','tylko sekundami'],'Poznajemy większe jednostki: wiek i tysiąclecie.')
],
ery:[
 O(1,'Na jakie dwie ery dzielimy dzieje ludzkości?','przed naszą erą (p.n.e.) i naszą erę (n.e.)',['starą i nową','wczesną i późną','ciemną i jasną'],'Skróty: p.n.e. i n.e.'),
 O(1,'Od czego w Europie liczymy czas?','od narodzin Jezusa z Nazaretu',['od budowy piramid','od wynalezienia druku','od odkrycia Ameryki'],'To 1 rok naszej ery.'),
 O(1,'Co znaczy skrót p.n.e.?','przed naszą erą',['po naszej erze','początek nowej epoki','piąta noc ery'],'To czasy przed narodzinami Jezusa z Nazaretu.'),
 O(1,'Jaki wynalazek wyznacza początek historii?','pismo',['koło','druk','zegar'],'Od wynalezienia pisma zaczyna się historia. Wcześniejsze czasy to prehistoria.'),
 O(1,'Czasy przed wynalezieniem pisma to:','prehistoria',['starożytność','średniowiecze','współczesność'],'Prehistoria poprzedza historię.'),
 O(2,'Co następuje bezpośrednio po 1 roku p.n.e.?','1 rok n.e.',['rok zerowy','2 rok p.n.e.','2 rok n.e.'],'Nie było roku zerowego: po 31 grudnia 1 roku p.n.e. następuje 1 stycznia 1 roku n.e.'),
 Ord(2,'Ułóż lata na przełomie er od najdawniejszego.',['2 rok p.n.e.','1 rok p.n.e.','1 rok n.e.','2 rok n.e.'],'Na przełomie er: 2 p.n.e., 1 p.n.e., 1 n.e., 2 n.e.'),
 O(2,'Od jak dawna ludzie żyją na Ziemi?','od około 300 tysięcy lat',['od 300 lat','od 3000 lat','od 30 milionów lat'],'Historycy zajmują się jednak tylko niewielką częścią tego okresu: od wynalezienia pisma.'),
 SQ(2,'Prehistoria czy historia?',['prehistoria','historia'],[['czasy przed wynalezieniem pisma',0],['okres, z którego nie ma zapisów pisanych',0],['czasy, o których czytamy w dawnych zapisach',1],['czasy po wynalezieniu pisma',1]],4,listExpl),
 D(2,()=>{const a=R(60,900);return{q:'Który z tych lat jest <b>najdawniejszy</b>?',ok:`${a} rok p.n.e.`,bad:[`${Math.max(1,a-R(5,50))} rok p.n.e.`,`${R(2,200)} rok n.e.`,`1 rok n.e.`],expl:'Przed naszą erą im większa liczba, tym wcześniejszy rok. Lata n.e. są późniejsze niż wszystkie lata p.n.e.'}}),
 O(3,'Dlaczego historia zaczyna się od wynalezienia pisma?','Dzięki pismu znamy nazwy dawnych miast i państw i możemy ustalić, jak toczyło się życie ich mieszkańców',['Bo wcześniej nikt nie żył','Bo pismo wynaleziono w 1 roku n.e.','Bo historycy nie lubią malowideł'],'Pismo daje historykom źródła.'),
 O(3,'Czy w historii był rok zerowy?','Nie, po 1 roku p.n.e. od razu następuje 1 rok n.e.',['Tak, między erami','Tak, ale tylko w Polsce','Był, ale nie liczymy go'],'To dlatego przy obliczeniach między różnymi erami odejmujemy 1.')
],
epoki:[
 O(1,'Jaką nazwę nosi pierwsza epoka historyczna?','starożytność',['średniowiecze','nowożytność','prehistoria'],'Zaczyna się około 3400 roku p.n.e., od wynalezienia pisma.'),
 Ord(1,'Ułóż epoki historyczne od najstarszej.',['starożytność','średniowiecze','nowożytność','współczesność'],'Starożytność → średniowiecze → nowożytność → współczesność.'),
 D(1,()=>{const x=P(EPDESC);return{q:`Do której epoki należą: <b>${x[0]}</b>?`,ok:EPO[x[1]],bad:EPO.filter((_,i)=>i!==x[1]),expl:`${x[0][0].toUpperCase()+x[0].slice(1)} to ${EPO[x[1]]}.`}}),
 D(1,()=>{const p=P(PAIRS);return{q:`Co wydarzyło się w <b>${p[0]}</b>?`,ok:p[1],bad:pickN(PAIRS.filter(x=>x!==p).map(x=>x[1]),3),expl:`W ${p[0]}: ${p[1]}.`}}),
 SQ(2,'Do której epoki należą te czasy?',EPO,EPDESC,6,listExpl),
 D(2,()=>{const p=P(PAIRS);return{q:`Kiedy: <b>${p[1]}</b>?`,ok:p[0],bad:pickN(PAIRS.filter(x=>x!==p).map(x=>x[0]),3),expl:`${p[1][0].toUpperCase()+p[1].slice(1)}: ${p[0]}.`}}),
 D(2,()=>{const bc=R(0,4)===0;const y=bc?R(30,3300):R(1,2024);const yy=[476,1492,1918].includes(y)?y+1:y;const e=epokaOf(yy,bc);return{q:`Do której epoki należy rok <b>${yy}${bc?' p.n.e.':''}</b>?`,ok:EPO[e],bad:EPO.filter((_,i)=>i!==e),expl:`Granice epok: starożytność do 476 roku, średniowiecze 476–1492, nowożytność 1492–1918, współczesność od 1918. Rok ${yy}${bc?' p.n.e.':''} to ${EPO[e]}.`}}),
 O(2,'Która epoka jest najdłuższa?','starożytność (około 3900 lat)',['średniowiecze (1016 lat)','nowożytność (426 lat)','współczesność'],'Epoki bliższe naszym czasom są dużo krótsze od dawniejszych.'),
 O(3,'Co można powiedzieć o długości epok historycznych?','im bliższe naszym czasom, tym są krótsze',['wszystkie trwają tyle samo','im bliższe naszym czasom, tym są dłuższe','współczesność jest najdłuższa'],'Starożytność ~3900 lat, średniowiecze 1016, nowożytność 426, współczesność od 1918.'),
 NM(3,()=>({q:'Oblicz, ile lat trwały epoki (od daty początku do daty końca).',fields:[F('średniowiecze (476–1492)',1016,'n',{unit:'lat'}),F('nowożytność (1492–1918)',426,'n',{unit:'lat'}),F(`współczesność (od 1918 do ${CUR})`,CUR-1918,'n',{unit:'lat'})],expl:`1492 − 476 = 1016, 1918 − 1492 = 426, ${CUR} − 1918 = ${CUR-1918}.`})),
 Ord(3,'Kiedy skończyło się średniowiecze? Ułóż wskazywane wydarzenia chronologicznie.',['połowa XV wieku: Jan Gutenberg wynalazł druk','1453 rok: Turcy zdobyli Konstantynopol','1492 rok: Krzysztof Kolumb odkrył Amerykę','1543 rok: Mikołaj Kopernik ogłosił, że Ziemia kręci się wokół Słońca'],'Połowa XV w. (ok. 1450), 1453, 1492, 1543.'),
 O(3,'Dlaczego historycy wskazują kilka wydarzeń jako koniec średniowiecza?','Bo nie zawsze da się łatwo ustalić, kiedy kończy się epoka, i kilka równie ważnych wydarzeń o tym decyduje',['Bo średniowiecze skończyło się kilka razy','Bo nie znają dat','Bo każdy kraj miał inny rok zerowy'],'W podręczniku w ramce „Dowiedz się więcej”.')
],
rzym:[
 D(1,()=>{const n=R(1,20);return{q:`Zapisz liczbę <b>${n}</b> cyframi rzymskimi.`,ok:toRoman(n),bad:rnear(n),expl:`${n} = ${toRoman(n)}.`}}),
 D(1,()=>{const n=R(1,20);return{q:`Jaką liczbę oznacza zapis <b>${toRoman(n)}</b>?`,ok:String(n),bad:near(n),expl:`${toRoman(n)} = ${n}.`}}),
 D(1,()=>{const c=P([['I',1],['V',5],['X',10],['L',50],['C',100],['D',500],['M',1000]]);return{q:`Ile wynosi znak <b>${c[0]}</b>?`,ok:String(c[1]),bad:pickN(['1','5','10','50','100','500','1000'].filter(x=>x!==String(c[1])),3),expl:'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.'}}),
 O(2,'Do czego na lekcjach historii używamy liczb rzymskich?','do oznaczania wieków, tysiącleci i miesięcy',['do zapisu godzin','do liczenia kroków','do zapisu temperatury'],'Np. XXI wiek.'),
 D(2,()=>{const n=P([R(21,39),R(40,99)]);return{q:`Zapisz liczbę <b>${n}</b> cyframi rzymskimi.`,ok:toRoman(n),bad:rnear(n),expl:`${n} = ${toRoman(n)}.`}}),
 NM(2,()=>{const a=R(21,39),b=R(41,69),c=R(71,99);return{q:'Zapisz cyframi rzymskimi (wielkimi literami).',fields:[a,b,c].map(n=>F(`${n}`,toRoman(n),'r',{ph:'np. XIV'})),expl:[a,b,c].map(n=>`${n} = ${toRoman(n)}`).join(', ')+'.'}}),
 O(2,'Rzymianin stoi przy tablicy „DO RZYMU CLXVI km”. Ile kilometrów dzieli go od Rzymu?','166',['116','176','616'],'C = 100, L = 50, X = 10, V = 5, I = 1, więc CLXVI = 100 + 50 + 10 + 5 + 1 = 166.'),
 NM(3,()=>{const a=R(100,399),b=R(400,899),c=P([R(900,1000),R(1001,1500)]);return{q:'Zapisz cyframi rzymskimi (wielkimi literami).',fields:[a,b,c].map(n=>F(`${n}`,toRoman(n),'r',{ph:'np. CXIV'})),expl:[a,b,c].map(n=>`${n} = ${toRoman(n)}`).join(', ')+'.'}}),
 NM(3,()=>{const a=R(21,99),b=R(100,399),c=R(400,1200);return{q:'Zapisz liczbami arabskimi.',fields:[a,b,c].map(n=>F(toRoman(n),n,'n')),expl:[a,b,c].map(n=>`${toRoman(n)} = ${n}`).join(', ')+'.'}}),
 D(3,()=>{const n=R(400,1500);return{q:`Jaką liczbę oznacza zapis <b>${toRoman(n)}</b>?`,ok:String(n),bad:near(n,[n+100,n-100]),expl:`${toRoman(n)} = ${n}.`}})
],
oblicz:[
 O(1,'Jak obliczamy upływ czasu między wydarzeniami z tej samej ery n.e.?','od daty późniejszej (większej) odejmujemy wcześniejszą (mniejszą)',['dodajemy obie daty','od mniejszej odejmujemy większą','mnożymy daty'],'Np. 1333 − 1310 = 23.'),
 O(1,'Jak obliczamy upływ czasu dla wydarzeń z p.n.e.?','od daty wcześniejszej (większej) odejmujemy późniejszą (mniejszą)',['od mniejszej odejmujemy większą','dodajemy obie daty','dodajemy i odejmujemy 1'],'W p.n.e. wcześniejsze wydarzenie ma większą liczbę. Np. 69 − 30 = 39.'),
 O(1,'Jak obliczamy upływ czasu dla wydarzeń z różnych er?','dodajemy obie daty i odejmujemy 1',['po prostu odejmujemy','po prostu dodajemy','mnożymy przez 2'],'Odejmujemy 1, bo nie było roku zerowego.'),
 D(1,()=>{const b=R(1000,1450),a=R(25,70);return{q:`${P(WHO)} urodził się w ${b} roku, a zmarł w ${b+a} roku. Ile lat żył?`,ok:String(a),bad:near(a,[b-a]),expl:`${b+a} − ${b} = ${a}.`}}),
 O(1,'Dlaczego przy datach z różnych er odejmujemy 1?','bo w historii nie było roku zerowego',['bo tak jest łatwiej','bo rok ma 364 dni','bo każdy wiek ma 99 lat'],'Po 31 grudnia 1 roku p.n.e. od razu następuje 1 stycznia 1 roku n.e.'),
 NM(2,()=>{const b=R(1100,1400),k=R(18,35),r=R(10,45);return{q:`${P(WHO)} urodził się w ${b} roku, został koronowany w ${b+k} roku i zmarł w ${b+k+r} roku.`,fields:[F('Ile lat miał w chwili koronacji?',k,'n',{unit:'lat'}),F('Ile lat panował?',r,'n',{unit:'lat'}),F('Ile lat żył?',k+r,'n',{unit:'lat'})],expl:`Koronacja: ${b+k} − ${b} = ${k}. Panowanie: ${b+k+r} − ${b+k} = ${r}. Życie: ${b+k+r} − ${b} = ${k+r}.`}}),
 NM(2,()=>{const d=R(30,150),a=R(25,60),k=R(10,25);const b=d+a;return{q:`${P(WHO)} urodził się w ${b} roku p.n.e., a zmarł w ${d} roku p.n.e. W ${b-k} roku p.n.e. został władcą.`,fields:[F('Ile lat żył?',a,'n',{unit:'lat'}),F('Ile lat miał, gdy został władcą?',k,'n',{unit:'lat'})],expl:`Odejmujemy od wcześniejszej (większej) daty późniejszą. Życie: ${b} − ${d} = ${a}. Władca: ${b} − ${b-k} = ${k}.`}}),
 SQd(2,'Jak obliczysz upływ czasu? Dobierz sposób.',['późniejsza − wcześniejsza','wcześniejsza − późniejsza','dodaj i odejmij 1'],()=>{const a=R(1000,1400),b=a+R(10,80),c=R(100,300),d=c-R(10,80),e=R(20,200),f=R(20,200);return[[`od ${a} roku n.e. do ${b} roku n.e.`,0],[`od ${R(1100,1500)} roku do ${R(1600,1900)} roku`,0],[`od ${c} roku p.n.e. do ${d} roku p.n.e.`,1],[`od ${R(200,400)} roku p.n.e. do ${R(10,100)} roku p.n.e.`,1],[`od ${e} roku p.n.e. do ${f} roku n.e.`,2],[`od ${R(30,300)} roku p.n.e. do ${R(30,300)} roku n.e.`,2]]},4,'Ta sama era n.e.: późniejsza − wcześniejsza. P.n.e.: wcześniejsza (większa) − późniejsza. Różne ery: dodaj i odejmij 1.'),
 NM(2,()=>({q:'Kazimierz Wielki urodził się w 1310 roku, został koronowany w 1333 roku i zmarł w 1370 roku.',fields:[F('Ile lat żył?',60,'n',{unit:'lat'}),F('Ile lat panował?',37,'n',{unit:'lat'})],expl:'Żył 1370 − 1310 = 60 lat. Panował 1370 − 1333 = 37 lat.'})),
 NM(3,()=>{const a=R(30,120),b=R(20,80),k=R(10,25);const c=a+b-1;return{q:`${P(WHO)} urodził się w ${a} roku p.n.e. i zmarł w ${b} roku n.e. Rządy rozpoczął w wieku ${k} lat.`,fields:[F('Ile lat żył?',a+b-1,'n',{unit:'lat'}),F('W którym roku p.n.e. objął rządy?',a-k,'n',{unit:'rok p.n.e.'})].slice(0,1),expl:`${a} + ${b} − 1 = ${a+b-1}. Nie było roku zerowego, więc odejmujemy 1.`}}),
 NM(3,()=>{const a=R(60,120),c=R(20,a-5),b=R(5,60);return{q:`${P(WHO)} urodził się w ${a} roku p.n.e., rządy rozpoczął w ${c} roku p.n.e., a zmarł w ${b} roku n.e.`,fields:[F('Ile lat żył?',a+b-1,'n',{unit:'lat'}),F('Ile lat panował?',c+b-1,'n',{unit:'lat'})],expl:`Różne ery: dodajemy daty i odejmujemy 1. Życie: ${a} + ${b} − 1 = ${a+b-1}. Panowanie: ${c} + ${b} − 1 = ${c+b-1}.`}}),
 NM(3,()=>{const a=R(1500,1900),b=a+R(20,150),c=R(300,800),d=c-R(5,40),e=R(30,100),f=R(30,100);return{q:'Policz, ile lat upłynęło między podanymi datami.',fields:[F(`Od ${a} roku do ${b} roku minęło`,b-a,'n',{unit:'lat'}),F(`Od ${c} roku p.n.e. do ${d} roku p.n.e. minęło`,c-d,'n',{unit:'lat'}),F(`Od ${e} roku p.n.e. do ${f} roku n.e. minęło`,e+f-1,'n',{unit:'lat'})],expl:`${b} − ${a} = ${b-a}. ${c} − ${d} = ${c-d}. ${e} + ${f} − 1 = ${e+f-1}.`}}),
 NM(3,()=>{const a=R(1800,1990),n=R(100,900);return{q:'Policz, ile lat minęło od podanych dat do dziś.',fields:[F(`Od ${a} roku do ${CUR} roku minęło`,CUR-a,'n',{unit:'lat'}),F(`Od ${n} roku p.n.e. do ${CUR} roku minęło`,n+CUR-1,'n',{unit:'lat'})],expl:`${CUR} − ${a} = ${CUR-a}. ${n} + ${CUR} − 1 = ${n+CUR-1}.`}}),
 NM(3,()=>({q:'Oblicz (przykłady z podręcznika).',fields:[F('Od 1795 roku do 1918 roku minęło',123,'n',{unit:'lat'}),F('Od 753 roku p.n.e. do 476 roku n.e. minęło',1228,'n',{unit:'lat'}),F('Kleopatra VII urodziła się w 69 roku p.n.e. Ile miała lat, gdy w 51 roku p.n.e. została królową?',18,'n',{unit:'lat'}),F('Oktawian August rządził od 27 roku p.n.e. do śmierci w 14 roku n.e. Ile lat panował?',40,'n',{unit:'lat'})],expl:'1918 − 1795 = 123. 753 + 476 − 1 = 1228. 69 − 51 = 18. 27 + 14 − 1 = 40.'}))
],
wiek:[
 O(1,'Jak ustalić wiek dla roku 1410?','odrzucić dwie ostatnie cyfry i dodać 1: 14 + 1 = 15, czyli XV wiek',['dodać 1 do całej liczby','odjąć 1000','podzielić przez 2'],'Metoda: zasłaniamy dwie ostatnie cyfry i dodajemy 1.'),
 D(1,()=>{let y;do{y=R(1000,1999)}while(y%100===0);const c=cent(y);return{q:`Który to wiek? Rok <b>${y}</b>.`,ok:toRoman(c),bad:wnear(c),expl:`${y} → ${Math.floor(y/100)} + 1 = ${c} → ${toRoman(c)} wiek.`}}),
 D(1,()=>{const c=R(10,20);const y=R(c*100-99,c*100-1);return{q:`Do którego wieku należy rok <b>${y}</b>?`,ok:toRoman(c),bad:wnear(c),expl:`${y} → ${Math.floor(y/100)} + 1 = ${c} → ${toRoman(c)} wiek.`}}),
 O(2,'Kiedy trwał XX wiek?','od 1901 do 2000 roku',['od 1900 do 1999 roku','od 2000 do 2100 roku','od 1801 do 1900 roku'],'Wiek zaczyna się w roku kończącym się na 01, a kończy w roku z dwoma zerami na końcu.'),
 D(2,()=>{const c=R(3,20);const y=P([c*100,c*100,R((c-1)*100+1,c*100-1)]);return{q:`Który to wiek? Rok <b>${y}</b>.`,ok:toRoman(c),bad:wnear(c),expl:y%100===0?`Rok ${y} kończy się dwoma zerami, więc nie dodajemy 1: ${y/100} → ${toRoman(c)} wiek (to ostatni rok tego wieku).`:`${y} → ${Math.floor(y/100)} + 1 = ${c} → ${toRoman(c)} wiek.`}}),
 NM(2,()=>{let a;do{a=R(1000,1999)}while(a%100===0);let b;do{b=R(101,999)}while(b%100===0);const c=R(5,19)*100;return{q:'Podaj, na który wiek przypadają wymienione daty (rzymskimi lub arabskimi).',fields:[F(`${a} rok to`,cent(a),'w',{unit:'wiek',ph:'np. XV'}),F(`${b} rok to`,cent(b),'w',{unit:'wiek',ph:'np. VI'}),F(`${c} rok to`,cent(c),'w',{unit:'wiek',ph:'np. XIV'})],expl:`${a} → ${Math.floor(a/100)}+1 = ${cent(a)}; ${b} → ${Math.floor(b/100)}+1 = ${cent(b)}; ${c} kończy się dwoma zerami → ${c/100}.`}}),
 NM(2,()=>{const c=R(5,20);return{q:`Podaj pierwszy i ostatni rok ${toRoman(c)} wieku naszej ery.`,fields:[F('Pierwszy rok:',(c-1)*100+1,'n'),F('Ostatni rok:',c*100,'n')],expl:`${toRoman(c)} wiek trwał od ${(c-1)*100+1} do ${c*100} roku.`}}),
 D(3,()=>{const bc=R(0,1)===1,c=R(2,19);const y=bc?c*100:(c-1)*100+1;const ok=toRoman(c)+(bc?' p.n.e.':'');return{q:`Który wiek zaczął się w roku <b>${y}${bc?' p.n.e.':''}</b>?`,ok,bad:wnear(c,bc),expl:bc?`Wieki p.n.e. zaczynają się w roku z dwoma zerami: ${y} p.n.e. to początek ${ok} wieku.`:`Wieki n.e. zaczynają się w roku kończącym się na 01: ${y} to początek ${ok} wieku.`}}),
 NM(3,()=>{const a=R(30,99),b=R(101,999);let c=R(2,9)*100+R(1,99);return{q:'Podaj, na który wiek p.n.e. przypadają wymienione daty.',fields:[F(`${a} rok p.n.e. to`,cent(a),'w',{unit:'wiek p.n.e.',ph:'np. I'}),F(`${c} rok p.n.e. to`,cent(c),'w',{unit:'wiek p.n.e.',ph:'np. V'}),F(`${Math.floor(b/100)*100} rok p.n.e. to`,cent(Math.floor(b/100)*100),'w',{unit:'wiek p.n.e.',ph:'np. III'})],expl:'Dla p.n.e. stosujemy tę samą metodę: odrzucamy dwie ostatnie cyfry i dodajemy 1 (a gdy są dwa zera, nie dodajemy). Np. 480 p.n.e. → 4 + 1 = V wiek p.n.e.'}}),
 NM(3,()=>{const c=R(2,9);return{q:`Podaj pierwszy i ostatni rok ${toRoman(c)} wieku p.n.e.`,fields:[F('Pierwszy rok (p.n.e.):',c*100,'n'),F('Ostatni rok (p.n.e.):',(c-1)*100+1,'n')],expl:`${toRoman(c)} wiek p.n.e. trwał od ${c*100} roku p.n.e. do ${(c-1)*100+1} roku p.n.e. Np. II wiek p.n.e. to lata 200–101 p.n.e.`}}),
 NM(3,()=>({q:'Który to wiek? (przykłady z podręcznika)',fields:[F('Halina Konopacka zdobyła złoty medal w 1928 roku. To był',20,'w',{unit:'wiek',ph:'np. XX'}),F('Spotkanie Bolesława Chrobrego z Ottonem III w Gnieźnie było w 1000 roku. To był',10,'w',{unit:'wiek',ph:'np. X'}),F('Bitwa pod Termopilami była w 480 roku p.n.e. To był',5,'w',{unit:'wiek p.n.e.',ph:'np. V'})],expl:'1928 → 19 + 1 = XX. 1000 → 10 (dwa zera), czyli X. 480 p.n.e. → 4 + 1 = V wiek p.n.e.'})),
 NM(3,()=>({q:'Które wieki rozpoczynały się w podanych latach?',fields:[F('300 rok p.n.e.',3,'w',{unit:'wiek p.n.e.',ph:'np. III'}),F('301 rok n.e.',4,'w',{unit:'wiek',ph:'np. IV'}),F('1001 rok',11,'w',{unit:'wiek',ph:'np. XI'})],expl:'Wieki p.n.e. zaczynają się w roku z dwoma zerami (300 p.n.e. – III wiek p.n.e.). Wieki n.e. zaczynają się w roku na 01 (301 – IV wiek, 1001 – XI wiek).'}))
],
zegary:[
 O(1,'Co było najstarszym zegarem?','Słońce',['klepsydra','zegar mechaniczny','zegarek cyfrowy'],'Słońce wyznaczało pory roku i godziny.'),
 O(1,'Jak działały pierwsze zegary słoneczne?','wskazywał godzinę cień wbitego w ziemię kija',['wskazówkami','piaskiem','dzwonami'],'Starożytni Egipcjanie i Grecy obserwowali, jak cień się wydłuża i skraca.'),
 O(1,'Kiedy cień kija jest najkrótszy?','w południe',['rano','wieczorem','w nocy'],'Wtedy wiadomo było, że to środek dnia.'),
 O(1,'W jakiej epoce skonstruowano pierwsze zegary mechaniczne?','w średniowieczu',['w starożytności','w nowożytności','we współczesności'],'Miały ciężarki i koła zębate, a ich dzwony biły co godzinę.'),
 O(2,'Co pomagało mierzyć czas, gdy słońce schowało się za chmury albo zapadła noc?','klepsydra z przesypującym się piaskiem',['zegar słoneczny','cień kija','kalendarz'],'Klepsydra wskazuje tylko upływ konkretnego odcinka czasu i po przesypaniu trzeba ją odwrócić.'),
 O(2,'Do czego służyły dzwony dawnych zegarów mechanicznych?','dzięki nim cała okolica wiedziała, że czas na modlitwę, obiad albo sen',['do straszenia ptaków','do zapisu dat','do mierzenia temperatury'],'Dzwony biły co godzinę.'),
 Ord(2,'Ułóż zegary od najstarszych do współczesnych.',['zegar słoneczny','zegar mechaniczny z dzwonami','zegarek kieszonkowy','zegarek na rękę','zegarek cyfrowy'],'Najpierw zegar słoneczny, potem mechaniczny w średniowieczu, kieszonkowy, na rękę i cyfrowy.'),
 SQ(2,'Który zegar ma tę cechę?',['zegar słoneczny','klepsydra','zegar mechaniczny'],[['Wskazuje godzinę cieniem.',0],['Nie działa bez słońca.',0],['Przesypuje się w nim piasek.',1],['Po przesypaniu trzeba go odwrócić.',1],['Ma ciężarki i koła zębate.',2],['Jego dzwony biły co godzinę.',2]],4,listExpl),
 O(3,'Dlaczego zegar słoneczny nie wystarczał, gdy zapadała noc?','bo potrzebował słońca, żeby rzucać cień',['bo był za mały','bo wskazywał tylko rok','bo miał ciężarki'],'Dlatego potrzebne były klepsydry.'),
 O(3,'Co wskazuje klepsydra?','tylko upływ konkretnego odcinka czasu, a nie godzinę',['dokładną godzinę','porę roku','datę'],'To odróżnia ją od zegara.')
],
kal:[
 O(1,'Ile dni potrzebuje Księżyc na przejście przez swoje fazy?','około 29',['około 7','około 100','około 365'],'W ciągu roku przechodzi przez nie około dwunastu razy, dlatego rok ma 12 miesięcy.'),
 O(1,'Dlaczego rok ma 12 miesięcy?','bo Księżyc około dwunastu razy w roku przechodzi przez swoje fazy',['bo tak zdecydował król','bo ludzie mają 12 palców','bo rzeka Nil ma 12 ramion'],'Tak powstał pierwszy kalendarz księżycowy.'),
 O(1,'Kto udoskonalił kalendarz, obserwując słońce i rzekę Nil?','starożytni Egipcjanie',['Grecy w średniowieczu','Polacy w XX wieku','Wikingowie'],'Nil wylewał prawie zawsze po 365 dniach.'),
 O(2,'Dlaczego kalendarz księżycowy się nie sprawdzał?','rok księżycowy był za krótki, więc po pewnym czasie wiosna wypadała zimą',['był za długi','miał za dużo świąt','nie miał miesięcy'],'12 pełni Księżyca nie odpowiada pełnemu obiegowi Ziemi wokół Słońca.'),
 O(2,'Jak zbudowano kalendarz egipski?','12 miesięcy po 30 dni i 5 dni świąt na końcu',['10 miesięcy po 36 dni','13 miesięcy po 28 dni','12 miesięcy po 29 dni'],'12 · 30 + 5 = 365 dni. To był pierwszy naprawdę dokładny kalendarz.'),
 O(2,'Kto zreformował kalendarz w I wieku p.n.e. i dodał dzień 29 lutego?','Juliusz Cezar',['Grzegorz XIII','Kolumb','Gutenberg'],'Od tej pory co cztery lata dodawano jeden dzień. Powstał kalendarz juliański i rok przestępny.'),
 Ord(2,'Ułóż kalendarze od najstarszego.',['kalendarz księżycowy','kalendarz egipski','kalendarz juliański','kalendarz gregoriański'],'Księżycowy → egipski → juliański (Juliusz Cezar) → gregoriański (Grzegorz XIII).'),
 NM(3,()=>({q:'Kalendarz egipski i księżycowy.',fields:[F('Ile dni mają 12 miesięcy po 30 dni?',360,'n',{unit:'dni'}),F('Ile dni liczył cały rok egipski (z 5 dniami świąt)?',365,'n',{unit:'dni'})],expl:'12 · 30 = 360, a po dodaniu 5 dni świąt jest 365.'})),
 O(3,'Co wydarzyło się w październiku 1582 roku?','po 4 października nadszedł 15 października: wprowadzono kalendarz gregoriański',['po 4 października nadszedł 5 października','kalendarz przesunięto o rok','nic niezwykłego'],'Papież Grzegorz XIII wprowadził nowy kalendarz, bo juliański nie zgadzał się z porami roku.'),
 NM(3,()=>({q:'Kalendarz gregoriański „połknął” dni, by naprawić czas.',fields:[F('Ile dni pominięto w październiku 1582 roku? (od 5 do 14 października)',10,'n',{unit:'dni'}),F('Co ile lat w kalendarzu juliańskim dodawano jeden dzień?',4,'n',{unit:'lat'})],expl:'Pominięto 10 dni. W kalendarzu juliańskim co cztery lata dodawano 29 lutego, czyli rok przestępny ma 366 dni.'}))
]
};
/* ===== DALSZE ROZDZIAŁY ===== */
/* ===== Rozdział II: Mała i duża ojczyzna (str. 35–58) ===== */
const CH_R2={10:'II.1 Mieszkamy w Polsce',11:'Tajemnice: Jak zmieniało się godło Polski?',12:'II.2 Moja mała ojczyzna',13:'II.3 Historia mojej okolicy',14:'II.4 Jak korzystać z mapy historycznej?',15:'Rozdział II – sprawdź wiedzę'};
const TOPICS_R2=[
 {id:'wspol',ch:10,name:'Wspólnoty, państwo, naród, ojczyzna',hint:'Wspólnota – grupa osób połączonych zwyczajami, zasadami i poczuciem więzi. Małe: rodzina, grupa koleżeńska, klasa. Duże: wspólnota państwowa (obywatele państwa) i naród (wspólny język, historia, kultura, tradycja). Ojczyzna – kraj uznawany za własny. Patriotyzm – miłość do ojczyzny. Polonia – Polacy za granicą (ok. 20 mln; w Polsce ok. 38 mln).'},
 {id:'symbole',ch:10,name:'Symbole narodowe',hint:'Godło – Orzeł Biały w koronie na czerwonym tle (najstarszy symbol). Barwy – biel (czystość zamiarów) i czerwień (waleczność, kolor krwi). Hymn – „Mazurek Dąbrowskiego”: powstał w 1797 r., słowa Józef Wybicki, hymnem od 1927 r. Flaga Unii Europejskiej – 12 złotych gwiazd na niebieskim tle.'},
 {id:'swieta',ch:10,name:'Święta państwowe',hint:'11 listopada – Narodowe Święto Niepodległości (odzyskanie niepodległości w 1918). 3 maja – uchwalenie pierwszej konstytucji w 1791. 15 sierpnia – Święto Wojska Polskiego (Bitwa Warszawska 1920, zwycięstwo nad Rosją). Dzięki świętom pamiętamy o wydarzeniach i czujemy się częścią wspólnoty.'},
 {id:'godlo',ch:11,name:'Dzieje polskiego godła',hint:'Legenda: Lech zobaczył białego orła na tle czerwonego nieba, nazwał miejsce Gniezno (od „gniazdo”). Piastowie wybrali orła; w 1295 Przemysł II dodał złotą koronę. Jagiellonowie – złote szpony, dziób, korona. Pod koniec XVIII w. Polska zniknęła z mapy – orzeł symbolem wszystkich Polaków. 1918 – wrócił jako godło. Po II wojnie odebrano mu koronę, odzyskał ją w 1989. Gryf – lew z orłem.'},
 {id:'malaOjcz',ch:12,name:'Mała ojczyzna',hint:'Mała ojczyzna – miejsce, w którym się urodziłeś, wychowałeś lub mieszkasz: wieś, miasto, dzielnica, region. Małe ojczyzny różnią się krajobrazem, zabudową, uprawami, strojami, zwyczajami i mową (pyry/kartofle, na dwór/na pole, gwary, język kaszubski, mowa śląska). Kolędnicy: gwiazdor, śmierć, turoń.'},
 {id:'regiony',ch:12,name:'Regiony Polski',hint:'Główne regiony: Wielkopolska (kolebka państwa, Gniezno), Małopolska (Kraków – druga stolica, pierwszy uniwersytet), Mazowsze (Warszawa stolicą od końca XVI w.), Pomorze (Gdańsk – największy port), Śląsk (węgiel, przemysł), Kujawy, Warmia i Mazury (jeziora, zamki krzyżackie), Podlasie (żubry, Puszcza Białowieska). Stolice: Gniezno → Kraków → Warszawa.'},
 {id:'stroje',ch:12,name:'Stroje i tradycje regionalne',hint:'Strój krakowski: gorset, zapaska (fartuch), sukmana, czapka krakuska. Strój górali podhalańskich: cucha (kurta), ciupaga (laska), chusta, korale. Strój łowicki: wielobarwne pasy. Pobudka barbórkowa (Śląsk, św. Barbara – patronka górników). Czarne wesele (Kaszuby, torf).'},
 {id:'okolica',ch:13,name:'Jak poznać historię okolicy',hint:'Źródła: strona internetowa gminy, muzeum historyczne, skansen (muzeum pod gołym niebem), dom kultury, biblioteka. W terenie: rynek (najstarszy plac), nazwy ulic, pomniki, tablice pamiątkowe, murale, zabytkowe budynki. Bohaterowie regionalni (np. Antoni Abraham w Gdyni).'},
 {id:'legZab',ch:13,name:'Legendy i zabytki',hint:'Legenda łączy elementy prawdziwe i zmyślone. Z legend dowiadujemy się, co uznawano za dobre i złe, czego się bano i z czego śmiano, skąd pochodzą nazwy miejscowości. Smok Wawelski – prawdziwa tylko smocza jama. Legenda o Białymstoku (książę Gedymin). Zabytek – obiekt o wartości historycznej lub artystycznej, chroniony prawem (np. rotunda w Cieszynie).'},
 {id:'mapa',ch:14,name:'Mapa i jej elementy',hint:'Mapa historyczna pokazuje obszar w przeszłości. Elementy: tytuł (obszar i czas), legenda (znaczenie symboli), podziałka (skala). Znaki: linia ciągła – granica, strzałka – trasa wojsk, skrzyżowane miecze – bitwa, karta papieru – zawarcie umowy. Strony świata: N północ, S południe, E wschód, W zachód. Dzisiejsze mapy zwrócone na północ.'},
 {id:'plan',ch:14,name:'Mapa a plan',hint:'Mapa – duży obszar w małej skali. Plan – mały obszar w dużej skali (duże przybliżenie), np. plan bitwy pod Grunwaldem (15 lipca 1410). Pierwsze plany polskich miast – ponad 400 lat temu (Poznań 1617).'},
 {id:'sprR2',ch:15,name:'Sprawdź wiedzę: ojczyzna',hint:'Naród, Polonia, ojczyzna, patriotyzm; święta 3 maja, 15 sierpnia, 11 listopada; hymn; regiony; mapa Łokietka: koronacja 1320, państwo z Wielkopolski i Małopolski, bitwa pod Płowcami 1331; mapa i plan.'}
];
const REG=[['Wielkopolska','kolebka państwa polskiego, tu leży Gniezno – pierwsza stolica'],['Małopolska','Kraków – druga stolica, siedziba królów i pierwszego uniwersytetu'],['Mazowsze','pod koniec XVI wieku Warszawa została jego stolicą i stolicą Polski'],['Pomorze','Gdańsk był przez setki lat największym polskim portem'],['Śląsk','dzięki złożom węgla miał duże znaczenie dla przemysłu'],['Warmia i Mazury','słyną z jezior i lasów, pamiątką po zakonie krzyżackim są zamki'],['Podlasie','miejsce spotkań kultur, tu żyją żubry']];
const SWI=[['11 listopada','Narodowe Święto Niepodległości','odzyskanie niepodległości w 1918 roku'],['3 maja','Święto Narodowe Trzeciego Maja','uchwalenie pierwszej polskiej konstytucji w 1791 roku'],['15 sierpnia','Święto Wojska Polskiego','zwycięstwo nad Rosją w Bitwie Warszawskiej w 1920 roku']];
const MAPZ=[['linia ciągła','granica państwa'],['strzałka','trasa wyprawy lub działania wojsk'],['skrzyżowane miecze','miejsce bitwy'],['karta papieru','miejsce zawarcia umowy']];
const B_R2={
wspol:[
 O(1,'Która z tych wspólnot jest mała?','szkolna klasa',['naród','wspólnota państwowa','Unia Europejska'],'Małe wspólnoty to rodzina, grupa koleżeńska, klasa – wszyscy się znają.'),
 O(1,'Ojczyzna to:','kraj, który uznajemy za własny',['tylko miasto, w którym mieszkamy','każdy kraj w Europie','miejsce urodzenia dziadków'],'Zwykle to kraj, w którym się urodziliśmy, ale ojczyzną może się stać też inny kraj.'),
 O(1,'Patriotyzm to:','miłość i przywiązanie do własnej ojczyzny',['miłość do własnej rodziny','podróżowanie po świecie','znajomość wielu języków'],'Patriota w razie potrzeby poświęca własne korzyści dla ojczyzny.'),
 O(1,'Jak nazywamy Polaków żyjących poza granicami Polski?','Polonia',['naród','obywatele','patrioci'],'Za granicą żyje około 20 milionów osób, które czują się Polakami.'),
 SQ(2,'Mała czy duża wspólnota?',['mała wspólnota','duża wspólnota'],[['rodzina',0],['grupa koleżeńska',0],['szkolna klasa',0],['naród',1],['wspólnota państwowa',1]],4,listExpl),
 O(2,'Wspólnota, której członkowie nie znają się osobiście, ale łączy ich wspólny język, historia i kultura, to:','naród',['grupa koleżeńska','wspólnota państwowa','rodzina'],'Zadanie 1 ze „Sprawdź wiedzę” – odpowiedź D.'),
 O(2,'Z kogo składa się wspólnota państwowa?','z mieszkańców państwa, którzy są jego obywatelami z urodzenia lub wyboru',['tylko z osób mówiących po polsku','tylko z rodziny i przyjaciół','z wszystkich ludzi na świecie'],'Obywatele mają określone prawa i obowiązki.'),
 O(2,'Państwo to:','ściśle określone terytorium, które zamieszkuje społeczność podległa władzy państwowej',['grupa przyjaciół','każde miasto','zbiór legend'],'Definicja ze słowniczka.'),
 NM(2,()=>({q:'Ilu Polaków – podaj liczby z podręcznika (w milionach).',fields:[F('Mieszka w Polsce (ok. … mln)',38,'n',{unit:'mln'}),F('Żyje poza Polską (ok. … mln)',20,'n',{unit:'mln'})],expl:'W Polsce ok. 38 mln, poza granicami ok. 20 mln.'})),
 O(3,'Co decyduje o przynależności do wspólnoty?','nasze uczucie – należymy, kiedy czujemy się jej częścią',['tylko miejsce urodzenia','kolor oczu','liczba znajomych'],'Tak mówi podręcznik.'),
 O(3,'Czy ojczyzna to zawsze kraj naszych przodków?','nie, ojczyzną może stać się też kraj, w którym spędzamy większość życia lub którego kultura jest nam bliska',['tak, zawsze','tak, ale tylko dla Polonii','nie, ojczyzna to zawsze kraj zagraniczny'],'Ojczyzna to kraj, który uznajemy za własny.')
],
symbole:[
 O(1,'Co znajduje się w godle Polski?','orzeł',['lew','kogut','smok'],'Orzeł Biały w koronie na czerwonym tle.'),
 O(1,'Które symbole narodowe ma każde państwo?','godło, flagę i hymn',['tylko flagę','pomnik i zamek','stolicę i rzekę'],'Symbole podkreślają odrębność państwa i wzmacniają więź mieszkańców.'),
 O(1,'Jak nazywa się hymn Polski?','„Mazurek Dąbrowskiego”',['„Oda do radości”','„Rota”','„Bogurodzica”'],'„Oda do radości” to hymn Unii Europejskiej.'),
 O(2,'Co oznacza biel w polskich barwach narodowych?','czystość zamiarów',['waleczność','morze','śnieg w górach'],'Czerwień oznacza waleczność (kolor krwi).'),
 O(2,'Co oznacza czerwień w polskich barwach narodowych?','waleczność (kolor krwi)',['czystość zamiarów','miłość do rodziny','zachód słońca'],'Barwy nawiązują do kolorów godła.'),
 O(2,'Który polski symbol narodowy jest najstarszy?','godło',['hymn','flaga Unii Europejskiej','Święto Niepodległości'],'Orzeł jest symbolem Polski od czasów Piastów.'),
 NM(2,()=>({q:'Hymn Polski – uzupełnij daty.',fields:[F('W którym roku powstała pieśń?',1797,'n'),F('Od którego roku jest hymnem narodowym?',1927,'n')],expl:'Pieśń powstała w 1797 r., hymnem jest od 1927 r.'})),
 O(2,'Kto napisał słowa „Mazurka Dąbrowskiego”?','Józef Wybicki',['Jan Henryk Dąbrowski','Fryderyk Chopin','Adam Mickiewicz'],'Napisał je do melodii mazurka – ludowego utworu o żywym tempie.'),
 SQ(3,'Które słowa pasują do hymnu? Dokończ.',['…kiedy my żyjemy.','…z ziemi włoskiej do Polski.'],[['Jeszcze Polska nie zginęła…',0],['Marsz, marsz, Dąbrowski…',1]],2,'„Jeszcze Polska nie zginęła, kiedy my żyjemy. Marsz, marsz, Dąbrowski, z ziemi włoskiej do Polski.”'),
 O(3,'Po co obok flagi Polski wieszamy flagę Unii Europejskiej?','żeby pokazać, że Polska należy do tej wspólnoty',['bo tak nakazuje hymn','bo to flaga Warszawy','bo Polska nie ma własnej flagi'],'UE to związek 27 państw. Flaga: 12 złotych gwiazd na niebieskim tle.'),
 O(3,'Dlaczego „Mazurek Dąbrowskiego” to pieśń wojskowa?','powstał, by zagrzewać do walki o utraconą ojczyznę, i mówi o marszu i walce szablą',['bo grali go tylko żołnierze rzymscy','bo opowiada o morzu','bo jest bardzo cichy'],'W tekście są słowa o marszu, szabli i przejściu Wisły i Warty.')
],
swieta:[
 D(1,()=>{const s=P(SWI);return{q:`Co upamiętnia święto obchodzone <b>${s[0]}</b>?`,ok:s[2],bad:SWI.filter(x=>x!==s).map(x=>x[2]).concat(['założenie Rzymu w 753 roku p.n.e.']),expl:`${s[0]} – ${s[1]}: ${s[2]}.`}}),
 D(1,()=>{const s=P(SWI);return{q:`Kiedy obchodzimy <b>${s[1]}</b>?`,ok:s[0],bad:SWI.filter(x=>x!==s).map(x=>x[0]).concat(['1 stycznia']),expl:`${s[1]} – ${s[0]}.`}}),
 SQ(2,'Dobierz datę do wydarzenia.',SWI.map(s=>s[0]),[['odzyskanie niepodległości w 1918 roku',0],['uchwalenie konstytucji w 1791 roku',1],['Bitwa Warszawska w 1920 roku',2]],3,listExpl),
 O(2,'Po co obchodzimy święta państwowe?','żeby pamiętać o ważnych wydarzeniach i czuć się częścią wspólnoty',['żeby nie chodzić do szkoły','żeby kupować prezenty','bez powodu'],'Oddajemy też cześć uczestnikom wydarzeń i zastanawiamy się nad ich znaczeniem.'),
 NM(3,()=>({q:'Podaj lata wydarzeń upamiętnianych przez święta.',fields:[F('Konstytucja 3 maja – rok',1791,'n'),F('Bitwa Warszawska – rok',1920,'n'),F('Odzyskanie niepodległości – rok',1918,'n')],expl:'1791, 1920, 1918.'})),
 OrdD(3,'Ułóż wydarzenia upamiętniane przez święta chronologicznie.',()=>({steps:['uchwalenie Konstytucji 3 maja (1791)','odzyskanie niepodległości (1918)','Bitwa Warszawska (1920)'],expl:'1791 → 1918 → 1920.'})),
 O(3,'Czy święta odgrywają podobną rolę co symbole narodowe?','tak – jedne i drugie wzmacniają poczucie wspólnoty narodowej',['nie, święta służą tylko do odpoczynku','nie, symbole nie mają znaczenia','tak, bo święta mają własną flagę'],'Symbole i święta budują więź z ojczyzną.')
],
godlo:[
 O(1,'Kto według legendy zobaczył białego orła nad gniazdem?','Lech',['Czech','Rus','Romulus'],'Trzej bracia – Lech, Czech i Rus – wędrowali przez puszczę.'),
 O(1,'Od jakiego słowa pochodzi nazwa Gniezna?','gniazdo',['gniew','gnieść','zgniły'],'Według legendy to najstarsza stolica Polski.'),
 O(1,'Czym jest gryf?','mitycznym stworzeniem – skrzyżowaniem lwa z orłem',['rodzajem korony','rzymskim żołnierzem','herbem Warszawy'],'Gryf jest dziś symbolem województwa pomorskiego.'),
 O(2,'Który władca w 1295 roku dodał orłowi złotą koronę?','Przemysł II',['Kazimierz Wielki','Władysław Jagiełło','Bolesław Chrobry'],'Orzeł stał się symbolem polskich królów, a potem godłem Polski.'),
 O(2,'Dlaczego władcy chętnie wybierali orła na swój znak?','bo orzeł jest wielki, silny, rzadki i dostrzega wszystko na swoim terenie',['bo orły były tanie','bo orzeł żyje w morzu','bo orzeł ma rogi'],'Każdy władca chciał być jak orzeł.'),
 O(2,'Jaki pierwszy ród rządził na ziemiach polskich?','Piastowie',['Jagiellonowie','Habsburgowie','Wazowie'],'Piastowie uznali orła za swój znak.'),
 Ord(2,'Ułóż zmiany wizerunku orła chronologicznie.',['Piastowie umieszczają orła na pieczęciach','Przemysł II dodaje złotą koronę (1295)','Jagiellonowie: złote szpony, dziób i korona','Orzeł wraca jako godło niepodległej Polski (1918)','Orzeł odzyskuje koronę (1989)'],'Od Piastów, przez Jagiellonów, do 1918 i 1989 roku.'),
 O(3,'Jak zmienił się wizerunek godła w XX wieku?','w 1918 orzeł wrócił jako godło, po II wojnie odebrano mu koronę, a w 1989 roku ją odzyskał',['nigdy się nie zmieniał','zamieniono go na gryfa','w 1989 roku stracił koronę'],'Polacy pamiętali, jak powinien wyglądać orzeł.'),
 O(3,'Czym był orzeł dla Polaków, gdy Polska zniknęła z mapy pod koniec XVIII wieku?','symbolem wszystkich Polaków – wieszano go potajemnie mimo zakazów',['zakazanym ptakiem, o którym zapomniano','herbem sąsiednich państw','symbolem Unii Europejskiej'],'Ziemie Polski zagarnęły trzy sąsiednie państwa.')
],
malaOjcz:[
 O(1,'Mała ojczyzna to:','miejsce, w którym się urodziłeś, wychowałeś lub mieszkasz',['każde duże państwo','tylko stolica kraju','dom wakacyjny'],'Może to być wieś, miasto, dzielnica lub region.'),
 O(1,'Która tradycja jest związana z Bożym Narodzeniem na południu Polski?','kolędowanie',['pobudka barbórkowa','czarne wesele','wyścigi rydwanów'],'Kolędnicy wędrują od domu do domu.'),
 SQ(2,'Która postać kolędników?',['gwiazdor','śmierć','turoń'],[['niesie gwiazdę betlejemską',0],['ma kosę i przypomina, że życie przemija',1],['rogate zwierzę, które płata figle',2]],3,listExpl),
 SQ(2,'Która tradycja regionalna?',['pobudka barbórkowa','czarne wesele'],[['pochód orkiestry górniczej',0],['święto patronki górników – św. Barbary',0],['Śląsk',0],['zbieranie torfu na opał',1],['Kaszuby',1]],4,listExpl),
 O(2,'W czym przejawiają się różnice między małymi ojczyznami?','w krajobrazach, zabudowie, uprawach, strojach, zwyczajach i mowie',['tylko w nazwie','tylko w pogodzie','nie ma żadnych różnic'],'Różnice możemy zobaczyć i usłyszeć.'),
 O(2,'Jak w niektórych regionach mówi się na ziemniaki?','pyry',['bulwy','grule','kartony'],'W innych mówi się „kartofle”.'),
 O(3,'Co sprawiło, że małe ojczyzny są takie różne?','historia – losy części Polski układały się rozmaicie',['przypadek','tylko pogoda','decyzja króla w XX wieku'],'Niektóre części długo należały do sąsiednich państw.'),
 O(3,'Jakim językiem posługują się mieszkańcy Kaszub?','kaszubskim',['śląskim','łacińskim','litewskim'],'Na Śląsku spotkamy mowę śląską.')
],
regiony:[
 D(1,()=>{const r=P(REG);return{q:`Który region: <b>${r[1]}</b>?`,ok:r[0],bad:pickN(REG.filter(x=>x!==r).map(x=>x[0]),3),expl:`${r[0]} – ${r[1]}.`}}),
 O(1,'Region to:','duży obszar wyróżniający się krajobrazem, historią i zwyczajami mieszkańców',['ulica w mieście','jedna rodzina','państwo w Afryce'],'Definicja z podręcznika.'),
 O(1,'Jakie zwierzę żyje w Puszczy Białowieskiej na Podlasiu?','żubr',['wielbłąd','lew','kangur'],'Żubr to największe zwierzę w Europie, które żyje na wolności.'),
 Ord(2,'Ułóż stolice Polski w kolejności, w jakiej nimi były.',['Gniezno','Kraków','Warszawa'],'Gniezno, Kraków i Warszawa kolejno pełniły funkcję stolicy.'),
 D(2,()=>{const x=P([['Gniezno','Wielkopolska'],['Kraków','Małopolska'],['Warszawa','Mazowsze'],['Gdańsk','Pomorze'],['Białystok','Podlasie']]);return{q:`W jakim regionie leży <b>${x[0]}</b>?`,ok:x[1],bad:pickN(['Wielkopolska','Małopolska','Mazowsze','Pomorze','Podlasie','Śląsk'].filter(v=>v!==x[1]),3),expl:`${x[0]} leży w regionie: ${x[1]}.`}}),
 O(2,'Którego regionu częścią są Kaszuby?','Pomorza',['Śląska','Mazowsza','Małopolski'],'Kaszuby leżą na Pomorzu (Pomorze Gdańskie).'),
 SQ(3,'Mapa z zadania 6: litery A–D (odpowiedzi ze s. 152).',['Pomorze','Wielkopolska','Małopolska','Mazowsze'],[['A – na północy, nad morzem',0],['B – w środkowo-zachodniej Polsce',1],['C – na południowym wschodzie',2],['D – w środku, z Warszawą',3]],4,listExpl),
 O(3,'Jaki region przez kilkaset lat był niezależny od Polski?','Mazowsze',['Małopolska','Wielkopolska','Kujawy'],'Pod koniec XVI wieku Warszawa została jego stolicą.'),
 O(3,'Kto budował swoje państwo na Warmii i Mazurach?','zakon krzyżacki',['Rzymianie','Wandalowie','Piastowie'],'Pamiątką po nim są liczne zamki.')
],
stroje:[
 SQ(1,'Który strój ludowy?',['krakowski','górali podhalańskich','łowicki'],[['czapka krakuska',0],['zapaska (fartuch)',0],['ciupaga (laska)',1],['cucha (kurta)',1],['wielobarwne pasy',2],['kolorowe hafty na koszulach',2]],3,listExpl),
 SQ(2,'Który strój ludowy?',['krakowski','górali podhalańskich','łowicki'],[['czapka krakuska',0],['zapaska (fartuch)',0],['sukmana',0],['ciupaga (laska)',1],['cucha (kurta)',1],['chusta i korale',1],['wielobarwne pasy',2],['kolorowe hafty na koszulach',2]],6,listExpl),
 O(2,'Który strój jest najbardziej znanym polskim strojem ludowym?','krakowski',['łowicki','kaszubski','góralski'],'Ważne elementy: gorset, zapaska, sukmana i czapka krakuska.'),
 O(3,'Co łączy różne stroje ludowe?','są ważnym elementem tradycji regionalnej i mają charakterystyczne elementy i kolory',['wszystkie są identyczne','nosi się je tylko w szkole','pochodzą z Rzymu'],'Różnią je kolory i elementy, łączy znaczenie dla tradycji.')
],
okolica:[
 O(1,'Skansen to:','muzeum pod gołym niebem z zabytkami budownictwa ludowego',['sklep z pamiątkami','rodzaj mapy','szkoła muzyczna'],'Definicja ze słowniczka.'),
 SQ(1,'Instytucja czy obiekt w terenie?',['instytucja','obiekt w terenie'],[['muzeum historyczne',0],['dom kultury',0],['biblioteka',0],['skansen',0],['pomnik',1],['mural',1],['nazwa ulicy',1],['tablica pamiątkowa',1]],5,listExpl),
 O(2,'Czego zwykle dowiadujemy się z rynku miasta?','prostokątny rynek wskazuje, że miejscowość założono w średniowieczu',['ilu mieszkańców ma miasto','kto był burmistrzem w 2020 roku','jaka jest pogoda'],'Rynek to zwykle najstarszy plac miasta.'),
 O(2,'O czym informują nazwy ulic?','gdzie znajdowały się dawniej ważne budynki, np. zamek, dworzec, pałac',['o cenach w sklepach','o godzinach otwarcia szkoły','o niczym'],'Przykład: Duszniki-Zdrój.'),
 O(2,'Bohaterowie regionalni to:','osoby zasłużone dla mieszkańców miejscowości lub regionu',['tylko królowie','postacie z bajek','sportowcy z innych krajów'],'Np. Antoni Abraham działał na Pomorzu i Kaszubach, jego pomnik stoi w Gdyni.'),
 O(3,'Dlaczego murale są atrakcyjną formą upamiętniania?','są duże, kolorowe i widoczne dla wszystkich przechodniów',['bo są niewidoczne','bo można je zabrać do domu','bo są tylko w muzeach'],'Np. mural w Dusznikach upamiętnia pobyt Fryderyka Chopina w 1826 roku.'),
 O(3,'Co upamiętnia figura Matki Bożej w Dusznikach z 1725 roku?','to, że miasto ominęła zaraza',['bitwę pod Grunwaldem','koronację króla','powódź'],'Pomniki często upamiętniają ważne wydarzenia.')
],
legZab:[
 O(1,'Legenda to opowieść, w której:','elementy prawdy mieszają się z fikcją',['wszystko jest prawdziwe','wszystko jest zmyślone','występują tylko zwierzęta'],'W baśni wszystko jest zmyślone, a historia opisuje to, co prawdziwe.'),
 O(1,'Co jest prawdziwe w legendzie o Smoku Wawelskim?','smocza jama u stóp Wawelu',['smok','szewc, który pokonał smoka','owca z siarką'],'Reszta opowieści jest zmyślona.'),
 O(1,'Zabytek to:','obiekt o szczególnej wartości historycznej lub artystycznej, chroniony prawem',['każda nowa budowla','tylko stary samochód','wszystko, co kupiliśmy'],'Zabytkiem może być budynek i przedmiot.'),
 SQ(2,'Czego dowiadujemy się z legend?',['z legend','nie z legend'],[['co dawniej uznawano za dobre, a co za złe',0],['czego się obawiano i z czego śmiano',0],['skąd pochodzą nazwy miejscowości',0],['dokładnych dat bitew',1],['ile kosztował chleb',1]],4,listExpl),
 O(2,'Jak według legendy powstała nazwa Białegostoku?','książę Gedymin nazwał tak czysty, biały strumień (stok)',['od białego orła','od białego zamku','od białych koni'],'Gedymin – władca Litwy (1275–1341) to postać prawdziwa.'),
 O(2,'Która z budowli jest jedną z najstarszych zachowanych w Polsce?','rotunda w Cieszynie',['Pałac Kultury','Koloseum','Wał Hadriana'],'Jej podobiznę znajdziesz na banknocie dwudziestozłotowym.'),
 O(3,'Dlaczego historycy niechętnie czerpią informacje z legend?','bo w legendach prawda miesza się z fikcją, a główne postacie są zwykle zmyślone',['bo legendy są zbyt krótkie','bo legendy pisali Rzymianie','bo legendy są zakazane'],'Legendy pomagają jednak zrozumieć dawnych mieszkańców.'),
 SQ(3,'Legenda o Białymstoku: prawdziwe czy zmyślone?',['prawdopodobnie prawdziwe','zmyślone lub niepewne'],[['książę Gedymin',0],['Puszcza Bielska',0],['granica z Mazowszem',0],['rozmowa księcia nad strumieniem',1],['polowanie na jelenia do wieczora',1]],4,listExpl)
],
mapa:[
 D(1,()=>{const z=P(MAPZ);return{q:`Co zwykle oznacza na mapie <b>${z[0]}</b>?`,ok:z[1],bad:MAPZ.filter(x=>x!==z).map(x=>x[1]),expl:`${z[0]} – ${z[1]}.`}}),
 O(1,'Który element mapy wyjaśnia znaczenie znaków, kolorów i linii?','legenda',['tytuł','podziałka','róża wiatrów'],'Legenda to klucz do zrozumienia mapy.'),
 O(1,'Jaką literą oznacza się na mapie północ?','N',['S','E','W'],'N – north, S – south, E – east, W – west.'),
 SQ(2,'Który element mapy?',['tytuł','legenda','podziałka'],[['mówi, jaki obszar i czas pokazuje mapa',0],['wyjaśnia znaczenie symboli',1],['informuje o skali mapy',2]],3,listExpl),
 SQ(2,'Strony świata – dobierz literę.',['północ','południe','wschód','zachód'],[['N',0],['S',1],['E',2],['W',3]],4,listExpl),
 O(2,'Dlaczego mapy zwraca się na północ?','być może przez kompas (wskazuje biegun północny) lub autorytet geografa Ptolemeusza',['bo na północy jest morze','bo tak zdecydowali Rzymianie w 753 roku','bo słońce wschodzi na północy'],'W średniowieczu na górze często był wschód.'),
 O(2,'Jak Babilończycy wyobrażali sobie Ziemię?','jako koło, w którego środku leży ich miasto Babilon',['jako prostokąt','jako tarczę wypukłą','jako kulę'],'Egipcjanie – prostokąt, Grecy – tarcza (koło wypukłe na środku).'),
 SQ(3,'Jak w starożytności wyobrażano sobie kształt Ziemi?',['koło z miastem w środku','prostokąt','tarcza wypukła na środku'],[['Babilończycy',0],['Egipcjanie',1],['Grecy',2]],3,listExpl),
 O(3,'Na mapie „Polska za Kazimierza Wielkiego” ikonka korony przy Krakowie oznacza:','miejsce koronacji Kazimierza Wielkiego w 1333 roku',['miejsce bitwy','stolicę zakonu krzyżackiego','kopalnię złota'],'Informacje odczytujemy z legendy mapy.'),
 O(3,'Z których regionów składało się państwo Kazimierza Wielkiego w 1333 roku?','z Wielkopolski i Małopolski',['z Pomorza i Śląska','z Mazowsza i Podlasia','z Warmii i Mazur'],'Do końca rządów zajął m.in. Ruś Halicką.'),
 O(3,'Kiedy powstała najstarsza mapa całego państwa polskiego?','150 lat po śmierci Kazimierza Wielkiego',['za życia Kazimierza Wielkiego','w starożytności','w XX wieku'],'To mapa Bernarda Wapowskiego z 1526 roku, znana tylko we fragmentach.')
],
plan:[
 SQ(1,'Mapa czy plan?',['mapa','plan'],[['duży obszar w małej skali',0],['mały obszar w dużej skali',1]],2,'Zadanie 10: A – mapa, B – plan.'),
 O(1,'Co odróżnia plan od mapy?','duża skala – plan pokazuje mały obszar w dużym przybliżeniu',['plan nie ma legendy','plan jest zawsze kolorowy','plan pokazuje cały świat'],'Z planu korzystamy tak jak z mapy.'),
 O(2,'Po co historycy tworzą plany?','żeby ukazać przebieg bitwy lub rozwój zabudowy miasta',['żeby pokazać cały kontynent','żeby narysować drzewo genealogiczne','żeby zapisać daty'],'Np. plan bitwy pod Grunwaldem.'),
 O(2,'Kiedy odbyła się bitwa pod Grunwaldem?','15 lipca 1410 roku',['11 listopada 1918 roku','3 maja 1791 roku','15 sierpnia 1920 roku'],'Plan bitwy pokazuje położenie wojsk i ich ruchy.'),
 O(3,'Kiedy powstały pierwsze plany polskich miast?','ponad 400 lat temu',['ponad 4000 lat temu','w XX wieku','w starożytnym Rzymie'],'Np. plan Poznania z 1617 roku.'),
 O(3,'Z jakich elementów składają się mapa i plan?','z tytułu, legendy i podziałki',['tylko z rysunku','z hymnu i godła','z dat i nazwisk'],'Najważniejsze elementy są takie same.')
],
sprR2:[
 SQ(1,'Dobierz pojęcie do definicji (zadanie 2).',['Polonia','ojczyzna','patriotyzm'],[['Polacy poza granicami Polski',0],['kraj uznawany za własny',1],['miłość i przywiązanie do swojego kraju',2]],3,listExpl),
 SQ(2,'Co upamiętniają święta? (zadanie 3)',SWI.map(s=>s[0]),[['uchwalenie konstytucji w 1791 roku',1],['zwycięstwo w Bitwie Warszawskiej w 1920 roku',2],['odzyskanie niepodległości w 1918 roku',0]],3,listExpl),
 SQ(2,'Co oznaczamy na mapie ikonami? (zadanie 9)',['bitwy','miejsca zawarcia umów'],[['skrzyżowane miecze ✕',0],['karta papieru',1]],2,listExpl),
 NM(3,()=>({q:'Mapa „Polska Władysława Łokietka w latach 1305–1333” (zadanie 8).',fields:[F('W którym roku Łokietek został koronowany?',1320,'n'),F('Pod jaką miejscowością w 1331 roku doszło do bitwy? (pod …)','Płowcami','t',{alts:['Plowcami','Płowce','pod Płowcami']})],expl:'Koronacja w 1320 roku, bitwa pod Płowcami w 1331. W 1333 roku państwo składało się z Wielkopolski i Małopolski.'})),
 O(3,'Z jakich dwóch części składało się państwo Władysława Łokietka w 1333 roku?','z Wielkopolski i Małopolski',['z Pomorza i Mazowsza','ze Śląska i Kujaw','z Warmii i Podlasia'],'Zadanie 8B – odpowiedź z klucza.'),
 O(3,'Mała ojczyzna to (zadanie 5):','miejsce, w którym żyjemy na co dzień, np. miasto, dzielnica lub wieś',['cały kontynent','kraj sąsiedni','szkoła w innym mieście'],'Odpowiedź z klucza ze s. 152.')
]
};

/* ===== Rozdział III: Z najdawniejszych dziejów (str. 59–88) ===== */
const CH_R3={20:'III.1 Jak żyli pierwsi ludzie?',21:'III.2 Pierwsze cywilizacje',22:'III.3 W starożytnym Egipcie',23:'III.4 Osiągnięcia starożytnych Egipcjan',24:'Tajemnice: Jakie tajemnice kryje Dolina Królów?',25:'III.5 Od hieroglifów do alfabetu',26:'Rozdział III – sprawdź wiedzę'};
const TOPICS_R3=[
 {id:'przodk',ch:20,name:'Przodkowie człowieka',hint:'Australopitek – ok. 4 mln lat temu w Afryce, gałęzie i kamienie jako narzędzia. Człowiek zręczny (Homo habilis) – pierwsze kamienne narzędzia, dźwięki podobne do mowy. Człowiek wyprostowany (Homo erectus) – ogień, oszczep. Człowiek rozumny (Homo sapiens) – od ok. 300 tys. lat, łuk, żelazne narzędzia, osady. Pierwsi ludzie żyli we wschodniej Afryce; ostatnia zasiedlona – Ameryka Południowa (ok. 10 000 lat p.n.e.).'},
 {id:'tryb',ch:20,name:'Koczowniczy i osiadły tryb życia',hint:'Koczownicy: brak stałego domu, wędrówki za jedzeniem, jaskinie, zbieractwo, polowania w grupach, ogień (ciepło, światło, ochrona, pieczenie mięsa), malunki naskalne (do 50 tys. lat). Osiadli: rolnictwo (proso, jęczmień, pszenica), hodowla (kozy, owce), ziemianki z drewna i gliny, pierwszy chleb na rozgrzanym głazie.'},
 {id:'neolit',ch:20,name:'Rewolucja neolityczna',hint:'Rewolucja neolityczna – przejście z koczowniczego na osiadły tryb życia, ok. 10 tysięcy lat p.n.e. Skutki: nadwyżki żywności, większe osady, pierwsze miasta i państwa. Żyzny Półksiężyc – styk Azji i Afryki; rzeki Tygrys, Eufrat, Nil. Pies udomowiony ok. 15 tys. lat temu, koty przy osadach. Najstarsze miasta: Jerycho (Izrael, od IX tysiąclecia p.n.e.) i Catal Höyük (Turcja).'},
 {id:'sumer',ch:21,name:'Mezopotamia i Sumerowie',hint:'Mezopotamia – między Tygrysem i Eufratem. Ok. 4 tysiące lat p.n.e. Sumerowie stworzyli miasta-państwa (np. Ur), z władcą-kapłanem, urzędnikami i kanałami nawadniającymi. Zikkurat – kilkupiętrowa świątynia schodkowa. Cywilizacja – społeczeństwo z miastami, pismem i państwem. Wynalazki: pismo (ok. 3400 p.n.e.), kalendarz (12 miesięcy), system sześćdziesiętny (60 minut), koło i żagiel.'},
 {id:'babil',ch:21,name:'Babilonia i Hammurabi',hint:'Babilonia – potężne państwo w Mezopotamii w II tysiącleciu p.n.e., stolica Babilon nad Eufratem. Szczyt potęgi: XVIII w. p.n.e., król Hammurabi – kodeks Hammurabiego („oko za oko, ząb za ząb”, różne kary dla obywateli i niewolników). Babilończycy rozwinęli matematykę i astronomię, udoskonalili kalendarz, wprowadzili 7-dniowy tydzień. Brama Isztar z niebieskich cegieł.'},
 {id:'egipt',ch:22,name:'Egipt darem Nilu',hint:'Państwo egipskie powstało ok. 3000 lat p.n.e. w północno-wschodniej Afryce nad Nilem (najdłuższa rzeka świata). Wylewy Nilu nanosiły żyzny muł – stąd „Egipt darem Nilu”. Dolny Egipt – przy ujściu (najwięcej ziemi uprawnej), Górny Egipt – na południu, głównie pustynia. Oazy na pustyni. W XV w. p.n.e. Egipt podporządkował Kanaan i Syrię. Upadek państwa: 30 r. p.n.e.'},
 {id:'egSpol',ch:22,name:'Społeczeństwo Egiptu',hint:'Piramida społeczna od góry: faraon (władca uważany za boga, sędzia, kapłan, dowódca), kapłani (obrzędy, medycyna, nauka), urzędnicy (pisarze – czytali i pisali), rzemieślnicy i kupcy, żołnierze, chłopi (najliczniejsi, uprawa ziemi), niewolnicy (bez praw). Menes zjednoczył Egipt ok. 3000 p.n.e. Władczynie: Hatszepsut (XV w. p.n.e.), Nefertiti, Kleopatra VII – ostatnia.'},
 {id:'egOsi',ch:23,name:'Osiągnięcia i wierzenia Egipcjan',hint:'Hieroglify (pismo), medycyna (operacje serca i mózgu), kalendarz 365 dni i 12 miesięcy, piramidy, świątynie i pałace. Politeizm – wiara w wielu bogów: Ra (słońce, głowa sokoła), Izyda (płodność, magia, lecznictwo), Ozyrys (śmierć, sąd zmarłych). Mumifikacja: usunięcie wnętrzności, balsamowanie, bandaże; sarkofag.'},
 {id:'piram',ch:23,name:'Piramidy w Gizie',hint:'Piramidy – grobowce faraonów. Trzy największe w Gizie (III tysiąclecie p.n.e., ok. 2500 p.n.e.): Cheopsa, Chefrena, Mykerinosa. Budowniczowie nie znali koła. Kamienie z kamieniołomów (część spławiano Nilem), przycinane na placu budowy, wciągane rampami na saniach; nawet małe bloki ważyły 2,5 tony. Budowa trwała dziesięciolecia. Wielkie Muzeum Egipskie w Gizie (2025), szklana piramida przed Luwrem.'},
 {id:'tutan',ch:24,name:'Dolina Królów i Tutanchamon',hint:'Od XVI do XI w. p.n.e. faraonów chowano w Dolinie Królów (koło Luksoru), w grobowcach wykutych w skale – ponad 60 grobowców (np. Ramzes II). Prawie wszystkie złupili złodzieje. W 1922 r. Howard Carter odkrył nienaruszony grób Tutanchamona (panował ok. 3300 lat temu): ponad 5 tys. przedmiotów, złoty sarkofag, maska z czystego złota ok. 10 kg. „Klątwa faraona” – legenda. Tutanchamon zmarł w wieku ok. 19 lat.'},
 {id:'pismo',ch:25,name:'Rozwój pisma',hint:'Pismo obrazkowe: piktogramy (Sumerowie ok. 3400 p.n.e.), egipskie hieroglify (ponad 5 tys. znaków, odczytał Champollion w 1822). Pismo klinowe – uproszczone przez Sumerów, pisane trzciną na glinianych tabliczkach, używane ok. 2 tys. lat. Alfabet – Fenicjanie w XI w. p.n.e., 22 znaki (tylko spółgłoski); Grecy dodali samogłoski, Rzymianie stworzyli alfabet używany dziś. Dziś piktogramy: znaki drogowe, emotikonki.'},
 {id:'sprR3',ch:26,name:'Sprawdź wiedzę: najdawniejsze dzieje',hint:'Fenicjanie – alfabet, Sumerowie – pismo klinowe, Egipcjanie – hieroglify, Babilończycy – kodeks Hammurabiego. Religia egipska była politeistyczna. Rewolucja neolityczna – przejście z koczowniczego na osiadły tryb życia, rozwój rolnictwa i hodowli na Żyznym Półksiężycu.'}
];
const ANC=[['australopitek','żył ok. 4 mln lat temu, jako narzędzi używał gałęzi i kamieni'],['człowiek zręczny','tworzył pierwsze proste kamienne narzędzia'],['człowiek wyprostowany','nauczył się używać ognia i wynalazł oszczep'],['człowiek rozumny','wynalazł łuk i żelazne narzędzia, stworzył osady i kulturę']];
const EGG=[['faraon','władca uważany za boga, najwyższy sędzia i dowódca armii'],['kapłani','sprawowali obrzędy, zajmowali się medycyną i nauką'],['urzędnicy','potrafili czytać, pisać i prowadzić obliczenia'],['rzemieślnicy','wytwarzali narzędzia, ubrania i broń'],['żołnierze','bronili kraju i pilnowali posłuszeństwa'],['chłopi','najliczniejsi, uprawiali ziemię'],['niewolnicy','jeńcy wojenni bez żadnych praw']];
const LUDY=[['Sumerowie','pismo klinowe, koło, system sześćdziesiętny'],['Babilończycy','kodeks Hammurabiego, tydzień siedmiodniowy'],['Egipcjanie','hieroglify, piramidy, mumifikacja'],['Fenicjanie','pierwszy alfabet']];
const B_R3={
przodk:[
 O(1,'Na którym kontynencie żyli pierwsi ludzie?','w Afryce',['w Europie','w Azji','w Australii'],'Najstarsze siedliska człowieka rozumnego to wschodnia Afryka.'),
 O(1,'Od ilu lat na Ziemi żyje człowiek rozumny?','od około 300 tysięcy lat',['od około 3 tysięcy lat','od około 30 lat','od około 30 milionów lat'],'Nazywamy go Homo sapiens.'),
 D(1,()=>{const a=P(ANC);return{q:`Który przodek człowieka: <b>${a[1]}</b>?`,ok:a[0],bad:ANC.filter(x=>x!==a).map(x=>x[0]),expl:`${a[0]} – ${a[1]}.`}}),
 Ord(2,'Ułóż przodków człowieka od najstarszego.',ANC.map(a=>a[0]),'Australopitek → człowiek zręczny → wyprostowany → rozumny.'),
 O(2,'Kto jako pierwszy nauczył się używać ognia?','człowiek wyprostowany (Homo erectus)',['australopitek','człowiek zręczny','człowiek rozumny'],'Wynalazł też oszczep.'),
 O(2,'Który kontynent został zasiedlony przez człowieka rozumnego jako ostatni?','Ameryka Południowa (ok. 10 000 lat p.n.e.)',['Europa','Azja','Afryka'],'Ludzie dotarli do Ameryki Północnej z Azji połączeniem lądowym.'),
 O(3,'Jak człowiek rozumny dotarł do Ameryki Północnej?','z Azji, przez dawne połączenie lądowe',['statkiem z Europy','z Australii','przez Afrykę'],'Dawniej wiele wysp i kontynentów łączyły pasy lądu.'),
 O(3,'Jak przodek człowieka porozumiewał się ze swoją grupą według podręcznika (człowiek zręczny)?','dźwiękami przypominającymi mowę',['pismem klinowym','hieroglifami','listami'],'Pismo pojawiło się dopiero ok. 3400 lat p.n.e.')
],
tryb:[
 SQ(1,'Koczowniczy czy osiadły tryb życia?',['koczowniczy','osiadły'],[['częste zmiany miejsca',0],['mieszkanie w jaskiniach',0],['zbieractwo',0],['polowania',0],['stałe miejsce zamieszkania',1],['budowanie osad',1],['rolnictwo',1],['hodowla zwierząt',1]],4,listExpl),
 SQ(2,'Koczowniczy czy osiadły tryb życia?',['koczowniczy','osiadły'],[['częste zmiany miejsca',0],['mieszkanie w jaskiniach',0],['zbieractwo',0],['polowania',0],['stałe miejsce zamieszkania',1],['budowanie osad i ziemianek',1],['uprawa prosa, jęczmienia i pszenicy',1],['hodowla kóz i owiec',1]],6,listExpl),
 O(1,'Koczownicy to ludzie, którzy:','nie mieli stałych miejsc zamieszkania i wędrowali w poszukiwaniu jedzenia',['mieszkali w miastach','uprawiali pola przy domach','budowali piramidy'],'Gdy kończyło się jedzenie, ruszali dalej.'),
 O(2,'Do czego służył ogień pierwszym ludziom?','dawał ciepło i światło, odstraszał zwierzęta i pozwalał upiec mięso',['tylko do zabawy','do pisania','do mierzenia czasu'],'Dzięki ogniowi mogli przenosić się w chłodniejsze rejony.'),
 O(2,'Czym były ziemianki?','najstarszymi domami z drewna i gliny, częściowo zagłębionymi w ziemię',['jaskiniami','piramidami','namiotami ze skór'],'Dachy kryto słomą lub trzciną.'),
 O(2,'Co przedstawiały prehistoryczne malunki w jaskiniach?','zwierzęta i sceny polowań',['mapy świata','litery alfabetu','portrety faraonów'],'Niektóre mają 50 tysięcy lat.'),
 Ord(3,'Ułóż etapy robienia pierwszego chleba.',['ścieranie ziaren między dwoma kamieniami','mieszanie mąki z wodą','formowanie placków','pieczenie na rozgrzanym głazie w ognisku'],'Tak powstały pierwsze chleby.'),
 O(3,'Dlaczego polowano najczęściej w grupach?','wspólne działanie zwiększało szanse w starciu z większym zwierzęciem, np. turem',['bo samemu nie wolno było jeść','bo tak kazał faraon','bo zwierzęta były małe'],'Przetrwanie grupy zależało od współpracy.')
],
neolit:[
 O(1,'Rewolucja neolityczna to:','przejście człowieka z koczowniczego na osiadły tryb życia',['wynalezienie pisma','upadek Rzymu','budowa piramid'],'Doszło do niej ok. 10 tysięcy lat p.n.e.'),
 O(1,'Kiedy doszło do rewolucji neolitycznej?','około 10 tysięcy lat p.n.e.',['około 300 tysięcy lat temu','w 476 roku','około 3400 lat p.n.e.'],'Nazwa pochodzi od neolitu.'),
 O(1,'Które zwierzę udomowiono najwcześniej (ok. 15 tysięcy lat temu)?','pies',['kot','koń','krowa'],'Psy pomagały w polowaniach. Koty pojawiły się przy osadach rolników.'),
 SQ(2,'Rewolucja neolityczna: przyczyna, wydarzenie czy skutek?',['przyczyna','wydarzenie','skutek'],[['ciągłe wędrówki w poszukiwaniu lepszych warunków',0],['rewolucja neolityczna ok. 10 tys. lat p.n.e.',1],['przejście na osiadły tryb życia',2],['rozwój rolnictwa',2]],4,listExpl),
 O(2,'Jak nazywa się obszar na styku Azji i Afryki, gdzie narodziło się rolnictwo?','Żyzny Półksiężyc',['Mezopotamia Północna','Dolina Królów','Półwysep Apeniński'],'Nazwa pochodzi od kształtu obszaru przypominającego półksiężyc.'),
 O(2,'Jakie trzy wielkie rzeki płyną przez Żyzny Półksiężyc?','Tygrys, Eufrat i Nil',['Wisła, Odra i Warta','Tyber, Ren i Dunaj','Amazonka, Missisipi i Kongo'],'Dzięki rzekom gleby były żyzne.'),
 O(3,'Które miasto uchodzi za najstarsze zamieszkane miasto świata?','Jerycho (dzisiejszy Izrael)',['Rzym','Ateny','Kraków'],'Ludzie mieszkają tam od IX tysiąclecia p.n.e., czyli od 11 tysięcy lat.'),
 O(3,'Jak mieszkańcy Catal Höyük wchodzili do domów?','przez otwory w dachach',['przez drzwi od ulicy','przez okna','tunelem pod ziemią'],'Domy przylegały do siebie ścianami.'),
 O(3,'Dlaczego dzięki rolnictwu powstały miasta?','nadwyżki żywności pozwalały osadom rosnąć, a części ludzi zająć się czymś innym niż zdobywanie jedzenia',['bo rolnicy nie lubili wsi','bo zakazano polowań','bo ludzie przestali jeść'],'Z osad wyrosły miasta, a z miast – państwa.')
],
sumer:[
 O(1,'Między jakimi rzekami leży Mezopotamia?','Tygrysem i Eufratem',['Nilem i Kongiem','Wisłą i Odrą','Tybrem i Padem'],'Mezopotamia znaczy „kraina między rzekami”.'),
 O(1,'Kto założył najstarsze państwa?','Sumerowie',['Egipcjanie','Grecy','Rzymianie'],'Około 4 tysięcy lat p.n.e. w Mezopotamii.'),
 O(1,'Zikkurat to:','kilkupiętrowa świątynia w kształcie schodkowej piramidy',['grób faraona','pałac cesarza','rodzaj łodzi'],'Na szczycie zwykle stała kaplica bóstwa.'),
 SQ(2,'Wynalazki Sumerów – do czego służyły?',['pismo','kalendarz','system sześćdziesiętny','koło i żagiel'],[['zapisywanie informacji',0],['podział roku na 12 miesięcy',1],['godzina ma 60 minut',2],['wozy i statki',3]],4,listExpl),
 O(2,'Cywilizacja to:','rozwinięte społeczeństwo, które budowało miasta, posługiwało się pismem i stworzyło państwo',['każda grupa koczowników','rodzaj świątyni','zbiór praw'],'Definicja ze słowniczka.'),
 O(2,'Kto zostawał władcą sumeryjskiego miasta-państwa?','zwykle ten, kto kierował budową kanałów nawadniających',['najmłodszy mieszkaniec','zawsze kobieta','ktoś wybrany losowo'],'Budowa kanałów wymagała dobrej organizacji.'),
 O(2,'Które wynalazki Sumerów ułatwiły liczenie czasu?','kalendarz i system sześćdziesiętny',['koło i żagiel','pismo i żagiel','zikkurat i pałac'],'Godzina ma 60 minut, minuta 60 sekund.'),
 O(3,'Jaką dodatkową funkcję pełnił zikkurat?','był schronieniem dla ludności podczas wylewów rzek',['był więzieniem','był szkołą dla niewolników','był portem'],'Sumerowie wierzyli, że każdym miastem opiekuje się inny bóg.'),
 O(3,'Które sumeryjskie miasto leżało w starożytności nad morzem?','Ur',['Babilon','Niniwa','Aszur'],'Dawny brzeg Zatoki Perskiej był w innym miejscu niż dziś.')
],
babil:[
 O(1,'Jak nazywała się stolica Babilonii?','Babilon',['Ur','Memfis','Rzym'],'Babilon leżał nad Eufratem.'),
 O(1,'Który król Babilonii kazał spisać zbiór praw?','Hammurabi',['Ramzes II','Menes','Juliusz Cezar'],'Zbiór nazwano kodeksem Hammurabiego.'),
 O(2,'Co oznacza zasada „oko za oko, ząb za ząb”?','sprawca miał ponieść taką samą szkodę, jaką wyrządził',['trzeba się zawsze przebaczać','sąd nikogo nie karał','kary płacono tylko złotem'],'Tak brzmiały np. przepisy 196 i 200 kodeksu.'),
 O(2,'Kto miał większe prawa według kodeksu Hammurabiego?','obywatel',['niewolnik','każdy tyle samo','tylko cudzoziemcy'],'Za oko niewolnika płacono połowę ceny, a za oko obywatela wybijano oko.'),
 O(2,'Kiedy przypadał szczyt potęgi Babilonii?','w XVIII wieku p.n.e.',['w I wieku n.e.','w X wieku p.n.e.','w V wieku n.e.'],'Wtedy panował Hammurabi.'),
 O(2,'Jaki wynalazek Sumerów udoskonalili Babilończycy?','kalendarz',['koło','żagiel','alfabet'],'Wprowadzili też tydzień siedmiodniowy.'),
 O(3,'Czym była Brama Isztar?','jedną z głównych bram Babilonu z cegieł pokrytych niebieskim szkliwem',['grobowcem faraona','sumeryjskim zikkuratem','rzymskim łukiem triumfalnym'],'Zdobiły ją sylwetki byków i lwów.'),
 O(3,'Na jakiej rzece zbudowano Babilon?','Eufrat',['Nil','Tygrys','Jordan'],'Odpowiedź z mapy na s. 68.')
],
egipt:[
 O(1,'Nad jaką rzeką powstało państwo egipskie?','Nil',['Eufrat','Tyber','Wisła'],'Nil to najdłuższa rzeka na świecie.'),
 O(1,'Dlaczego Egipt nazwano darem Nilu?','bo wylewy Nilu nanosiły żyzny muł i umożliwiały rolnictwo',['bo Nil przynosił złoto','bo faraon dostał Egipt w prezencie','bo nad Nilem nie było pustyni'],'Narodziny, rozwój i potęga Egiptu wiązały się z rzeką.'),
 O(1,'Kiedy powstało państwo egipskie?','około 3000 roku p.n.e.',['w 753 roku p.n.e.','około 10 tysięcy lat p.n.e.','w 30 roku p.n.e.'],'Upadło w 30 roku p.n.e.'),
 SQ(2,'Dolny czy Górny Egipt?',['Dolny Egipt','Górny Egipt'],[['przy ujściu Nilu do morza',0],['najwięcej terenów rolniczych',0],['rzeka dzieli się na odnogi',0],['południowa część kraju',1],['głównie pustynia',1],['wąski pas ziemi uprawnej wzdłuż Nilu',1]],4,listExpl),
 O(2,'Czym są oazy?','miejscami na pustyni z wodą i roślinnością',['piramidami','kanałami','świątyniami'],'Odpoczywają w nich podróżnicy i kupcy.'),
 O(2,'Jakie krainy były podporządkowane Egiptowi w XV wieku p.n.e.?','Kanaan i Syria',['Grecja i Italia','Mezopotamia i Persja','Kartagina i Hiszpania'],'Odpowiedź z mapy na s. 71.'),
 O(3,'Jak Herodot oceniał pracę egipskich chłopów?','uważał, że zbierają plony z najmniejszym trudem, bo rzeka sama nawadnia pola',['uważał ją za najcięższą na świecie','twierdził, że chłopi nie pracowali','pisał, że w Egipcie nie było pól'],'Herodot był greckim autorem „Dziejów”.'),
 O(3,'Kiedy odkryto źródła Nilu?','dopiero w XIX wieku',['w starożytności','w średniowieczu','w XXI wieku'],'Starożytni Egipcjanie nie wiedzieli, gdzie Nil się zaczyna.')
],
egSpol:[
 D(1,()=>{const g=P(EGG);return{q:`Która grupa w Egipcie: <b>${g[1]}</b>?`,ok:g[0],bad:pickN(EGG.filter(x=>x!==g).map(x=>x[0]),3),expl:`${g[0]} – ${g[1]}.`}}),
 O(1,'Kto rządził starożytnym Egiptem?','faraon',['cesarz','senat','król Hammurabi'],'Poddani uważali faraona za jednego z bogów.'),
 Ord(2,'Ułóż grupy społeczne Egiptu od tej, która miała najwięcej praw.',['faraon','kapłani','urzędnicy','chłopi','niewolnicy'],'Im wyżej w piramidzie, tym więcej praw.'),
 O(2,'Kim mogła zostać w Egipcie osoba, która potrafiła czytać i pisać?','urzędnikiem (pisarzem)',['niewolnikiem','faraonem','tylko chłopem'],'Urzędnicy pomagali faraonowi rządzić krajem.'),
 O(2,'Do której grupy należeli najlepiej wykształceni Egipcjanie?','kapłani',['rzemieślnicy','urzędnicy','żołnierze'],'Zajmowali się też medycyną i nauką.'),
 O(2,'Która grupa była najliczniejsza w Egipcie?','chłopi',['kapłani','niewolnicy','urzędnicy'],'Mieli jednak niewiele praw.'),
 O(3,'Kto był ostatnią władczynią Egiptu?','Kleopatra VII',['Nefertiti','Hatszepsut','Izyda'],'Żyła w I wieku p.n.e.'),
 O(3,'Kto zjednoczył Górny i Dolny Egipt ok. 3000 roku p.n.e.?','Menes',['Ramzes II','Tutanchamon','Cheops'],'Uznaje się go za pierwszego faraona.'),
 NM(3,()=>({q:'Faraonowie – liczby z podręcznika.',fields:[F('Ilu mniej więcej władców rządziło Egiptem?',170,'n'),F('Ile tysięcy lat istniało państwo egipskie (ponad …)?',3,'n',{unit:'tys. lat'})],expl:'Ok. 170 władców, ponad 3 tysiące lat.'}))
],
egOsi:[
 O(1,'Jak nazywa się pismo starożytnych Egipcjan?','hieroglify',['pismo klinowe','alfabet','emotikonki'],'Używali go do tekstów religijnych i ważnych dokumentów.'),
 O(1,'Politeizm to wiara w:','wielu bogów',['jednego Boga','faraona jako jedynego boga','siły natury bez bogów'],'Nazwa od greckich słów polis (wiele) i theos (bóg).'),
 SQ(2,'Który bóg lub bogini Egipcjan?',['Ra','Izyda','Ozyrys'],[['bóg słońca i stwórca świata',0],['przedstawiany z głową jastrzębia lub sokoła',0],['bogini płodności, magii i lecznictwa',1],['opiekunka rodzin i państwa',1],['bóg śmierci i sędzia zmarłych',2],['mąż Izydy',2]],4,listExpl),
 O(2,'W jakim celu Egipcjanie wykonywali mumifikację?','żeby uchronić ciało przed rozpadem, bo dusza potrzebowała go do życia wiecznego',['żeby ciało było lżejsze','dla zabawy','żeby oszukać złodziei'],'Sąd Ozyrysa decydował, czy zmarły wejdzie do raju.'),
 Ord(2,'Ułóż etapy mumifikacji.',['usunięcie wnętrzności','balsamowanie ciała','owijanie bandażami','złożenie mumii w sarkofagu'],'Potem sarkofag umieszczano w piramidzie lub grobowcu.'),
 O(2,'Sarkofag to:','bogato zdobiona trumna',['rodzaj piramidy','świątynia','narzędzie do pisania'],'Mumię składano w sarkofagu.'),
 O(3,'Ile dni miał rok w kalendarzu egipskim?','365',['360','354','300'],'Rok dzielił się na 12 miesięcy.'),
 O(3,'Co potrafili egipscy lekarze?','przeprowadzać skomplikowane operacje, m.in. serca i mózgu',['robić szczepionki','prześwietlać ciało','nic, nie było lekarzy'],'Medycyna była jednym z osiągnięć Egipcjan.')
],
piram:[
 O(1,'Czym były piramidy?','grobowcami faraonów',['domami chłopów','świątyniami Sumerów','fortecami Rzymian'],'Największe zbudowano w Gizie.'),
 O(1,'Dla których faraonów zbudowano trzy największe piramidy w Gizie?','Cheopsa, Chefrena i Mykerinosa',['Ramzesa, Tutanchamona i Menesa','Hammurabiego, Cezara i Oktawiana','Nefertiti, Kleopatry i Hatszepsut'],'Powstały w III tysiącleciu p.n.e.'),
 Ord(2,'Ułóż etapy budowy Piramidy Cheopsa.',['wydobycie kamieni w kamieniołomie','transport kamieni, częściowo Nilem','precyzyjne przycinanie bloków na placu budowy','wciąganie bloków rampą na saniach'],'Tak powstawała piramida.'),
 O(2,'Czego nie znali twórcy piramid?','koła',['kamienia','sań','liny'],'Nie mieli więc wozów ani taczek.'),
 NM(2,()=>({q:'Ile ważyły nawet najmniejsze bloki piramidy?',fields:[F('Masa w tonach (np. 2,5)','2,5','t',{alts:['2.5','2,5 t','2,5 tony','dwie i pół']})],expl:'Nawet najmniejsze bloki ważyły dwie i pół tony.'})),
 O(3,'Kiedy wzniesiono piramidy w Gizie?','około 2500 roku p.n.e. (III tysiąclecie p.n.e.)',['w 753 roku p.n.e.','w I wieku n.e.','około 10 tysięcy lat p.n.e.'],'Budowa każdej trwała dziesięciolecia.'),
 O(3,'Gdzie stoi szklana piramida wzorowana na Piramidzie Cheopsa?','przed Muzeum Luwru w Paryżu',['w Rzymie','w Gdańsku','w Gizie'],'Łączy tradycję z nowoczesnością.'),
 O(3,'Gdzie znajduje się Wielkie Muzeum Egipskie, otwarte w 2025 roku?','w Gizie',['w Paryżu','w Rzymie','w Atenach'],'Jest tam ponad 100 tysięcy eksponatów.')
],
tutan:[
 O(1,'Kto w 1922 roku odkrył grobowiec Tutanchamona?','Howard Carter',['Jean-François Champollion','Herodot','Hammurabi'],'Szukał go prawie dziesięć lat.'),
 O(1,'Gdzie chowano faraonów od XVI do XI wieku p.n.e.?','w Dolinie Królów',['w Gizie','w Babilonie','w Rzymie'],'Dolina leży na zachodnim brzegu Nilu, koło Luksoru.'),
 O(2,'Dlaczego grób Tutanchamona był tak ważnym odkryciem?','był prawie nienaruszony – większość innych grobów złupili złodzieje',['bo był największą piramidą','bo leżał w Polsce','bo był pusty'],'Znaleziono ponad pięć tysięcy przedmiotów.'),
 NM(2,()=>({q:'Skarby Tutanchamona – liczby z podręcznika.',fields:[F('Ile mniej więcej kilogramów ważyła złota maska?',10,'n',{unit:'kg'}),F('W którym roku odkryto grób?',1922,'n'),F('Ile mniej więcej lat miał Tutanchamon, gdy zmarł?',19,'n',{unit:'lat'})],expl:'Maska ok. 10 kg, odkrycie 1922, faraon zmarł w wieku ok. 19 lat.'})),
 O(2,'Czym była „klątwa faraona”?','legendą o zemście za zakłócenie spokoju władcy',['prawdziwą chorobą z piramid','nazwą skarbu','dokumentem faraona'],'Dziś naukowcy tłumaczą to zarodnikami pleśni, a większość odkrywców żyła długo.'),
 O(3,'Dlaczego faraonowie wybrali Dolinę Królów na miejsce spoczynku?','grobowce wykute w skale miały być trudniejsze do odnalezienia dla złodziei',['bo była najbliżej morza','bo tam rósł las','bo tam mieszkali Rzymianie'],'Nad doliną góruje wzgórze w kształcie piramidy.'),
 O(3,'Ile grobowców powstało w Dolinie Królów?','ponad sześćdziesiąt',['dwa','ponad tysiąc','dokładnie dwanaście'],'Spoczywał tam m.in. Ramzes II.')
],
pismo:[
 O(1,'Który lud wymyślił pierwsze pismo?','Sumerowie',['Egipcjanie','Babilończycy','Fenicjanie'],'Ok. 3400 lat p.n.e.'),
 O(1,'Piktogram to:','znak pisma obrazkowego',['litera alfabetu','rodzaj tabliczki','starożytna moneta'],'Dziś piktogramy to np. znaki drogowe i emotikonki.'),
 Ord(1,'Ułóż rodzaje pisma od najstarszego.',['pismo obrazkowe','pismo klinowe','alfabet fenicki','alfabet grecki z samogłoskami'],'Pismo upraszczało się przez tysiąclecia.'),
 SQ(2,'Pismo obrazkowe, klinowe czy alfabetyczne?',['obrazkowe','klinowe','alfabetyczne'],[['sumeryjskie piktogramy',0],['egipskie hieroglify',0],['dzisiejsze emotikonki',0],['kreseczki zakończone trójkątem',1],['pisane trzciną na glinianych tabliczkach',1],['22 znaki Fenicjan',2],['każdej głosce odpowiada litera',2]],5,listExpl),
 O(2,'Dlaczego pismo nazwano klinowym?','bo kreseczki zakończone trójkątem przypominały klin',['bo pisano je klinem z żelaza','bo wymyślił je pan Klin','bo pisano na drewnie'],'Pisano trzciną o trójkątnej końcówce.'),
 O(2,'Co dodali Grecy do alfabetu Fenicjan?','samogłoski',['spółgłoski','cyfry','piktogramy'],'Alfabet fenicki miał 22 znaki – tylko spółgłoski.'),
 O(2,'Kto odczytał hieroglify i kiedy?','Jean-François Champollion w 1822 roku',['Howard Carter w 1922 roku','Herodot w starożytności','Juliusz Cezar'],'Wcześniej umiejętność czytania hieroglifów zaginęła.'),
 SQ(3,'Wynalezienie pisma: przyczyna, wydarzenie czy skutek?',['przyczyna','wydarzenie','skutek'],[['potrzeba utrwalania informacji',0],['ułatwienie handlu',0],['wynalezienie pisma ok. 3400 lat p.n.e.',1],['powstanie alfabetu',2],['rozwój cywilizacji',2]],4,listExpl),
 O(3,'Jakie były wady pisma obrazkowego?','miało tysiące znaków, trudno było rysować i nie zawsze dało się wyrazić precyzyjnie myśl',['było za proste','miało tylko 5 znaków','nie dało się go zapisać'],'Np. słońce mogło oznaczać słońce, dzień, światło albo ciepło.'),
 O(3,'Skąd pochodzi słowo „alfabet”?','od dwóch pierwszych liter greckiego alfabetu: alfa i beta',['od imienia Fenicjanina Alfa','od łacińskiego słowa „pismo”','od nazwy miasta'],'Polskie słowo „abecadło” pochodzi od liter A, B, C, D.')
],
sprR3:[
 D(1,()=>{const l=P(LUDY);return{q:`Który lud: <b>${l[1]}</b>?`,ok:l[0],bad:LUDY.filter(x=>x!==l).map(x=>x[0]),expl:`${l[0]} – ${l[1]}.`}}),
 SQ(2,'Kto jest twórcą? (zadanie 2)',['Fenicjanie','Sumerowie','Egipcjanie','Babilończycy'],[['alfabet',0],['pismo klinowe',1],['hieroglify',2],['kodeks Hammurabiego',3]],4,listExpl),
 O(2,'Dlaczego religię Egipcjan nazywamy politeistyczną? (zadanie 4)','bo wierzyli w wielu bogów',['bo czcili jednego Boga','bo nie mieli bogów','bo wierzyli tylko w faraona'],'Odpowiedź z klucza ze s. 152.'),
 SQ(3,'Która grupa społeczna Egiptu? (zadanie 8)',['chłopi','kapłani','rzemieślnicy'],[['uprawiali ziemię',0],['sprawowali obrzędy religijne',1],['wytwarzali narzędzia, ubrania i broń',2]],3,listExpl),
 O(3,'Czym była rewolucja neolityczna i jakie miała skutki? (zadanie 6)','przejściem z koczowniczego na osiadły tryb życia; na Żyznym Półksiężycu narodziło się rolnictwo i hodowla',['wynalezieniem pisma i budową piramid','upadkiem Rzymu','powstaniem alfabetu'],'Odpowiedź z klucza ze s. 152.')
]
};

/* ===== Rozdział IV: Starożytna Grecja (str. 89–116) ===== */
const CH_R4={30:'IV.1 Świat starożytnych Greków',31:'IV.2 W starożytnych Atenach',32:'IV.3 Osiągnięcia starożytnych Greków',33:'IV.4 W greckim teatrze i na stadionie',34:'Tajemnice: Kim byli najdzielniejsi z Greków?',35:'Rozdział IV – sprawdź wiedzę'};
const TOPICS_R4=[
 {id:'grGeo',ch:30,name:'Grecja i polis',hint:'Grecja – górzysta kraina na południu Europy nad Morzem Egejskim, z wieloma wyspami (Kreta, Eubea, Rodos, Lesbos), łagodny klimat, mało ziemi uprawnej (zboże, oliwki, winorośl). Pierwsze plemiona – II tysiąclecie p.n.e. Grecy nazywali siebie Hellenami, a kraj Helladą. Polis – miasto-państwo (miasto i okoliczne wsie). Powstanie polis – VIII w. p.n.e. Największe: Ateny i Sparta. Góry były naturalnymi granicami, zatoki – dobre porty. Zjednoczona Grecja powstała w XIX wieku.'},
 {id:'grWsp',ch:30,name:'Co łączyło Greków',hint:'Grecy nie stworzyli wspólnego państwa, ale łączyły ich: wspólny język (greka) i alfabet, kultura i sztuka, wspólna walka z obcym wrogiem (np. Persami), sport i religia.'},
 {id:'grBog',ch:30,name:'Bogowie greccy',hint:'Politeizm. Bogowie mieszkali na Olimpie. Zeus – władca nieba i ziemi (pioruny, orzeł); Hera – żona Zeusa, opiekunka małżeństw (paw, granat); Atena – mądrość, rzemiosła, sprawiedliwa wojna; Apollo – piękno, sztuka, wróżby; Ares – wojna; Hefajstos – ogień i kowale; Afrodyta – miłość (gołąb, jabłko); Hermes – posłaniec bogów, handel; Posejdon – morza (trójząb); Hades – kraina zmarłych (pies Cerber).'},
 {id:'grMity',ch:30,name:'Mity i herosi',hint:'Mit – opowieść o bogach; mitologia – zbiór mitów. Mity wyjaśniały powstanie świata i zjawiska, uczyły postępowania. Heros – półbóg (jeden rodzic bóg, drugi człowiek), śmiertelny. Achilles – syn Tetydy, zanurzony w Styksie, słaby punkt: pięta („pięta achillesowa” – słaby punkt). Tezeusz – pokonał Minotaura w labiryncie na Krecie z pomocą Ariadny. Herakles – syn Zeusa, 12 prac. Amazonki – wojowniczki.'},
 {id:'ateny',ch:31,name:'Ateny i demokracja',hint:'Ateny – najbogatsza i najludniejsza polis (V w. p.n.e.), silna armia, flota, handel przez port w Pireusie, ceramika (wazy, amfory). Demokracja („władza ludu”: demos – lud, kratos – władza) – obywatele (pełnoletni wolni mężczyźni, synowie Ateńczyków) decydowali na zgromadzeniu ludowym; decyzje większością głosów. Kobiety, niewolnicy i przybysze nie byli obywatelami. Perykles – mówca, polityk, dowódca, twórca demokracji. 490 p.n.e. – bitwa pod Maratonem, bieg ponad 42 km.'},
 {id:'atZycie',ch:31,name:'Życie w Atenach: agora i Akropol',hint:'Ateny – ok. 100 tys. mieszkańców. Agora – główny plac: uroczystości, handel, dyskusje polityczne. Akropol – wzgórze nad miastem otoczone murami, świątynie z V–IV w. p.n.e.; schronienie w razie ataku. Partenon – największa świątynia, dla Ateny. Erechtejon – dla Ateny i Posejdona. Propyleje – brama. Posąg Ateny Fidiasza – ok. 7 m. Mury łączyły Ateny z Pireusem. Dziś w Polsce demokracja pośrednia – wybieramy posłów i senatorów.'},
 {id:'grSztuka',ch:32,name:'Architektura i rzeźba',hint:'Grecy budowali teatry, gimnazjony (sale, szatnie, stadiony) i świątynie, najpierw z drewna, potem z kamienia (marmur). Elementy: kolumny (kolumnada) i tympanon (trójkątne pole z płaskorzeźbami). Świątynia Artemidy w Efezie (Artemizjon, VI w. p.n.e., 127 kolumn, został 1). Fidiasz – posągi Ateny i Zeusa w Olimpii (cud świata, ok. 435 p.n.e.); Myron (Dyskobol), Poliklet. Rzeźby – piękno, równowaga, proporcje.'},
 {id:'grFilo',ch:32,name:'Filozofia i nauka',hint:'Filozofia – „umiłowanie mądrości”: jak powstał świat, jaki jest cel życia, czy jest życie po śmierci. Sokrates (V w. p.n.e., Ateny, „Wiem, że nic nie wiem”, „udawać Greka”), Platon (uczeń Sokratesa, świat materialny i duchowy), Arystoteles (uczeń Platona, opisał ponad 500 gatunków zwierząt). Pitagoras – matematyka, Hipokrates – ojciec medycyny („przede wszystkim nie szkodzić”, przysięga Hipokratesa), Archimedes – dźwignia.'},
 {id:'grTeatr',ch:33,name:'Teatr grecki i Homer',hint:'Teatr narodził się ok. VI w. p.n.e. z uroczystości ku czci Dionizosa (Wielkie Dionizje); chór, potem aktorzy i dialogi. Tragedie (ważne problemy, klęska bohatera) i komedie (żartobliwe). Teatry na zboczach wzgórz; skene (od niej „scena”), widownia, chór; trzech aktorów w maskach i koturnach. Teatr w Epidauros (IV w. p.n.e., ponad 12 tys. widzów). Homer – „Iliada” (wojna trojańska, 10 lat, Achilles; koń trojański) i „Odyseja” (10-letni powrót Odyseusza na Itakę, Penelopa); eposy z VIII w. p.n.e.'},
 {id:'grSport',ch:33,name:'Igrzyska olimpijskie',hint:'Sport kształtował ciało i charakter. Igrzyska w Olimpii ku czci Zeusa, co 4 lata, od 776 r. p.n.e. (początek rachuby czasu), olimpiada = 4 lata między igrzyskami, w czasie igrzysk przerywano wojny. Pięciobój: bieg (stadion 192 m), skok w dal z ciężarkami, rzut oszczepem, rzut dyskiem (6 kg), zapasy. Tylko mężczyźni; nagroda – wieniec z gałązek oliwnych. Zakazane w IV w. n.e.; nowożytne igrzyska od 1896 w Atenach.'},
 {id:'sparta',ch:34,name:'Sparta i Termopile',hint:'Spartanie cenili sztukę wojenną, miasto bez murów. Hoplici – ciężkozbrojni wojownicy (hełm z brązu do 3 kg, włócznia, miecz, tarcza hoplon). Chłopcy od 7 lat w szkole wojskowej; „z tarczą albo na tarczy”. Spartanki ćwiczyły i umiały czytać, pisać i liczyć. 480 r. p.n.e. – Termopile: 300 Spartan z królem Leonidasem przez 3 dni powstrzymywało ponad 100 tys. Persów; wszyscy polegli. Przesmyk – wąskie przejście.'},
 {id:'sprR4',ch:35,name:'Sprawdź wiedzę: Grecja',hint:'Polis, demokracja, agora, Akropol, Partenon; bogowie Olimpu; herosi; filozofowie; teatr (tragedia, komedia); Homer; igrzyska od 776 p.n.e.; Maraton 490 p.n.e., Termopile 480 p.n.e.'}
];
const GRGODS=[['Zeus','władca nieba i ziemi, jego atrybutem są pioruny'],['Hera','żona Zeusa, opiekunka małżeństw'],['Atena','bogini mądrości, rzemiosł i sprawiedliwej wojny'],['Apollo','bóg piękna, sztuki i wróżb'],['Ares','bóg wojny'],['Hefajstos','bóg ognia i kowali'],['Afrodyta','bogini miłości'],['Hermes','posłaniec bogów, bóg handlu'],['Posejdon','władca mórz i oceanów, ma trójząb'],['Hades','władca krainy zmarłych']];
const HEROS=[['Achilles','zanurzony w rzece Styks, jego słabym punktem była pięta'],['Tezeusz','pokonał Minotaura w labiryncie na Krecie'],['Herakles','syn Zeusa, wykonał dwanaście trudnych prac']];
const FILO=[['Sokrates','powtarzał: „Wiem, że nic nie wiem”'],['Platon','uczył, że ciało ulega rozpadowi, a dusza trwa wiecznie'],['Arystoteles','opisał ponad 500 gatunków zwierząt'],['Hipokrates','ojciec medycyny: „przede wszystkim nie szkodzić”'],['Pitagoras','opracował ważne wzory matematyczne'],['Archimedes','odkrył zasadę dźwigni']];
const GREV=[{t:'pierwsze igrzyska olimpijskie',y:776},{t:'bitwa pod Maratonem',y:490},{t:'bitwa pod Termopilami',y:480},{t:'wzniesienie posągu Zeusa w Olimpii',y:435}];
const B_R4={
grGeo:[
 O(1,'Nad jakim morzem leży Grecja?','Morzem Egejskim',['Morzem Bałtyckim','Morzem Czerwonym','Morzem Północnym'],'Grecja to górzysta kraina na południu Europy.'),
 O(1,'Jak Grecy nazywali siebie i swój kraj?','Hellenami i Helladą',['Rzymianami i Italią','Sumerami i Mezopotamią','Persami i Persją'],'Grecja to dawna Hellada.'),
 O(1,'Polis to:','greckie miasto-państwo',['grecki bóg','rodzaj wazy','plac w Rzymie'],'Składało się z miasta i okolicznych wsi.'),
 O(2,'Jakie były największe greckie polis?','Ateny i Sparta',['Rzym i Kartagina','Ur i Babilon','Memfis i Teby egipskie'],'Większość polis była niewielka.'),
 O(2,'Co uprawiano w Grecji na równinach i w dolinach?','zboże, oliwki i winorośl',['ryż i herbatę','kawę i kakao','ziemniaki i kukurydzę'],'W Grecji było mało urodzajnej ziemi.'),
 O(2,'Do czego służyły pasma górskie w Grecji?','były naturalnymi granicami między polis i chroniły przed wrogami',['tylko do wspinaczki','do budowy piramid','do uprawy zboża'],'Zatoki dobrze służyły jako porty.'),
 O(2,'Na jakim półwyspie leżą Sparta, Korynt i Olimpia?','Peloponez',['Apeniński','Iberyjski','Synaj'],'Odpowiedź z mapy na s. 91.'),
 O(3,'Kiedy powstała zjednoczona Grecja?','w XIX wieku',['w VIII wieku p.n.e.','w 476 roku','w 1918 roku'],'W starożytności Grecy nie stworzyli wspólnego państwa. Dziś Grecja należy do UE, stolicą są Ateny.'),
 D(3,()=>{const ok=P(['Kreta','Eubea','Rodos','Lesbos']);return{q:'Która z tych wysp jest grecka?',ok,bad:['Sycylia','Cypr','Sardynia'].slice(0,3),expl:'Największe greckie wyspy to m.in. Kreta i Eubea.'}}),
 O(3,'W jakim dzisiejszym państwie leżą starożytne miasta Efez i Milet?','w Turcji',['w Grecji','we Włoszech','w Egipcie'],'Grecy zamieszkiwali całe wybrzeże Morza Egejskiego.')
],
grWsp:[
 SQ(1,'Co łączyło starożytnych Greków?',['łączyło Greków','nie łączyło Greków'],[['wspólny język – greka',0],['ten sam alfabet',0],['wiara w tych samych bogów',0],['sport',0],['wspólne państwo',1],['jeden król dla całej Grecji',1]],4,listExpl),
 O(2,'Dlaczego Grecy czuli się wspólnotą, choć żyli w różnych polis?','łączył ich język, kultura, religia, sport i walka ze wspólnym wrogiem',['bo mieli jednego cesarza','bo mieszkali w jednym mieście','bo płacili podatki Rzymowi'],'Mieli silne poczucie więzi i dumy.'),
 O(2,'Z jakim obcym ludem Grecy wspólnie walczyli?','z Persami',['z Rzymianami','z Germanami','z Egipcjanami'],'Małe polis często wojowały ze sobą, ale przeciw Persom walczyły razem.'),
 O(3,'Czym różni się krajobraz Grecji od krajobrazu Egiptu?','Grecja jest górzysta, z zatokami i wyspami, bez wielkich rzek; Egipt to pustynia z doliną Nilu',['niczym','Grecja to pustynia','w Egipcie są wysokie góry i wyspy'],'Zadanie przy zdjęciu na s. 90.')
],
grBog:[
 D(1,()=>{const g=P(GRGODS);return{q:`Kim był w mitologii <b>${g[0]}</b>?`,ok:g[1],bad:pickN(GRGODS.filter(x=>x!==g).map(x=>x[1]),3),expl:`${g[0]} – ${g[1]}.`}}),
 D(2,()=>{const g=P(GRGODS);return{q:`Który bóg lub bogini: <b>${g[1]}</b>?`,ok:g[0],bad:pickN(GRGODS.filter(x=>x!==g).map(x=>x[0]),3),expl:`${g[0]} – ${g[1]}.`}}),
 O(1,'Gdzie według Greków mieszkali bogowie?','na Olimpie',['na Akropolu','w Delfach','na Krecie'],'Na szczycie Olimpu był pałac Zeusa.'),
 O(1,'Atrybut to:','charakterystyczny przedmiot lub ulubione zwierzę bóstwa',['imię boga','świątynia','modlitwa'],'Np. pioruny Zeusa, trójząb Posejdona.'),
 O(2,'Kto tworzył parę najważniejszych greckich bogów?','Zeus i Hera',['Ares i Afrodyta','Apollo i Atena','Hades i Hermes'],'Hera była żoną Zeusa.'),
 O(2,'Do których bogów zwracał się o pomoc kupiec wypływający na morze?','do Posejdona i Hermesa',['do Aresa i Hadesa','do Hefajstosa i Hery','do Afrodyty i Apolla'],'Posejdon władał morzami, Hermes opiekował się kupcami.'),
 SQ(3,'Dobierz atrybut do boga.',['Zeus','Hera','Posejdon','Hades','Afrodyta'],[['pioruny i orzeł',0],['paw i owoc granatu',1],['trójząb',2],['trójgłowy pies Cerber',3],['gołąb i jabłko',4]],4,listExpl),
 O(3,'Jacy byli bracia Zeusa?','Hades i Posejdon',['Ares i Hefajstos','Apollo i Hermes','Achilles i Herakles'],'Tak mówią same bóstwa w podręczniku.')
],
grMity:[
 O(1,'Mit to:','opowieść o życiu i czynach bogów',['grecka świątynia','rodzaj tańca','zbiór praw'],'Zbiór mitów to mitologia.'),
 O(1,'Heros to:','półbóg – jeden z jego rodziców był bogiem, a drugi człowiekiem',['najwyższy z bogów','grecki król','aktor w teatrze'],'Herosi byli śmiertelni.'),
 D(2,()=>{const h=P(HEROS);return{q:`Który heros: <b>${h[1]}</b>?`,ok:h[0],bad:HEROS.filter(x=>x!==h).map(x=>x[0]).concat(['Odyseusz']),expl:`${h[0]} – ${h[1]}.`}}),
 O(2,'Co dziś oznacza wyrażenie „pięta achillesowa”?','czyjś słaby punkt',['bardzo szybki bieg','ból nogi','dużą odwagę'],'Pięta była jedynym słabym punktem Achillesa.'),
 O(2,'Do czego Grekom służyły mity?','wyjaśniały pochodzenie świata i zjawisk oraz uczyły, jak postępować',['były tylko zabawą','służyły jako mapy','były zbiorem praw miasta'],'Mity odgrywały ważną rolę w życiu Greków.'),
 O(3,'Kto pomógł Tezeuszowi wydostać się z labiryntu?','księżniczka Ariadna',['bogini Hera','Achilles','Penelopa'],'Tezeusz pokonał Minotaura – potwora o ludzkim ciele i głowie byka.'),
 O(3,'Kim były Amazonki?','wojowniczkami z greckiej mitologii, świetnie strzelały z łuku i jeździły konno',['boginiami morza','kapłankami Zeusa','spartańskimi królowymi'],'Zachowała się ich rzeźba autorstwa Polikleta.')
],
ateny:[
 O(1,'Demokracja w starożytnych Atenach to:','sprawowanie władzy przez wszystkich obywateli',['rządy jednego króla','rządy kapłanów','rządy cesarza'],'Słowo pochodzi od greckich demos (lud) i kratos (władza).'),
 O(1,'Skąd pochodziło głównie bogactwo Ateńczyków?','z handlu',['z kopalni złota','z łupów z Egiptu','z podatków od Rzymian'],'Port w Pireusie przyjmował statki z towarami.'),
 O(1,'Kto jest uważany za twórcę demokracji ateńskiej?','Perykles',['Leonidas','Sokrates','Homer'],'Był mówcą, politykiem i dowódcą.'),
 SQ(2,'Kto miał prawa obywatelskie w Atenach?',['obywatel','nie był obywatelem'],[['pełnoletni wolny mężczyzna, syn Ateńczyków',0],['kobieta',1],['niewolnik',1],['przybysz z innej polis',1]],4,listExpl),
 Ord(2,'Ułóż etapy obrad zgromadzenia ludowego.',['obywatele spotykają się, żeby omówić sprawę','każdy obywatel może zabrać głos','głosowanie – decyduje większość głosów'],'Tak działało zgromadzenie ludowe w Atenach.'),
 O(2,'Kto zwyciężył w bitwie pod Maratonem w 490 roku p.n.e.?','Ateńczycy',['Persowie','Spartanie','Rzymianie'],'Posłaniec pobiegł do Aten z wieścią o zwycięstwie.'),
 NM(2,()=>({q:'Bieg maratoński – ile kilometrów ma dziś ten dystans (ponad …)?',fields:[F('Dystans (km)',42,'n',{unit:'km'})],expl:'Ponad 42 km – tyle dzieliło Maraton i Ateny.'})),
 O(3,'Czym różni się demokracja w dzisiejszej Polsce od ateńskiej?','dziś obywatele wybierają posłów i senatorów, a prawa obywatelskie mają też kobiety',['niczym','dziś decyduje król','dziś niewolnicy nie mogą głosować, a w Atenach mogli'],'W Atenach obywatele decydowali osobiście; dziś – pośrednio.'),
 O(3,'Jakie zalety demokracji zachwalał Perykles?','władza opiera się na większości, każdy jest równy wobec prawa, a liczy się talent, nie pochodzenie',['rządzi najbogatszy','prawa nie obowiązują','decyduje jeden człowiek'],'Fragment „Wojny peloponeskiej” Tukidydesa.')
],
atZycie:[
 O(1,'Czym była agora?','głównym placem greckiego miasta',['świątynią Ateny','portem','teatrem'],'Odbywały się na niej uroczystości, handel i dyskusje polityczne.'),
 O(1,'Akropol to:','wzgórze górujące nad Atenami, ze świątyniami',['plac targowy','port Aten','szkoła dla chłopców'],'Mógł też służyć jako twierdza.'),
 SQ(2,'Która budowla Akropolu?',['Partenon','Erechtejon','Propyleje'],[['największa świątynia, poświęcona Atenie',0],['świątynia czci Ateny i Posejdona',1],['potężna brama na Akropol',2]],3,listExpl),
 O(2,'Jak Ateńczycy zabezpieczyli miasto przed wrogami?','zbudowali mury, które otaczały miasto i łączyły je z portem w Pireusie',['zamieszkali w jaskiniach','nie budowali żadnych umocnień','przenieśli się do Egiptu'],'Nawet w czasie oblężenia mogli sprowadzać żywność i broń.'),
 O(2,'Ilu mniej więcej ludzi mieszkało w Atenach?','około 100 tysięcy',['około miliona','około tysiąca','około 10 milionów'],'Ateny były największym miastem Grecji.'),
 O(2,'Czego uczyły się ateńskie dziewczęta?','prowadzenia gospodarstwa domowego pod okiem matek',['walki w szkole wojskowej','filozofii w szkole Platona','rzutu dyskiem na igrzyskach'],'Chłopcy chodzili do szkół.'),
 O(3,'Kto wyrzeźbił posąg bogini Ateny na Akropolu?','Fidiasz',['Myron','Homer','Perykles'],'Posąg miał około 7 metrów.'),
 O(3,'Jaką uprawą zajmowali się Ateńczycy wokół miasta?','winorośli i oliwek',['ryżu','bawełny','ziemniaków'],'Wierzono, że uprawy drzew oliwnych nauczyła ich Atena.')
],
grSztuka:[
 O(1,'Gimnazjon to:','zespół budowli do uprawiania sportu',['szkoła filozofów','świątynia Zeusa','rodzaj teatru'],'Stadiony pochodzą ze starożytnej Grecji.'),
 O(1,'Tympanon to:','trójkątne pole nad wejściem do świątyni, często z płaskorzeźbami',['rodzaj kolumny','grecka moneta','instrument muzyczny'],'Kolumny podtrzymywały dach.'),
 O(1,'Kto jest uważany za najwybitniejszego rzeźbiarza Grecji?','Fidiasz',['Homer','Perykles','Sokrates'],'Autor posągów Ateny i Zeusa w Olimpii.'),
 O(2,'Z jakiego materiału Grecy budowali później świątynie?','głównie z marmuru',['z cegieł glinianych','z betonu','ze szkła'],'Najpierw budowano z drewna.'),
 O(2,'Która budowla grecka była zaliczana do siedmiu cudów świata?','posąg Zeusa w Olimpii',['Partenon','teatr w Epidauros','Wał Hadriana'],'Do cudów świata należał też Artemizjon w Efezie.'),
 O(2,'Po co tworzono greckie rzeźby?','żeby oddać piękno, równowagę i proporcje',['żeby straszyć wrogów','tylko jako zabawki','żeby zapisać prawo'],'Rzymianie chętnie je kopiowali.'),
 O(3,'Jaką rzeźbę stworzył Myron?','„Dyskobol”',['posąg Ateny','Wilczyca kapitolińska','Wielki Sfinks'],'Znamy ją z rzymskiej kopii.'),
 NM(3,()=>({q:'Świątynia Artemidy w Efezie miała 127 kolumn. Ile zostało do dziś?',fields:[F('Liczba kolumn',1,'n')],expl:'Zachowała się tylko jedna kolumna.'}))
],
grFilo:[
 O(1,'Co oznacza słowo „filozofia”?','umiłowanie mądrości',['nauka o gwiazdach','władza ludu','miłość do sportu'],'Filozofowie szukali odpowiedzi na najważniejsze pytania.'),
 D(1,()=>{const f=P(FILO);return{q:`Który uczony: <b>${f[1]}</b>?`,ok:f[0],bad:pickN(FILO.filter(x=>x!==f).map(x=>x[0]),3),expl:`${f[0]} – ${f[1]}.`}}),
 Ord(2,'Ułóż filozofów od nauczyciela do ucznia.',['Sokrates','Platon','Arystoteles'],'Platon był uczniem Sokratesa, a Arystoteles – Platona.'),
 O(2,'Kto dziś składa przysięgę Hipokratesa?','lekarze',['nauczyciele','żołnierze','sportowcy'],'Hipokrates uchodzi za ojca medycyny.'),
 O(2,'Co znaczy wyrażenie „udawać Greka”?','udawać, że się czegoś nie wie lub nie rozumie',['mówić po grecku','być bardzo odważnym','dobrze biegać'],'Pochodzi od Sokratesa, który celowo udawał niewiedzę.'),
 O(3,'Jakimi pytaniami zajmowali się filozofowie?','jak powstał świat, jaki jest cel życia i czy istnieje życie po śmierci',['ile kosztuje oliwa','kto wygra igrzyska','jak zbudować statek'],'Filozofia uczy krytycznego myślenia.'),
 O(3,'Co uważali już niektórzy greccy uczeni o kształcie Ziemi?','że Ziemia jest okrągła',['że Ziemia jest płaska jak stół','że Ziemia jest sześcianem','że Ziemi nie ma'],'Grecy fascynowali się astronomią.')
],
grTeatr:[
 O(1,'Z jakiej uroczystości narodził się teatr grecki?','z Wielkich Dionizji – świąt ku czci boga wina Dionizosa',['z igrzysk olimpijskich','z pogrzebów faraonów','z obrad zgromadzenia ludowego'],'Ok. VI wieku p.n.e.'),
 SQ(1,'Tragedia czy komedia?',['tragedia','komedia'],[['poruszała ważne problemy',0],['zwykle kończyła się klęską bohatera',0],['miała żartobliwy charakter',1],['ośmieszała wady obywateli',1]],4,listExpl),
 O(2,'Jaką funkcję pełniła skene?','była garderobą aktorów i magazynem rekwizytów, wieszano na niej dekoracje',['była miejscem dla widzów','była świątynią','była szatnią sportowców'],'Od jej nazwy pochodzi słowo „scena”.'),
 O(2,'Co ułatwiało widzom oglądanie spektaklu?','teatry budowano na zboczach wzgórz, więc każdy dobrze widział i słyszał',['dawano im lornetki','grano tylko w nocy','aktorzy mówili przez mikrofony'],'Grecy znali matematykę i akustykę.'),
 O(2,'Ilu aktorów grało wszystkie role w spektaklu?','trzech',['jeden','dziesięciu','stu'],'Zmieniali maski i kostiumy.'),
 SQ(2,'„Iliada” czy „Odyseja”?',['„Iliada”','„Odyseja”'],[['wojna trojańska',0],['bohater Achilles',0],['powrót do domu trwał 10 lat',1],['wierna Penelopa czeka na Itace',1]],4,listExpl),
 O(3,'Kto według tradycji był autorem „Iliady” i „Odysei”?','Homer',['Sokrates','Fidiasz','Perykles'],'Według tradycji był niewidomym poetą.'),
 O(3,'Czym był koń trojański?','drewnianą konstrukcją, w której ukryli się greccy wojownicy',['koniem Achillesa','posągiem w Atenach','nagrodą na igrzyskach'],'Trojanie wprowadzili go do miasta, a nocą Grecy otworzyli bramy.'),
 O(3,'Dlaczego tułaczka Odyseusza trwała tak długo?','bo mściwy Posejdon mu nie przebaczał',['bo zgubił mapę','bo nie chciał wracać','bo wygrał igrzyska'],'Fragment „Odysei” na s. 107.'),
 NM(3,()=>({q:'Teatr w Epidauros – ile tysięcy widzów mieściła widownia (ponad …)?',fields:[F('Liczba tysięcy',12,'n',{unit:'tys.'})],expl:'Ponad 12 tysięcy osób.'}))
],
grSport:[
 O(1,'Ku czci którego boga organizowano igrzyska w Olimpii?','Zeusa',['Aresa','Apolla','Posejdona'],'Olimpia leży na Peloponezie.'),
 O(1,'Co ile lat odbywały się igrzyska olimpijskie?','co cztery lata',['co roku','co dziesięć lat','co sto lat'],'Okres między igrzyskami to olimpiada.'),
 O(1,'Kiedy odbyły się pierwsze igrzyska olimpijskie?','w 776 roku p.n.e.',['w 1896 roku','w 490 roku p.n.e.','w 753 roku p.n.e.'],'Grecy liczyli od nich czas.'),
 SQ(2,'Konkurencje pięcioboju – dobierz opis.',['bieg','skok w dal','rzut dyskiem','zapasy'],[['dystans jednego stadionu – 192 metry',0],['zawodnicy mieli ciężarki w rękach',1],['krążek ważył 6 kilogramów',2],['wygrywał ten, kto trzykrotnie powalił przeciwnika',3]],4,listExpl),
 O(2,'Jaką nagrodę dostawali zwycięzcy igrzysk?','wieniec z gałązek oliwnych',['złoty medal','koronę króla','konia'],'Miasta dawały im też pieniądze, a poeci układali pieśni.'),
 O(2,'Kto mógł startować i oglądać igrzyska?','tylko mężczyźni',['wszyscy ludzie z całego świata','tylko kobiety','tylko niewolnicy'],'Na czas igrzysk Grecy przerywali wojny.'),
 SQ(3,'Igrzyska starożytne czy współczesne?',['starożytne','współczesne'],[['startowali tylko Grecy',0],['startowali tylko mężczyźni',0],['nagroda – wieniec oliwny',0],['startują kobiety i mężczyźni z całego świata',1],['m.in. siatkówka i kolarstwo',1]],4,listExpl),
 O(3,'Gdzie i kiedy odbyły się pierwsze nowożytne igrzyska?','w Atenach w 1896 roku',['w Olimpii w 776 roku p.n.e.','w Rzymie w 1920 roku','w Paryżu w 1492 roku'],'Ogień olimpijski rozpala się w Olimpii.')
],
sparta:[
 O(1,'Kim byli hoplici?','ciężkozbrojnymi greckimi wojownikami',['greckimi aktorami','kapłanami Zeusa','rzymskimi gladiatorami'],'Nazwa od tarczy hoplon.'),
 O(1,'Co oznaczało hasło „z tarczą albo na tarczy”?','wojownik wraca zwycięski albo poległy – nigdy się nie poddaje',['że trzeba kupić nową tarczę','że tarcze nosi się na plecach','że wojna jest zabawą'],'Ucieczka z pola walki była hańbą.'),
 O(1,'W jakim wieku chłopcy w Sparcie opuszczali dom i szli do szkoły wojskowej?','po siódmych urodzinach',['po osiemnastych urodzinach','w wieku 2 lat','nigdy'],'Uczyli się walczyć, znosić głód, zimno i ból.'),
 O(2,'Dlaczego Sparty nie otaczał mur?','Spartanie uważali, że ich murem są oni sami i ich tarcze',['nie mieli kamieni','zakazał tego Zeus','mur zburzyli Persowie'],'Cenili odwagę ponad wszystko.'),
 O(2,'Kiedy odbyła się bitwa pod Termopilami?','w 480 roku p.n.e.',['w 490 roku p.n.e.','w 776 roku p.n.e.','w 476 roku n.e.'],'Walczyło 300 Spartan przeciw ponad 100 tysiącom Persów.'),
 O(2,'Kto dowodził Spartanami pod Termopilami?','król Leonidas',['Perykles','Achilles','Juliusz Cezar'],'Wszyscy Spartanie polegli, ale zatrzymali wroga.'),
 O(2,'Przesmyk to:','wąskie przejście pomiędzy dwiema przeszkodami trudnymi do przebycia',['szeroka równina','rodzaj tarczy','grecka łódź'],'W przesmyku Persowie nie mogli wykorzystać przewagi liczebnej.'),
 NM(3,()=>({q:'Termopile – liczby z podręcznika.',fields:[F('Ilu było Spartan?',300,'n'),F('Przez ile dni stawiali opór?',3,'n',{unit:'dni'})],expl:'300 Spartan przez trzy dni.'})),
 O(3,'Czego uczyły się Spartanki?','ćwiczyły (biegały, rzucały dyskiem) oraz uczyły się czytać, pisać i liczyć',['tylko gotowania','walki w falandze','nie uczyły się niczego'],'Zarządzały majątkiem, gdy mężczyźni byli na wojnie.')
],
sprR4:[
 D(1,()=>{const e=P(GREV);return{q:`Kiedy: <b>${e.t}</b>?`,ok:`${e.y} rok p.n.e.`,bad:GREV.filter(x=>x!==e).map(x=>`${x.y} rok p.n.e.`),expl:`${e.t}: ${e.y} rok p.n.e.`}}),
 OrdD(2,'Ułóż wydarzenia z dziejów Grecji chronologicznie.',()=>({steps:GREV.map(x=>`${x.t} (${x.y} p.n.e.)`),expl:'W p.n.e. większa liczba = wcześniej: 776, 490, 480, 435.'})),
 SQ(2,'Pojęcie – definicja.',['polis','agora','Akropol','demokracja'],[['miasto-państwo',0],['główny plac miasta',1],['wzgórze ze świątyniami nad Atenami',2],['władza ludu',3]],4,listExpl),
 D(3,()=>{const e=P(GREV);const c=cent(e.y);return{q:`W którym wieku: <b>${e.t} (${e.y} p.n.e.)</b>?`,ok:toRoman(c)+' p.n.e.',bad:wnear(c,true),expl:`${e.y} → ${Math.floor(e.y/100)} + 1 = ${c}, czyli ${toRoman(c)} wiek p.n.e.`}}),
 NM(3,()=>({q:'Policz lata.',fields:[F('Ile lat minęło od bitwy pod Maratonem (490 p.n.e.) do bitwy pod Termopilami (480 p.n.e.)?',10,'n',{unit:'lat'}),F('Ile lat minęło od pierwszych igrzysk (776 p.n.e.) do pierwszych nowożytnych (1896)?',2671,'n',{unit:'lat'})],expl:'490 − 480 = 10. 776 + 1896 − 1 = 2671.'}))
]
};

/* ===== Rozdział V: Dzieje starożytnego Rzymu (str. 117–146) ===== */
const CH_R5={50:'V.1 Jak powstało Cesarstwo Rzymskie?',51:'Tajemnice: Dlaczego rzymskie legiony podbiły świat?',52:'V.2 W starożytnym Rzymie',53:'V.3 Dziedzictwo Cesarstwa Rzymskiego',54:'V.4 Początki chrześcijaństwa',55:'Rozdział V – sprawdź wiedzę'};
const TOPICS_R5=[
 {id:'rzPocz',ch:50,name:'Narodziny Rzymu',hint:'Rzym powstał na Półwyspie Apenińskim (w Italii). Według legendy założyli go w 753 roku p.n.e. bracia Romulus i Remus, synowie boga Marsa, wykarmieni przez wilczycę. Romulus zabił Remusa, a miasto nazwano od jego imienia Roma. Rzym leżał na siedmiu wzgórzach (np. Kapitol).'},
 {id:'rzUstr',ch:50,name:'Królestwo, republika, cesarstwo',hint:'Królestwo: Romulus i jeszcze sześciu królów; ostatniego wygnano. Republika: władza obywateli, senat decydował o wojnie i finansach, zgromadzenie ludowe wybierało urzędników. W I w. p.n.e. Juliusz Cezar zdobył ogromną władzę i zginął w 44 roku p.n.e. Potem Oktawian August został pierwszym cesarzem.'},
 {id:'rzImp',ch:50,name:'Imperium i armia rzymska',hint:'Do połowy III w. p.n.e. Rzymianie zajęli Italię, potem pokonali Kartaginę (prowincja Afryka). Podbite ziemie to prowincje płacące podatki. Największy zasięg: II w. n.e., cały brzeg Morza Śródziemnego, Europa, Afryka i Azja. Armię tworzyły legiony (ok. 5 tysięcy legionistów).'},
 {id:'rzUpad',ch:50,name:'Kryzys i upadek cesarstwa',hint:'Przyczyny kryzysu: najazdy barbarzyńców (głównie Germanów), kryzys gospodarczy (wojny i podatki), rywalizacja o władzę. 395 r. n.e. – podział na cesarstwo zachodnie (stolica Rzym) i wschodnie (stolica Konstantynopol). 476 r. n.e. – upadek cesarstwa zachodniorzymskiego, symboliczny koniec starożytności. Wandalowie złupili Rzym w 455 r. – stąd słowo „wandalizm”.'},
 {id:'rzLeg',ch:51,name:'Legiony rzymskie',hint:'Legion = 5000–6000 żołnierzy = 10 kohort; kohorta = 3 manipuły; manipuł = 2 centurie; centuria = 80–100 żołnierzy. Ekwipunek ważył ok. 35 kg. Kara: dziesiątkowanie. Oszczepy pilum, formacja „żółw” (testudo). Symbol legionu: sztandar ze złotym orłem i skrótem S.P.Q.R. (senat i lud rzymski). Legioniści budowali drogi, mosty i akwedukty.'},
 {id:'rzSpol',ch:52,name:'Patrycjusze, plebejusze, niewolnicy',hint:'Patrycjusze: najbogatsi, z ważnych rodów, senatorowie i urzędnicy, mieszkali w willach. Plebejusze: wolni kupcy, rzemieślnicy, rolnicy, służyli w armii, uczestniczyli w zgromadzeniu ludowym, mieszkali w kamienicach. Niewolnicy: własność pana, bez praw i majątku. Patrycjusze i plebejusze byli obywatelami.'},
 {id:'rzMiasto',ch:52,name:'Rzym – Wieczne Miasto',hint:'Rzym miał ok. miliona mieszkańców. Forum Romanum – główny plac (świątynie, senat, handel, rozmowy). Triumfy wodzów i łuki triumfalne. Koloseum – amfiteatr z I w. n.e. na 50 tysięcy widzów, walki gladiatorów. Circus Maximus – ok. 600 m, wyścigi rydwanów, do 250 tysięcy widzów. Termy – bezpłatne łaźnie publiczne.'},
 {id:'rzBog',ch:52,name:'Bogowie Rzymian',hint:'Rzymianie wierzyli w wielu bogów, podobnych do greckich. Jowisz – władca bogów i nieba, pioruny. Junona – żona Jowisza, opiekunka rodzin. Minerwa – mądrość, rzemiosła, sprawiedliwa wojna. Mars – wojna. Neptun – morza, trójząb. Wróżbici przepowiadali przyszłość z lotu ptaków. Planety noszą imiona rzymskich bogów.'},
 {id:'rzRoman',ch:53,name:'Romanizacja i łacina',hint:'Romanizacja – przyjmowanie języka, obyczajów i kultury rzymskiej przez mieszkańców imperium. Łacina stała się wspólnym językiem. Języki romańskie wywodzą się z łaciny: włoski, hiszpański, portugalski, francuski (mater → madre, mère). Z łaciny pochodzą słowa: lekcja, tablica, komputer, wakacje. Alfabet łaciński miał pierwotnie 23 litery.'},
 {id:'rzPrawo',ch:53,name:'Prawo rzymskie',hint:'W V w. p.n.e. przepisy wyryto na dwunastu tablicach i ustawiono na Forum Romanum – prawo XII tablic. Każdy obywatel mógł je poznać. Prawo rzymskie stało się podstawą prawa w wielu państwach, także w Polsce. Zasady: „Prawo nie działa wstecz”, „Umów należy dotrzymywać”.'},
 {id:'rzSlady',ch:53,name:'Ślady imperium: drogi i zabytki',hint:'Na ziemiach imperium jest dziś ponad 20 państw. Wał Hadriana (II w. n.e., Brytania, 117 km). Faktoria w Pruszczu Gdańskim – szlak bursztynowy. Akwedukt Pont du Gard (I w. p.n.e., Francja) – akwedukty doprowadzały wodę. Drogi z kamieni i żwiru, kamienie milowe; „Wszystkie drogi prowadzą do Rzymu”. Pompeje zniszczył wybuch Wezuwiusza 24 sierpnia 79 r. n.e.'},
 {id:'chrPocz',ch:54,name:'Narodziny chrześcijaństwa',hint:'Palestynę zamieszkiwali Żydzi, wyznawcy judaizmu – monoteizmu (jeden Bóg, Jahwe). Rzymianie podbili ją w I w. p.n.e. Jezus z Nazaretu ok. 30 roku n.e. zaczął nauczać z apostołami (Dekalog i miłość do Boga i bliźnich). W 33 roku n.e. został ukrzyżowany. Wiara w jego zmartwychwstanie dała początek chrześcijaństwu.'},
 {id:'chrRozw',ch:54,name:'Rozwój chrześcijaństwa w cesarstwie',hint:'Apostołowie, zwłaszcza Paweł z Tarsu, głosili nową wiarę. Wspólnoty – gminy, na czele biskup; pierwszym biskupem Rzymu był apostoł Piotr. Pierwsi chrześcijanie: głównie niewolnicy i plebejusze. Prześladowania (chrześcijanie nie oddawali czci cesarzom), spotkania w katakumbach, znak ryby. 313 r. – Konstantyn Wielki wydał edykt mediolański (wolność religijna). Pod koniec IV w. jedyna uznana religia. Do Polski – w X wieku.'},
 {id:'sprR5',ch:55,name:'Sprawdź wiedzę: Rzym',hint:'Królestwo (VIII–VI w. p.n.e.), republika (do I w. p.n.e.), cesarstwo (od Oktawiana Augusta do 476 r.). Przyczyny upadku: najazdy barbarzyńców, kryzys, walka o władzę. Legioniści – ciężkozbrojna piechota. Łuk Konstantyna – brama triumfów, Koloseum – amfiteatr, akwedukt – woda z gór.'}
];
const GODS=[['Jowisz','władca bogów i nieba, władał piorunami'],['Junona','żona Jowisza, opiekunka rodzin, królowa nieba'],['Minerwa','bogini mądrości, rzemiosł i sprawiedliwej wojny'],['Mars','bóg wojny'],['Neptun','władca mórz, jego bronią był trójząb']];
const GRP=['patrycjusze','plebejusze','niewolnicy'];
const GRPX=[['najbogatsi obywatele z ważnych rodów',0],['zasiadali w senacie',0],['mieszkali w luksusowych willach',0],['spędzali czas na ucztach, jedząc w pozycji półleżącej',0],['kupcy, rzemieślnicy i rolnicy',1],['służyli w armii',1],['mieli prawo uczestniczyć w zgromadzeniu ludowym',1],['mieszkali w kamienicach',1],['należeli do swojego właściciela',2],['nie mieli majątku ani żadnych praw',2],['spali na podłodze w ciemnych, zimnych izbach',2],['podawali do stołu, śpiewali i tańczyli dla pana',2]];
const USTR=['królestwo','republika','cesarstwo'];
const USTRX=[['Pierwszym władcą był Romulus.',0],['Rządziło siedmiu królów, ostatniego wygnano.',0],['O wojnie i finansach decydował senat.',1],['Urzędników wybierało zgromadzenie ludowe.',1],['Władza należała do obywateli.',1],['Pierwszym władcą był Oktawian August.',2],['Władca nosił tytuł cezara.',2],['Władcy ograniczali rolę senatu i obywateli.',2]];
const RZEV=[{t:'założenie Rzymu',y:753,bc:1},{t:'śmierć Juliusza Cezara',y:44,bc:1},{t:'zniszczenie Pompejów przez Wezuwiusza',y:79,bc:0},{t:'wydanie edyktu mediolańskiego',y:313,bc:0},{t:'podział cesarstwa na dwie części',y:395,bc:0},{t:'złupienie Rzymu przez Wandalów',y:455,bc:0},{t:'upadek cesarstwa zachodniorzymskiego',y:476,bc:0}];
const RZDATE=[['753 rok p.n.e.','założenie Rzymu (według legendy)'],['44 rok p.n.e.','zamordowanie Juliusza Cezara'],['33 rok n.e.','ukrzyżowanie Jezusa'],['79 rok n.e.','wybuch Wezuwiusza i zniszczenie Pompejów'],['313 rok n.e.','edykt mediolański'],['395 rok n.e.','podział cesarstwa na dwie części'],['476 rok n.e.','upadek cesarstwa zachodniorzymskiego']];
const B_R5={
rzPocz:[
 O(1,'Na jakim półwyspie powstało państwo rzymskie?','na Półwyspie Apenińskim (w Italii)',['na Półwyspie Bałkańskim','na Półwyspie Iberyjskim','na Półwyspie Skandynawskim'],'Rzym leży w Italii, czyli na Półwyspie Apenińskim.'),
 O(1,'Kiedy według legendy założono Rzym?','w 753 roku p.n.e.',['w 476 roku n.e.','w 44 roku p.n.e.','w 1 roku n.e.'],'Od 753 roku p.n.e. liczono dzieje Rzymu.'),
 O(1,'Kto według legendy założył Rzym?','bracia Romulus i Remus',['Juliusz Cezar','Oktawian August','Konstantyn Wielki'],'Romulus i Remus byli synami boga wojny Marsa.'),
 O(1,'Kto według legendy uratował Romulusa i Remusa?','wilczyca',['niedźwiedzica','orzeł','koń'],'Później przygarnął ich pasterz. Rzeźba „Wilczyca kapitolińska” pokazuje wilczycę karmiącą bliźnięta.'),
 O(2,'Skąd pochodzi nazwa Rzym?','od imienia założyciela miasta – Romulusa (Roma)',['od nazwy rzeki Tyber','od imienia boga Marsa','od słowa „rzymski chleb”'],'Romulus zabił Remusa w kłótni o granice miasta, a miasto nazwano Roma.'),
 O(2,'Na ilu wzgórzach rozrosło się miasto Rzym?','na siedmiu',['na trzech','na dwunastu','na jednym'],'Jednym z siedmiu wzgórz jest Kapitol, gdzie stała najważniejsza świątynia.'),
 O(2,'Czym był Kapitol?','jednym z siedmiu wzgórz Rzymu, z najważniejszą świątynią',['domem cesarza w Konstantynopolu','areną do walk gladiatorów','nazwą rzymskiej monety'],'Dziś nazwę Kapitol nosi też siedziba parlamentu USA w Waszyngtonie.'),
 Ord(2,'Ułóż wydarzenia z legendy o założeniu Rzymu we właściwej kolejności.',['Bliźnięta zostają wrzucone w koszu do Tybru','Wilczyca ratuje chłopców','Pasterz przygarnia bliźnięta','Romulus i Remus postanawiają założyć miasto','Romulus zabija Remusa, miasto dostaje nazwę Roma'],'Taką kolejność podaje legenda z podręcznika.'),
 O(3,'Z czego zasłynęło państwo rzymskie oprócz podbojów?','z mądrego prawa i budownictwa, np. doskonałych dróg',['z budowy piramid','z wynalezienia pisma klinowego','z demokracji ateńskiej'],'Podręcznik wymienia mądre prawo i budownictwo.'),
 NM(3,()=>({q:'Rzym według legendy założono w 753 roku p.n.e. Ile to wiek?',fields:[F('Wiek założenia Rzymu',8,'w',{unit:'wiek p.n.e.',ph:'np. VIII'})],expl:'753 → 7 + 1 = 8, czyli VIII wiek p.n.e.'}))
],
rzUstr:[
 Ord(1,'Ułóż ustroje Rzymu od najdawniejszego.',['królestwo','republika','cesarstwo'],'Najpierw królestwo, potem republika, a od Oktawiana Augusta cesarstwo.'),
 O(1,'Kto był pierwszym władcą Rzymu?','Romulus',['Juliusz Cezar','Oktawian August','Neptun'],'Po nim panowało jeszcze sześciu królów.'),
 O(1,'Kto był pierwszym rzymskim cesarzem?','Oktawian August',['Juliusz Cezar','Romulus','Konstantyn Wielki'],'Oktawian wygrał wojnę domową po śmierci Cezara i używał tytułu cezar.'),
 O(1,'Republika to ustrój, w którym:','przedstawiciele na najwyższe urzędy są wybierani przez społeczeństwo na określony czas',['rządzi król do śmierci','władzę ma tylko cesarz','rządzą kapłani'],'Definicja ze słowniczka podręcznika.'),
 SQ(2,'Królestwo, republika czy cesarstwo?',USTR,USTRX,4,listExpl),
 O(2,'Kto podejmował najważniejsze decyzje w republice rzymskiej, np. o wojnie i finansach?','senat',['niewolnicy','cesarz','wróżbici'],'O pozostałych sprawach i wyborze urzędników decydowało zgromadzenie ludowe.'),
 O(2,'Kto obradował na zgromadzeniu ludowym?','wszyscy wolni mężczyźni będący obywatelami Rzymu',['tylko senatorowie','tylko niewolnicy','wszystkie kobiety i dzieci'],'Obywatel to człowiek wolny, którego rodzice też byli obywatelami.'),
 O(2,'Kiedy zamordowano Juliusza Cezara?','w 44 roku p.n.e.',['w 753 roku p.n.e.','w 476 roku n.e.','w 313 roku n.e.'],'Zamordowali go zwolennicy republiki, bo zdobył prawie nieograniczoną władzę.'),
 O(2,'Jaki kalendarz wprowadził Juliusz Cezar?','juliański',['gregoriański','egipski','księżycowy'],'Kalendarz nazwano od jego imienia.'),
 O(3,'Jak zdobywano głosy w senacie?','senatorowie stawali po lewej lub prawej stronie linii na podłodze',['rzucali monetą','pisali listy do cesarza','ten, kto krzyczał najgłośniej, wygrywał'],'Niezdecydowanych czasem siłą przeciągano na jedną ze stron.'),
 O(3,'Czym różni się senat w republice rzymskiej od senatu w dzisiejszej Polsce?','w Rzymie senatorami byli mężczyźni z najbogatszych rodów, a w Polsce może kandydować każdy obywatel, który ma 30 lat',['niczym się nie różnią','w Polsce senatorów wybiera król','w Rzymie senatorami mogły być tylko kobiety'],'Senat RP to izba wyższa parlamentu, zasiada w nim 100 senatorów.'),
 O(3,'Jak brzmi polski odpowiednik słowa „republika”?','rzeczpospolita',['królestwo','cesarstwo','senat'],'Oznacza, że władza należy do wszystkich obywateli.'),
 O(3,'Dlaczego Juliusz Cezar miał wrogów wśród zwolenników republiki?','bo zdobył prawie nieograniczoną władzę w państwie',['bo przegrał wszystkie wojny','bo był niewolnikiem','bo zlikwidował kalendarz'],'W 44 roku p.n.e. został zamordowany.')
],
rzImp:[
 O(1,'Prowincja to:','terytorium podbite przez państwo rzymskie, którego mieszkańcy płacili podatki Rzymowi',['dzielnica Rzymu','rzymska świątynia','oddział wojska'],'Np. po zniszczeniu Kartaginy powstała prowincja Afryka.'),
 O(1,'Jak nazywał się główny oddział armii rzymskiej?','legion',['falanga','hoplita','gmina'],'Legion liczył około 5 tysięcy ciężkozbrojnych żołnierzy piechoty, czyli legionistów.'),
 O(1,'W którym wieku Cesarstwo Rzymskie osiągnęło największe rozmiary?','w II wieku n.e.',['w VIII wieku p.n.e.','w V wieku n.e.','w X wieku n.e.'],'Było to najrozleglejsze imperium w dziejach Europy.'),
 O(2,'Z jakim bogatym miastem w północnej Afryce walczyli Rzymianie?','z Kartaginą',['z Atenami','z Babilonem','z Aleksandrią'],'Po trzech wojnach Kartagina została zniszczona.'),
 O(2,'Na jakich kontynentach leżało Cesarstwo Rzymskie w II wieku n.e.?','w Europie, Afryce i Azji',['tylko w Europie','w Europie i Ameryce','w Azji i Australii'],'Rzymianie opanowali całe wybrzeże Morza Śródziemnego.'),
 O(2,'Wokół jakiego morza leżały ziemie imperium?','Morza Śródziemnego',['Morza Bałtyckiego','Morza Północnego','Morza Czarnego'],'Do końca II w. n.e. Rzymianie opanowali całe wybrzeże Morza Śródziemnego.'),
 SQ(2,'Element wyposażenia legionisty: do ochrony czy do walki?',['chronił przed ciosami','służył do walki'],[['hełm',0],['pancerz z metalowych płytek',0],['tarcza z drewna obszyta skórą',0],['oszczep',1],['miecz',1]],4,listExpl),
 O(2,'Do czego służyła katapulta?','do burzenia murów atakowanych miast',['do noszenia wody','do mierzenia czasu','do budowy dróg'],'Była rodzajem machiny oblężniczej.'),
 O(3,'W którym okresie Rzymianie podbili Egipt?','w okresie republiki',['w okresie królestwa','po upadku cesarstwa','w średniowieczu'],'Na mapie podręcznika Egipt jest wśród obszarów zdobytych w okresie republiki.'),
 D(3,()=>{const x=P([['Hiszpania','Hiszpania'],['Italia','Włochy'],['Brytania','Wielka Brytania'],['Galia','Francja'],['Macedonia','Macedonia Północna']]);return{q:`Jak nazywa się dziś państwo, które leży na terenie rzymskiej prowincji <b>${x[0]}</b>?`,ok:x[1],bad:pickN(['Hiszpania','Włochy','Wielka Brytania','Francja','Macedonia Północna','Polska','Egipt'].filter(v=>v!==x[1]),3),expl:`Prowincja ${x[0]} leżała na terenie dzisiejszego państwa: ${x[1]}.`}}),
 O(3,'Na czym polegała przewaga armii rzymskiej?','na wyszkoleniu i doskonałym uzbrojeniu legionistów',['na liczbie słoni','tylko na liczbie żołnierzy','na tym, że walczyli w nocy'],'Podręcznik: o skuteczności decydowało wyszkolenie i uzbrojenie.')
],
rzUpad:[
 O(1,'Kogo Rzymianie nazywali barbarzyńcą?','przedstawiciela innej cywilizacji',['rzymskiego senatora','gladiatora','kupca z Rzymu'],'Ziemie imperium najeżdżały plemiona barbarzyńców, głównie Germanów.'),
 O(1,'Kiedy upadło cesarstwo zachodniorzymskie?','w 476 roku n.e.',['w 753 roku p.n.e.','w 395 roku n.e.','w 313 roku n.e.'],'Barbarzyński wódz pozbawił władzy ostatniego cesarza Rzymu.'),
 O(1,'Upadek cesarstwa zachodniorzymskiego w 476 roku uznaje się za symboliczny koniec:','starożytności',['średniowiecza','nowożytności','prehistorii'],'Po starożytności zaczyna się średniowiecze.'),
 SQ(2,'Która przyczyna kryzysu Cesarstwa Rzymskiego?',['najazdy barbarzyńców','kryzys gospodarczy','rywalizacja o władzę'],[['Germanie plądrowali ziemie i niszczyli miasta.',0],['Plemiona z terenów Niemiec i Belgii napadały na imperium.',0],['Wojny wymagały pieniędzy, więc rosły podatki.',1],['Wysokie podatki prowadziły do buntów mieszkańców.',1],['Dowódcy z legionami walczyli o władzę.',2],['Dochodziło do wojen domowych i zabójstw cesarzy.',2]],3,listExpl),
 O(2,'Co stało się w 395 roku n.e.?','cesarstwo zostało podzielone na dwie części',['założono Rzym','wydano edykt mediolański','zginął Juliusz Cezar'],'Powstało cesarstwo zachodniorzymskie i wschodniorzymskie.'),
 SQ(2,'Która stolica?',['Rzym','Konstantynopol'],[['stolica cesarstwa zachodniorzymskiego',0],['miasto zdobyte przez Wandalów w 455 roku',0],['stolica cesarstwa wschodniorzymskiego',1]],3,listExpl),
 O(2,'Skąd się wzięło słowo „wandalizm”?','od plemienia Wandalów, które w 455 roku złupiło i niszczyło Rzym',['od imienia cesarza','od nazwy rzymskiej monety','od łacińskiego słowa „wanna”'],'Wandalizm to bezmyślne niszczenie cudzej własności.'),
 O(2,'W którym wieku upadł Rzym (476 rok)?','V',['IV','VI','XV'],'476 → 4 + 1 = 5, czyli V wiek.'),
 O(3,'Dlaczego wojny prowadzone przez Cesarstwo Rzymskie były przyczyną jego kryzysu?','bo wymagały pieniędzy, a rosnące podatki prowadziły do buntów',['bo cesarstwo zawsze przegrywało','bo legioniści nie umieli walczyć','bo wojny zakazał senat'],'Koszty wojen ponosiło społeczeństwo.'),
 O(3,'Jakie były skutki upadku cesarstwa zachodniorzymskiego?','symboliczny koniec starożytności i upadek znaczenia Rzymu',['początek republiki rzymskiej','założenie Rzymu','wynalezienie pisma'],'Tak podaje schemat przyczyn i skutków z podręcznika.'),
 NM(3,()=>({q:'Policz lata (pamiętaj o braku roku zerowego).',fields:[F('Ile lat minęło od założenia Rzymu (753 p.n.e.) do upadku cesarstwa zachodniorzymskiego (476 n.e.)?',1228,'n',{unit:'lat'}),F('Ile lat minęło od podziału cesarstwa (395) do jego upadku na zachodzie (476)?',81,'n',{unit:'lat'})],expl:'753 + 476 − 1 = 1228. 476 − 395 = 81.'})),
 O(3,'Ilu cesarzy rządziło jednocześnie po podziale imperium w 395 roku?','czterech (po dwóch w każdej połowie)',['jeden','dwóch','dwunastu'],'Każdą połową rządziło dwóch cesarzy, razem aż czterech.')
],
rzLeg:[
 O(1,'Na wojskach jakiego ludu wzorowano rzymskie oddziały?','Greków',['Egipcjan','Germanów','Wandalów'],'Greków uważano za najlepszych wojowników.'),
 O(1,'Ile mniej więcej ważył cały ekwipunek legionisty?','około 35 kilogramów',['około 3 kilogramów','około 100 kilogramów','około 1 kilograma'],'Legionista niósł też jedzenie na kilka dni.'),
 O(1,'Jak nazywała się formacja, w której żołnierze tworzyli skorupę z tarcz?','żółw (testudo)',['jeż','orzeł','wilczyca'],'Testudo po łacinie znaczy „żółw”.'),
 O(1,'Co było najważniejszym symbolem legionu?','sztandar ze złotym orłem',['złoty wieniec laurowy','zielona flaga z rybą','trójząb Neptuna'],'Utratę sztandaru uważano za hańbę.'),
 Ord(2,'Ułóż oddziały armii rzymskiej od największego do najmniejszego.',['legion','kohorta','manipuł','centuria'],'Legion = 10 kohort, kohorta = 3 manipuły, manipuł = 2 centurie.'),
 NM(2,()=>({q:'Uzupełnij, z czego składał się legion.',fields:[F('1 legion = ile kohort?',10,'n'),F('1 kohorta = ile manipułów?',3,'n'),F('1 manipuł = ile centurii?',2,'n')],expl:'Legion: 10 kohort, 30 manipułów, 60 centurii.'})),
 O(2,'Co oznaczał skrót S.P.Q.R.?','senat i lud rzymski',['siedem wzgórz Rzymu','stolica prowincji','straż pałacowa'],'Przypominał legionistom, w czyim imieniu walczą.'),
 O(2,'Czyim atrybutem był orzeł na sztandarze legionu?','boga Jowisza',['bogini Junony','boga Neptuna','cesarza Konstantyna'],'Orzeł był atrybutem Jowisza.'),
 O(2,'Czym była kara dziesiątkowania?','co dziesiąty żołnierz z oddziału, który złamał przepisy lub uciekł, był karany śmiercią',['co dziesiąty żołnierz dostawał nagrodę','żołnierze płacili dziesięć monet','oddział maszerował dziesięć dni bez jedzenia'],'Legioniści wspólnie zwyciężali i wspólnie ponosili kary.'),
 O(2,'Co robili legioniści w czasie pokoju?','budowali drogi, mosty i akwedukty',['odpoczywali w termach przez cały rok','zostawali niewolnikami','pisali kroniki'],'Wiele miast, np. Wiedeń, powstało w miejscu rzymskich obozów.'),
 O(3,'Dlaczego formację nazwano „żółwiem”?','bo żołnierze z tarczami z przodu i nad głowami przypominali pancernego żółwia',['bo maszerowali bardzo powoli','bo malowali tarcze na zielono','bo jedli żółwie'],'Skorupa z tarcz była bardzo wytrzymała.'),
 O(3,'Jak nazywały się krótkie oszczepy, które przebijały tarcze wrogów?','pilum',['testudo','legio','denar'],'Rzucano je z pierwszego szeregu przed atakiem.'),
 O(3,'Co robili rzymscy dowódcy przed bitwą?','wysyłali zwiadowców i badali teren',['zawsze atakowali od razu','wysyłali listy do Greków','czekali na deszcz'],'Dobierali strategię do warunków, czasem udawali odwrót.'),
 D(3,()=>{const n=P([6,10,3,9,12,4]);return{q:`Na sztandarze legionu jest napis <b>LEGIO ${toRoman(n)}</b>. Który to legion?`,ok:String(n),bad:near(n),expl:`${toRoman(n)} = ${n}.`}})
],
rzSpol:[
 O(1,'Na jakie trzy grupy dzieliło się społeczeństwo rzymskie?','patrycjuszy, plebejuszy i niewolników',['faraonów, kapłanów i chłopów','obywateli, metojków i niewolników','królów, rycerzy i chłopów'],'Patrycjusze i plebejusze byli wolni i byli obywatelami.'),
 SQ(1,'Patrycjusze, plebejusze czy niewolnicy?',GRP,GRPX,3,listExpl),
 SQ(2,'Patrycjusze, plebejusze czy niewolnicy?',GRP,GRPX,5,listExpl),
 O(2,'Ilu ludzi mieszkało w Rzymie w czasach Juliusza Cezara?','około miliona',['około tysiąca','około 20 tysięcy','około 100 milionów'],'Rzym był wtedy największym miastem na świecie.'),
 O(2,'W czym mieszkali plebejusze w miastach?','w piętrowych kamienicach',['w willach z wewnętrznymi podwórzami','w namiotach','w piramidach'],'Bogatsi mieszkali na niższych piętrach, najbiedniejsi na poddaszach lub pod schodami.'),
 O(2,'Czym jest uczta?','wystawnym przyjęciem',['walką gladiatorów','zgromadzeniem ludowym','rodzajem kary'],'Patrycjusze jedli zwykle w pozycji półleżącej.'),
 SQ(3,'Patrycjusze, plebejusze czy niewolnicy?',GRP,GRPX,7,listExpl),
 O(3,'Co według Seneki groziło niewolnikom, którzy podczas uczty kichnęli albo zakaszlali?','kara chłosty',['nagroda','wolność','udział w uczcie'],'Seneka opisał, jak źle patrycjusze traktowali niewolników.'),
 O(3,'Kim był Seneka?','rzymskim filozofem',['cesarzem','gladiatorem','bogiem wojny'],'Pisał „Listy moralne do Lucyliusza”.')
],
rzMiasto:[
 O(1,'Dlaczego Rzym nazywano Wiecznym Miastem?','mieszkańcy wierzyli, że będzie trwać zawsze',['bo miał wieczny ogień','bo nigdy nie padał tam deszcz','bo założył go bóg'],'Rzymianie byli dumni ze swojego miasta.'),
 O(1,'Czym było Forum Romanum?','głównym placem Rzymu',['areną dla gladiatorów','łaźnią publiczną','torem dla rydwanów'],'Były tam świątynie i siedziba senatu; handlowano, modlono się i rozmawiano o polityce.'),
 O(1,'Czym były termy?','publicznymi łaźniami',['świątyniami','targowiskami','koszarami'],'Wstęp był bezpłatny; można było się wykąpać, spotkać z przyjaciółmi i uprawiać sport.'),
 SQ(2,'Które miejsce w Rzymie?',['Koloseum','Circus Maximus','Forum Romanum','termy'],[['walki gladiatorów',0],['amfiteatr na 50 tysięcy widzów',0],['wyścigi rydwanów',1],['arena długa na około 600 metrów',1],['siedziba senatu i świątynie',2],['handel i rozmowy o polityce',2],['kąpiele i spotkania z przyjaciółmi',3],['bezpłatne łaźnie',3]],4,listExpl),
 O(2,'Kim byli gladiatorzy?','jeńcami, niewolnikami lub skazańcami, którzy walczyli na arenie na śmierć i życie',['senatorami','kapłanami Jowisza','kupcami z prowincji'],'Najważniejsze walki odbywały się w Koloseum.'),
 O(2,'Czym był łuk triumfalny?','ozdobną bramą, przez którą zwycięski wódz przejeżdżał na czele wojsk',['bronią legionisty','częścią akweduktu','instrumentem muzycznym'],'Triumfy wodzów i cesarzy po zwycięskich wojnach były ważnym wydarzeniem.'),
 NM(2,()=>({q:'Rozrywki w Rzymie – podaj liczby z podręcznika.',fields:[F('Ilu widzów mieściło Koloseum?',50000,'n',{unit:'widzów'}),F('Ilu ludzi mogło oglądać wyścigi w Circus Maximus?',250000,'n',{unit:'ludzi'})],expl:'Koloseum – nawet 50 tysięcy widzów, Circus Maximus – nawet 250 tysięcy.'})),
 O(2,'W którym wieku powstało Koloseum?','w I wieku n.e.',['w VIII wieku p.n.e.','w V wieku n.e.','w XV wieku'],'Stoi w Rzymie do dziś.'),
 O(3,'Jakie najmniejsze państwo świata leży w Rzymie?','Watykan',['Monako','Malta','San Marino'],'Współczesny Rzym jest stolicą Włoch.'),
 O(3,'Ilu mieszkańców ma dziś Rzym?','ponad 4 miliony – cztery razy więcej niż na początku naszej ery',['około tysiąca','tyle samo co w starożytności','około 50 tysięcy'],'Co roku przyjeżdżają tam dziesiątki milionów turystów.'),
 O(3,'Do czego dziś służą Koloseum i Forum Romanum?','są atrakcjami turystycznymi',['odbywają się tam walki gladiatorów','obraduje tam rzymski senat','mieszkają tam patrycjusze'],'Nie pełnią już takich funkcji jak w starożytności.')
],
rzBog:[
 O(1,'W ilu bogów wierzyli Rzymianie?','w wielu bogów',['w jednego Boga','nie wierzyli w żadnych bogów','w dwóch bogów'],'Tak jak większość ludów starożytnych.'),
 D(1,()=>{const g=P(GODS);return{q:`Kim był w wierzeniach Rzymian bóg lub bogini <b>${g[0]}</b>?`,ok:g[1],bad:GODS.filter(x=>x!==g).map(x=>x[1]).slice(0,3),expl:`${g[0]} – ${g[1]}.`}}),
 D(2,()=>{const g=P(GODS);return{q:`Który bóg lub bogini: <b>${g[1]}</b>?`,ok:g[0],bad:GODS.filter(x=>x!==g).map(x=>x[0]).slice(0,3),expl:`${g[0]} – ${g[1]}.`}}),
 O(2,'Która religia najsilniej wpłynęła na wierzenia Rzymian?','religia grecka',['religia egipska','judaizm','religia Sumerów'],'Rzymianie wyobrażali sobie bogów podobnie jak Grecy.'),
 O(2,'Na podstawie czego wróżbici przepowiadali przyszłość?','lotu ptaków, odgłosów zwierząt lub snów',['tylko gwiazd','monet','pogody w Grecji'],'Rzymianie przypisywali wróżbom duże znaczenie.'),
 O(2,'Co Rzymianie czcili na początku?','słońce, księżyc i siły przyrody',['tylko cesarza','jednego Boga','faraona'],'Wierzyli też, że czuwają nad nimi duchy przodków.'),
 O(3,'Skąd się wzięły nazwy niektórych planet, np. Mars, Jowisz, Neptun?','od imion rzymskich bogów',['od imion cesarzy','od nazw miast','od nazw rzek'],'Planety znane w starożytności Rzymianie nazwali tak jak swoich bogów.'),
 O(3,'W czym religia Rzymian przypominała wierzenia Greków?','Rzymianie też wierzyli w wielu bogów i wyobrażali ich podobnie',['wierzyli w jednego Boga','nie mieli świątyń','czcili faraona'],'Rzymianie przejmowali wierzenia podbitych ludów, najbardziej grecką religię.'),
 SQ(3,'Rzymski bóg czy grecki bóg?',['rzymski','grecki'],[['Jowisz',0],['Neptun',0],['Minerwa',0],['Zeus',1],['Posejdon',1],['Ares',1]],4,(ch,c)=>listExpl(ch,c)+' Zeus odpowiada Jowiszowi, Posejdon – Neptunowi, Ares – Marsowi.')
],
rzRoman:[
 O(1,'Czym była romanizacja?','przyjmowaniem języka, obyczajów i kultury rzymskiej przez mieszkańców cesarstwa',['budową rzymskich dróg','wojną z barbarzyńcami','nauką greckiego'],'Mieszkańcy prowincji upodobnili się do Rzymian.'),
 O(1,'Jakim językiem posługiwali się Rzymianie?','łaciną',['greką','hieroglifami','germańskim'],'Łacina stała się wspólnym językiem różnych ludów.'),
 D(1,()=>{const ok=P(['włoski','hiszpański','francuski','portugalski']);return{q:'Który z tych języków jest językiem romańskim (wywodzi się z łaciny)?',ok,bad:['polski','niemiecki','angielski'],expl:'Języki romańskie to m.in. włoski, hiszpański, portugalski i francuski.'}}),
 SQ(2,'Język romański czy nie?',['romański','nie romański'],[['włoski',0],['hiszpański',0],['francuski',0],['portugalski',0],['polski',1],['niemiecki',1],['angielski',1]],5,listExpl),
 O(2,'Jak po łacinie brzmi słowo „matka”?','mater',['madre','mère','mama'],'Po włosku, hiszpańsku i portugalsku madre, po francusku mère.'),
 O(2,'Które z tych polskich słów pochodzi z łaciny?','lekcja',['chleb','dom','woda'],'Z łaciny pochodzą m.in. lekcja, tablica, komputer i wakacje.'),
 O(2,'Ile liter miał pierwotnie alfabet łaciński?','23',['33','10','50'],'Później dodawano kolejne, np. polskie ą, ę, ł.'),
 O(3,'Dlaczego znajomość łaciny ułatwia naukę języków romańskich?','bo wiele słów w tych językach brzmi podobnie jak łacińskie pierwowzory',['bo łacina to język angielski','bo języki romańskie nie mają słów','bo Rzymianie wymyślili alfabet polski'],'Przykład: mater → madre, mère.'),
 O(3,'Jakie były skutki romanizacji?','mieszkańcy prowincji używali łaciny, przyjmowali rzymskie obyczaje, broń, ubiory i ozdoby',['wszyscy mieszkańcy prowincji opuścili swoje domy','zakazano używania łaciny','Rzymianie zaczęli mówić po germańsku'],'Skutki romanizacji widać do dziś.'),
 O(3,'Na jakim obiekcie z Rzymu wzorowano amfiteatr w Al-Dżamm w Tunezji?','na Koloseum',['na Forum Romanum','na Wale Hadriana','na Partenonie'],'To przykład budowli z prowincji wzorowanej na rzymskiej.')
],
rzPrawo:[
 O(1,'Jak nazywał się zbiór przepisów spisany przez Rzymian w V wieku p.n.e.?','prawo XII tablic',['kodeks Hammurabiego','Dekalog','edykt mediolański'],'Przepisy wyryto na dwunastu tablicach i ustawiono na Forum Romanum.'),
 O(1,'Gdzie ustawiono tablice z prawem?','na Forum Romanum',['w Koloseum','w Konstantynopolu','w termach'],'Dzięki temu każdy obywatel mógł poznać prawo.'),
 O(2,'Dlaczego prawo rzymskie zostało spisane na tablicach?','bo przepisów było tak dużo, że nie dało się ich zapamiętać',['bo nie było papieru','bo cesarz lubił kamienie','bo kazali tak Grecy'],'Wcześniej zasady nie były spisywane.'),
 O(2,'Która zasada przetrwała z prawa rzymskiego do dziś?','„Umów należy dotrzymywać”',['„Oko za oko, ząb za ząb”','„Silniejszy ma zawsze rację”','„Prawo działa tylko w Rzymie”'],'Przetrwała też zasada „Prawo nie działa wstecz”.'),
 O(2,'Kto dziś musi poznać prawo rzymskie na studiach?','każdy przyszły prawnik',['każdy lekarz','tylko archeolodzy','nikt'],'Prawo rzymskie stało się podstawą prawa w wielu państwach, także w Polsce.'),
 O(3,'W jakim przypadku według prawa XII tablic Rzymianin mógł popaść w niewolę?','gdy nie spłacił długu w ciągu 30 dni',['gdy kupił konia','gdy poszedł do term','gdy wyjechał z Rzymu'],'Tablica III: po 30 dniach można było przymusowo zniewolić dłużnika.'),
 O(3,'Czego zakazywała Tablica XI?','małżeństw między patrycjuszami a plebejuszami',['jedzenia na ucztach','budowania dróg','posiadania niewolników'],'To przykład przepisu, który dziś uznalibyśmy za niesprawiedliwy.'),
 O(3,'Jakie kary przewidywało prawo XII tablic za złamanie kości człowiekowi wolnemu?','300 monet (a niewolnikowi – 150)',['nic','10 monet','wygnanie z Rzymu na zawsze'],'Za kość niewolnika płacono mniej – niewolnicy mieli mniej praw.')
],
rzSlady:[
 O(1,'Co oznacza powiedzenie „Wszystkie drogi prowadzą do Rzymu”?','najważniejsze rzymskie drogi zbiegały się w stolicy państwa',['że Rzym jest na końcu świata','że w Rzymie nie było dróg','że każdy musi mieszkać w Rzymie'],'Sieć dróg liczyła tysiące kilometrów.'),
 O(1,'Do czego służyły akwedukty?','doprowadzały wodę z górskich źródeł do miast',['do walk gladiatorów','do obrony granic','do wyścigów rydwanów'],'Akwedukt Pont du Gard we Francji jest jednym z największych zachowanych.'),
 O(1,'Co wskazywały kamienie milowe?','odległość od Rzymu',['godzinę','granicę prowincji','drogę do świątyni'],'Stały przy rzymskich drogach.'),
 SQ(2,'Który zabytek?',['Wał Hadriana','Faktoria w Pruszczu Gdańskim','Pont du Gard'],[['fortyfikacja w Brytanii z II wieku n.e.',0],['bronił granicy przed plemionami ze Szkocji',0],['osada przy szlaku bursztynowym',1],['zrekonstruowana osada w Polsce',1],['akwedukt z I wieku p.n.e.',2],['ma prawie 50 metrów wysokości',2]],4,listExpl),
 O(2,'Dlaczego rzymscy kupcy przybywali na ziemie dzisiejszej Polski?','żeby kupować bursztyn',['żeby kupować złoto','żeby budować piramidy','żeby szukać niewolników do Koloseum'],'Przez nasze ziemie biegł szlak bursztynowy.'),
 O(2,'Co umożliwiały rzymskie drogi?','szybkie przemieszczanie się armii i przewożenie towarów',['tylko spacery cesarza','wyścigi rydwanów','obronę przed powodzią'],'Ułatwiały też tłumienie buntów w prowincjach.'),
 O(2,'Co zniszczyło Pompeje w 79 roku n.e.?','wybuch wulkanu Wezuwiusz',['najazd Wandalów','trzęsienie ziemi w Grecji','powódź na Tybrze'],'Miasto pokryła kilkumetrowa warstwa pyłu i lawy.'),
 O(3,'Dlaczego zabytki Pompejów zachowały się do dziś?','gorący popiół doskonale zakonserwował budowle, przedmioty i ciała',['bo Rzymianie je odbudowali','bo zbudowano je z żelaza','bo nikt tam nie mieszkał'],'Pompeje odkryto dopiero w połowie XVIII wieku.'),
 NM(3,()=>({q:'Wał Hadriana – podaj liczby z podręcznika.',fields:[F('Długość wału',117,'n',{unit:'km'}),F('Wysokość wału (w metrach)',5,'n')],expl:'Wał miał 117 km długości i 5 m wysokości.'})),
 O(3,'Ile państw leży dziś na ziemiach dawnego Cesarstwa Rzymskiego?','ponad dwadzieścia',['jedno','pięć','ponad sto'],'Leżą w Europie, północnej Afryce i na Bliskim Wschodzie.'),
 Ord(3,'Ułóż etapy budowy rzymskiej drogi.',['usunięcie warstwy ziemi','układanie kamieni różnej wielkości','dosypywanie żwiru i ostatniej warstwy'],'Robotnicy najpierw usuwali ziemię, potem układali warstwami kamienie i żwir.')
],
chrPocz:[
 O(1,'Kto zamieszkiwał Palestynę?','Żydzi',['Grecy','Germanie','Egipcjanie'],'Ich religią był judaizm.'),
 O(1,'Monoteizm to wiara w:','jednego Boga',['wielu bogów','siły przyrody','cesarza'],'Żydzi nazywali Boga Jahwe. Wiara w wielu bogów to politeizm.'),
 O(1,'Kim byli apostołowie?','uczniami Jezusa z Nazaretu, którzy upowszechniali jego nauki',['rzymskimi senatorami','gladiatorami','żydowskimi królami'],'Jezus wraz z apostołami przemierzał Palestynę.'),
 O(1,'Czym jest Dekalog?','dziesięcioma przykazaniami Bożymi',['zbiorem praw rzymskich','listą cesarzy','rodzajem świątyni'],'Obowiązują wyznawców judaizmu i chrześcijaństwa.'),
 O(2,'Kiedy Jezus z Nazaretu rozpoczął nauczanie?','około 30 roku n.e.',['w 753 roku p.n.e.','w 313 roku n.e.','w 476 roku n.e.'],'Trzy lata później został skazany na ukrzyżowanie.'),
 O(2,'W którym roku ukrzyżowano Jezusa?','33 n.e.',['30 p.n.e.','313 n.e.','44 p.n.e.'],'Został oskarżony przed władzami rzymskimi.'),
 O(2,'Co głosił Jezus oprócz wypełniania Dekalogu?','że najważniejsza jest miłość do Boga i bliźnich',['że trzeba czcić cesarza jak boga','że należy budować piramidy','że najważniejsze jest bogactwo'],'Obiecywał też zbawienie tym, którzy uwierzą.'),
 O(2,'Kiedy Rzymianie podbili Palestynę?','w I wieku p.n.e.',['w VIII wieku p.n.e.','w V wieku n.e.','w X wieku n.e.'],'Palestyna była jedną z prowincji imperium.'),
 SQ(3,'Judaizm czy wierzenia Rzymian?',['judaizm','wierzenia Rzymian'],[['wiara w jednego Boga Jahwe',0],['monoteizm',0],['oczekiwanie na Mesjasza',0],['wiara w wielu bogów',1],['politeizm',1],['Jowisz władcą bogów',1]],4,listExpl),
 O(3,'Co stało się podstawą nowej religii – chrześcijaństwa?','wiara w pokonanie śmierci przez Jezusa (zmartwychwstanie)',['zbiór praw XII tablic','wiara w bogów greckich','edykt mediolański'],'Apostołowie ogłosili, że ich mistrz zmartwychwstał.'),
 O(3,'Dlaczego chrześcijanie nazywają wyznawców judaizmu „starszymi braćmi w wierze”?','bo chrześcijaństwo wyrosło z judaizmu i obie religie wierzą w jednego Boga',['bo Żydzi byli starsi od Rzymian','bo tak nakazał cesarz','bo obie religie czczą Jowisza'],'Jezus i apostołowie byli Żydami, a Dekalog obowiązuje obie religie.')
],
chrRozw:[
 O(1,'Kto odbył najwięcej podróży, głosząc chrześcijaństwo?','Paweł z Tarsu',['Juliusz Cezar','Romulus','Konstantyn Wielki'],'Początkowo prześladował chrześcijan, ale się nawrócił.'),
 O(1,'Jak nazywano pierwsze wspólnoty chrześcijan?','gminy',['legiony','prowincje','termy'],'Na czele każdej gminy stał biskup.'),
 O(1,'Kto według tradycji był pierwszym biskupem Rzymu?','apostoł Piotr',['Paweł z Tarsu','Oktawian August','Seneka'],'Chrześcijaństwo szybko dotarło do stolicy imperium.'),
 O(1,'Jaki znak był symbolem chrześcijan w czasach prześladowań?','ryba',['orzeł','wilczyca','trójząb'],'Po grecku „ryba” składa się z pierwszych liter słów: Jezus Chrystus Boga Syn Zbawiciel.'),
 O(2,'Kim byli pierwsi chrześcijanie w Rzymie?','głównie niewolnicy i plebejusze',['tylko cesarze','tylko senatorowie','legioniści z Germanii'],'Jezus głosił, że wszyscy są równi przed Bogiem.'),
 O(2,'Dlaczego Rzymianie prześladowali chrześcijan?','bo chrześcijanie nie oddawali boskiej czci cesarzom i bano się gniewu bogów',['bo chrześcijanie nie płacili za termy','bo chrześcijanie budowali drogi','bo chrześcijanie mówili po grecku'],'Rzymianie bali się, że doprowadzi to do upadku państwa.'),
 O(2,'Gdzie spotykali się chrześcijanie w czasach prześladowań?','w katakumbach, czyli podziemnych korytarzach',['w Koloseum','w senacie','w willach patrycjuszy'],'W katakumbach chowano też zmarłych.'),
 O(2,'Kto wydał edykt mediolański i kiedy?','cesarz Konstantyn Wielki w 313 roku',['Juliusz Cezar w 44 roku p.n.e.','Oktawian August w 1 roku n.e.','Romulus w 753 roku p.n.e.'],'Edykt zapewnił wolność religijną.'),
 O(2,'Wolność religijna to:','swoboda wyznawania dowolnej religii i prawo do zmiany wiary',['obowiązek czczenia cesarza','zakaz wszystkich religii','wiara w wielu bogów'],'Definicja ze słowniczka.'),
 SQ(3,'Edykt mediolański: przyczyna, wydarzenie czy skutek?',['przyczyna','wydarzenie','skutek'],[['wzrost znaczenia chrześcijaństwa w cesarstwie',0],['Konstantyn Wielki wydaje edykt w 313 roku',1],['koniec prześladowań chrześcijan',2],['rozwój chrześcijaństwa',2]],4,listExpl),
 O(3,'Kiedy chrześcijaństwo stało się jedyną religią uznawaną w Cesarstwie Rzymskim?','pod koniec IV wieku',['w I wieku p.n.e.','w X wieku','w XV wieku'],'Po edykcie chrześcijanami zostawali coraz częściej patrycjusze, a nawet cesarze.'),
 O(3,'Kiedy chrześcijaństwo dotarło na ziemie dzisiejszej Polski?','w X wieku',['w I wieku','w 313 roku','w XVIII wieku'],'Dowiesz się o tym w klasie 5.'),
 O(3,'Dlaczego pierwsze gminy chrześcijańskie powstawały głównie w miastach portowych?','bo apostołowie podróżowali po Morzu Śródziemnym i tam spotykali wielu ludzi',['bo w miastach portowych nie było Rzymian','bo chrześcijanie byli rybakami','bo cesarz tak nakazał'],'Pierwsze gminy powstawały nad Morzem Śródziemnym, a w I wieku n.e. także w Rzymie.'),
 NM(3,()=>({q:'Policz lata.',fields:[F('Ile lat minęło od ukrzyżowania Jezusa (33) do edyktu mediolańskiego (313)?',280,'n',{unit:'lat'}),F('W którym wieku wydano edykt mediolański?',4,'w',{unit:'wiek',ph:'np. IV'})],expl:'313 − 33 = 280 (prawie trzy wieki). 313 → 3 + 1 = IV wiek.'}))
],
sprR5:[
 SQ(1,'Który etap dziejów Rzymu? (wieki na osi czasu)',USTR,[['VIII–VI wiek p.n.e.',0],['V–I wiek p.n.e.',1],['I–V wiek n.e.',2]],3,'Królestwo – VIII–VI w. p.n.e., republika – V–I w. p.n.e., cesarstwo – I–V w. n.e.'),
 O(1,'Żołnierze ciężkozbrojnej piechoty w armii starożytnego Rzymu to:','legioniści',['hoplici','senatorowie','gladiatorzy'],'Hoplici to żołnierze greccy.'),
 D(1,()=>{const p=P(RZDATE);return{q:`Co wydarzyło się w <b>${p[0]}</b>?`,ok:p[1],bad:pickN(RZDATE.filter(x=>x!==p).map(x=>x[1]),3),expl:`${p[0]}: ${p[1]}.`}}),
 D(2,()=>{const p=P(RZDATE);return{q:`Kiedy: <b>${p[1]}</b>?`,ok:p[0],bad:pickN(RZDATE.filter(x=>x!==p).map(x=>x[0]),3),expl:`${p[1][0].toUpperCase()+p[1].slice(1)}: ${p[0]}.`}}),
 OrdD(2,'Ułóż wydarzenia z dziejów Rzymu chronologicznie.',()=>{const e=pickN(RZEV,4).sort((a,b)=>(a.bc?-a.y:a.y)-(b.bc?-b.y:b.y));return{steps:e.map(x=>`${x.t} (${x.y} ${x.bc?'p.n.e.':'n.e.'})`),expl:'Pamiętaj: w p.n.e. większa liczba oznacza wcześniejszy rok.'}}),
 SQ(2,'Kto to mówi? (zadanie 6 ze s. 145)',['Paweł z Tarsu','Juliusz Cezar'],[['W I wieku n.e. nawróciłem się na chrześcijaństwo.',0],['Głosiłem nauki Chrystusa podczas podróży po imperium.',0],['Wprowadziłem w Rzymie nowy kalendarz.',1],['Zginąłem z rąk spiskowców w 44 roku p.n.e.',1]],4,listExpl),
 SQ(2,'Który zabytek i jaka funkcja? (zadania 5 i 8)',['łuk triumfalny','amfiteatr (Koloseum)','akwedukt'],[['brama, przez którą wjeżdżał zwycięski wódz',0],['Łuk Konstantyna Wielkiego',0],['walki gladiatorów',1],['widownia na 50 tysięcy osób',1],['doprowadzał wodę z gór do miasta',2],['Pont du Gard',2]],5,listExpl),
 SQ(3,'Która grupa społeczna? (zadanie 7)',GRP,[['Zajmowali się rolnictwem, rzemiosłem i handlem. Byli wolni.',1],['Mieli prawo uczestniczyć w zgromadzeniu ludowym.',1],['Należeli do właściciela i nie decydowali o swoim losie.',2],['Byli członkami najbogatszych rodów i sprawowali najważniejsze urzędy.',0]],4,listExpl),
 D(3,()=>{const e=P(RZEV);const c=cent(e.y);return{q:`W którym wieku: <b>${e.t} (${e.y} ${e.bc?'p.n.e.':'n.e.'})</b>?`,ok:toRoman(c)+(e.bc?' p.n.e.':''),bad:wnear(c,!!e.bc),expl:`${e.y} → ${Math.floor(e.y/100)} + 1 = ${c}, czyli ${toRoman(c)} wiek${e.bc?' p.n.e.':''}.`}}),
 O(3,'Które dwie przyczyny upadku cesarstwa zachodniorzymskiego podaje podręcznik?','najazdy barbarzyńców i rywalizacja o władzę cesarską',['wybuch Wezuwiusza i powódź','wynalezienie druku i odkrycie Ameryki','budowa Koloseum i term'],'Do tego dochodził kryzys gospodarczy.')
]
};

TOPICS.push(...TOPICS_R2);Object.assign(CHAPTERS,CH_R2);Object.assign(B,B_R2);
TOPICS.push(...TOPICS_R3);Object.assign(CHAPTERS,CH_R3);Object.assign(B,B_R3);
TOPICS.push(...TOPICS_R4);Object.assign(CHAPTERS,CH_R4);Object.assign(B,B_R4);
TOPICS.push(...TOPICS_R5);Object.assign(CHAPTERS,CH_R5);Object.assign(B,B_R5);
for(const t of TOPICS)T[t.id]=t;
export default {TOPICS,T,CHAPTERS,B};
