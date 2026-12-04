/* Silnik matematyki KlasaUp 4: pomocnicze, działy, tematy, generatory, Kangur, ciekawostki, budowa i ocenianie zadań.
   Zwykły skrypt bez DOM i bez zapisu – wstawiany do src/math_app.html w miejsce znacznika (build) i ładowany w testach (mathEngine.ts).
   Nie może zawierać zamykającego znacznika skryptu. */
/* ---------- helpers ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[Math.floor(Math.random()*a.length)];
const f=n=>Number(n).toLocaleString('pl-PL');
const plural=(n,a,b,c)=>{if(n===1)return a;const u=n%10,t=n%100;return(u>=2&&u<=4&&(t<12||t>14))?b:c};
const lat=n=>plural(n,'rok','lata','lat');
const kmm=x=>x%1000?`${Math.floor(x/1000)} km ${x%1000} m`:`${x/1000} km`;
const HZ=n=>`${n} ${n<5?'proste poziome':'prostych poziomych'}`,VT=n=>`${n} ${n<5?'proste pionowe':'prostych pionowych'}`;
const ex=s=>`<div class="expr">${s}</div>`;
const BOX='<span class="box" aria-label="okienko">□</span>';
const sq=n=>`${n}<sup>2</sup>`, cu=n=>`${n}<sup>3</sup>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const today=()=>ymd(new Date());
const NF=['Kasia','Ola','Zosia','Lena','Julia','Hania'], NM=['Franek','Kuba','Tymek','Staś','Antek','Marek'];
const LV={1:'podstawowy',2:'rozszerzony',3:'zaawansowany'};
const SEL=(label,ans,opts)=>({label,kind:'sel',ans,opts});
const OPS=[['','— wybierz —'],['a','dodawanie (+)'],['s','odejmowanie (−)'],['m','mnożenie (·)'],['d','dzielenie (:)']];
const opSel=(label,ans)=>SEL(label,ans,OPS);
const colSum=(nums,op)=>{const W=Math.max(...nums.map(n=>String(n).length))+1;return`<div class="col">${nums.map((n,i)=>(i===nums.length-1?op:' ')+String(n).padStart(W)).join('\n')}\n${'—'.repeat(W+1)}</div>`};
const toRoman=n=>{let s='';for(const[v,r]of [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])while(n>=v){s+=r;n-=v}return s};
const MONTHS=[['styczeń','stycznia',31],['luty','lutego',28],['marzec','marca',31],['kwiecień','kwietnia',30],['maj','maja',31],['czerwiec','czerwca',30],['lipiec','lipca',31],['sierpień','sierpnia',31],['wrzesień','września',30],['październik','października',31],['listopad','listopada',30],['grudzień','grudnia',31]];
const DAYS=['poniedziałek','wtorek','środa','czwartek','piątek','sobota','niedziela'];
const DAYS_W=['w poniedziałek','we wtorek','w środę','w czwartek','w piątek','w sobotę','w niedzielę'];
const DAYSEL=(label,ans)=>SEL(label,ans,[['','— wybierz —'],...DAYS.map(d=>[d,d])]);

/* działy */
const CH=[
 {id:'c1',sym:'+−',name:'Liczby i działania',pages:''},
 {id:'c2',sym:'XIV',name:'Systemy zapisywania liczb',pages:''},
 {id:'c3',sym:'×',name:'Działania pisemne',pages:''},
 {id:'c4',sym:'△',name:'Figury geometryczne',pages:''},
 {id:'c5',sym:'½',name:'Ułamki zwykłe',pages:''},
 {id:'c6',sym:'0,5',name:'Ułamki dziesiętne',pages:''},
 {id:'c7',sym:'cm²',name:'Pola figur',pages:''},
 {id:'c8',sym:'▣',name:'Prostopadłościany i sześciany',pages:''},
 {id:'u',sym:'∑',name:'Powtórka – zadania uzupełniające',pages:''},
 {id:'k',sym:'🦘',name:'Kangur matematyczny',pages:'konkurs'}
];
const C=Object.fromEntries(CH.map(c=>[c.id,c]));
const TOPICS=[
 {id:'addsub',ch:'c1',name:'Dodawanie i odejmowanie'},
 {id:'muldiv',ch:'c1',name:'Mnożenie i dzielenie'},
 {id:'rem',ch:'c1',name:'Dzielenie z resztą'},
 {id:'word',ch:'c1',name:'Zadania tekstowe'},
 {id:'line',ch:'c1',name:'Oś liczbowa'},
 {id:'factor',ch:'c1',name:'Brakujący czynnik'},
 {id:'pow',ch:'c1',name:'Kwadrat i sześcian'},
 {id:'diff',ch:'c1',name:'O ile więcej, o ile mniej'},
 {id:'neigh',ch:'c1',name:'Działania na opisanych liczbach'},
 {id:'age',ch:'c1',name:'Zadania o wieku'},
 {id:'times',ch:'c1',name:'Ile razy więcej, ile mniej'},
 {id:'order',ch:'c1',name:'Kolejność działań'},
 {id:'puzzle',ch:'c1',name:'Zagadki liczbowe'},
 {id:'dec',ch:'c2',name:'System dziesiątkowy'},
 {id:'cmp',ch:'c2',name:'Porównywanie liczb'},
 {id:'mem2',ch:'c2',name:'Rachunki na dużych liczbach'},
 {id:'money',ch:'c2',name:'Jednostki monetarne'},
 {id:'len',ch:'c2',name:'Jednostki długości'},
 {id:'mass',ch:'c2',name:'Jednostki masy'},
 {id:'roman',ch:'c2',name:'System rzymski'},
 {id:'cal',ch:'c2',name:'Kalendarz'},
 {id:'clock',ch:'c2',name:'Godziny i czas'},
 {id:'bin',ch:'c2',name:'System dwójkowy'},
 {id:'wadd',ch:'c3',name:'Dodawanie pisemne'},
 {id:'wsub',ch:'c3',name:'Odejmowanie pisemne'},
 {id:'wmul1',ch:'c3',name:'Mnożenie przez liczbę jednocyfrową'},
 {id:'wmulz',ch:'c3',name:'Mnożenie przez liczby z zerami'},
 {id:'wmulm',ch:'c3',name:'Mnożenie przez liczby wielocyfrowe'},
 {id:'wdiv',ch:'c3',name:'Dzielenie pisemne'},
 {id:'wtext',ch:'c3',name:'Zadania tekstowe z rachunkiem pisemnym'},
 {id:'lines',ch:'c4',name:'Proste, półproste, odcinki'},
 {id:'par',ch:'c4',name:'Proste prostopadłe i równoległe'},
 {id:'ang',ch:'c4',name:'Kąty'},
 {id:'polyg',ch:'c4',name:'Wielokąty'},
 {id:'rect',ch:'c4',name:'Prostokąty, kwadraty i obwody'},
 {id:'circle',ch:'c4',name:'Koła i okręgi'},
 {id:'scale',ch:'c4',name:'Skala i plan'},
 {id:'frpart',ch:'c5',name:'Ułamek jako część całości'},
 {id:'frunit',ch:'c5',name:'Ułamki w jednostkach i liczbach'},
 {id:'frline',ch:'c5',name:'Ułamki na osi liczbowej'},
 {id:'frcmp',ch:'c5',name:'Porównywanie ułamków'},
 {id:'frext',ch:'c5',name:'Rozszerzanie i skracanie ułamków'},
 {id:'frimp',ch:'c5',name:'Ułamki niewłaściwe i liczby mieszane'},
 {id:'fradd',ch:'c5',name:'Dodawanie ułamków'},
 {id:'frsub',ch:'c5',name:'Odejmowanie ułamków'},
 {id:'frword',ch:'c5',name:'Zadania tekstowe z ułamkami'},
 {id:'dcread',ch:'c6',name:'Zapisywanie ułamków dziesiętnych'},
 {id:'dcunits',ch:'c6',name:'Wyrażenia dwumianowane – długość'},
 {id:'dcmass',ch:'c6',name:'Wyrażenia dwumianowane – masa'},
 {id:'dccmp',ch:'c6',name:'Porównywanie ułamków dziesiętnych'},
 {id:'dcline',ch:'c6',name:'Ułamki dziesiętne na osi'},
 {id:'dcadd',ch:'c6',name:'Dodawanie ułamków dziesiętnych'},
 {id:'dcsub',ch:'c6',name:'Odejmowanie ułamków dziesiętnych'},
 {id:'dcword',ch:'c6',name:'Zadania tekstowe z ułamkami dziesiętnymi'},
 {id:'arunit',ch:'c7',name:'Jednostki pola'},
 {id:'argrid',ch:'c7',name:'Pole figury z kratek'},
 {id:'arrect',ch:'c7',name:'Pole prostokąta i kwadratu'},
 {id:'arcomp',ch:'c7',name:'Pole figury złożonej'},
 {id:'arword',ch:'c7',name:'Zadania tekstowe – pola'},
 {id:'cbdesc',ch:'c8',name:'Ściany, krawędzie, wierzchołki'},
 {id:'cbedge',ch:'c8',name:'Suma długości krawędzi'},
 {id:'cbnet',ch:'c8',name:'Siatki prostopadłościanów'},
 {id:'cbsurf',ch:'c8',name:'Pole powierzchni prostopadłościanu'},
 {id:'cbvunit',ch:'c8',name:'Jednostki objętości'},
 {id:'cbvol',ch:'c8',name:'Objętość prostopadłościanu'},
 {id:'cbliter',ch:'c8',name:'Litry i mililitry'},
 {id:'cbword',ch:'c8',name:'Zadania tekstowe – bryły'},
 {id:'mix',ch:'u',name:'Zadania z całego roku'},
 {id:'kang',ch:'k',name:'Zadania z Kangura'}
];
const T=Object.fromEntries(TOPICS.map(t=>[t.id,t]));
const topicsOf=ch=>TOPICS.filter(t=>t.ch===ch);

