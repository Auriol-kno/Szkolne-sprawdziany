import { test, expect } from 'bun:test';
import { suggested, updateChapter, priority, type Chapter } from '../src/core/smartMath';
import { mathDzialy } from '../content/math';
import { loadMathEngine } from '../src/core/mathEngine';
import { readFileSync } from 'node:fs';
const state=():Chapter=>({skills:{}});
const right={id:'frcmp',ok:true,key:'a'}, wrong={...right,ok:false};
const now=new Date(2026,11,31,23,50);
test('Nowe tematy i poprzednie wyniki matematyki',()=>{
 const c=state(), ids=['a','b','c','d'];
 expect(suggested(ids,c,{d:{recent:[0]}})).toEqual({mode:'scan',topics:['d','a','b']});
 expect(ids[0]).toBe('a');
});
test('Diagnoza i trening nie nadają statusu samodzielności',()=>{
 const c=state();
 updateChapter(c,'scan',[wrong],now);
 expect(suggested(['frcmp','b'],c,{}).mode).toBe('learn');
 updateChapter(c,'learn',[right,right,right],now);
 expect(suggested(['frcmp','b'],c,{}).mode).toBe('verify');
 expect(c.skills.frcmp.due).toBeUndefined();
});
test('Powtórka po przerwie, również po zmianie roku',()=>{
 const c=state();
 updateChapter(c,'verify',[right,right],now);
 updateChapter(c,'mock',[right],now);
 expect(c.skills.frcmp.due).toBeUndefined();
 expect(c.skills.frcmp.evidence?.length).toBe(1);
 updateChapter(c,'verify',Array.from({length:10},(_,i)=>({...right,key:String(i)})),now);
 expect(c.skills.frcmp.due).toBe('2027-01-01');
 expect(priority(c.skills.frcmp,'2027-01-01')).toBe(1);
 updateChapter(c,'verify',[right,right],new Date(2027,0,1));
 expect(c.skills.frcmp.due).toBe('2027-01-04');
 updateChapter(c,'verify',[wrong,right],new Date(2027,0,2));
 expect(c.skills.frcmp.missed).toBe(true);
});
test('Każda umiejętność ma generator, rozwiązanie i zgodny dział',()=>{
 const engine=loadMathEngine(readFileSync('content/math/engine.js','utf8'));
 const ds=mathDzialy.filter(d=>/^mat-c[1-8]$/.test(d.id));
 expect(ds).toHaveLength(8);
 for(const d of ds)for(const s of d.lessons[0].skills){
  expect(engine.TOPICS.find(t=>t.id===s.id)?.ch).toBe(d.legacy!.chapter);
  for(const l of [1,2,3]) expect(engine.makeQ(s.id,l).expl).toBeTruthy();
 }
});
