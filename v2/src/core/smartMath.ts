import { todayYmd, ymd } from './exams';

export type Mode = 'scan' | 'learn' | 'verify' | 'mock';
export interface Attempt { id: string; ok: boolean }
export interface SmartRun {
  mode: Mode; topics: string[]; n: number; title: string;
  finish: (results: Attempt[]) => void; back: () => void;
}
export interface Progress { step: number; due?: string; missed?: boolean }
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
// Only independent work can schedule a review. Repeating on the same day never advances it.
export function updateChapter(c: Chapter, mode: Mode, answers: Attempt[], now = new Date()) {
  const day = ymd(now);
  for (const id of new Set(answers.map(a=>a.id))) {
    const old = c.skills[id];
    const right = answers.filter(a=>a.id===id).every(a=>a.ok);
    if (!right) c.skills[id]={step:0,missed:true};
    else if (mode==='learn' || mode==='scan') {
      if (!old?.due && !(mode==='scan' && old?.missed)) c.skills[id]={step:0};
    } else if (!old?.due || old.due<=day) {
      const step = Math.min((old?.step||0)+1, intervals.length);
      c.skills[id]={step,due:plusDays(intervals[step-1],now)};
    }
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
  const sorted=[...ids].sort((a,b)=>rank(a)-rank(b)||avg(a)-avg(b));
  const first=sorted[0], k=rank(first);
  if(k===3) return {mode:'scan' as Mode,topics:sorted.filter(id=>rank(id)===3).slice(0,3)};
  if(k===4) return {mode:'mock' as Mode,topics:ids};
  return {mode:(k===0?'learn':'verify') as Mode,topics:[first]};
}
