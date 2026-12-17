import { zlibSync, unzlibSync, strToU8 } from 'fflate';
import { PLAN, PSUBJ, EXTRAS, LUNCH, HOURS, ENDS, loadPlan, type Lesson } from '../../content/plan';
import { kv } from '../infra/storage';
import { CUSTOM, addSubject } from './custom';

type Row = [number, number, string, string]; // weekday, period, subject, room
export type Club = [number,string,string,string];
export type Schedule = {v:1; group:string; bells:[string,string][]; rows:Row[]; clubs:Club[]};
const key='sprawdziany-plan';
export const historyKey='klasaup-class-history', backupKey='klasaup-class-backup';
const limit=16384;
function check(ok:unknown): asserts ok { if(!ok) throw Error('schedule'); }
const label=(s:unknown,n:number)=>typeof s==='string' && s.length<=n && /^[\p{L}\p{N} .()/_+-]*$/u.test(s);
function minutes(s:string){
  check(typeof s==='string' && /^(?:[01]?\d|2[0-3]):[0-5]\d$/.test(s));
  const [h,m]=s.split(':').map(Number); return h*60+m;
}
function times(a:string,b:string){
  const n=minutes(a), e=b===''?n+45:minutes(b);
  check(e>n && e<1440); return e;
}
const index=(x:number,n:number)=>Number.isInteger(x)&&x>=0&&x<n;
export function validate(p:Schedule){
  check(p && p.v===1 && Object.keys(p).sort().join()==='bells,clubs,group,rows,v');
  check(typeof p.group==='string' && /^(?:[1-9]\d?[ -]?[A-Za-z]{0,2}|[A-Za-z]{1,2})?$/.test(p.group));
  check(Array.isArray(p.bells)&&p.bells.length===10);
  for(const b of p.bells){ check(Array.isArray(b)&&b.length===2); if(b[0]!==''||b[1]!=='') times(b[0],b[1]); }
  check(Array.isArray(p.rows)&&p.rows.length>0&&p.rows.length<=50);
  const seen=new Set<string>();
  for(const r of p.rows){
    check(Array.isArray(r)&&r.length===4);
    const [d,n,s,room]=r;
    check(index(d,5)&&index(n,10)&&p.bells[n][0]&&!seen.has(d+':'+n));
    seen.add(d+':'+n);
    check(typeof s==='string' && (s.startsWith('~') ? label(s.slice(1),40)&&s.trim()===s&&s.length>=3&&!/\s\s/.test(s) : /^[a-z]+$/.test(s)&&Object.prototype.hasOwnProperty.call(PSUBJ,s)));
    check(label(room,24));
  }
  check(Array.isArray(p.clubs)&&p.clubs.length<=20);
  for(const c of p.clubs){
    check(Array.isArray(c)&&c.length===4&&index(c[0],5)&&c[2]&&label(c[3],40)&&c[3].trim());
    times(c[1],c[2]);
  }
  return p;
}
export function collect(group:string,clubs:Club[],allowCustom=false):Schedule{
  group=group.trim().replace(/^kl(?:asa)?\.?\s*(?=\d)/i,'').replace(/\s*[- ]\s*/g,'').toUpperCase();
  if(!/^(?:[1-9]\d?[A-Z]{0,2}|[A-Z]{1,2})?$/.test(group))throw Error('group');
  clubs=clubs.filter(c=>c[3].trim()).map(([d,start,end,title])=>{
    try{check(end&&label(title.trim(),40));times(start,end);}
    catch{throw Error('club');}
    return [d,start,end,title.trim()];
  });
  const rows:Row[]=[];
  PLAN.forEach((day,d)=>day.forEach(([n,id,room])=>{
    if(id.startsWith('c-')&&!allowCustom)throw Error('custom');
    rows.push([d,n,id.startsWith('c-')?'~'+PSUBJ[id].name:id,room]);
  }));
  return validate({v:1,group,bells:HOURS.map((h,i)=>[h,ENDS[i]]),rows,clubs});
}
export function encode(p:Schedule){
  const bytes=strToU8(JSON.stringify(validate(p))); check(bytes.length<limit);
  return 'KU1:'+btoa(String.fromCharCode(...zlibSync(bytes)));
}
export function decode(s:string){
  check(s.length<=24000 && /^KU1:[A-Za-z0-9+/]+=*$/.test(s));
  const data=Uint8Array.from(atob(s.slice(4)),x=>x.charCodeAt(0));
  const raw=unzlibSync(data,{out:new Uint8Array(limit)});
  check(raw.length<limit);
  let a=1,b=0;
  for(const x of raw){a=(a+x)%65521;b=(b+a)%65521;}
  check(new DataView(data.buffer).getUint32(data.length-4)===b*65536+a);
  return validate(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw)));
}
export const nameOf=(id:string)=>id.startsWith('~')?id.slice(1):PSUBJ[id].name;
export function snapshot(){return JSON.stringify({v:1,hours:HOURS,ends:ENDS,plan:PLAN,extras:EXTRAS,lunch:LUNCH});}
export function backup(){
  kv.setItem(backupKey,JSON.stringify({plan:JSON.parse(snapshot()),date:Date.now()}));
}
// Undo only the last import. Leave subsequent edits and custom subject materials intact.
export function markImported(){
  try{
    const old=JSON.parse(kv.getItem(backupKey)||'null');
    if(old)kv.setItem(backupKey,JSON.stringify({...old,after:snapshot()}));
  }catch{/* the original copy is still available */}
}
export function canUndo(){
  try{
    const old=JSON.parse(kv.getItem(backupKey)||'null');
    return !!old?.plan && old.after===snapshot() && old.plan.plan.every((day:Lesson[])=>day.every(x=>!!PSUBJ[x[1]]));
  }catch{return false;}
}
export function undo(){
  check(canUndo());
  const old=JSON.parse(kv.getItem(backupKey)!);
  kv.setItem(key,JSON.stringify(old.plan));
  loadPlan();
  kv.removeItem(backupKey);
}
export function history():number[]{
  try{const h=JSON.parse(kv.getItem(historyKey)||'[]');return Array.isArray(h)?h.filter(Number.isFinite).slice(0,20):[];}catch{return [];}
}
export function apply(p:Schedule,expected:string){
  validate(p); check(snapshot()===expected);
  const plan:Lesson[][]=[[],[],[],[],[]], extras=EXTRAS.map(day=>day.slice());
  const before=kv.getItem('sprawdziany-custom'), count=CUSTOM.length;
  try{
    for(const [d,n,s,room] of p.rows){
      let id=s;
      if(s.startsWith('~')){
        const name=nameOf(s);
        const found=Object.keys(PSUBJ).find(k=>PSUBJ[k].name.toLowerCase()===name.toLowerCase());
        if(found)id=found;
        else {if(CUSTOM.length===count)backup(); const added=addSubject(name);check(added.ok);id=added.id;}
      }
      plan[d].push([n,id,room,PLAN[d].find(x=>x[0]===n&&x[1]===id)?.[3]||'']);
    }
    plan.forEach(day=>day.sort((a,b)=>a[0]-b[0]));
    for(const [d,start,end,name] of p.clubs){
      const desc=name+' (–'+end+')';
      if(!extras[d].some(x=>x[0]===start&&x[1]===desc))extras[d].push([start,desc]);
    }
    const next=JSON.stringify({v:1,hours:p.bells.map(b=>b[0]),ends:p.bells.map(b=>b[1]),plan,extras,lunch:LUNCH});
    if(next!==expected){
      if(CUSTOM.length===count)backup();
      kv.setItem(key,next);
    }
  }catch(e){
    if(CUSTOM.length>count){
      CUSTOM.splice(count).forEach(s=>delete PSUBJ[s.id]);
      if(before==null)kv.removeItem('sprawdziany-custom');else kv.setItem('sprawdziany-custom',before);
    }
    throw e;
  }
  loadPlan();
  if(snapshot()!==expected)markImported();
  recordImport();
}
export function recordImport(){
  try{kv.setItem(historyKey,JSON.stringify([Date.now(),...history()].slice(0,20)));}catch{/* plan already saved */}
}
