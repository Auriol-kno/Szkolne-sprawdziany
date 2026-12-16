import {test,expect} from 'bun:test'
import {missions,answer,alphabet,code,codes,encode,fresh,record,report,key} from '../src/core/signal'
import {MemoryKV} from '../src/infra/storage'
import {archiveGame,previewGame} from '../src/core/parentGames'
import {dailyTime} from '../src/core/playTime'

test('SIGNAL – 45 misji, rozwiązywalne zadania i pokrycie alfabetów',()=>{
 expect(missions.length).toBe(45)
 expect(new Set(missions.map(m=>m.title)).size).toBe(45)
 for(const [w,row] of codes.entries()){
  expect(new Set(row).size).toBe(26)
  if(w!==2)for(const x of alphabet)expect(missions.some(m=>m.tasks.some(t=>t.w===w&&t.x===x))).toBe(true)
 }
 for(const m of missions)for(const t of m.tasks){
  expect(answer(t)).toBeTruthy()
  if(t.w===2)expect(parseInt(code(2,t.x),2)).toBeLessThan(2**t.bits)
 }
 expect(encode(0,'SOS ET')).toBe('... --- ... / . -')
 expect(encode(1,'AJX')).toBe('Alfa Juliett X-ray')
 expect(encode(2,'AZ')).toBe('01000001 01011010')
 expect(encode(3,'abcwz')).toBe('1 12 14 2456 1356')
})
test('SIGNAL – błędy, powtórki, limit i archiwizacja',()=>{
 const s=fresh(),t=missions[0].tasks[0]
 record(s,t,false);expect(report(s,0)).toContain('powtórki: E')
 record(s,t,true);record(s,t,true);expect(report(s,0)).toContain('powtórki: —')
 const store=new MemoryKV({[key]:JSON.stringify(s),'signal-minutes':'1'})
 expect(dailyTime('signal',60000,store).remaining).toBe(0)
 const p=previewGame(store,'signal')!
 expect(archiveGame(store,'signal',p,'1')).toBe(true)
 expect(archiveGame(store,'signal',p,'1')).toBe(false)
 expect(previewGame(store,'signal')).toBeNull()
 expect(dailyTime('signal',0,store).remaining).toBe(0)
})
