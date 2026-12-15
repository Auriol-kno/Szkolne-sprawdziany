import {useState} from 'react'
import {cases,loads,tables,deliveries,numbers,families} from '../content/gramma/kurier'
const key='gramma-kurier-v1'
const phases=['Sortownia','Siedem ulic','Odmiana','Dostawy']
const stops=[0,loads.length,loads.length+14,loads.length+14+28]
const end=stops[3]+deliveries.length
const rules=[
 'Rzeczownik nazywa osoby, zwierzęta, rośliny, rzeczy, miejsca, zjawiska, czynności i uczucia. Pytamy o niego „kto?” lub „co?”.',
 'Poznaj siedem przypadków. Najpierw odwiedź je w kolejności, potem dobierz pytania. Wołacz służy do zwracania się do kogoś.',
 'Odmień każdy wyraz przez siedem przypadków. Niektóre formy brzmią tak samo. Sprawdź pytanie i dopowiedzenie.',
 'Odczytaj adres ze zdania. Wybierz przypadek, liczbę i rodzaj. Rodzaj ustal w liczbie pojedynczej. Ten, ta czy to?'
]
const initial={i:0,stamp:0,miss:false,wrong:[] as number[],review:false,welcome:true}
type Progress=typeof initial
function read():Progress{
 try{
  const s=JSON.parse(localStorage.getItem(key)||'null')
  if(s&&Number.isInteger(s.i)&&s.i>=0&&s.i<=end&&Array.isArray(s.wrong))return s
 }catch{}
 return initial
}
export function question(i:number,stamp:number){
 const stage=stops.filter(n=>i>=n).length-1,j=i-stops[stage]
 let title='',task='',options:string[]=[],answer='',hint='',label=''
 const names=cases.map(c=>c[0])
 if(stage===0){
  const [q,a,...rest]=loads[j];task=q;options=[a,...rest];answer=a;hint='„'+a+'” to rzeczownik. '+rules[0];title='Załaduj rzeczownik'
 }else if(stage===1){
  const n=j%7,r=cases[n]
  title=j<7?'Przystanek '+(n+1)+' z 7':r[0]
  task=j<7?(n?'Który przypadek jest po '+cases[n-1][3]+'?':'Który przypadek jest pierwszy?'):'Wskaż pytania i dopowiedzenie.'
  options=j<7?names:cases.map(c=>c[1]+' · '+c[2]);answer=options[n];hint=String(n+1)+'. '+r.slice(0,3).join(' · ')
 }else if(stage===2){
  const t=tables[Math.floor(j/7)],n=j%7
  title=t[0]+' · '+(j<21?'lp.':'lm.');task=cases[n].slice(0,3).join(' · ')
  answer=t[n];options=Array.from(new Set(t));hint=task+' → '+answer
 }else{
  const [line,base,c,num,why]=deliveries[j]
  title='Przesyłka '+(j+1);label=line;task=['Który to przypadek?','Jaka to liczba?','Jaki rodzaj ma ten rzeczownik?'][stamp]
  options=[names,numbers,families][stamp]
  const g=['ten','ta','to'].indexOf(base.split(' ')[0])
  answer=options[[c,num,g][stamp]]
  hint=[why+' → '+names[c],num?'Więcej niż jeden. Liczba mnoga.':'Jeden obiekt. Liczba pojedyncza.',base+' → rodzaj '+families[g]][stamp]
 }
 const arranged=options.slice()
 if(stage<3)for(let k=arranged.length-1;k>0;k--){const a=(13*i+7*k+3)%(k+1);[arranged[a],arranged[k]]=[arranged[k],arranged[a]]}
 return {stage,title,task,options:arranged,answer,hint,label}
}
function Road({i,stamp}:{i:number,stamp:number}){
 return <svg className="district" viewBox="0 0 360 142" aria-label="Kurier w drodze przez miasto" role="img">
  <rect width="360" height="142" fill="#9ce6ed"/><circle cx="285" cy="36" r="26" fill="#ffef90"/>
  <path d="M0 78Q70 12 168 70T360 48V122H0" fill="#54b8aa"/>
  {[0,1,2,3,4,5,6].map((n)=><g key={n} transform={'translate('+(n*53+2)+' '+(34+n*11%28)+')'}>
   <rect width="46" height="80" fill={['#ffd49f','#ffeab7','#f89275'][n%3]}/><path d="M-2 0L23 -21 48 0Z" fill="#234260"/>
   {[0,1,2,3].map(x=><rect key={x} x={8+x%2*20} y={7+Math.floor(x/2)*19} width="10" height="13" rx="2" fill="#386184"/>)}
   <text x="23" y="-3" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">{cases[n][3]}</text></g>)}
  <path fill="#213455" d="M0 106H360V142H0Z"/><path stroke="#fff4cc" strokeWidth="3" strokeDasharray="17 10" d="M0 134H360"/>
  <g style={{transform:'translate('+(i>=stops[3]&&i<end&&stamp>0?Math.max(3,deliveries[i-stops[3]][2]*45):9+Math.min(i/end,1)*255)+'px,72px)',transition:'transform .5s'}}>
   <g stroke="#142649" strokeWidth="3"><rect width="56" height="43" rx="6" fill="#ffbe30"/><path fill="#ff7145" d="M56 11H74L86 29V43H56Z"/><path fill="#bffbff" d="M61 17H71L78 28H61Z"/>
    <path d="M10 10H46V34H10ZM10 10L28 24 46 10" fill="#fffbed"/>{[17,68].map(x=><circle key={x} cx={x} cy="44" r="8" fill="#eaffff" strokeWidth="6"/>)}</g></g>
 </svg>
}
export function Courier(){
 const [s,set]=useState(read),[tip,show]=useState(''),[offline,error]=useState(false)
 function move(next:Progress){
  show('');set(next)
  try{localStorage.setItem(key,JSON.stringify(next))}catch{error(true)}
 }
 const {i,stamp}=s
 const q=i<end?question(i,stamp):null
 function deliver(value:string){
  if(!q)return
  if(q.answer!==value){
   move({...s,miss:true,wrong:Array.from(new Set([...s.wrong,i]))});show('Spróbuj jeszcze raz. '+q.hint);return
  }
  if(q.stage===3&&stamp<2){move({...s,stamp:stamp+1});return}
  const wrong=s.review?s.wrong.slice(1):s.wrong
  const next=s.review?wrong[0]??end:i+1
  move({...s,wrong,i:next,miss:false,stamp:0,welcome:!s.review&&stops.includes(next)})
  if(!s.review&&!stops.includes(next)&&next<end)show(q.stage===3?'Dostarczono! '+deliveries[i-stops[3]][0].split(/\[|\]/)[1]+' · '+cases[deliveries[i-stops[3]][2]][3]+' · '+(deliveries[i-stops[3]][3]?'lm.':'lp.')+' · r. '+q.answer:'Dobrze! '+q.answer)
 }
 return <section className="courier">
  <div className="dispatch"><b>POCZTA / 07</b><span>{s.review?'Powtórka · '+s.wrong.length:i+' / '+end}</span></div>
  <Road i={i} stamp={stamp}/>
  <div className="parcel">
  {offline&&<p role="alert">Brak zapisu na tym urządzeniu.</p>}
  {!q?<><h2>Trasa ukończona!</h2><p>42 zdania dostarczone do siedmiu dzielnic.</p>
   {s.wrong.length?<button onClick={()=>move({...s,i:s.wrong[0],review:true})}>Powtórz trudne miejsca ({s.wrong.length})</button>:<button onClick={()=>move(initial)}>Jeszcze jedna trasa</button>}</>:
  s.welcome?<><small>ODCINEK {q.stage+1} / 4</small><h2>{phases[q.stage]}</h2><p>{rules[q.stage]}</p><button className="drive" onClick={()=>move({...s,welcome:false})}>Ruszaj →</button></>:
  <><small>{phases[q.stage]} · {q.title}</small>
  {q.label&&<><h2>{q.label.split(/\[|\]/).map((w,n)=>n===1?<mark key={n}>{w}</mark>:w)}</h2>
  <div className="stamps">{['Przypadek','Liczba','Rodzaj'].map((v,n)=><span key={v} className={n===stamp?'active':''}>{n<stamp?'✓ '+question(i,n).answer:v}</span>)}</div></>}
  <p><b>{q.task}</b></p>
  <div className="depots">{q.options.map(x=><button key={x} onClick={()=>deliver(x)}>{x}</button>)}</div>
  <p role="status">{tip}</p></>}
  <details><summary>Ściąga kuriera · 7 przypadków</summary>
   <p>{rules[0]} Rodzaj rozpoznaj w liczbie pojedynczej. Ten rower, ta malina, to okno.</p>
   {cases.map(([name,qs,extra],k)=><p key={name}><b>{k+1}. {name}</b><br/>{qs} · {extra} → {tables[1][k]}</p>)}</details>
  </div></section>
}
