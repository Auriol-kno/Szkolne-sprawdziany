// Silnik Flagami: czyste reguły, bez DOM i localStorage. Przed nim muszą być levelNames, countries, questions.
// Nazwy pomocnicze kończą się na „_”, żeby nie kolidowały z game.js (wspólny zakres skryptu).
const has_=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const levels=levelNames.map((name,i)=>({id:i+1,name,keys:countries.filter(c=>c.level===i+1).map(c=>c.id)}));
/* Ustawienia rodzica, każde 1–5: ai = siła Aero na starcie, pace = tempo wzrostu trudności, time = czas na odpowiedź.
   need = ile zaliczonych rund otwiera następny etap (dwie rundy pokazują cały etap). */
const CONFIG={v:1,ai:2,pace:2,time:3,t:0};
const AI_NAMES=['początkujący','spokojny','uważny','bystry','mistrz'];
const validConfig=c=>!!c&&typeof c==='object'&&c.v===1&&['ai','pace','time'].every(k=>Number.isInteger(c[k])&&c[k]>=1&&c[k]<=5);
function tune(config){
 const c=validConfig(config)?config:CONFIG,grow=[0,.35,.6,.8,1][c.pace-1],base=[0,.15,.35,.6,.85][c.ai-1];
 for(const l of levels){
  const d=(l.id-1)/19*grow,power=Math.min(1,base+.6*d);
  l.pairs=d<.22?6:d<.55?8:10;
  l.sec=Math.round([20,30,40,50,60][c.time-1]*(1-.4*d));
  l.memory=Math.round(1+9*power);l.accuracy=Math.round((.2+.65*power)*100)/100;
  l.need=[3,2,2,1,1][c.pace-1]
 }
 return c
}
tune(CONFIG);
const byId=Object.fromEntries(countries.map(c=>[c.id,c]));
const byQ=Object.fromEntries(questions.map(q=>[q.id,q]));
const ofCountry_=Object.fromEntries(countries.map(c=>[c.id,questions.filter(q=>q.country===c.id)]));
function shuffle(arr){
 const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a
}
function newProgress(){
 return {version:3,unlocked:1,runs:{},best:{},passes:{},album:[],stats:{},review:{},names:['',''],reset:0}
}

