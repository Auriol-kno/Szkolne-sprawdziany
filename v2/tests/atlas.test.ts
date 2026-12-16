import {test,expect} from 'bun:test'
import {available,branches,daily,extra,original,topics,count} from '../src/core/atlas'
import {award,DAY,dueAt,kLoad,kStore,kTotal,type KSave} from '../src/core/konst'
import {MemoryKV} from '../src/infra/storage'

test('1000 tematów i unikalne pary rozszerzenia',()=>{
 expect(new Set(topics.map(t=>t.id)).size).toBe(1000)
 expect(branches.map(b=>topics.filter(t=>t.b===b).length)).toEqual([144,175,195,185,231,30,20,20])
 expect([1,2,3,4].map(c=>topics.filter(t=>t.chapter===c).length)).toEqual([75,125,170,630])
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
 for(let i=0;i<25;i++)for(const t of available(n))n.done[t.id]??=award(undefined,5,5,+now)
 expect(count(n)).toBe(1000)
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

import {grow} from '../src/core/growth'
import {deep} from '../src/core/atlas'
test('wyprawy wymagają konkretnej umiejętności, mają różne pytania i rozłączne pola',()=>{
 const s:KSave={v:1,done:{}}
 const q=new Set<string>()
 for(const t of deep){
  expect(t.pairs.length).toBe(4)
  for(const [text,...opts] of t.pairs){
   expect(text.trim().length).toBeGreaterThan(0)
   expect(new Set(opts).size).toBe(opts.length)
   expect(opts.length).toBeGreaterThanOrEqual(3)
   q.add(text)
  }
 }
 expect(q.size).toBe(2520)
 for(const t of original)s.done[t.id]={p:4,m:4,d:1}
 const first=deep.find(t=>t.parent==='atlas-math4')!
 expect(available(s)).not.toContain(first)
 s.done['atlas-math4']={p:5,m:5,d:1}
 expect(available(s)).toContain(first)
 expect(available(s)).not.toContain(deep.find(t=>t.parent===first.id)!)
 for(const t of topics)s.done[t.id]={p:4,m:4,d:1}
 const buds=grow(s)
 expect(buds.length).toBe(925)
 let min=Infinity
 for(let i=0;i<buds.length;i++)for(let j=0;j<i;j++)min=Math.min(min,Math.hypot(buds[i].x-buds[j].x,buds[i].y-buds[j].y))
 expect(min).toBeGreaterThan(156)
})

import {scene,successor} from '../src/core/crystals'
test('kryształy zachowują gwiazdy i wskazują właściwą kontynuację',()=>{
 const s:KSave={v:1,done:{}}
 for(const t of topics.slice(0,79))s.done[t.id]={p:4,m:4,d:1}
 const start=scene(s)
 expect(successor(start,'atlas-math4')?.id).toBe('atlas-math4-q1')
 expect(successor(start,'atlas-math4-q1')).toBeUndefined()
 for(const t of topics)s.done[t.id]={p:4,m:4,d:1}
 const all=scene(s)
 expect(new Set(all.filter(n=>n.t&&n.done).map(n=>n.id)).size).toBe(1000)
 expect(successor(all,'atlas-math4')).toBeUndefined()
})
