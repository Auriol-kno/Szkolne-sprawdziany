import { test, expect } from 'bun:test';
import { schedule, dueCards, type Card } from '../src/core/memory';
const c:Card={id:'a',subject:'math',front:'7×8',back:'56',due:0,interval:0,reviews:0};
test('rating sets increasing intervals',()=>{const t=1000;expect(schedule(c,1,t).due).toBe(t+600000);expect(schedule(c,2,t).due).toBeLessThan(schedule(c,3,t).due);expect(schedule(c,3,t).due).toBeLessThan(schedule(c,4,t).due);expect(schedule(c,3,t).reviews).toBe(1);});
test('due cards respect subject and due time',()=>{expect(dueCards([c,{...c,id:'b',subject:'hist'},{...c,id:'c',due:100}], 'math',50).map(x=>x.id)).toEqual(['a']);});
