import {ui} from './i18n';
import {useState,useRef,useEffect,useMemo} from 'react'
import {Rotation_EQJ_HOR, Body, Illumination} from 'astronomy-engine'
import {lines,points} from '../content/night'
import {rad,position,site,hour,day,direction,stamp,polish} from './core/luna'

const groups:Record<string,string>={And:'Andromeda',Aql:'Orzeł',Ari:'Baran',Aur:'Woźnica',Boo:'Wolarz',CMa:'Wielki Pies',Cas:'Kasjopeja',Cep:'Cefeusz',Cet:'Wieloryb',CrB:'Korona Północna',Cyg:'Łabędź',Del:'Delfin',Dra:'Smok',Gem:'Bliźnięta',Her:'Herkules',Leo:'Lew',Lyr:'Lutnia',Ori:'Orion',Peg:'Pegaz',Per:'Perseusz',Psc:'Ryby',Sge:'Strzała',Tau:'Byk',UMa:'Wielka Niedźwiedzica',UMi:'Mała Niedźwiedzica',Vir:'Panna'}
const stars:[string,number,number,number,string][]=[
 ['Polarna',37.955,89.264,1.98,'UMi'],['Syriusz',101.287,-16.716,-1.46,'CMa'],['Wega',279.235,38.784,.03,'Lyr'],['Arktur',213.915,19.182,-.05,'Boo'],['Kapella',79.172,45.998,.08,'Aur'],['Rigel',78.634,-8.202,.13,'Ori'],['Betelgeza',88.793,7.407,.5,'Ori'],['Altair',297.696,8.868,.77,'Aql'],['Deneb',310.358,45.28,1.25,'Cyg'],['Aldebaran',68.98,16.51,.85,'Tau'],['Spika',201.298,-11.16,.98,'Vir'],['Regulus',152.093,11.967,1.35,'Leo'],['Dubhe',165.932,61.751,1.79,'UMa'],['Merak',165.46,56.38,2.37,'UMa'],['Plejady',56.75,24.12,1.6,'Tau'],['Galaktyka Andromedy',10.685,41.269,3.44,'And'],['Mgławica Oriona',83.82,-5.39,4,'Ori']
]
const planets:[string,Body][]=[['Księżyc',Body.Moon],['Merkury',Body.Mercury],['Wenus',Body.Venus],['Mars',Body.Mars],['Jowisz',Body.Jupiter],['Saturn',Body.Saturn]]
export function project(t:number,city:string){
 const m=Rotation_EQJ_HOR(new Date(t),site(city)).rot
 return (ra:number,dec:number)=>{
  const d=dec*rad,r=ra*rad,x=Math.cos(d)*Math.cos(r),y=Math.cos(d)*Math.sin(r),z=Math.sin(d)
  const dot=(i:number)=>m[0][i]*x+m[1][i]*y+m[2][i]*z
  return {azimuth:(360-Math.atan2(dot(1),dot(0))/rad)%360,altitude:Math.asin(Math.min(1,Math.max(-1,dot(2))))/rad}
 }
}
type Point={azimuth:number,altitude:number}
const xy=(p:Point)=>{const r=275*(1-p.altitude/90);return [300-r*Math.sin(p.azimuth*rad),300-r*Math.cos(p.azimuth*rad)]}
export function Sky({t,city,change,openMoon,initial}:{initial:boolean,t:number,city:string,change:(t:number)=>void,openMoon:()=>void}){
 const ref=useRef<HTMLCanvasElement|null>(null)
 const [chosen,pick]=useState(initial?'Księżyc':''),[group,focus]=useState(initial?'':'UMa'),[all,toggle]=useState(true),[zoom,setZoom]=useState(1),[rot,rotate]=useState(0)
 const [lesson,guide]=useState(false),[step,advance]=useState(0),[msg,notify]=useState('')
 const [dark,setDark]=useState(false),[red,setRed]=useState(false),[trail,traces]=useState(false)
 const drag=useRef<number[]|null>(null)
 const view=useMemo(()=>{
  const at=project(t,city),o=site(city)
  const objs=[...stars.map(([name,r,d,mag,g])=>({name,...at(r,d),mag,g})),...planets.map(([name,b])=>({name,...position(t,o,b),mag:Illumination(b,new Date(t)).mag,g:''}))]
  return {at,objs,sun:position(t,o,Body.Sun).altitude}
 },[t,city])
 const obj=view.objs.find(x=>x.name===chosen)
 const arc=(lines[group]||[]).flat().map(pt=>view.at(pt[0],pt[1])).filter(p=>p.altitude>=0)
 const center=arc.length?arc.map(xy).reduce((a,p)=>[a[0]+p[0]/arc.length,a[1]+p[1]/arc.length],[0,0]):[300,300]
 const [cx,cy]=zoom===1?[300,300]:obj&&obj.altitude>=0?xy(obj):center
 useEffect(()=>{
  const g=ref.current!.getContext('2d')!
  g.clearRect(0,0,600,600)
  const shade=g.createRadialGradient(300,300,0,300,300,275)
  shade.addColorStop(0,'#03081b');shade.addColorStop(1,dark?'#111c42':'#364667')
  g.beginPath();g.arc(300,300,275,0,7);g.fillStyle=shade;g.fill()
  g.save();g.clip()
  for(const r of [92,183,274]){g.beginPath();g.arc(300,300,r,0,7);g.strokeStyle='#b5e3ff35';g.stroke()}
  const dot=(p:Point,r:number,c:string)=>{
   if(p.altitude<0)return
   const [x,y]=xy(p);g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()
  }
  if(trail)for(let k=1;k<=36;k++){
   const past=project(t-k*hour/9,city)
   for(const [r,d,m] of points)if(m<2.8)dot(past(r,d),1.2,'#9ccbea75')
  }
  for(const [id,path] of Object.entries(lines)){
   if(id!==group&&!all)continue
   g.strokeStyle=id===group?'#ffe394':'#83d8f070';g.lineWidth=id===group?2.6:1
   for(const part of path){
    g.beginPath()
    let last:Point|null=null
    for(const [r,d] of part){
     const p=view.at(r,d),[x,y]=xy(p)
     if(last&&(last.altitude>=0||p.altitude>=0))g.lineTo(x,y);else g.moveTo(x,y)
     last=p
    }
    g.stroke()
   }
  }
  for(const [r,d,m,b] of points)if(dark||m<=3.7)dot(view.at(r,d),Math.max(.7,3.55-m*.55),b>1?'#ffcd97':b<.15?'#b9dfff':'#fffefa')
  for(const p of view.objs){
   if(p.altitude<0)continue
   if(!p.g)dot(p,p.name==='Księżyc'?8:4,'#ffde87')
   if(p===obj||(!obj&&p.g===group)){
    const [x,y]=xy(p)
    const ty=p.name==='Merak'?y+20:p.name==='Dubhe'?y-13:y+5
    g.lineWidth=2;g.strokeStyle='#68ffec';g.beginPath();g.arc(x,y,12,0,7);g.stroke()
    g.font='bold 17px system-ui';g.fillStyle='white';g.textAlign=x>330?'right':'left'
    g.strokeStyle='#091529';g.lineWidth=4;g.strokeText(p.name,x+(x>330?-14:14),ty);g.fillText(p.name,x+(x>330?-14:14),ty)
   }
  }
  if(lesson&&step>=2){
   const path=['Merak','Dubhe','Polarna'].map(n=>xy(view.objs.find(v=>v.name===n)!))
   g.beginPath();g.moveTo(path[0][0],path[0][1]);g.lineTo(path[1][0],path[1][1]);g.lineTo(path[2][0],path[2][1])
   g.setLineDash([6,5]);g.lineWidth=2;g.strokeStyle='#ffcb65';g.stroke()
  }
  g.restore();g.textAlign='center';g.fillStyle='#beeeff';g.font='bold 21px system-ui'
  for(const [i,l] of ['N','E','S','W'].entries())g.fillText(l,300-289*Math.sin(i*Math.PI/2),308-289*Math.cos(i*Math.PI/2))
 },[view,all,group,obj,dark,trail,lesson,step])
 const order=view.objs.slice().sort((a,b)=>a.mag-b.mag)
 function track(name:string){
  if(lesson&&step<3){
   if(name!==['Merak','Dubhe','Polarna'][step]){notify('Spróbuj jeszcze raz. Szukaj gwiazdy na północy.');return}
   advance(step+1);notify(step===2?'Brawo! Gwiazda Polarna wskazuje północ.':'Dobrze!');return
  }
  const o=view.objs.find(v=>v.name===name)
  pick(name);if(o)focus(o.g||'');rotate(0);setZoom(o&&o.altitude>=0?1.8:1)
 }
 function find(){
  for(let i=1;i<=370;i++){
   const u=polish(stamp(t+i*day).slice(0,10)+'T22:00'),at=project(u,city)
   const star=stars.find(v=>v[0]===chosen)
   const h=star?at(star[1],star[2]).altitude:obj?position(u,site(city),planets.find(v=>v[0]===chosen)![1]).altitude:Math.min(...lines[group][0].map(([r,d])=>at(r,d).altitude))
   if(h>7&&position(u,site(city),Body.Sun).altitude< -5){change(u);return}
  }
  alert('Nie znaleziono odpowiedniego wieczoru o 22. Spróbuj innej godziny.')
 }
 return <>
 {lesson&&<article><b>{['1 · Wskaż Meraka','2 · Teraz wskaż Dubhe','3 · Przedłuż linię około pięć razy od Dubhe. Wybierz Polarną.','Północ odnaleziona!'][step]}</b>
 <p role="status">{msg}</p>
 <div className="luRow">{['Dubhe','Polarna','Merak'].map(x=><button key={x} onClick={()=>track(x)}>{x}</button>)}</div>
 <button onClick={()=>guide(false)}>{ui("Zamknij ćwiczenie")}</button></article>}
 <div className="luRow"><select aria-label={ui("Gwiazdozbiór")} value={group} onChange={(e:any)=>{pick('');focus(e.target.value);guide(false);rotate(0);setZoom(1.4)}}>
 <option value="" disabled>{ui("Gwiazdozbiór")}</option>{Object.entries(groups).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
 <select aria-label={ui("Jasny obiekt")} value={chosen} onChange={(e:any)=>track(e.target.value)}><option value="" disabled>{ui("Jasny obiekt")}</option>
 {order.map(o=><option key={o.name} value={o.name}>{o.altitude>=0?'↑':'↓'} {o.name}</option>)}</select></div>
 <div className="luSpace" style={{filter:red?'grayscale(1) sepia(1) saturate(8) hue-rotate(320deg)':'none'}}>
 <canvas aria-label={ui("Mapa nieba. Północ u góry przy obrocie 0°.")} width="600" height="600" ref={ref} style={{touchAction:'none',transform:'rotate('+rot+'deg) scale('+zoom+') translate('+(300-cx)/6+'%, '+(300-cy)/6+'%)'}}
 onPointerDown={(e:any)=>{drag.current=[e.clientX,rot];e.target.setPointerCapture(e.pointerId)}}
 onPointerMove={(e:any)=>{if(drag.current)rotate(drag.current[1]+(e.clientX-drag.current[0])*.65)}}
 onLostPointerCapture={()=>drag.current=null}
 onClick={(e:any)=>{if(rot||zoom!==1)return;const b=e.target.getBoundingClientRect();const dist=(p:Point)=>{const [x,y]=xy(p);return Math.hypot((e.clientX-b.left)*600/b.width-x,(e.clientY-b.top)*600/b.height-y)};const hit=order.slice().sort((a,b)=>dist(a)-dist(b)).find(p=>{const [x,y]=xy(p);return p.altitude>=0&&Math.hypot((e.clientX-b.left)*600/b.width-x,(e.clientY-b.top)*600/b.height-y)<18});if(hit)track(hit.name)}}/></div>
 <div className="luRow"><button onClick={()=>{rotate(0);setZoom(1)}}>{ui("Całe niebo")}</button><button onClick={()=>setZoom(Math.min(3,zoom+.4))}>＋</button><button onClick={()=>setZoom(Math.max(1,zoom-.4))}>−</button></div>
 <article><h3>{chosen||groups[group]}</h3>
 {obj?<p>{obj.altitude<0?'Pod horyzontem':direction(obj.azimuth)+' · '+obj.altitude.toFixed(1)+'° nad horyzontem'} · {obj.mag.toFixed(1)} mag {obj.g&&'· '+groups[obj.g]}</p>:<p>{arc.length?'Złote linie pokazują widoczną część wzoru.':'Wzór jest pod horyzontem.'}</p>}
 {view.sun> -6&&<p>{ui("Jasne niebo. Mapa pokazuje także gwiazdy ukryte w blasku dnia.")}</p>}
 {chosen==='Księżyc'&&<button onClick={openMoon}>{ui("Zbliż się do Księżyca")}</button>}
 <button onClick={find}>{ui("Szukaj wieczorem o 22")}</button></article>
 <div className="luRow">{[[all,toggle,'Wszystkie linie'],[dark,setDark,'Poza miastem'],[red,setRed,'Czerwone światło'],[trail,traces,'Ślady 4 h']].map(([v,f,l]:any)=><button key={l} aria-pressed={v} onClick={()=>f(!v)}>{l}</button>)}</div>
 <button onClick={(e:any)=>{pick('');focus('UMa');toggle(false);setZoom(1);rotate(0);advance(0);notify('');guide(true);e.target.closest('.luna').querySelector('.luSpace').scrollIntoView({block:'center'})}}>{ui("Ćwiczenie · znajdź północ")}</button>
 <details><summary>{ui("Jak odczytać mapę?")}</summary><p>{ui("Trzymaj telefon nad głową jak sklepienie. Obróć mapę palcem, by litera N wskazywała północ. Środek to zenit, brzeg to horyzont. E to wschód, W zachód. Im mniejsza liczba mag, tym jaśniejszy obiekt.")}</p>
 <p>{ui("Wielki Wóz to część Wielkiej Niedźwiedzicy. Przedłuż linię od Meraka przez Dubhe o pięć takich odcinków. Trafisz blisko Polarnej. Latem połącz Wegę, Deneba i Altaira. Zimą szukaj trzech gwiazd pasa Oriona.")}</p>
 <p>{ui("Orientacyjna mapa geometryczna, bez pogody i przeszkód terenowych. Kolory i wielkości są umowne. Strzałka w górę oznacza położenie nad horyzontem. Dla gwiazd pomijamy refrakcję i ruch własny.")}</p></details></>
}
