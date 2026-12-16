import {test,expect} from 'bun:test'
import {available,branches,daily,extra,original,topics,count} from '../src/core/atlas'
import {award,DAY,dueAt,kLoad,kStore,kTotal,type KSave} from '../src/core/konst'
import {MemoryKV} from '../src/infra/storage'

test('370 tematów i unikalne pary rozszerzenia',()=>{
 expect(new Set(topics.map(t=>t.id)).size).toBe(370)
 expect(branches.map(b=>topics.filter(t=>t.b===b).length)).toEqual([60,60,60,60,60,30,20,20])
 expect([1,2,3].map(c=>topics.filter(t=>t.chapter===c).length)).toEqual([75,125,170])
 const seen=new Set(original.flatMap(t=>t.pairs.map(p=>p.join('='))))
 expect(extra.flatMap(t=>t.pairs).length).toBe(1513)
 for(const t of extra){
  expect(t.level).toBeWithin(1,6)
  for(const i of [0,1])expect(new Set(t.pairs.map(p=>p[i])).size).toBe(t.pairs.length)
  for(const p of t.pairs){
   expect(p.length===2&&p.every(x=>x.trim()===x&&x.length>0)).toBe(true)
   expect(seen.has(p.join('='))).toBe(false)
   seen.add(p.join('='))
  }
 }
})
test('zapis 75/75, nowe ścieżki i dojście do finału',()=>{
 const kv=new MemoryKV(),s:KSave={v:1,done:{}}
 expect(available(s).some(t=>t.chapter>1)).toBe(false)
 for(const t of original)s.done[t.id]={p:4,m:5,d:1}
 kStore(s,kv)
 const n=kLoad(kv)
 expect(kTotal(n)).toBe(75)
 expect(available(n).some(t=>t.b==='astro')).toBe(true)
 const now=new Date(20*DAY)
 const d=daily(n,now)
 expect(d.fresh.length).toBe(3)
 expect(d.review).toBeDefined()
 for(let i=0;i<5;i++)for(const t of available(n))n.done[t.id]??=award(undefined,5,5,+now)
 expect(count(n)).toBe(370)
 expect(daily(n,now).fresh).toEqual(d.fresh)
 expect(daily(n,new Date(21*DAY)).fresh).toHaveLength(0)
 expect(kTotal(n)).toBe(75)
})
test('odznaki, terminy i ochrona rekordu',()=>{
 let d=award(undefined,4,5,0)
 expect(d.rank).toBe(1)
 d=award(d,5,5,DAY,true)
 expect(d.rank).toBe(2)
 expect(dueAt(d)).toBe(4*DAY)
 d=award(d,5,5,4*DAY,true)
 expect(d.rank).toBe(3)
 expect(dueAt(d)).toBe(11*DAY)
 d=award(d,2,5,5*DAY)
 expect([d.rank,d.p,dueAt(d)]).toEqual([3,5,6*DAY])
})
