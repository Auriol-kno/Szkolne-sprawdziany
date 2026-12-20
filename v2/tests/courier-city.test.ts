import {test,expect} from 'bun:test'
import {nounSummary} from '../src/kurier'
import {areas,district,stages} from '../src/core/courier'
import {getBank} from '../content/gramma/bank'
import {playable,blank,addBonus,xpTotal} from '../src/core/gramma'
const state=(i:number,stamp=0,review=false)=>({i,stamp,review,wrong:[] as number[],miss:false,welcome:false})
test('obie części zachowują postęp w każdym miejscu',()=>{
 for(let a=0;a<=92;a++)for(let b=0;b<=92;b++){
  const out=nounSummary([state(a),state(b)])
  expect(out.done).toBe(a+b)
  expect(out.parts.reduce((n,x)=>n+x.done,0)).toBe(a+b)
  if(out.done<184)expect(out.states[out.next].i).toBeLessThan(92)
 }
 expect(nounSummary([state(92),state(51,1)]).next).toBe(1)
 expect(nounSummary([state(92),state(51,1)]).parts.map(x=>x.n)).toEqual([16,28,56,84])
 expect(nounSummary([state(80,0,true),state(92)]).done).toBe(184)
})
test('10 dzielnic, zadania bez powtórzeń i stopniowe odblokowanie',()=>{
 const pool=playable(getBank()),all=new Set<string>()
 expect(areas.length).toBe(10)
 for(const [code] of areas.slice(1)){
  const list=district(pool,code)
  const levels=stages(list,new Set<string>())
  expect(levels.length).toBeGreaterThan(0)
  expect(levels.reduce((n,l)=>n+l.total,0)).toBe(list.length)
  for(const t of list){expect(all.has(t.id)).toBe(false);all.add(t.id)}
  expect(stages(list,all).every(l=>!l.pending.length)).toBe(true)
 }
})
test('powrót do przesyłki nie mnoży XP',()=>{
 const s=blank()
 for(let n=0;n<3;n++)addBonus(s,'gramma-kurier-v1-8',2,'rz')
 expect(xpTotal(s)).toBe(2)
})
test('kolejny krok pozostaje w rozpoczętej części aż do granicy etapu',()=>{
 for(const [a,b] of [[0,8],[8,22],[22,50],[50,92]]){
  for(let i=a;i<b;i++){
   expect(nounSummary([state(i),state(a)]).next).toBe(0)
   expect(nounSummary([state(b),state(i)]).next).toBe(1)
  }
 }
})
