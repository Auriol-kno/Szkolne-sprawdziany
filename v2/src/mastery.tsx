import {ui} from './i18n';
import {useState} from 'react'

function shuffled<T>(a:T[]){
 const copy=a.slice()
 for(let i=copy.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[copy[i],copy[j]]=[copy[j],copy[i]]
 }
 return copy
}
export function reviewRows(pairs:string[][],miss:number[]){
 const ids=[...new Set([...miss,...pairs.map((_,i)=>i)])].slice(0,Math.max(3,miss.length))
 return ids.map(i=>[pairs[i][1],pairs[i][0],...pairs.filter((_,k)=>k!==i).map(p=>p[0])])
}

// Pierwsza odpowiedź w danych jest poprawna. Po błędzie trzeba potwierdzić cały zestaw.
export function Checkpoint({title,rows,back,pass}:{title:string,rows:string[][],back:()=>void,pass:(score:number)=>void}){
 const deal=()=>shuffled(rows).map(row=>({row,choices:shuffled(row.slice(1))}))
 const [deck,setDeck]=useState(deal),[at,setAt]=useState(0),[choice,pick]=useState(''),[error,show]=useState(false)
 const [miss,setMiss]=useState<string[]>([])
 const {row,choices}=deck[at]
 function verify(){
  if(error){setDeck(deal());setAt(0);pick('');show(false);return}
  if(!choice)return
  if(choice!==row[1]){
   setMiss([...new Set([...miss,row[0]])]);show(true);return
  }
  if(at+1===rows.length){pass(rows.length-miss.length);return}
  pick('');setAt(at+1)
 }
 return <div className="kst kst-play" style={{background:"#fffcf4",overflowWrap:"anywhere"}}>
 <button className="kst-back" onClick={back}>{ui("‹ Mapa wiedzy")}</button>
 <p className="kst-eye">{title} · {at+1}/{rows.length}</p>
 <h2 aria-live="polite">{row[0]}</h2>
 {choices.map(c=><button key={c} className="kst-chip" style={{width:'100%',whiteSpace:'normal',marginBottom:10,background:c===choice?'#ffe272':'white',color:'#111'}} disabled={error} aria-pressed={choice===c} onClick={()=>pick(c)}>{c}</button>)}
 {error&&<p role="alert">{ui("Poprawna odpowiedź to")} <strong>{row[1]}</strong>{ui(". Spróbuj jeszcze raz w innej kolejności. Zdobyte gwiazdy zostają.")}</p>}
 <button className="kst-chip" style={{background:'#c5f5e1',color:'#111'}} disabled={!choice} onClick={verify}>{error?'Powtórz zestaw':'Sprawdź'}</button>
 </div>
}
