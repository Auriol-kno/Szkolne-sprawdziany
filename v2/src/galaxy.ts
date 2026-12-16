import {themes} from './core/atlas'
import {colors,icons,type Jewel} from './core/crystals'
import type {Point} from './core/growth'

type Context=CanvasRenderingContext2D
type View=Point&{z:number}
const tau=2*Math.PI
const clamp=(x:number,a:number,b:number)=>Math.max(a,Math.min(x,b))
const storageKey='level4-map-view-v1'
function dot(c:Context,x:number,y:number,r:number,color:string){
 c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
}
function glow(c:Context,x:number,y:number,r:number,color:string){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
// Background is painted only when the viewport changes.
export function universe(el:HTMLCanvasElement,w:number,h:number,d:number){
 el.width=Math.round(w*d);el.height=Math.round(h*d)
 const c=el.getContext('2d')!
 c.scale(d,d);c.fillStyle='#080d29';c.fillRect(0,0,w,h)
 let seed=910
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 glow(c,w*.1,h*.22,w*.94,'#423bbe89')
 glow(c,w*.87,h*.87,w*.8,'#762fc9a0')
 for(let i=0;i<480;i++){
  const u=random(),x=w*u,y=h*(.89-.24*u+.055*Math.sin(u*8)+.24*(random()+random()-1))
  glow(c,x,y,4+random()*w*.18,i%3?'#6e75ff0e':'#ff73e515')
 }
 for(let i=0;i<1250;i++){
  const x=random()*w,y=random()*h
  dot(c,x,y,random()*.85,'#dbe6ff'+(36+Math.floor(random()*206)).toString(16))
  if(i%71===0){glow(c,x,y,10,'#9ccfffaa');c.fillStyle='#fff';c.fillRect(x-3,y-.35,6,.7);c.fillRect(x-.35,y-4,.7,8)}
 }
}
function crystal(c:Context,x:number,y:number,r:number,n:Jewel,active:boolean){
 const color=active?'#51faff':n.locked?'#8391bd':colors[n.b]
 const vertex=(i:number,k:number)=>[x+r*k*Math.sin(i*tau/6),y-r*k*Math.cos(i*tau/6)] as const
 const polygon=(points:ReadonlyArray<readonly[number,number]>,fill:string|CanvasGradient)=>{
  c.beginPath();for(const p of points)c.lineTo(...p);c.closePath();c.fillStyle=fill;c.fill()
 }
 const vs=Array.from({length:6},(_,i)=>vertex(i,1))
 if(!n.locked)glow(c,x,y,r*1.52,color+(active?'bb':'60'))
 const g=c.createLinearGradient(x-r,y-r,x+r,y+r)
 g.addColorStop(0,color);g.addColorStop(.38,'#272145');g.addColorStop(.72,'#141839');g.addColorStop(1,color)
 polygon(vs,g);c.strokeStyle=color;c.lineWidth=active?2:1.2;c.stroke()
 for(let i=0;i<6;i++){
  const a=vertex(i,.75),b=vertex(i+1,.75)
  polygon([vs[i],a,b],color+['b0','42','82','54','94','55'][i])
  polygon([vs[i],vs[(i+1)%6],b],i%2?'#ffffff59':color+'47')
  polygon([a,b,[x,y]],i%2?'#ffffff0d':'#00000012')
 }
 if(!n.locked){const [u,v]=vs[0];glow(c,u,v,10,color);dot(c,u,v,1.8,'white')}
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff'
 if(!n.t){
  c.font='bold '+r*.58+'px Georgia';c.fillText(icons[n.b],x,y-r*.18)
 }
 if(r>29){
  const lines:string[]=[]
  for(const word of n.title.split(' ')){
   const i=lines.length-1
   if(i>=0&&(lines[i]+' '+word).length<=12)lines[i]+=' '+word
   else lines.push(word)
  }
  const size=clamp(r*.29,11,18)
  c.font='bold '+size+'px system-ui'
  lines.forEach((s,i)=>c.fillText(s,x,y+(n.t?0:r*.32)+(i-(lines.length-1)/2)*size*1.03,r*1.37))
 }
 if(n.done||n.locked){
  dot(c,x+r*.57,y-r*.58,9,n.done?color:'#363d63')
  c.fillStyle=n.done?'#10142d':'white';c.font='bold 13px system-ui';c.fillText(n.done?'✓':'–',x+r*.57,y-r*.58)
 }
}

export function mountMap(el:HTMLCanvasElement,bg:HTMLCanvasElement,nodes:Jewel[],initial:Jewel|undefined,automatic:boolean,select:(n:Jewel)=>void,open:(n:Jewel)=>void){
 const c=el.getContext('2d')!,motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
 let w=1,h=1,d=1,raf=0,active=initial,v:View={x:0,y:0,z:1}
 const extent=Math.max(1500,...nodes.map(n=>Math.max(Math.abs(n.x),Math.abs(n.y))+150))
 const fit=()=>Math.min(w,h)/(extent*2)
 const target=(n:Jewel)=>({x:n.x,y:n.y,z:clamp(w/508,.55,.95)})
 const constrain=(p:View)=>({x:clamp(p.x,-extent,extent),y:clamp(p.y,-extent,extent),z:clamp(p.z,fit(),1.42)})
 let timer=0,litUntil=0,started=0
 function persist(){
  try{localStorage.setItem(storageKey,JSON.stringify({...v,id:active?.id}))}catch{}
 }
 function later(){clearTimeout(timer);timer=window.setTimeout(persist,250)}
 function resize(){
  const first=w===1
  w=el.clientWidth;h=el.clientHeight
  if(!w||!h){w=1;return}
  d=Math.min(2,window.devicePixelRatio||1)
  el.width=Math.round(w*d);el.height=Math.round(h*d)
  universe(bg,w,h,d);c.setTransform(d,0,0,d,0,0)
  if(first){
   v=initial?target(initial):{x:0,y:0,z:fit()}
   if(initial?.b==='math'&&initial.t?.chapter===1&&initial.t.i<3&&!automatic)
    v={x:0,y:initial.y+22,z:Math.min(w/505,h/568)}
   try{
    const old=JSON.parse(localStorage.getItem(storageKey)||'null')
    if(old&&[old.x,old.y,old.z].every(Number.isFinite)){
     const found=nodes.find(n=>n.id===old.id)
     if(found||!old.id){v=constrain(old);if(found&&!automatic){active=found;select(found)}}
    }
   }catch{}
   if(automatic&&initial)fly(target(initial))
   else pulse()
  }else v=constrain(v)
  schedule()
 }
 let tween:{start:number,a:View,b:View}|undefined
 let vx=0,vy=0,last=0
 function stop(){vx=vy=0;tween=undefined;litUntil=0}
 function pulse(){started=performance.now();litUntil=motion?started+1800:0;schedule()}
 function fly(b:View){
  stop()
  if(motion)tween={a:v,b:constrain(b),start:performance.now()}
  else v=constrain(b)
  pulse();later()
 }
 function focus(n:Jewel){active=n;select(n);fly(target(n))}
 function all(){fly({x:0,y:0,z:fit()})}
 function zoom(f:number,x=0,y=0){
  const z=clamp((tween?.b.z??v.z)*f,fit(),1.42)
  fly({x:v.x+x*(1/v.z-1/z),y:v.y+y*(1/v.z-1/z),z})
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(draw)}
 function draw(now:number){
  raf=0
  if(tween){
   const {start,a,b}=tween,t=clamp((now-start)/440,0,1),k=1-(1-t)**3
   v={x:a.x+k*(b.x-a.x),y:a.y+k*(b.y-a.y),z:a.z*(b.z/a.z)**k}
   if(t===1){tween=undefined;later()}
  }
  if(!pointers.size&&Math.abs(vx)+Math.abs(vy)>.02){
   const dt=clamp(now-last,0,34);last=now
   v=constrain({x:v.x-vx*dt/v.z,y:v.y-vy*dt/v.z,z:v.z})
   vx*=Math.exp(-dt/180);vy*=Math.exp(-dt/180);later()
  }else if(!pointers.size)vx=vy=0
  if(tween||(!pointers.size&&(vx||vy))||now<litUntil)schedule()
  const z=v.z,ox=w/2-v.x*z,oy=h/2-v.y*z
  c.clearRect(0,0,w,h)
  const detail=z>.30
  const shown:Jewel[]=[]
  for(const n of nodes){
   const x=ox+n.x*z,y=oy+n.y*z,r=115*z+10
   if(x>=-r&&x<=w+r&&y>=-r&&y<=h+r)shown.push(n)
   for(const p of n.parents){
    let u=ox+p.x*z,l=oy+p.y*z
    if(Math.max(x,u)<0||Math.min(x,u)>w||Math.max(y,l)<0||Math.min(y,l)>h)continue
    const light=active===n&&now<litUntil
    const k=light?clamp((now-started)/600,0,1):1
    c.beginPath();c.moveTo(u,l);const endX=u+(x-u)*k,endY=l+(y-l)*k
    if(detail&&Math.abs(x-u)<320&&Math.abs(y-l)<320){
     const mx=(u+endX)/2,my=(l+endY)/2
     if(Math.abs(x-u)>Math.abs(y-l))c.bezierCurveTo(mx,l,mx,endY,endX,endY)
     else c.bezierCurveTo(u,my,endX,my,endX,endY)
    }else c.lineTo(endX,endY)
    const color=colors[n.b]
    if(detail&&!n.locked){c.strokeStyle=color+'29';c.lineWidth=6;c.stroke()}
    c.strokeStyle=n.locked?'#818cca70':color+(detail?'ed':'92');c.lineWidth=detail?1.7:.8;c.stroke()
   }
  }
  for(const n of shown){
   const x=ox+n.x*z,y=oy+n.y*z,chosen=n===active
   const r=(n.t?n.done?54:72:96)*z
   if(chosen&&now<litUntil)glow(c,x,y,Math.max(20,r*(1.55+.25*Math.sin((now-started)/130))),'#50faff99')
   if(r>20)crystal(c,x,y,r,n,chosen)
   else{
    const size=clamp(r*.36,1.45,7)
    if(z>.085||chosen)glow(c,x,y,size*3,colors[n.b]+'a0')
    dot(c,x,y,size,chosen?'#fff':n.locked?'#747897':colors[n.b])
   }
  }
  if(z<.26){
   c.textAlign='center';c.textBaseline='middle';c.font='bold 11px system-ui'
   const far=new Map<string,Jewel>()
   for(const n of shown){
    const was=far.get(n.b)
    if(!was||n.x*n.x+n.y*n.y>was.x*was.x+was.y*was.y)far.set(n.b,n)
   }
   const labels:Point[]=[]
   for(const n of far.values()){
    const x=clamp(ox+n.x*z,44,w-44),y=oy+n.y*z+(n.y>0?16:-16)
    if(y<12||y>h-15||labels.some(p=>Math.abs(p.x-x)<85&&Math.abs(p.y-y)<22))continue
    labels.push({x,y});c.strokeStyle='#080d29';c.lineWidth=4
    c.fillStyle=colors[n.b];c.strokeText(themes[n.b].name,x,y);c.fillText(themes[n.b].name,x,y)
   }
  }
  dot(c,ox,oy,clamp(36*z,3,28),'#fff3be')
 }
 const pointers=new Map<number,Point>()
 let travel=0,stamp=0
 function down(e:PointerEvent){
  stop();el.setPointerCapture?.(e.pointerId)
  travel=pointers.size?99:0;stamp=e.timeStamp
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 }
 function move(e:PointerEvent){
  const a=pointers.get(e.pointerId);if(!a)return
  const b={x:e.clientX,y:e.clientY},dx=b.x-a.x,dy=b.y-a.y
  pointers.set(e.pointerId,b);travel+=Math.hypot(dx,dy)
  if(pointers.size===1&&travel>5){
   const dt=Math.max(8,e.timeStamp-stamp);stamp=e.timeStamp
   vx=.55*vx+.45*dx/dt;vy=.55*vy+.45*dy/dt
   v=constrain({x:v.x-dx/v.z,y:v.y-dy/v.z,z:v.z})
  }else if(pointers.size===2){
   const p=[...pointers.values()].find(x=>x!==b)!,r=el.getBoundingClientRect()
   const x=(p.x+a.x)/2-r.left-w/2,y=(p.y+a.y)/2-r.top-h/2
   const z=clamp(v.z*Math.hypot(p.x-b.x,p.y-b.y)/Math.max(1,Math.hypot(p.x-a.x,p.y-a.y)),fit(),1.42)
   v=constrain({x:v.x+x/v.z-(x+dx/2)/z,y:v.y+y/v.z-(y+dy/2)/z,z})
   vx=vy=0
  }
  schedule();later()
 }
 function up(e:PointerEvent){
  if(!pointers.delete(e.pointerId)||pointers.size)return
  if(e.type==='pointercancel'){stop();return}
  if(travel>5){
   if(!motion||e.timeStamp-stamp>75)vx=vy=0
   last=performance.now();schedule();return
  }
  const r=el.getBoundingClientRect(),x=e.clientX-r.left-w/2,y=e.clientY-r.top-h/2
  let hit:Jewel|undefined,best=Infinity
  for(const n of nodes){
   const dist=Math.hypot(x-(n.x-v.x)*v.z,y-(n.y-v.y)*v.z)
   if(dist<best&&dist<=Math.max(22,(n.t?72:96)*v.z)){best=dist;hit=n}
  }
  if(hit){if(hit===active&&v.z>.4&&hit.t&&!hit.locked)open(hit);else focus(hit)}
 }
 function wheel(e:WheelEvent){e.preventDefault();const r=el.getBoundingClientRect();zoom(e.deltaY<0?1.3:1/1.3,e.clientX-r.left-w/2,e.clientY-r.top-h/2)}
 const observer=new ResizeObserver(resize);resize();observer.observe(el)
 el.onpointerdown=down;el.onpointermove=move;el.onpointerup=el.onpointercancel=up
 el.addEventListener('wheel',wheel,{passive:false})
 return {focus,all,zoom,destroy(){
  persist();clearTimeout(timer);cancelAnimationFrame(raf);observer.disconnect()
  el.onpointerdown=el.onpointermove=el.onpointerup=el.onpointercancel=null;el.removeEventListener('wheel',wheel)
 }}
}