/* ---------- runda ---------- */
const TWINS_=[['id','mc'],['ro','td'],['nl','lu']];
const stat_=(p,id)=>has_(p.stats,id)?p.stats[id]:null;
const open_=(p,id)=>has_(p.review,id)&&p.review[id].b<4;
const due_=(p,id,now)=>open_(p,id)&&p.review[id].due<=now;
const lastPlay_=(p,k)=>Math.max(0,...ofCountry_[k].map(q=>stat_(p,q.id)?.[2]||0));
// Kolejność nauki: nieznane z albumu, pominięte w dwóch ostatnich rundach (powtórki nie mogą ich zagłodzić),
// z zaległą powtórką, najdawniej grane, a przy tym samym czasie najsłabsze. Każdy kraj wraca najdalej co 3 rundy.
function pickFocus_(n,p,now){
 const times=[...new Set(levels[n-1].keys.flatMap(k=>ofCountry_[k].map(q=>stat_(p,q.id)?.[2]||0)))];
 const rows=shuffle(levels[n-1].keys).map(k=>{
  let good=0,all=0;const last=lastPlay_(p,k);
  for(const q of ofCountry_[k]){const s=stat_(p,q.id);if(s){good+=s[0];all+=s[0]+s[1]}}
  return {k,rank:!p.album.includes(k)?0:times.filter(t=>t>last).length>=2?1:ofCountry_[k].some(q=>due_(p,q.id,now))?2:3,last,skill:all?good/all:0}
 });
 return rows.sort((a,b)=>a.rank-b.rank||a.last-b.last||a.skill-b.skill).slice(0,5).map(r=>r.k)
}
// Najniższy koszt wygrywa: nowe pytania, potem zaległe, na końcu rzadko zadawane. To samo pytanie nie pada dwa razy z rzędu.
// Rodzaj zależy od etapu i nie powinien się powtarzać.
function pickQuiz_(n,focus,p,now){
 const hard=(n-1)/19,used={};
 return shuffle(focus).map(k=>{
  let best=null,low=Infinity;const last=lastPlay_(p,k);
  for(const q of ofCountry_[k]){
   const s=stat_(p,q.id),kind=q.kind.replace(/\d/,'');
   const base=!s?0:due_(p,q.id,now)?2:open_(p,q.id)?4:3+.3*Math.min(5,s[0]+s[1]);
   const cost=base+1.2*(used[kind]||0)+1.5*(kind==='flag'?hard:1-hard)+(s&&s[2]===last?9:0)+Math.random();
   if(cost<low){low=cost;best={id:q.id,kind}}
  }
  used[best.kind]=(used[best.kind]||0)+1;
  return best.id
 })
}
function startRound(n,progress,mode='cpu',now=Date.now()){
 const l=levels[n-1],focus=pickFocus_(n,progress,now);
 const due=dueReviews(progress,now).map(id=>byQ[id].country).filter(k=>byId[k].level<=progress.unlocked&&!focus.includes(k));
 const rest=shuffle(l.keys),earlier=shuffle(countries.filter(c=>c.level<n).map(c=>c.id));
 // Flagi nie do odróżnienia na karcie (np. Indonezja i Monako) nie trafiają razem na planszę.
 const keys=[];
 for(const k of [...focus,...[...new Set(due)].slice(0,2),...rest,...earlier])
  if(keys.length<l.pairs&&!keys.includes(k)&&!TWINS_.some(t=>t.includes(k)&&t.some(x=>keys.includes(x))))keys.push(k);
 // rule: zasady z chwili rozdania, więc zmiana suwaków nie psuje trwającej rundy
 return {n,mode,rule:{sec:l.sec,memory:l.memory,accuracy:l.accuracy},reset:progress.reset||0,deck:shuffle(keys.concat(keys)),focus,turn:0,opened:[],known:[],taken:{},last:[null,null],moves:0,stage:'board',quiz:pickQuiz_(n,focus,progress,now),answers:[],reading:0,pending:null}
}
// Only observations from visible cards enter memory. No hidden values are passed to chooseBot.
function chooseBot(size,blocked,known,first){
 const free=Array.from({length:size},(_,i)=>i).filter(i=>!blocked.includes(i)&&i!==first);
 const seen=known.filter(a=>free.includes(a.i));
 const fk=known.find(a=>a.i===first)?.k;
 const pair=seen.find(a=>first==null?seen.some(b=>a.i!==b.i&&b.k===a.k):a.k===fk);
 if(pair)return pair.i;
 const unknown=free.filter(i=>!seen.some(a=>a.i===i));
 return shuffle(unknown.length?unknown:free)[0]
}
function openCard(g,i){
 if(g.stage!=='board'||g.opened.length>=2||g.opened.includes(i)||!g.deck[i]||g.deck[i] in g.taken)return false;
 g.opened.push(i);
 if(g.mode==='cpu')g.known=g.known.filter(o=>o.i!==i).concat({i,k:g.deck[i]}).slice(-rule_(g).memory);
 return true
}
function settle(g){
 if(g.opened.length!==2)return;
 const [a,b]=g.opened,k=g.deck[a],hit=k===g.deck[b];
 g.moves++;
 if(hit){
  g.taken[k]=g.turn;g.last[g.turn]=k;g.known=g.known.filter(o=>o.k!==k);
 }else g.turn=1-g.turn;
 g.opened=[];
 if(Object.keys(g.taken).length*2===g.deck.length)g.stage='review';
 return hit
}
const rule_=g=>g.rule||levels[g.n-1];
const pairs_=(g,p)=>Object.values(g.taken).filter(t=>t===p).length;
function correct(g,p=0){return g.answers.filter(a=>a[p]===byQ[a.id].answer).length}
function points(g,p){return pairs_(g,p)+2*correct(g,p)}
function winningCard(g){
 const w=points(g,1)>points(g,0)?1:0;
 return g.last[w]||g.last[1-w]
}
function prepare(g){
 if(!['review','feedback'].includes(g.stage)||g.answers.length>=5)return;
 const q=byQ[g.quiz[g.answers.length]],l=rule_(g);
 g.pending={id:q.id,choices:shuffle(q.wrong.concat(q.answer)),ms:l.sec*1000,who:0,
  bot:g.mode==='cpu'?Math.random()<l.accuracy?q.answer:shuffle(q.wrong)[0]:null,first:null};
 g.stage='ask'
}
function answer(g,choice){
 const a=g.pending;
 if(g.stage!=='ask'||(choice!==null&&!a.choices.includes(choice)))return;
 if(g.mode==='human'&&a.who===0){
  a.first=choice;a.who=1;a.ms=rule_(g).sec*1000;a.choices=shuffle(a.choices);g.stage='pass';return
 }
 g.answers.push(g.mode==='human'?{id:a.id,0:a.first,1:choice}:{id:a.id,0:choice,1:a.bot});
 g.pending=null;g.stage='feedback'
}
function passOn(g){if(g.stage==='pass')g.stage='ask'}
function complete(progress,g,now=Date.now()){
 if(g.stage!=='feedback'||g.answers.length!==5)return;
 g.stage='result';const n=g.n,ok=correct(g);
 progress.runs[n]=(progress.runs[n]||0)+1;
 progress.best[n]=Math.max(progress.best[n]||0,ok);
 if(ok>=3){
  const p=progress.passes||(progress.passes={});p[n]=(p[n]||0)+1;
  if(p[n]>=levels[n-1].need)progress.unlocked=Math.min(20,Math.max(progress.unlocked,n+1))
 }
 for(const a of g.answers)record(progress,a.id,a[0]===byQ[a.id].answer,now)
}

