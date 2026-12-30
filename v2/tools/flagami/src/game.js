const $=id=>document.getElementById(id),root=$('root'),modal=$('modal');
const key='flagami.web.v2',host=window.frameElement?.flagamiHost;
const initial=()=>({version:2,unlocked:1,runs:{},best:{},album:[],g:null});
function warn(){$('warning').textContent='Zapis niedostępny. Wynik pozostanie tylko w tej sesji.'}
let readOnly=false;
function valid(p){
 const int=(v,lo,hi)=>Number.isInteger(v)&&v>=lo&&v<=hi;
 const map=(m,hi)=>m&&Object.getPrototypeOf(m)===Object.prototype&&Object.entries(m).every(([k,v])=>levels.some(l=>String(l.id)===k)&&int(v,0,hi));
 const country=k=>typeof k==='string'&&Object.hasOwn(byId,k);
 if(p.version!==2||!int(p.unlocked,1,10)||!map(p.runs,1e9)||!map(p.best,5)||!Array.isArray(p.album)||!p.album.every(country)||new Set(p.album).size!==p.album.length)return false;
 const r=p.g;
 if(r===null)return true;
 if(!int(r.n,1,p.unlocked)||!['board','review','ask','feedback','result'].includes(r.stage)||!int(r.turn,0,1)||!int(r.reading,0,4))return false;
 const l=levels[r.n-1],d=r.deck,t=r.taken;
 if(!Array.isArray(d)||d.length!==l.pairs*2||!d.every(k=>country(k)&&d.filter(v=>v===k).length===2)||!l.keys.every(k=>d.includes(k)))return false;
 if(!t||Object.getPrototypeOf(t)!==Object.prototype||!Object.entries(t).every(([k,v])=>d.includes(k)&&int(v,0,1))||!Array.isArray(r.last)||r.last.length!==2||!r.last.every((k,i)=>k===null?!Object.values(t).includes(i):country(k)&&t[k]===i))return false;
 if((r.stage==='board')!==(Object.keys(t).length<l.pairs))return false;
 const free=i=>int(i,0,d.length-1)&&!(d[i] in t);
 if(!Array.isArray(r.opened)||r.opened.length>2||!r.opened.every(free)||new Set(r.opened).size!==r.opened.length||!Array.isArray(r.known)||r.known.length>l.memory||!r.known.every(o=>free(o.i)&&o.k===d[o.i]))return false;
 if(!Array.isArray(r.quiz)||r.quiz.length!==5||!l.keys.every(k=>r.quiz.some(id=>typeof id==='string'&&byQ[id]?.country===k))||!Array.isArray(r.answers)||r.answers.length>5)return false;
 const options=id=>byQ[id].wrong.concat(byQ[id].answer);
 if(!r.answers.every((a,i)=>a.id===r.quiz[i]&&(a[0]===null||options(a.id).includes(a[0]))&&options(a.id).includes(a[1])))return false;
 if(r.stage==='ask'){
  const a=r.pending;
  return r.answers.length<5&&a.id===r.quiz[r.answers.length]&&Array.isArray(a.choices)&&a.choices.length===3&&options(a.id).every(x=>a.choices.includes(x))&&a.choices.includes(a.bot)&&Number.isFinite(a.ms)&&a.ms>=0&&a.ms<=l.sec*1000
 }
 return r.stage==='result'?r.answers.length===5:r.stage==='feedback'?r.answers.length>0:r.answers.length===0
}
function load(){
 try{
  const raw=host?host.read():localStorage.getItem(key);
  if(raw){const p=JSON.parse(raw);if(!valid(p))throw Error();return p}
  const p=initial();
  if(!host){
   const old=JSON.parse(localStorage.getItem('flagami-v1')||'null');
   if(Array.isArray(old?.album))p.album=countries.filter(c=>old.album.includes(c.iso3)).map(c=>c.id)
  }
  return p
 }catch{readOnly=true;warn();return initial()}
}
let progress=load(),g=progress.g,selected=g?.n||progress.unlocked,job=0,clock=0,deadline=0,paused=false,screen='',world=false,bookPage=0;
function save(){if(readOnly)return;try{const s=JSON.stringify(progress);if(host)host.write(s);else localStorage.setItem(key,s)}catch{warn()}}
const img=(k,c='')=>'<img alt="'+(['quizflag','bigflag'].includes(c)?byId[k].flagAlt:'')+'" class="'+c+'" src="'+art[k]+'">';
const brand='<div class="brand">'+img('mark')+'Flagami</div>';
const btn=(a,t,c='',extra='')=>'<button data-a="'+a+'" class="'+c+'" '+extra+'>'+t+'</button>';
const topbar=(content='')=>'<header>'+brand+content+'</header>';
const badge=(s)=>'<span class="badge">'+s+'</span>';
const stop=()=>{clearTimeout(job);clearInterval(clock);deadline=0};
function setPage(name,view){
 stop();screen=name;root.innerHTML=view;window.scrollTo(0,0);
 const title=root.querySelector('h1, #turn');if(title){title.tabIndex=-1;title.focus({preventScroll:true})}
}
function collection(){return btn('album','Album <b>'+progress.album.length+'/50</b>','book')}
function home(){
 const l=levels[selected-1],resume=g&&g.stage!=='result'&&selected===g.n;
 const deck=l.keys.map((k,i)=>'<div class="ticket" style="--spin:'+[-10,7,-4,9,-7][i]+'deg">'+img(k)+'<span>'+byId[k].name+'</span></div>').join('');
 const path=levels.map(x=>btn('select-'+x.id,'<strong>'+x.id+'</strong><span>'+(progress.best[x.id]>=3?'✓ '+progress.best[x.id]+'/5':x.id>progress.unlocked?'<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="6" width="12" height="10" rx="2" fill="currentColor"/><path d="M5 7V5a3 3 0 1 1 6 0v2" stroke="currentColor" stroke-width="2" fill="none"/></svg>':'•••')+'</span>',x.id===selected?'current':'','aria-label="Poziom '+x.id+' '+x.name+'" '+(x.id>progress.unlocked?'disabled':''))).join('');
 setPage('home',topbar(collection()+btn('help','?','round','aria-label="Zasady gry"')+(host?btn('exit','Wyjdź'):''))+
 '<section class="cover"><div class="intro">'+badge('POZIOM '+l.id+' / 10')+'<h1>'+l.name+'</h1><p>'+l.pairs+' par flag &nbsp;·&nbsp; 5 pytań &nbsp;·&nbsp; '+l.sec+' s na odpowiedź</p><p class="hint">Zagraj z pilotem Aero. Znajdź pary, poznaj kraje i odpowiedz na co najmniej 3 pytania, by zaliczyć etap.</p><div class="row">'+btn('start',resume?'Wznów grę':'Graj z Aero →','primary')+btn('study','Poznaj kraje')+'</div></div><div class="passports">'+deck+'</div></section><section><div class="routeTitle"><h2>Trasa wyprawy</h2><small>'+Object.values(progress.best).filter(n=>n>=3).length+' z 10 etapów</small></div><div class="route">'+path+'</div></section>')
}
function start(){
 if(selected>progress.unlocked)return;
 if(g&&g.stage!=='result'&&g.n!==selected){modal.innerHTML='<h2>Zacząć inną rundę?</h2><p>Stracisz bieżące rozdanie. Album i ukończone poziomy zostaną.</p>'+btn('replace','Rozpocznij rundę','primary')+btn('close','Anuluj');modal.showModal();return}
 if(!g||g.stage==='result')fresh();else play()
}
function fresh(){g=progress.g=startRound(selected,progress.runs[selected]||0);save();play()}
const duel=()=>'<div class="score"><span>Ty <b>'+points(g,0)+'</b></span><i>:</i><span>Aero <b>'+points(g,1)+'</b></span></div>';
const bar=()=>topbar(duel()+btn('pause','<svg width="20" height="20" viewBox="0 0 20 20" fill="white"><path d="M4 2h4v16H4zm8 0h4v16h-4z"/></svg>','round','aria-label="Pauza"'));
function play(){paused=false;switch(g.stage){
 case 'board':board();break;
 case 'review':review();break;
 case 'ask':ask();break;
 case 'feedback':feedback();break;
 case 'result':result();break;
}}
function board(){
 setPage('board',bar()+'<div class="row spread">'+badge('ETAP '+g.n)+'<span aria-live="polite" id="turn"></span><span id="pairs"></span></div><div class="grid size'+g.deck.length+'">'+g.deck.map((k,i)=>'<button data-a="flip-'+i+'" class="card"><span class="back">'+img('plane')+'</span><span class="face" aria-hidden="true">'+img(k)+'</span></button>').join('')+'</div><footer><span id="tip" aria-live="polite"></span>'+btn('help','Zasady','small')+'</footer>');updateBoard()
}
function updateBoard(note){
 clearTimeout(job);save();
 $('turn').textContent=g.turn?'Ruch Aero':'Twój ruch';
 $('pairs').textContent='Pary '+Object.keys(g.taken).length+'/'+g.deck.length/2;
 $('tip').textContent=note||(g.turn?'Zapamiętaj, co odkrywa Aero.':'Odsłoń dwie takie same flagi.');
 root.querySelectorAll('.card').forEach((b,i)=>{
  const k=g.deck[i],hit=k in g.taken,up=hit||g.opened.includes(i);
  b.classList.toggle('open',up);b.classList.toggle('matched',hit);b.classList.toggle('theirs',g.taken[k]===1);
  b.lastChild.dataset.title=hit?(g.taken[k]?'Aero':'Ty')+' · '+byId[k].name:'';
  b.setAttribute('aria-label','Karta '+(i+1)+', '+(up?byId[k].name:'zakryta')+(hit?', '+(g.taken[k]?'Aero':'Twoja'):''));
  b.setAttribute('aria-disabled',String(Boolean(up||g.turn||g.opened.length===2)))
 });
 if(paused)return;
 if(g.opened.length===2){job=setTimeout(()=>{
   const k=g.deck[g.opened[0]],hit=settle(g);save();
   if(g.stage==='review'){review();return}
   updateBoard(hit?'Para! '+byId[k].name+'. Kolejny ruch.':'Różne flagi. Zmiana gracza.')
 },950)}
 else if(g.turn)job=setTimeout(()=>{
   const blocked=g.deck.map((k,i)=>k in g.taken?i:-1).filter(i=>i>=0);
   pick(chooseBot(g.deck.length,blocked,g.known,g.opened[0]))
 },700)
}
function pick(i){if(!paused&&openCard(g,i))updateBoard(byId[g.deck[i]].name)}
function addAlbum(k){if(k&&!progress.album.includes(k))progress.album.push(k);save()}
let studyPos=0;
function review(study=false){
 const l=levels[study?selected-1:g.n-1],i=study?studyPos:g.reading,k=l.keys[i];world=false;
 if(!study)addAlbum(k);
 setPage(study?'study':'review',(study?topbar(btn('home','Wróć')):bar())+'<div class="row spread">'+badge((study?'TRENING':'PRZED QUIZEM')+' · '+(i+1)+' / 5')+'<small>Zapamiętaj flagę, stolicę i ciekawostkę</small></div>'+country(k)+'<div class="row spread">'+btn('prev','← Wstecz','',i?'':'disabled')+btn('next',i<4?'Następny kraj →':study?'Koniec nauki':'Rozpocznij quiz →','primary')+'</div>')
}
const geo=Object.fromEntries(Object.entries(atlas).map(([k,s])=>[k,new Path2D(s)]));
function draw(k){
 const canvas=$('atlas'),ctx=canvas.getContext('2d'),[x,y,h]=byId[k].view;
 ctx.resetTransform();ctx.fillStyle='#99d7ef';ctx.fillRect(0,0,1200,600);
 ctx.translate(600,300);const s=world?600/180:600/h;
 ctx.scale(world?s:s*Math.cos(y*Math.PI/180),s);if(!world)ctx.translate(-x,y);
 ctx.lineWidth=1.6/s;ctx.strokeStyle='#cbb7a1';ctx.fillStyle='#fff3dc';ctx.lineJoin='round';
 for(const [id,p] of Object.entries(geo)){if(id===k)continue;ctx.fill(p,'evenodd');ctx.stroke(p)}
 ctx.shadowColor='#612d1b66';ctx.shadowBlur=6;ctx.shadowOffsetY=3;ctx.fillStyle='#f53724';ctx.fill(geo[k],'evenodd');ctx.shadowColor='transparent';
 if(world){ctx.beginPath();ctx.arc(x,-y,11,0,Math.PI*2);ctx.strokeStyle='#132d81';ctx.lineWidth=1.2;ctx.stroke()}
}
function country(k){
 const c=byId[k];
 requestAnimationFrame(()=>{if($('atlas')?.dataset.k===k)draw(k)});
 return '<section class="reward"><div class="copy"><div class="row">'+img(k,'bigflag')+'<h1>'+c.name+'</h1></div><h2>'+c.region+' · stolica '+c.capital+'</h2><p>'+c.fact+'</p><small>UNESCO · wpis '+c.source.split('/').at(-2)+' &nbsp; / &nbsp; KSNG · 2025</small></div><div><canvas id="atlas" data-k="'+k+'" width="1200" height="600" role="img" aria-label="'+c.name+', '+c.region+'"></canvas><div class="row spread"><small>Natural Earth</small>'+btn('scale','Pokaż świat','small')+'</div></div></section>'
}
function questionView(q){
 const c=byId[q.country];
 return '<section class="question">'+(q.kind==='flag'?img(c.id,'quizflag'):q.kind==='capital'?'<h2>'+c.name+'</h2>':q.kind==='reverse'?'<h2>'+c.capital+'</h2>':'')+'<h1>'+q.prompt+'</h1></section>'
}
function ask(){
 const r=g.pending,q=byQ[r.id],total=levels[g.n-1].sec*1000;
 setPage('ask',bar()+'<div class="row spread">'+badge('QUIZ · '+(g.answers.length+1)+' / 5')+'<span id="sec" role="timer"></span></div><progress id="time" max="'+total+'" value="'+r.ms+'"></progress>'+questionView(q)+'<div class="answers">'+r.choices.map((s,i)=>btn('answer-'+i,s)).join('')+'</div>');
 deadline=performance.now()+r.ms;
 function tick(){
  const left=Math.max(0,deadline-performance.now());
  $('sec').textContent=Math.ceil(left/1000)+' s';$('time').value=left;
  if(left<=0)respond(null)
 }
 clock=setInterval(tick,80);tick()
}
function respond(choice){
 if(g.stage!=='ask'||paused)return;
 if(performance.now()>=deadline)choice=null;
 stop();answer(g,choice);save();feedback()
}
function feedback(){
 const a=g.answers.at(-1),q=byQ[a.id],c=byId[q.country];
 setPage('feedback',bar()+badge('QUIZ · '+g.answers.length+' / 5')+'<div class="feedback"><h1>'+(a[0]===null?'Czas minął':a[0]===q.answer?'Brawo! +2 pkt':'Zapamiętaj na później')+'</h1><p>'+q.prompt+'</p><div class="row">'+img(c.id,'smallflag')+'<h2>'+q.answer+'</h2></div><p>'+(q.kind==='fact'?c.fact:c.name+' · stolica — '+c.capital)+'</p><p class="small">Ty · '+(a[0]??'brak odpowiedzi')+' &nbsp; / &nbsp; Aero · '+a[1]+(a[1]===q.answer?' (+2 pkt)':'')+'</p></div>'+btn('continue',g.answers.length===5?'Zobacz wynik':'Kolejne pytanie →','primary'))
}
function result(){
 const a=points(g,0),b=points(g,1),k=winningCard(g),passed=correct(g)>=3,who=g.last[0]===k?'Twoja ostatnia para':'Ostatnia para Aero';
 addAlbum(k);world=false;
 setPage('result',topbar(duel())+'<div class="row spread"><h2>'+(a===b?'Remis':a>b?'Wygrywasz!':'Wygrywa Aero')+' · Quiz '+correct(g)+'/5</h2>'+badge(passed?g.n===10?'KAMPANIA UKOŃCZONA':'ETAP ZALICZONY':'CEL · 3/5 W QUIZIE')+'</div><div>'+who+'</div>'+country(k)+'<div class="row">'+(passed&&g.n<10?btn('advance','Poziom '+(g.n+1)+' →','primary'):'')+btn('repeat','Zagraj ponownie',passed?'':'primary')+btn('album','Album')+btn('home','Trasa')+'</div>')
}
function album(){
 const l=levels[bookPage];
 setPage('album',topbar(btn('return','Wróć'))+'<h1>Album · '+progress.album.length+'/50</h1><h2>'+l.id+'. '+l.name+'</h2><div class="tiles">'+l.keys.map(k=>progress.album.includes(k)?btn('read-'+k,img(k)+byId[k].name):btn('locked',img('plane')+'Do odkrycia','','disabled')).join('')+'</div><div class="row spread">'+btn('bookprev','←','',bookPage===0?'disabled':'aria-label="Poprzednia strona"')+'<span>Strona '+(bookPage+1)+' / 10</span>'+btn('booknext','→','',bookPage===9?'disabled':'aria-label="Następna strona"')+'</div><small>Po rundzie poznasz pięć krajów. Ostatnia para zwycięzcy daje dodatkową kartę, jeśli nie masz jej jeszcze w albumie.</small>')
}
let fromResult=false;
function suspend(){
 if(paused)return;
 if(screen==='ask'&&deadline){g.pending.ms=Math.max(0,deadline-performance.now());save()}
 paused=true;stop()
}
function pause(help=false){
 suspend();
 modal.innerHTML='<h2>'+(help?'Jak grać?':'Pauza')+'</h2>'+(help?'<p>Na zmianę odkrywacie po dwie karty. Para daje punkt i kolejny ruch. Aero pamięta do '+levels[selected-1].memory+' ostatnio widzianych kart.</p><p>Po planszy przeczytaj pięć kart. W quizie oboje odpowiadacie na te same pytania. Dobra odpowiedź daje 2 punkty. Czas na poziomie '+selected+' to '+levels[selected-1].sec+' s na pytanie.</p><p>Wygrywa wyższy wynik. Przy remisie zobaczysz swoją ostatnią parę. Do zaliczenia etapu wystarczą 3 trafienia w quizie, nawet jeśli Aero wygra pojedynek.</p>':'')+btn('close','Wróć','primary')+(screen!=='home'?btn('route','Zapisz i wróć na trasę'):'');
 modal.showModal()
}
function closeModal(){modal.close();paused=false;if(screen==='board')updateBoard();if(screen==='ask')ask()}
function act(command){
 const [a,v]=command.split('-'),n=Number(v);
 switch(a){
 case 'select':if(n<=progress.unlocked){selected=n;home()}break;
 case 'exit':host?.exit();break;
 case 'start':start();break;
 case 'replace':modal.close();fresh();break;
 case 'home':home();break;
 case 'help':pause(true);break;
 case 'pause':pause();break;
 case 'close':closeModal();break;
 case 'route':modal.close();paused=false;home();break;
 case 'flip':if(screen==='board'&&!g.turn)pick(n);break;
 case 'study':studyPos=0;review(true);break;
 case 'next':case 'prev':{
 const delta=a==='next'?1:-1;
 if(screen==='study'){studyPos+=delta;studyPos>4?home():review(true)}
 else if(g.stage==='review'){
  if(g.reading===4&&delta===1){prepare(g);save();ask()}
  else{g.reading+=delta;review()}
 }break}
 case 'scale':world=!world;draw($('atlas').dataset.k);document.querySelector('[data-a="scale"]').textContent=world?'Pokaż region':'Pokaż świat';break;
 case 'answer':if(g.stage==='ask')respond(g.pending.choices[n]);break;
 case 'continue':if(g.stage==='feedback'){if(g.answers.length===5)complete(progress,g);else prepare(g);save();play()}break;
 case 'advance':selected=g.n+1;fresh();break;
 case 'repeat':selected=g.n;fresh();break;
 case 'album':fromResult=screen==='result';bookPage=fromResult?byId[winningCard(g)].level-1:selected-1;album();break;
 case 'bookprev':bookPage--;album();break;
 case 'booknext':bookPage++;album();break;
 case 'read':if(progress.album.includes(v)){world=false;setPage('read',topbar(btn('back','Wróć do albumu'))+country(v))}break;
 case 'return':fromResult?result():home();break;
 case 'back':album();break;
 }
}
modal.addEventListener('cancel',e=>{e.preventDefault();closeModal()});
document.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(b&&!b.disabled)act(b.dataset.a)});
function background(){if(['board','ask'].includes(screen)&&!modal.open)pause()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)background()});
window.addEventListener('pagehide',background);
if(host)host.onLeave=()=>{suspend();save()};
home()
