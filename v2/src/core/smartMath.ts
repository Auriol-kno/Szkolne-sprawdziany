import { todayYmd, ymd } from './exams';

export type Mode = 'scan' | 'learn' | 'verify' | 'mock';
export interface Attempt { id: string; ok: boolean; key?:string }
export interface SmartRun {
  mode: Mode; topics: string[]; n: number; title: string;
  finish: (results: Attempt[]) => void; back: () => void;
}
export interface Progress { step: number; due?: string; missed?: boolean; evidence?: [number,boolean][]; since?:string; confirmed?:number }
export interface Chapter {
  skills: Record<string,Progress>;
  grade?: string;
  correction?: boolean;
  mockDay?: string;
  last?: string;
  mock?: string;
}
export const intervals = [1,3,7,14,30];
export function plusDays(n: number, now = new Date()) {
  const d = new Date(now);
  d.setDate(d.getDate()+n);
  return ymd(d);
}
// Record a rolling window of ten distinct unsupervised tasks. A repeated
// prompt replaces earlier evidence; changing option order cannot add credit.
function fingerprint(key:string){
  let h=2166136261;
  for(let i=0;i<key.length;i++)h=Math.imul(h^key.charCodeAt(i),16777619);
  return h>>>0;
}
export function stage(p:Progress){
  if(p.missed)return 'Poćwicz';
  if(!p.evidence)return p.due?'Powtórka':'Poznaję';
  const n=p.evidence.length, correct=p.evidence.filter(x=>x[1]).length;
  if(p.step>0){
    if((p.confirmed||0)>=30)return 'Mistrzostwo';
    if((p.confirmed||0)>=7)return 'Opanowane';
    return 'Umiem';
  }
  return (n>=3&&p.evidence.slice(-3).every(x=>x[1])?'Rozumiem':'Ćwiczę')+' · '+correct+'/10';
}
export function updateChapter(c: Chapter, mode: Mode, answers: Attempt[], now = new Date()) {
  const day = ymd(now);
  for (const id of new Set(answers.map(a=>a.id))) {
    const old=c.skills[id];
    const group=answers.filter(a=>a.id===id);
    const right=group.every(a=>a.ok);
    if(mode==='learn'||mode==='scan'){
      if(!right&&old?.step){c.skills[id]={...old,missed:true};continue}
      if(!right)c.skills[id]={...old,step:0,missed:true,due:undefined,since:undefined,confirmed:0};
      else if(old?.step&&old.missed&&mode==='learn')c.skills[id]={...old,missed:false};
      else if((!old?.due||old.missed) && !(mode==='scan'&&old?.missed))c.skills[id]={...old,missed:false,due:undefined,step:0,evidence:old?.evidence||[]};
      continue;
    }
    let evidence=old?.evidence||[];
    for(const a of group){
      if(!a.key)continue;
      const hash=fingerprint(a.key);
      evidence=evidence.filter(x=>x[0]!==hash);
      evidence.push([hash,a.ok]);
      evidence=evidence.slice(-10);
    }
    const correct=evidence.filter(x=>x[1]).length;
    if(evidence.length<10||correct<8){
      if(old?.step&&!old.missed&&!right){c.skills[id]={...old,evidence,missed:true};continue}
      c.skills[id]={step:0,evidence,missed:!right};
      continue;
    }
    const since=old?.since||day;
    const age=(Date.parse(day)-Date.parse(since))/86400000;
    const confirmed=correct>=9&&right?Math.max(old?.confirmed||0,age):0;
    const step=old?.since&&old.due&&old.due>day?old.step:Math.min((old?.since?old.step:0)+1,intervals.length);
    const due=old?.since&&old.due&&old.due>day?old.due:plusDays(intervals[step-1],now);
    c.skills[id]={step,evidence,since,confirmed,due,missed:!right};
  }
  const score = answers.filter(a=>a.ok).length+' z '+answers.length;
  if(mode==='mock'){ c.mock=score+' · '+day; c.mockDay=day; }
  c.last=({scan:'Diagnoza',learn:'Ćwiczenia',verify:'Samodzielnie',mock:'Próba'})[mode]+' · w pełni poprawne zadania: '+score;
}
export function priority(p?: Progress, day=todayYmd()) {
  return p?.missed ? 0 : p?.due && p.due<=day ? 1 : p ? p.due ? 4 : 2 : 3;
}
export function suggested(ids:string[], c:Chapter, recent:Record<string,{recent:number[]}>, day=todayYmd()) {
  function avg(id:string) {
    const r=recent[id]?.recent?.slice(-5);
    return r?.length ? r.reduce((a,b)=>a+b,0)/r.length : 1;
  }
  const rank=(id:string)=>priority(c.skills[id],day);
  // Rotate unfinished goals so a small question bank cannot block the rest of the chapter.
  const sorted=[...ids].sort((a,b)=>rank(a)-rank(b)||
    (c.skills[a]?.evidence?.length||0)-(c.skills[b]?.evidence?.length||0)||avg(a)-avg(b));
  const first=sorted[0], k=rank(first);
  if(k===2&&(c.skills[first]?.evidence?.length||0)>=2&&sorted.some(id=>rank(id)===3))
    return {mode:'scan' as Mode,topics:sorted.filter(id=>rank(id)===3).slice(0,3)};
  if(k===3) return {mode:'scan' as Mode,topics:sorted.filter(id=>rank(id)===3).slice(0,3)};
  if(k===4) return {mode:'mock' as Mode,topics:ids};
  return {mode:(k===0?'learn':'verify') as Mode,topics:[first]};
}
