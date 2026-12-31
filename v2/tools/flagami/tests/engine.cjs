process.env.TZ='Europe/Warsaw' // przed pierwszą datą: testy zmiany czasu
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=f=>fs.readFileSync(path.join(__dirname,'../src',f),'utf8')
const COUNT=Array.from({length:20},(_,i)=>[10,14,15,18].includes(i+1)?9:10)

function synthetic(){
 const levelNames=COUNT.map((_,i)=>'Etap '+(i+1)),countries=[],questions=[]
 COUNT.forEach((size,i)=>{for(let j=0;j<size;j++){
  const id='k'+(i+1)+'x'+j,name='Kraj '+id,capital='Miasto '+id
  countries.push({id,name,capital,region:'R',level:i+1,facts:Array.from({length:5},(_,f)=>({k:'miejsce',t:'Fakt '+f+' '+id}))})
  for(const kind of ['flag','capital','reverse','fact1','fact2','fact3']){
   if(j===3&&(kind==='capital'||kind==='reverse'))continue // część krajów bez pytań o stolicę
   questions.push({id:id+'-'+kind,country:id,kind,prompt:'?',answer:kind+' '+id,wrong:['źle 1 '+id,'źle 2 '+id]})
  }
 }})
 return {levelNames,countries,questions}
}
function real(){
 const missing=['levels.json','countries.json','questions.json'].filter(f=>!fs.existsSync(path.join(__dirname,'../src',f)))
 if(missing.length)return null
 const [levelNames,countries,questions]=['levels','countries','questions'].map(f=>JSON.parse(src(f+'.json')))
 return countries.length===196&&countries.some(c=>c.facts?.length)?{levelNames,countries,questions}:null
}

