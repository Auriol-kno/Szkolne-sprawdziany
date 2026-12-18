import { F, NM, P, R, shuffle, esc } from '../src/core/kit';
import type { Skill, Gen, Question } from '../src/core/types';
import english from './english/data.js';
import { mathFocus } from './focusMath';
import { facts } from './focusFacts';
const bank:Record<string,Skill[]>={};
function add(d:string,name:string,gens:Gen[],code:string){
  (bank[d]??=[]).push({id:'focus-'+d+'-'+code,name,gens});
}
type Pair=[string,string];
// One named learning target per relation. Vary both the direction and the comparison set.
// Always include the target, and never accept a pair twice in a single task.
function matching(pool:Pair[],target:Pair|undefined,reverse:boolean,instruction:string):Question {
  const others=shuffle(pool.filter(x=>x!==target));
  const rows=shuffle(target?[target,...others.slice(0,2)]:others.slice(0,3));
  const [a,b]=reverse?[1,0]:[0,1];
  const cats=shuffle(rows.map(x=>esc(x[b])));
  const fields=rows.map(x=>({item:esc(x[a]),ans:cats.indexOf(esc(x[b]))}));
  const expl=rows.map(x=>esc(x[0])+' — '+esc(x[1])).join('<br>');
  return {type:'sort',html:instruction,fields,cats,expl,key:instruction+rows.map(x=>x[0]).sort().join('|')};
}
for(const [d,lines] of Object.entries(facts)){
  const pool=lines.split('|').map(p=>p.split('=') as Pair);
  for(const [i,t] of pool.entries()){
    add(d,t[0],[{l:1,f:()=>matching(pool,t,false,'Połącz pojęcia z opisami lub przykładami.')},
      {l:2,f:()=>matching(pool,t,true,'Rozpoznaj pojęcia po opisach lub przykładach.')},
      {l:2,f:()=>matching(pool,t,false,'Połącz pojęcia z opisami lub przykładami.')}],'p'+i);
  }
}
// Units follow the vocabulary order from the existing English course.
const sets=[
 '7 Przybory|7 W klasie|6 Kolory podstawowe i inne|5 Pozostałe kolory',
 '8 Rodzina I|8 Rodzina II|5 Bliskie osoby i okazje|4 Cechy i odczucia|6 Miejsca',
 '6 Ubrania I|6 Ubrania II|5 Ubrania sportowe i dodatki|6 Opisywanie rzeczy|6 Rozmiar i warunki|5 Rzeczy osobiste|4 Drobiazgi i rozrywka',
 '6 Pomieszczenia i ogród|4 Elementy domu|5 Meble i wyposażenie|5 W kuchni i salonie|9 Pokój i mieszkanie',
 '5 Twarz|9 Części ciała|6 Charakter|4 Opis i cena',
 '7 Umiejętności I|8 Umiejętności II|7 Język i nauka|7 Świat wokół nas',
 '6 Plan dnia|5 Posiłki i lekcje|5 Czas wolny|9 Jedzenie i życie codzienne',
 '8 Zwierzęta dzikie I|7 Zwierzęta dzikie II|9 Zwierzęta domowe|6 Cechy zwierząt|6 Opisy|5 Środowisko|8 Opieka nad zwierzętami i czas wolny',
 '9 Sporty I|9 Sporty II|8 Pogoda|4 Pory roku|6 Zdrowie|6 Częstotliwość i nawyki|9 Zawody i wypoczynek'
];
for(const [u,line] of sets.entries()){
 const all=(english.VOC as unknown as Record<number,Pair[]>)[u];
 let from=0;
 for(const [i,s] of line.split('|').entries()){
   const n=parseInt(s),name=s.slice(s.indexOf(' ')+1);
   const part=all.slice(from,from+n);from+=n;
   const unique=(list:Pair[])=>list.filter((x,j)=>list.findIndex(y=>y[0]===x[0]||y[1]===x[1])===j);
   const pool=unique([...part,...all]).slice(0,Math.max(7,n));
   const d='ang-u'+u;
   for(const direction of [0,1]) add(d,name+(direction?' · z polskiego':' · z angielskiego'),
    [{l:1,f:()=>matching(pool,P(part.filter(x=>pool.includes(x))),!!direction,direction?'Dobierz angielskie odpowiedniki.':'Dopasuj polskie znaczenia.')}],'v'+i+'-'+direction);
   add(d,name+' · pisownia',[NM(1,()=>{
     const [word,pl]=P(part);
     const form=R(0,2);
     const masked=word.replace(/[a-z]/gi,(c,k)=>k%2?'_':c);
     return {q:'Napisz po angielsku: <b>'+esc(pl)+'</b>'+(form===1?' · '+esc(masked):form===2?' · litery: '+esc([...word.replace(/ /g,'')].sort().join(' ')):''),
       fields:[F('Po angielsku',word,'t',{alts:all.filter(p=>p[1]===pl).map(p=>p[0])})],expl:esc(word)+' — '+esc(pl)};
   })],'v'+i+'-write');
 }
 if(from!==all.length)throw Error('Unit '+u+' – niepełna lista');
}
mathFocus(add);
export const focusFor=(id:string)=>bank[id]||[];
export const focusById=(id:string)=>Object.values(bank).flat().find(s=>s.id===id);