/* ---------- generatory ---------- */
const G={
addsub(L){
  const v=R(0,2);
  if(v===0){
    const big=L===3,tot=big?1000:100;
    const x=big?R(101,899):R(11,89),z=big?R(101,899):R(11,89),y=tot-x,w=tot-z;
    const ord=L===1?[x,y,z,w]:[x,z,y,w],s=x+y+z+w;
    return{html:'Oblicz w pamięci.'+ex(ord.map(f).join(' + ')+' ='),fields:[{ans:s}],
      path:[{label:`Ile razem dają ${f(x)} i ${f(y)}?`,ans:tot}],
      hint:`Poszukaj dwóch par liczb, które razem dają ${f(tot)}.`,
      expl:`Łączymy składniki w pary: (${f(x)} + ${f(y)}) + (${f(z)} + ${f(w)}) = ${f(tot)} + ${f(tot)} = ${f(s)}.`};
  }
  if(L===3&&R(0,1)){
    const a=R(200,900),b=R(150,600),c=R(100,a+b-50),s1=a+b;
    return{html:'Oblicz.'+ex(`${f(a)} + ${f(b)} − ${f(c)} =`),fields:[{ans:s1-c}],path:[{label:`${f(a)} + ${f(b)} =`,ans:s1}],
      hint:'Gdy są tylko dodawanie i odejmowanie, liczysz po kolei od lewej.',
      expl:`${f(a)} + ${f(b)} = ${f(s1)}, potem ${f(s1)} − ${f(c)} = ${f(s1-c)}.`};
  }
  const add=v===1;let a,b;
  if(L===1){if(add){a=R(11,70);b=R(10,99-a)}else{a=R(30,99);b=R(11,a-5)}}
  else if(L===2){if(add){a=R(105,699);b=R(105,999-a)}else{a=R(300,999);b=R(101,a-20)}}
  else{if(add){a=R(1050,6999);b=R(1050,9999-a)}else{a=R(3000,9999);b=R(1050,a-100)}}
  const res=add?a+b:a-b,op=add?'+':'−',u=L===1?10:L===2?100:1000,bt=b-b%u,m=add?a+bt:a-bt;
  const split=bt>0&&b%u!==0;
  const expl=split?`Rozkładamy ${f(b)} na ${f(bt)} i ${f(b-bt)}: ${f(a)} ${op} ${f(bt)} = ${f(m)}, a ${f(m)} ${op} ${f(b-bt)} = ${f(res)}. Sprawdzenie: ${add?`${f(res)} − ${f(b)} = ${f(a)}`:`${f(res)} + ${f(b)} = ${f(a)}`}.`
    :`${f(a)} ${op} ${f(b)} = ${f(res)}.`;
  return{html:'Oblicz.'+ex(`${f(a)} ${op} ${f(b)} =`),fields:[{ans:res}],
    path:split?[{label:`Najpierw ${op==='+'?'dodaj':'odejmij'} samą ${L===1?'liczbę dziesiątek':L===2?'liczbę setek':'liczbę tysięcy'}: ${f(a)} ${op} ${f(bt)} =`,ans:m}]:[],
    hint:add?'Dodawaj osobno tysiące, setki, dziesiątki i jedności.':'Możesz odjąć najpierw pełne setki lub dziesiątki, a potem resztę.',expl};
},
muldiv(L){
  if(R(0,1)){
    let a,b;if(L===1){a=R(2,5);b=R(11,25)}else if(L===2){a=R(3,9);b=R(24,99)}else{a=R(12,29);b=R(11,25)}
    const bt=b-b%10,bu=b%10,p=a*b;
    return{html:'Oblicz.'+ex(`${a} · ${b} =`),fields:[{ans:p}],
      path:bu?[{label:`${a} · ${bt} =`,ans:a*bt},{label:`${a} · ${bu} =`,ans:a*bu}]:[{label:`${a} · ${bt/10} =`,ans:a*bt/10}],
      hint:bu?`Rozłóż ${b} na ${bt} i ${bu}. Pomnóż każdą część przez ${a} i dodaj wyniki.`:`Pomnóż ${a} przez ${bt/10} i dopisz zero.`,
      expl:bu?`${a} · ${b} = ${a} · ${bt} + ${a} · ${bu} = ${f(a*bt)} + ${f(a*bu)} = ${f(p)}.`:`${a} · ${b} = ${f(p)}.`};
  }
  let d,q;if(L===1){d=R(2,9);q=R(6,20)}else if(L===2){d=R(11,25);q=R(2,9)}else{d=R(12,40);q=R(11,30)}
  const n=d*q,t=Math.floor(q/10)*10;
  return{html:'Oblicz.'+ex(`${f(n)} : ${d} =`),fields:[{ans:q}],
    path:t>0?[{label:`${d} · ${t} =`,ans:d*t},{label:`${f(n)} − ${f(d*t)} =`,ans:n-d*t}]:[],
    hint:`Szukasz liczby, która pomnożona przez ${d} da ${f(n)}.`,
    expl:t>0?`Najpierw ${d} · ${t} = ${f(d*t)}. Zostaje ${f(n)} − ${f(d*t)} = ${f(n-d*t)}, a ${f(n-d*t)} : ${d} = ${q-t}. Razem ${t} + ${q-t} = ${q}. Sprawdzenie: ${d} · ${q} = ${f(n)}.`:`${f(n)} : ${d} = ${q}, bo ${d} · ${q} = ${f(n)}.`};
},
rem(L){
  let d,q;if(L===1){d=R(3,9);q=R(3,10)}else if(L===2){d=R(6,12);q=R(6,15)}else{d=R(11,25);q=R(8,20)}
  const r=R(1,d-1),n=d*q+r;
  return{html:'Wykonaj dzielenie z resztą.'+ex(`${f(n)} : ${d} =`),fields:[{label:'Wynik',ans:q},{label:'Reszta',ans:r}],
    path:[{label:`Największa wielokrotność liczby ${d}, która nie jest większa od ${f(n)}`,ans:d*q}],
    hint:`Znajdź największą wielokrotność liczby ${d}, która nie przekracza ${f(n)}. Reszta musi być mniejsza od ${d}.`,
    expl:`${d} · ${q} = ${f(d*q)}, a ${f(n)} − ${f(d*q)} = ${r}. Zatem ${f(n)} : ${d} = ${q} r. ${r}. Reszta ${r} jest mniejsza od ${d}, więc wynik jest dobry.`};
},
word(L){
  const T1=[
    ()=>{const n=R(12,40),k=R(2,6),nm=P(['Tadeusz','Józef','Adam','Zbigniew']);
      return{html:`Pan ${nm} zrobił drewniany płot składający się z ${n} sztachet. Do przymocowania jednej sztachety zużył ${k} ${plural(k,'wkręt','wkręty','wkrętów')}. Ile wkrętów zużył na cały płot?`,
      ans:n*k,label:'Liczba wkrętów',path:[opSel('Które działanie rozwiąże zadanie?','m')],hint:'Każda sztacheta potrzebuje tyle samo wkrętów. Które działanie pasuje: dodawanie czy mnożenie?',expl:`${n} sztachet po ${k} ${plural(k,'wkręt','wkręty','wkrętów')}: ${n} · ${k} = ${n*k}.`}},
    ()=>{const n=R(3,9),k=R(5,21);
      return{html:`W jednym pudełku jest ${k} kredek. Ile kredek jest w ${n} takich pudełkach?`,ans:n*k,label:'Liczba kredek',path:[opSel('Które działanie rozwiąże zadanie?','m')],
      hint:'Wszystkie pudełka mają tyle samo kredek.',expl:`${n} · ${k} = ${n*k}.`}},
    ()=>{const n=R(3,9),e=R(4,12),t=n*e;
      return{html:`${t} ${plural(t,'cukierek','cukierki','cukierków')} zapakowano po równo do ${n} torebek. Ile cukierków jest w jednej torebce?`,ans:e,label:'W jednej torebce',path:[opSel('Które działanie rozwiąże zadanie?','d')],
      hint:'Dzielimy po równo, więc potrzebne jest dzielenie.',expl:`${t} : ${n} = ${e}, bo ${n} · ${e} = ${t}.`}}
  ];
  const T2=[
    ()=>{const c=P([12,15,18,20,25]);let s;do{s=R(40,130)}while(s%c===0);const q=Math.floor(s/c),r=s%c;
      return{html:`Na wycieczkę jedzie ${s} ${plural(s,'osoba','osoby','osób')}. W jednym busie mieści się ${c} pasażerów. Ile co najmniej busów trzeba zamówić?`,ans:q+1,label:'Liczba busów',
      path:[opSel('Które działanie wykonasz najpierw?','d'),{label:'Ile osób zostanie po zapełnieniu pełnych busów (reszta)?',ans:r}],
      hint:'Podziel z resztą. Pomyśl, co zrobić z osobami, które zostaną.',expl:`${s} : ${c} = ${q} r. ${r}. W ${q} ${plural(q,'busie','busach','busach')} zmieści się ${q*c} osób, a ${r} ${plural(r,'osoba zostanie','osoby zostaną','osób zostanie')}. Potrzebny jest jeszcze jeden bus: ${q} + 1 = ${q+1}.`}},
    ()=>{const p=R(3,9),q=R(2,6),a=R(3,8),b=R(2,6);
      return{html:`Zeszyt kosztuje ${p} zł, a długopis ${q} zł. Ile złotych trzeba zapłacić za ${a} ${plural(a,'zeszyt','zeszyty','zeszytów')} i ${b} ${plural(b,'długopis','długopisy','długopisów')}?`,ans:a*p+b*q,label:'Złotych',
      path:[{label:'Ile kosztują same zeszyty (zł)?',ans:a*p},{label:'Ile kosztują same długopisy (zł)?',ans:b*q}],
      hint:'Policz osobno zeszyty i długopisy, a potem dodaj.',expl:`Zeszyty: ${a} · ${p} = ${a*p} zł. Długopisy: ${b} · ${q} = ${b*q} zł. Razem: ${a*p} + ${b*q} = ${a*p+b*q} zł.`}},
    ()=>{const k=R(3,6),n=R(14,45),t=n*k;
      return{html:`Na wykonanie płotu zużyto ${t} ${plural(t,'wkręt','wkręty','wkrętów')}, po ${k} na każdą sztachetę. Z ilu sztachet składa się płot?`,ans:n,label:'Liczba sztachet',path:[opSel('Które działanie rozwiąże zadanie?','d')],
      hint:'Wiesz, ile było wszystkich wkrętów i ile idzie na jedną sztachetę.',expl:`${t} : ${k} = ${n}, bo ${k} · ${n} = ${t}.`}}
  ];
  const T3=[
    ()=>{const a=R(2,5),p=R(3,7),b=R(2,4),q=R(4,8),cost=a*p+b*q,m=Math.ceil((cost+1)/50)*50;
      return{html:`Mama miała ${m} zł. Kupiła ${a} kg jabłek po ${p} zł za kilogram i ${b} bochenki chleba po ${q} zł. Ile złotych reszty otrzymała?`,ans:m-cost,label:'Reszta (zł)',
      path:[{label:'Ile kosztują jabłka (zł)?',ans:a*p},{label:'Ile kosztują wszystkie zakupy (zł)?',ans:cost}],
      hint:'Najpierw oblicz, ile kosztowały wszystkie zakupy.',expl:`Jabłka: ${a} · ${p} = ${a*p} zł. Chleb: ${b} · ${q} = ${b*q} zł. Zakupy: ${a*p} + ${b*q} = ${cost} zł. Reszta: ${m} − ${cost} = ${m-cost} zł.`}},
    ()=>{let n,k,d;do{n=R(150,320);k=R(12,25);d=R(3,8)}while(k*d>=n);const nm=P(NM);
      return{html:`Książka ma ${n} ${plural(n,'stronę','strony','stron')}. ${nm} czyta codziennie ${k} ${plural(k,'stronę','strony','stron')}. Ile stron zostanie mu do przeczytania po ${d} dniach?`,ans:n-k*d,label:'Liczba stron',
      path:[{label:`Ile stron przeczyta w ciągu ${d} dni?`,ans:k*d}],
      hint:'Oblicz, ile stron przeczyta w ciągu wszystkich dni, i odejmij od całej książki.',expl:`Przez ${d} dni: ${d} · ${k} = ${k*d}. Zostaje: ${n} − ${k*d} = ${n-k*d}.`}},
    ()=>{const c=P([5,8,10,12,15]),q=R(12,40),t=c*q,p=R(20,45);
      return{html:`Sadownik zebrał ${f(t)} kg jabłek i zapakował je do skrzynek po ${c} kg. Każdą skrzynkę sprzedał za ${p} zł. Ile złotych zarobił?`,ans:q*p,label:'Złotych',
      path:[{label:'Ile było skrzynek?',ans:q}],
      hint:'Najpierw oblicz, ile było skrzynek.',expl:`Skrzynki: ${f(t)} : ${c} = ${q}. Zarobek: ${q} · ${p} = ${f(q*p)} zł.`}}
  ];
  const o=P({1:T1,2:T2,3:T3}[L])();
  return{html:o.html,fields:[{label:o.label,ans:o.ans}],path:o.path,hint:o.hint,expl:o.expl};
},
line(L){
  let s=0,step;if(L===1)step=P([1,2]);else if(L===2)step=P([5,10,20,25]);else{step=P([25,50,100,250]);s=P([100,200,500,1000])}
  const j=R(2,5);let p;do{p=R(1,10)}while(p===j);
  const val=s+p*step,mark=R(0,1);
  const ln={labels:[[0,s],[j,s+j*step]],point:mark?null:p};
  const expl=`Od ${f(s)} do ${f(s+j*step)} ${j<5?'są':'jest'} ${j} ${plural(j,'działka','działki','działek')}, więc jedna działka to (${f(s+j*step)} − ${f(s)}) : ${j} = ${f(step)}. ${mark?'Liczba':'Punkt A'} leży ${p} ${plural(p,'działkę','działki','działek')} na prawo od ${f(s)}: ${f(s)} + ${p} · ${f(step)} = ${f(val)}.`;
  const hint='Najpierw oblicz, ile wynosi jedna działka: podziel różnicę podpisanych liczb przez liczbę działek między nimi.';
  const path=[{label:'Ile wynosi jedna działka na osi?',ans:step}];
  if(mark)return{html:`Zaznacz na osi liczbowej liczbę <b>${f(val)}</b>. Kliknij właściwą kreskę.`,line:ln,fields:[{mark:true,ans:p,show:f(val)}],path,hint,expl};
  return{html:'Wpisz współrzędną punktu A zaznaczonego na osi liczbowej.',line:ln,fields:[{label:'A =',ans:val}],path,hint,expl};
},
factor(L){
  let a,x;
  if(L===3&&R(0,2)===0){const b=R(2,9)*10,y=R(2,9)*10,c=b*y;
    return{html:'Uzupełnij.'+ex(`${BOX} : ${b} = ${y}`),fields:[{label:'□ =',ans:c}],path:[opSel('Jakim działaniem znajdziesz □?','m')],hint:'Dzielenie sprawdzamy mnożeniem. Jaka liczba podzielona przez '+b+' da '+y+'?',
      expl:`□ = ${y} · ${b} = ${f(c)}. Sprawdzenie: ${f(c)} : ${b} = ${y}.`}}
  if(L===1){a=R(2,9);x=R(2,9)*10}
  else if(L===2){if(R(0,1)){a=R(2,9);x=R(2,9)*100}else{a=R(2,9)*10;x=P([R(2,9),R(2,9)*10])}}
  else{a=R(2,9)*10;x=R(2,9)*100}
  const c=a*x,lhs=R(0,1)?`${BOX} · ${f(a)}`:`${f(a)} · ${BOX}`;
  const zero=a%10===0?` Możesz skreślić po jednym zerze: ${f(c/10)} : ${a/10} = ${f(x)}.`:'';
  return{html:'Uzupełnij.'+ex(`${lhs} = ${f(c)}`),fields:[{label:'□ =',ans:x}],path:[opSel('Jakim działaniem znajdziesz □?','d')],hint:`Brakujący czynnik to iloczyn podzielony przez znany czynnik: ${f(c)} : ${f(a)}.`,
    expl:`□ = ${f(c)} : ${f(a)} = ${f(x)}.${zero} Sprawdzenie: ${f(x)} · ${f(a)} = ${f(c)}.`};
},
pow(L){
  if(L===1){const n=R(2,10);
    return R(0,1)?{html:'Oblicz.'+ex(`${sq(n)} =`),fields:[{ans:n*n}],path:[],hint:'Kwadrat liczby to ta liczba pomnożona przez samą siebie.',expl:`${sq(n)} = ${n} · ${n} = ${n*n}.`}
      :{html:`Zapisz i oblicz kwadrat liczby ${n}.`,fields:[{ans:n*n}],path:[],hint:`Kwadrat liczby ${n} zapisujemy jako ${sq(n)}.`,expl:`${sq(n)} = ${n} · ${n} = ${n*n}.`}}
  if(L===2){
    if(R(0,1)){const n=R(2,6);return{html:`Zapisz i oblicz sześcian liczby ${n}.`,fields:[{ans:n**3}],path:[{label:`${n} · ${n} =`,ans:n*n}],hint:`Sześcian to ${cu(n)}, czyli ${n} · ${n} · ${n}.`,expl:`${cu(n)} = ${n} · ${n} · ${n} = ${n*n} · ${n} = ${n**3}.`}}
    const n=P([11,12,15,20,30,40,50]);return{html:'Oblicz.'+ex(`${sq(n)} =`),fields:[{ans:n*n}],path:[],hint:`Policz ${n} · ${n}.`,expl:`${sq(n)} = ${n} · ${n} = ${f(n*n)}.`};
  }
  const v=R(0,3);
  if(v===0){const a=R(2,9),b=R(2,4);return{html:'Oblicz.'+ex(`${sq(a)} + ${cu(b)} =`),fields:[{ans:a*a+b**3}],path:[{label:`${sq(a)} =`,ans:a*a},{label:`${cu(b)} =`,ans:b**3}],hint:'Najpierw oblicz potęgi, potem dodaj.',expl:`${sq(a)} = ${a*a}, ${cu(b)} = ${b**3}, więc ${a*a} + ${b**3} = ${a*a+b**3}.`}}
  if(v===1){const a=R(5,12),b=R(2,a-1);return{html:'Oblicz.'+ex(`${sq(a)} − ${sq(b)} =`),fields:[{ans:a*a-b*b}],path:[{label:`${sq(a)} =`,ans:a*a},{label:`${sq(b)} =`,ans:b*b}],hint:'Najpierw oblicz oba kwadraty.',expl:`${sq(a)} = ${a*a}, ${sq(b)} = ${b*b}, więc ${a*a} − ${b*b} = ${a*a-b*b}.`}}
  if(v===2){const a=R(2,6),b=R(2,12-a);return{html:'Oblicz.'+ex(`(${a} + ${b})<sup>2</sup> =`),fields:[{ans:(a+b)**2}],path:[{label:`Ile wynosi ${a} + ${b}?`,ans:a+b}],hint:'Najpierw działanie w nawiasie, potem potęga.',expl:`${a} + ${b} = ${a+b}, a ${sq(a+b)} = ${a+b} · ${a+b} = ${(a+b)**2}.`}}
  const n=R(4,30);return{html:'Oblicz.'+ex(`${cu(10)} − ${sq(n)} =`),fields:[{ans:1000-n*n}],path:[{label:`${sq(n)} =`,ans:n*n}],hint:`${cu(10)} = 10 · 10 · 10.`,expl:`${cu(10)} = 1000, ${sq(n)} = ${n*n}, więc 1000 − ${n*n} = ${1000-n*n}.`};
},
diff(L){
  const rg={1:[[20,99],[2,15]],2:[[100,999],[12,250]],3:[[1000,9999],[105,2500]]}[L];
  const d=R(...rg[1]);let b=Math.max(R(...rg[0]),d+10);const a=b+d,t=R(1,6);
  const H='„O ile większa” i „o ile mniejsza” rozwiązujemy dodawaniem albo odejmowaniem. Zastanów się, która liczba jest większa.';
  const o=[
    ()=>({html:`Liczba ${BOX} jest o ${f(d)} większa od ${f(b)}.`,ans:a,op:'a',expl:`${f(b)} + ${f(d)} = ${f(a)}.`}),
    ()=>({html:`Liczba ${BOX} jest o ${f(d)} mniejsza od ${f(a)}.`,ans:b,op:'s',expl:`${f(a)} − ${f(d)} = ${f(b)}.`}),
    ()=>({html:`Liczba ${f(a)} jest o ${BOX} większa od ${f(b)}.`,ans:d,op:'s',expl:`Różnica: ${f(a)} − ${f(b)} = ${f(d)}.`}),
    ()=>({html:`Liczba ${f(b)} jest o ${BOX} mniejsza od ${f(a)}.`,ans:d,op:'s',expl:`Różnica: ${f(a)} − ${f(b)} = ${f(d)}.`}),
    ()=>({html:`Liczba ${f(a)} jest o ${f(d)} większa od ${BOX}.`,ans:b,op:'s',expl:`Szukana liczba jest mniejsza: ${f(a)} − ${f(d)} = ${f(b)}.`}),
    ()=>({html:`Liczba ${f(b)} jest o ${f(d)} mniejsza od ${BOX}.`,ans:a,op:'a',expl:`Szukana liczba jest większa: ${f(b)} + ${f(d)} = ${f(a)}.`})
  ][t-1]();
  return{html:'Wpisz odpowiednią liczbę w okienko.'+`<div class="expr" style="font-size:clamp(1.45rem,5.5vw,2.1rem)">${o.html}</div>`,fields:[{label:'□ =',ans:o.ans}],
    path:[SEL('Jakim działaniem znajdziesz □?',o.op,[['','— wybierz —'],['a','dodawanie (+)'],['s','odejmowanie (−)']])],hint:H,expl:o.expl};
},
neigh(L){
  const v=R(0,2);
  if(L===1){
    if(v){const a=R(5,40),d=R(3,15),b=a+d;return{html:`Oblicz sumę liczby ${a} i liczby o ${d} od niej większej.`,fields:[{ans:a+b}],path:[{label:`Ile wynosi liczba o ${d} większa od ${a}?`,ans:b}],hint:`Najpierw znajdź liczbę o ${d} większą od ${a}.`,expl:`Liczba o ${d} większa od ${a} to ${a} + ${d} = ${b}. Suma: ${a} + ${b} = ${a+b}.`}}
    const a=R(2,9),d=R(1,6),b=a+d;return{html:`Oblicz iloczyn liczby ${a} i liczby o ${d} od niej większej.`,fields:[{ans:a*b}],path:[{label:`Ile wynosi liczba o ${d} większa od ${a}?`,ans:b}],hint:'Iloczyn to wynik mnożenia.',expl:`Druga liczba: ${a} + ${d} = ${b}. Iloczyn: ${a} · ${b} = ${a*b}.`};
  }
  if(L===2){
    if(v===0){const a=R(3,9),d=R(5,15),b=a+d;return{html:`Oblicz iloczyn liczby ${a} i liczby o ${d} od niej większej.`,fields:[{ans:a*b}],path:[{label:`Ile wynosi liczba o ${d} większa od ${a}?`,ans:b}],hint:'Iloczyn to wynik mnożenia.',expl:`Druga liczba: ${a} + ${d} = ${b}. Iloczyn: ${a} · ${b} = ${a*b}.`}}
    if(v===1){const a=R(30,99),d=R(5,25),b=a-d;return{html:`Oblicz różnicę liczby ${a} i liczby o ${d} od niej mniejszej.`,fields:[{ans:d}],path:[{label:`Ile wynosi liczba o ${d} mniejsza od ${a}?`,ans:b}],hint:'Różnica to wynik odejmowania. Druga liczba jest mniejsza o…?',expl:`Druga liczba: ${a} − ${d} = ${b}. Różnica: ${a} − ${b} = ${d}.`}}
    const b=R(2,9),k=R(2,9),n=b*k,d=n-b;return{html:`Oblicz iloraz liczby ${n} i liczby o ${d} od niej mniejszej.`,fields:[{ans:k}],path:[{label:`Ile wynosi liczba o ${d} mniejsza od ${n}?`,ans:b}],hint:'Iloraz to wynik dzielenia.',expl:`Druga liczba: ${n} − ${d} = ${b}. Iloraz: ${n} : ${b} = ${k}.`};
  }
  if(v===0){const a=R(3,12),k=R(2,5),b=a*k;return{html:`Oblicz iloczyn liczby ${a} i liczby ${k} razy od niej większej.`,fields:[{ans:a*b}],path:[{label:`Ile wynosi liczba ${k} razy większa od ${a}?`,ans:b}],hint:'„Razy większa” oznacza mnożenie.',expl:`Druga liczba: ${a} · ${k} = ${b}. Iloczyn: ${a} · ${b} = ${a*b}.`}}
  if(v===1){const m=R(4,30),k=R(2,6),n=m*k;return{html:`Oblicz iloraz liczby ${n} i liczby ${k} razy od niej mniejszej.`,fields:[{ans:k}],path:[{label:`Ile wynosi liczba ${k} razy mniejsza od ${n}?`,ans:m}],hint:'„Razy mniejsza” oznacza dzielenie.',expl:`Druga liczba: ${n} : ${k} = ${m}. Iloraz: ${n} : ${m} = ${k}.`}}
  const a=R(2,5),d=R(1,3),b=a+d,s=a+b;return{html:`Oblicz kwadrat sumy liczby ${a} i liczby o ${d} od niej większej.`,fields:[{ans:s*s}],path:[{label:`Ile wynosi liczba o ${d} większa od ${a}?`,ans:b},{label:'Ile wynosi suma obu liczb?',ans:s}],hint:'Najpierw suma, potem kwadrat sumy.',expl:`Druga liczba: ${a} + ${d} = ${b}. Suma: ${a} + ${b} = ${s}. Kwadrat sumy: ${sq(s)} = ${s*s}.`};
},
age(L){
  const fem=R(0,1),kid=fem?P(NF):P(NM),y=fem?'a':'y',on=fem?'niej':'niego',sie=fem?'urodziła':'urodził';
  if(L===1){
    const a=R(6,12),d=R(22,36);
    if(R(0,1))return{html:`${kid} ma ${a} ${lat(a)}. Mama jest od ${on} o ${d} ${lat(d)} starsza. Ile lat ma mama?`,fields:[{label:'Wiek mamy',ans:a+d}],path:[SEL('Które działanie?','a',[['','— wybierz —'],['a','dodawanie (+)'],['s','odejmowanie (−)']])],hint:'Mama jest starsza, więc ma więcej lat.',expl:`${a} + ${d} = ${a+d}.`};
    const t=a+d;return{html:`Tata ma ${t} ${lat(t)}, a ${kid} jest o ${d} ${lat(d)} młodsz${y} od taty. Ile lat ma ${kid}?`,fields:[{label:`Wiek: ${kid}`,ans:a}],path:[SEL('Które działanie?','s',[['','— wybierz —'],['a','dodawanie (+)'],['s','odejmowanie (−)']])],hint:'Kto jest młodszy, ma mniej lat.',expl:`${t} − ${d} = ${a}.`};
  }
  if(L===2){
    const a=R(7,13),d=R(22,36),v=R(0,2);
    if(v===0)return{html:`${kid} ma ${a} ${lat(a)} i jest o ${d} ${lat(d)} młodsz${y} od swojej mamy. Ile lat miała mama, gdy ${kid} się ${sie}?`,fields:[{label:'Wiek mamy',ans:d}],
      path:[{label:'Ile lat ma teraz mama?',ans:a+d}],
      hint:'Różnica wieku między dwiema osobami nigdy się nie zmienia.',expl:`Gdy ${kid} się ${sie}, ${fem?'miała':'miał'} 0 lat. Mama jest zawsze o ${d} ${lat(d)} starsza, więc miała wtedy ${d} ${lat(d)}. (Mama ma teraz ${a} + ${d} = ${a+d} ${lat(a+d)}, a ${a+d} − ${a} = ${d}.)`};
    if(v===1){const b=R(a+3,18);return{html:`${kid} ma ${a} ${lat(a)}, a mama jest od ${on} o ${d} ${lat(d)} starsza. Ile lat będzie miała mama, gdy ${kid} będzie mieć ${b} ${lat(b)}?`,fields:[{label:'Wiek mamy',ans:b+d}],
      path:[{label:`Za ile lat ${kid} będzie mieć ${b} ${lat(b)}?`,ans:b-a}],
      hint:'Różnica wieku zostaje taka sama.',expl:`Mama zawsze jest o ${d} ${lat(d)} starsza: ${b} + ${d} = ${b+d}.`}}
    return{html:`${kid} ma ${a} ${lat(a)}. Za ile lat skończy 18 lat?`,fields:[{label:'Za ile lat',ans:18-a}],path:[],hint:'Ile lat brakuje do 18?',expl:`18 − ${a} = ${18-a}.`};
  }
  const v=R(0,2);
  if(v===0){const k=P([3,4]),a=k===3?R(8,13):R(8,11),m=a*k;
    return{html:`${kid} ma ${a} ${lat(a)}, a mama jest ${k} razy starsza. Ile lat miała mama, gdy ${kid} się ${sie}?`,fields:[{label:'Wiek mamy',ans:m-a}],
    path:[{label:'Ile lat ma teraz mama?',ans:m}],
    hint:'Oblicz najpierw obecny wiek mamy, potem różnicę wieku.',expl:`Mama ma ${a} · ${k} = ${m} ${lat(m)}. Różnica wieku: ${m} − ${a} = ${m-a}. Tyle lat miała mama, gdy ${kid} się ${sie}.`}}
  if(v===1){const a=R(7,12),d=R(25,38),n=R(2,8),t=a+d;
    return{html:`${kid} ma ${a} ${lat(a)}, a tata jest od ${on} o ${d} ${lat(d)} starszy. Ile lat razem będą mieli za ${n} ${lat(n)}?`,fields:[{label:'Razem',ans:a+n+t+n}],
    path:[{label:'Ile lat ma teraz tata?',ans:t},{label:`Ile lat będzie miał tata za ${n} ${lat(n)}?`,ans:t+n}],
    hint:'Za kilka lat oboje będą starsi o tyle samo lat.',expl:`Tata ma teraz ${a} + ${d} = ${t}. Za ${n} ${lat(n)}: ${kid} ${a+n}, tata ${t+n}. Razem: ${a+n} + ${t+n} = ${a+n+t+n}.`}}
  const m=R(30,42),g=R(22,30),k=R(5,14),b=m+g;
  return{html:`Mama ma ${m} ${lat(m)}. Babcia jest od mamy o ${g} ${lat(g)} starsza, a ${kid} jest o ${m-k} ${lat(m-k)} młodsz${y} od mamy. Ile lat mają wszyscy razem?`,fields:[{label:'Razem',ans:m+b+k}],
    path:[{label:'Ile lat ma babcia?',ans:b},{label:`Ile lat ma ${kid}?`,ans:k}],
    hint:'Oblicz osobno wiek babci i dziecka, potem dodaj trzy liczby.',expl:`Babcia: ${m} + ${g} = ${b}. ${kid}: ${m} − ${m-k} = ${k}. Razem: ${m} + ${b} + ${k} = ${m+b+k}.`};
},
times(L){
  const A=P(NF),B=P(NF.filter(n=>n!==A)),C=P(NM);
  const cx=P([
    {intro:'W wyborach na najsympatyczniejszego ucznia',v:'otrzymała',u:n=>plural(n,'głos','głosy','głosów'),g:'głosów',q:'Ile głosów otrzymało każde dziecko?'},
    {intro:'Podczas zbiórki kasztanów',v:'zebrała',u:()=>'kg',g:'kasztanów',q:'Ile kilogramów kasztanów zebrało każde dziecko?'},
    {intro:'W szkolnym konkursie matematycznym',v:'zdobyła',u:n=>plural(n,'punkt','punkty','punktów'),g:'punktów',q:'Ile punktów zdobyło każde dziecko?'}
  ]);
  const d=R(3,12),k=L===1?2:R(2,4),more2=L>1&&R(0,1),more3=L>1&&R(0,1);
  let a,b,c,ref,txt;
  if(L<3){a=R(8,25)*k;b=more2?a+d:a-d;c=more3?a*k:a/k;ref=A}
  else{b=R(6,20)*k;a=more2?b-d:b+d;c=more3?b*k:b/k;ref=B}
  const fields=[{label:A,ans:a},{label:B,ans:b},{label:C,ans:c}];
  txt=`${cx.intro} ${A} ${cx.v} ${a} ${cx.u(a)}, ${B} o ${d} ${cx.u(d)} ${more2?'więcej':'mniej'}, a ${C} ${k} razy ${more3?'więcej':'mniej'} ${cx.g} niż ${ref}. ${cx.q}`;
  if(L===3){txt+=' Ile to razem?';fields.push({label:'Razem',ans:a+b+c})}
  const refv=L<3?a:b;
  let expl=`${A}: ${a}. ${B}: ${a} ${more2?'+':'−'} ${d} = ${b}. ${C}: ${refv} ${more3?'·':':'} ${k} = ${c}.`;
  if(L===3)expl+=` Razem: ${a} + ${b} + ${c} = ${a+b+c}.`;
  return{html:txt,fields,path:[],hint:'„O … mniej/więcej” to odejmowanie lub dodawanie, a „… razy mniej/więcej” to dzielenie lub mnożenie.',expl};
},
order(L){
  const v=R(0,2);let e,steps,res,first;
  if(L===1){
    if(v===0){const c=R(2,5),q=R(2,9),b=c*q,a=R(q+5,60),d=R(1,20);e=`${a} − ${b} : ${c} + ${d}`;res=a-q+d;first=q;steps=[`${b} : ${c} = ${q}`,`${a} − ${q} = ${a-q}`,`${a-q} + ${d} = ${res}`]}
    else if(v===1){const a=R(5,50),b=R(2,9),c=R(2,9);e=`${a} + ${b} · ${c}`;res=a+b*c;first=b*c;steps=[`${b} · ${c} = ${b*c}`,`${a} + ${b*c} = ${res}`]}
    else{const a=R(2,12),b=R(2,12),c=R(2,5);e=`(${a} + ${b}) · ${c}`;res=(a+b)*c;first=a+b;steps=[`${a} + ${b} = ${a+b}`,`${a+b} · ${c} = ${res}`]}
  }else if(L===2){
    if(v===0){const den=R(2,9),q=R(2,12),a=den*q,c=R(2,6),d=R(2,6),b=den+c*d;e=`${a} : (${b} − ${c} · ${d})`;res=q;first=c*d;steps=[`${c} · ${d} = ${c*d}`,`${b} − ${c*d} = ${den}`,`${a} : ${den} = ${q}`]}
    else if(v===1){const a=R(2,9),b=R(2,12),d=R(2,9),qq=R(1,a*b-1),c=d*qq;e=`${a} · ${b} − ${c} : ${d}`;res=a*b-qq;first=a*b;steps=[`${a} · ${b} = ${a*b}`,`${c} : ${d} = ${qq}`,`${a*b} − ${qq} = ${res}`]}
    else{const c=R(2,9),q=R(2,9),b=R(1,30),a=b+c*q,d=R(2,9),g=R(2,9);e=`(${a} − ${b}) : ${c} + ${d} · ${g}`;res=q+d*g;first=c*q;steps=[`${a} − ${b} = ${c*q}`,`${c*q} : ${c} = ${q}`,`${d} · ${g} = ${d*g}`,`${q} + ${d*g} = ${res}`]}
  }else{
    if(v===0){let a,b,c,d,df;do{a=R(6,12);d=R(1,8);df=R(2,6);c=d+df;b=R(2,9)}while(a*a<=b*df);e=`${sq(a)} − ${b} · (${c} − ${d})`;res=a*a-b*df;first=df;steps=[`${c} − ${d} = ${df}`,`${sq(a)} = ${a*a}`,`${b} · ${df} = ${b*df}`,`${a*a} − ${b*df} = ${res}`]}
    else if(v===1){const d=R(2,9),q=R(2,9),b=R(2,20),c=R(2,20),a=b+c+d*q,g=R(2,6);e=`(${a} − (${b} + ${c})) : ${d} · ${g}`;res=q*g;first=b+c;steps=[`${b} + ${c} = ${b+c}`,`${a} − ${b+c} = ${d*q}`,`${d*q} : ${d} = ${q}`,`${q} · ${g} = ${res}`]}
    else{const base=P([2,3]),ex2=base===2?3:2,pw=base**ex2;let s,c,q,a;do{s=R(2,9);c=R(1,s-1);q=R(2,9);a=R(2,9)}while(pw*a<=q);const d=s-c,b=s*q;
      e=`${base}<sup>${ex2}</sup> · ${a} − ${b} : (${c} + ${d})`;res=pw*a-q;first=s;steps=[`${c} + ${d} = ${s}`,`${base}<sup>${ex2}</sup> = ${pw}`,`${pw} · ${a} = ${pw*a}`,`${b} : ${s} = ${q}`,`${pw*a} − ${q} = ${res}`]}
  }
  return{html:'Oblicz, pamiętając o kolejności wykonywania działań.'+ex(e+' ='),fields:[{ans:res}],
    path:[{label:'Wynik działania, które wykonasz jako pierwsze',ans:first}],
    hint:'Kolejność: nawiasy, potęgi, potem mnożenie i dzielenie (od lewej), na końcu dodawanie i odejmowanie (od lewej).',expl:'Po kolei: '+steps.join('; ')+'.'};
},
puzzle(L){
  if(L===1){const x=R(5,40),d=R(2,20),y=x+d,S=x+y;
    return{html:`Suma dwóch liczb jest równa ${S}. Jedna z nich jest o ${d} większa od drugiej. Jakie to liczby?`,fields:[{label:'Mniejsza',ans:x},{label:'Większa',ans:y}],
    path:[{label:`Ile wynosi suma po odjęciu nadwyżki (${S} − ${d})?`,ans:S-d}],
    hint:`Gdyby odjąć od sumy nadwyżkę ${d}, zostałyby dwie równe liczby.`,expl:`${S} − ${d} = ${S-d}, a ${S-d} : 2 = ${x}. Mniejsza liczba to ${x}, większa ${x} + ${d} = ${y}. Sprawdzenie: ${x} + ${y} = ${S}.`}}
  if(L===2){const k=P([2,2,3]),m=R(8,35),x=k*m,y=R(10,60),S=x+y,N=m+y;
    return{html:`Suma dwóch liczb jest równa ${S}. Jeżeli jeden z jej składników podzielimy przez ${k}, to nowa suma wyniesie ${N}. Jakie to liczby?`,fields:[{label:`Dzielona przez ${k}`,ans:x},{label:'Druga liczba',ans:y}],
    path:[{label:'O ile zmniejszyła się suma?',ans:S-N}],
    hint:`Suma zmniejszyła się o ${S} − ${N}. O ile zmniejszył się składnik po podzieleniu przez ${k}?`,
    expl:`Suma zmalała o ${S} − ${N} = ${S-N}. ${k===2?`Po podzieleniu przez 2 liczba straciła swoją połowę, więc połowa tej liczby to ${S-N}, a cała liczba ${S-N} · 2 = ${x}.`:`Po podzieleniu przez 3 liczba straciła dwie trzecie, więc ${S-N} : 2 = ${m} to jedna trzecia, a cała liczba ${m} · 3 = ${x}.`} Druga liczba: ${S} − ${x} = ${y}.`}}
  if(R(0,1)){const k=R(2,4),x=R(5,30),y=R(10,60),S=x+y,N=k*x+y;
    return{html:`Suma dwóch liczb jest równa ${S}. Jeżeli jeden ze składników pomnożymy przez ${k}, to nowa suma wyniesie ${N}. Jakie to liczby?`,fields:[{label:`Mnożona przez ${k}`,ans:x},{label:'Druga liczba',ans:y}],
    path:[{label:'O ile wzrosła suma?',ans:N-S}],
    hint:`O ile wzrosła suma? Ten wzrost to ${k-1} ${plural(k-1,'kopia','kopie','kopii')} mnożonej liczby.`,
    expl:`Suma wzrosła o ${N} − ${S} = ${N-S}. Po pomnożeniu przez ${k} doszło ${k-1} razy tyle co ta liczba: ${N-S} : ${k-1} = ${x}. Druga liczba: ${S} − ${x} = ${y}.`}}
  const x=R(2,9),k=R(2,5),y=x*k,p=x*y;
  return{html:`Iloczyn dwóch liczb jest równy ${p}. Jedna z nich jest ${k} razy większa od drugiej. Jakie to liczby?`,fields:[{label:'Mniejsza',ans:x},{label:'Większa',ans:y}],
    path:[{label:'Ile wynosi (mniejsza liczba) · (mniejsza liczba)?',ans:p/k}],
    hint:`Mniejsza liczba pomnożona przez siebie daje ${p} : ${k}.`,expl:`Mniejsza · (${k} · mniejsza) = ${p}, więc mniejsza · mniejsza = ${p} : ${k} = ${p/k}. Ponieważ ${x} · ${x} = ${x*x}, mniejsza to ${x}, a większa ${x} · ${k} = ${y}.`};
}
};

