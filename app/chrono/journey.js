const worldsInfo=[
 ['Archiwum czasu','Mira zniknęła z rodzinnej fotografii. Atrament znalazł jej ślad między kartami kroniki.','Zegarmistrz','Zegar'],
 ['Szlak orła','Na mapie gasną miasta. Odtwórz drogę białego orła i otwórz przejście nad Nil.','Gryf','Pióro'],
 ['Brama Nilu','Kruk przyniósł papirus. Ukryty na nim znak otwiera drugą stronę pustyni.','Sfinks','Skarabeusz'],
 ['Wyspy Hellady','Echo głosu Miry krąży między wyspami. Odszukaj je, zanim zamilknie teatr.','Talos','Laur'],
 ['Drogi Rzymu','Pod ostatnim łukiem czeka Mira. Połącz pięć pieczęci, aby przywrócić bieg czasu.','Strażnik wieczności','Denar']
]
const ends=[9,21,35,47,59]
const zone=l=>ends.findIndex(x=>l<=x)
const mainBoss=l=>!classic&&ends.includes(l)
const rounds=historyBank.flatMap(([title,bank],p)=>[0,1].map(r=>{
 const l=p*2+r,w=zone(l),info=worldsInfo[w],n=r?10:8
 const tiles=['....','..^..','.m.r.','..!..','.~...','.+...','..m..r','.!.^..','..~..+.','..!.m.r.']
 const route=Array.from({length:n},(_,i)=>!l&&!i?'...':tiles[(p*7+i*3+r*5)%Math.min(10,4+w+r+Math.floor(p/8))])
 return [info[0],title.replace(/^(Lekcj[^:]+: |[IV]+\.\d+ )/,''),[3,0,0,1,1][w],info[1],(r?'Wyzwanie · 10 pytań':'Eksploracja · 8 pytań')+(ends.includes(l)?' · '+info[2]:''),route.map((_,j)=>info[3]+' '+(j+1)).join('|'),route]
}))
function mix(a){
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function deal(l,again){
 if(classic)return
 const p=l>>1,pool=historyBank[p][1],other=data.cards[l^1]||[],prior=data.cards[l]||[]
 if(!again&&prior.length)return
 const need=rounds[l][6].length
 const last=data.previous?.[p]||[]
 const ids=mix(pool.map((_,i)=>i).filter(i=>!other.includes(i)))
 const weight=i=>(data.errors.includes(p*50+i)?-100:0)+(prior.includes(i)||last.includes(i)?10:0)
 ids.sort((a,b)=>weight(a)-weight(b))
 const picks=ids.slice(0,need)
 // Prefer easier questions in exploration, retain randomness in both rounds.
 if(!prior.length&&!other.length&&!last.length&&l%2===0){
  const sample=ids.slice(0,14).sort((a,b)=>pool[a][5]-pool[b][5])
  picks.splice(0,need,...sample.slice(0,need))
 }
 data.cards[l]=mix(picks)
}
function caption(l){
 return classic?'Wyprawa '+(l+1)+'/7':'Poziom '+(1+(l>>1))+'/30 · Runda '+(1+l%2)+'/2'
}
function atlas(){
 const nodes=[]
 for(const [x,y,count,dx] of [[69,68,5,39],[250,106,6,-39],[52,144,7,36],[258,181,6,-37],[127,216,6,26]])
  for(let i=0;i<count;i++)nodes.push([x+i*dx,y])
 const edge=Math.min(30,Math.floor(data.best/2)+1)
 const route=nodes.map(p=>p.join(','))
 return '<svg class="atlas" viewBox="0 0 320 275" role="img" aria-label="Umowna trasa 30 poziomów przez Polskę"><path fill="#29255c" stroke="#90cfff" stroke-width="2" d="M22 64L61 49 108 24 139 18 153 34 174 31 246 34 258 26 272 41 288 87 266 109 282 121 278 148 303 188 269 223 280 258 239 242 215 235 198 245 177 239 163 252 137 226 116 207 98 218 75 198 62 202 51 185 30 180 34 158 18 135 26 111 13 96Z"/><polyline fill="none" stroke="#928dd1" stroke-dasharray="3 3" points="'+route.join(' ')+'"/><polyline fill="none" stroke="#61ffed" stroke-width="3" points="'+route.slice(0,edge).join(' ')+'"/>'+nodes.map(([x,y],i)=>{
  let completed=chapterDone(2*i+1),current=i===(level>>1)
  return '<g transform="translate('+x+' '+y+')"><circle r="12" stroke="'+(current?'#fff':ends.includes(i*2+1)?gold:'#8f9acd')+'" stroke-width="'+(current?3:1.6)+'" fill="'+(current?gold:completed?cyan:ink)+'"/><text y="4" font-size="12" text-anchor="middle" fill="'+(current||completed?ink:'white')+'">'+(i+1)+'</text>'+[0,1].map(r=>'<circle cx="'+(r?5:-5)+'" cy="12" r="3" fill="'+(chapterDone(i*2+r)?cyan:'#575587')+'" stroke="#08091e"/>').join('')+'</g>'
 }).join('')+'</svg>'
}
function map(){
 const back=mode==='end'?ending:mode==='intro'?intro:mode==='clear'?complete:pause
 const rows=[]
 for(let i=0;i<list.length;i++){
  const locked=i>data.best,done=chapterDone(i)
  rows.push([(locked?'🔒 ':done?'✓ ':i===level?'▶ ':'')+(classic?i+1:1+(i>>1)+'.'+(1+i%2))+' · '+list[i][1]+' · '+(classic?list[i][0]||'Finał':canChoose(i)?'Wybór drogi':names[routeType(i)]),()=>{
   if(canChoose(i))fork(i);else if(!locked)start(i,done&&data.rounds[i]?.finished)
  },locked?'locked':'row'])
 }
 modal('map',classic?'Pierwsza wyprawa':'Polska · umowna trasa · '+(data.won?60:data.best)+'/60 rund','Szlak czasu',classic?'Pierwsza wyprawa':atlas()+'Dwie kropki oznaczają rundy. Złota obwódka oznacza bossa. Turkus oznacza ukończenie.<br>'+worldsInfo.map((a,i)=>'<span class="legend">'+(i?ends[i-1]/2+1.5:1)+'–'+(ends[i]+1)/2+' · '+a[0]+'</span>').join(''),[['Wróć',back,'primary'],['Kontynuuj szlak',()=>travel(data.best)],...rows])
 article.querySelectorAll('.locked').forEach(b=>b.disabled=true)
}
// Warstwa panoramy za trasą.
function landscape(){
 const z=zone(level)
 rect(['#30176452','#0a61734d','#ffae4277','#04769377','#77215164'][z],0,0,W,H)
 c.save();c.translate(0,(H-540)*.48)
 const shade=['#211138','#09293b','#67303b','#122c53','#39183c'][z]
 for(let x=-(cam*.16%540);x<W+540;x+=540){
  c.save();c.translate(x,360)
  if(z===2){
   for(let j=0;j<3;j++){
    const u=j*185,h=[222,144,106][j]
    poly('#c28047',u-175,0,u,-h,u+176,0);poly(shade,u,-h,u+176,0,u+42,0)
    line('#ffe2a3',3,u-175,0,u,-h,u+176,0)
   }
  }else if(z===3){
   for(let j=0;j<7;j++){rect(shade,j*34,-166,18,170);rect('#9b9dda',j*34,-166,4,170)}
   rect(shade,-12,-180,244,20);poly(shade,-24,-180,110,-249,244,-180);line('#ffe4b2',4,-24,-180,110,-249,244,-180)
  }else if(z===4){
   for(let j=0;j<5;j++)for(let row=0;row<2;row++){
    const u=j*69,y=-93*row
    rect(shade,u,y-94,16,96);rect(shade,u,y-99,69,18)
    c.beginPath();c.arc(u+42,y-56,32,Math.PI,Math.PI*2);c.strokeStyle=shade;c.lineWidth=13;c.stroke()
   }
  }else if(z===0){
   c.translate(104,-160);circ(shade,0,0,72);circ('#7065ac',0,0,65);circ(shade,0,0,60)
   for(let j=0;j<12;j++){c.rotate(Math.PI/6);rect(gold,-2,48,4,9)}
   c.rotate(now*.3);line(cyan,4,0,-43,0,0,28,8)
  }else{
   rect(shade,34,-128,220,130)
   for(let j of [0,210]){rect(shade,j,-195,72,200);poly('#772546',j-10,-195,j+36,-261,j+82,-195);rect(gold,j+32,-162,9,24)}
  }
  c.restore()
 }
 c.restore()
}

// Każdy dodatkowy termin ma kartę do nauki przed rozpoczęciem rundy.
function notes(back){
 const p=level>>1
 const bank=historyBank[p][1]
 const rows=bank.filter(q=>q[0]==='Trop Miry').map(q=>q[3])
 const retry=data.errors.filter(id=>Math.floor(id/50)===p).map(id=>{
  const [,q,o,h,order]=bank[id%50]
  return '<strong>'+q+'</strong><br><em>'+(order?o.split('|').join(' → '):o.split('|')[0])+'</em><br>'+h
 })
 modal('notes','Historia · poziom '+(p+1),'Notatnik Miry',
 (retry.length?'<em>Powtórz po błędzie</em><br>'+retry.join('<br><br>')+'<br><br>':'')+
 (rows.length?'<em>Słowniczek dodatkowy</em><br>'+rows.join('<br><br>'):'Powtórz materiał z działu „'+entry[1]+'”. Tutaj pojawią się zadania do powtórki.'),
 [['Wróć',back,'primary']])
}
