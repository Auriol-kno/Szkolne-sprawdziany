const key='impuls-campaign-v1', letters='POWRÓT'
const fresh=()=>({v:1,edition:2,cards:[],errors:[],level:0,best:0,cp:[],loot:[],done:[],easy:false,rank:[],bonus:[],friends:[],rounds:[]})
let data=fresh(),saved=true,classic=false,list=rounds,alternate=null
try{
 const old=JSON.parse(localStorage.getItem(key)||'{}')
 if(old.edition===2){
  alternate=old.alternate||null;delete old.alternate;Object.assign(data,old)
  classic=!!old.classic;list=classic?chapters:rounds
 }else if(old.cp){alternate={...fresh(),...old,classic:true};data.easy=old.easy}
}catch{saved=false}
function switchCampaign(){
 save()
 const prev=data
 data=alternate||fresh();alternate=prev;classic=!!data.classic;list=classic?chapters:rounds
 start(data.level)
}
const lastRound=()=>list.length-1
const maxLoot=()=>classic?42:540
let hearts=5,losses=0,duel=0
let level,entry,blocks,finds,gates,finish,base,stages,extraJump,drops=0,sceneTime=0
const have=()=>finds.filter(a=>a[4]).length
const total=()=>data.loot.flat().filter(Boolean).length
// Nie zmieniaj identyfikatorów 0–20 zapisanych w wersji 1.0.7.
const puzzleId=(l,i)=>classic?(i%2?0:21)+l*3+Math.floor(i/2):l*10+i
const questionAt=(l,i)=>!classic?historyBank[l>>1][1][data.cards[l][i]]:i%2?chapters[l][7+(i-1)/2]:missions[l][i/2]
const solved=(l,i)=>data.done.includes(puzzleId(l,i))&&!(data.pending?.[l]?.includes(i))
const chapterDone=l=>l===lastRound()?data.won:data.best>l
const word=()=>[...letters].map((s,i)=>chapterDone(i)?s:'·').join(' ')
function save(){
 if(rehearsal)return
 data.level=level;data.cp[level]=checkpoint;data.loot[level]=finds.map(a=>!!a[4])
 if(!hero)return
 data.rounds[level]={x:hero.x,y:hero.y,vx:hero.vx,vy:hero.vy,face:hero.face,floor:blocks.indexOf(hero.floor),age,elapsed,extraJump,drops,cool,shield,hearts,losses,duel,hp:bots.at(-1)?.hp,broken:stages.map(b=>b.broken),race:!!data.race,mission,finished:mission?!!mission.finished:hero.x>=finish-5&&!!hero.floor}
 try{localStorage.setItem(key,JSON.stringify({...data,alternate}));saved=true}catch{saved=false}
}
function course(l){
 level=l;entry=list[l];blocks=[];finds=[];gates=[];base=[];stages=[]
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
 if(replay&&!classic){data.pending??={};data.pending[l]=list[l][6].map((_,i)=>i)}
 deal(l,replay);hearts=5;duel=losses=0;course(l);elapsed=0;until=0;checkpoint=replay?-1:data.cp[l]??-1;respawn();drops=0
 setup()
 const r=!replay&&data.rounds[l]
 if(r){
  hearts=r.hearts??5;losses=r.losses||0;duel=r.duel||0
  if(r.hp!=null)bots.at(-1).hp=r.hp
  elapsed=r.elapsed;age=r.age;extraJump=r.extraJump;drops=r.drops;cool=r.cool;shield=r.shield;data.race=r.race
  stages.forEach((b,i)=>b.broken=r.broken[i]||0)
  hero={x:r.x,y:r.y,vx:r.vx,vy:r.vy,face:r.face,floor:blocks[r.floor]||null}
  if(hero.floor)hero.y=hero.floor[2]
  cam=clamp(r.x-W*.29,0,Math.max(0,finish+345-W));locate()
 }
 prepareMission(r);tapped=false
 $('brand').textContent='CHRONO / '+(classic?l+1:(1+(l>>1))+'.'+(1+l%2))
 $('maxloot').textContent=' / '+gates.length
 $('bar').value=0
 save()
 if(data.won&&l===lastRound()&&!replay&&(!r||r.finished))ending()
 else if(checkpoint>=0&&!solved(level,checkpoint))resume()
 else if(r&&(elapsed>0||mission?.started)&&!r.finished)pause()
 else if(r?.finished)complete()
 else if(checkpoint>=0&&!chapterDone(l))resume()
 else intro()
}
const article=document.querySelector('article')
function modal(kind,tag,title,body,buttons){
 if(timeStop&&kind!=='locked')return
 mode=kind;buffer=0;held.clear();releasePad();$('panel').hidden=false
 article.innerHTML='<div class="tag">'+tag+'</div><h1>'+title+'</h1><p>'+body+'</p><div id="actions"></div>'
 if(!classic&&['intro','pause','clear'].includes(kind))buttons.splice(1,0,['Notatnik Miry',()=>notes(kind==='intro'?intro:kind==='clear'?complete:pause)])
 if(!classic&&['intro','pause','clear','end'].includes(kind))buttons.push(['Muzeum',()=>museum(({intro,pause,clear:complete,end:ending})[kind])])
 if(alternate&&['intro','pause','end','clear','map'].includes(kind))buttons.push([classic?'Nowy szlak · 30 poziomów':'Pierwsza wyprawa · 7 etapów',switchCampaign])
 if(rehearsal&&!['lab','select','puzzle','result'].includes(kind))buttons.splice(1,0,['Inna plansza',lab])
 if(embedded)buttons.push(['Wyjdź do gier',leave])
 for(let [label,fn,style] of buttons){
  let b=document.createElement('button');b.textContent=label;b.className=style||'';b.onclick=()=>{wake();tone(560,.07);fn(b)};$('actions').appendChild(b)
 }
 article.scrollTop=0;article.dataset.view=kind
}
function intro(){
 const info=mission?tips[mission.type]:
 'Przesuń kciuk w bok, w górę lub w dół. Przytrzymaj ⚡ przy strażniku. Gdy zobaczysz różową falę, skocz. W wyścigu każda pozostała sekunda daje 10 pkt.'
 modal('intro','CHRONO / IMPULS · '+caption(level)+' · '+entry[0],entry[1],entry[3]+'<br><em>'+campaignGoal()+'</em><br>'+info+'<br><span class="fact">'+entry[4]+'</span>'+skillInfo(),[[data.race?'Start na czas →':'Ruszaj →',()=>{save();resume()},'primary'],['Wyścig '+(data.race?'✓':'○')+' · '+limit+' s',()=>{data.race=!data.race;save();intro()}],['Mapa',map],['Ranking',()=>board(intro)],['Sterowanie',()=>help(intro)]])
}
function help(back){
 if(mission){modal('help','Poradnik',names[mission.type],tips[mission.type]+'<br>Panel dotykowy lub strzałki · spacja to skok, F to impuls. P wstrzymuje grę.',[['Wróć',back,'primary']]);return}
 modal('help','Poradnik podróżnika','Sterowanie','Lewy panel steruje biegiem. Im dalej w bok, tym szybciej. Ruch w górę to skok, w dół to szybkie opadanie lub zejście z górnej półki. Na klawiaturze użyj strzałek lub A / D, W / S i spacji. Możesz skoczyć drugi raz w powietrzu.<br><br>⌛ lub E zmienia epokę. Przerywany most stanie się solidny. Pomarańczowe deski pękają, zielone wybijają w górę.<br><br>Przytrzymaj ⚡ lub F, aby naprawić roboty. Na małe możesz też wskoczyć. Przeskakuj różowe pułapki. Strażnik wysyła różową falę. Przeskocz ją i użyj impulsu, gdy zniknie osłona. Rozwiązanie zagadki przywraca jeden segment energii. Po utracie pięciu segmentów wracasz do flagi, zachowując odpowiedzi i postęp starcia.<br><br>P — pauza. R — wróć do flagi. Po trzech upadkach w pauzie czeka pomoc kruka. Misja dodatkowa daje 300 punktów za komplet wskazanych pamiątek lub naprawionych robotów. Jeśli widzisz oba cele, wykonaj oba. Strażnicy liczą się osobno. Graj poziomo.',[['Wróć',back,'primary']])
}
function pause(){
 if(mode==='puzzle')return
 save()
 modal('pause',entry[1]+' · '+(checkpoint+1)+'/'+gates.length+' flag','Pauza',entry[4]+'<br><em>'+campaignGoal()+'</em><br>'+(saved?'Runda zapisana · '+score()+' pkt':'Zapis niedostępny')+' · ◆ '+have()+'/'+gates.length,[
 ['Wznów',resume,'primary'],['Zapisz rundę',b=>{save();b.textContent=saved?'Zapisano ✓':'Brak miejsca'}],['Ranking',()=>board(pause)],...(!mission?[['Do flagi',()=>{respawn();resume()}]]:[]),['Mapa',map],['Sterowanie',()=>help(pause)],['Ułatwienia '+(data.easy?'✓':'○'),()=>{data.easy=!data.easy;save();pause()}],['Album',album],...(!mission&&drops>=3&&checkpoint<gates.length-1?[['Pomoc kruka →',()=>{checkpoint++;drops=0;respawn();save();resume()},'primary']]:[])])
}
function album(){
 modal('album','Zebrano ◆ '+total()+'/'+maxLoot(),'Pamiątki',list.map((e,i)=>'<b>'+(e[0]||'Finał')+'</b> · '+(e[5].split('|').filter((s,j)=>data.loot[i]?.[j]).join(', ')||'—')).join('<br>'),[['Wróć',pause,'primary']])
}
function resume(){
 if(timeStop)return
 mode='play';$('panel').hidden=true;held.clear();releasePad();buffer=0
 if(checkpoint>=0&&!solved(level,checkpoint))puzzle(checkpoint)
 else if(mission)nextRoom()
}
function puzzle(i){
 const [name,question,options,hint,order]=questionAt(level,i),items=options.split('|')
 let seq=items.slice(1).concat(items[0]),at=0
 for(let j=seq.length-1;j>0;j--){let a=Math.floor(Math.random()*(j+1));[seq[a],seq[j]]=[seq[j],seq[a]]}
 if(order&&seq.every((v,k)=>v===items[k]))seq.reverse()
 function pick(b){
  if(b.textContent!==items[at]){
   if(!classic){data.missed=true;let id=(level>>1)*50+data.cards[level][i];if(!data.errors.includes(id)){data.errors.push(id);save()}}
   tone(190);$('feedback').textContent='Spróbuj inaczej. '+hint;return}
  b.disabled=true;at++;tone(540+at*110)
  $('answer').textContent=items.slice(0,at).join(' → ')
  $('feedback').textContent=''
  if(!order||at===items.length){
   if(!classic&&!data.missed)data.errors=data.errors.filter(id=>id!==(level>>1)*50+data.cards[level][i])
   data.missed=false
   if(data.pending?.[level])data.pending[level]=data.pending[level].filter(k=>k!==i)
   if(!data.done.includes(puzzleId(level,i)))data.done.push(puzzleId(level,i))
   hearts=Math.min(5,hearts+(!classic&&data.best>=48?2:1));save()
   modal('result','Zagadka '+(i+1)+'/'+gates.length+' · rozwiązana',mission?.type===4?'Materiał zdobyty!':'Przejście otwarte',items.slice(0,at).join(order?' → ':'')+'<br><br>'+hint,[['Dalej →',resume,'primary']])
  }
 }
 modal('puzzle',(['Trop Miry','Trzy zamki','Rozsypanka','Szyfr kruka'].includes(name)?'Słowniczek · ':'')+(entry[0]||'Finał')+'  ·  Zagadka '+(i+1)+'/'+gates.length,name,question+'<br><em id="answer">'+(order?'Dotykaj po kolei':'Wybierz odpowiedź')+'</em><br><span id="feedback" aria-live="polite"></span>',
 [...seq.map(s=>[s,pick,'option']),['Wskazówka',()=>{$('feedback').textContent=hint},'hint']])
}
function complete(){
 tone(440,.7,1760);data.best=Math.max(data.best,Math.min(lastRound(),level+1));save()
 if(data.race){data.bonus[level]=Math.max(data.bonus[level]||0,Math.max(0,Math.ceil(limit-elapsed))*10);save()}
 if(level===lastRound()){ending();return}
 const title=mission?.type===4?'Osada gotowa! Wygrywasz!':classic?'Litera '+letters[level]:mainBoss(level)?'Pieczęć zdobyta!':level%2?'Poziom ukończony!':'Czas na wyzwanie!'
 modal('clear',caption(level)+' · ◆ '+have()+'/'+gates.length,title+' · '+score()+' pkt',(mission?.type===4?skyline(mission.buildings):'')+'<em>'+campaignGoal()+'</em><br>'+list[level+1][1]+' · '+names[routeType(level+1)],[['Dalej →',()=>travel(level+1),'primary'],['Mapa',map]])
}
function ending(){
 data.won=true;save();sceneTime=0;cam=Math.max(0,finish-W*.82)
 modal('end','CHRONO  /  FINAŁ   ·   Zagadki '+data.done.length+'/'+maxLoot(),'Czas znów płynie · '+score()+' pkt','Mira wyskakuje z bramy. Zegar rusza, a Atrament kradnie wam ostatnią kanapkę. „Chciałam zatrzymać tamten dzień” – mówi Mira. „To zróbmy sobie następny!”<br><br><em>POWRÓT  ·  ◆ '+total()+'/'+maxLoot()+'</em><br>'+(total()===maxLoot()?'Komplet! Zdobywasz tytuł Strażnika Czasu.':'W kronice pozostały miejsca na ukryte pamiątki.')+(data.recorded?'':'<br><label>Pseudonim do rankingu na tym urządzeniu<input id="nick" autocomplete="off" maxlength="14" placeholder="np. Sokół"></label>'),[...(data.recorded?[]:[['Zapisz wynik',record,'primary']]),['Ranking',()=>board(ending)],['Mapa wypraw',map,'primary'],['Album',album],['Nowa wyprawa',()=>modal('again','Nowa gra','Zacząć od nowa?','Ranking zostanie. Nowa wyprawa zastąpi dotychczasową.',[['Anuluj',ending],['Zaczynam',()=>{data={...fresh(),rank:data.rank,classic,errors:data.errors,previous:historyBank.map((_,p)=>[...(data.cards[p*2]||[]),...(data.cards[p*2+1]||[])])};start(0,true)}]])]])
}
