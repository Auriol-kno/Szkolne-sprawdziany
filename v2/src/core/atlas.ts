import {source} from '../../content/constellationExtra'
import {KONST,TIER} from '../../content/konstelacja'
import {K_SUBJ,K_THEME,kTotal,nState,dueAt,type KSave} from './konst'

export type Branch=keyof typeof source
export const themes={...K_THEME,astro:{name:'Astronomia',center:'#bdb5ff'},tech:{name:'Technologia',center:'#60e6f4'},world:{name:'Świat',center:'#ffabc7'}}
export const branches=Object.keys(source) as Branch[]
export type Topic={id:string,b:Branch,title:string,pairs:string[][],chapter:number,level:number,mode:string,bridge?:Branch,i:number}
const links:Record<string,Branch>={math16:'hist',math32:'hist',math33:'tech',hist23:'math',hist36:'astro',przyroda34:'astro',przyroda43:'math',przyroda44:'math',polski45:'hist',english30:'przyroda',astro28:'hist',astro30:'english',tech12:'math',tech16:'przyroda',world18:'english',world20:'math'}
const modes=['Pary','Detektyw','Pamięć','Szybki wybór','Kolejność']
export const original:Topic[]=K_SUBJ.flatMap(b=>KONST[b].map((s,i)=>({id:s.id,b,title:s.t+' · '+s.c,pairs:s.s.map(o=>o.slice(0,2)),chapter:1,level:TIER[i],mode:'Orbity',i})))
export const extra:Topic[]=branches.flatMap(b=>source[b].split('\n').map((line,i)=>{
  const [title,row]=line.split('|'), key=b+(i+1)
  const school=b in KONST, chapter=school&&i<25?2:3
  const group=school&&chapter===3?i-25:i
  const size=chapter===2?5:b==='astro'?6:4
  const level=1+Math.floor(group/size)
  const mode=key==='world4'?'Obraz':group%size===size-1?'Mistrz':b==='english'&&i<35&&group%size===0?'Słuch':modes[(group+level-1)%5]
  return {id:'atlas-'+key,b,title,pairs:row.split(';').map(p=>p.split('=')),chapter,level,mode,i,bridge:links[key]}
}))
export const topics=original.concat(extra)
export const count=(s:KSave,list:Topic[]=topics)=>list.filter(t=>s.done[t.id]).length
export function available(s:KSave){
  const one=kTotal(s),two=count(s,extra.filter(t=>t.chapter===2))
  const levels=new Set(extra.filter(t=>s.done[t.id]).map(t=>t.chapter+t.b+t.level))
  return topics.filter(t=>s.done[t.id] || (t.chapter===1 ? nState(s,t.b as keyof typeof KONST,t.i)==='open' :
    (t.chapter===2 ? one>=5 : one===75||two>=15) && (t.level===1||levels.has(t.chapter+t.b+(t.level-1)))))
}
export function daily(s:KSave,now=new Date()){
  const seed=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000)
  const today=(d:number)=>new Date(d).toDateString()===now.toDateString()
  const prior:KSave={v:1,done:Object.fromEntries(Object.entries(s.done).filter(([,d])=>!today(d.first??d.d)))}
  const fresh=available(prior).filter(t=>!prior.done[t.id])
  const offset=seed%Math.max(1,fresh.length)
  const pick=fresh.slice(offset).concat(fresh.slice(0,offset))
  const due=topics.filter(t=>s.done[t.id]&&dueAt(s.done[t.id])<=+now).sort((a,b)=>dueAt(s.done[a.id])-dueAt(s.done[b.id]))
  return {fresh:pick.slice(0,3),review:due[0],special:pick[3]??topics[seed%topics.length]}
}
