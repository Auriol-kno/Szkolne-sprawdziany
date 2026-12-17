import {ui} from './i18n';
import {useEffect,useMemo,useRef,useState} from 'react'
import {Atlas} from './atlas'
import {Luna} from './luna'
import {kLoad} from './core/konst'
import {branches,count,themes,topics,type Branch,type Topic} from './core/atlas'
import {colors,scene,successor,requirement,type Jewel} from './core/crystals'
import {mountMap} from './galaxy'

export function Konst(){
 const [sky,setSky]=useState(-1)
 const [atlas,expand]=useState(false)
 const [play,start]=useState<Topic|undefined>(undefined)
 const [save,setSave]=useState(()=>kLoad())
 const [last,remember]=useState('')
 function back(){
  const next=kLoad()
  remember(play&&!save.done[play.id]&&next.done[play.id]?play.id:'')
  setSave(next);start(undefined);expand(false);setSky(-1);window.scrollTo(0,0)
 }
 if(sky>=0)return <Luna start={sky} back={back}/>
 if(atlas||play)return <Atlas initial={save} target={play} back={back}/>
 return <Galaxy save={save} last={last} open={n=>{start(n.t);window.scrollTo(0,0)}} more={()=>{expand(true);window.scrollTo(0,0)}} sky={i=>{setSky(i);window.scrollTo(0,0)}}/>
}
function Galaxy({save,last,open,more,sky}:{save:ReturnType<typeof kLoad>,last:string,open:(n:Jewel)=>void,more:()=>void,sky:(i:number)=>void}){
 const nodes=useMemo(()=>scene(save),[save])
 const canvas=useRef<HTMLCanvasElement|null>(null),bg=useRef<HTMLCanvasElement|null>(null)
 const engine=useRef<ReturnType<typeof mountMap>|null>(null)
 const next=successor(nodes,last)
 const first=next??nodes.find(n=>n.t&&!n.done&&!n.locked)??nodes[1]
 const [current,select]=useState(first)
 const [query,search]=useState('')
 const total=count(save)
 const part=nodes.filter(n=>n.b===current.b&&n.t)
 const list=nodes.filter(n=>n.t&&(query?n.title.toLocaleLowerCase('pl').includes(query.toLocaleLowerCase('pl')):n.b===current.b))
 useEffect(()=>{
  const map=mountMap(canvas.current!,bg.current!,nodes,first,!!next,select,open)
  engine.current=map
  return ()=>{map.destroy();engine.current=null}
 },[nodes])
 const jump=(b:Branch)=>{
  const items=nodes.filter(n=>n.b===b&&n.t)
  const dest=items.find(n=>n.t?.parent&&!n.done)??items.find(n=>!n.done&&!n.locked)??items[0]
  if(dest)engine.current?.focus(dest)
 }
 return <section className="galaxy">
 <header><h1>{ui("Konstelacja wiedzy")}</h1>
 <div><b>✦ {total} / {topics.length}</b><progress value={total} max={topics.length}/></div></header>
 <div className="gal-tabs" aria-label={ui("Przedmioty")}>
 {branches.filter(b=>nodes.some(n=>n.b===b)).map(b=><button key={b} style={{'--tone':colors[b]}} aria-pressed={current.b===b} onClick={()=>jump(b)}>{themes[b].name}</button>)}
 </div>
 <div className="gal-field">
 <canvas ref={bg} aria-hidden="true"/>
 <canvas className="kst-map" ref={canvas} aria-label={ui("Mapa gwiazd. Wybór z listy dostępny poniżej.")} role="img"/>
 <div className="gal-tools">
 <button aria-label={ui("Przybliż")} onClick={()=>engine.current?.zoom(1.6)}>+</button>
 <button aria-label={ui("Oddal")} onClick={()=>engine.current?.zoom(1/1.6)}>−</button>
 </div>
 <button className="gal-fit" onClick={()=>engine.current?.all()}>{ui("⤢ Cała mapa")}</button>
 </div>
 <div className="gal-action" aria-live="polite">
 <div><small>{themes[current.b].name} · {count(save,topics.filter(t=>t.b===current.b))}/{topics.filter(t=>t.b===current.b).length}</small>
 <strong>{current.title}</strong>{current.locked&&<small>{ui("Najpierw")} {requirement(current)}</small>}</div>
 <button disabled={current.locked} onClick={()=>current.t?open(current):jump(current.b)}>{current.locked?'Zamknięta':current.done?'Powtórz':current.t?'Graj →':'Odkryj'}</button>
 </div>
 <button className="gal-mission" onClick={more}>{ui("✦ Misja dnia · wszystkie rozdziały")}</button>
 <div className="luEntry"><button onClick={()=>sky(0)}>{ui("☾ Kalendarz pełni")}</button><button onClick={()=>sky(2)}>{ui("✧ Gwiazdozbiory")}</button></div>
 <details><summary>{ui("Lista gwiazd ·")} {themes[current.b].name} ({part.length})</summary>
 <input aria-label={ui("Szukaj w odkrytych gałęziach")} placeholder={ui("Szukaj w odkrytych gałęziach")} value={query} onChange={(e:any)=>search(e.target.value)}/>
 {list.map(n=><button key={n.id} disabled={n.locked} onClick={()=>open(n)}>{n.done?'✓ ':''}{n.title} {n.locked?'· najpierw '+requirement(n):''}</button>)}
 {!list.length&&<p>{ui("Brak wyników w odkrytych gałęziach.")}</p>}</details>
 <p>{ui("Dotknij gwiazdy i wybierz „Graj”. Przesuwaj mapę jednym palcem, a dwoma zmieniaj skalę. Od pięciu gwiazd możesz odkrywać nowe odnogi.")}</p>
 </section>
}