/* ---------- powtórki ---------- */
// Data kalendarzowa zamiast 24 h, więc zmiana czasu nie przesuwa terminu.
function dayStart_(now,days){const d=new Date(now);return new Date(d.getFullYear(),d.getMonth(),d.getDate()+days).getTime()}
function record(progress,qid,ok,now=Date.now()){
 if(!has_(byQ,qid))return;
 const s=stat_(progress,qid)||[0,0,0];
 progress.stats[qid]=[s[0]+(ok?1:0),s[1]+(ok?0:1),now];
 if(!ok)progress.review[qid]={b:0,due:now,t:now};
 else if(due_(progress,qid,now)){
  const b=progress.review[qid].b+1;
  progress.review[qid]={b,due:b<4?dayStart_(now,[1,3,7][b-1]):0,t:now}
 }
}
function dueReviews(progress,now=Date.now()){
 const r=progress.review;
 return Object.keys(r).filter(id=>has_(byQ,id)&&due_(progress,id,now)).sort((a,b)=>r[a].b-r[b].b||r[a].due-r[b].due||r[a].t-r[b].t)
}
function openReviews(progress){return Object.values(progress.review).filter(r=>r.b<4).length}
function startReview(progress,now=Date.now(),max=10){
 return {list:dueReviews(progress,now).slice(0,max),i:0,ok:0,choices:null}
}
function reviewQuestion(s){
 if(s.i>=s.list.length)return null;
 const q=byQ[s.list[s.i]];
 if(!s.choices)s.choices=shuffle(q.wrong.concat(q.answer));
 return {q,choices:s.choices}
}
function answerReview(s,progress,choice,now=Date.now()){
 const r=reviewQuestion(s);
 if(!r||(choice!==null&&!r.choices.includes(choice)))return false;
 const id=r.q.id,ok=choice===r.q.answer;
 record(progress,id,ok,now);
 if(ok)s.ok++;else if(s.list.indexOf(id)===s.i)s.list.push(id);
 s.i++;s.choices=null;
 return ok
}
function mastered(progress,id){
 const qs=has_(ofCountry_,id)?ofCountry_[id]:[];
 return qs.filter(q=>stat_(progress,q.id)?.[0]>0).length>=3&&!qs.some(q=>open_(progress,q.id))
}
function levelMastered(progress,n){return levels[n-1].keys.filter(k=>mastered(progress,k)).length}

