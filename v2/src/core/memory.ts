import type { Subject } from './types';
export type Rating = 1|2|3|4;
export interface Card { id:string; subject:Subject['id']; front:string; back:string; due:number; interval:number; reviews:number }
export const KEY='sprawdziany-memory-v1';
export function schedule(c:Card,r:Rating,now=Date.now()):Card {
  const interval=r===1?0:r===2?Math.max(1,Math.round(c.interval*1.2)):r===3?Math.max(2,Math.round(c.interval*2)):Math.max(4,Math.round(c.interval*3));
  return {...c,interval,due:now+(r===1?600000:interval*86400000),reviews:c.reviews+1};
}
const seeds:Record<Subject['id'],[string,string][]>={
 math:[['7 × 8','56'],['Ile minut ma kwadrans?','15'],['Ile centymetrów ma metr?','100'],['Połowa liczby 24','12']],
 english:[['ołówek','pencil'],['książka','book'],['Te (blisko, liczba mnoga)','these'],['These ___ my books.','are']],
 hist:[['Ile lat ma wiek?','100'],['Jak nazywa się pismo starożytnych Egipcjan?','Hieroglify'],['Stolica starożytnego Rzymu','Rzym'],['Gdzie narodziły się starożytne igrzyska olimpijskie?','W Grecji']],
 przyroda:[['Kierunek przeciwny do północy','Południe'],['W jakich trzech stanach występuje woda?','Stałym, ciekłym i gazowym'],['Jak nazywa się przejście wody w parę?','Parowanie'],['Który narząd pompuje krew?','Serce']]
};
export function loadCards():Card[]{
 try{const raw=localStorage.getItem(KEY);if(raw){const a=JSON.parse(raw);if(Array.isArray(a))return a.filter(c=>c&&typeof c.id==='string'&&Object.prototype.hasOwnProperty.call(seeds,c.subject)&&typeof c.front==='string'&&typeof c.back==='string'&&Number.isFinite(c.due)&&Number.isFinite(c.interval)&&Number.isFinite(c.reviews));}}catch{}
 return (Object.keys(seeds) as Subject['id'][]).flatMap(subject=>seeds[subject].map(([front,back],i)=>({id:subject+'-'+i,subject,front,back,due:0,interval:0,reviews:0})));
}
export function saveCards(cards:Card[]):boolean{try{localStorage.setItem(KEY,JSON.stringify(cards));return true;}catch{return false;}}
export function dueCards(cards:Card[],subject?:Subject['id'],now=Date.now()):Card[]{return cards.filter(c=>(!subject||c.subject===subject)&&c.due<=now).sort((a,b)=>a.due-b.due);}

/** Stable deduplication by content; existing cards retain their history. */
export function addMistakes(cards:Card[],subject:Subject['id'],pairs:[string,string][]):Card[]{
 const out=cards.slice();
 for(const [f,b] of pairs){const front=f.trim().slice(0,600),back=b.trim().slice(0,900);
 if(!front||!back||out.some(c=>c.subject===subject&&c.front===front&&c.back===back))continue;
 out.push({id:'mistake-'+subject+'-'+Date.now()+'-'+Math.random().toString(36).slice(2),subject,front,back,due:0,interval:0,reviews:0});}
 return out;
}
export function memoryStats(cards:Card[],subject?:Subject['id'],now=Date.now()){
 const a=cards.filter(c=>!subject||c.subject===subject);
 return {total:a.length,due:dueCards(a,undefined,now).length,reviewed:a.filter(c=>c.reviews>0).length,stable:a.filter(c=>c.interval>=7).length,reviews:a.reduce((n,c)=>n+c.reviews,0)};
}
