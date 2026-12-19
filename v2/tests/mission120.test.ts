import {test,expect} from 'bun:test'
import {MemoryKV} from '../src/infra/storage'
import {MemorySnapshots,runMigrations,SCHEMA_KEY,snapshotOf} from '../src/infra/migrate'
import {account,BUDGET} from '../src/infra/webTime'
import {pair,redeem,verifier} from '../src/infra/bonus'
import {getBank} from '../content/gramma/bank'
import {question} from '../src/kurier'
import {updateChapter,type Chapter} from '../src/core/smartMath'
test('upgrade from schema 1 preserves learning, XP, cards and the completed first route',async()=>{
 const store=new MemoryKV(),snaps=new MemorySnapshots()
 store.setItem(SCHEMA_KEY,'1')
 for(const [k,v] of Object.entries({'gramma-kurier-v1':'{"i":92,"wrong":[]}','sprawdziany-gramma':'{"xp":470}','sprawdziany-memory-v2':'{"cards":[1]}','sprawdziany-smart-math-v1':'{"chapters":{}}','lid4-v1':'{"topics":{}}'}))store.setItem(k,v)
 const before=snapshotOf(store)
 const result=await runMigrations({store,snaps})
 expect(result.ok).toBe(true);expect(result.to).toBe(2)
 expect(snapshotOf(store)).toEqual(before)
 expect(await snaps.get((await snaps.list())[0])).toEqual(before)
})
test('444 nouns, 92 steps on each independent route',()=>{
 expect(getBank().filter(t=>t.d==='rz')).toHaveLength(444)
 for(const extra of [true,false])for(let i=0;i<92;i++)for(let j=0;j<(i>=50?3:1);j++){
  const q=question(i,j,extra)
  expect(q.answer).toBeTruthy();expect(q.options).toContain(q.answer)
 }
})
test('one mistake keeps the acquired level and review date',()=>{
 const c:Chapter={skills:{a:{step:2,since:'2026-01-01',due:'2026-01-12'}}}
 updateChapter(c,'learn',[{id:'a',ok:false}])
 expect(c.skills.a.step).toBe(2);expect(c.skills.a.due).toBe('2026-01-12')
 expect(c.skills.a.missed).toBe(true)
})
test('paired bonus once across tabs and reload, resets at local midnight',async()=>{
 const k=new MemoryKV(),t=new Date(2026,1,1,10).getTime(),pin='ABCDEFGHJKLM'
 expect(account(k,t,t+BUDGET)).toBe(0)
 expect(await redeem(k,pin,t)).toBe(false)
 expect(pair(k,'#ku30='+await verifier(pin))).toBe(true)
 expect(await redeem(k,'AAAAAAAAAAAA',t)).toBe(false)
 expect(await redeem(k,pin,t)).toBe(true)
 expect(account(k,t,t+BUDGET)).toBe(1800000)
 expect(account(k,t,t+1000000)).toBe(1700000)
 expect(account(k,t,t+1000000)).toBe(1700000)
 expect(account(k,t,t+2700000)).toBe(0)
 expect(await redeem(k,pin,t)).toBe(false)
 expect(account(k,t+86400000,t+86400000)).toBe(BUDGET)
})
