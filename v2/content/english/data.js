import {R,P,shuffle,pickN,D,SQ,Ord,NM,F,listExpl} from '../../src/core/kit';
/* Angielski kl. 4 – podręcznik Unit 0–8 (str. 4–124). Dane: TOPICS = umiejętności (ch = numer lekcji = Unit+1), CHAPTERS = unity, B = generatory.
   Przeniesione z pliku „Angielski Franka” (2026-11-28). Typy „write” → pole tekstowe (num/t), „build” → ułóż wyrazy (order). */
const uniq=a=>[...new Set(a)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const V=s=>s.split(';').map(p=>p.split('='));
const TTS=false;const say=()=>'';
/* jednokrotny wybór: maks. 3 błędne odpowiedzi, bez powtórek */
const DX=(l,fn)=>D(l,()=>{const o=fn();return{q:o.q,ok:o.ok,bad:pickN(uniq(o.bad).filter(x=>x!==o.ok),3),expl:o.expl,hint:o.hint}});
const G=(l,list,expl)=>DX(l,()=>{const x=P(list);return{q:x[0].replace('___','<span class="gap">___</span>'),ok:x[1],bad:x[2],expl:x[3]||expl||`Poprawnie: <b>${x[0].replace('___',x[1])}</b>`}});
/* wpisywanie: ok = jedna odpowiedź albo lista dopuszczalnych */
const W=(l,fn)=>NM(l,()=>{const o=fn();const ok=[].concat(o.ok);return{q:o.q,fields:[F('odpowiedź',ok[0],'t',{alts:ok.slice(1),ph:'wpisz po angielsku'})],expl:o.expl,hint:o.hint}});
const GW=(l,list)=>W(l,()=>{const x=P(list);return{q:x[0].replace('___','<span class="gap">___</span>'),ok:x[1],expl:`Poprawnie: <b>${x[0].replace('___',[].concat(x[1])[0])}</b>`}});
/* zdanie z rozsypanych wyrazów – powtarzające się wyrazy łączymy z następnym, żeby kolejność była jednoznaczna */
function chunks(s){let w=s.split(' ');for(let g=0;g<20;g++){const i=w.findIndex((x,k)=>w.indexOf(x)!==k);if(i<0)break;const j=w.indexOf(w[i]);if(j+1<w.length)w.splice(j,2,w[j]+' '+w[j+1]);else w.splice(j-1,2,w[j-1]+' '+w[j])}return w}
const BL=(l,list,q)=>({l,f:()=>{const x=P(list);return Ord(l,`${q||'Ułóż zdanie z wyrazów (dotykaj po kolei).'}<br><span class="pl">${x[1]}</span>`,chunks(x[0]),`Poprawnie: <b>${esc(x[0])}</b>`).f()}});
/* słówka: komplet zadań dla listy [en, pl] */
function vocab(L,o={}){
  const syn=x=>L.filter(y=>y[1]===x[1]).map(y=>y[0]);
  const ex=x=>`<b>${x[0]}</b>${say(x[0])} – ${x[1]}`;
  const out=[
    DX(1,()=>{const x=P(L);return{q:`Jak po angielsku: <b>${x[1]}</b>?`,ok:x[0],bad:L.filter(y=>y[1]!==x[1]).map(y=>y[0]),expl:ex(x)}}),
    DX(1,()=>{const x=P(L);return{q:`Co znaczy <b>${x[0]}</b>?${say(x[0])}`,ok:x[1],bad:L.filter(y=>y[1]!==x[1]&&y[0]!==x[0]).map(y=>y[1]),expl:ex(x)}}),
    DX(2,()=>{const x=P(L);if(!TTS)return{q:`Jak po angielsku: <b>${x[1]}</b>?`,ok:x[0],bad:L.filter(y=>y[1]!==x[1]).map(y=>y[0]),expl:ex(x)};
      return{q:`Posłuchaj i wybierz, co słyszysz.${say(x[0])}`,ok:x[0],bad:L.filter(y=>y[0]!==x[0]).map(y=>y[0]),expl:ex(x)}})
  ];
  if(!o.noWrite){
    out.push(W(2,()=>{const x=P(L);return{q:`Napisz po angielsku: <b>${x[1]}</b><br><span class="note">Pierwsza litera: <b>${x[0][0]}</b>, liter: ${x[0].replace(/[^a-z]/gi,'').length}</span>`,ok:syn(x),expl:ex(x)}}));
    out.push(W(3,()=>{const x=P(L);return{q:`Napisz po angielsku: <b>${x[1]}</b>`,ok:syn(x),expl:ex(x)}}));
    out.push(W(3,()=>{const c=L.filter(y=>y[0].length>=4);const x=P(c.length?c:L);
      const m=x[0].replace(/[aeiou]/gi,'_');return{q:`Uzupełnij brakujące litery i wpisz całe słowo: <b class="mono">${m}</b><br><span class="note">(${x[1]})</span>`,ok:x[0],expl:ex(x)}}));
  }
  return out;
}

/* ---------- liczby, godziny, ceny ---------- */
const ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const num=n=>n<20?ONES[n]:n===100?'one hundred':TENS[Math.floor(n/10)]+(n%10?'-'+ONES[n%10]:'');
const MIN={5:'five',10:'ten',15:'quarter',20:'twenty',25:'twenty-five',30:'half'};
function timeTxt(h,m){const hh=h%12||12;if(m===0)return`It's ${num(hh)} o'clock.`;
  if(m<=30)return`It's ${MIN[m]} past ${num(hh)}.`;const nh=(hh%12)+1;return`It's ${MIN[60-m]} to ${num(nh)}.`}
const pad=n=>String(n).padStart(2,'0');
const priceTxt=(p,c)=>`${num(p)} ${p===1?'pound':'pounds'}${c?' '+num(c):''}`;

/* ---------- dane z podręcznika ---------- */
const CLASS=V('book=książka;pen=długopis;pencil=ołówek;rubber=gumka do mazania;ruler=linijka;pencil case=piórnik;schoolbag=tornister;notebook=zeszyt;desk=ławka;chair=krzesło;board=tablica;scissors=nożyczki;glue=klej;crayon=kredka');
const COLOURS=V('red=czerwony;blue=niebieski;green=zielony;yellow=żółty;black=czarny;white=biały;orange=pomarańczowy;purple=fioletowy;pink=różowy;brown=brązowy;grey=szary');
const CLLANG=V("Open your books.=Otwórzcie książki.;Close your books.=Zamknijcie książki.;Listen.=Słuchajcie.;Sit down, please.=Usiądź, proszę.;Stand up, please.=Wstań, proszę.;Can you repeat that, please?=Czy możesz to powtórzyć?;How do you spell that?=Jak to się literuje?;I don't understand.=Nie rozumiem.;Look at the board.=Popatrzcie na tablicę.");
const FAMILY=V('aunt=ciocia;brother=brat;cousin=kuzyn albo kuzynka;dad=tata;daughter=córka;father=ojciec;grandad=dziadek;grandfather=dziadek;grandmother=babcia;granny=babcia;mother=matka;mum=mama;parents=rodzice;sister=siostra;son=syn;uncle=wujek');
const U1X=V('best friend=najlepszy przyjaciel;birthday=urodziny;present=prezent;classmate=kolega z klasy;neighbour=sąsiad;happy=szczęśliwy;hungry=głodny;famous=sławny;favourite=ulubiony;at home=w domu;at school=w szkole;in the garden=w ogrodzie;in the park=w parku;on holiday=na wakacjach;at a party=na przyjęciu');
const COUNTRY=[['Poland','Polish','Polska','polski'],['the UK','British','Wielka Brytania','brytyjski'],['the USA','American','Stany Zjednoczone','amerykański'],['France','French','Francja','francuski'],['Italy','Italian','Włochy','włoski'],['Spain','Spanish','Hiszpania','hiszpański'],['China','Chinese','Chiny','chiński']];
const CLOTHES=V('boots=kozaki;cap=czapka z daszkiem;coat=płaszcz;dress=sukienka;hoodie=bluza z kapturem;jacket=kurtka;jeans=dżinsy;jumper=sweter;shirt=koszula;shoes=buty;skirt=spódnica;T-shirt=koszulka z krótkim rękawem;tracksuit=dres;trainers=buty sportowe;trousers=spodnie;socks=skarpety;tie=krawat');
const U2X=V('big=duży;boring=nudny;cool=fajny;long=długi;new=nowy;old=stary;short=krótki;small=mały;cold=zimny;warm=ciepły;wet=mokry;dry=suchy;backpack=plecak;headphones=słuchawki;keys=klucze;mountain bike=rower górski;smartphone=smartfon;pocket=kieszeń;button=guzik;comic book=komiks;games console=konsola do gier');
const ROOMS=V('bathroom=łazienka;bedroom=sypialnia;kitchen=kuchnia;living room=salon;garage=garaż;garden=ogród;door=drzwi;floor=podłoga;wall=ściana;window=okno');
const FURN=V('armchair=fotel;bath=wanna;bed=łóżko;chair=krzesło;desk=biurko;fridge=lodówka;sofa=sofa;table=stół;wardrobe=szafa;carpet=dywan;cushion=poduszka ozdobna;lamp=lampa;plant=roślina doniczkowa;poster=plakat;television=telewizor;shelves=półki;flat=mieszkanie;block of flats=blok mieszkalny;tree-house=domek na drzewie');
const PREP=V('behind=za;in=w;in front of=przed;next to=obok;on=na;under=pod');
const FACE=V('ears=uszy;eyes=oczy;mouth=usta;nose=nos;teeth=zęby;arm=ramię;body=ciało;fingers=palce u rąk;foot=stopa;hand=ręka;head=głowa;leg=noga;neck=szyja;toes=palce u stóp');
const HAIR=V('blond=blond;curly=kręcone;dark=ciemne;red=rude;spiky=nastroszone;straight=proste;wavy=faliste;long=długie;short=krótkie');
const PERS=V('clever=mądry, sprytny;friendly=przyjazny;funny=zabawny;helpful=pomocny;nice=miły;quiet=cichy;tall=wysoki;different=inny;cheap=tani;expensive=drogi');
const ACTION=V('act=grać w przedstawieniu;climb=wspinać się;cook=gotować;dive=nurkować;draw=rysować;fix=naprawiać;fly=latać;jump=skakać;read=czytać;ride=jeździć;run=biegać;sing=śpiewać;skateboard=jeździć na deskorolce;swim=pływać;write=pisać;hear=słyszeć;language=język;learn=uczyć się;newspaper=gazeta;sign=znak;speak=mówić;teach=uczyć kogoś;boat=łódź;fast=szybki;famous=sławny;museum=muzeum;scientist=naukowiec;today=dzisiaj;now=teraz');
const SUGG=V("Great idea!=Świetny pomysł!;I agree!=Zgadzam się!;I'm not sure.=Nie jestem pewien.;It's not a good idea.=To nie jest dobry pomysł.;Let's do something fun!=Zróbmy coś fajnego!;Let's do that!=Tak zróbmy!;We can go to the park!=Możemy iść do parku!;What's wrong?=Co się stało?;Not again!=Znowu?!;One minute, please.=Chwileczkę.");
const DAILY=V('do my homework=odrabiać pracę domową;get up=wstawać;go to bed=iść do łóżka;go to school=iść do szkoły;hang out with my friends=spotykać się z przyjaciółmi;have a shower=brać prysznic;have breakfast=jeść śniadanie;have dinner=jeść obiad;have lessons=mieć lekcje;have lunch=jeść lunch;listen to music=słuchać muzyki;tidy my room=posprzątać pokój;watch TV=oglądać telewizję;walk=chodzić;early=wcześnie;busy=zajęty;free day=dzień wolny;meal=posiłek;snack=przekąska;soup=zupa;vegetables=warzywa;canteen=stołówka;pancakes=naleśniki;grandparents=dziadkowie;take the bus=pojechać autobusem');
const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const DAYSPL=['poniedziałek','wtorek','środa','czwartek','piątek','sobota','niedziela'];
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const MONTHSPL=['styczeń','luty','marzec','kwiecień','maj','czerwiec','lipiec','sierpień','wrzesień','październik','listopad','grudzień'];
const WILD=V('bird=ptak;butterfly=motyl;crocodile=krokodyl;elephant=słoń;fish=ryba;fly=mucha;frog=żaba;giraffe=żyrafa;kangaroo=kangur;lion=lew;monkey=małpa;snake=wąż;spider=pająk;tiger=tygrys;whale=wieloryb');
const PETS=V('cat=kot;dog=pies;goldfish=złota rybka;hamster=chomik;iguana=iguana;parrot=papuga;rabbit=królik;tortoise=żółw;puppy=szczeniak');
const U7X=V('cute=uroczy;dangerous=niebezpieczny;fast=szybki;slow=wolny;strong=silny;ugly=brzydki;scary=straszny;pretty=ładny;exotic=egzotyczny;amazing=niesamowity;easy=łatwy;quiet=cichy;forest=las;lake=jezioro;river=rzeka;sea=morze;tree=drzewo;guide=przewodnik;pet shop=sklep zoologiczny;look after a pet=opiekować się zwierzęciem;take the dog for a walk=iść z psem na spacer;foreign language=język obcy;relax=odpoczywać;win=wygrać;together=razem');
const SPORTS=[['badminton','badminton',0],['basketball','koszykówka',0],['cycling','kolarstwo',1],['football','piłka nożna',0],['hockey','hokej',0],['ice-skating','jazda na łyżwach',1],['roller skating','jazda na rolkach',1],['sailing','żeglarstwo',1],['skateboarding','jazda na deskorolce',1],['skiing','narciarstwo',1],['swimming','pływanie',1],['table tennis','tenis stołowy',0],['taekwondo','taekwondo',2],['tennis','tenis',0],['volleyball','siatkówka',0],['windsurfing','windsurfing',1],['horse-riding','jazda konna',1],['rock climbing','wspinaczka skałkowa',1]];
const WEATHER=V('cloudy=pochmurno;cold=zimno;hot=gorąco;rainy=deszczowo;snowy=śnieżnie;sunny=słonecznie;warm=ciepło;windy=wietrznie;spring=wiosna;summer=lato;autumn=jesień;winter=zima');
const HEALTH=V('brush your teeth=myć zęby;do exercise=ćwiczyć;drink a lot of water=pić dużo wody;eat fruit and vegetables=jeść owoce i warzywa;go to bed early=chodzić wcześnie spać;have friends=mieć przyjaciół;once a day=raz dziennie;twice a day=dwa razy dziennie;after every meal=po każdym posiłku;almost every day=prawie każdego dnia;healthy=zdrowy;habit=zwyczaj;champion=mistrz;competition=zawody;match=mecz;fan=fan, kibic;summer camp=obóz letni;get wet=zmoknąć;find=znaleźć;hate=nienawidzić;want=chcieć');

/* ---------- tematy ---------- */
const UNITS={0:'Unit 0 · Get started!',1:'Unit 1 · Rodzina i przyjaciele',2:'Unit 2 · Ubrania i moje rzeczy',3:'Unit 3 · Dom',4:'Unit 4 · Wygląd i charakter',5:'Unit 5 · Co potrafię',6:'Unit 6 · My day',7:'Unit 7 · Animals',8:'Unit 8 · I like that!'};
const TOPICS=[
 {id:'u0',ch:1,u:0,name:'Klasa, kolory i liczby',hint:'Przybory: pen, pencil, rubber, ruler… Liczby: 13 thirteen, 30 thirty, 21 twenty-one.'},
 {id:'u0p',ch:1,u:0,name:'Literowanie i liczba mnoga',hint:'Zwykle dodajesz -s. Po s, x, ch, sh dodajesz -es (boxes). Wyjątki: foot – feet, tooth – teeth, child – children, man – men, woman – women, person – people.'},
 {id:'u1v',ch:2,u:1,name:'Rodzina, kraje, miejsca',hint:'mum, dad, brother, sister, grandma… Kraj i narodowość: Spain – Spanish, France – French.'},
 {id:'u1g',ch:2,u:1,name:'to be, my/your/his/her, ’s',hint:'I am, he/she/it is, we/you/they are. I – my, you – your, he – his, she – her. Tom’s bag = torba Toma.'},
 {id:'u2v',ch:3,u:2,name:'Ubrania i przymiotniki',hint:'jacket, jeans, trainers, hoodie… big – small, long – short, new – old.'},
 {id:'u2g',ch:3,u:2,name:'this/that/these/those, pytania z be',hint:'Blisko: this (1), these (wiele). Daleko: that (1), those (wiele). Pytanie: Are you…? Yes, I am. Is she…? No, she isn’t.'},
 {id:'u3v',ch:4,u:3,name:'Pokoje, meble, przyimki',hint:'kitchen, bedroom, bathroom, living room. Przyimki: in, on, under, behind, next to, in front of.'},
 {id:'u3g',ch:4,u:3,name:'there is / there are, a/an, any',hint:'There is + 1 rzecz, there are + wiele. Pytanie: Is there…? Are there any…? Przed samogłoską: an (an apple).'},
 {id:'u4v',ch:5,u:4,name:'Twarz, ciało, włosy, charakter',hint:'eyes, nose, mouth, teeth, hair… curly, straight, wavy. Charakter: friendly, funny, helpful, clever.'},
 {id:'u4g',ch:5,u:4,name:'have got, its/our/their',hint:'I/you/we/they have got, he/she/it has got. Przeczenie: haven’t / hasn’t got. Pytanie: Have you got…? Has she got…?'},
 {id:'u5v',ch:6,u:5,name:'Czasowniki i make/play/ride',hint:'make a poster, make cupcakes; play football, play the piano; ride a bike, ride a horse.'},
 {id:'u5g',ch:6,u:5,name:'can / can’t, propozycje',hint:'can jest takie samo dla wszystkich osób: He can swim. Bez „to” i bez „-s”. Pytanie: Can you…? Yes, I can. / No, I can’t.'},
 {id:'u6v',ch:7,u:6,name:'Codzienne czynności, dni, miesiące',hint:'get up, have breakfast, go to school… Dni i miesiące piszemy wielką literą: Monday, January.'},
 {id:'u6g',ch:7,u:6,name:'Present Simple (+) i always/often/never',hint:'He/she/it + -s: gets, watches, tidies, goes, has. Always, usually, often, sometimes, never stoją przed czasownikiem, ale po „is/are”.'},
 {id:'u6t',ch:7,u:6,name:'Która godzina?',hint:':15 quarter past, :30 half past, :45 quarter to (następnej godziny). 4:10 ten past four, 5:40 twenty to six.'},
 {id:'u7v',ch:8,u:7,name:'Zwierzęta i przymiotniki',hint:'Dzikie: lion, tiger, giraffe… Domowe: cat, dog, hamster, rabbit… cute, dangerous, fast, slow, strong, ugly.'},
 {id:'u7g',ch:8,u:7,name:'don’t / doesn’t, Do / Does…?',hint:'I/you/we/they don’t, he/she/it doesn’t + czasownik bez -s. Pytanie: Do you…? Does he…? Yes, he does. / No, he doesn’t.'},
 {id:'u8v',ch:9,u:8,name:'Sporty, pogoda, zdrowie',hint:'play + gry z piłką (football, tennis), go + -ing (go swimming), do taekwondo. Pogoda: sunny, rainy, windy, cloudy, snowy.'},
 {id:'u8g',ch:9,u:8,name:'love/like/hate + -ing, me/him/her, pytania',hint:'I love swimming. I don’t like getting wet. Zaimki: me, you, him, her, it, us, them. Who, What, When, Where, Whose, How many.'}
];
const T=Object.fromEntries(TOPICS.map(t=>[t.id,t]));
const CHAPTERS=Object.fromEntries(Object.entries(UNITS).map(([u,n])=>[+u+1,n]));

/* ---------- generatory gramatyki ---------- */
const BE=[['I','am',"'m not"],['You','are',"aren't"],['He','is',"isn't"],['She','is',"isn't"],['We','are',"aren't"],['They','are',"aren't"],['My mum','is',"isn't"],['Tom and Kate','are',"aren't"],['My friends','are',"aren't"],['Lucas','is',"isn't"]];
const BEC=['happy','at school','from Poland','in the garden','hungry','ten years old'];
const HAVE=[['I','have'],['You','have'],['He','has'],['She','has'],['We','have'],['They','have'],['My sister','has'],['Superdug','has'],['My parents','have'],['Kit','has']];
const HAVEC=['long hair','blue eyes','a new bike','a dog','big ears','curly hair','a sister'];
const S3=['He','She','Max','My sister','Jen','Dad','Superdug'];
const SN=['I','You','We','They','My parents','Jen and Alex'];
const PS=[['get','gets','up early'],['watch','watches','TV in the evening'],['tidy','tidies','the room'],['go','goes','to school'],['have','has','breakfast at home'],['do','does','homework after school'],['play','plays','computer games'],['listen','listens','to music'],['brush','brushes','teeth twice a day'],['walk','walks','to school'],['make','makes','pancakes'],['read','reads','comics'],['cook','cooks','dinner'],['visit','visits','Grandma on Sundays'],['fix','fixes','bikes'],['swim','swims','in the lake']];
const wrong3=v=>uniq([v+'s',v+'es',v.replace(/y$/,'ys'),v.replace(/y$/,'ies'),v+'ing']);
const ING=[['swim','swimming'],['ride','riding'],['get','getting'],['cook','cooking'],['dance','dancing'],['run','running'],['write','writing'],['play','playing'],['read','reading'],['draw','drawing'],['skate','skating'],['sleep','sleeping'],['eat','eating'],['sit','sitting'],['make','making'],['watch','watching']];
const OBJ=[['I','me'],['you','you'],['he','him'],['she','her'],['it','it'],['we','us'],['they','them']];
const POSS=[['I','my'],['you','your'],['he','his'],['she','her'],['it','its'],['we','our'],['they','their']];
const PLUR=[['foot','feet'],['tooth','teeth'],['child','children'],['man','men'],['woman','women'],['person','people'],['mouse','mice'],['box','boxes'],['watch','watches'],['bus','buses'],['dress','dresses'],['baby','babies'],['key','keys'],['toy','toys'],['bike','bikes'],['glass','glasses'],['family','families'],['brush','brushes']];

const B={
u0:[
 ...vocab(CLASS),
 ...vocab(COLOURS),
 DX(1,()=>{const n=R(1,20);return{q:`Jak napiszesz liczbę <b>${n}</b>?`,ok:num(n),bad:[num(n===20?19:n+1),num(Math.max(1,n-1)),num(n<10?n+10:n-7),num(R(1,20))],expl:`${n} = <b>${num(n)}</b>${say(num(n))}`}}),
 DX(2,()=>{const n=R(2,9)*10+R(0,9);const t=Math.floor(n/10),o=n%10;return{q:`Jaka to liczba? <b>${num(n)}</b>`,ok:String(n),bad:[String(t+10*o||n+1),String(t+10),String(n+10>99?n-10:n+10),String(o*10+t||n+2)],expl:`${num(n)} = ${n}`}}),
 DX(2,()=>{const t=R(3,9);return{q:`Wybierz liczbę <b>${t+10}</b>:`,ok:num(t+10),bad:[num(t*10),num(t),num(t+20)],expl:`${t+10} = <b>${num(t+10)}</b>. Liczby 13–19 kończą się na -teen, dziesiątki (${num(t*10)}) na -ty.`}}),
 W(2,()=>{const n=R(11,20);return{q:`Napisz słowami liczbę <b>${n}</b>.`,ok:num(n),expl:`${n} = <b>${num(n)}</b>`}}),
 W(3,()=>{const n=R(2,9)*10+R(1,9);return{q:`Napisz słowami liczbę <b>${n}</b>.<br><span class="note">Między dziesiątkami a jednościami jest łącznik: twenty-one.</span>`,ok:[num(n),num(n).replace('-',' ')],expl:`${n} = <b>${num(n)}</b>`}}),
 DX(1,()=>{const x=P(CLLANG);return{q:`Co znaczy: <b>${x[0]}</b>?${say(x[0])}`,ok:x[1],bad:CLLANG.filter(y=>y!==x).map(y=>y[1]),expl:`<b>${x[0]}</b> – ${x[1]}`}}),
 DX(2,()=>{const x=P(CLLANG);return{q:`Jak powiesz po angielsku: <b>${x[1]}</b>`,ok:x[0],bad:CLLANG.filter(y=>y!==x).map(y=>y[0]),expl:`<b>${x[0]}</b>${say(x[0])} – ${x[1]}`}})
],
u0p:[
 DX(1,()=>{const x=P(PLUR.slice(7));return{q:`Liczba mnoga: one ${x[0]} → two ___`,ok:x[1],bad:[x[0]+'s',x[0]+'es',x[0].replace(/y$/,'ies'),x[0]+'ies'].filter(y=>y!==x[1]),expl:`one ${x[0]} → two <b>${x[1]}</b>`}}),
 DX(2,()=>{const x=P(PLUR.slice(0,7));return{q:`Liczba mnoga (wyjątek!): one ${x[0]} → two ___`,ok:x[1],bad:[x[0]+'s',x[0]+'es',x[1]+'s'],expl:`one ${x[0]} → two <b>${x[1]}</b>. Tego trzeba się nauczyć na pamięć.`}}),
 W(2,()=>{const x=P(PLUR);return{q:`Napisz liczbę mnogą: one <b>${x[0]}</b> → three …`,ok:x[1],expl:`one ${x[0]} → three <b>${x[1]}</b>`}}),
 W(3,()=>{const x=P(PLUR.slice(0,7));return{q:`Napisz liczbę mnogą: one <b>${x[0]}</b> → five …`,ok:x[1],expl:`one ${x[0]} → five <b>${x[1]}</b>`}}),
 SQ(2,'Jak tworzy się liczbę mnogą?',['+ s','+ es','wyjątek'],[['book',0],['key',0],['toy',0],['bike',0],['pen',0],['box',1],['watch',1],['bus',1],['dress',1],['brush',1],['foot',2],['child',2],['tooth',2],['man',2],['person',2]],5,(ch)=>ch.map(p=>`${p[0]} → ${(PLUR.find(x=>x[0]===p[0])||[0,p[0]+'s'])[1]}`).join('; ')+'.'),
 W(2,()=>{const w=P([...CLASS,...COLOURS].filter(x=>!x[0].includes(' ')&&x[0].length<=8));if(!TTS)return{q:`Literuję: <b class="mono">${w[0].toUpperCase().split('').join(' - ')}</b>. Wpisz całe słowo.`,ok:w[0],expl:`<b>${w[0]}</b> – ${w[1]}`};
   return{q:`Posłuchaj literowania i wpisz słowo.${say(w[0].toUpperCase().split('').join(', '))}`,ok:w[0],expl:`${w[0].toUpperCase().split('').join(' - ')} = <b>${w[0]}</b> – ${w[1]}`}}),
 DX(1,()=>{const w=P(CLASS.filter(x=>!x[0].includes(' ')));return{q:`Który wyraz literuję? <b class="mono">${w[0].toUpperCase().split('').join(' - ')}</b>`,ok:w[0],bad:CLASS.filter(x=>x!==w&&!x[0].includes(' ')).map(x=>x[0]),expl:`<b>${w[0]}</b> – ${w[1]}`}}),
 G(2,[["___ apple","an",["a","any"]],["___ book","a",["an","any"]],["___ orange","an",["a","any"]],["___ pencil","a",["an","any"]],["___ umbrella","an",["a","any"]],["___ egg","an",["a","any"]],["___ ruler","a",["an","any"]]],'Przed samogłoską (a, e, i, o, u) piszemy <b>an</b>, przed spółgłoską <b>a</b>.')
],
u1v:[
 ...vocab(FAMILY),...vocab(U1X),
 DX(1,()=>{const c=P(COUNTRY);return{q:`He's from <b>${c[0]}</b>. He's ___.`,ok:c[1],bad:COUNTRY.filter(x=>x!==c).map(x=>x[1]),expl:`${c[0]} (${c[2]}) → <b>${c[1]}</b> (${c[3]})`}}),
 DX(2,()=>{const c=P(COUNTRY);return{q:`She's <b>${c[1]}</b>. She's from ___.`,ok:c[0],bad:COUNTRY.filter(x=>x!==c).map(x=>x[0]),expl:`${c[1]} → <b>${c[0]}</b> (${c[2]})`}}),
 W(3,()=>{const c=P(COUNTRY.filter(x=>x[0]!=='Poland'));return{q:`I'm from ${c[0]}. I'm ___ . <span class="note">(${c[3]}, wielką literą)</span>`,ok:c[1],expl:`${c[0]} → <b>${c[1]}</b>. Narodowości piszemy wielką literą.`}}),
 SQ(2,'Kto to jest: kobieta czy mężczyzna?',['kobieta','mężczyzna'],[['aunt',0],['sister',0],['daughter',0],['granny',0],['mother',0],['uncle',1],['brother',1],['son',1],['grandad',1],['father',1]],6,listExpl),
 DX(2,()=>{const x=P([['my mum’s brother','uncle'],['my dad’s sister','aunt'],['my mum’s mum','grandmother'],['my uncle’s son','cousin'],['my mum and dad','parents'],['my dad’s dad','grandfather']]);return{q:`Kto to jest: <b>${x[0]}</b>?`,ok:x[1],bad:['uncle','aunt','grandmother','cousin','parents','grandfather','brother'],expl:`${x[0]} = <b>${x[1]}</b>`}}),
 G(2,[["Lucas, this is my mum. – ___","Nice to meet you.",["Bye now!","No idea.","Happy birthday!"]],["Nice to meet you. – ___","Nice to meet you too.",["Yes, I am.","Help!","Sorry."]],["It's my birthday today! – ___","Happy birthday!",["Nice to meet you.","Be careful!","No idea."]],["Where's Dad? – ___","No idea.",["Happy birthday!","Nice to meet you too.","Bye now!"]]])
],
u1g:[
 DX(1,()=>{const s=P(BE);return{q:`${s[0]} ___ ${P(BEC)}.`,ok:s[1],bad:['am','is','are'],expl:`I <b>am</b>, he/she/it <b>is</b>, we/you/they <b>are</b>. ${s[0]} → <b>${s[1]}</b>.`}}),
 DX(2,()=>{const s=P(BE);const ok=s[0]==='I'?'am not':s[2];return{q:`${s[0]} ___ ${P(BEC)}. <span class="note">(przeczenie)</span>`,ok,bad:['am not',"isn't","aren't","don't"],expl:`I am not (I'm not), he/she/it isn't, we/you/they aren't → <b>${s[0]} ${ok}</b>.`}}),
 W(2,()=>{const s=P(BE);return{q:`Wpisz am, is albo are: ${s[0]} ___ ${P(BEC)}.`,ok:s[1],expl:`${s[0]} <b>${s[1]}</b>.`}}),
 G(1,[["Ann is my friend. ___ brother is ten.","Her",["His","Their","She"]],["Tom is my cousin. ___ house is big.","His",["Her","He","Our"]],["We're in class 4. ___ teacher is nice.","Our",["We","Their","Your"]],["They're my grandparents. ___ garden is lovely.","Their",["They","Our","His"]],["I'm Franek. ___ favourite colour is blue.","My",["I","Your","Me"]],["Are you Kate? Is this ___ bag?","your",["you","my","you're"]]],'I – my, you – your, he – his, she – her, we – our, they – their.'),
 DX(2,()=>{const p=P(POSS.filter(x=>x[0]!=='it'));return{q:`Który zaimek dzierżawczy pasuje do <b>${p[0]}</b>?`,ok:p[1],bad:POSS.filter(x=>x!==p).map(x=>x[1]),expl:POSS.filter(x=>x[0]!=='it').map(x=>`${x[0]} – ${x[1]}`).join(', ')}}),
 DX(2,()=>{const n=P([['Ania','rower Ani','bike'],['Tom','pies Toma','dog'],['Kasia','plecak Kasi','bag'],['Lucas','tata Lucasa','dad'],['Ben','telefon Bena','phone']]);return{q:`Jak powiesz: <b>${n[1]}</b>?`,ok:`${n[0]}'s ${n[2]}`,bad:[`${n[0]} ${n[2]}`,`${n[2]} ${n[0]}'s`,`${n[0]}s' ${n[2]}`],expl:`Przynależność: <b>imię + ’s + rzecz</b>, np. <b>${n[0]}'s ${n[2]}</b>.`}}),
 BL(2,[["My aunt is from Italy.","Moja ciocia jest z Włoch."],["We are not in the park.","Nie jesteśmy w parku."],["Her brother is my best friend.","Jej brat jest moim najlepszym przyjacielem."],["This is my cousin's cake.","To jest ciasto mojego kuzyna."],["They are at a party.","Oni są na przyjęciu."],["I'm not hungry.","Nie jestem głodny."]]),
 BL(3,[["His grandmother is seventy years old.","Jego babcia ma siedemdziesiąt lat."],["Our parents aren't at home.","Naszych rodziców nie ma w domu."],["Is your sister in the garden?","Czy twoja siostra jest w ogrodzie?"]])
],
u2v:[...vocab(CLOTHES),...vocab(U2X),
 DX(2,()=>{const x=P([['big','small'],['long','short'],['new','old'],['cold','warm'],['wet','dry'],['cool','boring']]);const r=R(0,1);return{q:`Przeciwieństwo słowa <b>${x[r]}</b> to:`,ok:x[1-r],bad:['big','small','long','short','new','old','cold','warm','wet','dry','cool','boring'].filter(y=>y!==x[0]&&y!==x[1]),expl:`${x[0]} ↔ ${x[1]}`}}),
 SQ(2,'Co nosimy na stopach, a co nie?',['na stopach','nie na stopach'],[['boots',0],['shoes',0],['trainers',0],['socks',0],['cap',1],['jumper',1],['skirt',1],['tie',1],['coat',1],['hoodie',1]],6,listExpl)
],
u2g:[
 DX(1,()=>{const pl=R(0,1),near=R(0,1);const n=pl?P(['shoes','trainers','jeans','trousers','keys','boots']):P(['bag','jacket','dress','book','cap','hoodie']);const ok=near?(pl?'These':'This'):(pl?'Those':'That');
   return{q:`<span class="note">(${near?'blisko':'daleko'})</span> ___ ${n} ${pl?'are':'is'} new.`,ok,bad:['This','That','These','Those'],expl:`Blisko: this (1), these (wiele). Daleko: that (1), those (wiele). ${n} ${pl?'are':'is'} → <b>${ok}</b>.`}}),
 G(2,[["Te buty są za małe. – ___ shoes are too small.","These",["This","That","Those"]],["Tamta kurtka jest fajna. – ___ jacket is cool.","That",["This","These","Those"]],["Tamte dżinsy są stare. – ___ jeans are old.","Those",["That","These","This"]],["Ta czapka jest Toma. – ___ cap is Tom's.","This",["These","That","Those"]]]),
 G(1,[["___ you OK? Yes, I am.","Are",["Is","Am","Do"]],["___ she from Spain? No, she isn't.","Is",["Are","Am","Does"]],["___ I late? Yes, you are.","Am",["Are","Is","Do"]],["___ they your trainers? Yes, they are.","Are",["Is","Am","Has"]],["___ it your phone? Yes, it is.","Is",["Are","Am","Do"]]]),
 G(2,[["Are you Polish? Yes, ___","I am.",["I'm.","you are.","I is."]],["Is he your brother? No, ___","he isn't.",["he not.","he aren't.","he don't."]],["Are they cool? Yes, ___","they are.",["they're.","they is.","it is."]],["Is the jacket new? Yes, ___","it is.",["it's.","he is.","they are."]]],'W krótkich odpowiedziach twierdzących <b>nie skracamy</b>: Yes, I am. (nie: Yes, I’m.)'),
 G(2,[["How old are you?","I'm ten.",["My name is Franek.","I'm from Poland.","It's blue."]],["What's your name?","My name is Franek.",["I'm ten.","I'm from Poland.","It's football."]],["Where are you from?","I'm from Poland.",["I'm ten.","It's red.","My name is Tom."]],["What's your favourite colour?","It's blue.",["I'm ten.","I'm from Poland.","Yes, I am."]],["What's your favourite sport?","It's football.",["It's blue.","I'm ten.","No, it isn't."]]],'Dopasuj odpowiedź do pytania: How old – wiek, Where from – skąd, What’s your name – imię.'),
 BL(2,[["These trainers are too big.","Te buty sportowe są za duże."],["Is that your jacket?","Czy to (tamto) twoja kurtka?"],["Those jeans aren't new.","Tamte dżinsy nie są nowe."],["What's your favourite music?","Jaka jest twoja ulubiona muzyka?"],["Are these your keys?","Czy to są twoje klucze?"]])
],
u3v:[...vocab(ROOMS),...vocab(FURN),...vocab(PREP,{noWrite:true}),
 SQ(2,'W którym pokoju zwykle to jest?',['kitchen','bathroom','bedroom'],[['fridge',0],['kitchen table',0],['bath',1],['shower',1],['bed',2],['wardrobe',2]],5,listExpl),
 G(1,[["Kot jest pod łóżkiem. – The cat is ___ the bed.","under",["on","in","behind"]],["Książka jest na stole. – The book is ___ the table.","on",["under","in","next to"]],["Klucze są w pudełku. – The keys are ___ the box.","in",["on","behind","under"]],["Pies jest za sofą. – The dog is ___ the sofa.","behind",["in front of","on","in"]],["Lampa jest obok łóżka. – The lamp is ___ the bed.","next to",["in","under","behind"]],["Rower jest przed domem. – The bike is ___ the house.","in front of",["behind","next to","in"]]])
],
u3g:[
 DX(1,()=>{const n=R(1,4),room=P(['kitchen','living room','bedroom','bathroom']);const o=P([['chair','chairs'],['lamp','lamps'],['plant','plants'],['poster','posters'],['cushion','cushions']]);
   const ok=n===1?'There is':'There are';return{q:`___ ${n===1?'a '+o[0]:num(n)+' '+o[1]} in the ${room}.`,ok,bad:['There is','There are','Is there','Are there'],expl:`There is + jedna rzecz, there are + wiele rzeczy → <b>${ok}</b>.`}}),
 G(2,[["___ a TV in your bedroom? Yes, there is.","Is there",["Are there","There is","Is it"]],["___ any posters on the wall? No, there aren't.","Are there",["Is there","There are","Have there"]],["There ___ any sweets in the box.","aren't",["isn't","not","don't"]],["There ___ a bath in the bathroom.","isn't",["aren't","not","don't"]],["Are there any chairs? Yes, ___","there are.",["there is.","they are.","it is."]],["Is there a sofa? No, ___","there isn't.",["there aren't.","it isn't.","there not."]]]),
 G(2,[["There aren't ___ books on the desk.","any",["a","an","some"]],["Is there ___ apple in the fridge?","an",["a","any","two"]],["There is ___ lamp next to the bed.","a",["an","any","are"]],["Are there ___ cushions on the sofa?","any",["a","an","one"]]],'W pytaniach i przeczeniach z liczbą mnogą używamy <b>any</b>. Przed samogłoską: <b>an</b>.'),
 Ord(2,'Ułóż rozmowę z gościem w dobrej kolejności.',['Hi! Please, come in.','Thank you.','Would you like a sandwich?','Yes, please.','Where’s the bathroom, please?','It’s upstairs.'],'Powitanie → podziękowanie → poczęstunek → odpowiedź → pytanie o łazienkę → odpowiedź.'),
 BL(2,[["There is a cat under the bed.","Pod łóżkiem jest kot."],["There are two chairs in the kitchen.","W kuchni są dwa krzesła."],["Is there a garden?","Czy jest ogród?"],["There aren't any plants in my room.","W moim pokoju nie ma roślin."],["The lamp is next to the sofa.","Lampa jest obok sofy."]])
],
u4v:[...vocab(FACE),...vocab(HAIR,{noWrite:true}),...vocab(PERS),
 G(2,[["She always helps me. She's ___.","helpful",["quiet","funny","tall"]],["He tells good jokes. He's very ___.","funny",["quiet","helpful","expensive"]],["She doesn't talk a lot. She's ___.","quiet",["funny","friendly","tall"]],["He's good at maths and science. He's ___.","clever",["quiet","cheap","short"]],["She says hello to everyone. She's ___.","friendly",["quiet","short","cheap"]]]),
 G(1,[["I'm so sorry! – ___","That's all right.",["Nice to meet you.","Hurry up!","Help me, please!"]],["Are you OK? – ___","I'm fine.",["It's my mistake.","Stop it!","Thank you, sweetie!"]],["Sorry about that! – ___","No problem.",["Yes, I am.","Hurry up!","Stop it!"]]],'Przepraszanie: I’m so sorry! It’s my mistake. Odpowiedź: That’s all right. / It’s OK. / No problem.')
],
u4g:[
 DX(1,()=>{const s=P(HAVE);return{q:`${s[0]} ___ got ${P(HAVEC)}.`,ok:s[1],bad:['have','has','is','are'],expl:`I/you/we/they <b>have</b> got, he/she/it <b>has</b> got → <b>${s[1]}</b>.`}}),
 DX(2,()=>{const s=P(HAVE);const ok=s[1]==='has'?"hasn't":"haven't";return{q:`${s[0]} ___ got ${P(HAVEC)}. <span class="note">(przeczenie)</span>`,ok,bad:["hasn't","haven't","isn't","don't"],expl:`Przeczenie: haven't got / hasn't got → <b>${ok}</b>.`}}),
 G(2,[["___ you got a pet? Yes, I have.","Have",["Has","Are","Do"]],["___ she got curly hair? No, she hasn't.","Has",["Have","Is","Does"]],["Have they got a big house? Yes, ___","they have.",["they've.","they has.","they are."]],["Has he got blue eyes? No, ___","he hasn't.",["he haven't.","he isn't.","he hasn't got."]],["Have you got a sister? Yes, ___","I have.",["I've.","I has.","I am."]]],'Krótkie odpowiedzi: Yes, I have. / No, he hasn’t. W odpowiedziach twierdzących nie skracamy.'),
 W(2,()=>{const s=P(HAVE);return{q:`Wpisz have albo has: ${s[0]} ___ got ${P(HAVEC)}.`,ok:s[1],expl:`${s[0]} <b>${s[1]}</b> got…`}}),
 G(2,[["We've got a dog. ___ name is Rex.","Its",["It's","Their","Our"]],["We're brothers. ___ dad is a teacher.","Our",["We","Their","Its"]],["They've got a cat. ___ cat is black.","Their",["They","Its","There"]],["The robot has got big eyes. ___ eyes are red.","Its",["It's","His","Their"]]],'it – its, we – our, you – your, they – their. Uwaga: its (jego/jej) ≠ it’s (it is).'),
 BL(2,[["She has got long straight hair.","Ona ma długie proste włosy."],["I haven't got a brother.","Nie mam brata."],["Has your dad got a car?","Czy twój tata ma samochód?"],["Our teacher has got blue eyes.","Nasz nauczyciel ma niebieskie oczy."]])
],
u5v:[...vocab(ACTION),...vocab(SUGG,{noWrite:true}),
 SQ(2,'Który czasownik pasuje: make, play czy ride?',['make','play','ride'],[['a poster',0],['cupcakes',0],['a cake',0],['a pizza',0],['football',1],['the piano',1],['computer games',1],['the guitar',1],['a bike',2],['a horse',2],['a skateboard',2]],6,listExpl),
 G(1,[["___ a poster","make",["play","ride","do"]],["___ the piano","play",["make","ride","go"]],["___ a horse","ride",["play","make","do"]],["___ cupcakes","make",["play","ride","go"]],["___ computer games","play",["make","ride","do"]]])
],
u5g:[
 G(1,[["Superdug can fly but he ___ swim. (✗)","can't",["can","cans","doesn't"]],["Can you swim? No, I ___.","can't",["can","don't","am not"]],["Can she sing? Yes, she ___.","can",["can't","does","cans"]],["___ the boys act? No, they can't.","Can",["Do","Are","Cans"]],["Leo can't play the piano but he ___ play football. (✓)","can",["can't","cans","is"]]]),
 DX(2,()=>{const v=P(['swim','sing','ride a bike','cook','draw','dive']);const s=P(['He','She','My dad','Kit']);return{q:'Które zdanie jest poprawne?',ok:`${s} can ${v}.`,bad:[`${s} cans ${v}.`,`${s} can to ${v}.`,`${s} can ${v.replace(/^(\w+)/,'$1s')}.`],expl:`Can + czasownik bez „to” i bez „-s”: <b>${s} can ${v}.</b>`}}),
 Ord(3,'Ułóż dialog w dobrej kolejności.',['Let’s do something fun.','I agree. Any ideas?','We can play football.','I’m not sure… I can’t play very well.','No problem. I can teach you.','OK, cool. Let’s do that.'],'Propozycja → zgoda → pomysł → wątpliwość → pomoc → zgoda.'),
 G(2,[["Let's go ice skating! (zgoda) – ___","Great idea!",["It's not a good idea.","I'm not sure.","What's wrong?"]],["Let's play computer games all day! (odmowa) – ___","It's not a good idea.",["Great idea!","I agree!","Let's do that!"]],["We can go to the park! (wahanie) – ___","I'm not sure.",["Great idea!","I agree!","Let's do that!"]]]),
 BL(2,[["Superdug can fly but he can't swim.","Superdug umie latać, ale nie umie pływać."],["Can you play the guitar?","Czy umiesz grać na gitarze?"],["I can't make a cake but I can make a pizza.","Nie umiem zrobić ciasta, ale umiem zrobić pizzę."],["They can skateboard and run very fast.","Oni umieją jeździć na deskorolce i biegać bardzo szybko."],["Let's do something fun!","Zróbmy coś fajnego!"]])
],
u6v:[...vocab(DAILY),
 G(1,[["___ breakfast","have",["get","go","do"]],["___ up","get",["have","go","watch"]],["___ to bed","go",["get","have","do"]],["___ my homework","do",["make","have","go"]],["___ TV","watch",["listen","look","do"]],["___ to music","listen",["watch","hear","go"]],["___ my room","tidy",["have","go","watch"]],["___ out with my friends","hang",["go","have","get"]],["___ a shower","have",["do","get","go"]]],'Zapamiętaj całe wyrażenia: get up, have breakfast, go to school, do my homework, watch TV, listen to music, tidy my room.'),
 DX(1,()=>{const i=R(0,6);return{q:`Jak po angielsku: <b>${DAYSPL[i]}</b>?`,ok:DAYS[i],bad:DAYS.filter((_,k)=>k!==i),expl:`${DAYSPL[i]} = <b>${DAYS[i]}</b>${say(DAYS[i])}`}}),
 DX(2,()=>{const i=R(0,6),a=R(0,1);const k=a?(i+1)%7:(i+6)%7;return{q:`What day is ${a?'after':'before'} <b>${DAYS[i]}</b>?`,ok:DAYS[k],bad:DAYS.filter((_,x)=>x!==k&&x!==i),expl:`${a?'Po':'Przed'} ${DAYS[i]} jest <b>${DAYS[k]}</b>. Kolejność: ${DAYS.join(', ')}.`}}),
 DX(1,()=>{const i=R(0,11);return{q:`Jak po angielsku: <b>${MONTHSPL[i]}</b>?`,ok:MONTHS[i],bad:MONTHS.filter((_,k)=>k!==i),expl:`${MONTHSPL[i]} = <b>${MONTHS[i]}</b>${say(MONTHS[i])}`}}),
 DX(2,()=>{const i=R(0,11),a=R(0,1);const k=a?(i+1)%12:(i+11)%12;return{q:`What month is ${a?'after':'before'} <b>${MONTHS[i]}</b>?`,ok:MONTHS[k],bad:MONTHS.filter((_,x)=>x!==k&&x!==i),expl:`${a?'Po':'Przed'} ${MONTHS[i]} jest <b>${MONTHS[k]}</b>.`}}),
 W(2,()=>{const i=R(0,6);return{q:`Napisz po angielsku: <b>${DAYSPL[i]}</b>`,ok:DAYS[i],expl:`<b>${DAYS[i]}</b> – dni tygodnia piszemy wielką literą.`}}),
 W(3,()=>{const i=R(0,11);return{q:`Napisz po angielsku: <b>${MONTHSPL[i]}</b>`,ok:MONTHS[i],expl:`<b>${MONTHS[i]}</b> – miesiące piszemy wielką literą.`}}),
 DX(3,()=>{const ok=P(['January','March','May','July','August','October','December']);return{q:'Który miesiąc ma 31 dni?',ok,bad:['February','April','June','September','November'],expl:'31 dni: January, March, May, July, August, October, December.'}})
],
u6g:[
 DX(1,()=>{const v=P(PS),s=P(S3);return{q:`${s} ___ ${v[2]}.`,ok:v[1],bad:[v[0],...wrong3(v[0]).filter(x=>x!==v[1])],expl:`He/she/it + <b>-s</b>: ${v[0]} → <b>${v[1]}</b>.`}}),
 DX(1,()=>{const v=P(PS),s=P(SN);return{q:`${s} ___ ${v[2]}.`,ok:v[0],bad:[v[1],...wrong3(v[0]).filter(x=>x!==v[1])],expl:`I/you/we/they – czasownik bez końcówki: <b>${v[0]}</b>.`}}),
 W(2,()=>{const v=P(PS),t=R(0,2),s=t?P(S3):P(SN);const ok=t?v[1]:v[0];return{q:`${s} ___ (${v[0]}) ${v[2]}.`,ok,expl:`${s} <b>${ok}</b> ${v[2]}.`}}),
 W(3,()=>{const v=P(PS.filter(x=>/(ch|sh|x|o|y)$/.test(x[0])||x[0]==='have'));return{q:`Napisz formę dla he/she/it: <b>${v[0]}</b> → …`,ok:v[1],expl:`${v[0]} → <b>${v[1]}</b>. Po ch, sh, x, o dodajemy -es; y po spółgłosce → -ies; have → has.`}}),
 DX(2,()=>{const x=P([["I","have breakfast","always"],["He","goes to the gym","usually"],["We","watch films","often"],["She","has dinner with us","sometimes"],["They","get up late","never"]]);const w=x[1].split(' ');
   return{q:`Gdzie stoi <b>${x[2]}</b>? Wybierz poprawne zdanie.`,ok:`${x[0]} ${x[2]} ${x[1]}.`,bad:[`${x[0]} ${w[0]} ${x[2]} ${w.slice(1).join(' ')}.`,`${x[0]} ${x[1]} ${x[2]}.`],expl:`Przysłówek częstotliwości stoi <b>przed czasownikiem</b>: ${x[0]} ${x[2]} ${x[1]}.`}}),
 G(2,[["He ___ late.","is never",["never is","never","is late never"]],["They ___ happy.","are always",["always are","always","happy always"]],["I ___ hungry after school.","am often",["often am","often","am hungry often"]]],'Z <b>to be</b> jest odwrotnie: najpierw am/is/are, potem przysłówek (He is never late).'),
 BL(2,[["He usually has breakfast at home.","On zwykle je śniadanie w domu."],["He sometimes plays computer games.","On czasami gra w gry komputerowe."],["He is never at home on Tuesday.","We wtorek nigdy nie ma go w domu."],["He often listens to music.","On często słucha muzyki."],["He always gets up late.","On zawsze wstaje późno."],["Lulu and Flo often go to the cinema on Friday.","Lulu i Flo często chodzą do kina w piątek."],["They are sometimes late for school.","Oni czasami spóźniają się do szkoły."]]),
 G(3,[["___ lunch I tidy my room. (najpierw sprzątam, potem lunch)","Before",["After","On","At"]],["I play computer games ___ lunch. (najpierw lunch, potem gry)","after",["before","on","at"]],["I go to bed at nine o'clock ___ Saturdays.","on",["in","at","after"]],["Jen gets up ___ seven o'clock.","at",["on","in","before"]]],'before – przed, after – po. Dni tygodnia: <b>on</b> Monday. Godziny: <b>at</b> seven o’clock.')
],
u6t:[
 DX(1,()=>{const h=R(1,12),m=P([0,30]);const ok=timeTxt(h,m);return{q:`Która godzina? <b class="clock">${pad(h)}:${pad(m)}</b>`,ok,bad:uniq([timeTxt(h,m?0:30),timeTxt(h%12+1,m),timeTxt(h,15),timeTxt(h,45)]),expl:`${pad(h)}:${pad(m)} → <b>${ok}</b>${say(ok)}`}}),
 DX(2,()=>{const h=R(1,12),m=P([15,45,10,20,40,50]);const ok=timeTxt(h,m);return{q:`Która godzina? <b class="clock">${pad(h)}:${pad(m)}</b>`,ok,bad:uniq([timeTxt(h,60-m),timeTxt(h%12+1,m),timeTxt((h+10)%12+1,m),timeTxt(h,m===15?30:15)]).filter(x=>x!==ok),expl:`${pad(h)}:${pad(m)} → <b>${ok}</b>. Do :30 mówimy <i>past</i> (po), od :35 mówimy <i>to</i> (za ile do następnej godziny).`}}),
 DX(3,()=>{const h=R(1,12),m=P([5,25,35,55,40,45]);const ok=timeTxt(h,m);return{q:`Która godzina? <b class="clock">${pad(h)}:${pad(m)}</b>`,ok,bad:uniq([timeTxt(h,60-m),timeTxt(h%12+1,m),timeTxt((h+10)%12+1,m)]).filter(x=>x!==ok),expl:`${pad(h)}:${pad(m)} → <b>${ok}</b>`}}),
 DX(2,()=>{const h=R(1,11),m=P([15,30,45,10,40]);const t=timeTxt(h,m);const ok=`${pad(h)}:${pad(m)}`;return{q:`Która to godzina? <b>${t}</b>${say(t)}`,ok,bad:uniq([`${pad(h)}:${pad(60-m)}`,`${pad(h+1)}:${pad(m)}`,`${pad((h+10)%12+1)}:${pad(m)}`,`${pad(m>30?h-0:h+1)}:${pad(60-m)}`]).filter(x=>x!==ok),expl:`<b>${t}</b> = ${ok}`}}),
 GW(3,[["05:40 – It's twenty ___ six.","to"],["02:30 – It's ___ past two.","half"],["10:15 – It's quarter ___ ten.","past"],["03:00 – It's three ___.","o'clock"],["05:10 – It's ten past ___.","five"],["07:45 – It's quarter ___ eight.","to"]]),
 G(1,[["What time ___ it?","is",["are","am","do"]],["What time is the film? – It's ___ four o'clock.","at",["on","in","to"]],["8 a.m. = 8 in the ___","morning",["evening","night","afternoon"]],["8 p.m. = 8 in the ___","evening",["morning","day","lunch"]]])
],
u7v:[...vocab(WILD),...vocab(PETS),...vocab(U7X),
 G(2,[["„I can fly!” – ___","bird",["spider","elephant","frog"]],["„I can swim!” – ___","whale",["butterfly","giraffe","lion"]],["„I'm very tall!” – ___","giraffe",["frog","spider","fish"]],["„I can't jump!” – ___","elephant",["kangaroo","frog","monkey"]],["„I've got big teeth!” – ___","crocodile",["fly","butterfly","bird"]],["„I've got arms and legs.” – ___","monkey",["snake","fish","whale"]]]),
 SQ(2,'Zwierzę dzikie czy domowe?',['wild animal','pet'],[...WILD.map(x=>[x[0],0]).filter(x=>x[0]!=='fish'&&x[0]!=='bird'),...PETS.map(x=>[x[0],1]).filter(x=>x[0]!=='puppy')],6,listExpl),
 G(3,[["Fish and whales are similar because they live in the ___.","sea",["trees","grasslands","sky"]],["Monkeys and butterflies are similar because they live in the ___.","trees",["sea","lakes","rivers"]],["Frogs live in ___.","lakes",["the sea","the sky","deserts"]]])
],
u7g:[
 DX(1,()=>{const t=R(0,1),s=t?P(S3):P(SN);const v=P(PS);const ok=t?"doesn't":"don't";return{q:`${s} ___ ${v[0]} ${v[2]}.`,ok,bad:["don't","doesn't","isn't","aren't"],expl:`I/you/we/they <b>don't</b>, he/she/it <b>doesn't</b> + czasownik bez -s.`}}),
 DX(2,()=>{const v=P(PS),s=P(S3);return{q:'Które zdanie jest poprawne?',ok:`${s} doesn't ${v[0]} ${v[2]}.`,bad:[`${s} doesn't ${v[1]} ${v[2]}.`,`${s} don't ${v[0]} ${v[2]}.`,`${s} not ${v[1]} ${v[2]}.`],expl:`Po <b>doesn't</b> czasownik jest bez -s: ${s} doesn't <b>${v[0]}</b>.`}}),
 DX(1,()=>{const t=R(0,1),s=t?P(['he','she','Superdug','Kit','your dad']):P(['you','they','your parents','we']);const v=P(PS);const ok=t?'Does':'Do';return{q:`___ ${s} ${v[0]} ${v[2]}?`,ok,bad:['Do','Does','Is','Are'],expl:`Do I/you/we/they…? <b>Does</b> he/she/it…? → <b>${ok}</b>.`}}),
 G(2,[["Does Kit speak Chinese? Yes, she ___.","does",["do","is","speaks"]],["Do you sing? No, I ___.","don't",["doesn't","not","am not"]],["Does Superdug win? No, he ___.","doesn't",["don't","isn't","not"]],["Do they work together? Yes, they ___.","do",["does","are","work"]],["What ___ you do to relax?","do",["does","are","is"]],["What ___ he have for breakfast?","does",["do","is","has"]]]),
 W(2,()=>{const t=R(0,1),s=t?P(S3):P(SN);const v=P(PS);const ok=t?"doesn't":"don't";return{q:`Wpisz don't albo doesn't: ${s} ___ ${v[0]} ${v[2]}.`,ok:[ok,ok.replace("n't",' not')],expl:`${s} <b>${ok}</b> ${v[0]}…`}}),
 BL(2,[["Do you play the guitar?","Czy grasz na gitarze?"],["Alex doesn't like cats.","Alex nie lubi kotów."],["What do you do to relax?","Co robisz, żeby odpocząć?"],["Does Superdug watch TV?","Czy Superdug ogląda telewizję?"],["We don't go to school at the weekend.","W weekend nie chodzimy do szkoły."],["Where do you do your homework?","Gdzie odrabiasz pracę domową?"]]),
 DX(2,()=>{const p=R(2,25),c=P([0,10,20,50,60,90,30]);const ok=priceTxt(p,c);return{q:`Jak przeczytasz cenę <b>£${p}.${pad(c)}</b>?`.replace('.00</b>','</b>'),ok,bad:uniq([priceTxt(p,c?0:50),priceTxt(p+10>25?p-1:p+10,c),priceTxt(p,c===60?90:60),`${num(p)} pounds and ${num(c||5)}`]).filter(x=>x!==ok),expl:`£ = pound. £${p}.${pad(c)} → <b>${ok}</b>${say(ok)}`}}),
 Ord(3,'Ułóż dialog przy kasie w dobrej kolejności.',['Can I help you?','Can I have three tickets to the aquarium, please?','That’s twelve pounds sixty, please.','Here you are.','Here are your tickets.','Thanks.'],'Kasjer pyta → prosisz o bilety → cena → płacisz → bilety → dziękujesz.')
],
u8v:[...vocab(SPORTS.map(x=>[x[0],x[1]])),...vocab(WEATHER),...vocab(HEALTH),
 SQ(2,'Który czasownik: play, go czy do?',['play','go','do'],SPORTS.map(x=>[x[0],x[2]]),6,'Play – gry z piłką i rakietą (play tennis). Go – sporty z -ing (go swimming). Do – sztuki walki (do taekwondo).'),
 DX(2,()=>{const x=P(SPORTS);const v=['play','go','do'][x[2]];return{q:`I ___ ${x[0]} at the weekend.`,ok:v,bad:['play','go','do','make'],expl:`<b>${v} ${x[0]}</b>. Play – gry z piłką, go – sporty z -ing, do – taekwondo.`}}),
 G(1,[["It's cold in ___.","winter",["summer","spring","July"]],["It's hot in ___.","summer",["winter","January","autumn"]],["What's the weather ___?","like",["is","about","do"]],["It's rainy. – Let's take an ___!","umbrella",["ice cream","sunglasses","bike"]]]),
 SQ(2,'Zdrowy zwyczaj czy nie?',['healthy','not healthy'],[['I brush my teeth twice a day.',0],['I drink a lot of water.',0],['I go swimming at the weekend.',0],['I eat fruit and vegetables.',0],['I go to bed early.',0],['I sleep five hours every night.',1],['I never eat fruit or vegetables.',1],['I watch TV all day.',1],['I never do exercise.',1]],4,listExpl)
],
u8g:[
 DX(1,()=>{const x=P(ING);return{q:`I love ___ (${x[0]}).`,ok:x[1],bad:uniq([x[0],x[0]+'ing',x[0]+'s',x[0].replace(/e$/,'')+'ing',x[0]+x[0].slice(-1)+'ing']).filter(y=>y!==x[1]),expl:`Po love/like/don't like/hate: czasownik + <b>-ing</b>: ${x[0]} → <b>${x[1]}</b>.`}}),
 W(2,()=>{const x=P(ING);const v=P(['love','like',"don't like",'hate']);return{q:`I ${v} ___ (${x[0]}).`,ok:x[1],expl:`I ${v} <b>${x[1]}</b>. ${x[0].endsWith('e')?'Końcowe -e znika.':/^(swim|get|run|sit)$/.test(x[0])?'Ostatnia spółgłoska się podwaja.':''}`}}),
 DX(2,()=>{const x=P(OBJ.filter(y=>y[0]!=='you'));const ctx={I:"Can you help ___?",he:"Tom is my friend. I like ___.",she:"Ann is my friend. I like ___.",it:"I've got a new bike. I love ___.",we:"Our teacher often helps ___.",they:"I love cupcakes. Jen makes ___ for me."}[x[0]];return{q:ctx,ok:x[1],bad:OBJ.map(y=>y[1]).concat(['he','she','they','we']).filter(y=>y!==x[1]),expl:`${x[0]} → <b>${x[1]}</b>. Zaimki w dopełnieniu: me, you, him, her, it, us, them.`}}),
 G(1,[["___ is Dug's sports hero? – Irina Peters.","Who",["What","Where","When"]],["___ is the game? – On Tuesday.","When",["Where","Who","Whose"]],["___ does she live? – In London.","Where",["When","Who","What"]],["___ phone is it? – It's Irina's.","Whose",["Who","Where","What"]],["___ photos have you got? – 80.","How many",["What","Whose","When"]],["___ have you got there? – An autograph.","What",["Who","Where","How many"]]],'Who – kto, What – co, When – kiedy, Where – gdzie, Whose – czyj, How many – ile.'),
 G(2,[["Jen ___ (not lubi) rock climbing.","doesn't like",["don't like","doesn't likes","not like"]],["Lian ___ rock climbing. (lubi)","likes",["like","liking","is like"]],["Alex hates ___ wet.","getting",["get","geting","gets"]],["___ you like cycling? Yes, I do.","Do",["Does","Are","Is"]]]),
 BL(2,[["I don't like getting wet.","Nie lubię moknąć."],["What do you like doing?","Co lubisz robić?"],["She is a good friend. I like her.","Ona jest dobrą przyjaciółką. Lubię ją."],["Where does she live?","Gdzie ona mieszka?"],["We love playing volleyball.","Uwielbiamy grać w siatkówkę."],["How many sports do you do?","Ile sportów uprawiasz?"]])
]};
const VOC={0:[...CLASS,...COLOURS],1:[...FAMILY,...U1X],2:[...CLOTHES,...U2X],3:[...ROOMS,...FURN],4:[...FACE,...PERS],5:[...ACTION],6:[...DAILY],7:[...WILD,...PETS,...U7X],8:[...SPORTS.map(x=>[x[0],x[1]]),...WEATHER,...HEALTH]};
export default {VOC,TOPICS,T,CHAPTERS,B};