const check=(label)=>{
 const DAY=864e5,T0=new Date(2027,0,4,12).getTime(),rnd=n=>Math.floor(Math.random()*n)
 const copy=x=>JSON.parse(JSON.stringify(x))
 const blocked=g=>g.deck.map((k,j)=>k in g.taken?j:-1).filter(j=>j>=0)
 const at=(n)=>{const p=newProgress();p.unlocked=n;return p}
 const learn=(p,g)=>g.focus.forEach(k=>{if(!p.album.includes(k))p.album.push(k)}) // robi to ekran „Przed quizem”

 // Dane
 assert.equal(levelNames.length,20);assert.equal(countries.length,196)
 assert.equal(Object.keys(byId).length,196);assert.equal(Object.keys(byQ).length,questions.length)
 for(const c of countries){
  assert.equal(c.facts.length,5)
  const kinds=questions.filter(q=>q.country===c.id).map(q=>q.kind)
  assert.ok(['flag','fact1','fact2','fact3'].every(k=>kinds.includes(k)),c.id)
 }
 for(const q of questions){assert.ok(byId[q.country],q.id);assert.equal(q.wrong.length,2);assert.equal(new Set(q.wrong.concat(q.answer)).size,3,q.id)}
 levels.forEach((l,i)=>{
  assert.ok([9,10].includes(l.keys.length))})
 // Suwaki rodzica: trudność nigdy nie maleje wzdłuż trasy, rośnie z każdym suwakiem, domyślnie jest łagodna
 const at20=(c)=>{tune({...CONFIG,...c});return levels.map(l=>({...l}))}
 for(let ai=1;ai<=5;ai++)for(let pace=1;pace<=5;pace++)for(let time=1;time<=5;time++)at20({ai,pace,time}).forEach((l,i,a)=>{
  assert.ok([6,8,10].includes(l.pairs)&&l.memory>=1&&l.memory<=10&&l.accuracy>=.2&&l.accuracy<=.85&&l.sec>=12&&l.sec<=60&&l.need>=1&&l.need<=3)
  if(i)assert.ok(l.pairs>=a[i-1].pairs&&l.sec<=a[i-1].sec&&l.memory>=a[i-1].memory&&l.accuracy>=a[i-1].accuracy)
 })
 for(const n of [0,10,19]){for(let v=2;v<=5;v++){assert.ok(at20({ai:v})[n].accuracy>at20({ai:v-1})[n].accuracy);assert.ok(at20({pace:v})[n].pairs>=at20({pace:v-1})[n].pairs);assert.ok(at20({time:v})[n].sec>at20({time:v-1})[n].sec)}}
 assert.deepEqual(at20({pace:1}).map(l=>l.pairs),Array(20).fill(6))
 {const l=at20({});assert.deepEqual([0,19].map(i=>[l[i].pairs,l[i].sec,l[i].memory,l[i].accuracy,l[i].need]),[[6,40,2,.3,2],[8,34,4,.43,2]])}
 for(const bad of [null,{},{v:1,ai:9,pace:1,time:1},{v:2,ai:1,pace:1,time:1},'x'])assert.equal(tune(bad),CONFIG)
 { // dwie zaliczone rundy otwierają etap; zmiana suwaków w trakcie nie psuje rozdania; reset unieważnia rozdanie
  tune(CONFIG);const p=newProgress(),win=()=>{const g=startRound(1,p);g.stage='feedback';g.answers=g.quiz.map(id=>({id,0:byQ[id].answer,1:byQ[id].answer}));complete(p,g);return g}
  win();assert.equal(p.unlocked,1);win();assert.equal(p.unlocked,2);assert.equal(p.passes[1],2)
  const g=startRound(2,p),sec=g.rule.sec;tune({v:1,ai:5,pace:5,time:1});assert.ok(validRound(copy(g),p));g.stage='review';prepare(g);assert.equal(g.pending.ms,sec*1000)
  assert.equal(validRound(copy(g),{...p,reset:5}),false)
  const old=copy(startRound(1,p));delete old.rule;delete old.reset;assert.ok(validRound(old,p)) // zapis z wersji 1.3.0
 }
 tune({v:1,ai:3,pace:5,time:3})

 // Aero
 assert.equal(chooseBot(6,[3],[{i:0,k:'a'},{i:2,k:'a'}]),0)
 assert.equal(chooseBot(6,[3],[{i:0,k:'a'},{i:2,k:'a'}],0),2)

 function board(g,bot0=true){
  const seen=new Set([0,1]) // te dwie karty odsłania test przed wywołaniem
  while(g.stage==='board'){
   assert.ok(g.moves<2000)
   for(let i=0;i<2;i++){
    const free=g.deck.map((_,j)=>j).filter(j=>!blocked(g).includes(j)&&!g.opened.includes(j))
    // W trybie ludzi celowo losowe ruchy, w cpu obie strony grają pamięcią Aero.
    const ix=g.mode==='cpu'&&(g.turn||bot0)?chooseBot(g.deck.length,blocked(g),g.known,g.opened[0]):free[rnd(free.length)]
    assert.ok(openCard(g,ix));assert.ok(!openCard(g,ix));seen.add(ix)
    assert.ok(g.known.length<=(g.mode==='cpu'?levels[g.n-1].memory:0))
    assert.ok(g.known.every(o=>seen.has(o.i)&&g.deck[o.i]===o.k)) // tylko odsłonięte karty
   }
   const turn=g.turn,hit=settle(g)
   assert.equal(g.turn,hit?turn:1-turn)
  }
 }

 // Bliźniacze flagi: zaległa powtórka jednej nie trafia na planszę obok drugiej, także gdy obie są zaległe
 if(TWINS_.every(t=>t.every(k=>byId[k])))for(const [a,b] of TWINS_)for(let i=0;i<200;i++){
  const p=at(20);for(const k of [a,b])record(p,k+'-flag',false,T0)
  for(const n of [byId[a].level,byId[b].level,20]){
   const d=startRound(n,p,'cpu',T0).deck;assert.equal(d.length,2*levels[n-1].pairs)
   assert.ok(!(d.includes(a)&&d.includes(b)),a+' '+b);assert.ok(n!==20||d.includes(a)||d.includes(b))
  }
 }

 let rounds=0
 for(const mode of ['cpu','human'])for(const l of levels)for(let run=0;run<60;run++){
  const p=at(l.id),now=T0+run*DAY
  // zaległości z innych odblokowanych etapów
  if(run%3===0)for(let i=0;i<4;i++)record(p,questions[rnd(questions.length)].id,false,now-1000)
  const g=startRound(l.id,p,mode,now),ok=copy(p)
  const live=()=>assert.ok(validRound(copy(g),p),g.stage)
  live()
  assert.equal(new Set(g.focus).size,5);assert.ok(g.focus.every(k=>l.keys.includes(k)&&g.deck.includes(k)))
  assert.equal(g.deck.length,2*l.pairs);assert.equal(new Set(g.deck).size,l.pairs)
  assert.deepEqual(g.quiz.map(q=>byQ[q].country).sort(),g.focus.slice().sort())
  const due=[...new Set(dueReviews(p,now).map(q=>byQ[q].country))].filter(k=>byId[k].level<=l.id&&!g.focus.includes(k)).slice(0,2)
  const twin=k=>TWINS_.filter(t=>t.includes(k)).flat().filter(x=>x!==k)
  assert.ok(due.slice(0,l.pairs-5).every(k=>g.deck.includes(k)||twin(k).some(x=>g.deck.includes(x))))
  assert.ok(g.deck.every(k=>!twin(k).some(x=>g.deck.includes(x))),'bliźniacze flagi na planszy')
  assert.ok(g.deck.every(k=>byId[k].level<=l.id))
  openCard(g,0);live();openCard(g,1);live();settle(g)
  // Losowa część rozdania i zapis w środku
  board(g,run%2===0);live()
  assert.equal(points(g,0)+points(g,1),l.pairs)
  const good=[run%6,(run>>1)%6]
  for(let j=0;j<5;j++){
   prepare(g);live();const q=byQ[g.pending.id],bot=g.pending.bot
   prepare(g);assert.equal(g.pending.bot,bot)
   answer(g,'spoza listy');assert.equal(g.stage,'ask')
   assert.deepEqual(g.pending.choices.slice().sort(),q.wrong.concat(q.answer).sort())
   const say=w=>j<good[w]?q.answer:j%2?q.wrong[0]:null
   g.pending.ms=5
   answer(g,say(0))
   if(mode==='human'){
    assert.equal(g.stage,'pass');live();assert.equal(g.answers.length,j)
    assert.equal(g.pending.ms,l.sec*1000);assert.equal(g.pending.first,say(0));assert.equal(g.pending.bot,null)
    answer(g,q.answer);assert.equal(g.stage,'pass')
    passOn(g);live();answer(g,say(1));passOn(g)
   }
   assert.deepEqual(g.answers[j],{id:q.id,0:say(0),1:mode==='human'?say(1):bot})
   assert.equal(g.pending,null);assert.equal(g.stage,'feedback');live()
   if(j<4){complete(p,g,now);assert.equal(g.stage,'feedback')}
  }
  assert.equal(correct(g),good[0]);if(mode==='human')assert.equal(correct(g,1),good[1])
  complete(p,g,now);const once=copy(p);complete(p,g,now+1);assert.deepEqual(copy(p),once)
  assert.equal(g.stage,'result');live();assert.ok(validProgress(once))
  assert.equal(p.runs[l.id],1);assert.equal(p.best[l.id],good[0])
  assert.equal(p.unlocked,Math.min(20,l.id+(good[0]>=3&&l.need===1?1:0)))
  for(const a of g.answers){
   const right=a[0]===byQ[a.id].answer,was=ok.stats[a.id]||[0,0]
   assert.deepEqual(p.stats[a.id],[was[0]+right,was[1]+!right,now])
  }
  const w=points(g,1)>points(g,0)?1:0,mine=k=>Object.values(g.taken).includes(k)
  assert.equal(g.taken[winningCard(g)],mine(w)?w:1-w)
  const s=makeScore(g,[' Ala ','<b>'],now)
  assert.deepEqual(s.p.map(x=>x.name),['Ala',mode==='cpu'?'Aero':'b'])
  s.p.forEach((x,i)=>{assert.equal(x.pts,points(g,i));assert.equal(x.pts,x.pairs+2*x.quiz)})
  assert.ok(validBook(copy(addScore({v:1,list:[],del:[]},s))))
  rounds++
 }
 assert.ok(rounds>=2000)
 // 5 pytań, z których żadne nie jest rozstrzygnięte: remis pokazuje kartę gracza 0, brak par zwycięzcy – drugiego
 const tie={last:['a','b'],taken:{a:0,b:1},answers:[]}
 assert.equal(winningCard(tie),'a');assert.equal(winningCard({last:[null,'b'],taken:{b:1},answers:[1,2].map(()=>({id:questions[0].id,0:questions[0].answer,1:null}))}),'b')

 // Aero przy pierwszym ruchu trafia z częstością przypadku, więc nie zna zakrytych kart
 let hits=0;const tries=6000
 for(let i=0;i<tries;i++){
  const g=startRound(1,at(1));g.turn=1
  openCard(g,chooseBot(12,[],g.known));openCard(g,chooseBot(12,[],g.known,g.opened[0]))
  if(settle(g))hits++
 }
 assert.ok(Math.abs(hits/tries-1/11)<.02,'Aero '+hits/tries)

 // Zasięg: kraje w ≤3 rundach, przez cały czas i przy każdym poziomie gracza; wszystkie pytania
 const play=(p,n,now,skill)=>{
  const g=startRound(n,p,'cpu',now);learn(p,g)
  g.stage='feedback';g.answers=g.quiz.map(id=>({id,0:Math.random()<skill?byQ[id].answer:null,1:byQ[id].answer}));complete(p,g,now);return g
 }
 for(const l of levels)for(const skill of [0,.6,1]){
  const p=at(l.id),asked=new Set(),window=[];let now=T0
  for(let r=0;r<60;r++){
   const g=play(p,l.id,now+=DAY/2,skill);g.quiz.forEach(q=>asked.add(q));window.push(g.focus)
   if(r>1)assert.equal(new Set(window.slice(-3).flat()).size,l.keys.length)
  }
  assert.equal(asked.size,questions.filter(q=>byId[q.country].level===l.id).length,'etap '+l.id)
 }
 // Trudniejsze rodzaje częściej na końcu trasy
 const flags=n=>{let c=0;for(let i=0;i<400;i++)c+=startRound(n,at(n)).quiz.filter(q=>byQ[q].kind==='flag').length;return c}
 assert.ok(flags(1)>flags(20)*1.5)
 // Kolejność focus: nieznane, (długo pominięte), zaległe, najdawniejsze
 {
  const p=at(1),k=levels[0].keys,q=id=>questions.find(x=>x.country===id).id
  p.album=k.slice(3);k.slice(3).forEach((id,i)=>record(p,q(id),true,T0+(i?9:0)));record(p,q(k[9]),false,T0+9)
  const f=startRound(1,p,'cpu',T0+99).focus
  assert.deepEqual(f.slice(0,3).sort(),k.slice(0,3).sort());assert.deepEqual(f.slice(3),[k[9],k[3]])
  record(p,q(k[8]),true,T0+20);assert.equal(startRound(1,p,'cpu',T0+99).focus[3],k[3]) // dwie rundy przerwy wygrywają z powtórką
 }

 // Powtórki
 const id=questions[0].id,p=newProgress(),mid=(m,d)=>new Date(2027,m,d).getTime()
 record(p,id,true,T0);assert.deepEqual(p.review,{})
 let now=new Date(2027,2,27,23,30).getTime() // noc przed zmianą czasu na letni (28.03)
 record(p,id,false,now);assert.deepEqual(p.review[id],{b:0,due:now,t:now});assert.deepEqual(dueReviews(p,now),[id])
 record(p,id,true,now);assert.equal(p.review[id].due,mid(2,28))
 record(p,id,true,now+60e3);assert.equal(p.review[id].b,1) // przed terminem
 assert.deepEqual(dueReviews(p,mid(2,28)-1),[]);assert.deepEqual(dueReviews(p,mid(2,28)),[id])
 record(p,id,true,mid(2,28));assert.deepEqual([p.review[id].b,p.review[id].due],[2,mid(2,31)])
 assert.equal((mid(2,31)-mid(2,28))/36e5,71) // doba 23 h
 record(p,id,true,mid(2,31));assert.deepEqual([p.review[id].b,p.review[id].due],[3,mid(3,7)])
 assert.equal(openReviews(p),1)
 record(p,id,true,mid(3,7));assert.deepEqual([p.review[id].b,p.review[id].due],[4,0])
 assert.equal(openReviews(p),0);assert.deepEqual(dueReviews(p,mid(11,1)),[])
 record(p,id,false,mid(9,30)+60e3);record(p,id,true,mid(9,30)+60e3) // jesienna zmiana 31.10
 assert.equal(p.review[id].due,mid(9,31))
 record(p,id,true,mid(9,31));assert.equal(p.review[id].due,mid(10,3))
 assert.ok(validProgress(copy(p)))
 record(p,'nie-ma',false,now);assert.ok(!('nie-ma' in p.stats))
 // Kolejność i sesja
 {
  const s=newProgress(),ids=questions.slice(0,14).map(q=>q.id)
  s.review={obce:{b:0,due:0,t:0}};ids.forEach((q,i)=>s.review[q]={b:i%2,due:T0-i,t:T0-i})
  const list=dueReviews(s,T0)
  assert.equal(list.length,14);assert.deepEqual(list.slice(0,2),[ids[12],ids[10]]);assert.equal(list[7],ids[13])
  const r=startReview(s,T0);assert.equal(r.list.length,10)
  const first=reviewQuestion(r);assert.equal(reviewQuestion(r).choices,first.choices)
  assert.equal(answerReview(r,s,'x',T0),false);assert.equal(r.i,0)
  assert.equal(answerReview(r,s,null,T0),false);assert.equal(r.list.length,11);assert.equal(r.choices,null)
  while(r.i<10)assert.equal(answerReview(r,s,reviewQuestion(r).q.answer,T0),true)
  assert.equal(reviewQuestion(r).q.id,list[0]);answerReview(r,s,null,T0)
  assert.equal(r.list.length,11);assert.equal(reviewQuestion(r),null);assert.equal(r.ok,9)
  assert.equal(answerReview(r,s,null,T0),false)
 }
 // Opanowanie
 {
  const m=newProgress(),k=levels[0].keys[0],qs=questions.filter(q=>q.country===k)
  record(m,qs[0].id,true,T0);record(m,qs[0].id,true,T0);record(m,qs[1].id,true,T0);assert.ok(!mastered(m,k))
  record(m,qs[2].id,true,T0);assert.ok(mastered(m,k));assert.equal(levelMastered(m,1),1)
  record(m,qs[3].id,false,T0);assert.ok(!mastered(m,k));assert.ok(!mastered(m,'brak'))
 }

 // Nazwy
 for(const [a,b] of [['  Zażółć\t\n gęś ','Zażółć gęś'],['<img src="x">','img src=x'],["a&'`\\b",'ab'],['e\u0301\u202E\u200B\u0000','é'],['e\u200D\u0301','é'],['\u1FEFa','a'],['',''],[' \u200B ',''],[null,''],[{},''],['😀'.repeat(20),'😀'.repeat(16)],['123456789012345 789','123456789012345'],['\uD800a','a']])assert.equal(cleanName(a),b)
 for(let i=0;i<3000;i++){
  const s=String.fromCodePoint(...Array.from({length:rnd(30)},()=>rnd(4)?rnd(0x3000):rnd(0x10ffff))),c=cleanName(s)
  assert.equal(cleanName(c),c);assert.ok([...c].length<=16&&!/[<>&"'`\\]/.test(c))
  const v=newProgress();v.names=[c,''];assert.ok(validProgress(v))
 }

 // Wyniki i ranking
 const sc=(i,mode,a,x,b,y)=>({id:'s'+i,at:i,n:1,mode,p:[{name:a,pts:x,pairs:x%2,quiz:(x-x%2)/2},{name:b,pts:y,pairs:y%2,quiz:(y-y%2)/2}]})
 const book={v:1,list:[],del:[]}
 ;[sc(1,'human','ala',5,'Łukasz',3),sc(3,'cpu','ALA',2,'Aero',8),sc(2,'human','Łukasz',4,'Lena',4),sc(4,'cpu','Lena',9,'Aero',1)].forEach(s=>addScore(book,s))
 addScore(book,book.list[0]);assert.deepEqual(book.list.map(s=>s.id),['s4','s3','s2','s1']);assert.ok(validBook(copy(book)))
 assert.deepEqual(ranking(book),[
  {name:'Lena',games:2,wins:1,draws:1,points:13,best:9},{name:'ALA',games:2,wins:1,draws:0,points:7,best:5},{name:'Łukasz',games:2,wins:0,draws:1,points:7,best:4}])
 assert.deepEqual(ranking(book,'cpu').map(r=>r.name),['Lena','ALA']);assert.deepEqual(ranking(book,'human').map(r=>r.name),['ala','Łukasz','Lena'])
 assert.deepEqual(ranking({v:1,del:[],list:[sc(1,'human','Łucja',1,'Lena',1),sc(2,'human','Zoe',1,'Ćma',1)]}).map(r=>r.name),['Ćma','Lena','Łucja','Zoe'])
 const back=book.list[0];removeScore(book,'s4');addScore(book,back);assert.equal(book.list.length,3);assert.deepEqual(book.del,['s4'])
 for(let i=10;i<700;i++)addScore(book,sc(i,'cpu','A',1,'Aero',0))
 assert.equal(book.list.length,500);assert.equal(book.list[0].id,'s699')
 for(let i=0;i<600;i++)removeScore(book,'z'+i)
 assert.equal(book.del.length,500);assert.ok(book.del.includes('z599'));assert.ok(validBook(copy(book)))
 const gs=startRound(1,at(1),'human');assert.equal(new Set(Array.from({length:2000},()=>makeScore(gs,[],T0).id)).size,2000)
 assert.deepEqual(makeScore(gs,['',''],T0).p.map(x=>x.name),['Gracz 1','Gracz 2'])

 // Walidatory: dowolny JSON nie rzuca, znane uszkodzenia są odrzucane
 const future=newProgress();future.album=['nowy'];future.stats={'nowy-flag':[1,0,5]};future.review={'nowy-flag':{b:0,due:1,t:1}}
 assert.ok(validProgress(future));startRound(1,future);assert.deepEqual(dueReviews(future,T0),[])
 const junk=[undefined,null,0,-1,1.5,NaN,1e99,'','x','__proto__',true,[],[null],{},{a:1},[[]],JSON.parse('{"__proto__":1}')]
 const all=[validProgress,b=>validRound(b,at(20)),validBook]
 for(const v of junk)for(const f of all)assert.equal(f(v),false)
 for(const v of junk)assert.equal(validRound(startRound(1,at(1)),v),false)
 const samples=[]
 for(const mode of ['cpu','human'])for(const stage of ['board','review','ask','pass','feedback','result']){
  if(mode==='cpu'&&stage==='pass')continue
  const p=at(20),g=startRound(20,p,mode,T0);openCard(g,0)
  if(stage!=='board'){openCard(g,1);settle(g);board(g);if(stage!=='review')prepare(g)
   if(['pass','feedback'].includes(stage))answer(g,null)
   if(stage==='feedback'&&mode==='human'){passOn(g);answer(g,null)}
   if(stage==='result'){while(g.answers.length<5){answer(g,null);passOn(g);if(mode==='human')answer(g,null);prepare(g)}complete(p,g,T0)}}
  assert.equal(g.stage,stage);assert.ok(validRound(copy(g),p));samples.push([g,all[1]])
  const bad=f=>{const x=copy(g);f(x);assert.equal(validRound(x,p),false,stage+' '+f)}
  bad(x=>x.n=21);bad(x=>x.mode='x');bad(x=>x.focus[0]=x.focus[1]);bad(x=>x.deck.pop());bad(x=>x.quiz[0]=x.quiz[1]);bad(x=>x.known=[{i:0,k:'zz'}]);bad(x=>x.stage='inne');bad(x=>x.last=['zz',null]);bad(x=>x.answers=[{id:'x'}])
  if(stage==='ask'||stage==='pass'){bad(x=>x.pending=null);bad(x=>x.pending.ms=1e9);bad(x=>x.pending.choices[0]=x.pending.choices[1]);bad(x=>x.pending.who=mode==='cpu'?1:2);bad(x=>x.pending.bot=mode==='cpu'?null:'x')}
  else bad(x=>x.pending={})
  assert.equal(validRound(copy(g),at(19)),false)
 }
 {const p=at(5);play(p,5,T0,.5);p.names=['Ala','Jan'];samples.push([p,validProgress],[book,validBook])
  for(const f of [x=>x.version=2,x=>x.unlocked=21,x=>x.runs={21:1},x=>x.best={1:6},x=>x.album.push(x.album[0]),x=>x.stats.a=[1,2],x=>x.review.a={b:5,due:0,t:0},x=>x.names=['<b>',''],x=>x.names=['a']]){const x=copy(p);f(x);assert.equal(validProgress(x),false,String(f))}
  for(const f of [x=>x.v=2,x=>x.list.push(x.list[0]),x=>x.del.push(x.list[0].id),x=>x.list[0].p[0].name='<',x=>x.list[0].p[0].pts=99,x=>x.list=null]){const x=copy({...book,list:book.list.slice(0,5),del:[]});f(x);assert.equal(validBook(x),false,String(f))}
 }
 let rejected=0,fuzz=0
 for(const [value,valid] of samples)for(let i=0;i<1500;i++){
  let x=copy(value),o=x,key
  for(let depth=0;depth<5;depth++){const ks=Object.keys(o);if(!ks.length)break;key=ks[rnd(ks.length)];if(o[key]===null||typeof o[key]!=='object'||!rnd(3))break;if(depth<4&&Object.keys(o[key]).length)o=o[key];else break}
  if(rnd(4))o[key]=copy(junk[1+rnd(junk.length-1)]);else delete o[key]
  x=copy(x) // jak po odczycie z JSON
  const r=valid(x);assert.equal(typeof r,'boolean');fuzz++
  if(!r)rejected++
  else if(valid===validBook){ranking(x);addScore(x,sc(1e4,'cpu','A',1,'Aero',0))}
  else if(valid===validProgress){for(const n of [1,x.unlocked])startRound(n,x,'human',T0);openReviews(x);levelMastered(x,1);reviewQuestion(startReview(x,T0))}
  else{points(x,0);winningCard(x);if(x.stage==='board'){const b=blocked(x);x.opened.length<2&&openCard(x,chooseBot(x.deck.length,b,x.known,x.opened[0]))}else{passOn(x);answer(x,null);prepare(x)}}
 }
 assert.ok(rejected>fuzz*.6)
 console.log('OK ('+label+'): '+rounds+' rund, 20 etapów, 196 krajów, '+questions.length+' pytań, '+fuzz+' uszkodzonych zapisów')
}
const run=(label,d)=>new Function('assert','levelNames','countries','questions','label',"'use strict';"+src('engine.js')+'\n;('+check.toString()+')(label)')(assert,d.levelNames,d.countries,d.questions,label)
run('dane syntetyczne',synthetic())
const d=real()
if(d)run('dane gry',d);else console.log('Pominięto dane gry: src/*.json nie mają jeszcze 196 krajów z ciekawostkami')
