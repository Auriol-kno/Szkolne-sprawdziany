// Jedna rodzina form. Poprawną odpowiedź i pułapki zapisujemy jawnie.
const rows:string[]=[]
function add(d:string,sd:string,text:string,answer:string,wrong:string[],ex:string,level=2){
 const options=[...wrong]
 options.splice(rows.length%(wrong.length+1),0,answer+'*')
 rows.push([d,sd,level,text,options.join(';'),ex].join('|'))
}
const people=['ja','ty','on','my','wy','one']
for(const line of [
 'pisać piszę piszesz pisze piszemy piszecie piszą',
 'robić robię robisz robi robimy robicie robią',
 'czytać czytam czytasz czyta czytamy czytacie czytają',
 'iść idę idziesz idzie idziemy idziecie idą',
 'rozumieć rozumiem rozumiesz rozumie rozumiemy rozumiecie rozumieją'
]){
 const [verb,...forms]=line.split(' ')
 forms.forEach((v,i)=>add('cz','os','Czas teraźniejszy. Jak połączysz „'+verb+'” z „'+people[i]+'”?',v,[forms[(i+1)%6],forms[(i+3)%6]],people[i]+' '+v+' – osoba '+(i%3+1)+', liczba '+(i<3?'pojedyncza.':'mnoga.'),i%3+1))
}
for(const [d,sd,question,right,a,b,ex] of [
 ['cz','czas','Jutro Ola … wypracowanie. Wybierz czas przyszły.','napisze','napisała','pisze','Napisze oznacza przyszłą czynność.'],
 ['cz','tryb','Która forma zaprasza do wspólnego działania w trybie rozkazującym?','chodźmy','chodzimy','poszlibyśmy','Chodźmy to zachęta skierowana także do mówiącego.'],
 ['cz','asp','Wskaż dokonany odpowiednik czasownika „rysować”.','narysować','rysuję','rysowali','Narysować oznacza doprowadzenie czynności do końca.'],
 ['cz','str','Która forma tworzy stronę bierną? List … przez Piotra.','został wysłany','wysłał','wyśle','List jest przedmiotem czynności.'],
 ['cz','nieos','Która forma w zdaniu „Zamknięto sklep” jest nieosobowa?','zamknięto','zamknęli','zamkniesz','Forma zakończona na -to nie wskazuje osoby.'],
 ['lb','form','Przyglądam się … kotom. Użyj liczebnika dwa.','dwóm','dwóch','dwa','Przyglądam się komu? Celownik.'],
 ['lb','rodz','Który liczebnik jest zbiorowy w zestawie związanym z dziećmi?','sześcioro','sześć','szósty','Sześcioro dzieci to połączenie z liczebnikiem zbiorowym.'],
 ['lb','form','Zajęliśmy … miejsce. Wybierz formę porządkową od „trzy”.','trzecie','troje','trzema','Miejsce ma rodzaj nijaki, pytamy które.'],
 ['zm','form','Zamiast „z Kasią” powiemy „z …”.','nią','jej','ona','Po przyimku z w tym znaczeniu używamy narzędnika.'],
 ['zm','form','Zastąp „do kolegów” wyrażeniem z zaimkiem.','do nich','do nim','do ich','Przyimek do wymaga dopełniacza i formy z n-.'],
 ['zm','zast','Kasia i ja wracamy. Jak zastąpisz podmiot?','my','oni','wy','Mówiący należy do grupy, więc używa pierwszej osoby.'],
 ['nd','pi','Wybierz przyimek pasujący do formy „lustrem”.','przed','do','przy','Przed lustrem – narzędnik.'],
 ['nd','sp','Mam parasol, … pada deszcz. Wybierz spójnik przyczyny.','ponieważ','chociaż','lecz','Ponieważ wprowadza przyczynę.'],
 ['nd','pt','„Pociąg chyba odjechał”. Znajdź partykułę.','chyba','pociąg','odjechał','Chyba wyraża niepewność.'],
 ['nd','wy','„Ojej, uciekł mi autobus!” Znajdź wykrzyknik.','ojej','uciekł','autobus','Ojej wyraża nagłą emocję.']
])add(d,sd,question,right,[a,b],ex)
for(const [base,higher,top] of [['dobrze','lepiej','najlepiej'],['źle','gorzej','najgorzej'],['szybko','szybciej','najszybciej'],['blisko','bliżej','najbliżej'],['daleko','dalej','najdalej'],['dobry','lepszy','najlepszy'],['zły','gorszy','najgorszy'],['mały','mniejszy','najmniejszy'],['duży','większy','największy']]){
 const d=base.endsWith('y')?'pm':'ps'
 const ex=[base,higher,top].join(' – ')+'.'
 add(d,'stop','Podaj stopień wyższy od „'+base+'”.',higher,[base,top],ex)
 add(d,'stop','Podaj stopień najwyższy od „'+base+'”.',top,[base,higher],ex,3)
}
for(const stem of ['wysok','szerok','nisk']){
 const forms=['i','iego','iemu','i','im','im','i'].map(end=>stem+end)
 const labels=['Mianownik','Dopełniacz','Celownik','Biernik','Narzędnik','Miejscownik','Wołacz']
 const nouns=['mur','muru','murowi','mur','murem','murze','murze']
 forms.forEach((f,i)=>add('pm','rozp',labels[i]+' liczby pojedynczej. Odmień „'+forms[0]+' mur”.',f+' '+nouns[i],Array.from(new Set(forms)).filter(x=>x!==f).slice(0,2).map(x=>x+' '+nouns[i]),'Przymiotnik i rzeczownik mają ten sam przypadek. '+labels[i]+' – '+f+' '+nouns[i]+'.',i%3+1))
}
export const moreForms=rows.join('\n')
