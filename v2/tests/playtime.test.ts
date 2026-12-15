import {test, expect} from 'bun:test'
import {dailyTime,limitKey,gameClock} from '../src/core/playTime'
import {MemoryKV} from '../src/infra/storage'
import {SUBJECTS} from '../content/index'

test('Czas gry · osobne konta czasu dla wszystkich gier przedmiotowych',()=>{
 const keys=SUBJECTS.flatMap(s=>s.dzialy.flatMap(d=>(d.games||[]).map(g=>gameClock(s.id,d.id,g.id))))
 expect(new Set(keys).size).toBe(keys.length)
 const kv=new MemoryKV()
 kv.setItem(limitKey(keys[0]),'0')
 expect(dailyTime(keys[0],0,kv).remaining).toBe(0)
 expect(dailyTime(keys[1],0,kv).remaining).toBe(Infinity)
})
test('Limit nie kasuje użycia, wraca następnego dnia i nie blokuje innych gier',()=>{
 const kv=new MemoryKV(),today=new Date(2026,11,15,23,59)
 const read=(id:string,ms=0)=>dailyTime(id,ms,kv,today)
 read('kurier',40000)
 kv.setItem('kurier-minutes','1')
 expect(read('kurier').remaining).toBe(20000)
 expect(read('kurier',20500).remaining).toBe(0)
 expect(read('gramma').used).toBe(0)
 kv.setItem('kurier-minutes','2')
 expect(read('kurier').remaining).toBe(59500)
 expect(dailyTime('kurier',0,kv,new Date(2026,11,16)).remaining).toBe(120000)
})
