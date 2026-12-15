// Plan każdego świata kończy się strażnikiem na platformach.
const itinerary='0123451230'+'521340613420'+'35124061342510'+'124536421350'+'531246351420'
const names=['Skok w czasie','Pościg','Podziemia','Arena impulsu','Budowa','Pod żaglami','Puls · ekspert']
const tips=['','Biegniesz automatycznie. W bok zmieniaj pas. Skacz nad barierą, pod belką przesuń w dół. Na końcu ustaw się w turkusowej bramie.','Poruszaj się we wszystkich kierunkach. Znajdź złoty klucz i dotrzyj do turkusowych drzwi. ⚡ zatrzymuje patrol.','Podejdź do robota i przytrzymaj ⚡. Omiń różowy krąg lub skocz. Po dwóch naprawach wybierz moc.','Rozwiąż dwie zagadki, a potem wybierz budynek. Postaw wszystkie obiekty, aby otworzyć dalszą drogę.','Steruj statkiem do złotego portu. Omijaj wiry i rafy. ⚡ daje przyspieszenie.','Skacz w rytm na złotych kreskach. Dotknij przycisku skoku lub spacji. Po trzech potknięciach odcinek zwalnia.']
const routeType=l=>classic?0:data.routes?.[l]??Number(itinerary[l])
const maze=['#############','#...#...#...#','#.#...#...#.#','#.###.#.###.#','#...#...#...#','#.#...#...#.#','#############']
let grid=maze
function mazeFor(stage){
 const variant=(level+stage)%4
 return maze.map((row,i)=>{
  if(i===2||i===4){
   const gaps=[2,4,8,10]
   const x=gaps[(i+stage+level)%4]
   row=row.slice(0,x)+'.'+row.slice(x+1)
  }
  return variant%2?[...row].reverse().join(''):row
 }).map((row,i,rows)=>variant>=2?rows[6-i]:row)
}
const houses=['Studnia','Spichlerz','Warsztat','Biblioteka','Port']
const powers=['Magnes','Tarcza','Zamrożenie','Podwójny impuls','Regeneracja']
const benefits=['Większy zasięg zbierania','Ochrona na początku etapu','Wolniejsze zagrożenia','Większy zasięg impulsu','Dodatkowa energia po odpowiedzi']
let mission=null,vertical=0
function prepareMission(r){
 // Wersja 1.0.9 zapisywała wyłącznie platformy.
 const type=r?r.mission?.type||0:routeType(level)
 mission=type?r?.mission||{type,x:400,y:175,t:0,stage:0,buildings:[],perks:[],hit:0,flight:0,freeze:0,burst:0,secret:false}:null
 if(mission){
  grid=mazeFor(mission.stage)
  limit=gates.length*(type===4?8:14)
  if(!r)resetRoom()
 }
 $('pad').setAttribute('aria-label',type?'Steruj w czterech kierunkach':'Panel ruchu i skoku')
 $('shift').hidden=!!type
 $('jump').hidden=!!type&&![1,3,6].includes(type)
 $('pulse').hidden=type===6||type===1||type===4
 $('pad').hidden=type===4||type===6
 $('scene').setAttribute('aria-label','CHRONO · '+names[type])
}
function resetRoom(){
 const a=mission,i=a.stage
 grid=mazeFor(i)
 Object.assign(a,{travel:0,failures:0,x:a.type===1?400:100,y:a.type===2?90:210,t:0,key:false,shortcut:false,flight:0,burst:0,freeze:0,hit:0,coin:false})
 if(a.sail===2||a.perks.includes(1))shield=Math.max(shield,4)
 if(a.perks.includes(4))hearts=Math.min(5,hearts+1)
 a.target=[680,[90,270,150,210][(i+level)%4]]
 if(a.type===1)a.target=[(i+level)%2?180:620,315]
 if(a.type===2)a.target=[700,i%2?90:330]
 if(a.type===3)a.target=[250+((i*179+level*37)%400),110+(i*83%200)]
}
function skillInfo(){
 if(classic)return ''
 return '<br>Umiejętności · '+[data.best>=10?'Dłuższa tarcza':'Tarcza po 1. świecie',data.best>=22?'Szybszy impuls':'Impuls po 2. świecie',data.best>=36?'Magnes':'Magnes po 3. świecie',data.best>=48?'Lepsze leczenie':'Leczenie po 4. świecie'].join(' · ')
}
function campaignGoal(){
 if(!mission)return goal(level).label
 const a=mission
 return names[a.type]+' · '+(a.type===4?'budynki '+a.buildings.length+'/'+gates.length/2:'etapy '+a.stage+'/'+gates.length)
}
function checkpointRoom(){
 const a=mission
 if(a.coin||a.type===4||a.type===2)finds[a.stage][4]=true
 checkpoint=a.stage++;save();puzzle(checkpoint)
}
function finishMission(){
 mission.finished=true
 if(mission.type===4){
  data.cities??={}
  data.cities[level]=mission.buildings.slice()
 }
 complete()
}
function nextRoom(){
 const a=mission
 if(a.finished){complete();return}
 if(a.type===4){a.started=true;save();city();return}
 if(a.stage===gates.length){finishMission();return}
 if(a.type===5&&a.stage===3&&!a.sail){
  modal('upgrade','Stocznia · do końca rejsu','Ulepsz statek','Żagiel przyspiesza podróż. Wzmocniony kadłub daje tarczę po wypłynięciu z portu.',[1,2].map(n=>[n===1?'Większy żagiel':'Wzmocniony kadłub',()=>{a.sail=n;resume()}]))
  return
 }
 if(a.type===3&&a.stage&&a.stage%2===0&&a.perks.length<a.stage/2){
  const pool=powers.map((_,i)=>i).filter(i=>!a.perks.includes(i))
  modal('upgrade','Arena · do końca rundy','Wybierz moc',pool.slice(0,3).map(i=>'<b>'+powers[i]+'</b> · '+benefits[i]).join('<br>'),pool.slice(0,3).map(i=>[powers[i],()=>{a.perks.push(i);resume()}]))
  return
 }
 if(a.room!==a.stage){resetRoom();a.room=a.stage;save()}
}
function skyline(ids,plan=null){
 return '<svg class="skyline" aria-hidden="true" viewBox="0 0 360 94"><circle cx="294" cy="33" r="26" fill="#ffcf71"/><path fill="#405199" d="M0 65L62 23 98 57 178 15 246 63 332 29 360 54V94H0Z"/><path fill="#1e918f" d="M0 73Q150 54 360 70V94H0Z"/>'+(plan===null?ids:ids.concat(plan)).map((n,j)=>{
 const art=[
  '<path fill="#392754" d="M7 0h5v-36H7zm33 0h5v-36h-5z"/><path fill="#ff8769" d="M0 -33L26 -50 52 -33Z"/><rect y="-16" width="52" height="16" fill="#ffd491"/><ellipse cx="26" cy="-16" rx="26" ry="6" fill="#5cf1f1"/>',
  '<path fill="#e99c57" d="M3 0V-40H49V0Z"/><path fill="#ffd573" d="M-2 -38L26 -58 54 -38Z"/><path stroke="#71394c" stroke-width="4" d="M4 -31H48M4 -19H48M4 -7H48"/>',
  '<path fill="#ffdb9a" d="M0 0V-27H52V0Z"/><path fill="#7e445e" d="M32 -27V-49H42V-27ZM11 0V-19H25V0Z"/><path fill="#ff754d" d="M-4 -25L14 -41 56 -25Z"/><circle cx="37" cy="-10" r="6" fill="#fc8d46"/>',
  '<path stroke="#ffe8b2" stroke-width="7" d="M5 -34V0M19 -34V0M33 -34V0M47 -34V0M-3 -1H55"/><path fill="#ffab66" d="M-4 -34L26 -56 56 -34Z"/><circle cx="26" cy="-42" r="4" fill="#601f59"/>',
  '<path fill="#35154b" d="M0 -11H53L43 1H10Z"/><path stroke="#483671" stroke-width="3" d="M24 -12V-55"/><path fill="#ffedbf" d="M21 -50V-16H2ZM27 -50V-16H50Z"/><path stroke="#63f5ff" stroke-width="3" d="M0 5H53"/>'
 ]
 return '<g opacity="'+(j===ids.length?.45:1)+'" transform="translate('+(14+j*69)+' 76)">'+art[n]+'</g>'
 }).join('')+'</svg>'
}
const recipes=[[1,2],[3,0],[1,1],[2,1],[2,0]]
const effectsPlay=['Osada ma wodę. +2 monety na zakupy.','Zapas żywności. +1 moneta za każdą kolejną zagadkę.','Trak obniża cenę drewna o 1.','Kronikarz odzyskuje 3 monety.','Port otwiera handel. +5 monet.']
function city(){
 const a=mission,count=gates.length/2,n=a.buildings.length
 if(n===count){finishMission();return}
 const needs=recipes.slice(0,count).map((_,i)=>i).filter(i=>!a.buildings.includes(i))
 a.market??={wood:0,rock:0,paid:0,coins:0,plan:needs[0]}
 const m=a.market,has=i=>a.buildings.includes(i)
 m.coins+=(a.stage-m.paid)*(4+Number(has(1)));m.paid=a.stage
 const p=m.plan,[wood,rock]=recipes[p],price=has(2)?1:2
 const due=(wood-m.wood)*price+(rock-m.rock)*3
 const buttons=[]
 if(a.stage<2*n+2)buttons.push(['Zdobądź '+(has(1)?'5 monet':'4 monety')+' · zagadka',checkpointRoom,'primary'])
 function buy(k,cost){
  if(m.coins<cost)return
  m.coins-=cost;m[k]++;save();city()
 }
 if(m.wood<wood&&m.coins>=price)buttons.push(['Kup drewno · '+price,()=>buy('wood',price)])
 if(m.rock<rock&&m.coins>=3)buttons.push(['Kup kamień · 3',()=>buy('rock',3)])
 if(!due&&a.stage===2*n+2)buttons.push(['Buduj · '+houses[p],()=>{
  m.coins+=(p===0?2:0)+(p===3?3:p===4?5:0)
  a.buildings.push(p);m.wood=m.rock=0;m.plan=needs.find(i=>i!==p)
  tone(400,.4,1100);save();city()
 },'primary'])
 if(!m.wood&&!m.rock)for(const i of needs)if(i!==p)buttons.push(['Plan · '+houses[i],()=>{m.plan=i;save();city()}])
 const meter=(v,max)=>'<b>'+v+'/'+max+'</b> '+Array.from({length:max},(_,i)=>i<v?'◆':'◇').join('')
 modal('city','Budowa '+n+'/'+count+' · '+m.coins+' monet',houses[p],skyline(a.buildings,p)+
 '<div class="stock">Drewno '+meter(m.wood,wood)+'　Kamień '+meter(m.rock,rock)+'</div>'+'Po budowie · '+effectsPlay[p]+
 '<br><em>Zagadki '+(a.stage-2*n)+'/2 · do zapłaty '+due+'</em><br>'+(a.stage<2*n+2?'Dwie odpowiedzi dają pozwolenie na budowę.':'Pozwolenie gotowe. Kup brakujące materiały i buduj.'),[...buttons,['Pauza',pause]])
}
function secretDoor(){
 mission.secret=true;data.secrets??={};data.secrets[level]=true;save()
 modal('secret','Ukryte przejście','Komnata echa','Odtwórz rytm pieczęci i zdobądź 200 pkt. Komnata czeka też w muzeum.',[['Wejdź',()=>echoGame(level,resume),'primary'],['Dalej',resume]])
}
function echoGame(l,back){
 const sequence=Array.from({length:4+zone(l)},()=>Math.floor(Math.random()*3))
 const marks=['◆','●','▲']
 function play(i){
  if(i===sequence.length){data.echo??={};data.echo[l]=true;save();modal('echo','Komnata echa','Pieczęć zdobyta','Premia 200 pkt · raz na rundę',[['Dalej',back,'primary']]);return}
  modal('echo','Z pamięci · '+i+'/'+sequence.length,'Który znak teraz?',sequence.map((s,j)=>j<i?marks[s]:'·').join(' '),[...marks.map((m,j)=>[m,()=>j===sequence[i]?play(i+1):show()]),['Wróć',back]])
 }
 function show(){modal('echo','Sekretny poziom','Zapamiętaj znaki',sequence.map(i=>marks[i]).join('　'),[['Gotowe',()=>play(0),'primary'],['Wróć',back]])}
 show()
}
function museum(back){
 const rows=historyBank.flatMap(([title,bank],p)=>{
  if(!chapterDone(2*p+1))return []
  const q=bank.find(x=>x[0]==='Trop Miry')||bank[0]
  return ['<b>'+worldsInfo[zone(p*2)][3]+' · '+title+'</b><br>'+q[3]]
 })
 const cities=Object.values(data.cities||{}).map(ids=>skyline(ids)+ids.map(i=>houses[i]).join(' · '))
 modal('museum','Galeria czasu · '+rows.length+'/30','Muzeum',([...cities,...rows].join('<br><br>')||'Ukończ obie rundy poziomu, aby zdobyć eksponat.')+skillInfo()+'<br><br>Odszukaj fioletową bramę w trzecim etapie podziemi lub rejsu.',[['Wróć',back,'primary'],...Object.keys(data.secrets||{}).map(l=>['Komnata '+(+l+1)+(data.echo?.[l]?' ✓':''),()=>echoGame(+l,()=>museum(back))])])
}
function fork(l){
 const choices=[routeType(l),...[1,2,3,4,5].filter(n=>![routeType(l),routeType(l-1),routeType(l+1)].includes(n)).slice(0,1)]
 modal('fork','Dwie drogi · te same pytania','Wybierz trasę',list[l][1],choices.map(n=>[names[n],()=>{data.routes??={};data.routes[l]=n;start(l)}]))
}
const canChoose=l=>!classic&&l===data.best&&l%6===1&&!mainBoss(l)&&!data.rounds[l]
function travel(l){if(canChoose(l))fork(l);else start(l)}
function hazards(a){
 const i=level+a.stage,t=a.t
 switch(a.type){
 case 1:return [0,1,2,3].map(j=>[180+220*((i+j*2)%3),-50+(t-j*1.65)*175,(i+j)%2])
 case 2:return [[100+600*(.5+.5*sin(t*1.45)),210,2],[400,210+120*sin(t*2),2]]
 case 3:return [[...a.target,3,((t%3)/3)*340]]
 default:return [[280,210+115*sin(t+i),4],[465,130+(i%3)*80,5],[560,210+120*cos(t),4]]
 }
}
function roomKey(a){
 return [[220,90],[100,330],[580,90],[460,330],[220,270],[580,150]][a.stage%6]
}
function treasure(a){return a.type===1?[400,175*a.t-450]:[400,210]}
function hurtRoom(){
 const a=mission
 if(shield>0||a.flight>0)return
 a.hit++;hearts--;tone(160);shield=(data.easy?3:2)+(data.best>=10?1:0)
 if(!hearts){
  losses++;hearts=5;shield=5;say('Energia wróciła · chroni Cię tarcza')
  if(a.type!==1){a.x=100;a.y=a.type===2?90:210}
 }
}
function roomStep(dt){
 const a=mission
 if(a.type===4)return
 if(a.type===6){shield=Math.max(0,shield-dt);beatStep(a,dt);return}
 const dx=axis||(+down('right')-down('left')),dy=vertical||(+down('down')-down('up'))
 const len=Math.max(1,Math.hypot(dx,dy))
 const distance=([x,y])=>Math.hypot(x-a.x,y-a.y)
 const impulse=(down('pulse')||tapped)&&cool<=0
 tapped=false
 for(const k of ['flight','freeze','burst'])a[k]=Math.max(0,a[k]-dt)
 shield=Math.max(0,shield-dt);cool=Math.max(0,cool-dt)
 if(impulse){
  a.burst=.4;cool=data.best>=22?.75:1.1;tone(490,.12,880)
  if(a.type===2)a.freeze=.85
 }
 if(buffer>0&&!a.flight&&[1,3].includes(a.type)){a.flight=.68;tone(350,.12,650)}
 buffer=0
 if(!a.freeze)a.t+=dt*(data.easy?.78:1)*(a.perks.includes(2)?.76:1)
 if(a.type===3){
  a.target[1]=110+(a.stage*83%200)+38*sin(a.t*1.6)
 }
 if(dx)a.face=Math.sign(dx)
 walk+=dt*(dx||dy||a.type===1?14:0)
 const speed=dt*(a.type===5&&a.burst?480:a.type===1?370:a.sail===1?290:215)/len
 function open(x,y){
  if(a.type!==2)return true
  return [-11,11].every(u=>[-11,11].every(v=>grid[Math.floor((y+v)/60)]?.[Math.round((x+u-40)/60)]==='.'))
 }
 const x=clamp(a.x+dx*speed,a.type===1?180:60,a.type===1?620:740),y=clamp(a.y+dy*speed,60,360)
 if(open(x,a.y))a.x=x
 if(a.type===1){a.y=315;a.slide=dy>.45}
 else if(open(a.x,y))a.y=y
 if(!a.coin&&distance(treasure(a))<(a.perks.includes(0)?115:data.best>=36?72:36)){a.coin=true;tone(940)}
 if(a.stage===2&&[2,5].includes(a.type)&&!a.secret&&distance([700,90])<34){secretDoor();return}
 for(const h of hazards(a)){
  if(a.type===1){
   if(Math.abs(h[1]-a.y)<22&&Math.abs(h[0]-a.x)<85&&!(h[2]&&a.slide))hurtRoom()
  }else if(a.type===3){
   if(Math.abs(distance(h)-h[3])<10&&h[3]>45)hurtRoom()
  }else if(distance(h)<35&&!a.freeze){
   hurtRoom()
   if(h[2]===5){a.x+=dt*95*sin(a.t*4);a.y+=dt*95*cos(a.t*4)}
  }
 }
 // Pieczęć na posadzce otwiera skrót pomiędzy komnatami.
 if(a.type===2&&!a.shortcut&&distance([100,270])<28){
  a.shortcut=true;a.x=580;a.y=270;shield=2;tone(420,.25,910);say('Skrót przez ścianę!',1)
 }
 if(a.type===2&&!a.key&&distance(roomKey(a))<33){a.key=true;tone(740);save()}
 if(a.type===1?a.t>7.5&&distance(a.target)<84:a.type===3?a.burst&&distance(a.target)<(a.perks.includes(3)?195:112):distance(a.target)<38&&(a.type!==2||a.key)){
  checkpointRoom()
 }
}
function ring(x,y,r,color,w=3){
 c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.strokeStyle=color;c.lineWidth=w;c.stroke()
}
function roomDraw(){
 const a=mission,t=a.t,sea=a.type===5,race=a.type===1
 const zoom=Math.min(W/850,H/675)
 c.save();c.translate(W/2,H*.515);c.scale(zoom,zoom);c.translate(-400,-210)
 const fill=c.createLinearGradient(0,0,800,400)
 fill.addColorStop(0,sea?'#126786':race?'#34295c':'#211941')
 fill.addColorStop(1,sea?'#092866':'#0a1032')
 if(a.type===4){
  c.restore();renderEnergy();$('clock').textContent='';return
 }
 rect('#070a23cc',-10,-10,820,440);rect(fill,0,0,800,420)
 line('#acdcff',2,0,0,800,0,800,420,0,420,0,0)
 c.beginPath();c.rect(0,0,800,420);c.clip()
 if(a.type===6)beatDraw(a)
 else {
 if(sea){
  for(let i=0;i<80;i++){
   const x=(i*127+t*26)%780,y=12+i*43%395
   line('#7bf9ff55',2,x,y,x+7,y-3,x+14,y)
  }
  for(const [x,y] of [[60,30],[730,390],[400,0]]){
   circ('#55cdf077',x,y,53);circ('#e0b873',x,y,43);circ('#34a784',x,y,34)
   line(ink,6,x,y,x-5,y-30);poly('#7afbb7',x-31,y-18,x-7,y-40,x+17,y-24,x-5,y-28)
  }
 }else if(race){
  for(let x of [70,290,510,730]){
   line('#715893',3,x,0,x,420)
   for(let j=0;j<6;j++){const y=(t*175+j*70)%420;line(cyan,4,x,y,x,y+20)}
  }
  for(let i=0;i<36;i++)circ('#d5419980',i*23,424+sin(i+now*4)*12,19)
 }else{
  for(let i=0;i<13;i++)for(let j=0;j<7;j++){
   let x=i*60+40,y=j*60+30
   if(a.type===2&&grid[j][i]==='#'){
    rect('#141032',x-30,y-30,60,60);rect('#493781',x-28,y-32,56,48)
    line('#998ce0',3,x-26,y-31,x+26,y-31)
    poly('#6757a7',x-28,y-30,x-17,y-19,x+17,y-19,x+28,y-30)
   }else rect('#9892ff10',x-29,y-29,58,58)
  }
 }
 if(a.stage===2&&[2,5].includes(a.type)&&!a.secret){ring(700,90,20+sin(now*4)*4,'#c485ff',6);circ('#ca84ff',700,90,8)}
 if(a.type===2&&!a.shortcut){
  ring(100,270,18,'#b191ff',3);line('#d6c6ff',4,95,261,105,270,95,279)
 }
 if(a.type===2&&!a.key){
  const [x,y]=roomKey(a);ring(x-9,y,9,gold,5);line(gold,5,x,y,x+15,y,x+15,y+9)
 }
 const [tx,ty]=a.target
 if(race&&t>5.6){
  const y=Math.min(315,(t-5.6)*168)
  glow(cyan,14);line(cyan,7,tx-82,y+12,tx-82,y-54,tx+82,y-54,tx+82,y+12);glow(cyan,0)
 }
 if(sea||a.type===2){
  let col=sea?gold:a.key?cyan:'#aaa4d0'
  ring(tx,ty,29+3*sin(now*5),col)
  line(col,5,tx-14,ty+15,tx-14,ty-22,tx+14,ty-22,tx+14,ty+15)
  if(sea)poly(gold,tx,ty-22,tx,ty-48,tx+26,ty-37)
 }
 if(!a.coin&&a.type!==2){
  const [x,y]=treasure(a)
  if(y>0&&y<420){glow(gold,15);poly(gold,x,y-14,x+11,y,x,y+14,x-11,y);glow(gold,0)}
 }
 for(const [x,y,k,r] of hazards(a)){
  if(y<0||y>420)continue
  if(k<2){
   rect(ink,x-73,y-13,146,26);rect(k?pink:'#ff7449',x-70,y-10,140,20)
   for(let u of [-40,0,40])line(ink,5,x+u-8,y+(k?-5:5),x+u,y+(k?5:-5),x+u+8,y+(k?-5:5))
  }else if(k===4){
   circ('#4cb1c8',x,y,29);poly('#151b45',x-26,y+16,x-9,y-22,x+5,y-13,x+16,y-20,x+27,y+17);poly('#7781b9',x-26,y+16,x-9,y-22,x-2,y-9)
  }else if(k===5){
   for(let i=0;i<20;i++)circ('#90faff',x+i*1.6*cos(i*.55+now*3),y+i*1.6*sin(i*.55+now*3),3)
  }else{
   if(r)ring(x,y,r,'#ff679799',5)
   circ(ink,x,y,23);ring(x,y,22,a.freeze?cyan:pink,4)
   rect(pink,x-12,y-5,8,7);rect(pink,x+4,y-5,8,7);line('#fff',3,x-5,y+9,x+5,y+9)
  }
 }
 c.save();c.translate(a.x,a.y)
 if(shield)ring(0,0,32,cyan)
 if(a.burst)ring(0,0,(a.type===3?(a.perks.includes(3)?195:112):44)*(1-a.burst/.4),cyan,5)
 if(sea){
  c.translate(0,sin(now*4)*3);poly(ink,-31,-4,33,-4,18,14,-19,14);line(gold,5,-29,-3,31,-3)
  line('#ffe590',4,0,-4,0,-48);poly('#fff1cd',-4,-44,-27,-10,-4,-10);poly('#ff6975',4,-40,26,-9,4,-9)
 }else{
  circ('#0006',0,12,16);c.scale(.54,a.slide?.26:.54)
  runner({x:0,y:26-sin(a.flight/.68*Math.PI)*88,vx:300,face:a.face||1,floor:!a.flight})
 }
 c.restore()}
 c.restore()
 renderEnergy();$('score').textContent=have();$('bar').value=a.stage/gates.length
 $('clock').textContent=data.race?'◷ '+Math.max(0,Math.ceil(limit-elapsed))+' s':''
 $('era').textContent=names[a.type]+' · '+Math.min(gates.length,a.stage+1)+'/'+gates.length
 $('tip').textContent=until>now?notice:a.type===6?'Skok na złotej kresce':race?(t>5.6?(a.target[0]<400?'← Do lewej bramy':'Do prawej bramy →'):'↑ skok · ↓ wślizg · zmieniaj pasy'):sea?'Dopłyń do złotej flagi · ⚡ przyspiesz':a.type===2?(a.key?'Do drzwi!':'Zdobądź klucz · ⚡ zatrzymaj patrol'):'Podejdź do robota · ⚡ napraw'
}