/* ====== DZIAŁ 2: SYSTEMY ZAPISYWANIA LICZB ====== */
Object.assign(G,{
dec(L){
  if(L===1){
    const n=R(1000,9999),pl=P([[100,'setek'],[10,'dziesiątek']]),dg=Math.floor(n/pl[0])%10;
    const nm={100:'setek',10:'dziesiątek',1000:'tysięcy'}[pl[0]];
    return{html:`Jaka cyfra stoi na miejscu ${nm} w liczbie ${f(n)}?`,fields:[{label:'Cyfra',ans:dg}],
      path:[{label:`Podziel ${f(n)} przez ${f(pl[0])} i zapisz część całkowitą wyniku. Ile wynosi?`,ans:Math.floor(n/pl[0])}],
      hint:`Podziel liczbę przez ${f(pl[0])} i zostaw samą cyfrę jedności wyniku.`,
      expl:`${f(n)} : ${f(pl[0])} = ${Math.floor(n/pl[0])} (część całkowita). Ostatnia cyfra tego wyniku to ${dg}, więc na miejscu ${nm} stoi ${dg}.`};
  }
  if(L===2){
    const x=R(2,9),y=R(0,9),z=R(0,9),w=R(1,9),a=x*1000+y*100,n=a+z*10+w;
    return{html:`Zapisz liczbę złożoną z: ${x} ${plural(x,'tysiąca','tysięcy','tysięcy')}, ${y} setek, ${z} dziesiątek i ${w} jedności.`,fields:[{label:'Liczba',ans:n}],
      path:[{label:'Ile to tysiące i setki razem?',ans:a}],hint:'Zapisz każdą część liczbą, a potem dodaj. Brak setek lub dziesiątek oznacza cyfrę 0.',
      expl:`${x} · 1 000 + ${y} · 100 + ${z} · 10 + ${w} = ${f(a)} + ${z*10} + ${w} = ${f(n)}.`};
  }
  let ds;do{ds=shuffle([0,1,2,3,4,5,6,7,8,9]).slice(0,4)}while(!ds.includes(0));
  const nz=ds.filter(d=>d>0).sort((p,q)=>p-q),first=nz[0],rest=ds.slice().sort((p,q)=>p-q);rest.splice(rest.indexOf(first),1);
  const n=first*1000+rest[0]*100+rest[1]*10+rest[2];
  return{html:`Z cyfr ${ds.slice().sort((p,q)=>p-q).join(', ')} (każdej użyj dokładnie raz) ułóż najmniejszą liczbę czterocyfrową.`,fields:[{label:'Liczba',ans:n}],
    path:[{label:'Którą cyfrą musi zaczynać się ta liczba?',ans:first}],
    hint:'Liczba nie może zaczynać się od zera. Pozostałe cyfry ustaw od najmniejszej.',
    expl:`Zero nie może stać na początku, więc pierwsza cyfra to najmniejsza spośród pozostałych: ${first}. Resztę cyfr ustawiamy rosnąco: ${rest.join(', ')}. Wychodzi ${f(n)}.`};
},
cmp(L){
  if(L===1){
    const t=R(2,8);let a=t*1000+R(0,999),b=t*1000+R(0,999),c=(t+P([-1,1]))*1000+R(0,999);
    const set=new Set([a,b,c]);if(set.size<3){a=t*1000+R(100,449);b=t*1000+R(450,999)}
    const arr=shuffle([a,b,c]),mx=Math.max(...arr);
    return{html:`Wpisz największą z liczb: ${arr.map(f).join(', ')}.`,fields:[{label:'Największa',ans:mx}],
      path:[{label:'Jaka jest największa cyfra tysięcy wśród tych liczb?',ans:Math.max(...arr.map(x=>Math.floor(x/1000)))}],
      hint:'Porównuj liczby od najwyższego rzędu: najpierw tysiące, potem setki.',expl:`Porównujemy od tysięcy. Największa cyfra tysięcy to ${Math.max(...arr.map(x=>Math.floor(x/1000)))}. Jeśli kilka liczb ma ją taką samą, patrzymy na setki. Największa liczba to ${f(mx)}.`};
  }
  if(L===2){
    const a=R(1200,6000),d=R(12,400),b=a+d;
    return{html:`Ile liczb naturalnych leży między liczbą ${f(a)} a liczbą ${f(b)}? (Nie licz samych ${f(a)} i ${f(b)}.)`,fields:[{label:'Liczb',ans:d-1}],
      path:[{label:`Ile wynosi różnica ${f(b)} − ${f(a)}?`,ans:d}],hint:'Odejmij mniejszą liczbę od większej. Same końce nie wchodzą do liczenia.',
      expl:`${f(b)} − ${f(a)} = ${d}. Między dwiema liczbami jest o jedną mniej: ${d} − 1 = ${d-1}. Przykład: między 5 a 8 są 6 i 7, a 8 − 5 = 3, więc 3 − 1 = 2.`};
  }
  const a=R(60,400)*2,d=R(10,150)*2,b=a+d;
  return{html:`Ile liczb parzystych leży między liczbą ${f(a)} a liczbą ${f(b)}? (Nie licz ${f(a)} i ${f(b)}.)`,fields:[{label:'Liczb parzystych',ans:d/2-1}],
    path:[{label:`Ile wynosi różnica ${f(b)} − ${f(a)}?`,ans:d}],hint:'Co druga liczba jest parzysta. Policz, ile jest „kroków” co 2.',
    expl:`${f(b)} − ${f(a)} = ${d}. Parzyste są co drugą liczbą, więc kroków co 2 jest ${d} : 2 = ${d/2}. Bez końców zostaje ${d/2} − 1 = ${d/2-1}.`};
},
mem2(L){
  if(L===1){
    const x=R(11,89)*100,y=R(11,89)*100,add=R(0,1)||x<=y;let a=x,b=y;if(!add&&a<b){a=y;b=x}
    const res=add?a+b:a-b,op=add?'+':'−';
    return{html:'Oblicz w pamięci.'+ex(`${f(a)} ${op} ${f(b)} =`),fields:[{ans:res}],
      path:[{label:`${a/100} setek ${op} ${b/100} setek to ile setek?`,ans:res/100}],hint:'Licz setkami: policz, ile setek jest w każdej liczbie.',
      expl:`${a/100} setek ${op} ${b/100} setek = ${res/100} setek, czyli ${f(res)}.`};
  }
  if(L===2){
    const a=R(12,99),m=P([10,100,1000]),n=a*m,mul=R(0,1);
    if(mul){const b=P([2,3,4,5,6,7,8,9])*10;return{html:'Oblicz.'+ex(`${f(a*10)} · ${b} =`),fields:[{ans:a*b*10}],
      path:[{label:`Bez zer: ${a} · ${b/10} =`,ans:a*b/10}],hint:'Pomnóż liczby bez zer, a potem dopisz wszystkie zera.',
      expl:`${a} · ${b/10} = ${a*b/10}. Dopisujemy 2 zera (jedno z ${f(a*10)} i jedno z ${b}): ${f(a*b*10)}.`}}
    const den=P([10,100]),q=a*P([1,10]),N=q*den;return{html:'Oblicz.'+ex(`${f(N)} : ${den} =`),fields:[{ans:q}],path:[{label:`Ile zer skreślasz w obu liczbach? (dzielenie przez ${den})`,ans:String(den).length-1}],hint:`Dzielenie przez ${den} to skreślenie ${String(den).length-1} ${plural(String(den).length-1,'zera','zer','zer')} z końca.`,expl:`${f(N)} : ${den} = ${f(q)}, bo skreślamy ${String(den).length-1} ${plural(String(den).length-1,'zero','zera','zer')} z końca.`};
  }
  const a=R(12,99),b=P([2,3,4,5,6,7,8,9]),z=P([[100,1],[1000,2],[10000,3]]);
  const n=a*b*10;
  const m=P([10,20,30,40,50,60,70,80,90]),q=R(2,9),N=m*q*1000;
  return R(0,1)?{html:'Oblicz.'+ex(`${f(N)} : ${m} =`),fields:[{ans:N/m}],path:[{label:`Skreśl zera: ${f(N/10)} : ${m/10} =`,ans:N/m}],hint:'Skreśl po tyle samo zer w obu liczbach.',
    expl:`Skreślamy po jednym zerze: ${f(N/10)} : ${m/10} = ${f(N/m)}.`}
  :{html:'Oblicz.'+ex(`${f(a*100)} · ${b*10} =`),fields:[{ans:a*b*1000}],path:[{label:`Bez zer: ${a} · ${b} =`,ans:a*b}],hint:'Pomnóż liczby bez zer, potem dopisz zera.',
    expl:`${a} · ${b} = ${a*b}, a dopisujemy 3 zera (dwa z ${f(a*100)} i jedno z ${b*10}): ${f(a*b*1000)}.`};
},
money(L){
  if(L===1){
    const z=R(2,19),g=R(5,95);
    return{html:`Zamień ${z} zł ${g} gr na grosze.`,fields:[{label:'Groszy',ans:z*100+g}],path:[{label:`Ile groszy to ${z} zł?`,ans:z*100}],hint:'1 zł = 100 gr.',expl:`${z} zł = ${z} · 100 gr = ${z*100} gr. Razem ${z*100} + ${g} = ${z*100+g} gr.`};
  }
  if(L===2){
    const a=R(1,4)*100+R(1,9)*10,b=R(2,6)*100+R(1,9)*10,paid=Math.ceil((a+b+1)/1000)*1000;
    return{html:`Bułka kosztuje ${Math.floor(a/100)} zł ${a%100} gr, a sok ${Math.floor(b/100)} zł ${b%100} gr. Zapłacono ${paid/100} zł. Ile groszy reszty?`,fields:[{label:'Reszta (gr)',ans:paid-a-b}],
      path:[{label:'Ile groszy kosztują zakupy razem?',ans:a+b}],hint:'Zamień wszystko na grosze, dodaj ceny i odejmij od zapłaconej kwoty.',
      expl:`${a} + ${b} = ${a+b} gr. Zapłacono ${paid} gr. Reszta: ${paid} − ${a+b} = ${paid-a-b} gr.`};
  }
  const k=R(3,7),p=R(2,9)*100+R(1,9)*10,cost=k*p,paid=Math.ceil((cost+1)/1000)*1000;
  return{html:`Jeden zeszyt kosztuje ${Math.floor(p/100)} zł ${p%100} gr. Kupiono ${k} takich zeszytów i zapłacono ${paid/100} zł. Ile groszy reszty?`,fields:[{label:'Reszta (gr)',ans:paid-cost}],
    path:[{label:'Ile groszy kosztuje jeden zeszyt?',ans:p},{label:`Ile groszy kosztuje ${k} zeszytów?`,ans:cost}],hint:'Najpierw cena jednego w groszach, potem mnożenie, na końcu odejmowanie od zapłaconej kwoty.',
    expl:`Jeden zeszyt: ${p} gr. ${k} zeszytów: ${k} · ${p} = ${cost} gr. Reszta: ${paid} − ${cost} = ${paid-cost} gr.`};
},
len(L){
  if(L===1){
    if(R(0,1)){const m=R(2,19),c=R(5,95);return{html:`Zamień ${m} m ${c} cm na centymetry.`,fields:[{label:'Centymetrów',ans:m*100+c}],path:[{label:`Ile centymetrów to ${m} m?`,ans:m*100}],hint:'1 m = 100 cm.',expl:`${m} m = ${m*100} cm. Razem ${m*100} + ${c} = ${m*100+c} cm.`}}
    const c=R(3,19),mm=R(1,9);return{html:`Zamień ${c} cm ${mm} mm na milimetry.`,fields:[{label:'Milimetrów',ans:c*10+mm}],path:[{label:`Ile milimetrów to ${c} cm?`,ans:c*10}],hint:'1 cm = 10 mm.',expl:`${c} cm = ${c*10} mm. Razem ${c*10} + ${mm} = ${c*10+mm} mm.`};
  }
  if(L===2){
    const k1=R(1,4),m1=R(1,9)*50,k2=R(1,3),m2=R(1,9)*50,tot=(k1+k2)*1000+m1+m2;
    return{html:`Oblicz w metrach: ${k1} km ${m1} m + ${k2} km ${m2} m.`,fields:[{label:'Metrów',ans:tot}],path:[{label:`Ile metrów to ${k1} km ${m1} m?`,ans:k1*1000+m1}],hint:'1 km = 1 000 m. Zamień oba odcinki na metry i dodaj.',
      expl:`${k1} km ${m1} m = ${f(k1*1000+m1)} m, ${k2} km ${m2} m = ${f(k2*1000+m2)} m. Razem ${f(tot)} m.`};
  }
  const a=R(1,2)*1000+R(1,9)*100,b=R(3,9)*100+R(0,9)*10,c=R(1,2)*1000+R(0,9)*50,goal=5000;let s=a+b+c;const total=s<goal?goal:Math.ceil((s+100)/1000)*1000;
  return{html:`Franek przeszedł ${kmm(a)}, potem ${b} m, a na końcu ${kmm(c)}. Ile metrów brakuje mu do ${f(total)} m?`,fields:[{label:'Brakuje (m)',ans:total-s}],
    path:[{label:'Ile metrów przeszedł razem?',ans:s}],hint:'Zamień kilometry na metry, dodaj trzy odcinki i odejmij od celu.',
    expl:`${f(a)} + ${f(b)} + ${f(c)} = ${f(s)} m. Brakuje ${f(total)} − ${f(s)} = ${f(total-s)} m.`};
},
mass(L){
  if(L===1){
    if(R(0,1)){const k=R(2,9),g=R(1,9)*50;return{html:`Zamień ${k} kg ${g} g na gramy.`,fields:[{label:'Gramów',ans:k*1000+g}],path:[{label:`Ile gramów to ${k} kg?`,ans:k*1000}],hint:'1 kg = 1 000 g.',expl:`${k} kg = ${f(k*1000)} g. Razem ${f(k*1000+g)} g.`}}
    const d=R(5,95);return{html:`Ile gramów to ${d} dag?`,fields:[{label:'Gramów',ans:d*10}],path:[],hint:'1 dag = 10 g.',expl:`${d} · 10 = ${d*10} g.`};
  }
  if(L===2){
    const a=R(1,3)*1000+R(1,9)*100,b=R(2,9)*100,tot=a+b;
    return{html:`Worek cukru waży ${Math.floor(a/1000)} kg ${a%1000} g. Wsypano do niego jeszcze ${b} g. Ile gramów waży worek?`,fields:[{label:'Gramów',ans:tot}],path:[{label:`Ile gramów waży worek na początku?`,ans:a}],hint:'Zamień kilogramy na gramy.',expl:`${Math.floor(a/1000)} kg ${a%1000} g = ${f(a)} g. Razem ${f(a)} + ${b} = ${f(tot)} g.`};
  }
  const n=R(3,8),p=R(2,9)*100+50,k=R(2,5),q=R(1,2)*1000+250,tot=n*p+k*q;
  return{html:`W skrzynce jest ${n} ${plural(n,'paczka','paczki','paczek')} po ${p} g oraz ${k} ${plural(k,'paczka','paczki','paczek')} po ${Math.floor(q/1000)} kg ${q%1000} g. Ile gramów waży cały towar?`,fields:[{label:'Gramów',ans:tot}],
    path:[{label:`Ile gramów ważą paczki po ${p} g?`,ans:n*p},{label:`Ile gramów ważą paczki po ${f(q)} g?`,ans:k*q}],hint:'Policz osobno oba rodzaje paczek, potem dodaj.',
    expl:`${n} · ${p} = ${f(n*p)} g. ${k} · ${f(q)} = ${f(k*q)} g. Razem ${f(tot)} g.`};
},
roman(L){
  if(L===1){
    const n=R(11,39),t=n-n%10;
    return{html:`Zapisz liczbę ${toRoman(n)} cyframi arabskimi.`,fields:[{label:'Liczba',ans:n}],path:[{label:`Ile wynosi ${toRoman(t)}?`,ans:t}],hint:'I = 1, V = 5, X = 10. Przy zapisie jak IX czy IV mniejsza cyfra przed większą się odejmuje.',expl:`${toRoman(t)} = ${t}, a ${toRoman(n%10)||'0'} = ${n%10}. Razem ${n}.`};
  }
  if(L===2){
    const n=R(41,399),t=n-n%10;
    return{html:`Zapisz liczbę ${toRoman(n)} cyframi arabskimi.`,fields:[{label:'Liczba',ans:n}],path:[{label:`Ile wynosi ${toRoman(t)}? (część bez jedności)`,ans:t}],hint:'L = 50, C = 100. Jeśli mniejsza cyfra stoi przed większą, odejmujemy ją (XL = 40, XC = 90).',expl:`${toRoman(t)} = ${t}${n%10?`, a ${toRoman(n%10)} = ${n%10}`:''}. Razem ${n}.`};
  }
  const a=R(21,199),b=R(21,199),s=a+b;
  return{html:`Oblicz i wpisz wynik cyframi arabskimi: ${toRoman(a)} + ${toRoman(b)}.`,fields:[{label:'Suma',ans:s}],path:[{label:`Ile wynosi ${toRoman(a)}?`,ans:a},{label:`Ile wynosi ${toRoman(b)}?`,ans:b}],
    hint:'Najpierw zamień oba zapisy na zwykłe liczby.',expl:`${toRoman(a)} = ${a}, ${toRoman(b)} = ${b}. Suma: ${a} + ${b} = ${s}.`};
},
cal(L){
  if(L===1){
    const i=R(0,10),a=MONTHS[i],b=MONTHS[i+1];
    return{html:`Ile dni mają razem ${a[1]==='lutego'?'luty (rok nieprzestępny)':a[0]} i ${b[0]} (rok nieprzestępny)?`.replace('stycznia',''),fields:[{label:'Dni',ans:a[2]+b[2]}],path:[{label:`Ile dni ma ${a[0]}?`,ans:a[2]}],hint:'Przypomnij sobie, które miesiące mają 30, 31 lub 28 dni.',expl:`${a[0]}: ${a[2]} dni, ${b[0]}: ${b[2]} dni. Razem ${a[2]+b[2]}.`};
  }
  if(L===2){
    const i=R(0,10),a=MONTHS[i],b=MONTHS[i+1],w=R(0,6),nx=(w+a[2])%7;
    return{html:`W roku nieprzestępnym 1 ${a[1]} wypada ${DAYS_W[w]}. W jaki dzień tygodnia wypada 1 ${b[1]}?`,fields:[DAYSEL('Dzień tygodnia',DAYS[nx])],
      path:[{label:`Ile dni ma ${a[0]}?`,ans:a[2]},{label:'Ile dni zostaje po odjęciu pełnych tygodni (reszta z dzielenia przez 7)?',ans:a[2]%7}],
      hint:'Tydzień ma 7 dni. Policz, ile dni zostaje po pełnych tygodniach, i przesuń się o tyle dni w przód.',
      expl:`${a[0]} ma ${a[2]} dni: ${a[2]} : 7 = ${Math.floor(a[2]/7)} r. ${a[2]%7}. Po pełnych tygodniach przesuwamy się o ${a[2]%7} ${plural(a[2]%7,'dzień','dni','dni')} z dnia „${DAYS[w]}”, czyli wypada ${DAYS_W[nx]}.`};
  }
  const i=R(0,9),a=MONTHS[i],m=MONTHS[i+1],c=MONTHS[i+2],d1=R(5,25),d2=R(3,28);
  const rest=a[2]-d1,tot=rest+m[2]+d2;
  return{html:`Ile dni mija od ${d1} ${a[1]} do ${d2} ${c[1]} (w roku nieprzestępnym)?`,fields:[{label:'Dni',ans:tot}],
    path:[{label:`Ile dni zostaje od ${d1} ${a[1]} do końca miesiąca?`,ans:rest},{label:`Ile dni ma ${m[0]}?`,ans:m[2]}],hint:'Dodaj: dni do końca pierwszego miesiąca, cały miesiąc w środku i dni z ostatniego miesiąca.',
    expl:`Do końca ${a[1]}: ${a[2]} − ${d1} = ${rest}. Cały ${m[0]}: ${m[2]}. Od początku ${c[0]==='maj'?'maja':c[1]} do ${d2} dnia: ${d2}. Razem ${rest} + ${m[2]} + ${d2} = ${tot}.`};
},
clock(L){
  if(L===1){
    const h=R(7,15),m=R(5,55),dur=R(25,95),e=h*60+m+dur,h2=Math.floor(e/60),m2=e%60;
    const ft=(a,b)=>`${a}:${String(b).padStart(2,'0')}`;
    const m1=m%5===0?m:Math.ceil(m/5)*5,e2=h*60+m1+dur;const H2=Math.floor(e2/60),M2=e2%60;
    return{html:`Lekcja zaczęła się o ${ft(h,m1)}, a skończyła o ${ft(H2,M2)}. Ile minut trwała?`,fields:[{label:'Minut',ans:dur}],
      path:[{label:`Ile minut mija od ${ft(h,m1)} do ${m1===0?ft(h,0):ft(h+1,0)}?`,ans:m1===0?0:60-m1}],hint:'Policz minuty do najbliższej pełnej godziny, potem dolicz resztę.',
      expl:`Liczymy minuty od północy: ${ft(H2,M2)} to ${H2*60+M2} min, ${ft(h,m1)} to ${h*60+m1} min. Różnica: ${H2*60+M2} − ${h*60+m1} = ${dur} minut.`};
  }
  if(L===2){
    const h=R(8,18),m=R(0,11)*5,dur=R(61,170),e=h*60+m+dur,fh=Math.floor(e/60),fm=e%60,ft=(a,b)=>`${a}:${String(b).padStart(2,'0')}`;
    return{html:`Film zaczyna się o ${ft(h,m)} i trwa ${dur} minut. O której godzinie się skończy?`,fields:[{label:'Godzina',ans:fh},{label:'Minuty',ans:fm}],
      path:[{label:`Ile pełnych godzin jest w ${dur} minutach?`,ans:Math.floor(dur/60)},{label:'Ile minut zostaje?',ans:dur%60}],hint:'Zamień minuty na godziny i minuty (1 godzina = 60 minut), potem dodaj do godziny startu.',
      expl:`${dur} min = ${Math.floor(dur/60)} h ${dur%60} min. ${ft(h,m)} + ${Math.floor(dur/60)} h = ${ft(h+Math.floor(dur/60),m)}, a po dodaniu ${dur%60} min wychodzi ${ft(fh,fm)}.`};
  }
  const h=R(21,23),m=R(5,55),h2=R(0,4),m2=R(5,55),before=(24*60)-(h*60+m),tot=before+h2*60+m2,ft=(a,b)=>`${a}:${String(b).padStart(2,'0')}`;
  return{html:`Pociąg wyjechał o ${ft(h,m)}, a dojechał o ${ft(h2,m2)} następnego dnia. Ile minut jechał?`,fields:[{label:'Minut',ans:tot}],
    path:[{label:`Ile minut mija od ${ft(h,m)} do północy?`,ans:before}],hint:'Podziel podróż na dwie części: do północy i po północy.',
    expl:`Do północy: ${before} min. Po północy: ${h2} · 60 + ${m2} = ${h2*60+m2} min. Razem ${before} + ${h2*60+m2} = ${tot} min.`};
},
bin(L){
  if(L===1){
    const n=R(5,15),b=n.toString(2);
    return{html:`Zapisz w systemie dziesiątkowym liczbę ${b}<sub>(2)</sub>. (Wartości miejsc od prawej: 1, 2, 4, 8.)`,fields:[{label:'Liczba',ans:n}],
      path:[{label:'Wartość najbardziej lewej jedynki',ans:Math.pow(2,b.length-1)}],hint:'Dodaj wartości tych miejsc, na których stoi jedynka.',
      expl:`${b}<sub>(2)</sub> = ${b.split('').map((c,i)=>c==='1'?Math.pow(2,b.length-1-i):null).filter(x=>x!=null).join(' + ')} = ${n}.`};
  }
  if(L===2){
    const n=R(9,31),b=n.toString(2),p=Math.pow(2,Math.floor(Math.log2(n)));
    return{html:`Zapisz liczbę ${n} w systemie dwójkowym (same zera i jedynki).`,fields:[{label:'Zapis dwójkowy',ans:parseInt(b,10)}],
      path:[{label:`Największa potęga dwójki (1, 2, 4, 8, 16), która nie przekracza ${n}`,ans:p}],hint:'Odejmuj od liczby kolejne wartości miejsc: 16, 8, 4, 2, 1. Gdy odejmujesz, wpisujesz 1, gdy nie, wpisujesz 0.',
      expl:`${n} = ${b.split('').map((c,i)=>c==='1'?Math.pow(2,b.length-1-i):null).filter(x=>x!=null).join(' + ')}. Miejsca (od lewej) dają ${b}.`};
  }
  const a=R(3,15),c=R(3,15),s=a+c,sb=s.toString(2);
  return{html:`Dodaj liczby zapisane w systemie dwójkowym: ${a.toString(2)} + ${c.toString(2)}. Wynik zapisz też dwójkowo.`,fields:[{label:'Wynik (dwójkowo)',ans:parseInt(sb,10)}],
    path:[{label:`Ile to ${a.toString(2)} w systemie dziesiątkowym?`,ans:a},{label:`Ile to ${c.toString(2)} w systemie dziesiątkowym?`,ans:c}],hint:'Zamień obie liczby na dziesiątkowe, dodaj i zamień wynik z powrotem.',
    expl:`${a.toString(2)}<sub>(2)</sub> = ${a}, ${c.toString(2)}<sub>(2)</sub> = ${c}. Suma ${s} to ${sb}<sub>(2)</sub>.`};
}
});

