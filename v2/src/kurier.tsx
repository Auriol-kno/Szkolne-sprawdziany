import * as second from '../content/gramma/trasa'
import {kv} from './infra/storage'
import {useState} from 'react'
import {cases,loads,tables,deliveries,numbers,families} from '../content/gramma/kurier'
const first={loads,tables,deliveries}
const key='gramma-kurier-v1'
const keys=[key,'gramma-kurier-route2-v1']
export const phases=['Sortownia','Siedem ulic','Odmiana','Dostawy']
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
function read(key:string):Progress{
 try{
  const s=JSON.parse(kv.getItem(key)||'null')
  if(s&&Number.isInteger(s.i)&&s.i>=0&&s.i<=end&&Array.isArray(s.wrong))return s
 }catch{}
 return initial
}
export function question(i:number,stamp:number,extra=false){
 const route=extra?second:first
 const stage=stops.filter(n=>i>=n).length-1,j=i-stops[stage]
 let title='',task='',options:string[]=[],answer='',hint='',label=''
 const names=cases.map(c=>c[0])
 if(stage===0){
  const [q,a,...rest]=route.loads[j];task=q;options=[a,...rest];answer=a;hint='„'+a+'” to rzeczownik. '+rules[0];title='Załaduj rzeczownik'
 }else if(stage===1&&extra){
  const n=j%7, word=second.tables[j<7?0:1][n]
  title='Rozpoznaj przypadek'
  task=j<7?cases[n][1]+' · '+cases[n][2]:'Co oznacza skrót '+cases[n][3]+'?'
  options=names;answer=names[n];hint=answer+' · '+word
 }else if(stage===1){
  const n=j%7,r=cases[n]
  title=j<7?'Przystanek '+(n+1)+' z 7':r[0]
  task=j<7?(n?'Który przypadek jest po '+cases[n-1][3]+'?':'Który przypadek jest pierwszy?'):'Wskaż pytania i dopowiedzenie.'
  options=j<7?names:cases.map(c=>c[1]+' · '+c[2]);answer=options[n];hint=String(n+1)+'. '+r.slice(0,3).join(' · ')
 }else if(stage===2){
  const t=route.tables[Math.floor(j/7)],n=j%7
  title=t[0]+' · '+(j<21?'lp.':'lm.');task=cases[n].slice(0,3).join(' · ')
  answer=t[n];options=Array.from(new Set(t));hint=task+' → '+answer
 }else{
  const [line,base,c,num,why]=route.deliveries[j]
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
 const destination=i>=stops[3]&&i<end&&stamp>0?deliveries[i-stops[3]][2]:null
 const distance=destination===null?Math.min(i/end,1):destination/6
 return <div className="district">
   <div className="realm post-town" aria-hidden="true" />
   <div className="post-route" aria-label="Trasa kuriera">
    <i aria-hidden="true" style={{transform:'scaleX('+distance+')'}}/>
    {cases.map((item,k)=><span key={k} className={destination===k?'arrived':''}>{item[3]}</span>)}
   </div>
 </div>
}
export function nounSummary(states=keys.map(read)){
 const counts=states.map(s=>s.review?end:s.i)
 const done=counts[0]+counts[1]
 const parts=stops.map((start,i)=>{
  const size=(stops[i+1]??end)-start
  return {name:phases[i],n:size*2,done:counts.reduce((sum,c)=>sum+Math.max(0,Math.min(size,c-start)),0)}
 })
 // An existing delivery or review is resumed before choosing the earliest incomplete phase.
 let next=states.findIndex(s=>s.review||s.stamp>0||s.miss)
 const phase=(n:number)=>n===end?4:stops.filter(x=>x<=n).length-1
 if(next<0)next=phase(counts[1])<phase(counts[0])||phase(counts[1])===phase(counts[0])&&counts[1]>counts[0]?1:0
 return {done,parts,next,states}
}
export function Courier({onMap,award}:{onMap:()=>void;award:(id:string)=>void}){
 const [step,advance]=useState(0)
 const [review,select]=useState(-1)
 const {done,parts,next,states}=nounSummary()
 const current=review>=0?review:next
 const reviewing=states[current].review
 if(done===2*end&&!reviewing&&review<0)return <div className="gr-card city-finish"><h2>Rzeczownik dostarczony!</h2><p>184 / 184 · Wszystkie przesyłki są na miejscu.</p>
 {states.map((s,i)=>s.wrong.length>0?<button key={i} className="soft" onClick={()=>select(i)}>Powtórz trudne miejsca · {s.wrong.length} ({i+1})</button>:null)}
 <button className="primary" onClick={onMap}>Wróć na mapę miasta</button></div>
 return <><details className="gr-card"><summary>Rzeczownik · {done}/184 · zostało {184-done}</summary>
 {parts.map(p=><p key={p.name}>{p.name} · {p.done}/{p.n}</p>)}</details>
 <NounRun award={award} key={step+'-'+current} extra={!!current} count={done-states[current].i} review={review>=0} change={()=>{select(-1);advance(x=>x+1)}}/></>
}
function NounRun({extra,count,review,change,award}:{award:(id:string)=>void;extra:boolean;count:number;review:boolean;change:()=>void}){
 const storage=extra?'gramma-kurier-route2-v1':key
 const {deliveries,tables}=extra?second:first
 const [s,set]=useState(()=>{
  const saved=read(storage)
  return review&&saved.wrong.length?{...saved,i:saved.wrong[0],review:true,stamp:0}:saved
 }),[tip,show]=useState(''),[offline,error]=useState(false)
 function move(next:Progress){
  show('');set(next)
  try{kv.setItem(storage,JSON.stringify(next))
   if(!s.review&&next.i===s.i+1)award(storage+'-'+s.i)
   if(next.i===end||(!next.review&&next.i!==s.i&&stops.includes(next.i)))change()
  }catch{error(true)}
 }
 const {i,stamp}=s
 const q=i<end?question(i,stamp,extra):null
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
  <div className="dispatch"><b>Rzeczownik</b><span>{s.review?'Powtórka · '+s.wrong.length:(count+i)+' / 184'}</span></div>
  <Road i={i} stamp={stamp}/>
  <div className="parcel">
  {offline&&<p role="alert">Brak zapisu na tym urządzeniu.</p>}
  {!q?<><h2>Trasa ukończona!</h2><p>42 zdania dostarczone do siedmiu dzielnic.</p>
   {s.wrong.length?<button onClick={()=>move({...s,i:s.wrong[0],review:true})}>Powtórz trudne miejsca ({s.wrong.length})</button>:<button onClick={change}>Wróć</button>}</>:
  s.welcome?<><small>ODCINEK {q.stage+1} / 4</small><h2>{phases[q.stage]}</h2><p>{rules[q.stage]}</p><button className="drive" onClick={()=>move({...s,welcome:false})}>Ruszaj →</button></>:
  <><small>{phases[q.stage]} · {q.title}</small>
  {q.label&&<><h2>{q.label.split(/\[|\]/).map((w,n)=>n===1?<mark key={n}>{w}</mark>:w)}</h2>
  <div className="stamps">{['Przypadek','Liczba','Rodzaj'].map((v,n)=><span key={v} className={n===stamp?'active':''}>{n<stamp?'✓ '+question(i,n,extra).answer:v}</span>)}</div></>}
  <p><b>{q.task}</b></p>
  <div className="depots">{q.options.map(x=><button key={x} onClick={()=>deliver(x)}>{x}</button>)}</div>
  <p role="status">{tip}</p></>}
  <details><summary>Ściąga kuriera · 7 przypadków</summary>
   <p>{rules[0]} Rodzaj rozpoznaj w liczbie pojedynczej. Ten rower, ta malina, to okno.</p>
   {cases.map(([name,qs,extra],k)=><p key={name}><b>{k+1}. {name}</b><br/>{qs} · {extra} → {tables[1][k]}</p>)}</details>
  </div></section>
}
