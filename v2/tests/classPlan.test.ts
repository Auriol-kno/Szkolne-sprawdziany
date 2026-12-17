import {test,expect,beforeEach,afterEach} from 'bun:test';
import {MemoryKV,setKV} from '../src/infra/storage';
import {PLAN,EXTRAS,resetPlan,savePlan} from '../content/plan';
import {undo,canUndo,apply,collect,encode,decode,history,backupKey,snapshot,validate} from '../src/core/classPlan';
import {qrEncode} from '../src/core/qr';
import {matchSubject,dayFromText} from '../src/core/planOcr';
let db:MemoryKV;
beforeEach(()=>{
  db=new MemoryKV();setKV(db);resetPlan();
  PLAN[0].push([1,'mat','42','Private Teacher']);
  EXTRAS[1].push(['15:00','Private activity']);
  savePlan();
});
afterEach(()=>{resetPlan();setKV(null);});
test('KU1 projection omits private fields and survives offline round trip',()=>{
  const p=collect('4B',[[1,'15:20','16:05','Kółko']]);
  expect(JSON.stringify(p)).not.toContain('Private');
  expect(qrEncode(encode(p))).not.toBeNull();
  const copy=decode(encode(p));expect(copy).toEqual(p);
  copy.rows.push([2,4,'his','B-12']);
  apply(copy,snapshot());apply(copy,snapshot());
  expect(PLAN[0][0][3]).toBe('Private Teacher');
  expect(PLAN[2]).toEqual([[4,'his','B-12','']]);
  expect(EXTRAS[1]).toHaveLength(2);expect(EXTRAS[1][0][1]).toBe('Private activity');
  expect(history()).toHaveLength(2);expect(db.getItem(backupKey)).toContain('Private activity');
});
test('stale preview and failed backup cannot replace schedule',()=>{
  const p=collect('',[]),before=snapshot();PLAN[2].push([1,'ang','','']);
  expect(()=>apply(p,before)).toThrow();
  db.setItem=()=>{throw Error('quota');};
  expect(()=>apply(p,snapshot())).toThrow();expect(PLAN[2]).toHaveLength(1);
});
test('reject unsupported, duplicate, corrupt and oversized data',()=>{
  const p=collect('',[]),s=encode(p);
  for(const x of ['http://example.org','KU2:'+s.slice(4),s.slice(0,-5),'KU1:'+'a'.repeat(24001)])expect(()=>decode(x)).toThrow();
  for(const x of [{v:2},{rows:[...p.rows,...p.rows]},{rows:[[0,1,'constructor','']]},{rows:[[0,1,'mat','<script>']]},{token:'x'},{clubs:[[0,'24:10','25:00','Club']]}])expect(()=>validate({...p,...x} as any)).toThrow();
});
test('large schedule uses file fallback',()=>{
  const p=collect('',[]);p.rows=[];
  for(let n=0;n<50;n++)p.rows.push([n%5,Math.floor(n/5),'mat',crypto.randomUUID().slice(0,20)]);
  const s=encode(p);expect(qrEncode(s)).toBeNull();expect(decode(s)).toEqual(p);
});
test('English OCR aliases',()=>{
  expect(dayFromText([{text:'Monday',x:0,y:0,w:1,h:1}])).toBe(0);
  expect(matchSubject('Maths',{mat:{name:'Matematyka'}}).id).toBe('mat');
});

test('repeat import keeps original restore point and later edits prevent stale undo',()=>{
  const p=collect('',[]);p.rows[0][2]='his';
  apply(p,snapshot());apply(p,snapshot());
  expect(canUndo()).toBe(true);
  EXTRAS[0].push(['09:30','private']);
  expect(()=>undo()).toThrow();
  EXTRAS[0].pop();undo();
  expect(PLAN[0][0]).toEqual([1,'mat','42','Private Teacher']);
  expect(canUndo()).toBe(false);
});
test('class labels and empty optional activities from the share form',()=>{
  for(const name of ['Kl4f','kl. 4 f','Klasa 4F','4-F','4f']){
    const p=decode(encode(collect(name,[[4,'15:00','16:00',''],[0,'15:00','16:00',' '],[2,'13:00','14:00',' Koło naukowe ']])));
    expect(p.group).toBe('4F');
    expect(p.clubs).toEqual([[2,'13:00','14:00','Koło naukowe']]);
  }
  expect(()=>collect('4F',[[1,'16:00','15:00','Kółko']])).toThrow('club');
  expect(()=>collect('Jan Kowalski',[])).toThrow('group');
});