/* ====== DZIAŁ 3: DZIAŁANIA PISEMNE ====== */
Object.assign(G,{
wadd(L){
  let nums;
  if(L===1)nums=[R(120,899),R(120,899)];else if(L===2)nums=[R(1200,8999),R(1200,8999)];else nums=[R(1200,5999),R(1200,5999),R(100,2999)];
  const s=nums.reduce((a,b)=>a+b,0),us=nums.reduce((a,b)=>a+b%10,0);
  return{html:'Dodaj pisemnie (kolumnami).'+colSum(nums,'+'),fields:[{label:'Suma',ans:s}],
    path:[{label:'Ile wynosi suma cyfr w kolumnie jedności?',ans:us},{label:'Ile zapisujesz w jedności, a ile przenosisz do dziesiątek? Wpisz liczbę przeniesioną',ans:Math.floor(us/10)}],
    hint:'Zacznij od jedności. Gdy suma w kolumnie jest 10 lub więcej, jedną cyfrę zapisz, a resztę przenieś do następnej kolumny.',
    expl:`Jedności: ${nums.map(n=>n%10).join(' + ')} = ${us}, zapisujemy ${us%10} i przenosimy ${Math.floor(us/10)}. Dalej kolumna po kolumnie. Wynik: ${f(s)}. Sprawdzenie: odejmij jeden składnik od sumy.`};
},
wsub(L){
  let a,b;
  if(L===1){a=R(500,999);b=R(120,a-50)}else if(L===2){a=R(3000,9999);b=R(1100,a-500)}else{a=R(10000,99999);b=R(1100,a-2000)}
  if(R(0,1)&&a%10>=b%10){b=b-b%10+((a%10)+R(1,9))%10;if(b>=a)b=a-37}
  const r=a-b,borrow=a%10<b%10?1:0,u=borrow?a%10+10-b%10:a%10-b%10;
  return{html:'Odejmij pisemnie.'+colSum([a,b],'−'),fields:[{label:'Różnica',ans:r}],
    path:[{label:'Czy w kolumnie jedności musisz pożyczać? (1 = tak, 0 = nie)',ans:borrow},{label:'Ile wychodzi w kolumnie jedności?',ans:u}],
    hint:'Gdy z góry jest mniejsza cyfra niż z dołu, pożyczasz jedną dziesiątkę z kolumny obok.',
    expl:`Jedności: ${borrow?`${a%10} < ${b%10}, więc pożyczamy: ${a%10+10} − ${b%10} = ${u}`:`${a%10} − ${b%10} = ${u}`}. Całość: ${a} − ${b} = ${r}. Sprawdzenie: ${r} + ${b} = ${a}.`};
},
wmul1(L){
  let a,b;if(L===1){a=R(120,499);b=R(2,5)}else if(L===2){a=R(1200,4999);b=R(3,9)}else{a=R(12000,49999);b=R(6,9)}
  const p=a*b,u=a%10;
  return{html:'Pomnóż pisemnie.'+colSum([a,b],'·'),fields:[{label:'Iloczyn',ans:p}],
    path:[{label:`Ile wynosi ${u} · ${b}?`,ans:u*b},{label:'Jaką cyfrę zapisujesz w jedności wyniku?',ans:(u*b)%10}],
    hint:'Mnożysz od prawej. Gdy iloczyn ma dwie cyfry, jedną zapisujesz, a drugą dodajesz do następnego iloczynu.',
    expl:`${u} · ${b} = ${u*b}, w jedności zapisujemy ${(u*b)%10}, przenosimy ${Math.floor(u*b/10)}. Całość: ${f(a)} · ${b} = ${f(p)}.`};
},
wmulz(L){
  let a,b,za,zb;
  if(L===1){a=R(12,99);za=1;b=R(2,9);zb=1}else if(L===2){a=R(12,99);za=P([1,2]);b=R(12,59);zb=1}else{a=R(12,99);za=P([2,3]);b=R(12,59);zb=P([1,2])}
  const A=a*Math.pow(10,za),B=b*Math.pow(10,zb),p=A*B;
  return{html:'Pomnóż. Najpierw pomnóż liczby bez zer na końcu, a potem dopisz te zera.'+ex(`${f(A)} · ${f(B)} =`),fields:[{ans:p}],
    path:[{label:`Bez zer: ${a} · ${b} =`,ans:a*b},{label:'Ile zer dopiszesz razem?',ans:za+zb}],
    hint:'Pomnóż liczby bez zer na końcu. Potem dopisz tyle zer, ile było ich razem w obu czynnikach.',
    expl:`${a} · ${b} = ${a*b}. W ${f(A)} są ${za} ${plural(za,'zero','zera','zer')}, w ${f(B)} jest ${zb}. Dopisujemy ${za+zb}: ${f(p)}.`};
},
wmulm(L){
  let a,b;if(L===1){a=R(23,99);b=R(12,49)}else if(L===2){a=R(123,499);b=R(12,49)}else{a=R(123,499);b=R(112,399);}
  if(L<3){const ub=b%10,tb=Math.floor(b/10),p1=a*ub,p2=a*tb*10;
    return{html:'Pomnóż pisemnie.'+colSum([a,b],'·'),fields:[{label:'Iloczyn',ans:a*b}],
      path:[{label:`Pierwszy iloczyn częściowy: ${a} · ${ub} =`,ans:p1},{label:`Drugi iloczyn częściowy: ${a} · ${tb*10} =`,ans:p2}],
      hint:'Mnożysz przez jedności, potem przez dziesiątki (dopisz zero) i dodajesz iloczyny częściowe.',
      expl:`${a} · ${ub} = ${p1}. ${a} · ${tb*10} = ${f(p2)}. Razem ${f(p1)} + ${f(p2)} = ${f(a*b)}.`}}
  const u=b%10,t=Math.floor(b/10)%10,h=Math.floor(b/100),p1=a*u,p2=a*t*10,p3=a*h*100;
  return{html:'Pomnóż pisemnie.'+colSum([a,b],'·'),fields:[{label:'Iloczyn',ans:a*b}],
    path:[{label:`Iloczyn przez jedności: ${a} · ${u} =`,ans:p1},{label:`Iloczyn przez dziesiątki: ${a} · ${t*10} =`,ans:p2},{label:`Iloczyn przez setki: ${a} · ${h*100} =`,ans:p3}],
    hint:'Trzy iloczyny częściowe: przez jedności, przez dziesiątki (dopisz 0) i przez setki (dopisz 00). Potem dodaj.',
    expl:`${a} · ${u} = ${f(p1)}, ${a} · ${t*10} = ${f(p2)}, ${a} · ${h*100} = ${f(p3)}. Razem ${f(p1+p2+p3)}.`};
},
wdiv(L){
  let d,q;if(L===1){d=R(2,9);q=R(120,499)}else if(L===2){d=R(2,9);q=R(120,899)}else{d=R(3,9);q=R(1200,4999)}
  const rm=L===1?0:R(1,d-1),n=d*q+rm;
  let s=String(n),i=1,lead=Number(s.slice(0,1));while(lead<d){i++;lead=Number(s.slice(0,i))}
  const q1=Math.floor(lead/d),r1=lead-q1*d;
  const fields=[{label:'Wynik',ans:q}];if(L>1)fields.push({label:'Reszta',ans:rm});
  return{html:`Podziel pisemnie${L>1?' (z resztą)':''}.`+ex(`${n} : ${d} =`),fields,
    path:[{label:`Ile razy ${d} mieści się w ${lead}?`,ans:q1},{label:`Ile zostaje po pierwszym kroku (${lead} − ${q1*d})?`,ans:r1}],
    hint:'Dziel po kolei: bierz tyle cyfr z początku, aż utworzą liczbę nie mniejszą od dzielnika. Potem znoś kolejne cyfry.',
    expl:`Pierwszy krok: ${lead} : ${d} = ${q1}, ${q1} · ${d} = ${q1*d}, reszta ${r1}. Potem znosimy kolejne cyfry. Wynik: ${n} : ${d} = ${q}${rm?` r. ${rm}`:''}. Sprawdzenie: ${q} · ${d}${rm?` + ${rm}`:''} = ${n}.`};
},
wtext(L){
  const nm=P(NM),k=R(3,7);
  const sub=[['','— wybierz —'],['a','dodawanie (+)'],['s','odejmowanie (−)'],['m','mnożenie (·)'],['d','dzielenie (:)']];
  const v=R(0,2);
  if(v===0){
    const p=L===1?R(12,45):L===2?R(125,480):R(235,980),cost=k*p,paid=Math.ceil((cost+1)/(L===1?50:100))*(L===1?50:100);
    return{html:`${nm} kupił ${k} ${L===1?plural(k,'książkę','książki','książek'):plural(k,'hulajnogę','hulajnogi','hulajnóg')} po ${p} zł każda. Zapłacił ${f(paid)} zł. Ile złotych reszty dostał?`,fields:[{label:'Reszta (zł)',ans:paid-cost}],
      path:[opSel('Pierwsze działanie (koszt wszystkich zakupów)','m'),{label:'Ile kosztują wszystkie zakupy (zł)?',ans:cost},opSel('Drugie działanie (reszta)','s')],
      hint:'Najpierw ile kosztują wszystkie zakupy, potem odejmij od zapłaconej kwoty.',expl:`${k} · ${f(p)} = ${f(cost)} zł. Reszta: ${f(paid)} − ${f(cost)} = ${f(paid-cost)} zł.`};
  }
  if(v===1){
    const c=L===1?R(12,30):L===2?R(18,35):R(24,36),n=R(2,k+3),p=L===1?R(3,9):L===2?R(5,15):R(11,19),tot=n*c*p;
    return{html:`Do kina poszło ${n} ${plural(n,'klasa','klasy','klas')} po ${c} uczniów. Bilet dla jednego ucznia kosztuje ${p} zł. Ile złotych zapłacono za wszystkie bilety?`,fields:[{label:'Złotych',ans:tot}],
      path:[opSel('Pierwsze działanie (ilu uczniów razem)','m'),{label:'Ilu uczniów poszło razem?',ans:n*c},opSel('Drugie działanie (koszt biletów)','m')],
      hint:'Najpierw policz wszystkich uczniów, potem pomnóż przez cenę biletu.',expl:`${n} · ${c} = ${n*c} uczniów. ${n*c} · ${p} = ${f(tot)} zł.`};
  }
  const per=R(3,8),q=L===1?R(12,40):L===2?R(120,380):R(1200,3800),gift=R(2,9)*(L===1?5:L===2?20:50),total=per*q-gift;
  const n0=per*q-gift;
  return{html:`${nm} ma ${f(n0)} naklejek. Dostał jeszcze ${f(gift)}. Całość podzielił po równo między ${per} kolegów. Ile naklejek dostał każdy?`,fields:[{label:'Naklejek',ans:q}],
    path:[opSel('Pierwsze działanie (ile naklejek razem)','a'),{label:'Ile naklejek ma razem?',ans:n0+gift},opSel('Drugie działanie (podział)','d')],
    hint:'Najpierw policz, ile naklejek jest razem, potem podziel po równo.',expl:`${f(n0)} + ${f(gift)} = ${f(n0+gift)}. ${f(n0+gift)} : ${per} = ${f(q)}.`};
}
});

/* ====== DZIAŁ 4: FIGURY GEOMETRYCZNE ====== */
const CC=(n)=>n*(n-1)/2;
Object.assign(G,{
lines(L){
  if(L===1){
    const n=R(4,7);
    return{html:`Na prostej zaznaczono ${n} punktów. Ile różnych odcinków mają końce w tych punktach?`,fields:[{label:'Odcinków',ans:CC(n)}],
      path:[{label:'Ile odcinków wychodzi z pierwszego punktu?',ans:n-1}],hint:'Z każdego punktu wychodzi tyle odcinków, ile jest pozostałych punktów. Każdy odcinek policzyłeś wtedy dwa razy.',
      expl:`Z jednego punktu: ${n-1} odcinków. Z ${n} punktów: ${n} · ${n-1} = ${n*(n-1)}, ale każdy odcinek policzyliśmy dwa razy, więc ${n*(n-1)} : 2 = ${CC(n)}.`};
  }
  if(L===2){
    if(R(0,1)){const n=R(3,9);return{html:`Na prostej zaznaczono ${n} punktów. Ile półprostych o początku w tych punktach leży na tej prostej?`,fields:[{label:'Półprostych',ans:2*n}],
      path:[{label:'Ile półprostych ma początek w jednym punkcie?',ans:2}],hint:'Z jednego punktu można pójść w prawo albo w lewo.',expl:`Z każdego punktu wychodzą 2 półproste (w prawo i w lewo), więc ${n} · 2 = ${2*n}.`}}
    const a=R(3,9),b=R(1,9),c=R(2,9);
    return{html:`Łamana ABC składa się z odcinka AB o długości ${a} cm ${b} mm i odcinka BC o długości ${c} cm. Ile milimetrów ma cała łamana?`,fields:[{label:'Milimetrów',ans:(a+c)*10+b}],path:[{label:'Ile milimetrów ma odcinek AB?',ans:a*10+b}],hint:'Zamień centymetry na milimetry (1 cm = 10 mm), potem dodaj długości odcinków.',expl:`AB = ${a*10+b} mm, BC = ${c*10} mm. Razem ${a*10+b} + ${c*10} = ${(a+c)*10+b} mm.`};
  }
  const k=R(4,8);
  return{html:`Zaznaczono ${k} punktów, z których żadne trzy nie leżą na jednej prostej. Ile różnych prostych można przez nie poprowadzić, jeśli każda prosta przechodzi przez dwa z tych punktów?`,fields:[{label:'Prostych',ans:CC(k)}],
    path:[{label:'Ile prostych przechodzi przez jeden punkt i pozostałe?',ans:k-1}],hint:'Policz z jednego punktu, potem pamiętaj, że każdą prostą policzyłeś dwa razy.',
    expl:`Z jednego punktu: ${k-1} prostych. ${k} · ${k-1} = ${k*(k-1)}, a każdą prostą policzyliśmy dwa razy: ${k*(k-1)} : 2 = ${CC(k)}.`};
},
par(L){
  const m=L===1?R(2,4):R(3,6),k=L===1?R(2,4):R(3,6);
  if(L===1)return{html:`Narysowano ${HZ(m)} i ${VT(k)} (poziome i pionowe są wzajemnie prostopadłe). Ile jest par prostych prostopadłych?`,fields:[{label:'Par',ans:m*k}],
    path:[{label:'Ile jest par z jedną ustaloną prostą poziomą?',ans:k}],hint:'Każdą poziomą możesz połączyć w parę z każdą pionową.',expl:`Jedna pozioma tworzy ${k} ${plural(k,'parę','pary','par')} z pionowymi. ${m} poziomych: ${m} · ${k} = ${m*k}.`};
  if(L===2)return{html:`Narysowano ${HZ(m)} i ${VT(k)}. Ile jest par prostych równoległych?`,fields:[{label:'Par równoległych',ans:CC(m)+CC(k)}],
    path:[{label:'Ile par równoległych tworzą proste poziome?',ans:CC(m)}],hint:'Równoległe są proste poziome między sobą i pionowe między sobą.',
    expl:`Poziome: ${m} · ${m-1} : 2 = ${CC(m)}. Pionowe: ${k} · ${k-1} : 2 = ${CC(k)}. Razem ${CC(m)+CC(k)}.`};
  return{html:`Narysowano ${HZ(m)} i ${VT(k)}. Ile par prostych można wybrać spośród wszystkich prostych razem i ile z nich to pary prostopadłe?`,fields:[{label:'Wszystkich par',ans:CC(m+k)},{label:'Prostopadłych',ans:m*k}],
    path:[{label:'Ile prostych jest razem?',ans:m+k}],hint:'Wszystkich par: n prostych daje n · (n − 1) : 2 par. Prostopadłe to poziome z pionowymi.',
    expl:`Razem ${m+k} ${plural(m+k,'prosta','proste','prostych')}. Par: ${m+k} · ${m+k-1} : 2 = ${CC(m+k)}. Prostopadłych: ${m} · ${k} = ${m*k}.`};
},
ang(L){
  if(L===1){
    const full=P([90,180]),a=R(10,full-10),nm=full===90?'prosty (90°)':'półpełny (180°)',what=full===90?'dopełniający do kąta prostego':'dopełniający do kąta półpełnego';
    return{html:`Jeden z kątów ma ${a}°. Ile stopni ma kąt ${what}?`,fields:[{label:'Stopni',ans:full-a}],path:[{label:`Ile stopni ma kąt ${nm}?`,ans:full}],hint:'Odejmij dany kąt od pełnej miary.',expl:`${full}° − ${a}° = ${full-a}°.`};
  }
  if(L===2){
    const a=R(30,80),b=R(30,80);
    return{html:`W trójkącie dwa kąty mają ${a}° i ${b}°. Ile stopni ma trzeci kąt?`,fields:[{label:'Stopni',ans:180-a-b}],path:[{label:'Ile stopni mają razem wszystkie kąty trójkąta?',ans:180},{label:'Ile stopni mają razem dwa dane kąty?',ans:a+b}],hint:'Suma kątów w trójkącie wynosi 180°.',expl:`${a} + ${b} = ${a+b}. 180 − ${a+b} = ${180-a-b}°.`};
  }
  const h=P([1,2,3,4,5,7,8,9,10,11]),n=Math.min(h,12-h);
  return{html:`Jaki kąt (mniejszy) tworzą wskazówki zegara o godzinie ${h}:00?`,fields:[{label:'Stopni',ans:n*30}],path:[{label:'Ile stopni przypada na odstęp jednej godziny na tarczy?',ans:30},{label:'Ile godzin dzieli wskazówki (krótszą drogą)?',ans:n}],
    hint:'Tarcza ma 12 godzin i 360°. Policz, ile stopni to jedna godzina.',expl:`360° : 12 = 30° na godzinę. Między godziną 12 a ${h} jest ${n} ${plural(n,'godzina','godziny','godzin')} krótszą drogą: ${n} · 30° = ${n*30}°.`};
},
polyg(L){
  if(L===1){
    const sh=[['trójkąt',3],['czworokąt',4],['pięciokąt',5],['sześciokąt',6],['ośmiokąt',8]],a=P(sh),b=P(sh.filter(x=>x!==a));
    return{html:`Ile wierzchołków mają razem ${a[0]} i ${b[0]}?`,fields:[{label:'Wierzchołków',ans:a[1]+b[1]}],path:[{label:`Ile wierzchołków ma ${a[0]}?`,ans:a[1]}],hint:'Wielokąt ma tyle wierzchołków, ile boków.',expl:`${a[0]}: ${a[1]}, ${b[0]}: ${b[1]}. Razem ${a[1]+b[1]}.`};
  }
  if(L===2){
    const a=R(60,120),b=R(60,110),c=R(50,100);
    return{html:`Trzy kąty czworokąta mają ${a}°, ${b}° i ${c}°. Ile stopni ma czwarty kąt?`,fields:[{label:'Stopni',ans:360-a-b-c}],path:[{label:'Ile stopni mają razem trzy dane kąty?',ans:a+b+c}],hint:'Suma kątów w czworokącie wynosi 360°.',expl:`${a} + ${b} + ${c} = ${a+b+c}. 360 − ${a+b+c} = ${360-a-b-c}°.`};
  }
  const n=R(5,10);
  return{html:`Ile przekątnych ma ${n}-kąt wypukły?`,fields:[{label:'Przekątnych',ans:n*(n-3)/2}],path:[{label:'Ile przekątnych wychodzi z jednego wierzchołka?',ans:n-3}],hint:'Z jednego wierzchołka nie rysujemy do siebie samego ani do dwóch sąsiednich. Potem pamiętaj, że każdą przekątną policzyłeś dwa razy.',
    expl:`Z jednego wierzchołka wychodzi ${n} − 3 = ${n-3} ${plural(n-3,'przekątna','przekątne','przekątnych')}. ${n} · ${n-3} = ${n*(n-3)}, a każdą policzyliśmy dwa razy: ${n*(n-3)} : 2 = ${n*(n-3)/2}.`};
},
rect(L){
  if(L===1){
    const a=R(3,25),b=R(2,20);
    return{html:`Oblicz obwód prostokąta o bokach ${a} cm i ${b} cm.`,fields:[{label:'Obwód (cm)',ans:2*(a+b)}],path:[{label:'Ile wynosi suma dwóch sąsiednich boków?',ans:a+b}],hint:'Obwód to suma długości wszystkich boków.',expl:`Obwód = 2 · (${a} + ${b}) = 2 · ${a+b} = ${2*(a+b)} cm.`};
  }
  if(L===2){
    const a=R(4,20),b=R(3,19),o=2*(a+b);
    return{html:`Obwód prostokąta wynosi ${o} cm, a jeden bok ma ${a} cm. Ile centymetrów ma drugi bok?`,fields:[{label:'Drugi bok (cm)',ans:b}],path:[{label:'Ile wynosi suma dwóch sąsiednich boków (połowa obwodu)?',ans:o/2}],hint:'Połowa obwodu to suma dwóch sąsiednich boków.',expl:`${o} : 2 = ${o/2}. ${o/2} − ${a} = ${b} cm.`};
  }
  if(R(0,1)){const a=R(3,15);return{html:`Z trzech jednakowych kwadratów o boku ${a} cm ułożono prostokąt (kwadraty obok siebie w jednym rzędzie). Ile centymetrów ma obwód tego prostokąta?`,fields:[{label:'Obwód (cm)',ans:8*a}],
    path:[{label:'Ile centymetrów ma dłuższy bok prostokąta?',ans:3*a},{label:'Ile centymetrów ma krótszy bok?',ans:a}],hint:'Dłuższy bok składa się z trzech boków kwadratów.',expl:`Boki: ${3*a} cm i ${a} cm. Obwód = 2 · (${3*a} + ${a}) = ${8*a} cm.`}}
  const a=R(4,14),k=R(2,4);
  return{html:`Jeden bok prostokąta ma ${a} cm, a drugi jest ${k} razy dłuższy. Ile centymetrów ma obwód?`,fields:[{label:'Obwód (cm)',ans:2*(a+a*k)}],path:[{label:'Ile centymetrów ma drugi bok?',ans:a*k},{label:'Ile wynosi suma obu różnych boków?',ans:a+a*k}],hint:'Najpierw oblicz długość drugiego boku.',expl:`Drugi bok: ${a} · ${k} = ${a*k} cm. Obwód = 2 · (${a} + ${a*k}) = ${2*(a+a*k)} cm.`};
},
circle(L){
  if(L===1){
    const r=R(3,25);
    if(R(0,1))return{html:`Promień koła ma ${r} cm. Ile centymetrów ma średnica?`,fields:[{label:'Średnica (cm)',ans:2*r}],path:[opSel('Które działanie?','m')],hint:'Średnica jest dwa razy dłuższa od promienia.',expl:`${r} · 2 = ${2*r} cm.`};
    return{html:`Średnica koła ma ${2*r} cm. Ile centymetrów ma promień?`,fields:[{label:'Promień (cm)',ans:r}],path:[opSel('Które działanie?','d')],hint:'Promień to połowa średnicy.',expl:`${2*r} : 2 = ${r} cm.`};
  }
  if(L===2){
    const d=R(3,9)*2,n=R(3,9),W=d*n+R(0,d-1);
    return{html:`Ile kół o średnicy ${d} cm zmieści się obok siebie w jednym rzędzie na pasku o długości ${W} cm?`,fields:[{label:'Kół',ans:n}],path:[{label:'Ile centymetrów zajmuje jedno koło w rzędzie?',ans:d}],hint:'Podziel długość paska przez średnicę jednego koła. Reszta się nie liczy.',
      expl:`${W} : ${d} = ${n} r. ${W-d*n}, więc zmieści się ${n} kół.`};
  }
  const r=R(2,9),n=R(3,6);
  return{html:`Ułożono w jednym rzędzie ${n} ${plural(n,'jednakowy okrąg','jednakowe okręgi','jednakowych okręgów')} o promieniu ${r} cm tak, że każde dwa sąsiednie się stykają. Ile centymetrów jest między środkami pierwszego i ostatniego okręgu?`,fields:[{label:'Odległość (cm)',ans:2*r*(n-1)}],
    path:[{label:'Ile centymetrów jest między środkami dwóch sąsiednich okręgów?',ans:2*r},{label:'Ile jest takich odstępów?',ans:n-1}],hint:'Między środkami styku dwóch okręgów jest dokładnie średnica.',expl:`Odstęp: 2 · ${r} = ${2*r} cm. Odstępów: ${n} − 1 = ${n-1}. Razem ${n-1} · ${2*r} = ${2*r*(n-1)} cm.`};
},
scale(L){
  if(L===1){
    const s=P([10,100,1000]),cm=R(2,9);
    const real=cm*s,u=s===10?'cm':s===100?'m':'m';
    const ans=s===10?real:s===100?real/100:real/100;
    return{html:`Skala planu to 1 : ${f(s)}. Odcinek na planie ma ${cm} cm. Ile ${s===10?'centymetrów':'metrów'} ma ten odcinek w rzeczywistości?`,fields:[{label:s===10?'Centymetrów':'Metrów',ans}],path:[{label:'Ile centymetrów ma ten odcinek w rzeczywistości?',ans:real}],
      hint:`Skala 1 : ${f(s)} oznacza, że 1 cm na planie to ${f(s)} cm w rzeczywistości.`,expl:`${cm} · ${f(s)} = ${f(real)} cm${s===10?'':`, a ${f(real)} cm = ${f(real/100)} m`}.`};
  }
  if(L===2){
    const s=P([100,200,500]),m=R(2,9)*s/100;
    return{html:`Boisko ma ${m} m długości. Ile centymetrów ma ono na planie w skali 1 : ${f(s)}?`,fields:[{label:'Centymetrów',ans:m*100/s}],path:[{label:`Ile centymetrów to ${m} m?`,ans:m*100}],hint:'Zamień metry na centymetry, a potem podziel przez liczbę ze skali.',expl:`${m} m = ${f(m*100)} cm. ${f(m*100)} : ${s} = ${m*100/s} cm.`};
  }
  const o=P([[10000,10,0],[20000,5,0],[25000,4,0],[50000,2,0],[100000,1,0]]),s=o[0],cm=o[1]*R(1,3);
  const km=s*cm/100000;
  return{html:`Na mapie w skali 1 : ${f(s)} odległość między dwoma miastami wynosi ${cm} cm. Ile kilometrów jest między nimi w rzeczywistości?`,fields:[{label:'Kilometrów',ans:km}],
    path:[{label:'Ile centymetrów to w rzeczywistości?',ans:s*cm},{label:'Ile to metrów?',ans:s*cm/100}],hint:'1 km = 1 000 m = 100 000 cm.',expl:`${cm} · ${f(s)} = ${f(s*cm)} cm = ${f(s*cm/100)} m = ${km} km.`};
}
});
/* ====== KANGUR: własne warianty zadań wzorowane na Kangurze (Maluch / Écolier) ====== */
const LET=['A','B','C','D','E'];
function kOpts(correct,wrongs,unit){
  const set=[correct];
  for(const w of shuffle(wrongs)){if(set.length<5&&w>=0&&!set.includes(w))set.push(w)}
  for(let k=1;set.length<5;k++){for(const c of [correct+k,correct-k]){if(set.length<5&&c>=0&&!set.includes(c))set.push(c)}}
  set.sort((a,b)=>a-b);
  const u=unit?' '+unit:'';
  return{html:`<div class="kopts">${set.map((v,i)=>`<span><b>${LET[i]}</b>${f(v)}${u}</span>`).join('')}</div>`,ans:LET[set.indexOf(correct)],show:`${LET[set.indexOf(correct)]}) ${f(correct)}${u}`};
}
const kSel=o=>SEL('Wybierz odpowiedź',o.ans,[['','— wybierz —'],...LET.map(l=>[l,l])]);
const KS=(t)=>`<span class="src">🦘 Wzorowane na: ${t}</span>`;
function kq(html,o,path,hint,expl,src){
  const fd=kSel(o);fd.show=o.show;
  return{html:`<div class="q-text">${html}</div>${o.html}${KS(src)}`,fields:[fd],path,hint,expl,kang:true};
}
const KANG=[
 {l:1,g:()=>{const k=R(3,6),x=R(2,9)*5,tot=(k+2)*x,o=kOpts(2*x,[x,3*x,4*x,x+10,x*2+5]);
   return kq(`${k} dużych owiec dostaje po tyle samo karmy, a mała owca dwa razy więcej niż jedna duża. Razem jest ${tot} g karmy. Ile gramów dostaje mała owca?`,o,
   [{label:'Na ile równych „porcji dużej owcy” dzielimy karmę?',ans:k+2},{label:'Ile gramów to jedna porcja (jedna duża owca)?',ans:x}],
   'Zaznacz porcje: każda duża owca to 1 porcja, mała to 2 porcje.',`Porcji jest ${k} + 2 = ${k+2}. Jedna porcja: ${tot} : ${k+2} = ${x} g. Mała owca dostaje 2 porcje: 2 · ${x} = ${2*x} g. Odpowiedź ${o.show}.`,'Kangur 2025, zad. 14 (Écolier)')}},
 {l:2,g:()=>{let a,b,c,d,e,S;do{S=R(60,95);a=R(20,S-20);b=S-a;c=R(12,S/2-3);d=R(12,S/2-3);e=S-c-d}while(new Set([a,b,c,d,e]).size<5||e<10||a<20||b<20);
   const tot=a+b+c+d+e,o=kOpts(S,[S-5,S+5,S+10,S-10,tot/2+5]);
   return kq(`Pięć zabawek waży ${shuffle([a,b,c,d,e]).join(' g, ')} g. Chcemy je rozdzielić do dwóch pudełek tak, żeby oba pudełka ważyły tyle samo. Ile gramów waży jedno pudełko?`,o,
   [{label:'Ile gramów ważą wszystkie zabawki razem?',ans:tot}],'Zsumuj wszystkie zabawki i podziel na dwie równe części.',`Razem ${tot} g. Dwa równe pudełka: ${tot} : 2 = ${S} g.`,'Kangur 2025, zad. 20 (Écolier)')}},
 {l:2,g:()=>{const x=R(1,6),y=R(1,6),z=R(1,6),T=x+2*y+z,o=kOpts(y,[y+1,y+2,T-x-z,x,z]);
   return kq(`W ściance z liczb w dolnym rzędzie stoją trzy liczby: ${x}, ?, ${z}. Każda liczba wyżej to suma dwóch liczb pod nią. Na samej górze stoi ${T}. Jaka liczba stoi w miejscu pytajnika?`,o,
   [{label:`Ile wynosi ${T} − ${x} − ${z}?`,ans:T-x-z}],'Górna liczba to: lewa + 2 · środkowa + prawa.',`Środkowa liczba jest liczona dwa razy. ${T} − ${x} − ${z} = ${T-x-z} to dwie środkowe, więc środkowa to ${T-x-z} : 2 = ${y}.`,'Kangur 2025, zad. 18 (Écolier)')}},
 {l:1,g:()=>{const m=R(10,16),a=R(2,5),b=a+R(2,4),c=b+R(2,4),E=3*m-a-b-c,o=kOpts(m-a,[m-b,m-c,m,E,m-a+1]);
   return kq(`Ania ma ${a} ciastek, Bartek ${b}, a Czarek ${c}. Do ich talerzy dokładamy jeszcze ${E} ciastek tak, żeby każde dziecko miało tyle samo. Ile ciastek dostanie Ania?`,o,
   [{label:'Ile ciastek jest razem po dołożeniu?',ans:3*m},{label:'Ile ciastek będzie miało każde dziecko?',ans:m}],'Najpierw policz, ile ciastek będzie razem, i podziel na troje.',`Razem ${a} + ${b} + ${c} + ${E} = ${3*m}. Każdy ma ${m}. Ania dostaje ${m} − ${a} = ${m-a}.`,'Kangur 2025, zad. 11 (Écolier)')}},
 {l:2,g:()=>{const n=P([4,6,8]),o=kOpts(n-1,[n,n-2,n+1,1,2*n]);
   return kq(`Lisa i Max biegną po okręgu w przeciwne strony i spotykają się kolejno w ${n} punktach, które dzielą okrąg na ${n} równych części. W ostatnim spotkaniu wracają razem do startu. Lisa przebiegła w tym czasie dokładnie 1 okrążenie. Ile okrążeń przebiegł Max?`,o,
   [{label:'Ile okrążeń przebiegli łącznie Lisa i Max (przy każdym spotkaniu razem 1 okrążenie)?',ans:n}],'Przy każdym spotkaniu razem pokonali jedno pełne okrążenie.',`Razem ${n} okrążeń. Lisa 1, więc Max ${n} − 1 = ${n-1}.`,'Kangur 2025, zad. 10 (Écolier)')}},
 {l:2,g:()=>{let ds,best,tries=0;do{ds=shuffle([0,1,2,3,4,5,6,7,8,9]).slice(0,4);best=-1;
     for(const p of permute(ds)){if(p[0]!==0&&p[3]%2===0){const v=p[0]*1000+p[1]*100+p[2]*10+p[3];if(v>best)best=v}}}while(best<0||++tries>500);
   const o=kOpts(best,[Number(ds.slice().sort((a,b)=>b-a).join('')),best-10,best+10,best-90,best-1]);
   return kq(`Z czterech różnych cyfr ${ds.slice().sort((a,b)=>a-b).join(', ')} układamy największą możliwą liczbę parzystą (każdej cyfry używamy raz). Jaka to liczba?`,o,
   [{label:'Jaką cyfrą musi kończyć się ta liczba?',ans:best%10}],'Liczba parzysta kończy się cyfrą parzystą. Wybierz ją tak, by zostały jak największe cyfry na początku.',`Wybieramy cyfrę parzystą na koniec, a resztę cyfr ustawiamy od największej. Najlepsza liczba: ${f(best)}.`,'Kangur (zadania o układaniu cyfr)')}},
 {l:1,g:()=>{const len=P([28,30,31]),w=R(0,6),x=R(0,6),cnt=Math.floor(len/7)+(((x-w+7)%7)<(len%7)?1:0),o=kOpts(cnt,[4,5,cnt+1,cnt-1,6]);
   return kq(`Pewien miesiąc ma ${len} dni, a jego pierwszy dzień to ${DAYS[w]}. Ile razy w tym miesiącu wypada ${DAYS[x]==='środa'?'środa':DAYS[x]==='sobota'?'sobota':DAYS[x]==='niedziela'?'niedziela':DAYS[x]}?`.replace(/Ile razy w tym miesiącu wypada (.*)\?/,'Ile razy w tym miesiącu wypada dzień: $1?'),o,
   [{label:'Ile pełnych tygodni mieści się w miesiącu?',ans:Math.floor(len/7)},{label:'Ile dni zostaje na końcu miesiąca?',ans:len%7}],'Każdy dzień tygodnia wypada tyle razy, ile jest pełnych tygodni. Sprawdź jeszcze, czy wypada też w dniach z końca.',
   `${len} : 7 = ${Math.floor(len/7)} r. ${len%7}. Dni „nadmiarowe” to pierwsze ${len%7} ${plural(len%7,'dzień','dni','dni')} miesiąca, czyli od ${DAYS[w]}. ${DAYS[x]} wypada ${cnt} ${plural(cnt,'raz','razy','razy')}.`,'Kangur 2025, zad. 22 (kalendarz)')}},
 {l:1,g:()=>{const a=R(1,6),b=R(1,6),c=R(1,6),h=21-a-b-c,o=kOpts(h,[h+1,h-1,h+2,h-2,21-a-b]);
   return kq(`Na zwykłej kostce suma oczek na ściankach przeciwległych zawsze wynosi 7. Na trzech widocznych ściankach jest ${a}, ${b} i ${c} oczek. Ile oczek jest razem na trzech ściankach, których nie widać?`,o,
   [{label:'Ile oczek jest razem na całej kostce?',ans:21}],'Zsumuj wszystkie ścianki kostki: 1 + 2 + 3 + 4 + 5 + 6.',`Razem na kostce 21 oczek. Widać ${a} + ${b} + ${c} = ${a+b+c}. Nie widać ${21-a-b-c}.`,'Kangur 2025, zad. 8 (kostka)')}},
 {l:2,g:()=>{const x=R(2,4),y=R(2,3),k=R(2,3),ans=x*y*k,o=kOpts(ans,[x*y,x*k,x+y+k,ans+x,ans-x]);
   return kq(`Jedna gruszka waży tyle, co ${x} śliwki. Jedno jabłko waży tyle, co ${y} gruszki. Ile śliwek zrównoważy ${k} jabłka?`,o,
   [{label:'Ile śliwek waży jedno jabłko?',ans:x*y}],'Zamień najpierw jabłko na gruszki, a gruszki na śliwki.',`1 jabłko = ${y} gruszki = ${y} · ${x} = ${x*y} śliwek. ${k} jabłka = ${k} · ${x*y} = ${ans} śliwek.`,'Kangur (zadania z wagą)')}},
 {l:1,g:()=>{const j=[R(2,6),R(1,5),R(3,7),R(1,4)],r=j[0]+j[2],l=j[1]+j[3],pos=r-l;let o,dir;
   const fin=pos,oo=kOpts(Math.abs(pos),[r,l,r+l,Math.abs(pos)+2,Math.abs(pos)+1]);
   return kq(`Kangur skacze po osi liczbowej, zaczynając w punkcie 0. Skacze: ${j[0]} w prawo, ${j[1]} w lewo, ${j[2]} w prawo i ${j[3]} w lewo. W jakiej odległości od zera zakończy skoki?`,oo,
   [{label:'Ile razem skoczył w prawo?',ans:r},{label:'Ile razem skoczył w lewo?',ans:l}],'Dodaj osobno skoki w prawo i w lewo.',`W prawo ${j[0]} + ${j[2]} = ${r}, w lewo ${j[1]} + ${j[3]} = ${l}. Odległość od zera: ${Math.abs(r-l)}.`,'Kangur 2025, zad. 2 (skoki kangura)')}},
 {l:2,g:()=>{const v=P([5,6,7,8]),T=R(v*3+2,v*7+v-1),q=Math.floor(T/v),r=T%v,o=kOpts(q+r,[q,r,T-v,q+r+1,q+r-1]);
   return kq(`Muszla ma wartość ${v}, a kulka wartość 1. Chcemy uzyskać wartość ${T}, używając jak najmniej przedmiotów. Ile przedmiotów potrzeba?`,o,
   [{label:`Ile muszli (po ${v}) mieści się w ${T}?`,ans:q},{label:'Ile kulek trzeba dołożyć?',ans:r}],'Użyj jak najwięcej „drogich” muszli, resztę uzupełnij kulkami.',`${T} : ${v} = ${q} r. ${r}. Muszli ${q}, kulek ${r}, razem ${q+r}.`,'Kangur 2025, zad. 1 (muszle i kulki)')}},
 {l:2,g:()=>{const S=R(4,15),mx=S>9?99:Math.min(90,S*10),a=[];for(let t=1;t<=9;t++){const u=S-t;if(u>=0&&u<=9)a.push(t*10+u)}
   const o=kOpts(a.length,[a.length+1,a.length-1,a.length+2,S,S-1]);
   return kq(`Ile jest liczb dwucyfrowych, w których suma cyfr jest równa ${S}?`,o,
   [{label:'Jaka jest najmniejsza taka liczba?',ans:Math.min(...a)},{label:'Jaka jest największa taka liczba?',ans:Math.max(...a)}],'Wypisz po kolei: cyfra dziesiątek rośnie o 1, a cyfra jedności maleje o 1.',`Takie liczby to: ${a.join(', ')}. Jest ich ${a.length}.`,'Kangur (suma cyfr liczby)')}},
 {l:1,g:()=>{const a=R(8,14),k=R(3,6),T=a+k,o=kOpts(a-3,[a,a-2,a-4,T-3,a+3]);
   return kq(`Za ${k} ${lat(k)} Ania będzie miała ${T} ${lat(T)}. Ile lat miała Ania 3 lata temu?`,o,
   [{label:'Ile lat ma Ania teraz?',ans:a}],'Najpierw ustal, ile lat ma teraz.',`Teraz ${T} − ${k} = ${a}. Trzy lata temu: ${a} − 3 = ${a-3}.`,'Kangur (zadania o wieku)')}},
 {l:1,g:()=>{const k=R(4,8),d=P([2,3,4,5]),L=k*d,o=kOpts(k+1,[k,k+2,k-1,L,L+1]);
   return kq(`Płot o długości ${L} m ma słupki co ${d} m. Pierwszy słupek stoi na samym początku, a ostatni na samym końcu płotu. Ile jest słupków?`,o,
   [{label:'Ile jest odstępów między słupkami?',ans:k}],'Narysuj kilka słupków. Czy słupków jest tyle samo co odstępów?',`Odstępów jest ${L} : ${d} = ${k}. Słupków jest o 1 więcej: ${k+1}.`,'Kangur (zadania o płocie i słupkach)')}},
 {l:2,g:()=>{const n=R(4,8),o=kOpts(n*(n-1)/2,[n*(n-1),n*n,n,n*(n-1)/2+1,n*(n-1)/2-1]);
   return kq(`${n} osób wita się przez podanie ręki. Każde dwie osoby podają sobie ręce dokładnie raz. Ile było uścisków dłoni?`,o,
   [{label:'Ile uścisków wykona jedna osoba?',ans:n-1}],'Każdy uścisk dotyczy dwóch osób. Nie licz go dwa razy.',`Każda osoba wita się z ${n-1} osobami. ${n} · ${n-1} = ${n*(n-1)}, ale każdy uścisk policzyliśmy dwa razy: ${n*(n-1)} : 2 = ${n*(n-1)/2}.`,'Kangur (zadania kombinatoryczne)')}},
 {l:3,g:()=>{const H=R(8,14),up=R(3,5),dn=R(1,2);let day=0,h=0;while(true){day++;h+=up;if(h>=H)break;h-=dn}
   const o=kOpts(day,[day+1,day-1,Math.ceil(H/up),H-up,day+2]);
   return kq(`Ślimak wspina się po ścianie. W ciągu dnia wchodzi o ${up} m w górę, a w nocy zsuwa się o ${dn} m w dół. Ściana ma ${H} m. Po ilu dniach ślimak dotrze na samą górę?`,o,
   [{label:'O ile metrów w górę przesuwa się ślimak w ciągu całej doby (dzień i noc)?',ans:up-dn}],'Ostatniego dnia ślimak nie zdąży się zsunąć, bo już będzie na górze.',`Doba daje ${up} − ${dn} = ${up-dn} m. Liczymy dni po kolei, pamiętając, że ostatniego dnia nie ma zsuwania. Wychodzi ${day} ${plural(day,'dzień','dni','dni')}.`,'Kangur (klasyczne zadanie o ślimaku)')}},
 {l:3,g:()=>{const a=R(3,8),b=R(2,6),c=R(2,5),tot=a*10+b*5+c*2,o=kOpts(a+b+c,[a+b,b+c,a+c,a+b+c+1,a+b+c-1]);
   return kq(`W skarbonce są tylko monety 10 zł, 5 zł i 2 zł. Razem jest ${tot} zł, a monet 10-złotowych jest ${a}, pięciozłotowych ${b}, dwuzłotowych ${c}. Ile jest wszystkich monet?`,o,
   [{label:'Ile złotych dają monety 10-złotowe?',ans:a*10}],'Dodaj liczby monet każdego rodzaju.',`Monet: ${a} + ${b} + ${c} = ${a+b+c}. Sprawdzenie: ${a}·10 + ${b}·5 + ${c}·2 = ${tot}.`,'Kangur (zadania o monetach)')}}
];
function permute(a){if(a.length<=1)return[a];const r=[];a.forEach((x,i)=>{permute(a.slice(0,i).concat(a.slice(i+1))).forEach(p=>r.push([x].concat(p)))});return r}
G.kang=function(L){return P(KANG.filter(k=>k.l<=L)).g()};
/* ====== DZIAŁY 5–8: UŁAMKI ZWYKŁE, UŁAMKI DZIESIĘTNE, POLA FIGUR, PROSTOPADŁOŚCIANY  ====== */
/* Nowe pola odpowiedzi: kind:'frac' (całości / licznik / mianownik; ans=[całości,licznik,mianownik], form: mixed|improper|simple, den, num, nowhole)
   oraz kind:'dec' (ułamek dziesiętny z przecinkiem; ans = liczba). */
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lcm=(a,b)=>a/gcd(a,b)*b;
const rng=n=>[...Array(n).keys()];
const FR=(n,d)=>`<span class="frc"><span>${n}</span><span>${d}</span></span>`;
const MX=(w,n,d)=>!n?`${w}`:(w?`${w}${FR(n,d)}`:FR(n,d));
const MXa=a=>MX(a[0],a[1],a[2]);
const MXt=a=>!a[1]?`${a[0]}`:(a[0]?`${a[0]} ${a[1]}/${a[2]}`:`${a[1]}/${a[2]}`);
const toMx=(N,d)=>[Math.floor(N/d),N%d,d];
const simp=(N,d)=>{const g=gcd(N,d);return toMx(N/g,d/g)};
const FQ=(label,ans,o)=>Object.assign({label,kind:'frac',ans},o||{});
const DQ=(label,ans,dp)=>({label,kind:'dec',ans:Math.round(ans*1e6)/1e6,dp});
const DF=(x,dp)=>(dp==null?String(Math.round(x*1e6)/1e6):Number(x).toFixed(dp)).replace('.',',');
const CMPO=[['','—'],['<','&lt;'],['>','&gt;'],['=','=']];
const CMP=(label,ans)=>SEL(label,ans,CMPO);
const CMPT={'<':'&lt;','>':'&gt;','=':'='};
const cmpA=(a,b)=>{const l=(a[0]*a[2]+a[1])*b[2],r=(b[0]*b[2]+b[1])*a[2];return l<r?'<':l>r?'>':'='};
const YN=(label,ans)=>SEL(label,ans,[['','— wybierz —'],['t','tak'],['n','nie']]);
const figs=(...s)=>`<div class="figs">${s.join('')}</div>`;
const UB=t=>`<span class="unitbox">${t}</span>`;
const sqU=u=>u+'²',cuU=u=>u+'³';
const isIn=(v,a)=>a.includes(v);