/* ---------- nazwy i wyniki ---------- */
function cleanName(s){
 if(typeof s!=='string')return '';
 // NFC także na początku: niektóre znaki zamieniają się przy tym w zakazane, np. U+1FEF w `
 const t=s.normalize('NFC').replace(/\s+/gu,' ').replace(/[<>&"'`\\\p{Cc}\p{Cf}\p{Cs}\p{Default_Ignorable_Code_Point}]/gu,'').normalize('NFC').replace(/ +/g,' ').trim();
 return [...t].slice(0,16).join('').trim()
}
function makeScore(g,names,now=Date.now()){
 const rnd=()=>Math.random().toString(36).slice(2,10).padEnd(8,'0');
 const row=p=>({name:p&&g.mode==='cpu'?'Aero':cleanName(names?.[p])||'Gracz '+(p+1),pts:points(g,p),pairs:pairs_(g,p),quiz:correct(g,p)});
 return {id:now.toString(36)+'-'+rnd()+rnd(),at:now,n:g.n,mode:g.mode,p:[row(0),row(1)]}
}
function addScore(book,s){
 if(!book.del.includes(s.id)&&!book.list.some(x=>x.id===s.id))
  book.list=book.list.concat(s).sort((a,b)=>b.at-a.at||(a.id<b.id?1:-1)).slice(0,500);
 return book
}
function removeScore(book,id){
 book.list=book.list.filter(x=>x.id!==id);
 if(!book.del.includes(id))book.del=book.del.concat(id).slice(-500);
 return book
}
function ranking(book,mode='all'){
 const rows=new Map();
 for(const s of book.list){
  if(mode!=='all'&&s.mode!==mode)continue;
  s.p.forEach((x,i)=>{
   if(i&&s.mode==='cpu')return;
   const key=x.name.toLocaleLowerCase('pl'),y=s.p[1-i];
   // Lista jest od najnowszych, więc zostaje ostatnio użyta pisownia.
   if(!rows.has(key))rows.set(key,{name:x.name,games:0,wins:0,draws:0,points:0,best:0});
   const r=rows.get(key);
   r.games++;r.points+=x.pts;r.best=Math.max(r.best,x.pts);
   if(x.pts>y.pts)r.wins++;else if(x.pts===y.pts)r.draws++
  })
 }
 return [...rows.values()].sort((a,b)=>b.wins-a.wins||b.points-a.points||a.name.localeCompare(b.name,'pl'))
}

/* ---------- walidacja zapisów ---------- */
const int_=(v,lo,hi)=>Number.isInteger(v)&&v>=lo&&v<=hi;
const time_=v=>Number.isFinite(v)&&v>=0&&v<=864e13;
const obj_=m=>m!==null&&typeof m==='object'&&!Array.isArray(m);
const uniq_=a=>new Set(a).size===a.length;
const id_=v=>typeof v==='string'&&v.length>0&&v.length<=80;
// Celowo węższe niż cleanName: wynik nie zależy od wersji Unicode w przeglądarce.
const name_=v=>typeof v==='string'&&[...v].length<=16&&!/[<>&"'`\\\p{Cc}]/u.test(v);
const safe_=f=>(...a)=>{try{return f(...a)===true}catch{return false}};
const validProgress=safe_(p=>{
 const map=(m,hi)=>obj_(m)&&Object.entries(m).every(([k,v])=>levels.some(l=>String(l.id)===k)&&int_(v,0,hi));
 return obj_(p)&&p.version===3&&int_(p.unlocked,1,20)&&map(p.runs,1e9)&&map(p.best,5)&&(p.passes===undefined||map(p.passes,1e9))&&(p.reset===undefined||time_(p.reset))
  &&Array.isArray(p.album)&&p.album.every(id_)&&uniq_(p.album)
  &&obj_(p.stats)&&Object.entries(p.stats).every(([k,s])=>id_(k)&&Array.isArray(s)&&s.length===3&&int_(s[0],0,1e9)&&int_(s[1],0,1e9)&&time_(s[2]))
  &&obj_(p.review)&&Object.entries(p.review).every(([k,r])=>id_(k)&&obj_(r)&&int_(r.b,0,4)&&time_(r.due)&&time_(r.t))
  &&Array.isArray(p.names)&&p.names.length===2&&p.names.every(name_)
});
const validRound=safe_((r,progress)=>{
 const country=k=>typeof k==='string'&&has_(byId,k);
 if(!obj_(r)||!int_(progress.unlocked,1,20)||!int_(r.n,1,progress.unlocked)||!['cpu','human'].includes(r.mode)||!['board','review','ask','pass','feedback','result'].includes(r.stage)||!int_(r.turn,0,1)||!int_(r.reading,0,4)||!int_(r.moves,0,1e9))return false;
 const l=levels[r.n-1],d=r.deck,t=r.taken,f=r.focus,cpu=r.mode==='cpu';
 if((r.reset||0)!==(progress.reset||0))return false; // rozdanie sprzed resetu
 if(r.rule!==undefined&&!(obj_(r.rule)&&int_(r.rule.sec,5,120)&&int_(r.rule.memory,0,20)&&r.rule.accuracy>=0&&r.rule.accuracy<=1))return false;
 if(!Array.isArray(d)||![12,16,20].includes(d.length)||!d.every(k=>country(k)&&d.filter(v=>v===k).length===2))return false;
 if(!Array.isArray(f)||f.length!==5||!uniq_(f)||!f.every(k=>l.keys.includes(k)&&d.includes(k)))return false;
 if(!obj_(t)||!Object.entries(t).every(([k,v])=>d.includes(k)&&int_(v,0,1))||!Array.isArray(r.last)||r.last.length!==2||!r.last.every((k,i)=>k===null?!Object.values(t).includes(i):country(k)&&has_(t,k)&&t[k]===i))return false;
 if((r.stage==='board')!==(Object.keys(t).length*2<d.length))return false;
 const free=i=>int_(i,0,d.length-1)&&!has_(t,d[i]);
 if(!Array.isArray(r.opened)||r.opened.length>2||!r.opened.every(free)||!uniq_(r.opened))return false;
 if(!Array.isArray(r.known)||r.known.length>(cpu?rule_(r).memory:0)||!r.known.every(o=>obj_(o)&&free(o.i)&&o.k===d[o.i])||!uniq_(r.known.map(o=>o.i)))return false;
 const q=r.quiz,a=r.answers,x=r.pending;
 if(!Array.isArray(q)||q.length!==5||!q.every(id=>typeof id==='string'&&has_(byQ,id))||!f.every(k=>q.some(id=>byQ[id].country===k))||!Array.isArray(a)||a.length>5)return false;
 const option=(id,v)=>byQ[id].answer===v||byQ[id].wrong.includes(v),reply=(id,v)=>v===null||option(id,v);
 if(!a.every((v,i)=>obj_(v)&&v.id===q[i]&&reply(v.id,v[0])&&(cpu?option(v.id,v[1]):reply(v.id,v[1]))))return false;
 if(r.stage==='ask'||r.stage==='pass'){
  return a.length<5&&obj_(x)&&x.id===q[a.length]&&Array.isArray(x.choices)&&x.choices.length===3&&uniq_(x.choices)&&x.choices.every(v=>option(x.id,v))
   &&Number.isFinite(x.ms)&&x.ms>=0&&x.ms<=rule_(r).sec*1000&&int_(x.who,r.stage==='pass'?1:0,cpu?0:1)
   &&(cpu?option(x.id,x.bot):x.bot===null)&&(x.who===1?reply(x.id,x.first):x.first===null)
 }
 return x===null&&(r.stage==='result'?a.length===5:r.stage==='feedback'?a.length>0:a.length===0)
});
const validBook=safe_(b=>{
 const player=x=>obj_(x)&&name_(x.name)&&x.name!==''&&int_(x.pairs,0,10)&&int_(x.quiz,0,5)&&x.pts===x.pairs+2*x.quiz;
 return obj_(b)&&b.v===1&&(b.reset===undefined||time_(b.reset))&&Array.isArray(b.list)&&b.list.length<=500&&Array.isArray(b.del)&&b.del.length<=500&&b.del.every(id_)&&uniq_(b.del)
  &&b.list.every(s=>obj_(s)&&id_(s.id)&&time_(s.at)&&int_(s.n,1,20)&&['cpu','human'].includes(s.mode)&&Array.isArray(s.p)&&s.p.length===2&&s.p.every(player))
  &&uniq_(b.list.map(s=>s.id).concat(b.del))
});
