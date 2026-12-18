import {test,expect} from 'bun:test';
import {SUBJECTS} from '../content';
import {focusFor} from '../content/focus';
import {chk,seeded} from '../src/core/kit';
import {stage,updateChapter,type Chapter} from '../src/core/smartMath';
test('1.1.1 • cele, klucze i zróżnicowanie zadań',()=>{
 const original=Math.random; Math.random=seeded(111).rnd;
 try {
 const ids=new Set<string>();
 for(const [i,s] of SUBJECTS.entries()){
  const all=s.dzialy.flatMap(d=>focusFor(d.id));
  expect(all.length).toBe([83,141,54,61,139][i]);
  for(const skill of all){
   ids.add(skill.id);
   const forms=new Set<string>();
   for(let j=0;j<90;j++){
    const q=skill.gens[j%skill.gens.length].f();
    if(!q.expl||!q.html||/undefined|NaN/.test(JSON.stringify(q)))throw Error(skill.name);
    forms.add(q.key);
    if(q.type==='num'){
      if(!q.fields.every(f=>chk(f,f.ans)))throw Error(JSON.stringify(q));
    }else if(!q.cats||new Set(q.cats).size!==3||new Set(q.fields.map(f=>f.item)).size!==3||q.fields.some(f=>!q.cats![f.ans]))throw Error(JSON.stringify(q));
   }
   if(forms.size<10)throw Error(skill.id+' '+skill.name+' '+forms.size);
  }
 }
 expect(ids.size).toBe(478);
 } finally {Math.random=original;}
});
test('Progi 8/10, 9/10 i weryfikacja po 7 oraz 30 dniach',()=>{
 const c:Chapter={skills:{}};
 const run=(day:number,n:number)=>updateChapter(c,'verify',Array.from({length:10},(_,i)=>({id:'s',key:String(i),ok:i<n})),new Date(2026,0,day));
 run(1,7);expect(c.skills.s.step).toBe(0);
 run(2,8);expect(c.skills.s.step).toBe(1);
 run(3,10);expect(stage(c.skills.s)).toBe('Umiem');
 run(9,10);expect(stage(c.skills.s)).toBe('Opanowane');
 run(32,10);expect(stage(c.skills.s)).toBe('Mistrzostwo');
});
