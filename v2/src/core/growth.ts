import {available,seedOf,branches,original,extra,deep,type Topic,type Branch} from './atlas'
import {K_ANG,kPos,type KSave} from './konst'

export type Point={x:number,y:number}
export type Bud=Point & {t:Topic,from:Point}
const angles={...K_ANG,tech:-54,astro:18,world:90}
export function grow(s:KSave){
 const open=new Set(available(s))
 const buds:Bud[]=[]
 for(const b of branches){
  const angle=angles[b]*Math.PI/180
  const point=(r:number,l:number)=>({x:r*Math.cos(angle)-l*Math.sin(angle),y:r*Math.sin(angle)+l*Math.cos(angle)})
  const start=b==='tech'?'math':b==='astro'?'przyroda':b==='world'?'przyroda':b
  const roots=original.filter(t=>t.b===start&&s.done[t.id])
  const [x,y]=kPos(start,roots[roots.length-1]?.i??14)
  const base={x,y}
  const group=extra.filter(t=>t.b===b&&open.has(t))
  const nodes=new Map<string,Bud>()
  const lanes=Array.from({length:5},()=>({from:base,depth:0}))
  for(const t of group){
   const lane=t.i%5,col=lanes[lane]
   const seed=roots.find(a=>a.id===seedOf(t))
   const [sx,sy]=seed?kPos(start,seed.i):[x,y]
   const from=col.depth===0?{x:sx,y:sy}:col.from
   const bud={...point(1650+col.depth*205,(lane-2)*180),t,from}
   col.depth++;col.from=bud;nodes.set(t.id,bud);buds.push(bud)
  }
  // Rozgałęzienia biegną poza węzłami rozdziałów II i III.
  const ends=Array(10).fill(0)
  const slots=new Map<string,number>()
  for(const t of deep){
   if(t.b!==b||!open.has(t))continue
   const from=nodes.get(t.parent!)
   if(!from)continue
   const slot=slots.get(from.t.id)??(from.t.i%5)*2+(Number(t.id.split('-q')[1])%2)
   const r=Math.max(3050,1650+lanes[Math.floor(slot/2)].depth*205,ends[slot]+200)
   ends[slot]=r
   const bud={...point(r,(slot-4.5)*175),t,from}
   nodes.set(t.id,bud);slots.set(t.id,slot);buds.push(bud)
  }
 }
 return buds
}
