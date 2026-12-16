import {grow,type Point} from './growth'
import {original,themes,type Branch,type Topic} from './atlas'
import {K_SUBJ,kHub,kPos,nState,type KSave} from './konst'
import {KONST,PARENTS,type KSubj} from '../../content/konstelacja'

export const colors:Record<Branch,string>={math:'#ffcc72',hist:'#ff8a69',english:'#70baff',przyroda:'#51edb3',polski:'#e89bff',astro:'#b8a4ff',world:'#ff83ad',tech:'#4de4ff'}
export const icons:Record<Branch,string>={math:'π',hist:'IV',english:'Aa',przyroda:'❧',polski:'ą',astro:'☾',world:'◎',tech:'01'}
export type Jewel=Point&{id:string,b:Branch,title:string,t?:Topic,locked?:boolean,done?:boolean,parents:Point[]}
export function scene(save:KSave){
 const nodes:Jewel[]=[]
 for(const b of K_SUBJ){
  const [x,y]=kHub(b),hub={x,y,id:'hub-'+b,b,title:themes[b].name,parents:[{x:0,y:0}]}
  nodes.push(hub)
  KONST[b].forEach((v,i)=>{
   const [x,y]=kPos(b,i),state=nState(save,b,i)
   nodes.push({x,y,id:v.id,b,title:v.t,t:original.find(t=>t.id===v.id),locked:state==='locked',done:state==='done',
    parents:PARENTS[i].length?PARENTS[i].map(j=>{const [x,y]=kPos(b,j);return {x,y}}):[hub]})
  })
 }
 for(const {x,y,t,from} of grow(save))nodes.push({x,y,t,id:t.id,b:t.b,title:t.title,done:!!save.done[t.id],parents:[from]})
 return nodes
}
export function successor(nodes:Jewel[],id:string){
 const past=nodes.find(n=>n.id===id)
 if(!past?.done)return
 const open=nodes.filter(n=>n.t&&!n.done&&!n.locked)
 return open.find(n=>n.t?.parent===id)??open.find(n=>n.parents.some(p=>p.x===past.x&&p.y===past.y))??open.find(n=>n.b===past.b)??open[0]
}
export function requirement(n:Jewel){
 return PARENTS[n.t!.i].map(i=>KONST[n.b as KSubj][i].t).join(' lub ')
}
