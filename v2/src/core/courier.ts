import type {GTask} from '../../content/gramma/types'
import {kv} from '../infra/storage'
export const areas=[['rz','Rzeczownik','Odmiana i przypadki'],['cz','Czasownik','Formy i czasy'],['pm','Przymiotnik','Zgodność i stopniowanie'],['lb','Liczebnik','Liczby w zdaniu'],['zm','Zaimek','Formy i zastępowanie'],['ps','Przysłówek','Znaczenie i stopnie'],['pi','Przyimek','Związki z przypadkami'],['sp','Spójnik','Łączenie zdań'],['pt','Partykuła','Znaczenie wypowiedzi'],['wy','Wykrzyknik','Emocje i reakcje']] as const
const key='sprawdziany-kurier-miasto-v1'
export function receipts(){
 const ids=JSON.parse(kv.getItem(key)||'[]')
 if(!Array.isArray(ids)||ids.some(v=>typeof v!=='string'))throw Error('Niepoprawny zapis')
 return new Set<string>(ids)
}
export function delivered(id:string){
 const ids=receipts()
 ids.add(id)
 kv.setItem(key,JSON.stringify([...ids]))
 return ids
}
// Each district groups practice by level. Stable task IDs survive bank expansion.
export function district(bank:GTask[],code:string){
 const matches=bank.filter(t=>t.d===code||(t.d==='nd'&&t.sd===code))
 return matches.sort((a,b)=>a.lvl-b.lvl)
}
export function stages(tasks:GTask[],ids:Set<string>){
 return [1,3,5].map((lo,i)=>{
  const list=tasks.filter(t=>t.lvl>=lo&&t.lvl<=lo+1)
  const pending=list.filter(t=>!ids.has(t.id))
  return {label:['Podstawy','Zastosowanie','Wyzwanie'][i],pending,total:list.length,done:list.length-pending.length}
 }).filter(x=>x.total)
}
