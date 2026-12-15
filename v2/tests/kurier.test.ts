import {test, expect} from 'bun:test'
import {cases,deliveries,tables} from '../content/gramma/kurier'
import {question} from '../src/kurier'
test('Kurier · 42 unikalne zdania, po sześć na każdy przypadek',()=>{
 expect(new Set(deliveries.map(d=>d[0])).size).toBe(42)
 for(let n=0;n<7;n++)expect(deliveries.filter(d=>d[2]===n).length).toBe(6)
 for(const [text,base] of deliveries){
  expect(text.match(/\[[^\]]+\]/g)?.length).toBe(1)
  expect(base).toMatch(/^(ten|ta|to) /)
 }
 expect(cases.map(r=>r[3])).toEqual(['M.','D.','C.','B.','N.','Ms.','W.'])
 expect(tables.flat().length).toBe(28)
})
test('Kurier · każda decyzja ma jedną dostępną odpowiedź',()=>{
 for(let i=0;i<92;i++)for(let j=0;j<(i<50?1:3);j++){
  const q=question(i,j)
  expect(q.answer).toBeTruthy()
  expect(q.options.filter(x=>x===q.answer)).toHaveLength(1)
  expect(new Set(q.options).size).toBe(q.options.length)
 }
 expect([0,1,2].map(n=>question(50,n).answer)).toEqual(['Biernik','mnoga','żeński'])
})
