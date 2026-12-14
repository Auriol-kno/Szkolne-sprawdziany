const down=k=>[...held.values()].includes(k)
const active=b=>b[3]==null||b[3]===age||b[3]>=3||b[3]===2&&(data.easy||b.broken<1)
function step(dt){
 if(mode==='end'){
  sceneTime+=dt
  if(sceneTime<5&&Math.random()<.05)burst(cam+Math.random()*W,150+Math.random()*190,Math.random()<.5?pink:gold)
  sparks(dt);return
 }
 if(mode!=='play')return
 now+=dt;elapsed+=dt;flash=Math.max(0,flash-dt)
 if(mission){roomStep(dt);return}
 const p=hero,dir=axis||(+down('right')-down('left'))
 for(let b of stages){
  if(b[3]===4){let y=b.base+(data.easy?0:32*sin(now*2+b[0]));if(p.floor===b)p.y=y;b[2]=y}
  if(b.broken){b.broken+=dt;if(b.broken>3)b.broken=0}
 }
 p.vx+=clamp(dir*325-p.vx,-dt*2400,dt*2400);if(dir)p.face=Math.sign(dir)
 if(p.floor&&!active(p.floor))p.floor=null
 if(p.floor){coyote=.115;extraJump=true}else coyote-=dt
 if(buffer>0&&(coyote>0||extraJump)){
   if(coyote<=0){extraJump=false;burst(p.x,p.y,cyan)}
   p.vy=-735;p.floor=null;coyote=buffer=0;tone(320,.15,745)
 }
 if(dive||down('down')){
  if(p.floor?.[4]==='secret'){p.floor=null;p.y+=2;coyote=0}
  if(!p.floor)p.vy=Math.max(485,p.vy)
 }
 buffer-=dt;let old=p.y;p.vy+=1770*dt;p.y+=p.vy*dt;p.x=clamp(p.x+dt*p.vx,25,finish);p.floor=null
 for(let b of blocks)if(active(b)&&p.x>b[0]-10&&p.x<b[1]+10&&old<=b[2]&&p.y>=b[2]&&p.vy>=0){p.y=b[2];p.vy=0;p.floor=b}
 if(p.floor)walk+=dt*Math.abs(p.vx)*.059
 if(p.floor?.[3]===2&&!p.floor.broken&&!data.easy){p.floor.broken=.001;tone(150)}
 if(p.floor?.[3]===3&&dir>0&&p.x>p.floor[1]-62&&!data.easy){burst(p.x,p.y,'#72ff99');p.vy=-850;extraJump=true;p.floor=null;tone(440,.2,990)}
 if(encounter(dt))return
 if(p.y>560){
  respawn();shield=3.5;drops++;say(drops>=3?'Pauza → Pomoc kruka lub Ułatwienia':'Jeszcze raz! Spróbuj podwójnego skoku.',2);return
 }
 for(let a of finds)if(!a[4]&&Math.abs(p.x-a[0])<35&&Math.abs(p.y-40-a[1])<58){a[4]=true;burst(a[0],a[1],gold);tone(850,.25,1600);say('◆ '+a[2]+' · '+have()+'/'+gates.length,1.45);save()}
 for(let i=checkpoint+1;i<gates.length&&p.x>=gates[i];i++){
  checkpoint=i;drops=0;tone(550,.2,1100);save();say(goal(level).label,2)
  if(!solved(level,i)){respawn();puzzle(i);return}
 }
 if(p.x>=finish-5&&p.floor){complete();return}
 cam+=(clamp(p.x-W*.29,0,Math.max(0,finish+345-W))-cam)*(1-Math.exp(-7*dt))
 sparks(dt)
}
function sparks(dt){
 for(let q of particles){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=450*dt;q.life-=dt}particles=particles.filter(q=>q.life>0)
}
function guidance(x){
 if(x>finish-365&&bots.at(-1).hp)return guardHint()
 if(until>now)return notice
 if(innerHeight>innerWidth&&x<240)return 'Obróć ekran poziomo dla szerszego widoku'
 if(x<350)return level===0?'Przesuń kciuk w bok · w górę skok · w dół opadanie':entry[1]+' · '+(entry[0]||'Finał')
 let a=bots.find(a=>a.hp&&a.x>x&&a.x<x+300)
 if(a)return a.kind===2||a.kind===3?'Przeskocz różową przeszkodę ↑':'Skocz na robota lub przytrzymaj ⚡ / F'
 let b=stages.find(b=>b[1]>x&&b[0]<x+350)
 if(b&&!active(b)&&b[3]!==2)return '⌛ Zmień epokę, żeby odsłonić most'
 if(b?.[3]===2&&!data.easy)return 'Pomarańczowe deski pękają. Biegnij!'
 if(b?.[3]===3&&!data.easy)return 'Zielona platforma wybija w górę'
 if(b?.[3]===4&&!data.easy)return 'Ruchoma platforma · wyczuj rytm'
 if(x>finish-500)return 'Wejdź do bramy'
 return '⚑ '+(checkpoint+1)+'/'+gates.length+'   ·   '+(entry[0]||'Finał')+'   /   '+entry[1]
}
// Atrament leci nieco przed graczem i sygnalizuje brakujący most.
function raven(){
 let t=now+sceneTime
 let x=hero.x+160+18*sin(t*2),y=166+18*cos(t*3)
 if(mode==='end'){x=finish-84;y=190+10*cos(t*4)}
 let beat=26*sin(t*10)
 c.save();c.translate(x,y)
 poly('#323061',0,1,-17,-12-beat,5,-4-beat*.5,12,2)
 poly('#111335',-14,4,-35,-1,-25,8,-33,12,-6,9,10,7,17,0,-3,-5)
 poly('#0c1031',-6,5,-20,-6-beat,-36,-12-beat,-24,-14-beat,1,-9-beat*.3,8,2)
 line('#7155c7',2,-32,-12-beat,-22,-13-beat,-1,-8-beat*.3)
 circ(ink,12,-3,8);circ(cyan,14,-5,2);poly(gold,19,-6,28,-1,19,0)
 line(gold,2,3,-4,8,5);c.restore()
}
function reunion(){
 // Powrót Miry z portalu w zasięgu wzroku obu postaci.
 let q=Math.min(1,sceneTime/1.6)
 c.save();c.translate(finish-4,348);c.scale(-q,q)
 line(ink,12,-6,-37,-11,-4);line(ink,12,5,-35,12,-4)
 line(cyan,4,-15,-2,-5,-2);line(cyan,4,9,-2,18,-2)
 poly('#6934a7',-12,-62,9,-62,18,-29,-17,-29)
 poly('#39f4e3',-10,-61,9,-61,14,-37,-3,-43)
 line('#137c9b',9,0,-57,16,-44,27,-55+8*sin(sceneTime*6))
 circ('#ffbc82',28,-56+8*sin(sceneTime*6),5)
 circ(ink,-15,-71,10);circ('#ffbc82',1,-74,13)
 poly(ink,-12,-56,-16,-79,-9,-90,7,-90,16,-77,4,-80,-4,-74,-5,-61)
 line(pink,3,-12,-81,-6,-85,8,-85);circ(ink,8,-74,1.8);c.restore()
}