// Puls – własny tor z przeszkodami wyznaczonymi w uderzeniach.
function beatTrack(a){
 const pace=(data.easy?195:245+zone(level)*14)*(a.failures>=3?(data.easy?.94:.8):1)
 const gaps=[0,5,9,14,18,23].slice(0,3+Math.floor(a.stage/3))
 const marks=gaps.map((b,i)=>({x:460+b*76+(i?((a.stage+i)%3)*8:0),width:i%2?70:38}))
 return {pace,marks,end:marks.at(-1).x+215}
}
function beatStep(a,dt){
 const {pace,marks,end}=beatTrack(a)
 if(buffer>0&&!a.flight){a.flight=.83;tone(360,.12,680)}
 buffer=Math.max(0,buffer-dt)
 a.flight=Math.max(0,a.flight-dt)
 a.y=310-136*Math.sin(Math.PI*a.flight/.83)
 const old=a.travel||0
 a.travel=old+pace*dt
 if(Math.floor(old/76)!==Math.floor(a.travel/76))tone(185,.04,110)
 for(const h of marks){
  const gap=h.x-a.travel-140
  if(gap<14&&gap>-h.width-14&&a.y>262){
   a.travel=a.flight=0;a.failures=(a.failures||0)+1;hurtRoom()
   say(a.failures>=3?'Wolniejsze tempo · skocz na złotej kresce':'Spróbuj od złotej kreski',1.2);return
  }
 }
 if(a.travel+140>end){a.coin=true;checkpointRoom()}
}
function beatDraw(a){
 const {marks,pace,end}=beatTrack(a),d=a.travel||0
 for(let i=0;i<13;i++){
  const x=i*76-d%76,h=45+55*(1+sin(i+d/80))
  rect('#5f3d9b',x,310-h,55,h);line('#9578fc',3,x,310-h,x+55,310-h)
 }
 rect('#100f30',0,310,800,110)
 line(cyan,5,0,310,800,310)
 for(const h of marks){
  const x=h.x-d
  const cue=x+h.width/2-pace*.415
  rect(gold,cue-8,292,16,34)
  for(let i=0;i<h.width;i+=38)poly(pink,x+i,310,x+i+19,262,x+i+38,310)
 }
 if(end-d<800)ring(end-d,250,51,cyan,8)
 c.save();c.translate(140,a.y-18);c.rotate(-Math.PI*2*a.flight/.83)
 glow(cyan,15);poly(cyan,0,-25,19,3,0,19,-19,3);glow(cyan,0);circ(ink,0,0,9);circ(gold,0,0,4);c.restore()
}
