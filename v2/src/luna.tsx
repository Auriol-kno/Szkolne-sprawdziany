import {ui} from './i18n';
import {useState,useEffect,useMemo} from 'react'
import {Body} from 'astronomy-engine'
import {kv} from './infra/storage'
import {cities,site,calendar,position,moon,events,stamp,fmt,yearOf,direction,day,hour,polish,phaseNames,phaseTips} from './core/luna'
import {lore} from '../content/luna'
import {credits} from '../content/lunaCredits'
import {Sky} from './night'
import {Phases,Experiments} from './lunaLab'
import {Atlas,Globe} from './moonGlobe'
const tabs=['Kalendarz','Księżyc','Niebo','Fazy','Zjawiska','Atlas']
const icons=['🐺','❄️','🌱','🌸','🌷','🍓','🦌','🐟','🌽','🍁','🦫','🌲','🌾','🍂','🌌']
function Collection({time,visit,city,setCity}:{time:number,visit:(t:number)=>void,city:string,setCity:(x:string)=>void}){
 const [y,year]=useState(yearOf(time))
 const list=useMemo(()=>calendar(y),[y])
 const [idx,select]=useState(()=>{const n=list.findIndex(x=>x.t>=time-12*hour);return n<0?list.length-1:n})
 const [progress,save]=useState<Record<string,number>>(()=>{try{return JSON.parse(kv.getItem('luna-cards')||'{}')||{}}catch{return {}}})
 const [feedback,say]=useState('')
 const f=list[idx]||list[0],item=lore[f.name],id=stamp(f.t).slice(0,10)
 const flags=progress[id]||0
 const evening=useMemo(()=>events(+stamp(f.t).slice(11,13)<12?f.t-day:f.t,city),[f.t,city])
 function mark(i:number){
  const next={...progress,[id]:i===4?flags^4:flags|i}
  try{kv.setItem('luna-cards',JSON.stringify(next));save(next)}catch{say('Brak miejsca na zapis.')}
 }
 const full=(f:typeof list[number])=>f.blue&&f.name!==14?lore[f.name][0]+' · Niebieski Księżyc':lore[f.name][0]
 return <>
 <div className="luRow"><button aria-label={ui("Poprzedni rok")} disabled={y<=2000} onClick={()=>{year(y-1);select(0);say('')}}>‹</button><h2>{ui("Pełnie")} {y}</h2><button aria-label={ui("Kolejny rok")} disabled={y>=2099} onClick={()=>{year(y+1);select(0);say('')}}>›</button></div>
 <article className="luStory" style={{'--tint':item[5]}}>
 <div className="luPortrait"><Globe small/></div><small>{fmt(f.t)} {ui("· czas w Polsce")}</small><h2>{full(f)}</h2><p>{item[1]}</p>
 {f.m===8&&f.name===12&&<p>{ui("Wrześniowa pełnia bywa też nazywana Kukurydzianą od pory zbiorów kukurydzy.")}</p>}
 <div className="luRow"><button onClick={()=>visit(f.t)}>{ui("Pokaż pełnię")}</button><button aria-pressed={!!(flags&1)} onClick={()=>mark(1)}>{flags&1?'★ Znam historię':'Znam historię'}</button></div>
 <details key={'time'+id}><summary>{ui("Kiedy patrzeć z Polski?")}</summary>
 <select aria-label={ui("Miasto obserwacji")} value={city} onChange={(e:any)=>setCity(e.target.value)}>{Object.keys(cities).map(c=><option key={c}>{c}</option>)}</select>
 <p>{evening.best}</p><small>{ui("Propozycja na wieczór najbliższy pełni, jeśli pozwolą chmury. Godzina pełni oznacza moment astronomiczny.")}</small></details>
 <details key={id}><summary>{ui("Zagadka i obserwacja")}</summary><p>{item[2]}</p>{(f.t%2===0&&f.m%2===0?[3,4]:[4,3]).map(i=><button key={i} onClick={()=>{say(i===3?'Brawo!':'Spróbuj jeszcze raz.');if(i===3)mark(2)}}>{item[i]}</button>)}<p role="status">{feedback}</p>
 <button aria-pressed={!!(flags&4)} disabled={f.t>Date.now()+day} onClick={()=>mark(4)}>{flags&4?'★ Obserwacja zapisana':'Widziałem na niebie'}</button>
 <small>{ui("Własną obserwację możesz zaznaczyć od doby przed pełnią. To dobrowolny wpis.")}</small></details>
 </article>
 <div className="luCards">{list.map((x,i)=>{
 const l=lore[x.name],bits=progress[stamp(x.t).slice(0,10)]||0
 return <button key={x.t} aria-pressed={idx===i} style={{'--tint':l[5]}} onClick={(e:any)=>{select(i);say('');e.currentTarget.closest('.luna').querySelector('.luStory').scrollIntoView({block:'center'})}}>
 <small>{fmt(x.t)}</small>
 <svg viewBox="0 0 160 90" aria-hidden="true">
 <circle cx="87" cy="44" r="42" fill={l[5]} opacity=".09"/><circle cx="87" cy="44" r="33" fill={l[5]}/>
 <g fill="#282d49" opacity=".14"><circle cx="70" cy="36" r="9"/><circle cx="90" cy="25" r="7"/><circle cx="104" cy="51" r="11"/></g>
 <path fill="#343a58" d="M0 64L34 35 71 65 123 48 160 68V90H0Z"/><path fill="#0c162e" d="M0 47L60 79 113 68 160 40V90H0Z"/>
 <text x="54" y="79" fontSize="39">{icons[x.name]}</text></svg>
 <b>{full(x)}</b><span>{[1,2,4].map(b=>bits&b?'★':'☆').join(' ')}</span></button>
 })}</div>
 <p>{ui("Nazwy pochodzą z różnych tradycji północnoamerykańskich i europejskich. Pełnia to moment, choć tarcza wygląda na pełną także sąsiedniego wieczoru. W tym roku w Polsce jest ich")} {list.length}.</p>
 </>
}
function Today({t,city,visit}:{t:number,city:string,visit:(t:number)=>void}){
 const o=site(city),m=moon(t),p=position(t,o),e=useMemo(()=>events(t,city),[t,city])
 const countdown=(x:number)=>Math.floor((x-t)/day)+' d '+Math.floor((x-t)%day/hour)+' godz.'
 return <>
 <div className="luSpace"><Globe lon={m.lib.elon} lat={m.lib.elat} angle={m.a}/></div>
 <h2>{phaseNames[m.p]} · {(m.lit*100).toFixed(1)}%</h2><p>{phaseTips[m.p]} {p.altitude>=0?'Nad horyzontem':'Pod horyzontem'} · {direction(p.azimuth)} {ui("· wysokość")} {p.altitude.toFixed(1)}°</p>
 <button onClick={()=>visit(t)}>{ui("Znajdź na mapie →")}</button>
 <article><h3>{ui("Wieczór w okolicy ·")} {city}</h3>{e.best}<p>{ui("Najwyższe położenie po zmroku między 16 a 22. Bez prognozy chmur. Blisko nowiu tarcza może być niewidoczna.")}</p></article>
 {[
 ['Wschód',e.rise],['Zachód',e.set],['Od środka Ziemi',Math.round(m.lib.dist_km).toLocaleString('pl-PL')+' km'],['Kolejne '+(e.apsis.kind?'apogeum':'perygeum'),fmt(e.apsis.time.date.getTime())],['Do pełni · '+countdown(e.full),fmt(e.full)],['Do nowiu · '+countdown(e.newMoon),fmt(e.newMoon)]
 ].map(([label,v])=><div className="luFact" key={label}><small>{label}</small><b>{v}</b></div>)}
 <small>{ui("Faza i libracja geocentryczne. Północ księżycowa u góry. Nachylenie tarczy na niebie może być inne. Model nie uwzględnia cienia Ziemi przy zaćmieniu.")}</small>
 </>
}
export function Luna({back,start}:{back:()=>void,start:number}){
 const [tab,go]=useState(start),[city,setCity]=useState('Warszawa'),[t,set]=useState(Date.now()),[run,play]=useState(0),[follow,track]=useState(false)
 const [live,now]=useState(true)
 useEffect(()=>{
  if(!live||tab===3||tab===5)return
  const timer=setInterval(()=>set(Date.now()),30000)
  return ()=>clearInterval(timer)
 },[live,tab])
 useEffect(()=>{
  if(!run)return
  const begin=performance.now(),origin=run===1?polish(stamp(t).slice(0,10)+'T18:00'):t
  const timer=setInterval(()=>{
   const f=Math.min(1,(performance.now()-begin)/(run===1?30000:60000))
   const u=run===1?origin+f*hour*12:polish(stamp(origin+day*Math.round(365*f)).slice(0,10)+stamp(origin).slice(10))
   if(yearOf(u)>2099){play(0);return}set(u);if(f===1)play(0)
  },100)
  return ()=>clearInterval(timer)
 },[run])
 function change(x:number){if(!isFinite(x)||yearOf(x)<2000||yearOf(x)>2099)return;now(false);play(0);set(x)}
 function open(i:number,focus=false){play(0);track(focus);go(i);window.scrollTo(0,0)}
 const update=(s:string)=>{if(s.length===16)change(polish(s))}
 return <section className="luna">
 <div className="luRow"><button onClick={back}>{ui("‹ Mapa wiedzy")}</button><small>{ui("KONSTELACJA")}</small></div>
 <h1>{['Kalendarz pełni','Księżyc','Niebo nad Polską','Laboratorium faz','10 zjawisk','Atlas'][tab]}</h1>
 <div className="luNav">{tabs.map((name,i)=><button key={i} aria-pressed={tab===i} onClick={()=>open(i)}>{name}</button>)}</div>
 {tab!==0&&tab!==4&&<><div className="luRow"><select aria-label={ui("Miejscowość")} value={city} onChange={(e:any)=>setCity(e.target.value)}>{Object.keys(cities).map(x=><option key={x}>{x}</option>)}</select>
 <button onClick={()=>{play(0);now(true);set(Date.now())}}>{ui("Teraz")}</button></div>
 <input aria-label={ui("Data i godzina w Polsce")} type="datetime-local" value={stamp(t)} min="2000-01-01T00:00" max="2099-12-31T23:59" onChange={(e:any)=>update(e.target.value)}/>
 <div className="luRow">{[-24,-1,1,24].map(h=><button key={h} onClick={()=>change(t+h*hour)}>{h>0?'+':''}{h} h</button>)}</div></>}
 {tab===0&&<Collection city={city} setCity={setCity} time={t} visit={x=>{change(x);open(1)}}/>}
 {tab===1&&<Today t={t} city={city} visit={()=>open(2,true)}/>}
 {tab===2&&<>
 <div className="luRow">{['Zima','Wiosna','Lato','Jesień'].map((l,i)=><button key={l} onClick={()=>update(yearOf(t)+'-'+['01','04','07','10'][i]+'-15T'+(i===2?'23':'21')+':00')}>{l}</button>)}</div>
 <div className="luRow">{['Noc · 30 s','Rok · 60 s'].map((l,i)=><button key={l} aria-pressed={run===i+1} onClick={()=>{now(false);play(run===i+1?0:i+1)}}>{run===i+1?'Pauza':l}</button>)}</div>
 <Sky t={t} city={city} change={change} openMoon={()=>open(5)} initial={follow}/></>}
 {tab===3&&<Phases key={Math.floor(t/60000)} t={t}/>}
 {tab===4&&<Experiments t={t}/>}
 {tab===5&&<Atlas key={Math.floor(t/60000)} time={t}/>}
 <details><summary>{ui("Źródła i dokładność")}</summary><p>{ui("Nazwy pełni według Royal Museums Greenwich i The Old Farmer’s Almanac. Dane o Księżycu na podstawie NASA Science i USGS Gazetteer of Planetary Nomenclature. Obliczenia orientacyjne dla centrum miasta, w czasie polskim. Bez GPS.")}</p><pre>{credits}</pre></details>
 </section>
}
