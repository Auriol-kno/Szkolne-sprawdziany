import {ui} from './i18n';
import {useEffect,useState} from 'react'
import {Globe} from './moonGlobe'
import {day,moon,phaseNames,phaseTips,phaseIndex,rad} from './core/luna'
import {phenomena} from '../content/luna'
export function Phases({t}:{t:number}){
 const [a,set]=useState(moon(t).a),[run,start]=useState(0)
 useEffect(()=>{
  if(!run)return
  const begin=performance.now(),angle=a
  const timer=setInterval(()=>{
   const f=Math.min(1,(performance.now()-begin)/(run===1?30000:120000))
   set((angle+360*f*(run===1?1:365.24/29.53))%360)
   if(f===1)start(0)
  },85)
  return ()=>clearInterval(timer)
 },[run])
 const p=phaseIndex(a)
 function change(n:number){start(0);set(n)}
 return <><h2>{phaseNames[p]}</h2><p>{phaseTips[p]} {ui("Oświetlenie")} {Math.round(50-50*Math.cos(a*rad))}%.</p>
 <div className="luRow"><svg viewBox="0 0 220 220" aria-label={ui("Orbita widziana znad bieguna północnego")}>
 <circle cx="110" cy="110" r="77" fill="none" stroke="#709ab6" strokeDasharray="3 5"/>
 <circle cx="110" cy="110" r="21" fill="#418ec4"/><path d="M110 89a21 21 0 0 0 0 42" fill="#142754"/>
 <circle cx={110+77*Math.cos(rad*a)} cy={110-77*Math.sin(rad*a)} r="11" fill="#f3e7d2"/>
 <path transform={'translate('+(110+77*Math.cos(rad*a))+' '+(110-77*Math.sin(rad*a))+')'} d="M0 -11a11 11 0 0 0 0 22" fill="#59627e"/>
 <circle cx="248" cy="110" r="40" fill="#ffce71"/><text x="146" y="12" fontSize="12" fill="#ffe2a3">{ui("← Słońce")}</text></svg>
 <Globe small angle={a}/></div>
 <label>{ui("Przesuń Księżyc po orbicie · dzień")} {(a*29.53/360).toFixed(1)} {ui("od nowiu")}<input type="range" min="0" max="359" value={a} onChange={(e:any)=>change(+e.target.value)}/></label>
 <div className="luRow"><button aria-pressed={run===1} onClick={()=>start(run===1?0:1)}>{ui("Cykl · 30 s")}</button><button aria-pressed={run===2} onClick={()=>start(run===2?0:2)}>{ui("Rok · 2 min")}</button><button onClick={()=>start(0)}>{ui("Pauza")}</button></div>
 <div className="luGrid">{phaseNames.map((x,i)=><button key={x} aria-pressed={p===i} onClick={()=>change(i*45)}>{x}</button>)}</div>
 <article><h3>{ui("Dlaczego zmienia kształt?")}</h3>{ui("Odbija światło Słońca. Z Ziemi widzimy różne części oświetlonej połowy. Cień Ziemi pada na Księżyc tylko podczas zaćmienia. Za dnia też możemy dostrzec Księżyc, gdy jest nad horyzontem i dostatecznie wyróżnia się na tle nieba.")}</article>
 <small>{ui("Model względem kierunku Słońca, bez skali. Cykl faz to średnio 29,53 dnia. Obieg względem gwiazd trwa 27,32 dnia. Różnica wynika z ruchu Ziemi wokół Słońca.")}</small></>
}
export function Experiments({t}:{t:number}){
 const [i,choose]=useState(0),[x,set]=useState(0),[run,play]=useState(false)
 useEffect(()=>{
  if(!run)return
  const timer=setInterval(()=>set(v=>v>=100?0:v+1),65)
  return ()=>clearInterval(timer)
 },[run])
 const k=x/100,r=356500+50500*(i===3?k:1-k),lib=moon(t+day*29*k).lib
 return <><select aria-label={ui("Zjawisko")} value={i} onChange={(e:any)=>{choose(+e.target.value);play(false);set(0)}}>{phenomena.map(([name],j)=><option key={name} value={j}>{j+1}. {name}</option>)}</select>
 <p>{phenomena[i][1]}</p>
 <div className="luSpace">{i===8?<Globe small lon={lib.elon} lat={lib.elat}/>:<svg viewBox="0 0 320 210" fill="#ffdfaa">
 {i===0&&<>{Array.from({length:31},(_,j)=><g key={j} transform={'translate('+(26+j%7*44)+' '+(21+Math.floor(j/7)*41)+')'}><circle r="18" fill={j===Math.floor(k*10)||j===Math.floor(k*10+29.53)?'#81deff':'#273957'}/><text textAnchor="middle" y="5" fill="#fff">{j+1}</text></g>)}</>}
 {i===1&&<><circle cx="160" cy="105" r="82" fill="#4a1723"/><circle cx={30+130*k} cy="105" r="30" fill={'rgb(255,'+(242-167*k)+','+(221-179*k)+')'}/></>}
 {(i===2||i===3)&&<><circle cx="78" cy="100" r="59" fill="#b5c3de"/><circle cx="235" cy="100" r={59*384400/r}/><text x="35" y="192">{ui("384 400 km")}</text><text x="190" y="192">{Math.round(r)} km</text></>}
 {i===4&&<><circle cx="160" cy="105" r="76"/><circle cx="141" cy="101" r="72" fill={'rgb('+(6+82*k)+','+(12+88*k)+','+(30+90*k)+')'}/></>}
 {i===5&&<><circle cx="160" cy="105" r="47" fill="#ffbf3e"/><circle cx={45+220*k} cy="105" r="48" stroke="#8292a5" fill="#060915"/></>}
 {i===6&&<><path d="M85 65L320 90V120L85 145Z" fill="#46162c"/><circle cx="85" cy="105" r="40" fill="#578fce"/><circle cx="241" cy={20+170*k} r="14" fill={Math.abs(x-50)<10?'#cc5033':'#eee'}/><text x="6" y="28">{ui("Słońce →")}</text></>}
 {i===7&&<g transform={'rotate('+x*3.6+' 160 105)'}><ellipse cx="160" cy="105" rx="72" ry="51" fill="#7cf0ff"/><circle cx="160" cy="105" r="48" fill="#24539a"/><circle cx="251" cy="105" r="12"/></g>}
 {i===9&&<><circle cx="166" cy={143-k*110} r="24"/>{Array.from({length:20},(_,j)=><rect key={j} x={j*16} y={j===10?173:159+j*17%39} width="15" height="60" fill="#4f7298"/>)}</>}
 </svg>}</div>
 <label>{ui("Przebieg doświadczenia")}<input type="range" min="0" max="100" value={x} onChange={(e:any)=>{play(false);set(+e.target.value)}}/></label>
 <div className="luRow"><button onClick={()=>play(!run)}>{run?'Pauza':'Animacja ▷'}</button><button onClick={()=>{choose((i+1)%10);set(0);play(false)}}>{ui("Kolejne →")}</button></div><small>{ui("Schemat edukacyjny. Proporcje i kolory są umowne.")}</small></>
}
