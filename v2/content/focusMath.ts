import {F,NM,R} from '../src/core/kit';
import type {Gen} from '../src/core/types';

type Row=[string,string,number|string,string];
function rows():Row[][]{
 const a=R(3,18),b=R(2,9),c=R(1,8),n=R(12,89),m=R(2,8),d=R(3,12),r=R(1,b-1);
 const x=R(1,d-1),y=R(1,d-1),p=Math.max(x,y),q=Math.min(x,y),s=R(1,8),t=R(1,9);
 const sign=(i:number,j:number)=>i===j?'=':i>j?'>':'<';
 const z=R(1,8),h=R(2,8),l=R(1,8),k=R(1,8);
 const dec=(v:number)=>String(v/100).replace('.',',');
 const hundreds=100*a+10*b+c;
 return [
 [
 ['Brakujący składnik',a+' + □ = '+(a+n),n,'Od sumy odejmij znany składnik.'],
 ['Brakująca odjemna','□ − '+b+' = '+n,n+b,'Dodaj różnicę i odjemnik.'],
 ['Brakujący odjemnik',(n+a)+' − □ = '+a,n,'Od odjemnej odejmij różnicę.'],
 ['Dzielenie w grupach',a*b+' kart rozdzielono równo między '+b+' osób. Ile kart dostanie każda?',a,'Podziel liczbę kart przez liczbę osób.'],
 ['Pełne paczki','Ile pełnych paczek po '+b+' sztuk zrobisz z '+(a*b+r)+' sztuk?',a,'Pomiń resztę z dzielenia.'],
 ['Reszta po podziale','Podaj resztę z dzielenia '+(n*b+r)+' przez '+b+'.',r,'Odejmij największą wielokrotność dzielnika, która mieści się w dzielnej.'],
 ['Najpierw mnożenie',a+' + '+b+' · '+n,a+b*n,'Pomnóż, potem dodaj.'],
 ['Nawias przed mnożeniem','('+a+' + '+b+') · '+c,(a+b)*c,'Najpierw dodaj liczby w nawiasie.'],
 ['Kwadrat sumy','('+a+' + '+b+')²',(a+b)**2,'Sumę pomnóż przez nią samą.'],
 ['Odległość na osi','Ile jednostek dzieli punkty '+a+' i '+(a+n)+'?',n,'Od większej współrzędnej odejmij mniejszą.'],
 ['Koszt dwóch zakupów','Kupujesz '+b+' zeszytów po '+a+' zł oraz kredki za '+n+' zł. Ile zł zapłacisz?',a*b+n,'Pomnóż liczbę zeszytów przez cenę i dodaj koszt kredek.']
 ],[
 ['Cyfra dziesiątek','Wskaż cyfrę dziesiątek w liczbie '+hundreds+'.',b,'To druga cyfra od prawej.'],
 ['Wartość cyfry setek','Ile jednostek oznacza cyfra setek w liczbie '+hundreds+'?',a%10*100,'Trzecią cyfrę od prawej pomnóż przez 100.'],
 ['Rozwinięcie dziesiętne',n+' · 100 + '+b+' · 10 + '+c,n*100+b*10+c,'Dodaj setki, dziesiątki i jedności.'],
 ['Złote na grosze',a+' zł '+n+' gr. Ile to groszy?',100*a+n,'1 zł to 100 gr.'],
 ['Reszta z banknotu','Ile groszy reszty otrzymasz ze 100 zł po zakupie za '+n+' zł '+a+' gr?',10000-100*n-a,'Zamień obie kwoty na grosze i odejmij.'],
 ['Czas w minutach',a+' godz. '+b+' min. Ile to minut?',60*a+b,'Godzina ma 60 minut.'],
 ['Tygodnie i dni',n+' tygodni i '+c+' dni. Ile dni łącznie?',7*n+c,'Tydzień ma 7 dni.'],
 ['Metry na centymetry',n+' m '+a+' cm. Ile to centymetrów?',100*n+a,'1 m to 100 cm.'],
 ['Kilogramy na gramy',a+' kg '+n+' g. Ile to gramów?',1000*a+n,'1 kg to 1000 g.'],
 ['Porównanie jednostek','Wstaw znak: '+a+' m □ '+n*10+' cm.',sign(100*a,n*10),'Zamień metry na centymetry.']
 ],[
 ['Dodawanie z przeniesieniem',(100*a+9)+' + '+(n*10+b),100*a+9+n*10+b,'Zacznij od jedności. Przenieś dziesiątkę.'],
 ['Odejmowanie przez zera',n*100+' − '+a,n*100-a,'Rozmień jedną setkę na dziesiątki, potem jedną dziesiątkę na jedności.'],
 ['Suma trzech liczb',hundreds+' + '+n+' + '+a,hundreds+n+a,'Ustaw cyfry jedności pod sobą i dodaj kolumnami.'],
 ['Mnożenie z przeniesieniem',hundreds+' · '+b,hundreds*b,'Mnóż cyfry od prawej i pamiętaj o przeniesieniu.'],
 ['Zera na końcu obu czynników',a*10+' · '+n*10,a*n*100,'Pomnóż bez końcowych zer, potem dopisz dwa zera.'],
 ['Mnożenie przez 11',hundreds+' · 11',hundreds*11,'Dodaj do siebie liczbę i jej dziesięciokrotność.'],
 ['Iloczyny częściowe',n+' · '+(10*b+c),n*(10*b+c),'Pomnóż osobno przez jedności i pełne dziesiątki. Dodaj wyniki.'],
 ['Dzielenie bez reszty',hundreds*b+' : '+b,hundreds,'Dziel od lewej. Wynik sprawdź mnożeniem.'],
 ['Zero w ilorazie',(100*a+c)*b+' : '+b,100*a+c,'Wpisz zero w miejscu dziesiątek ilorazu.'],
 ['Sprawdzenie dzielenia','Dzielnik to '+b+', iloraz '+n+', reszta '+r+'. Podaj dzielną.',n*b+r,'Pomnóż iloraz przez dzielnik i dodaj resztę.']
 ],[
 ['Dwa odcinki na prostej','B leży między A i C. AB = '+a+' cm, BC = '+n+' cm. Ile cm ma AC?',a+n,'Dodaj długości obu części.'],
 ['Brakująca część odcinka','B leży między A i C. AC = '+(a+n)+' cm, AB = '+a+' cm. Ile cm ma BC?',n,'Odejmij znaną część od całości.'],
 ['Połowa odcinka','Odcinek ma '+n*2+' mm. Ile mm ma połowa?',n,'Podziel długość przez 2.'],
 ['Dopełnienie do kąta prostego','Kąt prosty podzielono na '+n+'° i drugi kąt. Ile stopni ma drugi?',90-n,'Kąt prosty ma 90°.'],
 ['Dopełnienie do kąta półpełnego','Ile stopni brakuje kątowi '+n+'° do 180°?',180-n,'Odejmij miarę kąta od 180°.'],
 ['Obwód z boków','Prostokąt ma boki '+a+' i '+n+' cm. Podaj obwód w cm.',2*(a+n),'Każdy z dwóch wymiarów występuje dwa razy.'],
 ['Bok z obwodu kwadratu','Obwód kwadratu ma '+4*n+' cm. Ile cm ma bok?',n,'Podziel obwód przez 4.'],
 ['Promień ze średnicy','Średnica koła ma '+2*n+' mm. Ile mm ma promień?',n,'Promień to połowa średnicy.'],
 ['Średnica z promienia','Promień koła ma '+n+' mm. Ile mm ma średnica?',2*n,'Średnica to dwa promienie.'],
 ['Skala pomniejszająca','Na planie 1:'+a*100+' odcinek ma '+b+' cm. Ile metrów ma w rzeczywistości?',a*b,'Pomnóż przez mianownik skali i podziel przez 100.']
 ],[
 ['Jednakowe mianowniki','Wstaw znak: '+x+'/'+d+' □ '+y+'/'+d,sign(x,y),'Porównaj liczniki.'],
 ['Jednakowe liczniki','Wstaw znak: '+c+'/'+(c+a)+' □ '+c+'/'+(c+b),sign(b,a),'Przy takich samych dodatnich licznikach mniejszy mianownik daje większy ułamek.'],
 ['Porównanie z jednością','Wstaw znak: '+a+'/'+d+' □ 1',sign(a,d),'Porównaj licznik z mianownikiem.'],
 ['Pasek ułamkowy','Wpisz licznik zaznaczonej części paska o mianowniku '+d+'.<br><span style="font-size:0.9em">'+'■'.repeat(x)+'□'.repeat(d-x)+'</span>',x,'Każde pełne pole to jedna zaznaczona część.'],
 ['Podziałka na osi','Odcinek od 0 do 1 podzielono na '+d+' równych odcinków. Podaj licznik ułamka o mianowniku '+d+' dla punktu po '+x+' krokach od zera w prawo.',x,'Licznik mówi, ile równych kroków wykonano.'],
 ['Część zbioru','Ile to '+x+'/'+d+' z '+d*a+' kart?',a*x,'Podziel przez mianownik, pomnóż przez licznik.'],
 ['Rozszerzanie licznika',x+'/'+d+' = □/'+d*b,x*b,'Obie części ułamka pomnóż przez '+b+'.'],
 ['Skracanie mianownika',x*b+'/'+(d*b)+' = '+x+'/□',d,'Podziel licznik i mianownik przez '+b+'.'],
 ['Całości w ułamku','Ile pełnych całości mieści się w '+(a*d+x)+'/'+d+'?',a,'Podziel licznik przez mianownik i pomiń resztę.'],
 ['Liczba mieszana na ułamek','Podaj licznik: '+a+' i '+x+'/'+d+' = □/'+d,a*d+x,'Pomnóż całości przez mianownik, dodaj licznik.'],
 ['Suma ułamków','Podaj licznik: '+x+'/'+d+' + '+y+'/'+d+' = □/'+d,x+y,'Zachowaj mianownik i dodaj liczniki.'],
 ['Różnica ułamków','Podaj licznik: '+p+'/'+d+' − '+q+'/'+d+' = □/'+d,p-q,'Zachowaj mianownik i odejmij liczniki.']
 ],[
 ['Części dziesiąte','Podaj cyfrę części dziesiątych liczby '+dec(n*100+s*10+t),s,'To pierwsza cyfra po przecinku.'],
 ['Części setne','Podaj cyfrę części setnych liczby '+dec(n*100+s*10+t),t,'To druga cyfra po przecinku.'],
 ['Setne na licznik',dec(n)+' = □/100',n,'Zapisz liczbę setnych.'],
 ['Długość dziesiętna',dec(hundreds)+' m. Ile to cm?',hundreds,'Pomnóż liczbę metrów przez 100.'],
 ['Masa dziesiętna',dec(hundreds)+' kg. Ile to g?',hundreds*10,'Pomnóż liczbę kilogramów przez 1000.'],
 ['Porównanie części dziesiętnych i setnych','Wstaw znak: '+dec(10*s)+' □ '+dec(n),sign(s*10,n),'Porównaj po dopisaniu zera na końcu części ułamkowej.'],
 ['Dodawanie pieniędzy',dec(hundreds)+' zł + '+dec(n)+' zł. Ile groszy razem?',hundreds+n,'Dodaj kwoty po zamianie na grosze.'],
 ['Odejmowanie od całości',a+' zł − '+dec(n)+' zł. Ile groszy zostanie?',a*100-n,'Od liczby groszy odejmij wydatek.'],
 ['Oś co jedną dziesiątą','Od '+dec(10*a)+' przesuwasz się o '+b+' kroków po 0,1 w prawo. Ile dziesiątych jest teraz od zera?',a+b,'Dodaj liczbę kroków do początkowej liczby dziesiątych.'],
 ['Dopełnianie do jedności','Ile setnych trzeba dodać do '+dec(n)+', aby otrzymać 1?',100-n,'Jedność to 100 setnych.']
 ],[
 ['Pole z rzędów','W każdym z '+a+' rzędów jest '+n+' kratek. Ile kratek razem?',n*a,'Pomnóż liczbę rzędów przez liczbę kratek w rzędzie.'],
 ['Pole kwadratu z boku','Bok kwadratu ma '+n+' cm. Ile cm² ma pole?',n*n,'Pomnóż bok przez siebie.'],
 ['Pole z obwodu kwadratu','Obwód kwadratu ma '+4*n+' cm. Podaj pole w cm².',n*n,'Podziel obwód przez 4, a następnie podnieś wynik do kwadratu.'],
 ['Bok z pola prostokąta','Pole to '+a*n+' cm², jeden bok ma '+a+' cm. Ile cm ma drugi?',n,'Podziel pole przez znany bok.'],
 ['Pole w różnych jednostkach','Boki mają '+a+' dm i '+n+' cm. Podaj pole prostokąta w cm².',10*a*n,'Najpierw zamień dm na cm.'],
 ['Wycięcie narożnika','Z prostokąta '+n+' na '+a+' cm wycięto kwadrat o boku '+(a-1)+' mm. Ile mm² zostało?',100*n*a-(a-1)**2,'Zamień oba wymiary prostokąta na mm. Odejmij pole kwadratu.'],
 ['Zamiana dm² na cm²',n+' dm². Ile to cm²?',n*100,'1 dm² ma 10 rzędów po 10 cm².'],
 ['Zamiana m² na dm²',n+' m². Ile to dm²?',n*100,'1 m² to 100 dm².'],
 ['Ary na metry kwadratowe',n+' a. Ile to m²?',n*100,'1 ar to 100 m².'],
 ['Liczba płytek','Pokój ma '+a+' na '+b+' m. Ile kwadratowych płytek o boku 50 cm potrzeba bez strat?',a*b*4,'Na każdy metr kwadratowy przypadają 4 płytki.']
 ],[
 ['Suma krawędzi sześcianu','Krawędź ma '+n+' cm. Podaj łączną długość krawędzi sześcianu w cm.',12*n,'Sześcian ma 12 równych krawędzi.'],
 ['Krawędź z sumy','Suma krawędzi sześcianu wynosi '+12*n+' cm. Ile cm ma jedna?',n,'Podziel sumę przez 12.'],
 ['Szkielet prostopadłościanu','Wymiary to '+a+', '+b+' i '+c+' cm. Ile cm drutu potrzeba na wszystkie krawędzie?',4*(a+b+c),'Każdy wymiar występuje cztery razy.'],
 ['Pole ściany sześcianu','Krawędź ma '+n+' cm. Ile cm² ma jedna ściana?',n*n,'Ściana jest kwadratem.'],
 ['Pole całego sześcianu','Krawędź ma '+a+' cm. Podaj pole powierzchni w cm².',6*a*a,'Pomnóż pole ściany przez 6.'],
 ['Pudełko bez pokrywki','Sześcienne pudełko o krawędzi '+n+' cm nie ma pokrywki. Ile cm² kartonu potrzeba bez zakładek?',5*n*n,'Policz pięć kwadratowych ścian.'],
 ['Warstwy klocków','W warstwie jest '+a+' na '+b+' klocków. Ile klocków w '+c+' takich warstwach?',a*b*c,'Pomnóż liczbę klocków w warstwie przez liczbę warstw.'],
 ['Objętość z trzech wymiarów','Prostopadłościan ma wymiary '+z+', '+h+' i '+l+' cm. Ile cm³ zajmuje?',z*h*l,'Pomnóż trzy wymiary.'],
 ['Wysokość z objętości','Objętość prostopadłościanu to '+n*k+' cm³, pole podstawy '+k+' cm². Ile cm ma wysokość?',n,'Podziel objętość przez pole podstawy.'],
 ['Litry i mililitry',a+' l '+n+' ml. Ile to ml?',1000*a+n,'1 litr to 1000 ml.']
 ]];
}
export function mathFocus(add:(d:string,name:string,gens:Gen[],code:string)=>void){
 rows().forEach((group,i)=>group.forEach(([name],j)=>add('mat-c'+(i+1),name,[NM(1,()=>{
   const [,q,value,method]=rows()[i][j];
   return {q,fields:[F(typeof value==='string'?'Znak (<, >, =)':'Wynik',value,typeof value==='string'?'t':'n')],
     expl:method+' Wynik: '+String(value).replace('<','&lt;'),hint:method};
 })],'m'+j)));
}