/* ---- rysunki ---- */
const pickSh=(d,k,rand)=>new Set(rand?shuffle(rng(d)).slice(0,k):rng(k));
function pieSVG(d,sh,sz){sz=sz||92;const c=sz/2,r=c-3;let s=`<svg class="fig" viewBox="0 0 ${sz} ${sz}" width="${sz}" height="${sz}" aria-hidden="true">`;
  if(d===1)return s+`<circle cx="${c}" cy="${c}" r="${r}" class="${sh.has(0)?'sh':'un'}"/></svg>`;
  const pt=a=>[(c+r*Math.cos(a)).toFixed(1),(c+r*Math.sin(a)).toFixed(1)];
  for(let i=0;i<d;i++){const[x0,y0]=pt(-Math.PI/2+2*Math.PI*i/d),[x1,y1]=pt(-Math.PI/2+2*Math.PI*(i+1)/d);
    s+=`<path d="M${c} ${c}L${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}Z" class="${sh.has(i)?'sh':'un'}"/>`}
  return s+'</svg>'}
function barSVG(d,sh){const w=Math.max(120,Math.min(230,d*26)),h=58,sw=w/d;let s=`<svg class="fig" viewBox="-2 -2 ${w+4} ${h+4}" width="${w+4}" height="${h+4}" aria-hidden="true">`;
  for(let i=0;i<d;i++)s+=`<rect x="${(i*sw).toFixed(1)}" y="0" width="${sw.toFixed(1)}" height="${h}" class="${sh.has(i)?'sh':'un'}"/>`;return s+'</svg>'}
function gridSVG(r,c,sh){const cs=30;let s=`<svg class="fig" viewBox="-2 -2 ${c*cs+4} ${r*cs+4}" width="${c*cs+4}" height="${r*cs+4}" aria-hidden="true">`;
  for(let i=0;i<r*c;i++)s+=`<rect x="${(i%c)*cs}" y="${Math.floor(i/c)*cs}" width="${cs}" height="${cs}" class="${sh.has(i)?'sh':'un'}"/>`;return s+'</svg>'}
function partFig(d,k,rand){
  const opts=['pie'];if(d<=10)opts.push('bar');
  const rc=[[2,2],[2,3],[2,4],[3,3],[2,5],[3,4],[4,4],[3,5],[2,6],[4,5]].filter(([a,b])=>a*b===d);if(rc.length)opts.push('grid');
  const kind=P(opts),sh=pickSh(d,k,rand||kind==='grid');
  if(kind==='pie')return pieSVG(d,sh);if(kind==='bar')return barSVG(d,sh);const[r,c]=P(rc);return gridSVG(r,c,sh)}
/* oś liczbowa: n działek, co 'major' dłuższa kreska; labels [[i,tekst]], pts [[i,litera]] */
function axSVG(n,major,labels,pts){
  const W=460,x0=24,x1=W-30,g=(x1-x0)/n,y=44;
  let s=`<svg viewBox="0 0 ${W} 92" role="img" aria-label="Oś liczbowa"><line x1="6" y1="${y}" x2="${W-16}" y2="${y}" class="ax"/><path d="M${W-16} ${y-7} L${W-4} ${y} L${W-16} ${y+7} Z" class="axh"/>`;
  for(let i=0;i<=n;i++){const x=(x0+i*g).toFixed(1),b=major&&i%major===0;s+=`<line x1="${x}" y1="${y-(b?12:7)}" x2="${x}" y2="${y+(b?12:7)}" class="tk${b?'':' tks'}"/>`}
  labels.forEach(([i,t])=>{s+=`<text x="${(x0+i*g).toFixed(1)}" y="${y+36}" class="lb">${t}</text>`});
  pts.forEach(([i,t])=>{const x=(x0+i*g).toFixed(1);s+=`<circle cx="${x}" cy="${y}" r="7" class="pt"/><text x="${x}" y="${y-19}" class="pl">${t}</text>`});
  return`<div class="axis ax2">${s}</svg></div>`}
/* figura z kratek (pole): cells [[x,y]], tris [[x,y,pominięty róg 0..3]] */
function polyo(n,W,H){const cells=[[R(2,W-3),R(1,H-2)]],has=(x,y)=>cells.some(c=>c[0]===x&&c[1]===y);let g=0;
  while(cells.length<n&&g++<800){const[cx,cy]=P(cells),[dx,dy]=P([[1,0],[-1,0],[0,1],[0,-1]]),x=cx+dx,y=cy+dy;if(x>=0&&y>=0&&x<W&&y<H&&!has(x,y))cells.push([x,y])}
  return cells}
function addTris(cells,t,W,H){const has=(x,y)=>cells.some(c=>c[0]===x&&c[1]===y),out=[],used=new Set();
  const cand=shuffle(cells.flatMap(([x,y])=>[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[x+dx,y+dy,dx,dy])));
  for(const[x,y,dx,dy]of cand){if(out.length>=t)break;if(x<0||y<0||x>=W||y>=H||has(x,y)||used.has(x+','+y))continue;
    const om=dx===1?P([1,2]):dx===-1?P([0,3]):dy===1?P([2,3]):P([0,1]);used.add(x+','+y);out.push([x,y,om])}
  return out}
function areaSVG(W,H,cells,tris,cs){cs=cs||26;const pw=W*cs,ph=H*cs;let s=`<svg class="fig" viewBox="-2 -2 ${pw+4} ${ph+4}" width="${pw+4}" height="${ph+4}" aria-hidden="true">`;
  for(let x=0;x<=W;x++)s+=`<line x1="${x*cs}" y1="0" x2="${x*cs}" y2="${ph}" class="gl"/>`;
  for(let y=0;y<=H;y++)s+=`<line x1="0" y1="${y*cs}" x2="${pw}" y2="${y*cs}" class="gl"/>`;
  cells.forEach(([x,y])=>{s+=`<rect x="${x*cs}" y="${y*cs}" width="${cs}" height="${cs}" class="cl"/>`});
  (tris||[]).forEach(([x,y,om])=>{const c=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]].filter((_,i)=>i!==om).map(([a,b])=>`${a*cs},${b*cs}`).join(' ');s+=`<polygon points="${c}" class="cl"/>`});
  return s+'</svg>'}
/* wielokąt na kratkach (bok kratki = 1 cm) */
function gridPolySVG(W,H,pts,dash,cs){cs=cs||26;const pw=W*cs,ph=H*cs;let s=`<svg class="fig" viewBox="-2 -2 ${pw+4} ${ph+4}" width="${pw+4}" height="${ph+4}" aria-hidden="true">`;
  for(let x=0;x<=W;x++)s+=`<line x1="${x*cs}" y1="0" x2="${x*cs}" y2="${ph}" class="gl"/>`;
  for(let y=0;y<=H;y++)s+=`<line x1="0" y1="${y*cs}" x2="${pw}" y2="${y*cs}" class="gl"/>`;
  s+=`<polygon points="${pts.map(([a,b])=>`${a*cs},${b*cs}`).join(' ')}" class="cl"/>`;
  (dash||[]).forEach(([a,b,c,d])=>{s+=`<line x1="${a*cs}" y1="${b*cs}" x2="${c*cs}" y2="${d*cs}" class="dl"/>`});
  return s+'</svg>'}
