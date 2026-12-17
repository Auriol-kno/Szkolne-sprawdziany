import {ui} from './i18n';
import {useEffect,useRef,useState} from 'react'
import {places} from '../content/luna'
import {rad,moon} from './core/luna'

type Tex={data:Uint8ClampedArray,w:number,h:number}
const cache=new Map<string,Promise<Tex>>()
function texture(name:string){
 if(!cache.has(name))cache.set(name,new Promise<Tex>((resolve,reject)=>{
  const im=new Image()
  im.onload=()=>{
   const c=document.createElement('canvas'),x=c.getContext('2d')!
   c.width=im.width;c.height=im.height;x.drawImage(im,0,0)
   resolve({data:x.getImageData(0,0,c.width,c.height).data,w:c.width,h:c.height})
  }
  im.onerror=reject;im.src='./luna/'+name+'.jpg'
 }))
 return cache.get(name)!
}
function sample(t:Tex,lon:number,lat:number){
 const i=Math.floor((lon/(2*Math.PI)+2.5)%1*t.w),j=Math.max(0,Math.min(t.h-1,Math.floor((.5-lat/Math.PI)*t.h)))
 return t.data[(j*t.w+i)*4]
}
// Inverse orthographic projection. Latitude is north-positive, longitude east-positive.
function draw(c:HTMLCanvasElement,t:Tex,lon:number,lat:number,z:number,angle:number,marker?:number[]){
 const ctx=c.getContext('2d')!,n=c.width,r=n*.47*z,img=ctx.createImageData(n,n)
 const sn=Math.sin(lat*rad),cs=Math.cos(lat*rad),sx=Math.sin(angle*rad),sz=-Math.cos(angle*rad)
 for(let j=0;j<n;j++){
  const y=(n/2-j)/r
  for(let i=0;i<n;i++){
   const x=(i-n/2)/r,h=1-x*x-y*y
   if(h<=0)continue
   const d=Math.sqrt(h),a=Math.asin(Math.max(-1,Math.min(1,y*cs+d*sn))),b=lon*rad+Math.atan2(x,d*cs-y*sn)
   const light=Math.max(0,x*sx+d*sz)
   const v=sample(t,b,a)*(.08+1.02*Math.pow(light,.35)),p=(j*n+i)*4
   img.data[p]=v;img.data[p+1]=v*1.02;img.data[p+2]=v*1.05+6;img.data[p+3]=255
  }
 }
 ctx.putImageData(img,0,0)
 if(marker){
  const [a,b]=[marker[0]*rad,(marker[1]-lon)*rad],u=Math.cos(a)*Math.cos(b)
  if(u*cs+Math.sin(a)*sn<=0)return
  ctx.beginPath();ctx.arc(n/2+r*Math.cos(a)*Math.sin(b),n/2-r*(Math.sin(a)*cs-u*sn),12,0,Math.PI*2)
  ctx.strokeStyle='#14223f';ctx.lineWidth=7;ctx.stroke();ctx.strokeStyle='#ffde71';ctx.lineWidth=4;ctx.stroke()
 }
}
// Terrain horizon from the sampled LRO elevation grid, with exaggerated relief.
function terrain(c:HTMLCanvasElement,t:Tex,lon:number,lat:number,heading:number){
 const g=c.getContext('2d')!,n=c.width
 g.clearRect(0,0,n,n)
 const a=lat*rad,b=lon*rad
 function height(l:number,q:number){
  const u=(q/(2*Math.PI)+2.5)%1*t.w-.5,v=Math.max(0,Math.min(t.h-1.001,(.5-l/Math.PI)*t.h-.5))
  const x=Math.floor(u),y=Math.floor(v)
  const line=(i:number)=>t.data[4*(i*t.w+(x+t.w)%t.w)]*(1-u+x)+t.data[4*(i*t.w+(x+1)%t.w)]*(u-x)
  return line(y)*(1-v+y)+line(y+1)*(v-y)
 }
 const start=height(a,b)
 g.fillStyle='#030614';g.fillRect(0,0,n,n)
 for(let k=0;k<110;k++){g.fillStyle=k%3?'#71809c':'#d9e8fc';g.fillRect((k*153+heading*5)%n,(k*k*53)%n,1.4,1.4)}
 const earth=Math.asin(Math.cos(a)*Math.cos(b)),az=Math.atan2(-Math.sin(b),-Math.sin(a)*Math.cos(b))/rad
 const dx=((az-heading+540)%360-180)
 if(earth>0&&Math.abs(dx)<50){
  const x=n*(.5+dx/95),y=n*(.49-earth*.61)
  g.fillStyle='#70a9ea';g.beginPath();g.arc(x,y,7,0,Math.PI*2);g.fill()
  g.fillStyle='white';g.fillRect(x-4,y-2,7,2);g.fillRect(x,y+2,5,1.5)
 }
 for(let i=0;i<n;i++){
  const bearing=(heading+(i/n-.5)*95)*rad
  let top=n
  for(let k=1;k<=124;k++){
   const d=k*.00125
   const l=Math.asin(Math.sin(a)*Math.cos(d)+Math.cos(a)*Math.sin(d)*Math.cos(bearing))
   const q=b+Math.atan2(Math.sin(bearing)*Math.sin(d)*Math.cos(a),Math.cos(d)-Math.sin(a)*Math.sin(l))
   const e=height(l,q)
   const y=Math.max(0,Math.floor(n*.49+n*(d*.5-(e-start-1.5)*.1/(1737*d)*2)))
   if(y<top){
    const val=Math.min(210,Math.max(32,117+(e-start)*2-k*.72))
    g.fillStyle='rgb('+val+','+val+','+(val+8)+')';g.fillRect(i,y,1,top-y);top=y
   }
  }
 }
 // Stylized foreground below the resolution of the orbital height map.
 let seed=127
 const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647}
 for(let k=0;k<4;k++){
  g.beginPath();g.moveTo(0,n)
  for(let x=0;x<=n;x+=2)g.lineTo(x,n*(.57+k*.092)+Math.sin(x*.012+k*3+heading*rad)*19+rnd()*3)
  g.lineTo(n,n);g.fillStyle=['#595b68','#797a84','#525461','#3a3b46'][k];g.fill()
 }
 for(let k=0;k<2700;k++){
  const x=(rnd()*n+heading/360*n)%n,y=n*(.63+rnd()*.37),r=(y/n-.59)*Math.pow(rnd(),8)*12+.3
  g.fillStyle='#13131f91';g.fillRect(x,y,3*r,r*.55);g.fillStyle='#d5d4ce99';g.fillRect(x,y-r*.6,r,r*.75)
 }
}
export function Globe({lon=0,lat=0,zoom=1,angle=180,marker,surface=false,heading=0,move,small=false}:any){
 const ref=useRef<HTMLCanvasElement|null>(null),drag=useRef<number[]|null>(null)
 const [fail,setFail]=useState(false)
 useEffect(()=>{
  let live=true
  const id=requestAnimationFrame(()=>texture(surface?'heights':'moon').then(t=>{
   const c=ref.current;if(!live||!c)return
   if(surface)terrain(c,t,lon,lat,heading);else draw(c,t,lon,lat,zoom,angle,marker)
  }).catch(()=>{if(live)setFail(true)}))
  return ()=>{live=false;cancelAnimationFrame(id)}
 },[lon,lat,zoom,angle,marker?.join(),surface,heading])
 if(fail)return <p>{ui("Nie udało się odczytać mapy Księżyca.")}</p>
 const n=small?230:500
 return <canvas aria-label={surface?'Model krajobrazu':'Model Księżyca'} className="luGlobe" width={n} height={n} ref={ref} style={{touchAction:move?'none':'auto'}}
 onPointerDown={(e:any)=>{if(move){drag.current=[e.clientX,e.clientY,lon,lat];e.target.setPointerCapture(e.pointerId)}}}
 onPointerMove={(e:any)=>{const a=drag.current;if(a&&move)move(a[2]+(a[0]-e.clientX)*.55/zoom,Math.min(90,Math.max(-90,a[3]+(e.clientY-a[1])*.55/zoom)))}}
 onLostPointerCapture={()=>drag.current=null}/>
}
export function Atlas({time}:{time:number}){
 const {a,lib}=moon(time)
 const [sel,select]=useState(-1),[z,zoom]=useState(1),[surface,setSurface]=useState(false),[bearing,turn]=useState(0)
 const [[lon,lat],set]=useState([lib.elon,lib.elat])
 const p=places[sel]
 const [light,illuminate]=useState(true)
 function fly(i:number){
  select(i);setSurface(false);illuminate(false);zoom(i<0?1:3)
  set(i<0?[i===-2?180:lib.elon,i===-2?0:lib.elat]:[places[i][2],places[i][1]])
 }
 const [guess,answer]=useState('')
 function choose(i:number){fly(i);answer('')}
 return <>
 <h2>{ui("Atlas Księżyca")}</h2>
 <select aria-label={ui("Miejsce na Księżycu")} value={sel} onChange={(e:any)=>choose(+e.target.value)}>
 <option value="-1">{ui("Strona widoczna z Ziemi")}</option><option value="-2">{ui("Odwrotna strona")}</option>
 {places.map(([name,,,group],i)=><option key={i} value={i}>{group} · {name}</option>)}</select>
 <div className="luSpace"><Globe key={sel} lon={lon} lat={lat} zoom={z} marker={p?.slice(1,3)} angle={light?a:180}
 surface={surface} heading={bearing} move={surface?undefined:(x:number,y:number)=>{illuminate(false);set([x,y])}}/></div>
 {surface?<><label>{ui("Obrót panoramy ·")} {bearing}°<input type="range" min="0" max="360" value={bearing} onChange={(e:any)=>turn(+e.target.value)}/></label>
 <p>{ui("Symulacja widoku z powierzchni. Profil gór z mapy wysokości NASA, rzeźba wyolbrzymiona. Pierwszy plan i gwiazdy są ilustracją.")}</p></>:<>
 <label>{ui("Przesuwaj glob palcem · powiększenie ×")}{z}<input type="range" min="1" max="9" value={z} onChange={(e:any)=>zoom(+e.target.value)}/></label>
 <div className="luRow"><button onClick={()=>{choose(-1);illuminate(true)}}>{ui("Faza dnia")}</button><button onClick={()=>choose(-2)}>{ui("Druga strona")}</button></div>
 <small>{light?'Faza dla wybranej daty · północ u góry':'Oświetlenie atlasowe · północ u góry'}</small></>}
 {p&&<article><h3>{p[0]}</h3><small>{Math.abs(p[1])}° {p[1]<0?'S':'N'} · {Math.abs(p[2])}° {p[2]<0?'W':'E'}</small><p>{p[4]}</p>
 <button onClick={()=>{set([p[2],p[1]]);setSurface(!surface)}}>{surface?'Wróć na orbitę':'Zejdź na powierzchnię'}</button>
 <p>{ui("Zadanie · Czy to miejsce leży na półkuli północnej?")}</p>{['Tak','Nie'].map((x,i)=><button key={x} onClick={()=>answer((p[1]>0)===(i===0)?'Brawo! N oznacza północ, S południe.':'Sprawdź literę przy szerokości.')}>{x}</button>)} <span role="status">{guess}</span></article>}
 <details><summary>{ui("Wielkość w porównaniu z Ziemią")}</summary><svg viewBox="0 0 300 160"><circle fill="#498fc2" cx="85" cy="80" r="77"/><circle fill="#c1c9d6" cx="232" cy="80" r="21"/></svg>{ui("Średnice w skali · Ziemia 12 742 km, Księżyc 3475 km. Odległość skrócona.")}</details>
 </>
}
