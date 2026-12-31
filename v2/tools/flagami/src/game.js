const $=id=>document.getElementById(id),root=$('root'),modal=$('modal');
// iOS 15.0–15.3 nie zna <dialog>: ta sama treść jako zwykła warstwa
if(!modal.showModal){modal.showModal=()=>{modal.open=true;modal.setAttribute('open','');modal.classList.add('plain')};modal.close=()=>{modal.open=false;modal.removeAttribute('open')}}
const host=window.frameElement?.flagamiHost;
const KEY='sprawdziany-flagami',DRAFT=KEY+'-draft',SCORES=KEY+'-wyniki',CONFIG_KEY=KEY+'-rodzic';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function warn(){$('warning').textContent='Zapis niedostępny. Wynik pozostanie tylko w tej sesji.'}
const locked={};
const read=k=>host?host.read(k):localStorage.getItem(k);
/* Uszkodzonego zapisu nie nadpisujemy: gra działa wtedy w pamięci. */
function load(k,ok,empty){
 try{const raw=read(k);if(!raw)return empty();const v=JSON.parse(raw);if(ok(v))return v;throw Error()}catch{locked[k]=true;warn();return empty()}
}
function write(k,v){if(locked[k])return false;try{const s=JSON.stringify(v);host?host.write(k,s):localStorage.setItem(k,s);return true}catch{warn();return false}}
let progress=load(KEY,validProgress,newProgress),book=load(SCORES,validBook,()=>({v:1,list:[],del:[]}));
/* ustawienia rodzica: siła Aero, tempo, czas */
const setup=()=>{try{return tune(JSON.parse(read(CONFIG_KEY)||'null'))}catch{return tune(null)}};
let cfg=setup();
let g=load(DRAFT,d=>d===null||validRound(d,progress),()=>null);
if(locked[DRAFT]){delete locked[DRAFT];g=null;$('warning').textContent=''} // samo rozdanie można bezpiecznie zacząć od nowa
let selected=g?.n||progress.unlocked,mode=g?.mode||'cpu',job=0,clock=0,deadline=0,paused=false,screen='',world=false,bookPage=0,rep=null,scoreMode='all';
const saveDraft=()=>write(DRAFT,g),save=()=>{write(KEY,progress);saveDraft()};
const flagsN=countries.length;
/* rodzic mógł w tym czasie wyzerować grę albo zmienić ustawienia */
function refresh(){
 cfg=setup();if(locked[KEY])return;
 const p=load(KEY,validProgress,newProgress);
 if((p.reset||0)!==(progress.reset||0)){progress=p;g=null;selected=1;write(DRAFT,null)}
 if(!locked[SCORES])book=load(SCORES,validBook,()=>book)
}
const passesOf=n=>progress.passes?.[n]||0;
const cleared=n=>n<progress.unlocked||n===20&&passesOf(20)>=levels[19].need;
const img=(k,c='')=>'<img alt="'+(['quizflag','bigflag'].includes(c)?esc(byId[k].flagAlt):'')+'" class="'+c+'" src="'+art[k]+'">';
const brand='<div class="brand">'+img('mark')+'<span>Flagami</span></div>';
const btn=(a,t,c='',extra='')=>'<button data-a="'+a+'" class="'+c+'" '+extra+'>'+t+'</button>';
const topbar=(content='',c='')=>'<header class="'+c+'">'+brand+content+'</header>';
const badge=(s,c='')=>'<span class="badge '+c+'">'+s+'</span>';
const stop=()=>{clearTimeout(job);clearInterval(clock);deadline=0};
const human=()=>g?.mode==='human';
document.documentElement.style.setProperty('--sab',(host?.inset?.()||0)+'px');
window.addEventListener('resize',()=>{document.documentElement.style.setProperty('--sab',(host?.inset?.()||0)+'px');screen==='board'?fit():paint();hint()});
const nameOf=i=>human()?progress.names[i]||'Gracz '+(i+1):i?'Aero':'Ty';
const mark='<i class="mk"></i>'; // znak gracza: koło (1) albo romb (2), kolor z klasy p0/p1
const who=(i,t=esc(nameOf(i)))=>'<span class="who p'+i+'">'+mark+t+'</span>';
const plural=(n,a,b,c)=>n+' '+(n===1?a:n%10>1&&n%10<5&&(n%100<10||n%100>20)?b:c);
const svg=d=>'<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+d+'</svg>';
const icon={
 zoom:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15.5 15.5 6 6M7 10h6"/><path class="v" d="M10 7v6"/></svg>',
 pause:'<svg width="20" height="20" viewBox="0 0 20 20" fill="white" aria-hidden="true"><path d="M4 2h4v16H4zm8 0h4v16h-4z"/></svg>',
 lock:'<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="6" width="12" height="10" rx="2" fill="currentColor"/><path d="M5 7V5a3 3 0 1 1 6 0v2" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
 cpu:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12 22 3l-6 18-4-7z" fill="currentColor"/><path d="m12 14 10-11L9 13z" fill="#fff" opacity=".45"/></svg>',
 two:'<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="8" cy="7" r="4"/><circle cx="17" cy="8" r="3.2"/><path d="M1 21c0-5 3-8 7-8s7 3 7 8zm15.5 0c0-3-1-5.5-2.6-7.2 1-.6 2-.8 3.1-.8 3.4 0 6 2.6 6 8z"/></svg>',
 rep:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7"/></svg>',
 book:svg('<path d="M2 4c4-1 7 0 9 2v15c-2-2-5-3-9-2zm20 0c-4-1-7 0-9 2v15c2-2 5-3 9-2z"/>'),
 yes:'<svg class="tick" viewBox="0 0 16 16" role="img" aria-label="dobrze"><path d="m2 8.5 4 4 8-9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 no:'<svg class="tick" viewBox="0 0 16 16" role="img" aria-label="źle"><path d="m3 3 10 10M13 3 3 13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
 n:svg('<path d="M21 3C9 3 3 8 3 15c0 1.5.4 2.8 1 4l-2 2 1.5 1.5 2.2-2.2C13 23 21 17 21 3zM7.5 17.5 6 16 14.5 8.5z" fill-rule="evenodd"/>'),
 m:svg('<path d="M12 1.5A7.5 7.5 0 0 0 4.5 9c0 5.5 7.5 13.5 7.5 13.5S19.5 14.5 19.5 9A7.5 7.5 0 0 0 12 1.5zM12 6a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" fill-rule="evenodd"/>'),
 h:svg('<path d="M12 2 2 7v2h20V7zM4 11h3v7H4zm6.5 0h3v7h-3zm6.5 0h3v7h-3zM2 20h20v2H2z"/>'),
 c:svg('<path d="M8 4v11.2A3.8 3.8 0 1 0 10 18.5V9l9-2v6.2a3.8 3.8 0 1 0 2 3.3V1z"/>'),
 l:svg('<path d="M12 2.5 1.5 11.5H5V21h5v-6h4v6h5v-9.5h3.5z"/>'),
 cup:'<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2h12v2h4v3c0 3-2 5-5 5.3A6 6 0 0 1 13 15v3h4v4H7v-4h4v-3a6 6 0 0 1-4-2.7C4 12 2 10 2 7V4h4zm0 4H4v1c0 1.4.7 2.4 2 2.8zm12 0v3.8c1.3-.4 2-1.4 2-2.8V6z"/></svg>'
};
/* Ekran = nagłówek, jedna przewijana część i stały pasek na dole. */
function setPage(name,view,dock=''){
 stop();screen=name;root.innerHTML=view;root.className='s-'+name;
 const body=document.createElement('div');body.className='body';
 for(const e of [...root.children])if(!e.matches('header,.party'))body.append(e);
 root.append(body);
 if(dock)root.insertAdjacentHTML('beforeend','<nav class="dock">'+dock+'</nav>');
 root.insertAdjacentHTML('beforeend',btn('more','<span aria-hidden="true">↓</span>','more','tabindex="-1" aria-label="Przewiń niżej"'));
 body.addEventListener('scroll',hint,{passive:true});requestAnimationFrame(()=>{hint();paint()});
 const title=root.querySelector('h1, #turn');if(title){title.tabIndex=-1;title.focus({preventScroll:true})}
}
function hint(){
 const b=root.querySelector('.body'),m=root.querySelector('.more');if(!b||!m)return;
 const d=root.querySelector('.dock');m.style.bottom=(d?d.offsetHeight:0)+10+'px';
 m.classList.toggle('on',b.scrollTop<40&&b.scrollHeight-b.clientHeight>60)
}
/* przerywana linia lotu przez środki etapów; co drugi rząd biegnie w lewo */
function trail(cols){
 const pt=n=>{const r=Math.floor(n/cols),c=r%2?cols-1-n%cols:n%cols;return [(c+.5)/cols*100,(r+(n%2?.41:.295))*100]};
 const line=to=>{let d='M'+pt(0);for(let n=1;n<to;n++){const [a,b]=pt(n-1),[x,y]=pt(n),turn=n%cols===0,k=x>50?60/cols:-60/cols;d+=turn?'C'+[x+k,b,x+k,y,x,y]:'Q'+[(a+x)/2,(b+y)/2+(n%2?14:-14),x,y]}return d};
 return '<svg class="trail t'+cols+'" viewBox="0 0 100 '+levels.length/cols*100+'" preserveAspectRatio="none" aria-hidden="true"><path d="'+line(levels.length)+'"/><path class="flown" d="'+line(progress.unlocked)+'"/></svg>'
}
function home(){
 refresh();if(selected>progress.unlocked)selected=progress.unlocked;
 const l=levels[selected-1],resume=g&&g.stage!=='result'&&selected===g.n&&mode===g.mode,due=dueReviews(progress,Date.now()).length;
 const deck=l.keys.slice(0,5).map((k,i)=>'<div class="ticket" style="--spin:'+[-10,7,-4,9,-7][i]+'deg">'+img(k)+'<span>'+byId[k].short+'</span></div>').join('');
 const path=levels.map(x=>{
  const done=cleared(x.id),shut=x.id>progress.unlocked,m=shut?0:levelMastered(progress,x.id),here=x.id===progress.unlocked&&!done;
  return btn('select-'+x.id,'<strong>'+x.id+'</strong><span>'+(shut?icon.lock:done?icon.yes+(progress.best[x.id]||0)+'/5':x.need>1&&passesOf(x.id)?passesOf(x.id)+' z '+x.need:here?'teraz':'otwarty')+'</span>'+(!m?'':'<i style="--m:'+m/x.keys.length*100+'%"></i>')+(here?icon.cpu:''),(x.id===selected?'current':'')+(done?' done':'')+(here?' here':''),'aria-label="Etap '+x.id+' '+x.name+(shut?', zamknięty':(done?', ukończony':'')+(x.id===selected?', wybrany':'')+', opanowane kraje '+m+' z '+x.keys.length)+'" '+(shut?'disabled':''))
 }).join('');
 setPage('home',topbar(btn('album','Album <b>'+progress.album.length+'/'+flagsN+'</b>','book')+btn('help','?','round','aria-label="Zasady gry"')+(host?btn('exit','Wyjdź','exit'):''))+
 '<section class="cover"><div class="intro">'+badge('ETAP '+l.id+' / '+levels.length)+'<h1>'+l.name+'</h1><p><span>'+plural(l.keys.length,'kraj','kraje','krajów')+'</span> <span>'+l.pairs+' par flag</span> <span>'+l.sec+' s na odpowiedź</span></p>'+
 '<div class="modes" role="group" aria-label="Z kim grasz?">'+btn('mode-cpu',icon.cpu+'<span>Z komputerem<small>Aero · '+AI_NAMES[cfg.ai-1]+'</small></span>',mode==='cpu'?'on':'','aria-pressed="'+(mode==='cpu')+'"')+btn('mode-human',icon.two+'<span>Z człowiekiem<small>Na jednym ekranie</small></span>',mode==='human'?'on':'','aria-pressed="'+(mode==='human')+'"')+'</div>'+
 btn('start',(resume?'Wznów grę':'Graj')+icon.cpu,'primary go')+'</div><div class="passports">'+deck+'</div></section>'+
 '<section class="tools">'+btn('study',icon.book+'<span>Poznaj kraje<small>Bez punktów</small></span>')+btn('repeats',icon.rep+'<span>Powtórki<small>'+(due?plural(due,'pytanie czeka','pytania czekają','pytań czeka'):'Dziś nic nie czeka')+'</small></span>',due?'due':'')+btn('scores',icon.cup+'<span>Wyniki<small>'+(book.list.length?plural(book.list.length,'zapisana gra','zapisane gry','zapisanych gier'):'Ranking graczy')+'</small></span>')+'</section>'+
 '<section><div class="routeTitle"><h2>Trasa wyprawy</h2><small>'+levels.filter(l=>cleared(l.id)).length+' z '+levels.length+' etapów</small></div><div class="route">'+trail(10)+trail(5)+path+'</div></section>')
}
const field=(i,label,v)=>'<label class="name">'+label+'<input id="name'+i+'" maxlength="16" autocomplete="off" autocapitalize="words" spellcheck="false" value="'+esc(v)+'" placeholder="np. Orzeł"></label>';
function takeNames(){for(const i of [0,1]){const f=$('name'+i);if(f)progress.names[i]=cleanName(f.value)}}
const sameNames=()=>progress.names[0]!==''&&progress.names[0].toLocaleLowerCase('pl')===progress.names[1].toLocaleLowerCase('pl');
function start(){
 if(selected>progress.unlocked)return;
 if(g&&g.stage!=='result'&&(g.n!==selected||g.mode!==mode)){modal.innerHTML='<h2>Zacząć inną rundę?</h2><p>Stracisz bieżące rozdanie. Album, wyniki i ukończone etapy zostaną.</p>'+btn('replace','Rozpocznij rundę','primary')+btn('close','Anuluj');modal.showModal();return}
 if(g&&g.stage!=='result')play();else begin()
}
function begin(){
 if(mode==='cpu'){fresh();return}
 modal.innerHTML='<h2>Kto gra?</h2><p>Wpiszcie pseudonimy. Quiz też jest na zmianę: każdy odpowiada na to samo pytanie.</p>'+field(0,who(0,'Pierwszy gracz'),progress.names[0])+field(1,who(1,'Drugi gracz'),progress.names[1])+'<p id="duelMsg" role="status"></p>'+btn('duel','Zaczynamy','primary')+btn('close','Anuluj');
 if(!modal.open)modal.showModal()
}
function fresh(){refresh();if(selected>progress.unlocked)selected=progress.unlocked;g=startRound(selected,progress,mode,Date.now());save();play()}
const onMove=()=>g.stage==='board'?g.turn:g.stage==='ask'&&human()?g.pending.who:g.stage==='pass'?1:-1;
const duel=()=>'<div class="score">'+[0,1].map(i=>'<span class="p'+i+(onMove()===i?' on':'')+'">'+mark+'<em>'+esc(nameOf(i))+'</em><b>'+points(g,i)+'</b></span>').join('')+'</div>';
const bar=()=>topbar(duel()+btn('pause',icon.pause,'round','aria-label="Pauza"'),'game');
function play(){paused=false;({board,review,ask,pass,feedback,result})[g.stage]()}
/* ---- plansza: zawsze cała na ekranie; dwa palce lub lupa przybliżają, jeden palec przesuwa ---- */
let zoom={s:1,x:0,y:0},noClick=0;
function board(){
 zoom={s:1,x:0,y:0};
 setPage('board',bar()+'<div class="row counts"><span aria-live="polite" id="turn"></span><span class="nums"><span>Pary <b id="pairs"></b></span><span>Ruchy <b id="moves"></b></span></span>'+btn('zoom',icon.zoom,'lens','aria-label="Przybliż planszę"')+'</div><div id="field"><div id="zoom"><div class="grid">'+g.deck.map((k,i)=>'<button data-a="flip-'+i+'" class="card"><span class="back">'+img('plane')+'</span><span class="face" aria-hidden="true">'+img(k)+'</span></button>').join('')+'</div></div><section id="last"></section></div><p id="tip" aria-live="polite"></p>');
 for(const e of root.querySelectorAll('.face img')){const f=()=>{const q=e.naturalWidth/e.naturalHeight;e.classList.toggle('full',q>1.36&&q<1.82)};e.complete?f():e.onload=f}
 gestures($('zoom'));lastKey='';updateBoard();fit()
}
function fit(){
 const f=$('field');if(!f)return;
 const W=f.clientWidth,H=f.clientHeight,n=g.deck.length,gap=Math.max(6,Math.min(14,W*.016)),wide=W>H*1.15,pad=5;
 const panel=wide?0:H>360?Math.max(150,H*.34):0,bw=(wide?W*.62:W)-2*pad,bh=H-panel-2*pad;let best={w:0};
 for(let c=2;c<=n;c++){if(n%c)continue;const r=n/c,w=Math.min((bw-gap*(c-1))/c,(bh-gap*(r-1))/r*1.55,250);if(w>best.w)best={w,c,r}}
 const {w,c,r}=best,h=w/1.55,z=$('zoom');
 z.style.width=(wide?w*c+gap*(c-1)+2*pad:W)+'px';z.style.height=(wide?H:h*r+gap*(r-1)+2*pad)+'px';
 const grid=z.firstChild;grid.style.cssText='gap:'+gap+'px;grid-template-columns:repeat('+c+','+w+'px);grid-auto-rows:'+h+'px';
 f.className=wide?'wide':'';$('last').hidden=!wide&&!panel;place();paint()
}
function place(){
 const z=$('zoom');if(!z)return;const w=z.clientWidth,h=z.clientHeight;
 zoom.s=Math.min(3,Math.max(1,zoom.s));zoom.x=Math.min(0,Math.max(w-w*zoom.s,zoom.x));zoom.y=Math.min(0,Math.max(h-h*zoom.s,zoom.y));
 z.firstChild.style.transform='translate('+zoom.x+'px,'+zoom.y+'px) scale('+zoom.s+')';z.classList.toggle('in',zoom.s>1.01);
 const b=root.querySelector('.lens');b.classList.toggle('on',zoom.s>1.01);b.setAttribute('aria-label',zoom.s>1.01?'Pokaż całą planszę':'Przybliż planszę')
}
function zoomAt(s,x,y){s=Math.min(3,Math.max(1,s));zoom.x=x-(x-zoom.x)*s/zoom.s;zoom.y=y-(y-zoom.y)*s/zoom.s;zoom.s=s;place()}
function gestures(z){
 const pts=new Map();let from=null,moved=false;
 const at=e=>{const r=z.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 const snap=()=>{const p=[...pts.values()];from={...zoom,p:p.map(v=>v.slice())}};
 z.addEventListener('pointerdown',e=>{if(!pts.size)moved=false;pts.set(e.pointerId,at(e));snap()});
 z.addEventListener('pointermove',e=>{
  if(!pts.has(e.pointerId))return;pts.set(e.pointerId,at(e));const p=[...pts.values()];
  if(p.length>1){
   const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),m0=mid(from.p[0],from.p[1]),m=mid(p[0],p[1]);
   const s=Math.min(3,Math.max(1,from.s*len(p[0],p[1])/Math.max(20,len(from.p[0],from.p[1]))));
   moved=true;zoom={s,x:m[0]-(m0[0]-from.x)*s/from.s,y:m[1]-(m0[1]-from.y)*s/from.s};place()
  }else if(zoom.s>1){
   const dx=p[0][0]-from.p[0][0],dy=p[0][1]-from.p[0][1];
   if(moved||Math.hypot(dx,dy)>8){if(!moved){moved=true;try{z.setPointerCapture(e.pointerId)}catch{}}zoom.x=from.x+dx;zoom.y=from.y+dy;place()}
  }
 });
 const up=e=>{if(!pts.delete(e.pointerId))return;if(moved)noClick=performance.now()+350;snap()};
 for(const n of ['pointerup','pointercancel'])z.addEventListener(n,up);
 z.addEventListener('click',e=>{if(performance.now()<noClick){noClick=0;e.stopPropagation();e.preventDefault()}},true);
 z.addEventListener('wheel',e=>{e.preventDefault();const [x,y]=at(e);zoomAt(zoom.s*Math.exp(-e.deltaY/400),x,y)},{passive:false});
 z.addEventListener('gesturestart',e=>e.preventDefault())
}
let lastKey='';
function lastPair(){
 const k=g.recent&&g.recent in g.taken?g.recent:Object.keys(g.taken).pop()||'',id=k||'-';if(id===lastKey)return;lastKey=id;
 $('last').innerHTML=k?'<div class="copy">'+badge('Ostatnia para')+'<div class="row">'+img(k,'smallflag')+'<div><h2>'+byId[k].short+'</h2><span>'+byId[k].region+'</span></div></div><p>'+byId[k].facts[0].t+'</p></div>'+artBox(k,true):'<div class="copy empty">'+badge('Ostatnia para')+'<h2>Znajdź pierwszą parę</h2><p>Tu zobaczysz kraj, jego mapę i ilustrację.</p></div>'+img('plane');
 paint()
}
function updateBoard(note){
 clearTimeout(job);saveDraft();
 const bot=!human()&&g.turn;
 $('turn').textContent=human()?'Ruch: '+nameOf(g.turn):g.turn?'Ruch Aero':'Twój ruch';$('turn').classList.toggle('second',g.turn===1);root.querySelector('.score').outerHTML=duel();
 $('pairs').textContent=Object.keys(g.taken).length+'/'+g.deck.length/2;$('moves').textContent=g.moves;
 $('tip').textContent=note||(bot?'Zapamiętaj, co odkrywa Aero.':'Odsłoń dwie takie same flagi.');
 root.querySelectorAll('.card').forEach((b,i)=>{
  const k=g.deck[i],hit=k in g.taken,up=hit||g.opened.includes(i);
  b.classList.toggle('open',up);b.classList.toggle('matched',hit);b.classList.toggle('theirs',g.taken[k]===1);
  b.setAttribute('aria-label','Karta '+(i+1)+', '+(up?byId[k].name:'zakryta')+(hit?', '+nameOf(g.taken[k]):''));
  b.setAttribute('aria-disabled',String(Boolean(up||bot||g.opened.length===2)))
 });
 lastPair();if(paused)return;
 if(g.opened.length===2)job=setTimeout(()=>{
   const k=g.deck[g.opened[0]],hit=settle(g);if(hit)g.recent=k;saveDraft();
   if(g.stage==='review'){review();return}
   updateBoard(hit?'Para! '+byId[k].name+'. Kolejny ruch.':'Różne flagi. Zmiana gracza.')
 },950);
 else if(bot)job=setTimeout(()=>{
   const blocked=g.deck.map((k,i)=>k in g.taken?i:-1).filter(i=>i>=0);
   pick(chooseBot(g.deck.length,blocked,g.known,g.opened[0]))
 },700)
}
function pick(i){if(!paused&&openCard(g,i))updateBoard(byId[g.deck[i]].name)}
function addAlbum(k){if(k&&!progress.album.includes(k)){progress.album.push(k);write(KEY,progress)}}
let studyPos=0;
function review(study=false){
 const keys=study?levels[selected-1].keys:g.focus,i=study?studyPos:g.reading,k=keys[i],last=i===keys.length-1;world=false;
 if(!study){addAlbum(k);saveDraft()}
 setPage(study?'study':'review',(study?topbar(btn('home','Wróć')):bar())+'<div class="row spread">'+badge((study?'POZNAJ KRAJE':'PRZED QUIZEM')+' · '+(i+1)+' / '+keys.length)+'<small>Zapamiętaj flagę, stolicę i ciekawostki</small></div>'+country(k),btn('prev','← Wstecz','',i?'':'disabled')+btn('next',!last?'Dalej →':study?'Koniec nauki':'Rozpocznij quiz →','primary'))
}
const geo=Object.fromEntries(Object.entries(atlas).map(([k,s])=>[k,new Path2D(s)]));
/* Mapa i ilustracja kraju. Kraj leży w lewej górnej części, scena z wycinanki na dole i po prawej. */
const artBox=(k,tall)=>'<div class="art'+(tall?' tall':'')+'"><canvas id="atlas" data-k="'+k+'" role="img" aria-label="Mapa: '+byId[k].name+', '+byId[k].region+'"></canvas><svg viewBox="'+(tall?'100 0 300 300':'0 0 400 300')+'" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">'+(scenes[k]||'')+scenes.$front+'</svg></div>';
const paint=()=>{const c=$('atlas');if(c)draw(c.dataset.k)};
function draw(k){
 const canvas=$('atlas'),box=canvas.parentNode,dpr=Math.min(2.5,devicePixelRatio||1),W=Math.round(box.clientWidth*dpr),H=Math.round(box.clientHeight*dpr);if(!W||!H)return;
 canvas.width=W;canvas.height=H;box.classList.toggle('world',world);
 const ctx=canvas.getContext('2d'),[x,y,h]=byId[k].view,tall=box.classList.contains('tall'),cx=world?W/2:W*(tall?.36:.375),cy=world?H/2:H*(tall?.27:.335);
 const s=world?Math.min(W/360,H/170):(tall?Math.min(.52*H,.66*W):.62*H)/h,sx=world?s:s*Math.cos(y*Math.PI/180),u=dpr;
 ctx.fillStyle='#8fd0ea';ctx.fillRect(0,0,W,H);ctx.translate(cx,cy);ctx.scale(sx,s);if(!world)ctx.translate(-x,y);
 ctx.lineWidth=.6*u/s;ctx.strokeStyle='#cbb7a1';ctx.fillStyle='#fff3dc';ctx.lineJoin='round';
 ctx.shadowColor='#612d1b55';ctx.shadowBlur=3*u;ctx.shadowOffsetY=1.4*u;
 for(const [id,p] of Object.entries(geo)){if(id===k)continue;ctx.fill(p,'evenodd');ctx.stroke(p)}
 ctx.shadowColor='#612d1b77';ctx.shadowOffsetY=2*u;ctx.fillStyle='#f03a26';ctx.fill(geo[k],'evenodd');ctx.shadowColor='transparent';
 if(world||byId[k].small){
  ctx.resetTransform();const px=world?cx+(x>180?x-360:x)*s:cx,py=world?cy-y*s:cy,arc=(r)=>{ctx.beginPath();ctx.arc(px,py,r*u,0,Math.PI*2)};
  arc(world?13:19);ctx.strokeStyle='#132d81';ctx.lineWidth=2.2*u;ctx.stroke();
  if(byId[k].small){arc(3);ctx.fillStyle='#f03a26';ctx.fill()}
 }
}
function country(k){
 const c=byId[k],row=(a,b)=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>';
 return '<section class="reward"><div class="copy"><div class="row">'+img(k,'bigflag')+'<div><h1>'+c.short+'</h1>'+(c.name!==c.short?'<span class="alias">'+c.name.slice(c.short.length+1)+'</span>':'')+'</div></div>'+
 '<dl class="pass">'+row('Stolica',c.cap2||c.capital)+row('Część świata',c.region)+row('Język',c.lang.join(', '))+row('Waluta',c.cur.join(', '))+row('Sąsiedzi',c.near.length?c.near.join(', '):'brak lądowych')+'</dl></div>'+
 '<div class="mapbox">'+artBox(k)+'<div class="row spread"><small>Mapa: Natural Earth</small>'+btn('scale','Pokaż świat','small')+'</div></div></section>'+
 '<section class="facts"><h2>5 rzeczy, które warto wiedzieć</h2><ol>'+c.facts.map(f=>{const k={'przyroda':'n','miejsce':'m','historia':'h','kultura':'c'}[f.k]||'l';return '<li class="k-'+k+'"><b>'+icon[k]+f.k+'</b><p>'+f.t+'</p></li>'}).join('')+'</ol></section>'
}
function questionView(q){
 const c=byId[q.country];
 return '<section class="question">'+(q.kind==='flag'?img(c.id,'quizflag'):q.kind==='capital'?'<h2>'+c.name+'</h2>':q.kind==='reverse'?'<h2>'+c.capital+'</h2>':'')+'<h1>'+q.prompt+'</h1></section>'
}
const answers=(list,a)=>'<div class="answers">'+list.map((s,i)=>btn(a+'-'+i,s)).join('')+'</div>';
function ask(){
 const r=g.pending,q=byQ[r.id],total=levels[g.n-1].sec*1000;
 setPage('ask',bar()+'<div class="row spread">'+badge('QUIZ · '+(g.answers.length+1)+' / 5')+(human()?who(r.who,'Odpowiada: '+esc(nameOf(r.who))):'')+'<span id="sec" role="timer"></span></div><progress id="time" max="'+total+'" value="'+r.ms+'"></progress>'+questionView(q)+answers(r.choices,'answer'));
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
 stop();answer(g,choice);saveDraft();play()
}
function pass(){
 setPage('pass',bar()+badge('QUIZ · '+(g.answers.length+1)+' / 5')+'<div class="feedback handoff">'+icon.two+'<h1>Teraz '+big(1)+'</h1><p>Odpowiedź jest zapisana i ukryta. Podaj urządzenie. To samo pytanie, odpowiedzi w innej kolejności.</p>'+btn('ready','Odpowiadam','primary')+'</div>')
}
const verdict=(a,q)=>a===null?'<span class="ans">brak odpowiedzi</span>':a===q.answer?'<span class="ans ok">'+esc(a)+' '+icon.yes+' +2</span>':'<span class="ans">'+esc(a)+' '+icon.no+'</span>';
function feedback(){
 const a=g.answers[g.answers.length-1],q=byQ[a.id],c=byId[q.country],hit=a[0]===q.answer;
 const fact=q.kind.startsWith('fact')?c.facts[+q.kind.slice(4)-1].t:c.name+' · stolica: '+c.capital;
 setPage('feedback',bar()+badge('QUIZ · '+g.answers.length+' / 5')+'<div class="feedback"><h1>'+(human()?'Prawidłowa odpowiedź':a[0]===null?'Czas minął':hit?'Brawo! +2 pkt':'Zapamiętaj na później')+'</h1><p>'+q.prompt+'</p><div class="row">'+img(c.id,'smallflag')+'<h2>'+q.answer+'</h2></div><p>'+fact+'</p><ul class="replies">'+[0,1].map(i=>'<li class="p'+i+'">'+who(i)+verdict(a[i],q)+'</li>').join('')+'</ul>'+(hit?'':'<p class="again">'+icon.rep+' To pytanie wróci w powtórkach.</p>')+'</div>',btn('continue',g.answers.length===5?'Zobacz wynik':'Kolejne pytanie →','primary'))
}
const where=()=>host&&!host.family?.()?'Zapisane na tym urządzeniu. Trafią do bazy, gdy rodzic połączy konto w Ustawieniach → Synchronizacja.':host?'Wyniki trafiają do bazy Twojej rodziny i widać je na połączonych urządzeniach.':'Wyniki są zapisane w tej przeglądarce.';
const big=i=>'<span class="who p'+i+(nameOf(i).length>9?' long':'')+'">'+esc(nameOf(i))+'</span>';
const side=(i,me,he)=>'<span class="p'+i+(me>he?' top':'')+'"><em class="'+(nameOf(i).length>9?'long':'')+'">'+mark+esc(nameOf(i))+'</em><b>'+me+'</b><small>quiz '+correct(g,i)+'/5</small></span>';
const party=(win,passed)=>win||passed?'<div class="party" aria-hidden="true">'+(win?Array.from({length:30},(_,i)=>'<i style="left:'+(i*37%100)+'%;--x:'+(i*53%120-60)+'px;--r:'+(i*97%540-270)+'deg;background:'+['#d4213d','#1646d8','#ffce00','#009b48','#fff','#6cace4'][i%6]+';animation-delay:'+i*41%280+'ms"></i>').join(''):'')+(passed?img('plane'):'')+'</div>':'';
function result(){
 const a=points(g,0),b=points(g,1),k=winningCard(g),passed=correct(g,0)>=3,open=progress.unlocked>g.n,need=levels[g.n-1].need,last=g.last[0]===k?0:1,fresh=screen==='feedback';
 addAlbum(k);world=false;
 const head=a===b?'Remis!':human()?'Wygrywa '+big(a>b?0:1):a>b?'Wygrywasz!':'Wygrywa Aero';
 setPage('result',(fresh?party(a>b||human()&&a!==b,passed):'')+topbar(btn('home','Trasa'))+'<section class="final"><h1>'+head+'</h1><div class="big">'+side(0,a,b)+'<i class="vs">:</i>'+side(1,b,a)+'</div>'+badge(passed?cleared(g.n)?g.n===levels.length?'WYPRAWA UKOŃCZONA':'ETAP ZALICZONY':'RUNDA ZALICZONA · '+Math.min(passesOf(g.n),need)+' Z '+need:'DO ZALICZENIA: 3/5 W QUIZIE'+(human()?' ('+esc(nameOf(0)).toUpperCase()+')':''),passed?'pass':'')+
 (passed&&!cleared(g.n)?'<p>W następnej rundzie poznasz kolejne kraje tego etapu.</p>':'')+'<form id="scoreForm">'+(g.saved?'<p class="saved">✓ Wynik zapisany</p>':'<h2>Zapisz wynik</h2><div class="names">'+field(0,human()?who(0,'Pierwszy gracz'):'Twój pseudonim',progress.names[0])+(human()?field(1,who(1,'Drugi gracz'),progress.names[1]):'')+'</div>'+btn('savescore','Zapisz w rankingu',passed?'outline':'primary','type="submit"')+'<p id="formMsg" role="status"></p>')+'<small>'+where()+'</small></form>'+
 '<div class="row">'+btn('scores','Ranking')+btn('album','Album')+'</div></section>'+
 '<div class="lastpair">'+(human()?'Ostatnia para: '+who(last):last?'Ostatnia para Aero':'Twoja ostatnia para')+'</div>'+country(k),btn('repeat',passed?cleared(g.n)?'Zagraj ponownie':'Następna runda →':'Spróbuj jeszcze raz',passed&&open?'':'primary')+(passed&&open?btn('advance','Etap '+(g.n+1)+' →','primary'):''))
}
function saveScore(){
 if(g.saved)return;takeNames();
 if(!progress.names[0]||human()&&!progress.names[1]){$('formMsg').textContent='Wpisz '+(human()?'oba pseudonimy.':'pseudonim.');return}
 if(human()&&sameNames()){$('formMsg').textContent='Wpiszcie dwa różne pseudonimy.';return}
 book=load(SCORES,validBook,()=>book);book=addScore(book,makeScore(g,progress.names,Date.now()));
 const ok=write(SCORES,book);write(KEY,progress);
 if(ok){g.saved=true;saveDraft();result()}else $('formMsg').textContent='Nie udało się zapisać wyniku.'
}
let back='home',drop='';
function scores(){
 book=load(SCORES,validBook,()=>book);
 const r=ranking(book,scoreMode),games=book.list.filter(s=>scoreMode==='all'||s.mode===scoreMode).slice(0,20);
 const tab=(m,t)=>btn('tab-'+m,t,scoreMode===m?'on':'','aria-pressed="'+(scoreMode===m)+'"');
 const day=t=>new Date(t).toLocaleDateString('pl-PL',{day:'numeric',month:'short'});
 setPage('scores',topbar(btn('leave','Wróć'))+'<h1>Wyniki</h1><div class="tabs" role="group" aria-label="Rodzaj gry">'+tab('all','Wszystkie')+tab('human','Z człowiekiem')+tab('cpu','Z Aero')+'</div>'+
 (r.length?'<ol class="rank">'+r.slice(0,10).map((p,i)=>'<li><strong>'+(i+1)+'</strong><span>'+esc(p.name)+'<small>'+plural(p.games,'gra','gry','gier')+' · najlepszy wynik '+p.best+'</small></span><b>'+plural(p.wins,'wygrana','wygrane','wygranych')+'</b></li>').join('')+'</ol><h2>Ostatnie gry</h2><ul class="games">'+games.map(s=>'<li><span><b><span class="who p0">'+mark+esc(s.p[0].name)+' '+s.p[0].pts+'</span> : <span class="who p1">'+s.p[1].pts+' '+mark+esc(s.p[1].name)+'</span></b><small>'+day(s.at)+' · etap '+s.n+' · '+levels[s.n-1].name+'</small></span>'+(drop===s.id?btn('del-'+s.id,'Usuń','danger'):btn('drop-'+s.id,'×','x','aria-label="Usuń wynik"'))+'</li>').join('')+'</ul>':'<div class="feedback"><h2>Tu pojawi się ranking</h2><p>Zagraj rundę i na końcu wpisz pseudonim.</p></div>')+'<small>'+where()+'</small>')
}
function repeats(){
 rep=startReview(progress,Date.now(),10);
 if(!rep.list.length){const n=openReviews(progress),t=Object.values(progress.review).filter(r=>r.b<4).map(r=>r.due).sort((a,b)=>a-b)[0];
  setPage('repeats',topbar(btn('home','Wróć'))+'<div class="feedback"><h1>Dziś nic nie czeka</h1><p>Pytanie z błędną odpowiedzią trafia tutaj od razu. Potem wraca po 1, 3 i 7 dniach, aż je zapamiętasz.</p>'+(n?'<p><b>'+plural(n,'pytanie','pytania','pytań')+'</b> w planie. Najbliższa powtórka: '+new Date(t).toLocaleDateString('pl-PL',{weekday:'long',day:'numeric',month:'long'})+'.</p>':'')+'</div>');return}
 repAsk()
}
function repAsk(){
 const r=reviewQuestion(rep);
 setPage('repeats',topbar(btn('home','Zakończ'))+'<div class="row spread">'+badge('POWTÓRKI · '+(rep.i+1)+' / '+rep.list.length)+'<small>Bez limitu czasu na pytanie</small></div><progress max="'+rep.list.length+'" value="'+rep.i+'"></progress>'+questionView(r.q)+answers(r.choices,'rep'))
}
function repAnswer(n){
 const {q,choices}=reviewQuestion(rep),pickd=choices[n],ok=answerReview(rep,progress,pickd,Date.now()),c=byId[q.country],b=progress.review[q.id]?.b;write(KEY,progress);
 const next=ok?({1:'Wróci jutro.',2:'Wróci za 3 dni.',3:'Wróci za 7 dni.',4:'Zapamiętane na dobre!'}[b]||''):'Zapytamy jeszcze raz na końcu.';
 setPage('repeats',topbar(btn('home','Zakończ'))+badge('POWTÓRKI')+'<div class="feedback"><h1>'+(ok?'Dobrze!':'Jeszcze nie')+'</h1><p>'+q.prompt+'</p><div class="row">'+img(c.id,'smallflag')+'<h2>'+q.answer+'</h2></div><p>'+(q.kind.startsWith('fact')?c.facts[+q.kind.slice(4)-1].t:c.name+' · stolica: '+c.capital)+'</p><p class="again">'+icon.rep+' '+next+'</p></div>',btn(rep.i<rep.list.length?'repnext':'repdone',rep.i<rep.list.length?'Dalej →':'Zakończ powtórki','primary'))
}
function repDone(){setPage('repeats',topbar(btn('home','Trasa'))+'<div class="feedback"><h1>Powtórka gotowa</h1><p>Dobre odpowiedzi: <b>'+rep.ok+'</b> z '+rep.list.length+'.</p>'+btn(dueReviews(progress,Date.now()).length?'repeats':'home',dueReviews(progress,Date.now()).length?'Kolejna porcja':'Wróć na trasę','primary')+'</div>')}
let fromResult=false;
function album(){
 const l=levels[bookPage];
 setPage('album',topbar(btn('return','Wróć'))+'<h1>Album · '+progress.album.length+'/'+flagsN+'</h1><h2>'+l.id+'. '+l.name+'</h2><div class="tiles">'+l.keys.map(k=>progress.album.includes(k)?btn('read-'+k,img(k)+byId[k].short+(mastered(progress,k)?'<small class="star">★ opanowany</small>':'')):btn('locked',img('plane')+'Do odkrycia','','disabled')).join('')+'</div><small>W każdej rundzie poznajesz pięć krajów. Gwiazdka: trzy różne pytania o kraj zaliczone i żadnej otwartej powtórki.</small>',btn('bookprev','←','',bookPage===0?'disabled':'aria-label="Poprzednia strona"')+'<span>Strona '+(bookPage+1)+' / '+levels.length+'</span>'+btn('booknext','→','',bookPage===levels.length-1?'disabled':'aria-label="Następna strona"'))
}
function suspend(){
 if(paused)return;
 if(screen==='ask'&&deadline){g.pending.ms=Math.max(0,deadline-performance.now());saveDraft()}
 paused=true;stop()
}
function pause(help=false){
 suspend();const l=levels[selected-1];
 modal.innerHTML='<h2>'+(help?'Jak grać?':'Pauza')+'</h2>'+(help?'<div class="rules"><p><b>Memory.</b> Na zmianę odkrywacie po dwie karty. Para daje punkt i kolejny ruch. Aero pamięta najwyżej '+l.memory+' ostatnio widzianych kart.</p><p><b>Quiz.</b> Najpierw poznajesz pięć krajów, potem odpowiadasz na pięć pytań. Dobra odpowiedź to 2 punkty. Masz '+l.sec+' s na pytanie. W grze z człowiekiem każdy odpowiada osobno.</p><p><b>Lupa.</b> Rozsuń dwa palce na planszy albo dotknij lupy, żeby ją przybliżyć. Jednym palcem ją przesuniesz.</p><p><b>Runda</b> jest zaliczona przy 3 trafieniach pierwszego gracza, nawet przy przegranym pojedynku. '+(l.need>1?'Następny etap otwierają '+l.need+' zaliczone rundy.':'Jedna zaliczona runda otwiera następny etap.')+'</p><p><b>Powtórki.</b> Pytanie z błędem wraca od razu, a potem po 1, 3 i 7 dniach.</p><small>Dane: Natural Earth, mledoze/countries (ODbL), KSNG. Flagi: domena publiczna i flag-icons (MIT).</small></div>':'')+btn('close','Wróć','primary')+(!['home','study'].includes(screen)?btn('route','Zapisz i wróć na trasę'):'');
 modal.showModal()
}
function closeModal(){modal.close();paused=false;if(screen==='board')updateBoard();if(screen==='ask')ask()}
function act(command){
 const cut=command.indexOf('-'),a=cut<0?command:command.slice(0,cut),v=cut<0?'':command.slice(cut+1),n=Number(v);
 if(!['drop','del'].includes(a))drop='';
 switch(a){
 case 'select':if(n<=progress.unlocked){selected=n;home()}break;
 case 'mode':mode=v==='human'?'human':'cpu';home();document.querySelector('[data-a="mode-'+mode+'"]').focus();break;
 case 'exit':host?.exit();break;
 case 'start':start();break;
 case 'replace':g=null;if(mode==='cpu')modal.close();begin();break;
 case 'duel':takeNames();if(sameNames()){$('duelMsg').textContent='Wpiszcie dwa różne pseudonimy.';break}modal.close();fresh();break;
 case 'home':home();break;
 case 'help':pause(true);break;
 case 'pause':pause();break;
 case 'close':closeModal();break;
 case 'route':modal.close();paused=false;home();break;
 case 'flip':if(screen==='board'&&(human()||!g.turn))pick(n);break;
 case 'study':studyPos=0;review(true);break;
 case 'next':case 'prev':{
 const delta=a==='next'?1:-1;
 if(screen==='study'){studyPos+=delta;studyPos>=levels[selected-1].keys.length?home():review(true)}
 else if(g.stage==='review'){
  if(g.reading===4&&delta===1){prepare(g);saveDraft();ask()}
  else{g.reading+=delta;review()}
 }break}
 case 'scale':world=!world;draw($('atlas').dataset.k);document.querySelector('[data-a="scale"]').textContent=world?'Pokaż region':'Pokaż świat';break;
 case 'more':root.querySelector('.body').scrollBy({top:root.querySelector('.body').clientHeight*.7,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});break;
 case 'zoom':{const z=$('zoom');zoom.s>1.01?(zoom={s:1,x:0,y:0},place()):zoomAt(1.8,z.clientWidth/2,z.clientHeight/2);break}
 case 'answer':if(g.stage==='ask')respond(g.pending.choices[n]);break;
 case 'ready':if(g.stage==='pass'){passOn(g);saveDraft();ask()}break;
 case 'continue':if(g.stage==='feedback'){if(g.answers.length===5){complete(progress,g,Date.now());save()}else{prepare(g);saveDraft()}play()}break;
 case 'advance':selected=Math.min(progress.unlocked,g.n+1);mode=g.mode;fresh();break;
 case 'repeat':selected=g.n;mode=g.mode;fresh();break;
 case 'savescore':saveScore();break;
 case 'scores':back=screen==='result'?'result':'home';scores();break;
 case 'leave':back==='result'?result():home();break;
 case 'tab':scoreMode=v;scores();break;
 case 'drop':drop=v;scores();break;
 case 'del':drop='';book=removeScore(book,v);write(SCORES,book);scores();break;
 case 'repeats':repeats();break;
 case 'rep':repAnswer(n);break;
 case 'repnext':repAsk();break;
 case 'repdone':repDone();break;
 case 'album':fromResult=screen==='result';bookPage=fromResult?byId[winningCard(g)].level-1:selected-1;album();break;
 case 'bookprev':bookPage--;album();break;
 case 'booknext':bookPage++;album();break;
 case 'read':if(progress.album.includes(v)){world=false;setPage('read',topbar(btn('back','Wróć do albumu'))+country(v))}break;
 case 'return':fromResult?result():home();break;
 case 'back':album();break;
 }
}
modal.addEventListener('cancel',e=>{e.preventDefault();closeModal()});
document.addEventListener('submit',e=>{e.preventDefault();saveScore()});
document.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(b&&!b.disabled){e.preventDefault();act(b.dataset.a)}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('dialog input')){e.preventDefault();act('duel')}});
function background(){if(['board','ask'].includes(screen)&&!modal.open)pause()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)background()});
window.addEventListener('pagehide',background);
if(host)host.onLeave=()=>{suspend();save()};
home()
