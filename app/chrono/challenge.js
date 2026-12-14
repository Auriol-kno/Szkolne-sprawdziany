let tapped=false,bots=[],cool=0,shield=0,limit=0
const embedded=window.parent!==window
function leave(){save();window.parent.postMessage('chrono-close','*')}
function setup(){
 cool=shield=0;limit=Math.ceil(finish/325*1.65)
 bots=[]
 stages.forEach((b,i)=>{
  if(i<2||b[3]===0||b[3]===1||b[3]===3||i%5===1)return
  let kind=(i+level)%4
  bots.push({b,kind,id:level+'-'+i})
 })
 bots.push({b:blocks.at(-1),kind:4,id:level+'-gate'})
 for(let a of bots)a.hp=data.friends.includes(a.id)?0:a.kind===4?2+Math.floor(level/3):1
 locate()
}
function locate(){
 for(let a of bots){
  let t=elapsed*(data.easy?1:2.4)+a.b[0],k=a.kind
  a.x=k===4?finish-42:(a.b[0]+a.b[1])/2+(k===2?65*sin(t):k===3?0:51*cos(t))
  a.y=a.b[2]-(k===4?79+28*sin(t):k===1?101+48*sin(t):k===2?68-31*cos(t*2):k===3?24:31+5*sin(t*3))
 }
}
function convert(a){
 if(--a.hp===0){
  data.friends.push(a.id);burst(a.x,a.y,cyan);tone(660,.25,1320)
  say(a.kind===4?'Strażnik po twojej stronie! +250':'Odzyskany czas! +50',.85)
 }else{burst(a.x,a.y,gold);tone(440)}
}
function encounter(dt){
 locate();cool=Math.max(0,cool-dt);shield=Math.max(0,shield-dt)
 let pulse=(tapped||down('pulse'))&&cool===0;tapped=false
 if(pulse){cool=.88;tone(790,.16,280)}
 let guard=bots.at(-1)
 if(guard.hp&&hero.x>finish-138){hero.x=finish-138;hero.vx=0}
 for(let a of bots){
  if(!a.hp||!active(a.b)||Math.abs(a.x-hero.x)>210)continue
  let dx=Math.abs(a.x-hero.x),dy=hero.y-a.y
  if(a.kind!==2&&a.kind!==3){
   if(pulse&&Math.hypot(dx,dy-46)<205){convert(a);continue}
   if(a.kind!==4&&dx<34&&hero.vy>0&&dy>=-25&&dy<-12){
    convert(a);hero.vy=-540;hero.floor=null;extraJump=true;continue
   }
  }
  if(!shield&&dx<33&&dy>-18&&dy<105){
   shield=1.6;burst(hero.x,hero.y-40,pink);tone(260,.16,110)
   hero.vx=data.easy?0:-340;hero.vy=-320;hero.floor=null;extraJump=true
   say(a.kind===2||a.kind===3?'Przeskocz różową przeszkodę!':'Przytrzymaj ⚡ lub F blisko robota',1)
  }
 }
 if(data.race&&elapsed>=limit&&elapsed-dt<limit)say('Czas minął. Graj dalej bez premii!')
}
function drawBots(){
 for(let a of bots){
  let k=a.kind,x=a.x,y=a.y
  if(!active(a.b)||x<cam-90||x>cam+W+90)continue
  c.save();c.translate(x,y)
  if(k===2||k===3){
   if(k===2)line('#ffc2ea',3,65*sin(-(elapsed*(data.easy?1:2.4)+a.b[0])),-150,0,0)
   else rect('#9e246a',-12,0,24,24)
   c.rotate(now*3);glow(pink,10)
   for(let j=0;j<4;j++){c.rotate(Math.PI/2);poly(pink,-12,0,0,-29,12,0)}
   circ(ink,0,0,14);circ('#ff94da',0,0,7)
  }else{
   if(!a.hp){c.translate(0,-39);c.scale(.65,.65)}
   let col=a.hp?k===4?gold:k? '#ffa852':'#cb99ff':cyan
   if(k===4&&a.hp){
    for(let i=0;i<a.hp;i++)rect(gold,i*18-a.hp*9,-71,14,7)
    c.scale(1.7,1.7);poly(gold,-19,-19,-23,-36,-8,-28,0,-40,8,-28,23,-36,19,-19)
   }
   for(let s of [-1,1]){
    c.save();c.scale(s,1)
    if(k||!a.hp)poly(col,19,-8,44,-18+9*sin(now*18),32,3,20,7)
    else circ(ink,13,22,10)
    c.restore()
   }
   circ(ink,0,0,28);circ(col,0,0,24);circ('#201540',0,0,19)
   for(let s of [-1,1])line(col,4,s*4,1,s*8,a.hp?-1:-5,s*13,a.hp?-6:1)
   line(col,2,-6,9,0,a.hp?7:13,6,9)
  }
  c.restore()
 }
 if(cool>.55){c.save();c.beginPath();c.arc(hero.x,hero.y-46,205*(.88-cool)/.33,0,7);c.strokeStyle=cyan;c.lineWidth=4;c.stroke();c.restore()}
 if(shield)circ('#58ffff44',hero.x,hero.y-45,58)
 $('pulse').style.color=cool?'#baaedf':gold
 $('clock').textContent=(data.race?'◷ '+Math.max(0,Math.ceil(limit-elapsed))+' s':'')
}
function score(){
 return goals.filter((_,l)=>goal(l).done).length*300+total()*100+data.done.length*150+data.friends.reduce((n,id)=>n+(id.endsWith('gate')?250:50),0)+data.bonus.reduce((a,b)=>a+b,0)
}
function board(back){
 modal('board','Na tym urządzeniu','Najlepsze wyprawy',data.rank.map(([name,n],i)=> (i+1)+'. '+nickname(name)+' · <em>'+Number(n)+' pkt</em>').join('<br>')||'Ukończ wyprawę, aby dodać wynik.',[['Wróć',back,'primary']])
}
const nickname=s=>String(s).replace(/[^a-zA-Z0-9ąćęłńóśźżĄĆĘŁŃÓŚŹŻ_-]/g,'').slice(0,14)
function record(){
 const nick=nickname($('nick').value)
 if(!nick){$('nick').focus();return}
 if(!data.recorded){
  data.rank.push([nick,score()]);data.rank.sort((a,b)=>b[1]-a[1]);data.rank=data.rank.slice(0,10);data.recorded=true;save()
 }
 board(ending)
}
function atlas(){
 const pins=[[92,115],[133,100],[168,222],[161,66],[218,130],[190,165],[84,176]]
 return '<svg class="atlas" viewBox="0 0 320 275" aria-label="Polska, umowny szlak przygody"><path fill="#343577" stroke="#80eaff" stroke-width="2" d="M22 64L61 49 108 24 139 18 153 34 174 31 246 34 258 26 272 41 288 87 266 109 282 121 278 148 303 188 269 223 280 258 239 242 215 235 198 245 177 239 163 252 137 226 116 207 98 218 75 198 62 202 51 185 30 180 34 158 18 135 26 111 13 96Z"/><path fill="none" stroke="#54f8fb" stroke-dasharray="4 4" stroke-width="2" d="M'+pins.join(' L')+'"/>'+pins.map(([x,y],i)=>'<g transform="translate('+x+' '+y+')"><circle r="16" stroke="#bceaff" fill="'+(i===level?'#ffd145':chapterDone(i)?'#54f8fb':'#171335')+'"/><text y="6" text-anchor="middle" fill="'+(i===level||chapterDone(i)?'#111434':'white')+'">'+(i+1)+'</text></g>').join('')+'</svg>'
}
if(embedded)addEventListener('message',e=>{
 if(e.source!==window.parent||e.data!=='chrono-back')return
 if(mode==='play')pause();else leave()
})

// Cele liczone z unikalnych znalezisk i robotów, także po wznowieniu gry.
const goals=[[2,0],[0,5],[3,3],[0,9],[4,4],[3,10],[5,12]]
function goal(l){
 const [items,botsNeeded]=goals[l]
 const loot=(data.loot[l]||[]).filter(Boolean).length
 const repairs=data.friends.filter(id=>id.startsWith(l+'-')&&!id.endsWith('gate')).length
 const done=loot>=items&&repairs>=botsNeeded
 const counts=[]
 if(items)counts.push('pamiątki '+Math.min(items,loot)+'/'+items)
 if(botsNeeded)counts.push('roboty '+Math.min(botsNeeded,repairs)+'/'+botsNeeded)
 return {done,label:(done?'✓ +300 pkt':'Misja za 300 pkt')+' · '+counts.join(' · ')}
}
