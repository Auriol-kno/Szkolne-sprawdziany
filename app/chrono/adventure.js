const key='impuls-campaign-v1', letters='POWRÓT'
const fresh=()=>({v:1,level:0,best:0,cp:[],loot:[],done:[],easy:false,rank:[],bonus:[],friends:[],rounds:[]})
let data=fresh(),saved=true
try{Object.assign(data,JSON.parse(localStorage.getItem(key)||'{}'))}catch{saved=false}
let level,entry,blocks,finds,gates,finish,base,stages,extraJump,drops=0,sceneTime=0
const have=()=>finds.filter(a=>a[4]).length
const total=()=>data.loot.flat().filter(Boolean).length
// Nie zmieniaj identyfikatorów 0–20 zapisanych w wersji 1.0.7.
const puzzleId=(l,i)=>(i%2?0:21)+l*3+Math.floor(i/2)
const questionAt=(l,i)=>i%2?chapters[l][7+(i-1)/2]:missions[l][i/2]
const solved=(l,i)=>data.done.includes(puzzleId(l,i))
const chapterDone=l=>l===6?data.won:data.best>l
const word=()=>[...letters].map((s,i)=>chapterDone(i)?s:'·').join(' ')
function save(){
 data.level=level;data.cp[level]=checkpoint;data.loot[level]=finds.map(a=>!!a[4])
 if(!hero)return
 data.rounds[level]={x:hero.x,y:hero.y,vx:hero.vx,vy:hero.vy,face:hero.face,floor:blocks.indexOf(hero.floor),age,elapsed,extraJump,drops,cool,shield,broken:stages.map(b=>b.broken),race:!!data.race,finished:hero.x>=finish-5&&!!hero.floor}
 try{localStorage.setItem(key,JSON.stringify(data));saved=true}catch{saved=false}
}
function course(l){
 level=l;entry=chapters[l];blocks=[];finds=[];gates=[];base=[];stages=[]
 let x=300;blocks.push([-100,x,357])
 entry[6].forEach((pattern,j)=>{
  let h=357
  for(let i=0;i<pattern.length;i++){
   let kind=pattern[i],n=i+7*j+11*l,phase=kind==='m'?1:kind==='r'?0:kind==='!'?2:kind==='+'?3:kind==='~'?4:null
   let gap=kind==='m'||kind==='r'?0:68+n*23%64
   if(pattern[i-1]==='+')gap=170
   if(i===0&&j===0&&l===0)gap=48
   let w=phase===0||phase===1?396:kind==='^'?390:kind==='!'?180:218+n*13%65
   h=phase===0||phase===1?h:clamp(h+[-58,30,43,-30,18,-50,60][n%7],278,390)
   x+=gap
   let b=[x,x+w,h,phase];b.base=h;b.broken=0;blocks.push(b);stages.push(b)
   if(kind==='^')blocks.push([x+76,x+w-44,h-105,null,'secret'])
   if(i===pattern.indexOf('^')||!pattern.includes('^')&&i===Math.floor(pattern.length/2)){
    finds.push([x+w*.5,h-(kind==='^'?153:52),entry[5].split('|')[j],'',data.loot[l]?.[j]])
   }
   x+=w
  }
  x+=74
  base.push([x,x+430,348]);blocks.push(base[j]);gates.push(x+174);x+=430
 })
 finish=x+135;blocks.push([x,x+480,348])
}
function say(s,d=2.1){notice=s;until=now+d}
function respawn(){
 let x=checkpoint<0?132:gates[checkpoint],b=checkpoint<0?blocks[0]:base[checkpoint]
 hero={x,y:b[2],vx:0,vy:0,face:1,floor:b};age=0;walk=fall=buffer=flash=0;coyote=.1
 cam=clamp(x-W*.29,0,Math.max(0,finish+345-W));particles=[];held.clear();releasePad();extraJump=true
 for(let b of blocks)b.broken=0
}
function start(l=data.level,replay=false){
 course(l);elapsed=0;until=0;checkpoint=replay?-1:data.cp[l]??-1;respawn();drops=0
 setup()
 const r=!replay&&data.rounds[l]
 if(r){
  elapsed=r.elapsed;age=r.age;extraJump=r.extraJump;drops=r.drops;cool=r.cool;shield=r.shield;data.race=r.race
  stages.forEach((b,i)=>b.broken=r.broken[i]||0)
  hero={x:r.x,y:r.y,vx:r.vx,vy:r.vy,face:r.face,floor:blocks[r.floor]||null}
  if(hero.floor)hero.y=hero.floor[2]
  cam=clamp(r.x-W*.29,0,Math.max(0,finish+345-W));locate()
 }
 $('brand').textContent='CHRONO / '+(l+1)+'·7'
 $('bar').value=0
 save()
 if(data.won&&l===6&&!replay&&(!r||r.finished))ending()
 else if(checkpoint>=0&&!solved(level,checkpoint))resume()
 else if(r&&elapsed>0&&!r.finished)pause()
 else if(r?.finished)complete()
 else if(checkpoint>=0&&!chapterDone(l))resume()
 else intro()
}
const article=document.querySelector('article')
function modal(kind,tag,title,body,buttons){
 mode=kind;buffer=0;held.clear();releasePad();$('panel').hidden=false
 article.innerHTML='<div class="tag">'+tag+'</div><h1>'+title+'</h1><p>'+body+'</p><div id="actions"></div>'
 if(embedded)buttons.push(['Wyjdź do gier',leave])
 for(let [label,fn,style] of buttons){
  let b=document.createElement('button');b.textContent=label;b.className=style||'';b.onclick=()=>{wake();tone(560,.07);fn(b)};$('actions').appendChild(b)
 }
 article.scrollTop=0;article.dataset.view=kind
}
function intro(){
 modal('intro','CHRONO / IMPULS  ·  '+(level+1)+' / 7  ·  '+(entry[0]||'FINAŁ'),entry[1],entry[3]+'<br><em>'+goal(level).label+'</em><br>Przesuń kciuk w bok, w górę lub w dół. Przy strażniku przytrzymaj ⚡. W wyścigu każda pozostała sekunda daje 10 pkt.<br><span class="fact">'+entry[4]+'</span>',[[data.race?'Start na czas →':'Ruszaj →',()=>{save();resume()},'primary'],['Wyścig '+(data.race?'✓':'○')+' · '+limit+' s',()=>{data.race=!data.race;save();intro()}],['Mapa',map],['Ranking',()=>board(intro)],['Sterowanie',()=>help(intro)]])
}
function map(){
 modal('map','Kronika  ·  ◆ '+total()+' / 42','Szlak czasu',word()+atlas()+'Umowna trasa gry · '+(saved?'Postęp na tym urządzeniu':'Brak dostępu do zapisu'),[
 ...chapters.map((e,i)=>[(i>data.best?'🔒 ':chapterDone(i)?'✓ ':'')+ (i+1)+'. '+(e[0]||'Finał')+' · '+e[1]+'  '+(data.loot[i]||[]).filter(Boolean).length+'/6',()=>{if(i<=data.best)start(i,chapterDone(i)&&data.rounds[i]?.finished)},i>data.best?'locked':'row']),
 ['Wróć',data.won&&level===6?ending:pause],...(chapterDone(6)?[['Zakończenie',ending,'primary']]:[])])
 article.querySelectorAll('.locked').forEach(b=>b.disabled=true)
}
function help(back){
 modal('help','Poradnik podróżnika','Sterowanie','Lewy panel steruje biegiem. Im dalej w bok, tym szybciej. Ruch w górę to skok, w dół to szybkie opadanie lub zejście z górnej półki. Na klawiaturze użyj strzałek lub A / D, W / S i spacji. Możesz skoczyć drugi raz w powietrzu.<br><br>⌛ lub E zmienia epokę. Przerywany most stanie się solidny. Pomarańczowe deski pękają, zielone wybijają w górę.<br><br>Przytrzymaj ⚡ lub F, aby naprawić roboty. Na małe możesz też wskoczyć. Przeskakuj różowe pułapki. Każdy strażnik bramy wymaga kilku impulsów.<br><br>P — pauza. R — wróć do flagi. Po trzech upadkach w pauzie czeka pomoc kruka. Misja dodatkowa daje 300 punktów za komplet wskazanych pamiątek lub naprawionych robotów. Jeśli widzisz oba cele, wykonaj oba. Strażnicy liczą się osobno. Graj poziomo.',[['Wróć',back,'primary']])
}
function pause(){
 if(mode==='puzzle')return
 save()
 modal('pause',entry[1]+' · '+(checkpoint+1)+'/6 flag','Pauza',entry[4]+'<br><em>'+goal(level).label+'</em><br>'+(saved?'Runda zapisana · '+score()+' pkt':'Zapis niedostępny')+' · ◆ '+have()+'/6',[
 ['Wznów',resume,'primary'],['Zapisz rundę',b=>{save();b.textContent=saved?'Zapisano ✓':'Brak miejsca'}],['Ranking',()=>board(pause)],['Do flagi',()=>{respawn();resume()}],['Mapa',map],['Sterowanie',()=>help(pause)],['Ułatwienia '+(data.easy?'✓':'○'),()=>{data.easy=!data.easy;save();pause()}],['Album',album],...(drops>=3&&checkpoint<5?[['Pomoc kruka →',()=>{checkpoint++;drops=0;respawn();save();resume()},'primary']]:[])])
}
function album(){
 modal('album','Zebrano ◆ '+total()+'/42','Pamiątki',chapters.map((e,i)=>'<b>'+(e[0]||'Finał')+'</b> · '+(e[5].split('|').filter((s,j)=>data.loot[i]?.[j]).join(', ')||'—')).join('<br>'),[['Wróć',pause,'primary']])
}
function resume(){
 mode='play';$('panel').hidden=true;held.clear();releasePad();buffer=0
 if(checkpoint>=0&&!solved(level,checkpoint))puzzle(checkpoint)
}
function puzzle(i){
 const [name,question,options,hint,order]=questionAt(level,i),items=options.split('|')
 let seq=items.slice(1).concat(items[0]),at=0
 for(let j=seq.length-1;j>0;j--){let a=Math.floor(Math.random()*(j+1));[seq[a],seq[j]]=[seq[j],seq[a]]}
 if(seq.every((v,k)=>v===items[k]))seq.reverse()
 function pick(b){
  if(b.textContent!==items[at]){tone(190);$('feedback').textContent='Spróbuj inaczej. '+hint;return}
  b.disabled=true;at++;tone(540+at*110)
  $('answer').textContent=items.slice(0,at).join(' → ')
  $('feedback').textContent=''
  if(!order||at===items.length){
   data.done.push(puzzleId(level,i));save()
   modal('result','Zagadka '+(i+1)+'/6  ·  rozwiązana','Przejście otwarte',items.slice(0,at).join(order?' → ':'')+'<br><br>'+hint,[['Dalej →',resume,'primary']])
  }
 }
 modal('puzzle',(entry[0]||'Finał')+'  ·  Zagadka '+(i+1)+'/6',name,question+'<br><em id="answer">'+(order?'Dotykaj po kolei':'Wybierz odpowiedź')+'</em><br><span id="feedback" aria-live="polite"></span>',
 [...seq.map(s=>[s,pick,'option']),['Wskazówka',()=>{$('feedback').textContent=hint},'hint']])
}
function complete(){
 tone(440,.7,1760);data.best=Math.max(data.best,Math.min(6,level+1));save()
 if(data.race){data.bonus[level]=Math.max(data.bonus[level]||0,Math.max(0,Math.ceil(limit-elapsed))*10);save()}
 if(level===6){ending();return}
 modal('clear','Pieczęć '+(level+1)+' / 6 · ◆ '+have()+'/6','Litera '+letters[level]+' · '+score()+' pkt','<em>'+word()+'<br>'+goal(level).label+'</em><br><br>'+entry[4]+'<br><br>Dalej · '+chapters[level+1][1],[['Kolejna wyprawa →',()=>start(level+1),'primary'],['Mapa',map]])
}
function ending(){
 data.won=true;save();sceneTime=0;cam=Math.max(0,finish-W*.82)
 modal('end','CHRONO  /  FINAŁ   ·   Zagadki '+data.done.length+'/42','Czas znów płynie · '+score()+' pkt','Mira wyskakuje z bramy. Zegar rusza, a Atrament kradnie wam ostatnią kanapkę. „Chciałam zatrzymać tamten dzień” – mówi Mira. „To zróbmy sobie następny!”<br><br><em>POWRÓT  ·  ◆ '+total()+'/42</em><br>'+(total()===42?'Komplet! Zdobywasz tytuł Strażnika Czasu.':'W kronice pozostały miejsca na ukryte pamiątki.')+(data.recorded?'':'<br><label>Pseudonim do rankingu na tym urządzeniu<input id="nick" autocomplete="off" maxlength="14" placeholder="np. Sokół"></label>'),[...(data.recorded?[]:[['Zapisz wynik',record,'primary']]),['Ranking',()=>board(ending)],['Mapa wypraw',map,'primary'],['Album',album],['Nowa wyprawa',()=>modal('again','Nowa gra','Zacząć od nowa?','Ranking zostanie. Nowa wyprawa zastąpi dotychczasową.',[['Anuluj',ending],['Zaczynam',()=>{data={...fresh(),rank:data.rank};start(0,true)}]])]])
}