/* wielokąt z podpisanymi bokami: pts zgodnie z ruchem wskazówek zegara (oś y w dół), labs [[nr boku, tekst]] */
function polySVG(pts,labs,dash){
  const Wu=Math.max(...pts.map(p=>p[0])),Hu=Math.max(...pts.map(p=>p[1])),sc=Math.min(250/Wu,160/Hu),pad=48;
  const m=([x,y])=>[pad+x*sc,pad*0.8+y*sc],pw=Wu*sc+2*pad,ph=Hu*sc+1.6*pad;
  let s=`<svg class="fig" viewBox="0 0 ${pw.toFixed(0)} ${ph.toFixed(0)}" width="${pw.toFixed(0)}" height="${ph.toFixed(0)}" aria-hidden="true"><polygon points="${pts.map(p=>m(p).map(v=>v.toFixed(1)).join(',')).join(' ')}" class="cl"/>`;
  (dash||[]).forEach(([a,b,c,d])=>{const[x1,y1]=m([a,b]),[x2,y2]=m([c,d]);s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="dl"/>`});
  labs.forEach(([i,t])=>{const p=m(pts[i]),q=m(pts[(i+1)%pts.length]),dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy)||1,nx=dy/L,ny=-dx/L,off=Math.abs(nx)>0.5?30:16;
    s+=`<text x="${((p[0]+q[0])/2+nx*off).toFixed(1)}" y="${((p[1]+q[1])/2+ny*off+5).toFixed(1)}" text-anchor="middle">${t}</text>`});
  return s+'</svg>'}
/* prostopadłościan w rzucie ukośnym: a szerokość, b głębokość, c wysokość */
function boxSVG(a,b,c,la,lb,lc,cubes){
  const k=Math.min(34,170/(a+b*0.45),120/(c+b*0.45)),A=a*k,C=c*k,dx=b*k*0.42,dy=b*k*0.42,pad=54;
  const x0=pad,y0=pad*0.6+dy,F=[[x0,y0],[x0+A,y0],[x0+A,y0+C],[x0,y0+C]],B=F.map(([x,y])=>[x+dx,y-dy]);
  const pg=(arr,cl)=>`<polygon points="${arr.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}" class="${cl}"/>`;
  const ln=(p,q,cl)=>`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" class="${cl}"/>`;
  const pw=A+dx+2*pad,ph=C+dy+pad*1.6;
  let s=`<svg class="fig" viewBox="0 0 ${pw.toFixed(0)} ${ph.toFixed(0)}" width="${pw.toFixed(0)}" height="${ph.toFixed(0)}" aria-hidden="true">`;
  s+=ln(B[3],B[0],'hd')+ln(B[3],B[2],'hd')+ln(B[3],F[3],'hd');
  s+=pg(F,'bf')+pg([F[0],F[1],B[1],B[0]],'bt')+pg([F[1],B[1],B[2],F[2]],'br');
  if(cubes){for(let i=1;i<a;i++){s+=ln([x0+i*k,y0],[x0+i*k,y0+C],'cg')+ln([x0+i*k,y0],[x0+i*k+dx,y0-dy],'cg')}
    for(let j=1;j<c;j++){s+=ln([x0,y0+j*k],[x0+A,y0+j*k],'cg')+ln([x0+A,y0+j*k],[x0+A+dx,y0+j*k-dy],'cg')}
    for(let i=1;i<b;i++){const fx=i/b*dx,fy=i/b*dy;s+=ln([x0+fx,y0-fy],[x0+A+fx,y0-fy],'cg')+ln([x0+A+fx,y0-fy],[x0+A+fx,y0+C-fy],'cg')}}
  if(la)s+=`<text x="${(x0+A/2).toFixed(1)}" y="${(y0+C+22).toFixed(1)}" text-anchor="middle">${la}</text>`;
  if(lc)s+=`<text x="${(x0-8).toFixed(1)}" y="${(y0+C/2+5).toFixed(1)}" text-anchor="end">${lc}</text>`;
  if(lb)s+=`<text x="${(x0+A+dx/2+10).toFixed(1)}" y="${(y0+C-dy/2+16).toFixed(1)}" text-anchor="start">${lb}</text>`;
  return s+'</svg>'}
/* siatka: prostokąty [x,y,w,h] w jednostkach, napisy [x,y,tekst] w jednostkach */
function netSVG(rects,labs,maxW,maxH){
  const Wu=Math.max(...rects.map(r=>r[0]+r[2])),Hu=Math.max(...rects.map(r=>r[1]+r[3])),k=Math.min((maxW||260)/Wu,(maxH||210)/Hu),pad=52;
  let s=`<svg class="fig" viewBox="0 0 ${(Wu*k+2*pad).toFixed(0)} ${(Hu*k+2*pad).toFixed(0)}" width="${(Wu*k+2*pad).toFixed(0)}" height="${(Hu*k+2*pad).toFixed(0)}" aria-hidden="true">`;
  rects.forEach(([x,y,w,h])=>{s+=`<rect x="${(pad+x*k).toFixed(1)}" y="${(pad+y*k).toFixed(1)}" width="${(w*k).toFixed(1)}" height="${(h*k).toFixed(1)}" class="cl"/>`});
  (labs||[]).forEach(([x,y,t,an,dx,dy])=>{s+=`<text x="${(pad+x*k+(dx||0)).toFixed(1)}" y="${(pad+y*k+5+(dy||0)).toFixed(1)}" text-anchor="${an||'middle'}">${t}</text>`});
  return s+'</svg>'}

/* ---- DZIAŁ 5: UŁAMKI ZWYKŁE ---- */
const UNITS_F=[
 {u:'godziny',to:'minut',base:60,ds:[2,3,4,5,6,10,12,15,20,30]},
 {u:'metra',to:'centymetrów',base:100,ds:[2,4,5,10,20,25,50]},
 {u:'kilograma',to:'gramów',base:1000,ds:[2,4,5,8,10,20,25,50]},
 {u:'złotego',to:'groszy',base:100,ds:[2,4,5,10,20,25,50]},
 {u:'doby',to:'godzin',base:24,ds:[2,3,4,6,8,12]},
 {u:'kilometra',to:'metrów',base:1000,ds:[2,4,5,8,10,20,100]}
];
Object.assign(G,{
frpart(L){
  const d=R(L===1?2:3,L===1?8:12),k=R(1,d-1),fig=partFig(d,k);
  if(L===1)return{html:'Jaka część figury jest zamalowana?'+figs(fig),fields:[FQ('Ułamek',[0,k,d],{nowhole:true})],
    path:[{label:'Na ile równych części podzielono figurę?',ans:d}],hint:'Mianownik mówi, na ile równych części podzielono całość, a licznik, ile części wzięto.',
    expl:`Figurę podzielono na ${d} równych części, zamalowano ${k}. To ${FR(k,d)} figury.`};
  if(L===2)return{html:'Jaka część figury <b>nie jest</b> zamalowana?'+figs(fig),fields:[FQ('Ułamek',[0,d-k,d],{nowhole:true})],
    path:[{label:'Ile części jest zamalowanych?',ans:k}],hint:'Policz części niezamalowane.',
    expl:`Wszystkich części jest ${d}, zamalowanych ${k}, więc niezamalowanych ${d} − ${k} = ${d-k}. To ${FR(d-k,d)} figury.`};
  const w=R(1,2),sf=d<=10&&R(0,1)?(x=>barSVG(d,x)):(x=>pieSVG(d,x)),full=rng(w).map(()=>sf(new Set(rng(d))));
  return{html:'Każda figura to jedna całość. Jaką liczbą mieszaną zapiszesz zamalowaną część wszystkich figur razem?'+figs(...full,sf(pickSh(d,k))),fields:[FQ('Liczba mieszana',[w,k,d])],
    path:[{label:'Ile figur jest zamalowanych w całości?',ans:w}],hint:'Całe figury to całości, a zamalowana część ostatniej figury to ułamek.',
    expl:`${w} ${plural(w,'figura zamalowana','figury zamalowane','figur zamalowanych')} w całości i ${FR(k,d)} ostatniej figury, czyli ${MX(w,k,d)}.`};
},
frunit(L){
  const o=P(UNITS_F),d=P(o.ds),k=R(1,d-1),one=o.base/d;
  if(L===1){const g=gcd(k,d),kk=k/g,dd=d/g;return{html:`Ile ${o.to} to ${FR(kk,dd)} ${o.u}?`,fields:[{label:o.to[0].toUpperCase()+o.to.slice(1),ans:o.base*kk/dd}],
    path:[{label:`Ile ${o.to} to ${FR(1,dd)} ${o.u}?`,ans:o.base/dd}],hint:`Najpierw podziel ${f(o.base)} na ${dd} równych części, potem weź ${kk} takie części.`,
    expl:`${FR(1,dd)} ${o.u} to ${f(o.base)} : ${dd} = ${f(o.base/dd)} ${o.to}, więc ${FR(kk,dd)} to ${kk} · ${f(o.base/dd)} = ${f(o.base*kk/dd)} ${o.to}.`}}
  if(L===2){const dd=R(3,9),kk=R(2,dd-1),m=R(3,12)*dd,nm=P(['Oblicz','Ile wynosi']);
    return{html:`${nm} ${FR(kk,dd)} liczby ${m}.`,fields:[{ans:m/dd*kk}],path:[{label:`${FR(1,dd)} liczby ${m} =`,ans:m/dd}],
      hint:'Podziel liczbę przez mianownik, a wynik pomnóż przez licznik.',expl:`${m} : ${dd} = ${m/dd}, a ${m/dd} · ${kk} = ${m/dd*kk}.`}}
  const w=R(1,3),g=gcd(k,d),kk=k/g,dd=d/g,on=o.base/dd;
  return{html:`Ile ${o.to} to ${MX(w,kk,dd)} ${o.u}?`,fields:[{label:o.to[0].toUpperCase()+o.to.slice(1),ans:w*o.base+kk*on}],
    path:[{label:`Ile ${o.to} to ${w} ${w===1?'całość':'całości'}?`,ans:w*o.base},{label:`Ile ${o.to} to ${FR(kk,dd)} ${o.u}?`,ans:kk*on}],
    hint:'Policz osobno całości i ułamek, potem dodaj.',expl:`${w} · ${f(o.base)} = ${f(w*o.base)}, ${FR(kk,dd)} to ${kk} · ${f(on)} = ${f(kk*on)}. Razem ${f(w*o.base+kk*on)} ${o.to}.`};
},
frline(L){
  const d=L===1?R(2,8):R(3,6),span=L===1?1:2,n=d*span,a=L===3?R(1,8):0;
  let i;do{i=R(1,n-1)}while(i%d===0);
  const labs=L===3?[[0,a],[d,a+1],[2*d,a+2]]:L===2?[[0,0],[d,1],[2*d,2]]:[[0,0],[d,1]];
  const N=a*d+i,ans=toMx(N,d);
  return{html:'Jaką liczbę oznacza punkt A?'+axSVG(n,d,labs.map(([x,t])=>[x,String(t)]),[[i,'A']]),fields:[FQ('A =',ans,L===1?{nowhole:true}:{})],
    path:[{label:`Na ile równych części podzielono odcinek od ${a} do ${a+1}?`,ans:d}],hint:'Policz, na ile kresek podzielono jedną całość. Jedna działka to ułamek o tym mianowniku.',
    expl:`Odcinek od ${a} do ${a+1} podzielono na ${d} części, więc jedna działka to ${FR(1,d)}. Punkt A leży ${i} ${plural(i,'działkę','działki','działek')} na prawo od ${labs[0][1]}: ${MXa(ans)}.`};
},
frcmp(L){
  let A,B,expl,path=[];
  if(L===1){const d=R(3,15);let a,b;do{a=R(1,d+3);b=R(1,d+3)}while(a===b);A=[0,a,d];B=[0,b,d];
    expl=`Mianowniki są równe (${d}), więc większy jest ułamek o większym liczniku.`}
  else if(L===2){const n=R(1,9);let p,q;do{p=R(n+1,15);q=R(n+1,15)}while(p===q);A=[0,n,p];B=[0,n,q];
    expl=`Liczniki są równe (${n}). Większy jest ten ułamek, w którym całość podzielono na mniej części, czyli o mniejszym mianowniku.`}
  else{let p,q,a,b;do{p=R(2,12);q=R(2,12);a=R(1,p-1);b=R(1,q-1)}while(p===q||lcm(p,q)>60);
    if(R(0,2)===0){const w=R(1,4);A=[w,a,p];B=[w,b,q]}else{A=[0,a,p];B=[0,b,q]}
    const m=lcm(p,q);path=[{label:'Wspólny mianownik (najmniejszy)',ans:m}];
    expl=`Sprowadzamy do mianownika ${m}: ${FR(a,p)} = ${FR(a*m/p,m)}, ${FR(b,q)} = ${FR(b*m/q,m)}. Porównujemy liczniki: ${a*m/p} i ${b*m/q}.`}
  const r=cmpA(A,B);
  return{html:'Wstaw znak &lt;, &gt; lub =.'+ex(`${MXa(A)} ${BOX} ${MXa(B)}`),fields:[CMP('Znak',r)],path,
    hint:L===1?'Przy równych mianownikach porównaj liczniki.':L===2?'Przy równych licznikach: im więcej części, tym każda mniejsza.':'Sprowadź oba ułamki do wspólnego mianownika.',expl:expl+` Zatem ${MXa(A)} ${CMPT[r]} ${MXa(B)}.`};
},
frext(L){
  if(L===1){const b=R(2,9),a=R(1,b-1),k=R(2,6),B=b*k;
    return{html:'Rozszerz ułamek. Jaka liczba jest w okienku?'+ex(`${FR(a,b)} = ${FR(BOX,B)}`),fields:[{label:'□ =',ans:a*k}],path:[{label:`Przez ile mnożysz mianownik ${b}, żeby dostać ${B}?`,ans:k}],
      hint:'Licznik i mianownik mnożymy przez tę samą liczbę.',expl:`${b} · ${k} = ${B}, więc licznik też mnożymy przez ${k}: ${a} · ${k} = ${a*k}.`}}
  if(L===2){const b=R(2,9),a=R(1,b-1),k=R(2,8),g=gcd(a,b),aa=a/g,bb=b/g;
    return{html:'Skróć ułamek. Jaka liczba jest w okienku?'+ex(`${FR(aa*k,bb*k)} = ${FR(BOX,bb)}`),fields:[{label:'□ =',ans:aa}],path:[{label:`Przez ile dzielisz mianownik ${bb*k}, żeby dostać ${bb}?`,ans:k}],
      hint:'Licznik i mianownik dzielimy przez tę samą liczbę.',expl:`${bb*k} : ${k} = ${bb}, więc ${aa*k} : ${k} = ${aa}.`}}
  let a,b;do{b=R(3,12);a=R(1,b-1)}while(gcd(a,b)!==1);const k=R(2,6),A=a*k,Bm=b*k;
  return{html:`Skróć ułamek ${FR(A,Bm)} tak bardzo, jak się da (do postaci nieskracalnej).`,fields:[FQ('Ułamek',[0,a,b],{nowhole:true,exact:true})],
    path:[{label:`Największa liczba, przez którą dzielą się ${A} i ${Bm}`,ans:k}],hint:'Szukaj liczby, przez którą dzieli się i licznik, i mianownik. Dziel tak długo, aż się nie da.',
    expl:`${A} : ${k} = ${a}, ${Bm} : ${k} = ${b}. ${FR(a,b)} nie da się już skrócić.`};
},
frimp(L){
  if(L===1){const d=R(2,9),w=R(1,6),n=R(1,d-1),N=w*d+n;
    return{html:`Zamień ułamek niewłaściwy ${FR(N,d)} na liczbę mieszaną.`,fields:[FQ('Liczba mieszana',[w,n,d],{exact:true})],path:[{label:`${N} : ${d} = ? (sam wynik bez reszty)`,ans:w}],
      hint:'Podziel licznik przez mianownik z resztą. Wynik to całości, a reszta to nowy licznik.',expl:`${N} : ${d} = ${w} r. ${n}, więc ${FR(N,d)} = ${MX(w,n,d)}.`}}
  if(L===2){const d=R(2,12),w=R(1,15),n=R(1,d-1),N=w*d+n;
    return{html:`Zamień liczbę mieszaną ${MX(w,n,d)} na ułamek niewłaściwy.`,fields:[FQ('Ułamek niewłaściwy',[0,N,d],{nowhole:true,exact:true})],path:[{label:`Ile ${d===2?'połówek':'części'} ma ${w} ${w===1?'całość':'całości'} (${w} · ${d})?`,ans:w*d}],
      hint:'Pomnóż całości przez mianownik i dodaj licznik.',expl:`${w} · ${d} + ${n} = ${N}, więc ${MX(w,n,d)} = ${FR(N,d)}.`}}
  const d=P([2,3,4,5]),bags=rng(3).map(()=>[R(1,4),R(0,d-1)]),N=bags.reduce((s,[w,n])=>s+w*d+n,0);
  return{html:`Zawartość trzech worków (${bags.map(([w,n])=>MX(w,n,d)+' kg').join(', ')}) dzielimy na porcje po ${FR(1,d)} kg. Ile porcji otrzymamy?`,fields:[{label:'Porcji',ans:N}],
    path:[{label:`Ile porcji z pierwszego worka (${MX(bags[0][0],bags[0][1],d)} kg)?`,ans:bags[0][0]*d+bags[0][1]}],hint:'Zamień każdą liczbę mieszaną na ułamek niewłaściwy. Licznik to liczba porcji.',
    expl:`${bags.map(([w,n])=>`${MX(w,n,d)} = ${FR(w*d+n,d)}`).join(', ')}. Porcji: ${bags.map(([w,n])=>w*d+n).join(' + ')} = ${N}.`};
},
fradd(L){
  const d=R(3,13);
  if(L===1){const a=R(1,d-2),b=R(1,d-1-a);const s=simp(a+b,d);
    return{html:'Oblicz.'+ex(`${FR(a,d)} + ${FR(b,d)} =`),fields:[FQ('Suma',[0,a+b,d],{nowhole:true})],path:[{label:'Suma liczników',ans:a+b}],
      hint:'Gdy mianowniki są równe, dodajemy liczniki, a mianownik zostaje.',expl:`${a} + ${b} = ${a+b}, więc wynik to ${FR(a+b,d)}${s[1]!==a+b?` (po skróceniu ${MXa(s)})`:''}.`}}
  if(L===2){const a=R(2,d-1),b=R(d-a+1,d-1),S=a+b,m=toMx(S,d);
    return{html:'Oblicz. Wynik zapisz jako liczbę mieszaną.'+ex(`${FR(a,d)} + ${FR(b,d)} =`),fields:[FQ('Suma',m,{form:'mixed'})],path:[{label:'Suma liczników',ans:S}],
      hint:'Dodaj liczniki. Jeśli wyjdzie ułamek niewłaściwy, wyłącz całości.',expl:`${FR(a,d)} + ${FR(b,d)} = ${FR(S,d)} = ${MXa(m)}.`}}
  const w1=R(1,9),w2=R(1,9),a=R(1,d-1),b=R(1,d-1),N=(w1+w2)*d+a+b,m=toMx(N,d);
  return{html:'Oblicz.'+ex(`${MX(w1,a,d)} + ${MX(w2,b,d)} =`),fields:[FQ('Suma',m,{form:'mixed'})],path:[{label:'Suma całości',ans:w1+w2},{label:'Suma liczników ułamków',ans:a+b}],
    hint:'Dodaj osobno całości i osobno ułamki. Jeśli ułamek wyjdzie niewłaściwy, zamień go.',expl:`Całości: ${w1} + ${w2} = ${w1+w2}. Ułamki: ${FR(a,d)} + ${FR(b,d)} = ${FR(a+b,d)}${a+b>=d?` = ${MXa(toMx(a+b,d))}`:''}. Razem ${MXa(m)}.`};
},
frsub(L){
  const d=R(3,13);
  if(L===1){const a=R(2,d-1),b=R(1,a-1);
    return{html:'Oblicz.'+ex(`${FR(a,d)} − ${FR(b,d)} =`),fields:[FQ('Różnica',[0,a-b,d],{nowhole:true})],path:[{label:'Różnica liczników',ans:a-b}],
      hint:'Gdy mianowniki są równe, odejmujemy liczniki.',expl:`${a} − ${b} = ${a-b}, więc wynik to ${FR(a-b,d)}.`}}
  if(L===2){const w=R(1,10),b=R(1,d-1);
    return{html:'Oblicz.'+ex(`${w} − ${FR(b,d)} =`),fields:[FQ('Różnica',[w-1,d-b,d],{form:'mixed'})],path:[{label:`1 całość to ile ${d}-tych części?`,ans:d}],
      hint:`Zamień jedną całość na ${FR(d,d)}.`,expl:`${w} = ${w-1} i ${FR(d,d)}. ${FR(d,d)} − ${FR(b,d)} = ${FR(d-b,d)}. Wynik: ${MX(w-1,d-b,d)}.`}}
  let w1,w2,a,b;do{w1=R(3,12);w2=R(1,w1-1);a=R(1,d-1);b=R(1,d-1)}while(a===b);const N=w1*d+a-(w2*d+b),m=toMx(N,d);
  return{html:'Oblicz.'+ex(`${MX(w1,a,d)} − ${MX(w2,b,d)} =`),fields:[FQ('Różnica',m,{form:'mixed'})],
    path:a<b?[{label:`Zamień ${MX(w1,a,d)}: ${w1-1} i ile ${d}-tych?`,ans:d+a}]:[{label:'Różnica całości',ans:w1-w2}],
    hint:a<b?'Ułamek odjemnej jest za mały. Zamień jedną całość na ułamek.':'Odejmij osobno całości i ułamki.',
    expl:a<b?`${MX(w1,a,d)} = ${w1-1} i ${FR(d+a,d)}. Całości: ${w1-1} − ${w2} = ${w1-1-w2}. Ułamki: ${FR(d+a,d)} − ${FR(b,d)} = ${FR(d+a-b,d)}. Wynik ${MXa(m)}.`
      :`Całości: ${w1} − ${w2} = ${w1-w2}. Ułamki: ${FR(a,d)} − ${FR(b,d)} = ${FR(a-b,d)}. Wynik ${MXa(m)}.`};
},
frword(L){
  if(L===1){const d=P([4,5,6,8,10,12]),a=R(1,d-2),b=R(1,d-1-a),x=P(NF),y=P(NF.filter(n=>n!==x));
    return{html:`${x} zjadła ${FR(a,d)} pizzy, a ${y} ${FR(b,d)} tej samej pizzy. Jaką część pizzy zjadły razem?`,fields:[FQ('Część pizzy',[0,a+b,d],{nowhole:true})],path:[opSel('Które działanie?','a')],
      hint:'Dodaj obie części.',expl:`${FR(a,d)} + ${FR(b,d)} = ${FR(a+b,d)}. Zostało ${FR(d-a-b,d)} pizzy.`}}
  if(L===2){const d=R(3,9),k=R(1,d-1),n=d*R(3,6),kids=n;
    return{html:`W klasie jest ${kids} uczniów. ${FR(k,d)} z nich to dziewczynki. Ilu jest chłopców?`,fields:[{label:'Chłopców',ans:kids-kids/d*k}],
      path:[{label:`Ile to ${FR(1,d)} klasy?`,ans:kids/d},{label:'Ile jest dziewczynek?',ans:kids/d*k}],hint:'Najpierw policz dziewczynki: podziel przez mianownik, pomnóż przez licznik.',
      expl:`${FR(1,d)} z ${kids} to ${kids/d}. Dziewczynek: ${k} · ${kids/d} = ${kids/d*k}. Chłopców: ${kids} − ${kids/d*k} = ${kids-kids/d*k}.`}}
  const q=[R(1,3),R(1,3),R(2,6)],N=q[0]+2*q[1]+q[2],m=toMx(N,4);
  return{html:`Pani Ewa kupiła ${['ćwierć','pół','trzy czwarte'][q[0]-1]} kilograma szynki, ${q[1]===1?'pół kilograma':q[1]+' razy po pół kilograma'} kiełbasy i ${MX(Math.floor(q[2]/4),q[2]%4,4)} kg schabu. Ile kilogramów ważyły razem zakupy?`,
    fields:[FQ('Kilogramów',m)],path:[{label:'Ile to ćwierćkilogramów (części po 1/4 kg) razem?',ans:N}],hint:'Zamień wszystko na ćwierci kilograma: pół to 2/4, ćwierć to 1/4.',
    expl:`Szynka ${FR(q[0],4)} kg, kiełbasa ${FR(2*q[1],4)} kg, schab ${FR(q[2],4)} kg. Razem ${FR(N,4)} kg = ${MXa(m)} kg.`};
}
});

/* ---- DZIAŁ 6: UŁAMKI DZIESIĘTNE ---- */
const r6=x=>Math.round(x*1e6)/1e6;
const WORD_DEC={10:['dziesiąta','dziesiąte','dziesiątych'],100:['setna','setne','setnych'],1000:['tysięczna','tysięczne','tysięcznych']};
Object.assign(G,{
dcread(L){
  if(L===1){const d=P([10,100]),n=R(1,d-1);
    return{html:`Zapisz w postaci ułamka dziesiętnego: ${FR(n,d)}.`,fields:[DQ('Ułamek dziesiętny',n/d)],path:[{label:'Ile miejsc po przecinku będzie miał wynik?',ans:String(d).length-1}],
      hint:'Mianownik 10 to jedno miejsce po przecinku, 100 to dwa miejsca.',expl:`${FR(n,d)} = ${DF(n/d)}.`}}
  if(L===2){const d=P([100,1000]),w=R(1,30),n=R(1,d-1);
    return{html:`Zapisz w postaci ułamka dziesiętnego: ${MX(w,n,d)}.`,fields:[DQ('Ułamek dziesiętny',w+n/d)],path:[{label:'Ile miejsc po przecinku?',ans:String(d).length-1}],
      hint:'Całości przed przecinkiem, a licznik po przecinku. Uzupełnij zerami, żeby miejsc było tyle, ile zer w mianowniku.',expl:`${MX(w,n,d)} = ${DF(w+n/d,String(d).length-1)}.`}}
  const d=P([10,100,1000]),w=R(0,20),n=R(1,d-1),wd=WORD_DEC[d];
  return{html:`Zapisz cyframi liczbę: <b>${w} ${plural(w,'cała','całe','całych')} i ${n} ${plural(n,wd[0],wd[1],wd[2])}</b>.`,fields:[DQ('Liczba',w+n/d)],path:[],
    hint:'Dziesiąte to pierwsze miejsce po przecinku, setne drugie, tysięczne trzecie.',expl:`${w} i ${FR(n,d)} = ${DF(w+n/d,String(d).length-1)}.`};
},
dcunits(L){
  const sys=[['m','cm',100],['cm','mm',10],['km','m',1000],['dm','cm',10],['m','dm',10]];
  const [B,S,k]=P(sys),dp=String(k).length-1;
  if(L===1){const a=R(1,20),b=R(1,k-1);
    return{html:`Wyraź w ${B==='km'?'kilometrach':B==='m'?'metrach':B==='cm'?'centymetrach':'decymetrach'}: <b>${a} ${B} ${b} ${S}</b>.`,fields:[DQ(B,a+b/k)],path:[{label:`Jaką częścią ${B} jest 1 ${S}? (1 : ?)`,ans:k}],
      hint:`1 ${S} = ${FR(1,k)} ${B} = ${DF(1/k,dp)} ${B}.`,expl:`${b} ${S} = ${FR(b,k)} ${B} = ${DF(b/k,dp)} ${B}, więc ${a} ${B} ${b} ${S} = ${DF(a+b/k,dp)} ${B}.`}}
  if(L===2){const x=r6(R(1,9999)/k);
    return{html:`Ile ${S} to <b>${DF(x)} ${B}</b>?`,fields:[{label:S,ans:Math.round(x*k)}],path:[{label:`1 ${B} = ? ${S}`,ans:k}],
      hint:`Pomnóż przez ${k}: przesuń przecinek o ${dp} ${plural(dp,'miejsce','miejsca','miejsc')} w prawo.`,expl:`${DF(x)} · ${k} = ${f(Math.round(x*k))} ${S}.`}}
  const a=R(1,15),b=R(1,k-1),x=a+b/k;
  return{html:`Zapisz <b>${DF(x,dp)} ${B}</b> jako wyrażenie dwumianowane (${B} i ${S}).`,fields:[{label:B,ans:a},{label:S,ans:b}],path:[],
    hint:'Część całkowita to pełne jednostki, a to, co po przecinku, zamień na mniejszą jednostkę.',expl:`${DF(x,dp)} ${B} = ${a} ${B} i ${DF(b/k,dp)} ${B} = ${a} ${B} ${b} ${S}.`};
},
dcmass(L){
  const sys=[['kg','g',1000],['kg','dag',100],['dag','g',10],['t','kg',1000]];
  const [B,S,k]=P(sys),dp=String(k).length-1;
  if(L===1){const a=R(1,12),b=R(1,k-1);
    return{html:`Wyraź w ${B==='kg'?'kilogramach':B==='t'?'tonach':'dekagramach'}: <b>${a} ${B} ${b} ${S}</b>.`,fields:[DQ(B,a+b/k)],path:[{label:`1 ${B} = ? ${S}`,ans:k}],
      hint:`1 ${S} = ${DF(1/k,dp)} ${B}.`,expl:`${b} ${S} = ${DF(b/k,dp)} ${B}, więc razem ${DF(a+b/k,dp)} ${B}.`}}
  if(L===2){const x=r6(R(1,5000)/k);
    return{html:`Ile ${S} to <b>${DF(x)} ${B}</b>?`,fields:[{label:S,ans:Math.round(x*k)}],path:[{label:`1 ${B} = ? ${S}`,ans:k}],
      hint:`Pomnóż przez ${k}.`,expl:`${DF(x)} · ${k} = ${f(Math.round(x*k))} ${S}.`}}
  const a=R(1,9),b=R(1,k-1);
  return{html:`Zapisz <b>${DF(a+b/k,dp)} ${B}</b> jako wyrażenie dwumianowane.`,fields:[{label:B,ans:a},{label:S,ans:b}],path:[],
    hint:'Część całkowita to pełne jednostki, część ułamkową zamień na mniejszą jednostkę.',expl:`${DF(a+b/k,dp)} ${B} = ${a} ${B} ${b} ${S}.`};
},
dccmp(L){
  if(L<3){const dp=L===1?2:3,w=R(0,12);let a,b;do{a=r6(w+R(1,10**dp-1)/10**dp);b=r6(w+R(1,10**dp-1)/10**dp);if(R(0,1))b=r6(Math.round(b*10)/10)}while(a===b);
    if(R(0,4)===0)b=a;const r=a<b?'<':a>b?'>':'=';const sa=DF(a),sb=DF(b);
    return{html:'Wstaw znak &lt;, &gt; lub =.'+ex(`${sa} ${BOX} ${sb}`),fields:[CMP('Znak',r)],path:[],
      hint:'Porównuj cyfry na kolejnych miejscach po przecinku: najpierw dziesiąte, potem setne… Możesz dopisać zera na końcu.',
      expl:`Dopisujemy zera, żeby obie liczby miały tyle samo miejsc: ${DF(a,dp)} i ${DF(b,dp)}. Wtedy ${DF(a,dp)} ${CMPT[r]} ${DF(b,dp)}.`}}
  const w=R(1,9),digs=shuffle([R(1,9),R(0,9),R(1,9)]);let xs=[r6(w+digs[0]/10),r6(w+digs[0]/10+digs[1]/100+digs[2]/1000),r6(w+digs[1]/10+digs[0]/100),r6(w+digs[2]/100+digs[0]/1000)];
  xs=[...new Set(xs)];while(xs.length<4)xs.push(r6(w+R(1,999)/1000)),xs=[...new Set(xs)];xs=shuffle(xs);
  const big=R(0,1),t=big?Math.max(...xs):Math.min(...xs);
  return{html:`Która z liczb jest <b>${big?'największa':'najmniejsza'}</b>? ${xs.map(DF).join('; ')}`,fields:[SEL('Liczba',DF(t),[['','— wybierz —'],...xs.map(x=>[DF(x),DF(x)])])],path:[],
    hint:'Wszystkie mają tę samą część całkowitą. Porównaj dziesiąte, potem setne, potem tysięczne.',expl:`Po dopisaniu zer: ${xs.map(x=>DF(x,3)).join('; ')}. ${big?'Największa':'Najmniejsza'} jest ${DF(t)}.`};
},
dcline(L){
  if(L===1){const a=R(0,9),i=R(1,9);
    return{html:'Jaką liczbę oznacza punkt A? Wpisz ułamek dziesiętny.'+axSVG(10,10,[[0,String(a)],[10,String(a+1)]],[[i,'A']]),fields:[DQ('A =',a+i/10)],path:[{label:'Ile wynosi jedna działka? (wpisz jako ułamek dziesiętny)',kind:'dec',ans:0.1}],
      hint:'Od jednej całości do następnej jest 10 działek, więc działka to 0,1.',expl:`Działka to 0,1. Punkt A leży ${i} ${plural(i,'działkę','działki','działek')} od ${a}: ${DF(a+i/10)}.`}}
  if(L===2){const a=r6(R(1,59)/10),i=R(1,9);
    return{html:'Jaką liczbę oznacza punkt A?'+axSVG(10,10,[[0,DF(a)],[10,DF(r6(a+0.1))]],[[i,'A']]),fields:[DQ('A =',r6(a+i/100))],path:[{label:'Ile wynosi jedna działka?',kind:'dec',ans:0.01}],
      hint:'Między podpisanymi liczbami jest 0,1, a działek 10. Jedna działka to 0,01.',expl:`Działka to 0,01. A = ${DF(a)} + ${i} · 0,01 = ${DF(r6(a+i/100))}.`}}
  const a=R(1,9)*10+R(0,9),i=R(0,9);const x=r6(a/10+i/10+0.05);
  return{html:'Punkt A leży dokładnie pośrodku między sąsiednimi kreseczkami. Jaką liczbę oznacza?'+axSVG(10,5,[[0,DF(a/10)],[5,DF(r6(a/10+0.5))],[10,DF(r6(a/10+1))]],[[i+0.5,'A']]),fields:[DQ('A =',x)],
    path:[{label:'Ile wynosi jedna działka?',kind:'dec',ans:0.1}],hint:'Połowa działki 0,1 to 0,05.',expl:`Działka to 0,1, połowa działki to 0,05. A = ${DF(a/10)} + ${i} · 0,1 + 0,05 = ${DF(x)}.`};
},
dcadd(L){
  if(L===1){const a=r6(R(1,99)/10),b=r6(R(1,99)/10);
    return{html:'Oblicz w pamięci.'+ex(`${DF(a)} + ${DF(b)} =`),fields:[DQ('Suma',r6(a+b))],path:[{label:'Ile dziesiątych razem? (np. 3,6 to 36 dziesiątych)',ans:Math.round((a+b)*10)}],
      hint:'Policz w dziesiątych częściach, jak w liczbach naturalnych.',expl:`${Math.round(a*10)} + ${Math.round(b*10)} = ${Math.round((a+b)*10)} dziesiątych, czyli ${DF(r6(a+b))}.`}}
  if(L===2){const a=r6(R(100,9999)/P([100,1000])),b=r6(R(1,99)/P([10,100]));
    return{html:'Oblicz (przecinek pod przecinkiem).'+ex(`${DF(a)} + ${DF(b)} =`),fields:[DQ('Suma',r6(a+b))],path:[],
      hint:'Zapisz liczby jedna pod drugą tak, żeby przecinki były w jednej kolumnie. Brakujące miejsca uzupełnij zerami.',expl:`${DF(a)} + ${DF(b)} = ${DF(r6(a+b))}.`}}
  if(R(0,1)){const w=R(3,10),a=r6(w-R(1,99)/100);
    return{html:'Jaka liczba jest w okienku?'+ex(`${DF(a)} + ${BOX} = ${w}`),fields:[DQ('□ =',r6(w-a))],path:[opSel('Jakim działaniem znajdziesz □?','s')],
      hint:'Brakujący składnik to suma minus znany składnik.',expl:`${w} − ${DF(a)} = ${DF(r6(w-a))}.`}}
  const xs=[r6(R(10,999)/100),r6(R(1,99)/10),r6(R(100,9999)/1000)],s=r6(xs[0]+xs[1]+xs[2]);
  return{html:'Oblicz.'+ex(xs.map(x=>DF(x)).join(' + ')+' ='),fields:[DQ('Suma',s)],path:[{label:`${DF(xs[0])} + ${DF(xs[1])} =`,kind:'dec',ans:r6(xs[0]+xs[1])}],
    hint:'Dodawaj po kolei, pilnując przecinków.',expl:`${DF(xs[0])} + ${DF(xs[1])} = ${DF(r6(xs[0]+xs[1]))}, a ${DF(r6(xs[0]+xs[1]))} + ${DF(xs[2])} = ${DF(s)}.`};
},
dcsub(L){
  if(L===1){let a,b;do{a=r6(R(11,99)/10);b=r6(R(1,98)/10)}while(b>=a);
    return{html:'Oblicz w pamięci.'+ex(`${DF(a)} − ${DF(b)} =`),fields:[DQ('Różnica',r6(a-b))],path:[{label:'Ile dziesiątych zostaje?',ans:Math.round((a-b)*10)}],
      hint:'Policz w dziesiątych.',expl:`${Math.round(a*10)} − ${Math.round(b*10)} = ${Math.round((a-b)*10)} dziesiątych = ${DF(r6(a-b))}.`}}
  if(L===2){const a=R(2,20),b=r6(R(1,a*100-1)/P([100,1000]));
    return{html:'Oblicz.'+ex(`${a} − ${DF(b)} =`),fields:[DQ('Różnica',r6(a-b))],path:[],hint:`Zapisz ${a} z zerami po przecinku (np. ${DF(a,3)}) i odejmuj pisemnie, przecinek pod przecinkiem.`,
      expl:`${a} − ${DF(b)} = ${DF(r6(a-b))}. Sprawdzenie: ${DF(r6(a-b))} + ${DF(b)} = ${a}.`}}
  let a,b;do{a=r6(R(200,9999)/100);b=r6(R(1,9999)/1000)}while(b>=a);
  return{html:'Oblicz.'+ex(`${DF(a)} − ${DF(b)} =`),fields:[DQ('Różnica',r6(a-b))],path:[],hint:'Dopisz zero, żeby obie liczby miały po trzy miejsca po przecinku. Przecinek pod przecinkiem.',
    expl:`${DF(a,3)} − ${DF(b,3)} = ${DF(r6(a-b))}. Sprawdzenie dodawaniem: ${DF(r6(a-b))} + ${DF(b)} = ${DF(a)}.`};
},
dcword(L){
  if(L===1){const p=r6(R(150,990)/100),q=r6(R(120,890)/100),nm=P(NM);
    return{html:`${nm} kupił zeszyt za ${DF(p,2)} zł i długopis za ${DF(q,2)} zł. Ile zapłacił razem?`,fields:[DQ('Złotych',r6(p+q),2)],path:[opSel('Które działanie?','a')],
      hint:'Dodaj ceny, przecinek pod przecinkiem.',expl:`${DF(p,2)} + ${DF(q,2)} = ${DF(r6(p+q),2)} zł.`}}
  if(L===2){const p=r6(R(150,990)/100),q=r6(R(120,890)/100),s=r6(p+q),m=P([10,20,50].filter(x=>x>s));
    return{html:`Mama kupiła chleb za ${DF(p,2)} zł i masło za ${DF(q,2)} zł. Zapłaciła banknotem ${m} zł. Ile reszty otrzymała?`,fields:[DQ('Reszta (zł)',r6(m-s),2)],
      path:[{label:'Ile kosztowały zakupy (zł)?',kind:'dec',ans:s}],hint:'Najpierw dodaj ceny, potem odejmij od zapłaconej kwoty.',expl:`${DF(p,2)} + ${DF(q,2)} = ${DF(s,2)} zł. Reszta: ${m} − ${DF(s,2)} = ${DF(r6(m-s),2)} zł.`}}
  const a=r6(R(500,900)/100),b=r6(R(10,90)/100),c=r6(R(10,80)/100),t=P(NF);
  return{html:`${t} skoczyła w dal ${DF(a,2)} m. W drugiej próbie skoczyła o ${DF(b,2)} m dalej, a w trzeciej o ${DF(c,2)} m bliżej niż w drugiej. Ile wynosił trzeci skok?`,fields:[DQ('Metrów',r6(a+b-c),2)],
    path:[{label:'Długość drugiego skoku (m)',kind:'dec',ans:r6(a+b)}],hint:'Oblicz najpierw drugi skok.',expl:`Drugi: ${DF(a,2)} + ${DF(b,2)} = ${DF(r6(a+b),2)} m. Trzeci: ${DF(r6(a+b),2)} − ${DF(c,2)} = ${DF(r6(a+b-c),2)} m.`};
}
});

/* ---- DZIAŁ 7: POLA FIGUR ---- */
const SQU=[['dm²','cm²',100],['m²','dm²',100],['cm²','mm²',100],['m²','cm²',10000]];
Object.assign(G,{
arunit(L){
  if(L===1){const a=R(2,12),b=R(2,12);
    return{html:`Ile kwadratów o boku 1 cm mieści się w prostokącie o wymiarach ${a} cm × ${b} cm? Tyle centymetrów kwadratowych ma jego pole.`,fields:[{label:'cm²',ans:a*b}],
      path:[{label:'Ile kwadratów mieści się w jednym rzędzie?',ans:a}],hint:'Policz kwadraty w jednym rzędzie i pomnóż przez liczbę rzędów.',expl:`${a} kwadratów w rzędzie, ${b} rzędów: ${a} · ${b} = ${a*b} cm².`}}
  if(L===2){const [B,S,k]=P(SQU),a=R(2,30);
    if(R(0,1))return{html:`Zamień jednostki: <b>${a} ${B} = ? ${S}</b>`,fields:[{label:S,ans:a*k}],path:[{label:`1 ${B} = ? ${S}`,ans:k}],
      hint:`Kwadrat o boku 1 ${B.slice(0,-1)} ma bok ${Math.sqrt(k)} ${S.slice(0,-1)}, więc pole ${Math.sqrt(k)} · ${Math.sqrt(k)} = ${f(k)} ${S}.`,expl:`1 ${B} = ${f(k)} ${S}, więc ${a} ${B} = ${f(a*k)} ${S}.`};
    return{html:`Zamień jednostki: <b>${f(a*k)} ${S} = ? ${B}</b>`,fields:[{label:B,ans:a}],path:[{label:`1 ${B} = ? ${S}`,ans:k}],
      hint:`Podziel przez ${f(k)}.`,expl:`${f(a*k)} : ${f(k)} = ${a} ${B}.`}}
  if(R(0,1)){const a=R(1,5),b=R(2,8);
    return{html:`Ile kwadratów o boku 1 mm mieści się w prostokącie o wymiarach ${a} cm × ${b} cm?`,fields:[{label:'Kwadratów',ans:a*b*100}],
      path:[{label:`Ile milimetrów to ${a} cm?`,ans:a*10},{label:`Ile milimetrów to ${b} cm?`,ans:b*10}],hint:'Zamień boki na milimetry, a potem pomnóż.',expl:`${a*10} mm · ${b*10} mm = ${f(a*b*100)} kwadratów (mm²).`}}
  const a=R(2,6),b=R(3,9);
  return{html:`Ile kwadratów o boku 1 dm mieści się w prostokącie o wymiarach ${a} m × ${b} m?`,fields:[{label:'Kwadratów',ans:a*b*100}],
    path:[{label:`Ile decymetrów to ${a} m?`,ans:a*10}],hint:'1 m = 10 dm. Zamień boki na decymetry.',expl:`${a*10} dm · ${b*10} dm = ${f(a*b*100)} dm².`};
},
argrid(L){
  const W=8,H=6,n=L===1?R(5,12):R(5,10),cells=polyo(n,W,H),tris=L===1?[]:addTris(cells,L===2?2:R(3,5),W,H),A=cells.length+tris.length/2;
  return{html:`Jednostką pola jest jedna kratka. Jakie pole ma zacieniowana figura?${L>1?' (Trójkąt to połowa kratki.)':''}`+figs(areaSVG(W,H,cells,tris)),fields:[DQ('Pole (kratek)',A)],
    path:L===1?[]:[{label:'Ile jest całych kratek?',ans:cells.length},{label:'Ile jest połówek kratki (trójkątów)?',ans:tris.length}],
    hint:L===1?'Policz kratki po kolei, np. rzędami.':'Policz całe kratki, a dwie połówki dają jedną kratkę.',
    expl:L===1?`Figura składa się z ${A} kratek, więc jej pole to ${A}.`:`${cells.length} całych kratek i ${tris.length} ${plural(tris.length,'połówka','połówki','połówek')} (${tris.length} : 2 = ${DF(tris.length/2)}). Pole: ${DF(A)}.`};
},
arrect(L){
  if(L===1){if(R(0,1)){const a=R(2,15);return{html:`Oblicz pole kwadratu o boku ${a} cm.`,fields:[{label:'cm²',ans:a*a}],path:[opSel('Które działanie?','m')],hint:'Pole kwadratu = bok · bok.',expl:`${a} · ${a} = ${a*a} cm².`}}
    const a=R(2,20),b=R(2,15);return{html:`Oblicz pole prostokąta o wymiarach ${a} cm × ${b} cm.`,fields:[{label:'cm²',ans:a*b}],path:[opSel('Które działanie?','m')],hint:'Pole prostokąta = długość · szerokość.',expl:`${a} · ${b} = ${a*b} cm².`}}
  if(L===2){const v=R(0,2);
    if(v===0){const a=R(2,25);return{html:`Obwód kwadratu wynosi ${4*a} cm. Oblicz jego pole.`,fields:[{label:'cm²',ans:a*a}],path:[{label:'Jaką długość ma bok (cm)?',ans:a}],
      hint:'Bok kwadratu to obwód podzielony przez 4.',expl:`Bok: ${4*a} : 4 = ${a} cm. Pole: ${a} · ${a} = ${a*a} cm².`}}
    if(v===1){const a=R(1,9),b=R(2,30);return{html:`Oblicz pole prostokąta o wymiarach ${a} m × ${b} dm. Wynik podaj w dm².`,fields:[{label:'dm²',ans:a*10*b}],path:[{label:`Ile dm to ${a} m?`,ans:a*10}],
      hint:'Oba boki muszą być w tej samej jednostce.',expl:`${a} m = ${a*10} dm. Pole: ${a*10} · ${b} = ${a*10*b} dm².`}}
    const a=R(3,20),b=R(2,15);return{html:`Jeden bok prostokąta ma ${a} cm, a obwód wynosi ${2*(a+b)} cm. Oblicz pole.`,fields:[{label:'cm²',ans:a*b}],path:[{label:'Długość drugiego boku (cm)',ans:b}],
      hint:'Połowa obwodu to suma dwóch sąsiednich boków.',expl:`${2*(a+b)} : 2 = ${a+b}, drugi bok: ${a+b} − ${a} = ${b} cm. Pole: ${a} · ${b} = ${a*b} cm².`}}
  if(R(0,1)){const a=R(3,25),b=R(3,25);return{html:`Pole prostokąta wynosi ${a*b} cm², a jeden z boków ma ${a} cm. Ile wynosi obwód tego prostokąta?`,fields:[{label:'Obwód (cm)',ans:2*(a+b)}],
    path:[{label:'Długość drugiego boku (cm)',ans:b}],hint:'Drugi bok = pole : znany bok.',expl:`${a*b} : ${a} = ${b} cm. Obwód: 2 · (${a} + ${b}) = ${2*(a+b)} cm.`}}
  const a=R(6,20),d=R(1,a-2);return{html:`Prostokąt ma jeden bok długości ${a} cm, a drugi o ${d} cm krótszy. Oblicz pole prostokąta.`,fields:[{label:'cm²',ans:a*(a-d)}],path:[{label:'Długość drugiego boku (cm)',ans:a-d}],
    hint:'Najpierw oblicz drugi bok.',expl:`Drugi bok: ${a} − ${d} = ${a-d} cm. Pole: ${a} · ${a-d} = ${a*(a-d)} cm².`};
},
arcomp(L){
  const u=P(['cm','m']),W=R(5,12),H=R(4,9),w=R(2,W-2),h=R(1,H-2);
  const pts=[[0,0],[W-w,0],[W-w,h],[W,h],[W,H],[0,H]],labs=[[0,`${W-w} ${u}`],[1,`${h} ${u}`],[2,`${w} ${u}`],[4,`${W} ${u}`],[5,`${H} ${u}`]];
  const A=W*H-w*h,O=2*(W+H);
  const fields=[{label:`Pole (${u}²)`,ans:A}];if(L===3)fields.push({label:`Obwód (${u})`,ans:O});
  return{html:`Oblicz ${L===3?'pole i obwód':'pole'} figury przedstawionej na rysunku.`+figs(polySVG(pts,labs,L===1?[[W-w,h,W-w,H]]:null)),fields,
    path:L===1?[{label:`Pole lewego prostokąta (${W-w} × ${H})`,ans:(W-w)*H},{label:`Pole prawego prostokąta (${w} × ${H-h})`,ans:w*(H-h)}]:[{label:`Pole dużego prostokąta ${W} × ${H}`,ans:W*H},{label:`Pole wyciętego prostokąta ${w} × ${h}`,ans:w*h}],
    hint:L===1?'Przerywana linia dzieli figurę na dwa prostokąty. Dodaj ich pola.':'Uzupełnij figurę do dużego prostokąta i odejmij pole brakującej części.',
    expl:(L===1?`${W-w} · ${H} + ${w} · ${H-h} = ${(W-w)*H} + ${w*(H-h)} = ${A} ${u}².`:`${W} · ${H} − ${w} · ${h} = ${W*H} − ${w*h} = ${A} ${u}².`)+(L===3?` Obwód: bok wycięcia nie zmienia obwodu, więc jest taki jak prostokąta ${W} × ${H}: 2 · (${W} + ${H}) = ${O} ${u}.`:'')};
},
arword(L){
  if(L===1){const a=R(3,7),b=R(2,6),p=R(3,9)*10;
    return{html:`Podłoga pokoju ma wymiary ${a} m × ${b} m. Metr kwadratowy paneli kosztuje ${p} zł. Ile kosztują panele na całą podłogę?`,fields:[{label:'Złotych',ans:a*b*p}],
      path:[{label:'Pole podłogi (m²)',ans:a*b}],hint:'Najpierw pole podłogi, potem pomnóż przez cenę 1 m².',expl:`Pole: ${a} · ${b} = ${a*b} m². Koszt: ${a*b} · ${p} = ${f(a*b*p)} zł.`}}
  if(L===2){const t=P([20,25,50]),k=100/t,a=R(2,6),b=R(2,5);
    return{html:`Podłogę w kształcie prostokąta ${a} m × ${b} m wyłożono kwadratowymi płytkami o boku ${t} cm. Ile płytek zużyto?`,fields:[{label:'Płytek',ans:a*k*b*k}],
      path:[{label:`Ile płytek mieści się wzdłuż boku ${a} m?`,ans:a*k},{label:`Ile płytek mieści się wzdłuż boku ${b} m?`,ans:b*k}],
      hint:`1 m = 100 cm. Ile płytek po ${t} cm mieści się w 1 m?`,expl:`Wzdłuż ${a} m: ${a*k} płytek, wzdłuż ${b} m: ${b*k}. Razem ${a*k} · ${b*k} = ${a*k*b*k} płytek.`}}
  const a=R(2,8),b=R(2,6),s=100;
  return{html:`Pokój narysowano w skali 1 : ${s} jako prostokąt o bokach ${a} cm i ${b} cm. Ile metrów kwadratowych ma ten pokój?`,fields:[{label:'m²',ans:a*b}],
    path:[{label:`Ile metrów ma w rzeczywistości bok ${a} cm?`,ans:a}],hint:'W skali 1 : 100 każdy 1 cm na rysunku to 1 m w rzeczywistości.',expl:`Boki pokoju: ${a} m i ${b} m. Pole: ${a} · ${b} = ${a*b} m².`};
}
});

/* ---- DZIAŁ 8: PROSTOPADŁOŚCIANY I SZEŚCIANY ---- */
function cuboidNet(a,b,c){const r=[[c,0,a,c],[0,c,c,b],[c,c,a,b],[c+a,c,c,b],[2*c+a,c,a,b],[c,c+b,a,c]];return r}
const BOXL=(a,b,c,u)=>boxSVG(a,b,c,`${a} ${u}`,`${b} ${u}`,`${c} ${u}`);
const dims3=(lo,hi)=>{let a,b,c;do{a=R(lo,hi);b=R(lo,hi);c=R(lo,hi)}while(a===b&&b===c);return[a,b,c]};
Object.assign(G,{
cbdesc(L){
  if(L===1){const q=P([['Ile ścian ma prostopadłościan?',6,'Policz: góra, dół, przód, tył i dwa boki.'],['Ile krawędzi ma prostopadłościan?',12,'Po 4 krawędzie na górze i na dole oraz 4 pionowe.'],['Ile wierzchołków ma prostopadłościan?',8,'4 wierzchołki na górze i 4 na dole.'],['Ile krawędzi wychodzi z jednego wierzchołka prostopadłościanu?',3,'Jedna w prawo, jedna w głąb, jedna w górę.']]);
    return{html:q[0]+figs(boxSVG(4,3,3)),fields:[{label:'Odpowiedź',ans:q[1]}],path:[],hint:q[2],expl:`Odpowiedź: ${q[1]}. Prostopadłościan ma 6 ścian, 12 krawędzi i 8 wierzchołków.`}}
  if(L===2){if(R(0,1)){const k=R(1,6),m=R(1,9);
    return{html:`Agnieszka buduje szkielet sześcianu z kulek plasteliny (wierzchołki) i patyczków (krawędzie). Ma już ${k} ${plural(k,'kulkę','kulki','kulek')} i ${m} ${plural(m,'patyczek','patyczki','patyczków')}. Ilu jeszcze potrzebuje?`,fields:[{label:'Kulek',ans:8-k},{label:'Patyczków',ans:12-m}],
      path:[],hint:'Sześcian ma 8 wierzchołków i 12 krawędzi.',expl:`Kulek: 8 − ${k} = ${8-k}. Patyczków: 12 − ${m} = ${12-m}.`}}
    return{html:'Ola zaznaczyła jedną krawędź prostopadłościanu. Ile krawędzi tego prostopadłościanu <b>nie dotyka</b> zaznaczonej krawędzi?'+figs(boxSVG(4,3,3)),fields:[{label:'Krawędzi',ans:7}],
      path:[{label:'Ile krawędzi dotyka zaznaczonej (w jej dwóch końcach)?',ans:4}],hint:'Z każdego końca krawędzi wychodzą jeszcze 2 inne krawędzie.',expl:'Zaznaczonej dotykają 2 + 2 = 4 krawędzie. Wszystkich jest 12: 12 − 1 − 4 = 7.'}}
  const n=R(3,6),q=P([['trzy pomalowane ściany',8,'To kostki w rogach (wierzchołkach) dużego sześcianu.'],['dwie pomalowane ściany',12*(n-2),`To kostki na krawędziach bez rogów: na każdej z 12 krawędzi jest ich ${n-2}.`],['jedną pomalowaną ścianę',6*(n-2)**2,`To kostki w środku każdej ściany: na każdej z 6 ścian jest ich ${n-2} · ${n-2}.`],['żadnej pomalowanej ściany',(n-2)**3,`To kostki w środku: ${n-2} · ${n-2} · ${n-2}.`]]);
  return{html:`Sześcian ułożono z ${n**3} jednakowych kostek (${n} × ${n} × ${n}) i pomalowano z zewnątrz. Ile kostek ma <b>${q[0]}</b>?`+figs(boxSVG(n,n,n,'','','',true)),fields:[{label:'Kostek',ans:q[1]}],
    path:[{label:'Ile kostek leży wzdłuż jednej krawędzi bez dwóch rogów?',ans:n-2}],hint:q[2],expl:`${q[2]} Odpowiedź: ${q[1]}.`};
},
cbedge(L){
  if(L===1){const [a,b,c]=dims3(2,15);
    return{html:`Oblicz sumę długości wszystkich krawędzi prostopadłościanu o wymiarach ${a} cm × ${b} cm × ${c} cm.`+figs(BOXL(a,b,c,'cm')),fields:[{label:'cm',ans:4*(a+b+c)}],
      path:[{label:'Suma trzech krawędzi z jednego wierzchołka',ans:a+b+c}],hint:'Każdej długości są po 4 krawędzie.',expl:`4 · (${a} + ${b} + ${c}) = 4 · ${a+b+c} = ${4*(a+b+c)} cm.`}}
  if(L===2){const a=R(2,15);
    return{html:`Z drutu o długości ${12*a} cm wykonano szkielet sześcianu (cały drut zużyto). Jaką długość ma krawędź sześcianu?`,fields:[{label:'cm',ans:a}],path:[{label:'Ile krawędzi ma sześcian?',ans:12}],
      hint:'Wszystkie 12 krawędzi sześcianu są równe.',expl:`${12*a} : 12 = ${a} cm.`}}
  const [a,b,c]=dims3(2,12),Lw=4*(a+b+c);
  return{html:`Z drutu o długości ${Lw} cm zbudowano szkielet prostopadłościanu. Dwie krawędzie wychodzące z jednego wierzchołka mają ${a} cm i ${b} cm. Jaką długość ma trzecia krawędź?`,fields:[{label:'cm',ans:c}],
    path:[{label:`Suma trzech krawędzi z jednego wierzchołka (${Lw} : 4)`,ans:Lw/4}],hint:'Drut to 4 komplety trzech różnych krawędzi.',expl:`${Lw} : 4 = ${Lw/4}. Trzecia krawędź: ${Lw/4} − ${a} − ${b} = ${c} cm.`};
},
cbnet(L){
  if(L===1){const e=R(2,9),r=cuboidNet(1,1,1);
    return{html:`Na rysunku jest siatka sześcianu o krawędzi ${e} cm. Jakie pole ma cała siatka?`+figs(netSVG(r,[[1.5,0,`${e} cm`,'middle',0,-12]],220,200)),fields:[{label:'cm²',ans:6*e*e}],
      path:[{label:'Pole jednej ściany (cm²)',ans:e*e}],hint:'Siatka sześcianu to 6 jednakowych kwadratów.',expl:`Jedna ściana: ${e} · ${e} = ${e*e} cm². Sześć ścian: 6 · ${e*e} = ${6*e*e} cm².`}}
  const [a,b,c]=dims3(2,8),r=cuboidNet(a,b,c),lab=[[c+a/2,0,`${a} cm`,'middle',0,-12],[c,c/2,`${c} cm`,'end',-7,0],[0,c+b/2,`${b} cm`,'end',-7,0]];
  if(L===2)return{html:'Na rysunku jest siatka prostopadłościanu. Jakie pole powierzchni ma ten prostopadłościan?'+figs(netSVG(r,lab)),fields:[{label:'cm²',ans:2*(a*b+a*c+b*c)}],
    path:[{label:`Pole ściany ${a} × ${b}`,ans:a*b},{label:`Pole ściany ${a} × ${c}`,ans:a*c},{label:`Pole ściany ${b} × ${c}`,ans:b*c}],
    hint:'Siatka ma trzy pary jednakowych prostokątów.',expl:`2 · ${a*b} + 2 · ${a*c} + 2 · ${b*c} = ${2*(a*b+a*c+b*c)} cm².`};
  return{html:'Z siatki sklejono prostopadłościan. Ile wynosi suma długości wszystkich jego krawędzi?'+figs(netSVG(r,lab)),fields:[{label:'cm',ans:4*(a+b+c)}],
    path:[{label:'Suma trzech różnych krawędzi',ans:a+b+c}],hint:'Odczytaj z siatki trzy wymiary prostopadłościanu.',expl:`Wymiary: ${a} cm, ${b} cm, ${c} cm. Suma krawędzi: 4 · (${a} + ${b} + ${c}) = ${4*(a+b+c)} cm.`};
},
cbsurf(L){
  if(L===1){const e=R(2,12),u=P(['cm','dm','m']);
    return{html:`Oblicz pole powierzchni sześcianu o krawędzi ${e} ${u}.`+figs(boxSVG(3,3,3,`${e} ${u}`)),fields:[{label:`${u}²`,ans:6*e*e}],path:[{label:`Pole jednej ściany (${u}²)`,ans:e*e}],
      hint:'Sześcian ma 6 jednakowych ścian – kwadratów.',expl:`${e} · ${e} = ${e*e}, a 6 · ${e*e} = ${6*e*e} ${u}².`}}
  if(L===2){const [a,b,c]=dims3(2,12);
    return{html:`Oblicz pole powierzchni prostopadłościanu o wymiarach ${a} cm × ${b} cm × ${c} cm.`+figs(BOXL(a,b,c,'cm')),fields:[{label:'cm²',ans:2*(a*b+a*c+b*c)}],
      path:[{label:`${a} · ${b} =`,ans:a*b},{label:`${a} · ${c} =`,ans:a*c},{label:`${b} · ${c} =`,ans:b*c}],hint:'Prostopadłościan ma trzy pary jednakowych ścian.',
      expl:`Pc = 2 · ${a*b} + 2 · ${a*c} + 2 · ${b*c} = ${2*(a*b+a*c+b*c)} cm².`}}
  if(R(0,1)){const e=R(2,12);return{html:`Pole powierzchni sześcianu wynosi ${6*e*e} cm². Jaką długość ma jego krawędź?`,fields:[{label:'cm',ans:e}],path:[{label:'Pole jednej ściany (cm²)',ans:e*e}],
    hint:'Podziel pole przez 6, a potem pomyśl, jaka liczba pomnożona przez siebie daje wynik.',expl:`${6*e*e} : 6 = ${e*e}, a ${e} · ${e} = ${e*e}, więc krawędź ma ${e} cm.`}}
  const a=R(3,6),b=R(3,5),h=3,p=R(2,4)*8,S=2*(a*h+b*h)+a*b;
  return{html:`Pokój ma długość ${a} m, szerokość ${b} m i wysokość ${h} m. Malowanie 1 m² kosztuje ${p} zł. Ile kosztuje pomalowanie ścian i sufitu (bez odliczania okien i drzwi)?`,fields:[{label:'Złotych',ans:S*p}],
    path:[{label:'Pole ścian i sufitu (m²)',ans:S}],hint:'Podłogi nie malujemy: 4 ściany i sufit.',expl:`Ściany: 2 · ${a*h} + 2 · ${b*h} = ${2*(a*h+b*h)} m², sufit ${a*b} m². Razem ${S} m². Koszt: ${S} · ${p} = ${f(S*p)} zł.`};
},
cbvunit(L){
  if(L===1){const [a,b,c]=dims3(1,4);
    return{html:'Prostopadłościan ułożono z kostek o krawędzi 1 cm. Jaka jest jego objętość?'+figs(boxSVG(a,b,c,'','','',true)),fields:[{label:'cm³',ans:a*b*c}],
      path:[{label:'Ile kostek jest w jednej poziomej warstwie?',ans:a*b},{label:'Ile jest warstw?',ans:c}],hint:'Policz kostki w jednej warstwie i pomnóż przez liczbę warstw.',expl:`Warstwa: ${a} · ${b} = ${a*b} kostek, warstw ${c}: ${a*b} · ${c} = ${a*b*c} cm³.`}}
  if(L===2){const U=P([['dm³','cm³',1000],['m³','dm³',1000],['cm³','mm³',1000]]),a=R(2,15);
    if(R(0,1))return{html:`Zamień jednostki: <b>${a} ${U[0]} = ? ${U[1]}</b>`,fields:[{label:U[1],ans:a*U[2]}],path:[{label:`1 ${U[0]} = ? ${U[1]}`,ans:U[2]}],hint:`Sześcian o krawędzi 1 ${U[0].slice(0,-1)} ma 10 · 10 · 10 = 1000 ${U[1]}.`,expl:`${a} · 1000 = ${f(a*1000)} ${U[1]}.`};
    return{html:`Zamień jednostki: <b>${f(a*1000)} ${U[1]} = ? ${U[0]}</b>`,fields:[{label:U[0],ans:a}],path:[{label:`1 ${U[0]} = ? ${U[1]}`,ans:1000}],hint:'Podziel przez 1000.',expl:`${f(a*1000)} : 1000 = ${a} ${U[0]}.`}}
  let e,k;do{e=R(2,10);k=P([2,3,4,5,8])}while(e**3%k);
  return{html:`Sześcian o krawędzi ${e} dm podzielono na ${k} jednakowe prostopadłościany. Jaką objętość ma każdy z nich?`,fields:[{label:'dm³',ans:e**3/k}],path:[{label:'Objętość sześcianu (dm³)',ans:e**3}],
    hint:'Najpierw objętość całego sześcianu, potem podziel.',expl:`${e} · ${e} · ${e} = ${e**3} dm³. ${e**3} : ${k} = ${e**3/k} dm³.`};
},
cbvol(L){
  if(L===1){const [a,b,c]=dims3(2,10),u=P(['cm','dm','m']);
    return{html:'Oblicz objętość prostopadłościanu.'+figs(BOXL(a,b,c,u)),fields:[{label:`${u}³`,ans:a*b*c}],path:[{label:`${a} · ${b} =`,ans:a*b}],hint:'Objętość = długość · szerokość · wysokość.',expl:`V = ${a} · ${b} · ${c} = ${a*b*c} ${u}³.`}}
  if(L===2){const a=R(2,9),b=R(1,9),c=R(2,6);
    return{html:`Oblicz objętość prostopadłościanu o wymiarach ${a} cm × ${b*10} mm × ${c} cm.`,fields:[{label:'cm³',ans:a*b*c}],path:[{label:`Ile cm to ${b*10} mm?`,ans:b}],
      hint:'Wszystkie wymiary muszą być w tej samej jednostce.',expl:`${b*10} mm = ${b} cm. V = ${a} · ${b} · ${c} = ${a*b*c} cm³.`}}
  if(R(0,1)){const [a,b,c]=dims3(2,10);return{html:`Objętość prostopadłościanu wynosi ${a*b*c} cm³. Dwie krawędzie wychodzące z jednego wierzchołka mają ${a} cm i ${b} cm. Jaką długość ma trzecia krawędź?`,fields:[{label:'cm',ans:c}],
    path:[{label:`Pole podstawy ${a} · ${b}`,ans:a*b}],hint:'Podziel objętość przez iloczyn dwóch znanych krawędzi.',expl:`${a} · ${b} = ${a*b}, a ${a*b*c} : ${a*b} = ${c} cm.`}}
  const e=R(2,10);return{html:`Pole powierzchni sześcianu wynosi ${6*e*e} cm². Oblicz jego objętość.`,fields:[{label:'cm³',ans:e**3}],path:[{label:'Długość krawędzi (cm)',ans:e}],
    hint:'Z pola powierzchni znajdź krawędź (pole : 6 = pole ściany).',expl:`Ściana: ${6*e*e} : 6 = ${e*e} cm², krawędź ${e} cm. V = ${e} · ${e} · ${e} = ${e**3} cm³.`};
},
cbliter(L){
  if(L===1){const q=P([()=>{const a=R(2,9);return[`${a} l = ? ml`,'ml',a*1000,'1 l = 1000 ml.']},()=>{const a=R(1,9);return[`${a},5 l = ? ml`,'ml',a*1000+500,'0,5 l to pół litra, czyli 500 ml.']},
      ()=>{const a=R(2,30);return[`${a} dm³ = ? l`,'l',a,'1 dm³ = 1 l.']},()=>{const a=R(5,500);return[`${a} ml = ? cm³`,'cm³',a,'1 ml = 1 cm³.']},()=>{const a=R(2,9);return[`${a*1000} cm³ = ? l`,'l',a,'1000 cm³ = 1 dm³ = 1 l.']}])();
    return{html:`Zamień jednostki: <b>${q[0]}</b>`,fields:[{label:q[1],ans:q[2]}],path:[],hint:q[3],expl:`${q[3]} Odpowiedź: ${f(q[2])} ${q[1]}.`}}
  if(L===2){const a=R(2,6)*10,b=R(2,5)*10,c=R(2,6)*10,half=R(0,1),V=a*b*c/1000;
    return{html:`Akwarium ma wymiary ${a} cm × ${b} cm × ${c} cm (wysokość ${c} cm). Ile litrów wody mieści się w nim${half?', gdy jest napełnione do połowy wysokości':''}?`+figs(BOXL(a/10,b/10,c/10,'dm')),
      fields:[DQ('Litrów',half?V/2:V)],path:[{label:'Objętość całego akwarium w dm³',ans:V}],hint:'Zamień centymetry na decymetry (10 cm = 1 dm). 1 dm³ = 1 l.',
      expl:`${a/10} dm · ${b/10} dm · ${c/10} dm = ${V} dm³ = ${V} l.${half?` Połowa: ${V} : 2 = ${V/2} l.`:''}`}}
  if(R(0,1)){const l=R(1,4),cup=P([150,200,250]),n=Math.floor(l*1000/cup);
    return{html:`Mamy ${l} ${plural(l,'litr','litry','litrów')} soku i napełniamy nim kubki o pojemności ${cup} ml. Ile najwięcej kubków napełnimy?`,fields:[{label:'Kubków',ans:n}],
      path:[{label:`Ile ml to ${l} l?`,ans:l*1000}],hint:'Zamień litry na mililitry i podziel.',expl:`${l*1000} : ${cup} = ${n}${l*1000%cup?` r. ${l*1000%cup}`:''}, więc ${n} pełnych kubków.`}}
  const g=R(1,5),k=R(1,3);
  return{html:`Dawne jednostki: 1 garniec = 4 litry, 1 garniec = 4 kwarty. Ile litrów to ${g} ${plural(g,'garniec','garnce','garnców')} i ${k} ${plural(k,'kwarta','kwarty','kwart')}?`,fields:[{label:'Litrów',ans:4*g+k}],
    path:[{label:'Ile litrów to 1 kwarta?',ans:1}],hint:'Skoro garniec to 4 litry i 4 kwarty, to kwarta ma 1 litr.',expl:`${g} · 4 = ${4*g} l, ${k} kwart to ${k} l. Razem ${4*g+k} l.`};
},
cbword(L){
  if(L===1){const p=R(2,6),d=R(2,4),h=R(2,6);
    return{html:`Akwarium ma dno o wymiarach ${p} dm × ${d} dm. Wlano wodę do wysokości ${h} dm. Ile litrów wody jest w akwarium?`,fields:[{label:'Litrów',ans:p*d*h}],path:[{label:'Pole dna (dm²)',ans:p*d}],
      hint:'Objętość wody = pole dna · wysokość wody. 1 dm³ = 1 l.',expl:`${p} · ${d} · ${h} = ${p*d*h} dm³ = ${p*d*h} l.`}}
  if(L===2){const a=R(3,8),b=R(2,4),h=R(3,8)*20,k=5,bot=a*k*b*k,wall=2*(a*k+b*k)*(h/20);
    return{html:`Basen ma kształt prostopadłościanu. Dno ma wymiary ${a} m × ${b} m, a głębokość wynosi ${h} cm. Dno i ściany wykładamy kwadratowymi płytkami o boku 20 cm. Ile potrzeba płytek?`,fields:[{label:'Płytek',ans:bot+wall}],
      path:[{label:'Ile płytek na dno?',ans:bot},{label:'Ile płytek na wszystkie ściany?',ans:wall}],hint:'W 1 m mieści się 5 płytek. Policz osobno dno i ściany.',
      expl:`Dno: ${a*k} · ${b*k} = ${bot}. Ściany mają wysokość ${h/20} płytek: 2 · (${a*k} + ${b*k}) · ${h/20} = ${wall}. Razem ${bot+wall}.`}}
  const a=R(4,8)*10,b=R(3,6)*10,c=R(3,5)*10,V=a*b*c/1000;
  return{html:`Zbiornik ma wymiary ${a} cm × ${b} cm × ${c} cm i jest całkowicie napełniony wodą. Ile kilogramów waży woda? (1 l wody waży 1 kg)`,fields:[{label:'kg',ans:V}],
    path:[{label:'Objętość w litrach',ans:V}],hint:'Zamień wymiary na decymetry, oblicz objętość w dm³ (litrach).',expl:`${a/10} · ${b/10} · ${c/10} = ${V} dm³ = ${V} l, czyli ${V} kg.`};
}
});
/* Kangur: gra w skreślanie kółek */
KANG.push({l:2,g:()=>{let n;do{n=R(4,14)}while(n%3===0);const o=kOpts(n%3,[1,2,3,4,5]);
  return kq(`Gra dla dwóch osób: gracze na zmianę skreślają 1 lub 2 kółka. Wygrywa ten, kto skreśli ostatnie kółko. Zostało ${n} kółek i ruch należy do ciebie. Ile kółek musisz skreślić, żeby na pewno wygrać?`,o,
  [{label:`Jaką resztę daje ${n} przy dzieleniu przez 3?`,ans:n%3}],'Zostaw przeciwnikowi liczbę kółek podzielną przez 3. Wtedy zawsze możesz odpowiedzieć tak, by w parze ruchów ubyły 3 kółka.',
  `Skreśl ${n%3}, zostanie ${n-n%3} (podzielne przez 3). Gdy przeciwnik skreśli 1, ty 2, a gdy 2, ty 1. Ostatnie kółko będzie twoje.`,'klasyczna gra logiczna')}});
G.mix=function(L){const ids=TOPICS.filter(t=>!['k','u'].includes(t.ch)).map(t=>t.id),id=P(ids),q=G[id](L);q.html+=`<span class="src">Temat: ${T[id].name} (${C[T[id].ch].name})</span>`;return q};


/* ---------- ciekawostki ---------- */
const FUN=[
 {t:'Punkt i prosta według Euklidesa',pg:'figury',tx:'Ponad 2000 lat temu grecki uczony Euklides w „Elementach” opisał punkt jako coś, co nie ma żadnych części, a linię jako długość bez szerokości. Narysowany punkt ma zawsze jakąś wielkość, ale w matematyce wyobrażamy go sobie jako idealnie mały.'},
 {t:'Miary angielskie i metryczne',pg:'miary',tx:'W Polsce układ metryczny (metry, kilogramy) wprowadzono urzędowo w 1919 roku. W krajach anglosaskich używa się nadal własnych miar: cal to około 25 mm, stopa ma 12 cali, jard ma 3 stopy, a mila 1760 jardów.',ex:'1 stopa = 12 cali ≈ 12 · 25 mm = 300 mm\n1 jard = 3 stopy = 36 cali'},
 {t:'Mnożenie w kratce (metoda indyjska)',pg:'działania pisemne',tx:'Inny sposób mnożenia pisemnego: rysujesz kratkę, w każdym polu wpisujesz iloczyn dwóch cyfr (cyfrę dziesiątek nad przekątną, jedności pod nią), a potem dodajesz liczby wzdłuż przekątnych, zaczynając od prawego dolnego rogu.',ex:'23 · 45:\n2·4=08  3·4=12\n2·5=10  3·5=15\nPrzekątne od prawej: 5 | 1+0+2=3 | 1+1+8=10 (0, przenieś 1) | 0+1=1\nWynik: 1035'},
 {t:'System dwójkowy',pg:'systemy liczbowe',tx:'Komputery zapisują liczby tylko za pomocą dwóch cyfr: 0 i 1. Miejsca w liczbie mają wartości 1, 2, 4, 8, 16… (kolejne potęgi dwójki), a nie 1, 10, 100.',ex:'1011 (dwójkowo) = 8 + 0 + 2 + 1 = 11\n13 = 8 + 4 + 1 = 1101'},
 {t:'Cyfry rzymskie nie mają zera',pg:'dział 2',tx:'W systemie rzymskim używa się liter I, V, X, L, C, D, M. Jeżeli mniejsza cyfra stoi przed większą, odejmujemy ją (IV = 4, IX = 9, XL = 40, XC = 90). Zera nie ma, a dłuższe liczby zapisuje się coraz dłuższym ciągiem liter.',ex:'MCMXCIV = 1000 + 900 + 90 + 4 = 1994'},
 {t:'Dlaczego jest rok przestępny?',pg:'z kalendarzem za pan brat',tx:'Ziemia obiega Słońce w około 365 dni i prawie 6 godzin. Co cztery lata zbiera się prawie dodatkowa doba, więc dodajemy 29 lutego. Lata dzielące się przez 100 przestępne nie są, chyba że dzielą się też przez 400 (rok 2000 był przestępny, 1900 nie).',ex:'Przestępne: 2024, 2028, 2032\nNie przestępne: 2025, 2026, 2027'},
 {t:'Najmniejsza książka świata?',pg:'miary',tx:'Najmniejsze książki świata mają okładki mniejsze niż paznokieć – czyta się je przez lupę. Zmierz linijką swój paznokieć: ile ma milimetrów?'},
 {t:'Okrąg i liczba π',pg:'koła i okręgi',tx:'Obwód każdego okręgu jest nieco większy niż trzy jego średnice. To „trochę więcej” to liczba π, około 3,14. Dlatego koło o średnicy 10 cm ma obwód około 31 cm.'},
 {t:'Skala to „przybliżenie”',pg:'dział 4',tx:'Skala 1 : 100 oznacza, że 1 cm na rysunku to 100 cm, czyli 1 m w rzeczywistości. Im większa liczba w skali, tym mniejszy obraz na planie. Mapa Polski ma skalę rzędu 1 : 1 000 000, a plan pokoju 1 : 50.'},
 {t:'Kangur matematyczny',pg:'konkurs',tx:'To międzynarodowy konkurs, w którym uczniowie rozwiązują zadania testowe z odpowiedziami A–E. Zadania są ułożone od łatwych do trudnych, za łatwe jest 3 punkty, za trudniejsze 4 i 5. Dla klas 3–4 jest kategoria „Maluch” (w międzynarodowych materiałach „Écolier”).'},
 {t:'Licznik i mianownik',pg:'ułamki zwykłe',tx:'Mianownik (pod kreską) mówi, na ile równych części podzielono całość. Licznik (nad kreską) mówi, ile takich części wzięto. Kreska ułamkowa oznacza dzielenie: 3/4 to 3 : 4.',ex:'3/4 godziny = 60 : 4 · 3 = 45 minut'},
 {t:'Jeden ułamek, wiele zapisów',pg:'rozszerzanie i skracanie',tx:'Gdy pomnożysz albo podzielisz licznik i mianownik przez tę samą liczbę, ułamek się nie zmieni. Dlatego 1/2, 2/4, 3/6 i 50/100 to ta sama połowa.',ex:'1/2 = 2/4 = 5/10 = 50/100 = 0,5'},
 {t:'Zera na końcu nic nie zmieniają',pg:'ułamki dziesiętne',tx:'Zera dopisane na końcu ułamka dziesiętnego nie zmieniają jego wartości: 0,5 = 0,50 = 0,500. Przydaje się to przy porównywaniu i odejmowaniu.',ex:'3,7 i 3,72 → 3,70 < 3,72'},
 {t:'Dlaczego cm² to 100 mm²?',pg:'jednostki pola',tx:'Kwadrat o boku 1 cm ma bok 10 mm, więc mieści 10 rzędów po 10 kwadracików 1 mm × 1 mm. Tak samo 1 m² = 100 dm², a 1 dm² = 100 cm².',ex:'1 cm² = 10 · 10 = 100 mm²\n1 m² = 100 · 100 = 10 000 cm²'},
 {t:'Litr to sześcian o krawędzi 1 dm',pg:'objętość',tx:'1 l = 1 dm³ = 1000 cm³, a 1 ml = 1 cm³. Woda jest wygodna: 1 ml wody waży 1 g, a 1 l wody waży 1 kg.',ex:'Akwarium 50 cm × 30 cm × 20 cm\n= 5 dm · 3 dm · 2 dm = 30 dm³ = 30 l'},
 {t:'Dawne jednostki objętości',pg:'dawne miary',tx:'Dawniej w Polsce płyny i zboże mierzono w garncach, kwartach i kwaterkach, a większe ilości w korcach i beczkach. Dawne miary: 1 garniec = 4 litry = 4 kwarty = 16 kwaterek, 32 garnce = 1 korzec, 48 garnców = 1 beczka.'},
 {t:'Gra w skreślanie kółek',pg:'gry',tx:'Gracze skreślają na zmianę 1 lub 2 kółka, wygrywa ten, kto skreśli ostatnie. Sekret: zostawiaj przeciwnikowi liczbę kółek podzielną przez 3. Wtedy w każdej parze ruchów ubywają 3 kółka i ostatnie skreślisz ty.'}
];

/* ---------- questions ---------- */
const PATHTOP=new Set(['word','neigh','age','diff','times','puzzle','wtext','rect','scale','frword','frimp','dcword','arcomp','arword','cbsurf','cbedge','cbword','cbliter']);
const REP=id=>id==='kang'?5:id==='mix'?10:1;
function makeQ(id,L,seen,wp){
  let q;for(let k=0;k<8;k++){q=G[id](L);if(!seen||!seen.has(q.html))break}
  q.topic=id;q.level=L;q.path=q.path||[];q.hasPath=!!(wp&&q.path.length&&(PATHTOP.has(id)||L>=3||Math.random()<0.2));
  if(q.hasPath)q.fields=q.path.map(p=>Object.assign({},p,{path:true})).concat(q.fields);
  q.max=q.fields.length;seen&&seen.add(q.html);return q;
}
function parseNum(v){if(v==null)return null;const s=String(v).replace(/[\s .]/g,'').replace(/^[−–]/,'-');if(!/^-?\d+$/.test(s))return null;return parseInt(s,10)}
function isEmpty(q,vals){return q.fields.some((fd,k)=>fd.mark?vals[k]==null:fd.kind==='frac'?!(Array.isArray(vals[k])&&vals[k].some(x=>String(x??'').trim())):!String(vals[k]??'').trim())}
function parseDec(v){if(v==null)return null;const s=String(v).replace(/\s/g,'').replace(',','.').replace(/^[−–]/,'-');if(!/^-?\d+(\.\d+)?$/.test(s))return null;return parseFloat(s)}
function parseFrac(v){if(!Array.isArray(v))return null;const t=v.map(x=>String(x??'').trim()),num=x=>x===''?null:parseNum(x);
  const w=t[0]===''?0:num(t[0]),n=t[1]===''?0:num(t[1]),d=t[2]===''?(n===0?1:null):num(t[2]);if(w==null||n==null||d==null||d<=0)return null;return[w,n,d]}
function chkFrac(fd,v){const p=parseFrac(v);if(!p)return false;const[a,b,c]=fd.ans;if(p[0]*p[2]*c+p[1]*c!==(a*c+b)*p[2])return false;
  if(fd.exact)return p[0]===a&&p[1]*c===b*p[2]&&(p[2]===c||b===0);
  if(fd.form==='mixed'&&p[1]>=p[2])return false;if(fd.nowhole&&p[0]!==0)return false;return true}
function chkField(fd,v){if(fd.kind==='sel')return v===fd.ans;if(fd.kind==='frac')return chkFrac(fd,v);if(fd.kind==='dec'){const x=parseDec(v);return x!=null&&Math.abs(x-fd.ans)<1e-9}return parseNum(v)===fd.ans}
function gradeQ(q,vals){const ok=q.fields.map((fd,k)=>fd.mark?vals[k]===fd.ans:chkField(fd,vals[k]));return{ok,pts:ok.filter(Boolean).length,max:q.max}}
