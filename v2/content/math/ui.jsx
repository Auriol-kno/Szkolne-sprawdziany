/* Interfejs modułu matematyki KlasaUp 4 (V3: React w Shadow DOM, JSX → h()).
   Zwykły skrypt w jednym zakresie z silnikiem (content/math/engine.js); budowanie: tools/lib/mathSource.ts (Bun.Transpiler, jsxFactory h).
   Dostępne z gospodarza (mathHost.ts): h, Frag, showReact, HtmlTree, document (cień), localStorage (kv). */
/* ---------- storage ---------- */
const KEY='lid4-v1';
function defName(){try{return localStorage.getItem('klasaup-install-v1')==='new'?'Uczeń':'Franek'}catch(e){return'Franek'}}
function blank(){return{v:1,name:defName(),topics:{},levels:{},sessions:[],days:[],daily:{},count:0}}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1)return Object.assign(blank(),s)}catch(e){}return blank()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let S=load();
const tst=id=>S.topics[id]||(S.topics[id]={att:0,ok:0,recent:[],st:0,wr:0});
const lvl=id=>S.levels[id]||1;
function acc(id){const t=S.topics[id];if(!t||!t.recent.length)return null;return t.recent.reduce((a,b)=>a+b,0)/t.recent.length}
function chAcc(ch){const all=topicsOf(ch).flatMap(t=>(S.topics[t.id]||{recent:[]}).recent);return all.length?all.reduce((a,b)=>a+b,0)/all.length:null}
function status(a){if(a==null)return['new','nowy'];if(a<.5)return['low','do poprawy'];if(a<.8)return['mid','ćwicz dalej'];return['top','opanowane']}
function record(q,pts,max,adapt){
  const t=tst(q.topic),fr=pts/max;t.att++;t.ok+=fr;t.recent.push(fr);if(t.recent.length>20)t.recent.shift();
  S.count++;const d=today();if(!S.days.includes(d))S.days.push(d);S.daily[d]=(S.daily[d]||0)+1;
  let msg='';
  if(adapt){
    if(fr===1){t.st++;t.wr=0}else if(fr<.5){t.wr++;t.st=0}else{t.st=0;t.wr=0}
    const L=lvl(q.topic);
    if(t.st>=3&&L<3){S.levels[q.topic]=L+1;t.st=0;msg=`Trzy razy pod rząd bez błędu. Temat „${T[q.topic].name}” przechodzi na poziom ${LV[L+1]}.`}
    else if(t.wr>=2&&L>1){S.levels[q.topic]=L-1;t.wr=0;msg=`Wracamy na chwilę do łatwiejszych zadań z tego tematu (poziom ${LV[L-1]}).`}
  }
  save();return msg;
}
function streak(){const set=new Set(S.days);const d=new Date();if(!set.has(ymd(d)))d.setDate(d.getDate()-1);let n=0;while(set.has(ymd(d))){n++;d.setDate(d.getDate()-1)}return n}
function gradeOf(p){if(p>=98)return[6,'cel'];if(p>=90)return[5,'bdb'];if(p>=75)return[4,'db'];if(p>=60)return[3,'dst'];if(p>=40)return[2,'dop'];return[1,'ndst']}
function weakTopics(){
  const pr=TOPICS.filter(t=>acc(t.id)!=null&&t.id!=='kang').sort((a,b)=>acc(a.id)-acc(b.id)).slice(0,3).map(t=>t.id);
  const rest=shuffle(topicsOf('c1').map(t=>t.id).filter(id=>!pr.includes(id)));
  return pr.concat(rest).slice(0,3);
}

function selLabel(fd,v){const o=(fd.opts||[]).find(x=>x[0]===v);return o?o[1]:(v||'—')}
function ansText(fd){
  if(fd.mark)return`liczba ${fd.show} (zielona kreska)`;
  const l=fd.label||'wynik';
  if(fd.kind==='sel')return`${l}: <b>${fd.show||selLabel(fd,fd.ans)}</b>`;
  if(fd.kind==='frac')return`${l.replace(/ =$/,'')}: <b>${MXa(fd.ans)}</b>`;
  if(fd.kind==='dec')return`${l.replace(/ =$/,'')}: <b>${DF(fd.ans,fd.dp)}</b>`;
  return /[=?]$/.test(l)?`${l} <b>${f(fd.ans)}</b>`:`${l}: <b>${f(fd.ans)}</b>`;
}

function lineSVG(q,ns,vals,locked,show){
  const L=q.line,x0=34,g=54,y=52;let s=`<svg viewBox="0 0 620 100" role="img" aria-label="Oś liczbowa">`;
  s+=`<line x1="8" y1="${y}" x2="604" y2="${y}" class="ax"/><path d="M604 ${y-7} L616 ${y} L604 ${y+7} Z" class="axh"/>`;
  for(let i=0;i<=10;i++){const x=x0+i*g;s+=`<line x1="${x}" y1="${y-9}" x2="${x}" y2="${y+9}" class="tk"/>`}
  L.labels.forEach(([i,v])=>{s+=`<text x="${x0+i*g}" y="${y+34}" class="lb">${f(v)}</text>`});
  const fa=q.fields.find(fd=>!fd.path&&!fd.mark);
  if(L.point!=null){const x=x0+L.point*g;s+=`<circle cx="${x}" cy="${y}" r="7" class="pt"/><text x="${x}" y="${y-17}" class="pl">A</text>`;
    if(show&&fa)s+=`<text x="${x}" y="${y+34}" class="lb ans">${fa.ans}</text>`}
  const k=q.fields.findIndex(fd=>fd.mark);
  if(k>=0){const sel=vals[k],ans=q.fields[k].ans;
    for(let i=0;i<=10;i++){const x=x0+i*g;let c='hit';if(sel===i)c+=' sel';if(show&&i===ans)c+=' right';if(show&&sel===i&&sel!==ans)c+=' wrong';
      const at=locked?'':` data-act="tick" data-ns="${ns}" data-k="${k}" data-t="${i}" tabindex="0" role="button" aria-label="Kreska numer ${i}"`;
      s+=`<g class="${c}"${at}><rect x="${x-26}" y="${y-30}" width="52" height="58" fill="transparent"/><circle cx="${x}" cy="${y}" r="8" class="mk"/></g>`}
    if(show)s+=`<text x="${x0+ans*g}" y="${y+34}" class="lb ans">${q.fields[k].show}</text>`}
  return s+'</svg>';
}
function fieldHTML(fd,k,ns,vals,res){
  if(fd.mark)return'';
  const locked=!!res,cls=locked?` ${res.ok[k]?'ok':'bad'}`:'';
  if(fd.kind==='frac'){const v=Array.isArray(vals[k])?vals[k]:['','',''],cl=locked?` disabled class="${res.ok[k]?'ok':'bad'}"`:'',im=`inputmode="${KBSYS?'numeric':'none'}" autocomplete="off" enterkeyhint="next"`;
    const inp=(p,lab)=>`<input id="${ns}-${k}-${p}" data-ns="${ns}" data-k="${k}" data-p="${p}" ${im} aria-label="${lab}" value="${esc(v[p]??'')}"${cl}>`;
    return`<div class="fld frf"><span>${fd.label||'Wynik'}</span><span class="fracin">${fd.nowhole?'':`<span class="fw">${inp(0,'całości')}</span>`}<span class="fst">${inp(1,'licznik')}<i></i>${inp(2,'mianownik')}</span></span></div>`}
  if(fd.kind==='sel'){
    return`<label class="fld${fd.path?'':' '}" for="${ns}-${k}"><span>${fd.label||'Wybierz'}</span><select id="${ns}-${k}" data-ns="${ns}" data-k="${k}"${locked?` disabled class="${res.ok[k]?'ok':'bad'}"`:''}>${fd.opts.map(([v,l])=>`<option value="${v}"${vals[k]===v?' selected':''}>${l}</option>`).join('')}</select></label>`;
  }
  return`<label class="fld${fd.path&&fd.label&&fd.label.length>34?' wide':''}" for="${ns}-${k}"><span>${fd.label||'Wynik'}</span><input id="${ns}-${k}" data-ns="${ns}" data-k="${k}" inputmode="${KBSYS?'decimal':'none'}" enterkeyhint="next" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(vals[k]??'')}"${locked?` disabled class="${res.ok[k]?'ok':'bad'}"`:''}></label>`;
}
let KBSYS=false;
let LASTIN=null;
function qBody(q,ns,vals,res){
  const locked=!!res;let h=q.kang?q.html:`<div class="q-text">${q.html}</div>`;
  if(q.line)h+=`<div class="axis">${lineSVG(q,ns,vals,locked,locked)}</div>`;
  const pi=[],fi=[];q.fields.forEach((fd,k)=>(fd.path?pi:fi).push([fd,k]));
  if(pi.length)h+=`<div class="path"><span class="lbl">Droga do wyniku <small>(zapisz kolejne kroki, są oceniane)</small></span><div class="fields">${pi.map(([fd,k])=>fieldHTML(fd,k,ns,vals,res)).join('')}</div></div>`;
  const fin=fi.map(([fd,k])=>fieldHTML(fd,k,ns,vals,res)).join('');
  if(fin)h+=`${pi.length?'<span class="lbl final-l">Odpowiedź</span>':''}<div class="fields">${fin}</div>`;
  return h;
}
function fbHTML(q,res){
  const all=res.pts===res.max,c=all?'ok':res.pts?'part':'bad';
  const wrong=q.fields.filter((fd,k)=>!res.ok[k]);
  const pathBad=q.fields.some((fd,k)=>fd.path&&!res.ok[k]),finBad=q.fields.some((fd,k)=>!fd.path&&!res.ok[k]);
  return`<div class="fb ${c}" role="status"><p class="fb-v">${res.verdict}</p>${wrong.length?`<p>Poprawnie: ${wrong.map(ansText).join('; ')}.</p>`:''}${pathBad&&!finBad?'<p class="pathmsg">Wynik końcowy dobry, ale droga do niego nie. Na sprawdzianie ocenia się też kolejne kroki.</p>':''}<p class="expl">${q.expl}</p>${res.lvMsg?`<p class="lvmsg">${res.lvMsg}</p>`:''}</div>`;
}
const verdict=r=>r.pts===r.max?P(['Dobrze!','Świetnie!','Brawo!','Tak jest!','Bez błędu!']):r.pts?'Prawie. Część jest dobrze.':P(['Jeszcze nie.','Spróbuj zrozumieć sposób:']);

/* ---------- state ---------- */
let VIEW='home',RUN=null,WARM=null,TIMER=null,CONFIRM_RESET=false,CHV='c1';
const TRAIN={topics:new Set(topicsOf('c1').map(t=>t.id)),level:'auto',n:10,path:true};
const TEST={level:2,timer:false,chs:new Set(['c1'])};
const $=s=>document.querySelector(s);
const testTopics=()=>CH.filter(c=>TEST.chs.has(c.id)).flatMap(c=>topicsOf(c.id));
const testCount=()=>testTopics().reduce((a,t)=>a+REP(t.id),0);
const testMin=n=>Math.max(45,Math.ceil(n*3.5/5)*5);

function newWarm(){const pool=TOPICS.filter(t=>t.id!=='kang'&&t.ch==='c1'||acc(t.id)!=null&&t.id!=='kang');const id=P(pool).id;WARM={q:makeQ(id,lvl(id),null,false),vals:[],res:null,hint:false,msg:''}}

function startRun(mode,o){
  clearInterval(TIMER);
  const seen=new Set(),wp=mode==='test'?true:(o.path!==undefined?o.path:TRAIN.path);
  RUN={mode,opts:o,level:o.level,n:o.n,qs:[],vals:[],res:[],hint:[],i:0,seen,wp,t0:Date.now(),done:false,pending:null,confirmEnd:false,msg:'',group:P(['A','B'])};
  if(mode==='test'){
    const ts=o.smart?o.topics.map(id=>T[id]):o.chs?CH.filter(c=>o.chs.includes(c.id)).flatMap(c=>topicsOf(c.id)):TOPICS.filter(t=>t.ch==='c1');
    ts.forEach(t=>{for(let r=0;r<(o.smart?1:REP(t.id));r++)RUN.qs.push(makeQ(t.id,o.level,seen,!o.smart))});
    if(o.smart?.mode==='verify')RUN.qs.push(makeQ(o.topics[0],o.level,seen,false));
    RUN.n=RUN.qs.length;RUN.vals=RUN.qs.map(()=>[]);RUN.names=CH.filter(c=>o.chs.includes(c.id)).map(c=>c.name);
    if(o.timer){RUN.deadline=Date.now()+testMin(RUN.n)*60000;TIMER=setInterval(tick,1000)}}
  else{if(o.smart)RUN.example=makeQ(o.topics[0],1,seen,false);
    let order=[];while(order.length<o.n){let s=shuffle(o.topics);if(order.length&&s.length>1&&s[0]===order[order.length-1])s.push(s.shift());order=order.concat(s)}RUN.order=order.slice(0,o.n);ensureQ(0)}
  VIEW='run';render();scrollTo(0,0);
}
function ensureQ(i){if(!RUN.qs[i]){const id=RUN.order[i];RUN.qs[i]=makeQ(id,RUN.level==='auto'?lvl(id):RUN.level,RUN.seen,RUN.wp);RUN.vals[i]=[]}}
function tick(){if(!RUN||RUN.done||!RUN.deadline){clearInterval(TIMER);return}const left=RUN.deadline-Date.now();
  if(left<=0){finishTest();return}const el=$('#timer');if(el){el.textContent=mmss(left);el.classList.toggle('low',left<5*60000)}}
const mmss=ms=>{const s=Math.max(0,Math.round(ms/1000));return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};

function doCheck(){
  const i=RUN.i,q=RUN.qs[i],vals=RUN.vals[i];
  if(isEmpty(q,vals)){RUN.msg=q.fields.some(fd=>fd.mark)?'Kliknij kreskę na osi i wypełnij pozostałe pola.':'Wypełnij wszystkie pola.';render();return}
  const r=gradeQ(q,vals);r.verdict=verdict(r);
  r.lvMsg=record(q,r.pts,r.max,RUN.level==='auto');RUN.res[i]=r;RUN.msg='';render();
  const b=document.querySelector('[data-act="next"]');b&&b.focus();
}
function doNext(){if(RUN.i+1>=RUN.n){finishRun();return}RUN.i++;ensureQ(RUN.i);RUN.msg='';render();focusFirst()}
function finishRun(){
  RUN.done=true;clearInterval(TIMER);
  const pts=RUN.res.reduce((a,r)=>a+(r?r.pts:0),0),max=RUN.qs.reduce((a,q)=>a+q.max,0),pct=Math.round(pts/max*100);
  const s={d:Date.now(),mode:RUN.mode,pts,max,pct,n:RUN.n,level:RUN.level,time:Date.now()-RUN.t0};
  if(RUN.opts.smart){
    const plan=RUN.opts.smart;
    if(plan.mode!=='mock')s.mode='train';
    plan.finish(RUN.qs.map((q,i)=>({id:q.topic,key:q.html+JSON.stringify(q.line||null),ok:RUN.res[i]?.pts===q.max})));
  }
  if(s.mode==='test'){s.grade=gradeOf(pct)[0];s.chs=RUN.opts.chs}
  S.sessions.push(s);if(S.sessions.length>200)S.sessions.shift();save();
  RUN.summary=s;VIEW='result';render();scrollTo(0,0);
}
function finishTest(){RUN.qs.forEach((q,i)=>{const r=gradeQ(q,RUN.vals[i]||[]);r.verdict=verdict(r);RUN.res[i]=r;record(q,r.pts,r.max,false)});finishRun()}
function focusFirst(){const el=document.querySelector('#main input:not([disabled]),#main select:not([disabled])');el&&el.focus({preventScroll:true})}

/* ---------- views ---------- */
function topicChip(t){const a=acc(t.id),[c,l]=status(a);
  return`<button class="tchip" data-act="topic" data-id="${t.id}"><span class="nm">${t.name}</span><span class="st ${c}">${l}</span><span class="mini">${a!=null?`<i class="c-${c}" style="width:${Math.max(4,Math.round(a*100))}%"></i>`:''}</span></button>`}
function chButton(c,act,extra){
  const a=chAcc(c.id),[st]=status(a);
  return`<button class="chbtn${extra||''}" data-act="${act}" data-id="${c.id}"><span class="sym">${c.sym}</span><b>${c.name}</b><small>${[c.pages,a!=null?`${Math.round(a*100)}%`:''].filter(Boolean).join(' · ')||'&nbsp;'}</small><span class="mini">${a!=null?`<i class="c-${st}" style="width:${Math.max(4,Math.round(a*100))}%"></i>`:''}</span></button>`;
}
const lvTag=q=>q.hasPath?' · z drogą':'';

function vHome(){
  const td=S.daily[today()]||0,st=streak(),w=weakTopics();
  if(!WARM)newWarm();
  const q=WARM.q,r=WARM.res;
  return`
  <section class="hello"><span class="eyebrow">Matematyka kl. 4 · działy</span>
    <h1>Cześć, ${esc(S.name)}!</h1>
    <p class="lead">${td?`Dziś rozwiązane zadania: <b>${td}</b>.`:'Dziś jeszcze nic nie rozwiązane.'} ${st>1?`Seria nauki: <span class="hl"><b>${st}</b> ${plural(st,'dzień','dni','dni')} z rzędu</span>.`:'Zacznij od zadania na rozgrzewkę.'}</p></section>
  <section class="stack"><div class="row" style="justify-content:space-between"><h2>Działy</h2><span class="note">Kliknij dział, żeby go poćwiczyć albo napisać z niego sprawdzian.</span></div>
    <div class="chgrid">${CH.map(c=>chButton(c,'chopen')).join('')}</div></section>
  <section class="card task">
    <div class="task-h"><span class="tn">Rozgrzewka</span><span class="pts">(${r?`<span class="got">${r.pts}</span>`:'.....'} / ${q.max} p.)</span><span class="tag">${T[q.topic].name} · ${LV[q.level]}</span></div>
    ${qBody(q,'w',WARM.vals,r)}
    ${WARM.hint&&!r?`<p class="hint"><b>Podpowiedź:</b> ${q.hint}</p>`:''}
    ${r?fbHTML(q,r):''}
    <div class="acts">${r?`<button class="primary" data-act="wnext">Następne zadanie</button>`:`<button class="primary" data-act="wcheck">Sprawdź</button>${WARM.hint?'':'<button class="ghost" data-act="whint">Podpowiedź</button>'}${WARM.msg?`<span class="warn">${WARM.msg}</span>`:''}`}</div>
  </section>
  <section class="modes dim">
    <button class="mode" data-act="go" data-v="test"><span class="eyebrow">Sprawdziany</span><b>Sprawdzian powtórkowy + 5 wariantów</b><small>Systemy zapisywania liczb – wersja podstawowa i wersje z innymi liczbami.</small></button>
    <button class="mode" data-act="go" data-v="train"><span class="eyebrow">Trening</span><b>Wybierz dział, tematy i poziom</b><small>Po każdym zadaniu od razu widać, czy dobrze, i jak to policzyć.</small></button>
    <button class="mode" data-act="go" data-v="test"><span class="eyebrow">Sprawdzian</span><b>Z wybranych działów, ocena 1–6</b><small>Wynik dopiero po oddaniu. Oceniana jest też droga do wyniku.</small></button>
    <button class="mode" data-act="weak"><span class="eyebrow">Słabe strony</span><b>10 zadań z tego, co sprawia kłopot</b><span class="ex">${w.map(id=>T[id].name).join(' · ')}</span></button>
  </section>`;
}

function vCh(){
  const c=C[CHV],ts=topicsOf(c.id),a=chAcc(c.id),n=testCount;
  return`<section class="hello"><span class="eyebrow">Dział</span>
    <div class="chhead"><span class="sym">${c.sym}</span><h1>${c.name}</h1></div>
    <p class="lead">${ts.length} ${plural(ts.length,'temat','tematy','tematów')}${a!=null?`, skuteczność działu ${Math.round(a*100)}%`:''}.${c.id==='c1'?' Wyższe poziomy tego działu są dla bardziej zaawansowanego ucznia.':''}</p></section>
  <div class="acts" style="margin-top:0"><button class="primary" data-act="chtrain" data-id="${c.id}">Trening z całego działu</button><button class="ghost" data-act="chtest" data-id="${c.id}">Sprawdzian z działu</button></div>
  <section class="stack"><h2>Tematy</h2><div class="tmap">${ts.map(topicChip).join('')}</div></section>`;
}

function vTrain(){
  return`<section class="hello"><span class="eyebrow">Trening</span><h1>Ćwicz krok po kroku</h1>
    <p class="lead">Po każdym zadaniu zobaczysz rozwiązanie. Poziomy: <b>podstawowy</b>, <b>rozszerzony</b> i <b>zaawansowany</b>. Na poziomie automatycznym zadania same stają się trudniejsze po trzech dobrych odpowiedziach z rzędu.</p></section>
  <section class="card stack">
    <span class="lbl">Działy (przycisk zaznacza lub odznacza wszystkie tematy działu)</span>
    <div class="chgrid">${CH.map(c=>{const ts=topicsOf(c.id),on=ts.every(t=>TRAIN.topics.has(t.id));return chButton(c,'tch',on?' on':'')}).join('')}</div>
    ${CH.map(c=>`<div class="grp"><h3><span class="sym">${c.sym}</span>${c.name}</h3><div class="chips">${topicsOf(c.id).map(t=>`<button class="chip${TRAIN.topics.has(t.id)?' on':''}" data-act="tchip" data-id="${t.id}" aria-pressed="${TRAIN.topics.has(t.id)}">${t.name}</button>`).join('')}</div></div>`).join('')}
    <span class="lbl">Poziom</span>
    <div class="seg" role="group">${[['auto','Automatyczny'],[1,'Podstawowy'],[2,'Rozszerzony'],[3,'Zaawansowany']].map(([v,l])=>`<button class="${String(TRAIN.level)===String(v)?'on':''}" data-act="tlv" data-v="${v}">${l}</button>`).join('')}</div>
    <span class="lbl">Liczba zadań</span>
    <div class="seg" role="group">${[5,10,15,20].map(n=>`<button class="${TRAIN.n===n?'on':''}" data-act="tn" data-v="${n}">${n}</button>`).join('')}</div>
    <label class="switch" for="t-path"><input type="checkbox" id="t-path" data-act="tpath"${TRAIN.path?' checked':''}> Zapisuj drogę do wyniku (kroki pośrednie, jak na sprawdzianie)</label>
    <div class="acts"><button class="primary" data-act="tstart"${TRAIN.topics.size?'':' disabled'}>Zacznij trening (${TRAIN.topics.size} ${plural(TRAIN.topics.size,'temat','tematy','tematów')})</button>${TRAIN.topics.size?'':'<span class="warn">Wybierz co najmniej jeden temat.</span>'}</div>
  </section>`;
}

function vTest(){
  const tests=S.sessions.filter(s=>s.mode==='test').slice(-3).reverse(),n=testCount();
  return`<section class="hello"><span class="eyebrow">Sprawdziany</span><h1>Sprawdziany</h1>
    <p class="lead">Na górze sprawdziany ze szkoły, niżej próbny sprawdzian z wybranych działów.</p></section>
  ${schoolSection()}
  <section class="stack"><h2>✏️ Próbny sprawdzian</h2>
    <p class="lead">Wybierz działy. Z każdego tematu dostaniesz jedno zadanie. Przy każdym zadaniu zapisujesz też <b>drogę do wyniku</b>, czyli kroki, którymi do niego doszedłeś. Punkty są za kroki i za odpowiedź. Odpowiedzi możesz zmieniać do końca, ocenę zobaczysz po oddaniu pracy.</p>
  <section class="card stack">
    <span class="lbl">Zakres sprawdzianu</span>
    <div class="chgrid">${CH.map(c=>chButton(c,'xch',TEST.chs.has(c.id)?' on':'')).join('')}</div>
    <p class="note">Zadań w sprawdzianie: <b>${n}</b>${TEST.chs.has('k')?' (w tym 5 zadań z gwiazdką)':''}.</p>
    <span class="lbl">Poziom trudności</span>
    <div class="seg" role="group">${[[1,'Podstawowy'],[2,'Rozszerzony'],[3,'Zaawansowany']].map(([v,l])=>`<button class="${TEST.level===v?'on':''}" data-act="xlv" data-v="${v}">${l}</button>`).join('')}</div>
    <label class="switch" for="x-timer"><input type="checkbox" id="x-timer" data-act="xtimer"${TEST.timer?' checked':''}> Odliczaj czas (${testMin(n)} minut)</label>
    <p class="scale">Skala ocen: 98–100% celujący (6), 90–97% bardzo dobry (5), 75–89% dobry (4), 60–74% dostateczny (3), 40–59% dopuszczający (2), 0–39% niedostateczny (1).</p>
    <div class="acts"><button class="primary" data-act="xstart">Rozpocznij sprawdzian</button></div>
  </section>
  ${tests.length?`<section class="stack"><h3>Ostatnie próbne sprawdziany</h3><div class="card hist">${tests.map(histRow).join('')}</div></section>`:''}
  </section>`;
}

function vFun(){
  return`<section class="hello"><span class="eyebrow">Ciekawe</span><h1>Ciekawostki i zadania z gwiazdką</h1>
    <p class="lead">Ciekawostki i łamigłówki matematyczne. Przy zadaniach z gwiazdką wpisujesz kroki rozwiązania, a potem wybierasz literę odpowiedzi A–E.</p></section>
  <section class="card stack"><h2>⭐ Zadania z gwiazdką</h2>
    <p class="note">Łamigłówki tekstowe i logiczne z losowanymi liczbami – za każdym razem trochę inne. Poziomy: podstawowy to zadania łatwiejsze, zaawansowany dodaje najtrudniejsze.</p>
    <div class="row"><button class="primary" data-act="kstart" data-v="5">5 zadań (z drogą)</button><button class="ghost" data-act="kstart" data-v="10">10 zadań</button><button class="ghost" data-act="ktest">Sprawdzian z gwiazdką</button></div></section>
  <section class="stack"><h2>Ciekawostki</h2><div class="fun">${FUN.map(x=>`<article class="fcard"><span class="pg">${x.pg}</span><h3>${x.t}</h3><p>${x.tx}</p>${x.ex?`<div class="ex2">${esc(x.ex)}</div>`:''}</article>`).join('')}</div></section>`;
}

function confirmBar(){
  if(!RUN.pending)return'';
  const t=RUN.mode==='test'?'Przerwać sprawdzian? Odpowiedzi nie zostaną ocenione ani zapisane.':'Zakończyć trening? Rozwiązane zadania są już zapisane w postępach.';
  return`<div class="confirm"><p>${t}</p><button class="danger primary" data-act="quitok">Tak, zakończ</button><button class="ghost" data-act="quitno">Wróć do zadań</button></div>`;
}

function vRun(){
  const r=RUN,i=r.i,q=r.qs[i],test=r.mode==='test';
  const title=r.opts.smart?r.opts.smart.title:test?'Sprawdzian':r.mode==='weak'?'Słabe strony':'Trening';
  const lvTxt=r.level==='auto'?'poziom automatyczny':'poziom '+LV[r.level];
  const done=test?r.vals.filter((v,k)=>!isEmpty(r.qs[k],v)).length:r.res.filter(Boolean).length;
  const res=test?null:r.res[i];
  let h=`<div class="run-top"><button class="soft" data-act="quit">Zakończ</button><span class="t">${title}</span><span class="note">${lvTxt}</span>${r.deadline?`<span class="timer" id="timer">${mmss(r.deadline-Date.now())}</span>`:''}<span class="cnt">${i+1} / ${r.n}</span></div>
  <div class="bar" aria-hidden="true"><i style="width:${done/r.n*100}%"></i></div>${confirmBar()}`;
  if(test){
    h+=`<div class="sheet-h"><b>kl. 4 Matematyka · grupa ${r.group}</b><span>${esc(S.name)} · ${new Date().toLocaleDateString('pl-PL')}</span></div>
    <p class="note">${r.names.join(' · ')}</p>
    <div class="dots" aria-label="Przejdź do zadania">${r.qs.map((qq,k)=>`<button class="${k===i?'cur':''}${!isEmpty(qq,r.vals[k])?' filled':''}" data-act="jump" data-v="${k}" aria-label="Zadanie ${k+1}">${k+1}</button>`).join('')}</div>`;
  }
  h+=`<article class="card task"><div class="task-h"><span class="tn">Zadanie ${i+1}.</span><span class="pts">(${res?`<span class="got">${res.pts}</span>`:'.....'} / ${q.max} p.)</span><span class="tag">${T[q.topic].name}${test?'':' · '+LV[q.level]}</span></div>
  ${qBody(q,'r',r.vals[i],res)}
  ${!test&&r.hint[i]&&!res?`<p class="hint"><b>Podpowiedź:</b> ${q.hint}</p>`:''}
  ${res?fbHTML(q,res):''}
  <div class="acts">`;
  if(test){
    const left=r.qs.filter((qq,k)=>isEmpty(qq,r.vals[k])).length;
    h+=`${i>0?'<button class="ghost" data-act="prev">Poprzednie</button>':''}${i+1<r.n?'<button class="primary" data-act="tnext">Następne</button>':''}<button class="${i+1<r.n?'ghost':'primary'} sp" data-act="hand">Oddaj sprawdzian</button></div>`;
    if(r.confirmEnd)h+=`<div class="confirm" style="margin-top:14px"><p>${left?`Bez pełnych odpowiedzi ${plural(left,'zostało','zostały','zostało')} ${left} ${plural(left,'zadanie','zadania','zadań')}. `:''}Oddać sprawdzian do oceny?</p><button class="primary" data-act="handok">Oddaj</button><button class="ghost" data-act="handno">Jeszcze sprawdzę</button></div>`;
  }else{
    h+=res?`<button class="primary" data-act="next">${i+1<r.n?'Następne zadanie':'Zobacz wynik'}</button>`:`<button class="primary" data-act="check">Sprawdź</button>${r.hint[i]?'':'<button class="ghost" data-act="hint">Podpowiedź</button>'}${r.msg?`<span class="warn">${r.msg}</span>`:''}`;
    h+='</div>';
  }
  return h+'</article>';
}

function yoursText(q,vals){return q.fields.map((fd,j)=>fd.mark?(vals[j]!=null?'kreska nr '+vals[j]:'—'):fd.kind==='sel'?selLabel(fd,vals[j]):fd.kind==='frac'?(parseFrac(vals[j])?MXt(parseFrac(vals[j])):'—'):(String(vals[j]??'').trim()?esc(vals[j]):'—')).join(', ')}
function vResult(){
  const r=RUN,s=r.summary,test=s.mode==='test',[g,gn]=gradeOf(s.pct);
  const full=r.res.filter(x=>x&&x.pts===x.max).length;
  const errTopics=[...new Set(r.qs.map((q,k)=>r.res[k]&&r.res[k].pts<q.max?q.topic:null).filter(Boolean))];
  const pathLost=r.qs.reduce((a,q,k)=>a+(r.res[k]?q.fields.filter((fd,j)=>fd.path&&!r.res[k].ok[j]).length:0),0);
  const pathAll=r.qs.reduce((a,q)=>a+q.fields.filter(fd=>fd.path).length,0);
  const names={6:'celujący',5:'bardzo dobry',4:'dobry',3:'dostateczny',2:'dopuszczający',1:'niedostateczny'};
  let h=`<section class="hello"><span class="eyebrow">${r.opts.smart?.title||(test?'Wynik sprawdzianu':'Wynik treningu')}</span><h1>${s.pct>=90?'Świetna robota!':s.pct>=60?'Dobra robota!':'Jest nad czym popracować'}</h1></section>
  <section class="card res-top">
    ${test?`<div class="stamp" aria-label="Ocena ${g}"><b>${g}</b><span>${gn}</span></div>`:''}
    <div class="stack" style="gap:6px;min-width:0">
      <div class="big">${s.pts} <small>/ ${s.max} p.</small></div>
      <p><b>${s.pct}%</b> ${test?`· ocena ${names[g]}`:`· ${full} ${plural(full,'zadanie','zadania','zadań')} w pełni dobrze`} · czas ${mmss(s.time)}</p>
      ${pathAll?`<p class="note">Droga do wyniku: ${pathAll-pathLost} z ${pathAll} kroków poprawnych.</p>`:''}
      ${test?'<p class="scale">Skala: 98–100% = 6, 90–97% = 5, 75–89% = 4, 60–74% = 3, 40–59% = 2, 0–39% = 1.</p>':''}
    </div>
  </section>
  <div class="acts" style="margin-top:0">${errTopics.length?`<button class="primary" data-act="fix" data-v="${errTopics.join(',')}">Poćwicz tematy z błędami (${errTopics.length})</button>`:''}
    <button class="${errTopics.length?'ghost':'primary'}" data-act="again">${test?'Nowy sprawdzian':'Jeszcze raz'}</button><button class="ghost" data-act="go" data-v="progress">Zobacz postępy</button></div>
  <section class="stack"><h2>Zadania</h2><p class="note">Kliknij zadanie, żeby zobaczyć rozwiązanie.</p><div class="rlist">`;
  r.qs.forEach((q,k)=>{const x=r.res[k];if(!x)return;const m=x.pts===x.max?['y','✓']:x.pts?['p','½']:['n','✗'];
    h+=`<details class="ritem"${x.pts<x.max&&test?' open':''}><summary><span class="mark ${m[0]}">${m[1]}</span><span>Zadanie ${k+1}. ${T[q.topic].name}</span><span class="rp">${x.pts}/${x.max}</span></summary>
    <div class="rb">${q.kang?q.html:`<div class="q-text">${q.html}</div>`}${q.line?`<div class="axis">${lineSVG(q,'v'+k,r.vals[k],true,true)}</div>`:''}
    <p class="ans-line">Twoje odpowiedzi: <b>${yoursText(q,r.vals[k])}</b></p><p class="ans-line">Poprawnie: ${q.fields.map(ansText).join('; ')}</p><p class="expl note" style="color:var(--fg)">${q.expl}</p></div></details>`});
  return h+'</div></section>'+sendPanel();
}

function histRow(s){const d=new Date(s.d);const m={train:'Trening',test:'Sprawdzian',weak:'Słabe strony'}[s.mode]||s.mode;
  const sc=s.chs?' · '+s.chs.map(id=>C[id]?C[id].sym:'').join(' '):'';
  return`<div class="hrow"><span class="d">${d.toLocaleDateString('pl-PL',{day:'2-digit',month:'2-digit'})} ${d.toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'})}</span><span>${m}${sc}${s.level&&s.level!=='auto'?' · '+LV[s.level]:''}</span><span class="s">${s.pts}/${s.max} · ${s.pct}%</span><span class="g">${s.grade||''}</span></div>`}

function chartSVG(list){
  const W=620,H=210,l=36,rt=10,t=26,b=28,ih=H-t-b,n=list.length,slot=(W-l-rt)/Math.max(n,6),bw=Math.min(34,slot*.6);
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Wyniki ostatnich sesji w procentach">`;
  [0,50,75,100].forEach(v=>{const y=t+ih-ih*v/100;s+=`<line x1="${l}" x2="${W-rt}" y1="${y}" y2="${y}" class="gl"/><text x="${l-6}" y="${y+4}" class="gt" text-anchor="end">${v}%</text>`});
  list.forEach((x,i)=>{const cx=l+slot*i+slot/2,hgt=Math.max(2,ih*x.pct/100),y=t+ih-hgt;
    s+=`<rect x="${cx-bw/2}" y="${y}" width="${bw}" height="${hgt}" rx="3" class="${x.mode==='test'?'bx':'bt'}"/>`;
    s+=x.grade?`<text x="${cx}" y="${y-6}" class="gr">${x.grade}</text>`:`<text x="${cx}" y="${y-6}" class="vl">${x.pct}</text>`;
    const d=new Date(x.d);s+=`<text x="${cx}" y="${H-8}" class="gt" text-anchor="middle">${d.getDate()}.${d.getMonth()+1}</text>`});
  return s+'</svg>';
}

function vProgress(){
  const all=TOPICS.flatMap(t=>(S.topics[t.id]||{recent:[]}).recent);
  const overall=all.length?Math.round(all.reduce((a,b)=>a+b,0)/all.length*100):null;
  const grades=S.sessions.filter(s=>s.grade).map(s=>s.grade);
  const last=S.sessions.slice(-12);
  return`<section class="hello"><span class="eyebrow">Postępy</span><h1>Jak idzie nauka</h1>
    <p class="lead">Skuteczność liczona jest z ostatnich 20 zadań w każdym temacie, więc pokazuje, co umiesz teraz, a nie miesiąc temu.</p></section>
  ${sendPanel()}
  <section class="tiles">
    <div class="tile"><b>${S.count}</b><span>rozwiązanych zadań</span></div>
    <div class="tile"><b>${overall==null?'—':overall+'%'}</b><span>średnia skuteczność</span></div>
    <div class="tile"><b>${streak()}</b><span>${plural(streak(),'dzień','dni','dni')} nauki z rzędu</span></div>
    <div class="tile"><b>${S.sessions.filter(s=>s.mode==='test').length?Math.max(...S.sessions.filter(s=>s.mode==='test').map(s=>s.pct))+'%':'—'}</b><span>najlepszy wynik sprawdzianu</span></div>
  </section>
  <section class="stack"><h2>Ostatnie sesje</h2>
    ${last.length?`<div class="card chart">${chartSVG(last)}<div class="legend"><span><i style="background:var(--ink)"></i>trening (% poprawnych)</span><span><i style="background:var(--red)"></i>sprawdzian (ocena)</span></div></div>`:'<div class="empty">Tu pojawi się wykres po pierwszym treningu lub sprawdzianie.</div>'}
  </section>
  ${CH.map(c=>{const a=chAcc(c.id);return`<section class="stack"><div class="row" style="justify-content:space-between"><h2><span class="hl">${c.sym}</span> ${c.name}</h2><span class="note">${a==null?'jeszcze nie ćwiczone':'skuteczność '+Math.round(a*100)+'%'}</span></div><div class="card ttable">
    ${topicsOf(c.id).map(t=>{const a=acc(t.id),[cl]=status(a),L=lvl(t.id),n=(S.topics[t.id]||{att:0}).att;
      return`<div class="trow"><span class="nm">${t.name}<br><span class="note">${n?`${n} ${plural(n,'zadanie','zadania','zadań')}`:'jeszcze nie ćwiczone'}</span></span>
      <span class="mini">${a!=null?`<i class="c-${cl}" style="width:${Math.max(4,Math.round(a*100))}%"></i>`:''}</span>
      <span class="pc">${a==null?'—':Math.round(a*100)+'%'}</span>
      <span class="lvdots" title="Poziom: ${LV[L]}">${[1,2,3].map(k=>`<i class="${k<=L?'on':''}"></i>`).join('')}</span>
      <button class="soft" data-act="topic" data-id="${t.id}">Ćwicz</button></div>`}).join('')}
  </div></section>`}).join('')}
  <p class="note">Kropki pokazują poziom automatyczny danego tematu: podstawowy, rozszerzony albo zaawansowany.</p>
  ${S.sessions.length?`<section class="stack"><h2>Historia</h2><div class="card hist">${S.sessions.slice(-15).reverse().map(histRow).join('')}</div></section>`:''}
  <section class="card stack v2-set"><h2>Ustawienia</h2><p class="note">Imię, wysyłanie wyników rodzicowi i kopia zapasowa są w ustawieniach aplikacji.</p><div><button class="primary" data-act="parent-settings">⚙️ Otwórz Ustawienia</button></div></section>
  <section class="card stack set-p"><h2>Ustawienia</h2>
    <label class="row" for="name-in"><span class="lbl">Imię ucznia</span><input id="name-in" class="name-in" value="${esc(S.name)}" maxlength="24"></label>
    <p class="note">Wyniki zapisują się w tej przeglądarce na tym urządzeniu.</p>
    ${CONFIRM_RESET?`<div class="confirm"><p>Usunąć wszystkie wyniki i poziomy? Tego nie da się cofnąć.</p><button class="primary danger" data-act="resetok">Tak, usuń</button><button class="ghost" data-act="resetno">Anuluj</button></div>`:'<div><button class="soft" data-act="reset">Wyczyść postępy</button></div>'}
  </section>`;
}

/* ---------- wysyłanie wyników ---------- */
let SEND={copied:false,show:false,msg:''};
const MODE_N={train:'Trening',test:'Sprawdzian',weak:'Słabe strony'};
function sessLine(s){const d=new Date(s.d);return`${d.toLocaleDateString('pl-PL',{day:'2-digit',month:'2-digit'})} ${d.toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'})} · ${MODE_N[s.mode]||s.mode}${s.chs?' ['+s.chs.map(id=>C[id]?C[id].name:id).join(', ')+']':''}${s.level&&s.level!=='auto'?' ('+LV[s.level]+')':''} · ${s.pts}/${s.max} p. · ${s.pct}%`}
function summaryText(){
  const all=TOPICS.flatMap(t=>(S.topics[t.id]||{recent:[]}).recent);
  const overall=all.length?Math.round(all.reduce((a,b)=>a+b,0)/all.length*100)+'%':'brak danych';
  const tests=S.sessions.filter(s=>s.mode==='test').slice(-5).reverse();
  const last=S.sessions[S.sessions.length-1];
  let t=`Wyniki: ${S.name} · Matematyka kl. 4\nStan na: ${new Date().toLocaleString('pl-PL',{dateStyle:'short',timeStyle:'short'})}\n\n`;
  const td=today(),tds=S.sessions.filter(s=>ymd(new Date(s.d))===td);
  t+=`DZISIAJ: ${S.daily[td]||0} ${plural(S.daily[td]||0,'zadanie','zadania','zadań')}`;
  if(tds.length){const p=tds.reduce((a,s)=>a+s.pts,0),m=tds.reduce((a,s)=>a+s.max,0);t+=` · ${tds.length} ${plural(tds.length,'sesja','sesje','sesji')} · ${p}/${m} p. (${Math.round(p/m*100)}%)\n${tds.map(s=>'- '+sessLine(s)).join('\n')}`}
  t+='\n\n';
  if(last&&ymd(new Date(last.d))!==td)t+=`Ostatnia nauka: ${sessLine(last)}\n\n`;
  const wk=TOPICS.filter(x=>{const a=acc(x.id);return a!=null&&a<.5}).map(x=>x.name);
  const top=TOPICS.filter(x=>{const a=acc(x.id);return a!=null&&a>=.8}).map(x=>x.name);
  t+=`OGÓŁEM\nRozwiązane zadania: ${S.count}\nŚrednia skuteczność: ${overall}\nDni nauki z rzędu: ${streak()}\nDni nauki łącznie: ${S.days.length}\n`;
  t+=`Opanowane tematy: ${top.length?top.join(', '):'jeszcze żaden'}\nDo poprawy: ${wk.length?wk.join(', '):'brak'}\n\n`;
  t+=`Sprawdziany:\n${tests.length?tests.map(s=>'- '+sessLine(s)).join('\n'):'- jeszcze żadnego'}\n\n`;
  t+='Działy (skuteczność z ostatnich 20 zadań w temacie):\n';
  t+=CH.map(c=>{const a=chAcc(c.id);const pr=topicsOf(c.id).filter(x=>acc(x.id)!=null);
    return`${c.name}: ${a==null?'nie ćwiczony':Math.round(a*100)+'%'}${pr.length?'\n'+pr.map(x=>`  - ${x.name}: ${Math.round(acc(x.id)*100)}% · ${status(acc(x.id))[1]} · poziom ${LV[lvl(x.id)]}`).join('\n'):''}`}).join('\n');
  const rec=S.sessions.slice(-10).reverse();
  if(rec.length)t+=`\n\nOstatnie sesje:\n${rec.map(s=>'- '+sessLine(s)).join('\n')}`;
  return t;
}
function smsText(){
  const td=today(),tds=S.sessions.filter(s=>ymd(new Date(s.d))===td),n=S.daily[td]||0;
  const all=TOPICS.flatMap(t=>(S.topics[t.id]||{recent:[]}).recent);
  const overall=all.length?Math.round(all.reduce((a,b)=>a+b,0)/all.length*100)+'%':'-';
  let t=`${S.name} - matma: dziś ${n} ${plural(n,'zadanie','zadania','zadań')}`;
  if(tds.length){const p=tds.reduce((a,s)=>a+s.pts,0),m=tds.reduce((a,s)=>a+s.max,0);t+=`, ${p}/${m} p. (${Math.round(p/m*100)}%)`}
  t+=`. Razem ${S.count} zadań, skuteczność ${overall}, ${streak()} ${plural(streak(),'dzień','dni','dni')} z rzędu.`;
  const wk=TOPICS.filter(x=>{const a=acc(x.id);return a!=null&&a<.5}).map(x=>x.name);
  if(wk.length)t+=` Do poprawy: ${wk.slice(0,6).join(', ')}.`;
  return t;
}
let CONTACT=(()=>{try{return Object.assign({mail:'',tel:''},JSON.parse(localStorage.getItem('kontakt-v1'))||{})}catch(e){return{mail:'',tel:''}}})();
const saveContact=()=>{try{localStorage.setItem('kontakt-v1',JSON.stringify(CONTACT))}catch(e){}};
const telDigits=()=>CONTACT.tel.replace(/[^\d+]/g,'');
function contactOk(kind){
  if(kind==='mail'&&!/^\S+@\S+\.\S+$/.test(CONTACT.mail.trim())){SEND.msg='Wpisz poprawny adres e-mail.';render();return false}
  if(kind==='sms'&&telDigits().replace('+','').length<9){SEND.msg='Wpisz numer telefonu (9 cyfr).';render();return false}
  SEND.msg='';return true}
function smsHref(){const t=telDigits();return`sms:${t.startsWith('+')?t:'+48'+t}?&body=${encodeURIComponent(smsText())}`}
function mailHref(){return`mailto:${CONTACT.mail.trim()}?subject=${encodeURIComponent('Wyniki z matematyki: '+S.name)}&body=${encodeURIComponent(summaryText())}`}
function sendPanel(){
  return`<section class="card stack send-p"><h2>Wyślij zestawienie wyników</h2>
    <p class="note">Wpisz, dokąd wysłać zestawienie (zapamiętamy to na tym urządzeniu). Zestawienie uzupełnia się samo z Twoich wyników.</p>
    <label class="fld wide"><span>Adres e-mail</span><input class="sf txt" data-ct="mail" type="email" inputmode="email" autocomplete="email" autocapitalize="none" placeholder="np. imie@gmail.com" value="${esc(CONTACT.mail)}"></label>
    <label class="fld wide"><span>Numer telefonu (SMS)</span><input class="sf txt" data-ct="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="np. 600 100 200" value="${esc(CONTACT.tel)}"></label>
    <div class="row"><button class="primary" data-act="smail">Wyślij e-mailem</button><button class="primary" data-act="ssms">Wyślij SMS-em</button><button class="ghost" data-act="copy">Skopiuj zestawienie</button>${SEND.copied?'<span class="okmsg">Skopiowano</span>':''}${SEND.msg?`<span class="warn">${SEND.msg}</span>`:''}</div>
    <p class="note">Przyciski otwierają pocztę albo Wiadomości z gotowym tekstem, który trzeba jeszcze wysłać. Jeśli nic się nie otworzy, skopiuj zestawienie i wklej je do nowej wiadomości.</p>
    ${SEND.show?`<textarea class="sum-box" id="sum-box" readonly aria-label="Zestawienie wyników">${esc(summaryText())}</textarea>`:''}
  </section>`;
}

function render(){
  const nav=VIEW==='run'||VIEW==='result'?(RUN&&RUN.mode==='test'?'test':RUN&&RUN.mode==='train'?'train':''):VIEW==='ch'?'home':VIEW==='school'?'test':VIEW;
  document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('on',b.dataset.go===nav));
  /* V3: React – komponent widoku (JSX) albo dawny szablon jako drzewo React (HtmlTree); dawne v*() = wzorzec testu zgodności */
  RSEQ++;
  const C=MVIEWS[VIEW];
  showReact($('#main'), C ? h(C,null) : h(HtmlTree,{html:LEGACY[VIEW](),seq:RSEQ}));
}
let RSEQ=0;
const LEGACY={school:()=>vSchool(),home:()=>vHome(),ch:()=>vCh(),train:()=>vTrain(),test:()=>vTest(),fun:()=>vFun(),progress:()=>vProgress(),run:()=>vRun(),result:()=>vResult()};
/** widoki przepisane na JSX (reszta – HtmlTree z dawnego szablonu) */
const MVIEWS={};
function go(v){
  if(VIEW==='run'&&RUN&&!RUN.done&&v!=='run'){RUN.pending=v;render();scrollTo(0,0);return}
  CONFIRM_RESET=false;VIEW=v;render();scrollTo(0,0);
}

/* ---------- events ---------- */
function setV(arr,k,el){if(el.dataset.p!=null){const a=Array.isArray(arr[k])?arr[k]:['','',''];a[+el.dataset.p]=el.value;arr[k]=a}else arr[k]=el.value}
document.querySelector('.nav').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});
$('#main').addEventListener('input',e=>{
  const el=e.target;
  if(el.id==='name-in'){S.name=el.value.trim()||defName();save();return}
  if(el.dataset.ct){CONTACT[el.dataset.ct]=el.value;saveContact();SEND.msg='';return}
  if(el.dataset.k==null)return;const k=+el.dataset.k;
  if(el.dataset.ns==='w')setV(WARM.vals,k,el);
  else if(RUN){setV(RUN.vals[RUN.i],k,el);if(RUN.mode==='test'){const d=document.querySelectorAll('.dots button')[RUN.i];d&&d.classList.toggle('filled',!isEmpty(RUN.qs[RUN.i],RUN.vals[RUN.i]))}}
});
$('#main').addEventListener('change',e=>{
  if(e.target.id==='x-timer'){TEST.timer=e.target.checked;return}
  if(e.target.id==='t-path'){TRAIN.path=e.target.checked;return}
  if(e.target.tagName==='SELECT'&&e.target.dataset.k!=null){const k=+e.target.dataset.k;if(e.target.dataset.ns==='w')WARM.vals[k]=e.target.value;else if(RUN){RUN.vals[RUN.i][k]=e.target.value;if(RUN.mode==='test'){const d=document.querySelectorAll('.dots button')[RUN.i];d&&d.classList.toggle('filled',!isEmpty(RUN.qs[RUN.i],RUN.vals[RUN.i]))}}}
});
function act(a,el){
  const v=el.dataset.v;
  switch(a){
    case'go':go(v);break;
    case'weak':startRun('weak',{topics:weakTopics(),level:'auto',n:10});break;
    case'topic':startRun('train',{topics:[el.dataset.id],level:'auto',n:8});break;
    case'chopen':{const id=el.dataset.id;if(id==='k'){go('fun')}else{CHV=id;VIEW='ch';render();scrollTo(0,0)}break}
    case'chtrain':startRun('train',{topics:topicsOf(el.dataset.id).map(t=>t.id),level:'auto',n:12});focusFirst();break;
    case'chtest':TEST.chs=new Set([el.dataset.id]);go('test');break;
    case'kstart':startRun('train',{topics:['kang'],level:'auto',n:+v,path:true});focusFirst();break;
    case'ktest':TEST.chs=new Set(['k']);go('test');break;
    case'wcheck':{const q=WARM.q;if(isEmpty(q,WARM.vals)){WARM.msg=q.fields.some(fd=>fd.mark)?'Kliknij kreskę na osi.':'Wypełnij wszystkie pola.';render();return}
      const r=gradeQ(q,WARM.vals);r.verdict=verdict(r);r.lvMsg=record(q,r.pts,r.max,true);WARM.res=r;WARM.msg='';render();const b=document.querySelector('[data-act="wnext"]');b&&b.focus({preventScroll:true});break}
    case'wnext':newWarm();render();focusFirst();break;
    case'whint':WARM.hint=true;render();break;
    case'tick':{const ns=el.dataset.ns,k=+el.dataset.k,t=+el.dataset.t;if(ns==='w'){WARM.vals[k]=t;WARM.msg=''}else{RUN.vals[RUN.i][k]=t;RUN.msg=''}render();
      const g=document.querySelector(`[data-act="tick"][data-t="${t}"]`);g&&g.focus({preventScroll:true});break}
    case'tchip':{const id=el.dataset.id;TRAIN.topics.has(id)?TRAIN.topics.delete(id):TRAIN.topics.add(id);render();break}
    case'tch':{const ts=topicsOf(el.dataset.id).map(t=>t.id),on=ts.every(id=>TRAIN.topics.has(id));ts.forEach(id=>on?TRAIN.topics.delete(id):TRAIN.topics.add(id));render();break}
    case'tlv':TRAIN.level=v==='auto'?'auto':+v;render();break;
    case'tn':TRAIN.n=+v;render();break;
    case'tstart':if(TRAIN.topics.size)startRun('train',{topics:[...TRAIN.topics],level:TRAIN.level,n:TRAIN.n});focusFirst();break;
    case'xch':{const id=el.dataset.id;if(TEST.chs.has(id)){if(TEST.chs.size>1)TEST.chs.delete(id)}else TEST.chs.add(id);render();break}
    case'xlv':TEST.level=+v;render();break;
    case'xstart':startRun('test',{level:TEST.level,timer:TEST.timer,chs:[...TEST.chs]});focusFirst();break;
    case'check':doCheck();break;
    case'hint':RUN.hint[RUN.i]=true;render();break;
    case'next':doNext();break;
    case'tnext':RUN.i++;RUN.confirmEnd=false;render();focusFirst();break;
    case'prev':RUN.i--;RUN.confirmEnd=false;render();focusFirst();break;
    case'jump':RUN.i=+v;RUN.confirmEnd=false;render();focusFirst();break;
    case'hand':RUN.confirmEnd=true;render();break;
    case'handno':RUN.confirmEnd=false;render();break;
    case'handok':finishTest();break;
    case'quit':RUN.pending='home';render();scrollTo(0,0);break;
    case'quitno':RUN.pending=null;render();break;
    case'smart-back':RUN.opts.smart.back();break;
    case'quitok':{if(RUN.opts.smart){RUN.opts.smart.back();return}const t=RUN.pending;clearInterval(TIMER);RUN.done=true;RUN=null;VIEW=t;render();scrollTo(0,0);break}
    case'again':if(RUN.mode==='test')startRun('test',Object.assign({},RUN.opts,{timer:!!RUN.deadline}));else startRun(RUN.mode,Object.assign({},RUN.opts,{topics:[...new Set(RUN.order)]}));focusFirst();break;
    case'fix':{const ts=v.split(',');startRun('train',{topics:ts,level:'auto',n:Math.max(6,Math.min(15,ts.length*2))});focusFirst();break}
    case'smail':if(contactOk('mail'))window.open(mailHref(),'_blank');break;
    case'ssms':if(contactOk('sms'))window.open(smsHref(),'_blank');break;
    case'copy':{const txt=summaryText();const done=ok=>{SEND.copied=ok;SEND.show=!ok;render();
        if(!ok){const b=$('#sum-box');if(b){b.focus();b.select()}}else setTimeout(()=>{SEND.copied=false;if(VIEW==='progress'||VIEW==='result')render()},2500)};
      try{navigator.clipboard.writeText(txt).then(()=>done(true),()=>done(false))}catch(e){done(false)}break}
    case'parent-settings':try{parent.postMessage({type:'open-settings'},'*')}catch(e){}break;
    case'reset':CONFIRM_RESET=true;render();break;
    case'resetno':CONFIRM_RESET=false;render();break;
    case'resetok':S=blank();save();CONFIRM_RESET=false;WARM=null;render();break;
    case'sopen':schOpen(v);break;
    case'scheck':schGrade();break;
    case'slist':SCH.view='list';SCH.res=null;render();scrollTo(0,0);break;
  }
}

const KEYS=['1','2','3','4','5','6','7','8','9','0','−','+','·',':','=','(',')',',','²','³'];
const KP=document.createElement('div');KP.id='kp';KP.hidden=true;
KP.innerHTML='<div class="kp-keys">'+KEYS.map(c=>`<button type="button" data-kc="${c}">${c}</button>`).join('')+'</div><div class="kp-bar"><button type="button" data-kx="hide" class="kp-w" aria-label="Zwiń">▼</button><button type="button" data-kx="next" class="kp-w kp-go">Dalej ▶</button><button type="button" data-kx="sys" class="kp-w" aria-label="Pełna klawiatura">⌨</button><button type="button" data-kx="del" class="kp-w" aria-label="Usuń">⌫</button></div>';
document.body.appendChild(KP);
const ansInputs=()=>[...document.querySelectorAll('#main input[data-k]:not([disabled])')];
function kpPad(){document.body.style.setProperty('--kph',KP.hidden?'0px':KP.offsetHeight+'px')}
function kpShow(inp){KP.hidden=false;KP.classList.toggle('sys',KBSYS);document.body.classList.add('kp-on');kpPad();
  setTimeout(()=>{try{inp.scrollIntoView({block:'center',behavior:'smooth'})}catch(_){}},60)}
function kpHide(){KP.hidden=true;document.body.classList.remove('kp-on');kpPad()}
document.addEventListener('focusin',e=>{const t=e.target;if(t.tagName!=='INPUT'||!t.closest('#main'))return;LASTIN=t;if(t.dataset.k!=null&&!t.disabled)kpShow(t);else kpHide()});
document.addEventListener('focusout',()=>setTimeout(()=>{const a=document.activeElement;if(!(a&&a.tagName==='INPUT'&&a.closest('#main')&&a.dataset.k!=null)&&!KP.contains(a))kpHide()},120));
KP.addEventListener('mousedown',e=>e.preventDefault());
KP.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  let inp=LASTIN&&document.body.contains(LASTIN)&&!LASTIN.disabled?LASTIN:ansInputs()[0];if(!inp)return;
  const x=b.dataset.kx;
  if(x==='hide'){inp.blur();kpHide();return}
  if(x==='sys'){KBSYS=!KBSYS;ansInputs().forEach(i=>i.setAttribute('inputmode',KBSYS?'decimal':'none'));KP.classList.toggle('sys',KBSYS);kpPad();inp.blur();setTimeout(()=>inp.focus(),30);return}
  if(x==='next'){const l=ansInputs(),i=l.indexOf(inp);if(i>=0&&i<l.length-1){l[i+1].focus()}else{inp.blur();kpHide()}return}
  const a=inp.selectionStart==null?inp.value.length:inp.selectionStart,z=inp.selectionEnd==null?a:inp.selectionEnd;
  let v=inp.value,pos;
  if(x==='del'){if(a!==z){v=v.slice(0,a)+v.slice(z);pos=a}else if(a>0){v=v.slice(0,a-1)+v.slice(a);pos=a-1}else return}
  else{const c=b.dataset.kc;v=v.slice(0,a)+c+v.slice(z);pos=a+c.length}
  inp.value=v;inp.focus();try{inp.setSelectionRange(pos,pos)}catch(_){}
  inp.dispatchEvent(new Event('input',{bubbles:true}));
});
$('#main').addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el||el.tagName==='INPUT'||el.tagName==='SELECT')return;act(el.dataset.act,el)});
$('#main').addEventListener('keydown',e=>{
  if(e.key!=='Enter'&&e.key!==' ')return;
  const el=e.target;
  if(el.dataset&&el.dataset.act==='tick'){e.preventDefault();act('tick',el);return}
  if(e.key!=='Enter'||el.tagName!=='INPUT'||el.dataset.k==null)return;
  e.preventDefault();
  if(el.dataset.ns==='w'){act('wcheck',el);return}
  if(!RUN)return;
  const sel='#main .fields input:not([disabled]),#main .fields select:not([disabled])';
  if(RUN.mode==='test'){const ins=[...document.querySelectorAll(sel)];const ix=ins.indexOf(el);if(ix<ins.length-1)ins[ix+1].focus();else if(RUN.i+1<RUN.n)act('tnext',el);return}
  const ins=[...document.querySelectorAll(sel)];const ix=ins.indexOf(el);
  if(ix>=0&&ix<ins.length-1)ins[ix+1].focus();else doCheck();
});


/* ---------- SPRAWDZIANY POWTÓRKOWE (wersja podstawowa + warianty) ---------- */
const SCH_KEY='school-tests-v1';
function schLoad(){try{return JSON.parse(localStorage.getItem(SCH_KEY))||{best:{},hist:[]}}catch(e){return{best:{},hist:[]}}}
function schSave(d){try{localStorage.setItem(SCH_KEY,JSON.stringify(d))}catch(e){}}
let SCH={view:'list',test:null,vals:{},res:null};
const sfmt=n=>Number(n).toLocaleString('pl-PL');
const spts=x=>String(Math.round(x*10)/10).replace('.',',');
function srng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* liczba słownie (do 999 999) */
const W1=['','jeden','dwa','trzy','cztery','pięć','sześć','siedem','osiem','dziewięć'];
const W11=['dziesięć','jedenaście','dwanaście','trzynaście','czternaście','piętnaście','szesnaście','siedemnaście','osiemnaście','dziewiętnaście'];
const W10=['','','dwadzieścia','trzydzieści','czterdzieści','pięćdziesiąt','sześćdziesiąt','siedemdziesiąt','osiemdziesiąt','dziewięćdziesiąt'];
const W100=['','sto','dwieście','trzysta','czterysta','pięćset','sześćset','siedemset','osiemset','dziewięćset'];
function w3(n){const s=[],h=Math.floor(n/100),t=Math.floor(n%100/10),u=n%10;if(h)s.push(W100[h]);if(t===1)s.push(W11[u]);else{if(t)s.push(W10[t]);if(u)s.push(W1[u])}return s.join(' ')}
function words(n){const k=Math.floor(n/1000),r=n%1000,s=[];if(k)s.push(k===1?'tysiąc':w3(k)+' '+plural(k,'tysiąc','tysiące','tysięcy'));if(r)s.push(w3(r));return s.join(' ')}
const wnorm=s=>String(s==null?'':s).toLowerCase().replace(/[.,!?;]/g,' ').replace(/\s+/g,' ').trim();
const dagTxt=d=>d>=100?`${Math.floor(d/100)} kg${d%100?` ${d%100} dag`:''}`:`${d} dag`;
const zgTxt=g=>`${Math.floor(g/100)} zł${g%100?` ${g%100} gr`:''}`;
const hm=m=>`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`;
const sign=(a,b)=>a<b?'<':a>b?'>':'=';

/* ---- generatory zadań: v = wartości (oryginał) albo losowane przez r/p ---- */
function schBuild(kind){
  const orig=kind==='orig',seed=kind==='rand'?Date.now():{v1:4101,v2:4202,v3:4303,v4:4404,v5:4505}[kind]||1;
  const rnd=srng(seed),r=(a,b)=>a+Math.floor(rnd()*(b-a+1)),p=a=>a[Math.floor(rnd()*a.length)];
  const T=[];

  /* 1. zapis cyframi i słowami */
  {const a=orig?34108:r(11,99)*1000+r(1,9)*100+r(1,9),b=orig?209630:r(101,909)*1000+r(1,9)*100+r(1,9)*10;
   T.push({pts:1,q:`a) Zapisz cyframi liczbę <i>${words(a)}</i>.<br>b) Zapisz słowami liczbę <b>${b}</b>.`,
    f:[{l:'a)',k:'n',a},{l:'b)',k:'w',a:words(b)}],
    ex:`a) ${words(a)} = <b>${sfmt(a)}</b> (pilnuj zer w pustych rzędach!).<br>b) Podziel na klasy: ${sfmt(Math.floor(b/1000))} | ${String(b%1000).padStart(3,'0')} → <b>${words(b)}</b>.`,
    fr:0.5,err:'b) zabrakło słowa „trzydzieści” na końcu.'})}

  /* 2. działania pamięciowe */
  {let a,b,c,d,e,g;
   if(orig){a=[400,600];b=[1300,2700];c=[2000,1600];d=[5,480];e=[900,2];g=[5800,100]}
   else{a=[r(2,8)*100,r(2,8)*100];b=[r(11,29)*100,r(11,39)*100];const c1=r(2,9)*1000;c=[c1,r(11,c1/100-2)*100];d=[r(3,9),r(12,99)*10];const ed=p([2,3,4,5]);e=[ed*r(11,99)*10,ed];const gd=p([10,100,1000]);g=[r(12,99)*gd,gd]}
   const L=[['a)',`${a[0]} + ${a[1]} =`,a[0]+a[1]],['b)',`${b[0]} + ${b[1]} =`,b[0]+b[1]],['c)',`${c[0]} − ${c[1]} =`,c[0]-c[1]],['d)',`${d[0]} · ${d[1]} =`,d[0]*d[1]],['e)',`${e[0]} : ${e[1]} =`,e[0]/e[1]],['f)',`${g[0]} : ${g[1]} =`,g[0]/g[1]]];
   T.push({pts:3,q:'Oblicz.',grid:1,f:L.map(([l,pre,a])=>({l,pre,k:'n',a})),
    ex:`Liczenie na pełnych setkach i tysiącach: ${b[0]} + ${b[1]} to ${b[0]/100} setek + ${b[1]/100} setek = ${(b[0]+b[1])/100} setek. Przy dzieleniu przez ${g[1]} skreślasz ${String(g[1]).length-1} ${plural(String(g[1]).length-1,'zero','zera','zer')} z końca.`,fr:3})}

  /* 3. złote i grosze */
  {let L;
   if(orig)L=[[430,'+',1210],[1657,'+',2232],[4680,'−',2630],[1000,'−',520]];
   else{const x1=r(2,19)*100+r(1,5)*10,y1=r(2,19)*100+r(1,4)*10,x2=r(10,30)*100+r(11,88),y2=r(10,30)*100+r(11,88),y3=r(5,25)*100+r(1,6)*10,x3=y3+r(5,30)*100+r(1,3)*10,x4=r(5,20)*100,y4=r(1,x4/100-1)*100+r(1,9)*10;
     L=[[x1,'+',y1],[x2,'+',y2],[x3,'−',y3],[x4,'−',y4]]}
   T.push({pts:2,q:'Oblicz, ile to złotych i ile groszy.',f:L.map(([x,o,y],i)=>{const a=o==='+'?x+y:x-y;return{l:'abcd'[i]+')',pre:`${zgTxt(x)} ${o} ${zgTxt(y)} =`,k:'pair',u:['zł','gr'],a:[Math.floor(a/100),a%100]}}),
    ex:`Dodawaj osobno złote i osobno grosze. Gdy groszy zrobi się 100 lub więcej, zamień 100 gr na 1 zł. Przy odejmowaniu, gdy brakuje groszy, rozmień 1 zł na 100 gr (np. 10 zł − 5 zł 20 gr: 9 zł 100 gr − 5 zł 20 gr = 4 zł 80 gr).`,fr:2})}

  /* 4. jednostki */
  {const v=orig?{cm:600,km:3,m:45,dag:68,t:7,kg:250,h:2,mi:12,db:3,hh:7}:{cm:r(2,90)*100,km:r(2,9),m:p([r(11,99),r(1,9)]),dag:r(12,99),t:r(2,9),kg:r(2,19)*50,h:r(1,5),mi:r(5,55),db:r(2,6),hh:r(1,23)};
   T.push({pts:3,q:'Uzupełnij.',grid:1,f:[
    {l:'a)',pre:`${v.cm} cm =`,k:'n',a:v.cm/100,u:'m'},{l:'b)',pre:`${v.km} km ${v.m} m =`,k:'n',a:v.km*1000+v.m,u:'m'},{l:'c)',pre:`${v.dag} dag =`,k:'n',a:v.dag*10,u:'g'},
    {l:'d)',pre:`${v.t} t ${v.kg} kg =`,k:'n',a:v.t*1000+v.kg,u:'kg'},{l:'e)',pre:`${v.h} h ${v.mi} min =`,k:'n',a:v.h*60+v.mi,u:'min'},{l:'f)',pre:`${v.db} ${plural(v.db,'doba','doby','dób')} ${v.hh} h =`,k:'n',a:v.db*24+v.hh,u:'h'}],
    ex:`1 m = 100 cm · 1 km = 1000 m · 1 dag = 10 g · 1 t = 1000 kg · 1 h = 60 min · 1 doba = 24 h.<br>b) ${v.km} km = ${v.km*1000} m, więc ${v.km*1000} + ${v.m} = <b>${v.km*1000+v.m} m</b> (nie ${v.km}${v.m}!). c) ${v.dag} dag = ${v.dag} · 10 g = <b>${v.dag*10} g</b>.`,
    fr:2,err:'b) napisane 345 zamiast 3045 m; c) napisane 6 zamiast 680 g.'})}

  /* 5. tygodnie i miesiące */
  {const w=orig?8:r(3,12),d=orig?4:r(1,6),y=orig?2:r(1,5),m=orig?11:r(1,11);
   T.push({pts:2,q:'Zapisz działanie.',f:[{l:`a) ${w} ${plural(w,'tydzień','tygodnie','tygodni')} i ${d} ${plural(d,'dzień','dni','dni')} — ile to dni?`,k:'n',a:w*7+d,u:'dni',pts:1},{l:`b) ${y} ${plural(y,'rok','lata','lat')} i ${m} ${plural(m,'miesiąc','miesiące','miesięcy')} — ile to miesięcy?`,k:'n',a:y*12+m,u:'mies.',pts:1}],
    ex:`a) 7 · ${w} = ${7*w}, ${7*w} + ${d} = <b>${w*7+d}</b> dni. b) 12 · ${y} = ${12*y}, ${12*y} + ${m} = <b>${y*12+m}</b> miesięcy.`,fr:2})}

  /* 6. prawda / fałsz */
  {const leap=y=>y%4===0&&(y%100!==0||y%400===0);let S;
   if(orig)S=[['Rok 2020 miał 366 dni.',true,'2020 to rok przestępny (dzieli się przez 4), więc miał 366 dni.'],['II kwartał roku ma tyle samo dni co IV kwartał.',false,'II kwartał: 30 + 31 + 30 = 91 dni, IV kwartał: 31 + 30 + 31 = 92 dni.']];
   else{const y=r(2013,2025),dn=p([365,366]);
     const Q=[['I kwartał roku 2023 miał 90 dni.',true,'Styczeń 31 + luty 28 + marzec 31 = 90 dni.'],['III kwartał ma tyle samo dni co IV kwartał.',true,'III: 31 + 31 + 30 = 92, IV: 31 + 30 + 31 = 92.'],['II kwartał ma tyle samo dni co III kwartał.',false,'II: 91 dni, III: 92 dni.'],['II kwartał ma 91 dni.',true,'Kwiecień 30 + maj 31 + czerwiec 30 = 91.'],['Kwartał to 4 miesiące.',false,'Kwartał to 3 miesiące, a 4 kwartały to rok.'],['Półrocze to 6 miesięcy.',true,'Pół roku = 12 : 2 = 6 miesięcy.'],['I półrocze roku 2024 miało 182 dni.',true,'Rok 2024 był przestępny: 31+29+31+30+31+30 = 182.']];
     S=[[`Rok ${y} miał ${dn} dni.`,(leap(y)?366:365)===dn,`${y} ${leap(y)?'to rok przestępny (366 dni)':'nie jest przestępny (365 dni)'} – przestępny dzieli się przez 4.`],p(Q)]}
   T.push({pts:1,q:'Oceń prawdziwość zdań. Wybierz P, jeśli zdanie jest prawdziwe, albo F – jeśli jest fałszywe.',f:S.map(s=>({l:s[0],k:'sel',o:['P','F'],a:s[1]?'P':'F'})),ex:S.map(s=>s[2]).join('<br>'),fr:1})}

  /* 7. słoik z miodem (ostatnie zdanie polecenia dopisane – na zdjęciu było ucięte) */
  {const who=orig?'Jola':p(['Jola','Ola','Kasia','Zosia','Ania']),what=orig?'miodu':p(['miodu','dżemu','powideł']),
     M=orig?['pół kilograma',500]:p([['pół kilograma',500],['ćwierć kilograma',250],['1 kilogram',1000],['półtora kilograma',1500],['30 dekagramów',300]]),jar=orig?380:r(15,45)*10;
   T.push({pts:2,q:`${who} kupiła ${M[0]} ${what}. Pusty słoik waży ${jar} g. <b>Ile waży słoik z ${what==='miodu'?'miodem':what==='dżemu'?'dżemem':'powidłami'}?</b> Zapisz działanie.`,f:[{l:'Odpowiedź:',k:'n',a:M[1]+jar,u:'g'}],
    ex:`${M[0]} = ${M[1]} g. ${M[1]} g + ${jar} g = <b>${M[1]+jar} g</b>.`,fr:2})}

  /* 8. porównywanie dużych liczb */
  {let L;
   if(orig)L=[['1700 mln',1700e6,'17 mld',17e9],['8 mln',8e6,'8 564 tys.',8564e3],['2 473 000 000',2473e6,'2 743 mln',2743e6],['241 mln',241e6,'24 100 tys.',241e5]];
   else{const y=r(2,30),x=p([y*100,y*1000,y*1000+r(1,9)*100,y*1000-r(1,9)*100]);
     const m=r(3,9),t=p([m*1000+r(1,999),m*1000-r(1,999),m*1000]);
     let d;do{d=r(1000,9999)}while(new Set(String(d)).size<4||String(d).includes('0'));const ds=String(d).split('');const sw=r(0,2);[ds[sw],ds[sw+1]]=[ds[sw+1],ds[sw]];const full=+ds.join('');const first=p([0,1]);
     const q=r(110,990),qt=p([q*100,q*1000,q*1000+r(1,9)*10]);
     L=[[`${sfmt(x)} mln`,x*1e6,`${y} mld`,y*1e9],[`${m} mln`,m*1e6,`${sfmt(t)} tys.`,t*1e3],
       first?[sfmt(full*1e6),full*1e6,`${sfmt(d)} mln`,d*1e6]:[`${sfmt(d)} mln`,d*1e6,sfmt(full*1e6),full*1e6],[`${q} mln`,q*1e6,`${sfmt(qt)} tys.`,qt*1e3]]}
   T.push({pts:2,q:'Porównaj podane liczby, wpisując jeden ze znaków: =, &lt; lub &gt;.',grid:1,f:L.map((z,i)=>({l:'abcd'[i]+')',pre:z[0],post:z[2],k:'sel',o:['<','=','>'],a:sign(z[1],z[3])})),
    ex:'Zamień obie liczby na ten sam zapis (1 tys. = 1000, 1 mln = 1000 tys., 1 mld = 1000 mln):<br>'+L.map((z,i)=>`${'abcd'[i]}) ${sfmt(z[1])} ${sign(z[1],z[3])} ${sfmt(z[3])}`).join('<br>'),
    fr:1.5,err:'c) 2 473 000 000 to 2 473 mln, a to mniej niż 2 743 mln (porównaj setki milionów: 4 < 7).'})}

  /* 9. kroki */
  {const K=orig?['Adeli','Adela',1]:p([['Adeli','Adela',1],['Tomka','Tomek',0],['Mai','Maja',1],['Kuby','Kuba',0]]),[who,nm,girl]=K;
   const bb=orig?'babci':p(['babci','szkoły','sklepu','boiska']),dist=orig?200:r(2,12)*50,st=orig?50:p([20,25,40,50]);
   const place=bb==='babci'?`domem ${who} a domem ${girl?'jej':'jego'} babci`:`domem ${who} a ${{szkoły:'szkołą',sklepu:'sklepem',boiska:'boiskiem'}[bb]}`;
   T.push({pts:2,q:`Odległość pomiędzy ${place} wynosi ${dist} m. <b>Ile kroków musiał${girl?'aby':'by'} wykonać ${nm}, przemierzając tę trasę, jeśli każdy krok ${girl?'dziewczyny':'chłopca'} ma ${st} cm?</b>`,f:[{l:'Odpowiedź:',k:'n',a:dist*100/st,u:'kroków'}],
    ex:`Zamień na te same jednostki: ${dist} m = ${sfmt(dist*100)} cm. ${sfmt(dist*100)} cm : ${st} cm = <b>${dist*100/st} kroków</b>. (Albo: 1 m = 100 cm to ${100/st} ${plural(100/st,'krok','kroki','kroków')}, więc ${dist} · ${100/st} = ${dist*100/st}.)`,
    fr:0,err:'brak rozwiązania – trzeba zamienić metry na centymetry.'})}

  /* 10. liczby rzymskie */
  {const RZ=['','','dwa','trzy','cztery','pięć'];let a,m,b,dd,c,k;
   if(orig){a=21;m=3;b=494;dd=12;c=44;k=4}else{m=p([2,3,4]);a=r(11,Math.floor(160/m));b=r(150,900);dd=r(5,49);k=p([2,3,4,5]);c=k*r(6,30)}
   T.push({pts:3,q:'Uzupełnij zdania liczbami zapisanymi w systemie rzymskim.',f:[
    {l:`Liczba ${RZ[m]} razy większa od liczby ${toRoman(a)} to liczba`,k:'r',a:toRoman(a*m),pts:1},
    {l:`Po zwiększeniu liczby ${toRoman(b)} o`,post:`otrzymamy liczbę ${toRoman(b+dd)}.`,k:'r',a:toRoman(dd),pts:1},
    {l:`Gdy zmniejszymy liczbę ${toRoman(c)} ${RZ[k]} razy, otrzymamy liczbę`,k:'r',a:toRoman(c/k),pts:1}],
    ex:`${toRoman(a)} = ${a}, ${a} · ${m} = ${a*m} = <b>${toRoman(a*m)}</b>.<br>${toRoman(b+dd)} − ${toRoman(b)} = ${b+dd} − ${b} = ${dd} = <b>${toRoman(dd)}</b>.<br>${toRoman(c)} = ${c}, ${c} : ${k} = ${c/k} = <b>${toRoman(c/k)}</b>.`,fr:3})}

  /* 11. plan lekcji */
  {const ORD=['pierwsza','druga','trzecia','czwarta','piąta','szósta'];const who=orig?'Jarka':p(['Jarka','Oli','Michała','Leny']),nm=orig?'Jarek':{Jarka:'Jarek',Oli:'Ola',Michała:'Michał',Leny:'Lena'}[who];
   const st=orig?470:p([430,450,465,470,475,480]),n=orig?6:r(5,7),sp=orig?3:r(2,n-1),sl=orig?15:p([15,20]),br=10,len=45;
   const breaks=(n-1)*br+(sl-br),end=st+n*len+breaks;
   T.push({pts:2,q:`W szkole ${who} lekcje zaczynają się o godzinie ${hm(st)}. Przerwy trwają po ${br} minut, tylko ${ORD[sp-1]} przerwa — śniadaniowa — trwa ${sl} minut. Lekcje trwają po ${len} minut. ${nm} ma dzisiaj ${n} lekcji. <b>O której godzinie skończy lekcje?</b>`,
    f:[{l:'Godzina:',k:'time',a:end,ph:'gg:mm'}],
    ex:`${n} lekcji: ${n} · ${len} = ${n*len} min. Przerw jest o 1 mniej niż lekcji, czyli ${n-1}: ${n-2} · ${br} + ${sl} = ${breaks} min. Razem ${n*len+breaks} min = ${Math.floor((n*len+breaks)/60)} h ${(n*len+breaks)%60} min. ${hm(st)} + ${Math.floor((n*len+breaks)/60)} h ${(n*len+breaks)%60} min = <b>${hm(end)}</b>.`,
    fr:1.5,err:'wynik 13:05 zamiast 13:15 – w liczeniu krok po kroku zgubiło się 10 minut. Szybciej: policz osobno czas lekcji i przerw.'})}

  /* 12. owoce */
  {const RZ=['','','dwa','trzy'];let P,m,d;
   if(orig){P=40;m=2;d=130}else{P=r(3,12)*5;m=p([2,3]);d=r(4,16)*10;if((P*m+d)%2)d+=5}
   const C=P*m,W=C+d,e=W/2,tot=W+C+P;
   T.push({pts:2,q:`Tata przyniósł wiśnie, czereśnie i porzeczki. Wiśnie ważyły o ${dagTxt(d)} więcej od czereśni, a czereśnie ważyły ${RZ[m]} razy więcej niż porzeczki. Wiadomo, że wiśnie ważyły tyle, co połowa ich samych i jeszcze ${dagTxt(e)}. <b>Ile ważyły wszystkie owoce?</b>`,
    f:[{l:'Razem:',k:'pair',u:['kg','dag'],a:[Math.floor(tot/100),tot%100]}],
    ex:`Zacznij od wiśni: skoro wiśnie = połowa wiśni + ${dagTxt(e)}, to druga połowa wiśni to ${dagTxt(e)}, więc wiśnie = 2 · ${e} dag = ${W} dag.<br>Czereśnie: ${W} − ${d} = ${C} dag. Porzeczki: ${C} : ${m} = ${P} dag.<br>Razem: ${W} + ${C} + ${P} = ${tot} dag = <b>${dagTxt(tot)}</b>.`,
    fr:0,err:'brak rozwiązania – klucz to zacząć od wiśni („połowa i jeszcze…”).'})}

  T.forEach((t,i)=>{t.n=i+1;const each=t.pts/t.f.length;t.f.forEach(fd=>{if(fd.pts==null)fd.pts=each})});
  return{kind,orig,tasks:T,max:T.reduce((s,t)=>s+t.pts,0),title:orig?'Wersja podstawowa':kind==='rand'?'Losowy zestaw':`Wariant ${kind.slice(1)}`};
}

function schCheckField(fd,key){
  const v=k=>SCH.vals[k]==null?'':String(SCH.vals[k]);
  const num=s=>{s=s.replace(/[\s .]/g,'');return /^\d+$/.test(s)?+s:NaN};
  if(fd.k==='n')return num(v(key))===fd.a;
  if(fd.k==='pair')return num(v(key+'a'))===fd.a[0]&&num(v(key+'b'))===fd.a[1];
  if(fd.k==='sel')return v(key)===fd.a;
  if(fd.k==='r')return v(key).toUpperCase().replace(/\s/g,'')===fd.a;
  if(fd.k==='w')return[fd.a,...(fd.alt||[])].map(wnorm).includes(wnorm(v(key)));
  if(fd.k==='time'){const m=v(key).match(/^\s*(\d{1,2})\D*(\d{2})\s*$/);return!!m&&+m[1]*60+ +m[2]===fd.a}
  return false;
}
function schAnsTxt(fd){if(fd.k==='pair')return`${fd.a[0]} ${fd.u[0]} ${fd.a[1]} ${fd.u[1]}`;if(fd.k==='time')return hm(fd.a);if(fd.k==='n')return sfmt(fd.a)+(fd.u?' '+fd.u:'');return fd.a}

function schInput(key,fd,cls,extra){
  const res=SCH.res,v=SCH.vals[key]??'';
  const st=res?` disabled class="${cls||''} ${res.ok[key.replace(/[ab]$/,'')]?'ok':'bad'}"`:(cls?` class="${cls}"`:'');
  return`<input data-sf="${key}" value="${esc(v)}" autocomplete="off" ${extra||''}${st}>`;
}
function schField(fd,key){
  const res=SCH.res;let c='';
  if(fd.k==='n')c=schInput(key,fd,'',`inputmode="numeric" aria-label="${esc(fd.l)}"`)+(fd.u?`<span class="u">${fd.u}</span>`:'');
  else if(fd.k==='pair')c=schInput(key+'a',fd,'s','inputmode="numeric"')+`<span class="u">${fd.u[0]}</span>`+schInput(key+'b',fd,'s','inputmode="numeric"')+`<span class="u">${fd.u[1]}</span>`;
  else if(fd.k==='w')c=schInput(key,fd,'w','autocapitalize="off" spellcheck="false" placeholder="wpisz słowami"');
  else if(fd.k==='r')c=schInput(key,fd,'r','autocapitalize="characters" spellcheck="false" placeholder="np. XIV"');
  else if(fd.k==='time')c=schInput(key,fd,'','inputmode="decimal" placeholder="gg:mm"');
  else if(fd.k==='sel'){const v=SCH.vals[key]??'';c=`<select data-sf="${key}"${res?` disabled class="${res.ok[key]?'ok':'bad'}"`:''}><option value="">?</option>${fd.o.map(o=>`<option${v===o?' selected':''}>${esc(o)}</option>`).join('')}</select>`}
  const mark=res?(res.ok[key]?'<b class="sq-ok">✔</b>':`<b class="sq-bad">✘ ${esc(schAnsTxt(fd))}</b>`):'';
  return`<div class="sq-row${fd.k==='w'?' wide':''}"><span class="sq-l">${fd.l}${fd.pre?' '+fd.pre:''}</span>${c}${fd.post?`<span class="sq-l">${fd.post}</span>`:''}${mark}</div>`;
}

function schOpen(kind){SCH={view:'test',test:schBuild(kind),vals:{},res:null};VIEW='school';render();scrollTo(0,0)}
function schGrade(){
  const t=SCH.test,ok={},per=[];let tot=0;
  t.tasks.forEach((q,i)=>{let s=0;q.f.forEach((fd,j)=>{const k=`${i}-${j}`;ok[k]=schCheckField(fd,k);if(ok[k])s+=fd.pts});per.push(s);tot+=s});
  const pct=Math.round(tot/t.max*100);SCH.res={ok,per,tot,pct};
  const d=schLoad();d.best[t.kind]=Math.max(d.best[t.kind]||0,pct);d.hist.unshift({d:Date.now(),k:t.kind,p:tot,pct});d.hist=d.hist.slice(0,30);schSave(d);
  render();scrollTo(0,0);
}

function vSchool(){
  if(SCH.view==='test'&&SCH.test)return vSchoolTest();
  return vTest();
}
/* Sprawdziany powtórkowe – grupa w zakładce „Sprawdzian”. Nowy sprawdzian = nowa karta tutaj. */
function schoolSection(){
  const d=schLoad(),b=k=>d.best[k]!=null?`<small>najlepiej: ${d.best[k]}%</small>`:'<small>jeszcze nie</small>';
  const V=['v1','v2','v3','v4','v5'];
  return`<section class="stack sch-group"><h2>📝 Sprawdziany ze szkoły</h2>
    <p class="note">Sprawdziany powtórkowe: wersja podstawowa i warianty z innymi liczbami.</p>
  <section class="card stack sq-card">
    <div class="sq-head"><span class="sym">🔢</span><div><b>Systemy zapisywania liczb</b><small>kl. 4 · 12 zadań, 25 p.</small></div></div>
    <p class="sq-was">Do poprawy: zamiana jednostek (km→m, dag→g), porównywanie dużych liczb, zadania z treścią (kroki, plan lekcji, owoce).</p>
    <div class="sq-vers">
      <button class="mode" data-act="sopen" data-v="orig"><span class="eyebrow">Wersja podstawowa</span><b>Zestaw bazowy</b>${b('orig')}</button>
      ${V.map((k,i)=>`<button class="mode" data-act="sopen" data-v="${k}"><span class="eyebrow">Wariant ${i+1}</span><b>Inne liczby</b>${b(k)}</button>`).join('')}
      <button class="mode" data-act="sopen" data-v="rand"><span class="eyebrow">Losowy 🎲</span><b>Za każdym razem nowy</b>${b('rand')}</button>
    </div></section>
  ${d.hist.length?`<section class="card stack"><h3>Ostatnie podejścia</h3><div class="sq-hist">${d.hist.slice(0,8).map(h=>`<div><span>${new Date(h.d).toLocaleDateString('pl-PL',{day:'2-digit',month:'2-digit'})} · ${h.k==='orig'?'Wersja podstawowa':h.k==='rand'?'Losowy':'Wariant '+h.k.slice(1)}</span><b>${spts(h.p)}/25 p. · ${h.pct}%</b></div>`).join('')}</div></section>`:''}
  </section>`;
}
function vSchoolTest(){
  const t=SCH.test,res=SCH.res;
  const top=res?(()=>{const[g,gl]=gradeOf(res.pct);const bad=t.tasks.filter((q,i)=>res.per[i]<q.pts).map(q=>q.n);
    return`<section class="card sq-res"><div><span class="eyebrow">Wynik</span><b class="sq-big">${spts(res.tot)} / ${t.max} p.</b><span>${res.pct}% · ocena <b>${g}</b> (${gl})</span></div>
      <p>${bad.length?`Popraw zadania: ${bad.join(', ')}. Pod każdym jest wyjaśnienie, jak to policzyć.`:'Wszystko dobrze – brawo!'}</p>
      <div class="row"><button class="primary" data-act="sopen" data-v="rand">Nowy losowy zestaw</button><button class="ghost" data-act="sopen" data-v="${t.kind}">${t.kind==='rand'?'Nowe liczby':'Jeszcze raz ten sam'}</button><button class="ghost" data-act="slist">Lista sprawdzianów</button></div></section>`})():'';
  return`<section class="hello"><span class="eyebrow">Systemy zapisywania liczb · ${t.title}</span><h1>${t.orig?'Sprawdzian powtórkowy':'Sprawdzian do ćwiczeń'}</h1>
    <p class="lead">${res?'Zielone – dobrze, czerwone – popraw. Obok jest poprawna odpowiedź.':'Rozwiąż wszystkie zadania jak w szkole (obliczenia na kartce), a na końcu kliknij „Sprawdź sprawdzian”.'}</p>
    <div class="row"><button class="soft" data-act="slist">◀ Wszystkie warianty</button></div></section>
  ${top}
  ${t.tasks.map((q,i)=>`<section class="card task sq">
    <div class="task-h"><span class="tn">Zadanie ${q.n}.</span><span class="pts">(${res?`<span class="got">${spts(res.per[i])}</span>`:'.....'} / ${spts(q.pts)} p.)</span></div>
    <div class="q-text">${q.q}</div>
    <div class="${q.grid?'sq-grid':''}">${q.f.map((fd,j)=>schField(fd,`${i}-${j}`)).join('')}</div>
    ${res?`<div class="fb ${res.per[i]===q.pts?'ok':res.per[i]?'part':'bad'}"><p class="expl">${q.ex}</p>${t.orig&&q.err&&q.fr<q.pts?`<p class="pathmsg">Na sprawdzianie: ${q.err}</p>`:''}</div>`:''}
  </section>`).join('')}
  ${res?'':`<section class="acts"><button class="primary" data-act="scheck">Sprawdź sprawdzian</button><button class="ghost" data-act="slist">Wróć</button></section>`}`;
}
$('#main').addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.sf;if(k!=null)SCH.vals[k]=e.target.value});
$('#main').addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.sf;if(k!=null)SCH.vals[k]=e.target.value});
$('#main').addEventListener('keydown',e=>{if(e.key!=='Enter'||!e.target.dataset||e.target.dataset.sf==null)return;e.preventDefault();const ins=[...document.querySelectorAll('#main [data-sf]:not([disabled])')];const ix=ins.indexOf(e.target);if(ix<ins.length-1)ins[ix+1].focus()});

render();

/* ======================= React (V3): widoki modułu matematyki w JSX ======================= */
const RH=html=>({dangerouslySetInnerHTML:{__html:html}});
const Mini=({a,c})=><span className="mini">{a!=null?<i className={`c-${c}`} style={{width:`${Math.max(4,Math.round(a*100))}%`}}/>:null}</span>;
function TopicChip({t}){const a=acc(t.id),[c,l]=status(a);
  return <button className="tchip" data-act="topic" data-id={t.id}><span className="nm" {...RH(t.name)}/><span className={`st ${c}`}>{l}</span><Mini a={a} c={c}/></button>}
function ChButton({c,act,extra}){const a=chAcc(c.id),[st]=status(a);
  return <button className={'chbtn'+(extra||'')} data-act={act} data-id={c.id}><span className="sym" {...RH(c.sym)}/><b {...RH(c.name)}/><small {...RH([c.pages,a!=null?`${Math.round(a*100)}%`:''].filter(Boolean).join(' · ')||'&nbsp;')}/><Mini a={a} c={st}/></button>}
function LineSVG({q,ns,vals,locked,show}){
  const L=q.line,x0=34,g=54,y=52,fa=q.fields.find(fd=>!fd.path&&!fd.mark),k=q.fields.findIndex(fd=>fd.mark);
  return <svg viewBox="0 0 620 100" role="img" aria-label="Oś liczbowa"><line x1="8" y1={y} x2="604" y2={y} className="ax"/><path d={`M604 ${y-7} L616 ${y} L604 ${y+7} Z`} className="axh"/>
    {Array.from({length:11},(_,i)=><line key={'t'+i} x1={x0+i*g} y1={y-9} x2={x0+i*g} y2={y+9} className="tk"/>)}
    {L.labels.map(([i,v],j)=><text key={'l'+j} x={x0+i*g} y={y+34} className="lb">{f(v)}</text>)}
    {L.point!=null?<><circle cx={x0+L.point*g} cy={y} r="7" className="pt"/><text x={x0+L.point*g} y={y-17} className="pl">A</text>{show&&fa?<text x={x0+L.point*g} y={y+34} className="lb ans">{fa.ans}</text>:null}</>:null}
    {k>=0?<>{Array.from({length:11},(_,i)=>{const sel=vals[k],ans=q.fields[k].ans,x=x0+i*g;let c='hit';if(sel===i)c+=' sel';if(show&&i===ans)c+=' right';if(show&&sel===i&&sel!==ans)c+=' wrong';
      const at=locked?{}:{'data-act':'tick','data-ns':ns,'data-k':k,'data-t':i,tabIndex:0,role:'button','aria-label':`Kreska numer ${i}`};
      return <g key={'h'+i} className={c} {...at}><rect x={x-26} y={y-30} width="52" height="58" fill="transparent"/><circle cx={x} cy={y} r="8" className="mk"/></g>})}
      {show?<text x={x0+q.fields[k].ans*g} y={y+34} className="lb ans" {...RH(String(q.fields[k].show))}/>:null}</>:null}</svg>;
}
function FieldM({fd,k,ns,vals,res}){
  if(fd.mark)return null;
  const locked=!!res,okc=locked?(res.ok[k]?'ok':'bad'):undefined,key=`${ns}-${k}#${RSEQ}`;
  if(fd.kind==='frac'){const v=Array.isArray(vals[k])?vals[k]:['','',''];
    const inp=(p,lab)=><input key={key+p} id={`${ns}-${k}-${p}`} data-ns={ns} data-k={k} data-p={p} inputMode={KBSYS?'numeric':'none'} autoComplete="off" enterKeyHint="next" aria-label={lab} defaultValue={v[p]??''} disabled={locked} className={okc}/>;
    return <div className="fld frf"><span {...RH(fd.label||'Wynik')}/><span className="fracin">{fd.nowhole?null:<span className="fw">{inp(0,'całości')}</span>}<span className="fst">{inp(1,'licznik')}<i/>{inp(2,'mianownik')}</span></span></div>}
  if(fd.kind==='sel')return <label className={'fld'+(fd.path?'':' ')} htmlFor={`${ns}-${k}`}><span {...RH(fd.label||'Wybierz')}/><select key={key} id={`${ns}-${k}`} data-ns={ns} data-k={k} disabled={locked} className={okc} defaultValue={vals[k]!=null&&fd.opts.some(o=>o[0]===vals[k])?vals[k]:undefined}>{fd.opts.map(([v,l])=><option key={v} value={v} {...RH(l)}/>)}</select></label>;
  return <label className={'fld'+(fd.path&&fd.label&&fd.label.length>34?' wide':'')} htmlFor={`${ns}-${k}`}><span {...RH(fd.label||'Wynik')}/><input key={key} id={`${ns}-${k}`} data-ns={ns} data-k={k} inputMode={KBSYS?'decimal':'none'} enterKeyHint="next" autoComplete="off" autoCorrect="off" spellCheck="false" defaultValue={vals[k]??''} disabled={locked} className={okc}/></label>;
}
function QBodyM({q,ns,vals,res}){
  const locked=!!res,pi=[],fi=[];q.fields.forEach((fd,k)=>(fd.path?pi:fi).push([fd,k]));
  return <>{q.kang?<Raw html={q.html}/>:<div className="q-text" {...RH(q.html)}/>}
    {q.line?<div className="axis"><LineSVG q={q} ns={ns} vals={vals} locked={locked} show={locked}/></div>:null}
    {pi.length?<div className="path"><span className="lbl">Droga do wyniku <small>(zapisz kolejne kroki, są oceniane)</small></span><div className="fields">{pi.map(([fd,k])=><FieldM key={k} fd={fd} k={k} ns={ns} vals={vals} res={res}/>)}</div></div>:null}
    {fi.some(([fd])=>!fd.mark)?<>{pi.length?<span className="lbl final-l">Odpowiedź</span>:null}<div className="fields">{fi.map(([fd,k])=><FieldM key={k} fd={fd} k={k} ns={ns} vals={vals} res={res}/>)}</div></>:null}</>;
}
/** HTML z danych bez opakowania (zadania z gwiazdką mają własny układ) */
const Raw=({html})=>h(HtmlTree,{html,seq:RSEQ});
function FbM({q,res}){
  const all=res.pts===res.max,c=all?'ok':res.pts?'part':'bad',wrong=q.fields.filter((fd,k)=>!res.ok[k]);
  const pathBad=q.fields.some((fd,k)=>fd.path&&!res.ok[k]),finBad=q.fields.some((fd,k)=>!fd.path&&!res.ok[k]);
  return <div className={`fb ${c}`} role="status"><p className="fb-v" {...RH(res.verdict)}/>{wrong.length?<p {...RH(`Poprawnie: ${wrong.map(ansText).join('; ')}.`)}/>:null}{pathBad&&!finBad?<p className="pathmsg">Wynik końcowy dobry, ale droga do niego nie. Na sprawdzianie ocenia się też kolejne kroki.</p>:null}<p className="expl" {...RH(q.expl)}/>{res.lvMsg?<p className="lvmsg" {...RH(res.lvMsg)}/>:null}</div>;
}
function HomeM(){
  const td=S.daily[today()]||0,st=streak(),w=weakTopics();
  if(!WARM)newWarm();
  const q=WARM.q,r=WARM.res;
  return <><section className="hello"><span className="eyebrow">Matematyka kl. 4 · działy</span>
      <h1>{`Cześć, ${S.name}!`}</h1>
      <p className="lead">{td?<>Dziś rozwiązane zadania: <b>{td}</b>.</>:'Dziś jeszcze nic nie rozwiązane.'}{' '}{st>1?<>Seria nauki: <span className="hl"><b>{st}</b>{` ${plural(st,'dzień','dni','dni')} z rzędu`}</span>.</>:'Zacznij od zadania na rozgrzewkę.'}</p></section>
    <section className="stack"><div className="row" style={{justifyContent:'space-between'}}><h2>Działy</h2><span className="note">Kliknij dział, żeby go poćwiczyć albo napisać z niego sprawdzian.</span></div>
      <div className="chgrid">{CH.map(c=><ChButton key={c.id} c={c} act="chopen"/>)}</div></section>
    <section className="card task">
      <div className="task-h"><span className="tn">Rozgrzewka</span><span className="pts">({r?<span className="got">{r.pts}</span>:'.....'}{` / ${q.max} p.)`}</span><span className="tag" {...RH(`${T[q.topic].name} · ${LV[q.level]}`)}/></div>
      <QBodyM q={q} ns="w" vals={WARM.vals} res={r}/>
      {WARM.hint&&!r?<p className="hint" {...RH(`<b>Podpowiedź:</b> ${q.hint}`)}/>:null}
      {r?<FbM q={q} res={r}/>:null}
      <div className="acts">{r?<button className="primary" data-act="wnext">Następne zadanie</button>:<><button className="primary" data-act="wcheck">Sprawdź</button>{WARM.hint?null:<button className="ghost" data-act="whint">Podpowiedź</button>}{WARM.msg?<span className="warn" {...RH(WARM.msg)}/>:null}</>}</div>
    </section>
    <section className="modes dim">
      <button className="mode" data-act="go" data-v="test"><span className="eyebrow">Sprawdziany</span><b>Sprawdzian powtórkowy + 5 wariantów</b><small>Systemy zapisywania liczb – wersja podstawowa i wersje z innymi liczbami.</small></button>
      <button className="mode" data-act="go" data-v="train"><span className="eyebrow">Trening</span><b>Wybierz dział, tematy i poziom</b><small>Po każdym zadaniu od razu widać, czy dobrze, i jak to policzyć.</small></button>
      <button className="mode" data-act="go" data-v="test"><span className="eyebrow">Sprawdzian</span><b>Z wybranych działów, ocena 1–6</b><small>Wynik dopiero po oddaniu. Oceniana jest też droga do wyniku.</small></button>
      <button className="mode" data-act="weak"><span className="eyebrow">Słabe strony</span><b>10 zadań z tego, co sprawia kłopot</b><span className="ex" {...RH(w.map(id=>T[id].name).join(' · '))}/></button>
    </section></>;
}
function ChM(){
  const c=C[CHV],ts=topicsOf(c.id),a=chAcc(c.id);
  return <><section className="hello"><span className="eyebrow">Dział</span>
      <div className="chhead"><span className="sym" {...RH(c.sym)}/><h1 {...RH(c.name)}/></div>
      <p className="lead">{`${ts.length} ${plural(ts.length,'temat','tematy','tematów')}${a!=null?`, skuteczność działu ${Math.round(a*100)}%`:''}.${c.id==='c1'?' Wyższe poziomy tego działu są dla bardziej zaawansowanego ucznia.':''}`}</p></section>
    <div className="acts" style={{marginTop:0}}><button className="primary" data-act="chtrain" data-id={c.id}>Trening z całego działu</button><button className="ghost" data-act="chtest" data-id={c.id}>Sprawdzian z działu</button></div>
    <section className="stack"><h2>Tematy</h2><div className="tmap">{ts.map(t=><TopicChip key={t.id} t={t}/>)}</div></section></>;
}
Object.assign(MVIEWS,{home:HomeM,ch:ChM});
function TrainM(){
  const n=TRAIN.topics.size;
  return <><section className="hello"><span className="eyebrow">Trening</span><h1>Ćwicz krok po kroku</h1>
      <p className="lead">Po każdym zadaniu zobaczysz rozwiązanie. Poziomy: <b>podstawowy</b>, <b>rozszerzony</b> i <b>zaawansowany</b>. Na poziomie automatycznym zadania same stają się trudniejsze po trzech dobrych odpowiedziach z rzędu.</p></section>
    <section className="card stack">
      <span className="lbl">Działy (przycisk zaznacza lub odznacza wszystkie tematy działu)</span>
      <div className="chgrid">{CH.map(c=>{const on=topicsOf(c.id).every(t=>TRAIN.topics.has(t.id));return <ChButton key={c.id} c={c} act="tch" extra={on?' on':''}/>})}</div>
      {CH.map(c=><div className="grp" key={c.id}><h3><span className="sym" {...RH(c.sym)}/>{c.name}</h3><div className="chips">{topicsOf(c.id).map(t=><button key={t.id} className={'chip'+(TRAIN.topics.has(t.id)?' on':'')} data-act="tchip" data-id={t.id} aria-pressed={String(TRAIN.topics.has(t.id))} {...RH(t.name)}/>)}</div></div>)}
      <span className="lbl">Poziom</span>
      <div className="seg" role="group">{[['auto','Automatyczny'],[1,'Podstawowy'],[2,'Rozszerzony'],[3,'Zaawansowany']].map(([v,l])=><button key={v} className={String(TRAIN.level)===String(v)?'on':''} data-act="tlv" data-v={v}>{l}</button>)}</div>
      <span className="lbl">Liczba zadań</span>
      <div className="seg" role="group">{[5,10,15,20].map(k=><button key={k} className={TRAIN.n===k?'on':''} data-act="tn" data-v={k}>{k}</button>)}</div>
      <label className="switch" htmlFor="t-path"><input key={'tp'+RSEQ} type="checkbox" id="t-path" data-act="tpath" defaultChecked={TRAIN.path}/> Zapisuj drogę do wyniku (kroki pośrednie, jak na sprawdzianie)</label>
      <div className="acts"><button className="primary" data-act="tstart" disabled={!n}>{`Zacznij trening (${n} ${plural(n,'temat','tematy','tematów')})`}</button>{n?null:<span className="warn">Wybierz co najmniej jeden temat.</span>}</div>
    </section></>;
}
function TestM(){
  const tests=S.sessions.filter(s=>s.mode==='test').slice(-3).reverse(),n=testCount();
  return <><section className="hello"><span className="eyebrow">Sprawdziany</span><h1>Sprawdziany</h1>
      <p className="lead">Na górze sprawdziany ze szkoły, niżej próbny sprawdzian z wybranych działów.</p></section>
    <SchoolSectionM/>
    <section className="stack"><h2>✏️ Próbny sprawdzian</h2>
      <p className="lead">Wybierz działy. Z każdego tematu dostaniesz jedno zadanie. Przy każdym zadaniu zapisujesz też <b>drogę do wyniku</b>, czyli kroki, którymi do niego doszedłeś. Punkty są za kroki i za odpowiedź. Odpowiedzi możesz zmieniać do końca, ocenę zobaczysz po oddaniu pracy.</p>
      <section className="card stack">
        <span className="lbl">Zakres sprawdzianu</span>
        <div className="chgrid">{CH.map(c=><ChButton key={c.id} c={c} act="xch" extra={TEST.chs.has(c.id)?' on':''}/>)}</div>
        <p className="note">Zadań w sprawdzianie: <b>{n}</b>{TEST.chs.has('k')?' (w tym 5 zadań z gwiazdką)':''}.</p>
        <span className="lbl">Poziom trudności</span>
        <div className="seg" role="group">{[[1,'Podstawowy'],[2,'Rozszerzony'],[3,'Zaawansowany']].map(([v,l])=><button key={v} className={TEST.level===v?'on':''} data-act="xlv" data-v={v}>{l}</button>)}</div>
        <label className="switch" htmlFor="x-timer"><input key={'xt'+RSEQ} type="checkbox" id="x-timer" data-act="xtimer" defaultChecked={TEST.timer}/>{` Odliczaj czas (${testMin(n)} minut)`}</label>
        <p className="scale">Skala ocen: 98–100% celujący (6), 90–97% bardzo dobry (5), 75–89% dobry (4), 60–74% dostateczny (3), 40–59% dopuszczający (2), 0–39% niedostateczny (1).</p>
        <div className="acts"><button className="primary" data-act="xstart">Rozpocznij sprawdzian</button></div>
      </section>
      {tests.length?<section className="stack"><h3>Ostatnie próbne sprawdziany</h3><div className="card hist">{tests.map((s,i)=><HistRowM key={i} s={s}/>)}</div></section>:null}
    </section></>;
}
function FunM(){
  return <><section className="hello"><span className="eyebrow">Ciekawe</span><h1>Ciekawostki i zadania z gwiazdką</h1>
      <p className="lead">Ciekawostki i łamigłówki matematyczne. Przy zadaniach z gwiazdką wpisujesz kroki rozwiązania, a potem wybierasz literę odpowiedzi A–E.</p></section>
    <section className="card stack"><h2>⭐ Zadania z gwiazdką</h2>
      <p className="note">Łamigłówki tekstowe i logiczne z losowanymi liczbami – za każdym razem trochę inne. Poziomy: podstawowy to zadania łatwiejsze, zaawansowany dodaje najtrudniejsze.</p>
      <div className="row"><button className="primary" data-act="kstart" data-v="5">5 zadań (z drogą)</button><button className="ghost" data-act="kstart" data-v="10">10 zadań</button><button className="ghost" data-act="ktest">Sprawdzian z gwiazdką</button></div></section>
    <section className="stack"><h2>Ciekawostki</h2><div className="fun">{FUN.map((x,i)=><article className="fcard" key={i}><span className="pg" {...RH(x.pg)}/><h3 {...RH(x.t)}/><p {...RH(x.tx)}/>{x.ex?<div className="ex2">{x.ex}</div>:null}</article>)}</div></section></>;
}
function ConfirmBarM(){
  if(!RUN.pending)return null;
  return <div className="confirm"><p>{RUN.mode==='test'?'Przerwać sprawdzian? Odpowiedzi nie zostaną ocenione ani zapisane.':'Zakończyć trening? Rozwiązane zadania są już zapisane w postępach.'}</p><button className="danger primary" data-act="quitok">Tak, zakończ</button><button className="ghost" data-act="quitno">Wróć do zadań</button></div>;
}
function RunM(){
  const r=RUN,i=r.i,q=r.qs[i],test=r.mode==='test';
  const title=r.opts.smart?r.opts.smart.title:test?'Sprawdzian':r.mode==='weak'?'Słabe strony':'Trening',lvTxt=r.level==='auto'?'poziom automatyczny':'poziom '+LV[r.level];
  const done=test?r.vals.filter((v,k)=>!isEmpty(r.qs[k],v)).length:r.res.filter(Boolean).length,res=test?null:r.res[i];
  const left=test?r.qs.filter((qq,k)=>isEmpty(qq,r.vals[k])).length:0;
  return <><div className="run-top"><button className="soft" data-act="quit">Zakończ</button><span className="t">{title}</span><span className="note" {...RH(lvTxt)}/>{r.deadline?<span className="timer" id="timer">{mmss(r.deadline-Date.now())}</span>:null}<span className="cnt">{`${i+1} / ${r.n}`}</span></div>
    <div className="bar" aria-hidden="true"><i style={{width:`${done/r.n*100}%`}}/></div><ConfirmBarM/>
    {test?<><div className="sheet-h"><b>{`kl. 4 Matematyka · grupa ${r.group}`}</b><span>{`${S.name} · ${new Date().toLocaleDateString('pl-PL')}`}</span></div>
      <p className="note" {...RH(r.names.join(' · '))}/>
      <div className="dots" aria-label="Przejdź do zadania">{r.qs.map((qq,k)=><button key={k} className={(k===i?'cur':'')+(!isEmpty(qq,r.vals[k])?' filled':'')} data-act="jump" data-v={k} aria-label={`Zadanie ${k+1}`}>{k+1}</button>)}</div></>:null}
    {r.example&&i===0?<section className="card stack"><h2>Najpierw przykład</h2>
      <div className="q-text" {...RH(r.example.html)}/>
      {r.example.line?<div className="axis"><LineSVG q={r.example} ns="example" vals={[]} locked={true} show={true}/></div>:null}
      <p className="expl" {...RH(r.example.expl)}/><b {...RH('Odpowiedź: '+r.example.fields.map(ansText).join('; '))}/>
      <h3>Teraz spróbuj samodzielnie ↓</h3></section>:null}
    <article className="card task" key={'q'+i+(test?'t':'')}><div className="task-h"><span className="tn">{`Zadanie ${i+1}.`}</span><span className="pts">({res?<span className="got">{res.pts}</span>:'.....'}{` / ${q.max} p.)`}</span><span className="tag" {...RH(T[q.topic].name+(test?'':' · '+LV[q.level]))}/></div>
      <QBodyM q={q} ns="r" vals={r.vals[i]} res={res}/>
      {!test&&r.hint[i]&&!res?<p className="hint" {...RH(`<b>Podpowiedź:</b> ${q.hint}`)}/>:null}
      {res?<FbM q={q} res={res}/>:null}
      {test?<><div className="acts">{i>0?<button className="ghost" data-act="prev">Poprzednie</button>:null}{i+1<r.n?<button className="primary" data-act="tnext">Następne</button>:null}<button className={(i+1<r.n?'ghost':'primary')+' sp'} data-act="hand">Oddaj sprawdzian</button></div>
        {r.confirmEnd?<div className="confirm" style={{marginTop:'14px'}}><p>{`${left?`Bez pełnych odpowiedzi ${plural(left,'zostało','zostały','zostało')} ${left} ${plural(left,'zadanie','zadania','zadań')}. `:''}Oddać sprawdzian do oceny?`}</p><button className="primary" data-act="handok">Oddaj</button><button className="ghost" data-act="handno">Jeszcze sprawdzę</button></div>:null}</>
       :<div className="acts">{res?<button className="primary" data-act="next">{i+1<r.n?'Następne zadanie':'Zobacz wynik'}</button>:<><button className="primary" data-act="check">Sprawdź</button>{r.hint[i]?null:<button className="ghost" data-act="hint">Podpowiedź</button>}{r.msg?<span className="warn" {...RH(r.msg)}/>:null}</>}</div>}
    </article></>;
}
Object.assign(MVIEWS,{train:TrainM,fun:FunM,run:RunM});
function HistRowM({s}){const d=new Date(s.d),m={train:'Trening',test:'Sprawdzian',weak:'Słabe strony'}[s.mode]||s.mode;
  const sc=s.chs?' · '+s.chs.map(id=>C[id]?C[id].sym:'').join(' '):'';
  return <div className="hrow"><span className="d">{`${d.toLocaleDateString('pl-PL',{day:'2-digit',month:'2-digit'})} ${d.toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'})}`}</span><span {...RH(`${m}${sc}${s.level&&s.level!=='auto'?' · '+LV[s.level]:''}`)}/><span className="s">{`${s.pts}/${s.max} · ${s.pct}%`}</span><span className="g">{s.grade||''}</span></div>}
function ChartM({list}){
  const W=620,H=210,l=36,rt=10,t=26,b=28,ih=H-t-b,n=list.length,slot=(W-l-rt)/Math.max(n,6),bw=Math.min(34,slot*.6);
  return <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Wyniki ostatnich sesji w procentach">
    {[0,50,75,100].map(v=>{const y=t+ih-ih*v/100;return <Frag key={'g'+v}><line x1={l} x2={W-rt} y1={y} y2={y} className="gl"/><text x={l-6} y={y+4} className="gt" textAnchor="end">{`${v}%`}</text></Frag>})}
    {list.map((x,i)=>{const cx=l+slot*i+slot/2,hgt=Math.max(2,ih*x.pct/100),y=t+ih-hgt,d=new Date(x.d);
      return <Frag key={'b'+i}><rect x={cx-bw/2} y={y} width={bw} height={hgt} rx="3" className={x.mode==='test'?'bx':'bt'}/>{x.grade?<text x={cx} y={y-6} className="gr">{x.grade}</text>:<text x={cx} y={y-6} className="vl">{x.pct}</text>}<text x={cx} y={H-8} className="gt" textAnchor="middle">{`${d.getDate()}.${d.getMonth()+1}`}</text></Frag>})}</svg>;
}
function SendPanelM(){
  return <section className="card stack send-p"><h2>Wyślij zestawienie wyników</h2>
    <p className="note">Wpisz, dokąd wysłać zestawienie (zapamiętamy to na tym urządzeniu). Zestawienie uzupełnia się samo z Twoich wyników.</p>
    <label className="fld wide"><span>Adres e-mail</span><input key={'m'+RSEQ} className="sf txt" data-ct="mail" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" placeholder="np. imie@gmail.com" defaultValue={CONTACT.mail}/></label>
    <label className="fld wide"><span>Numer telefonu (SMS)</span><input key={'t'+RSEQ} className="sf txt" data-ct="tel" type="tel" inputMode="tel" autoComplete="tel" placeholder="np. 600 100 200" defaultValue={CONTACT.tel}/></label>
    <div className="row"><button className="primary" data-act="smail">Wyślij e-mailem</button><button className="primary" data-act="ssms">Wyślij SMS-em</button><button className="ghost" data-act="copy">Skopiuj zestawienie</button>{SEND.copied?<span className="okmsg">Skopiowano</span>:null}{SEND.msg?<span className="warn" {...RH(SEND.msg)}/>:null}</div>
    <p className="note">Przyciski otwierają pocztę albo Wiadomości z gotowym tekstem, który trzeba jeszcze wysłać. Jeśli nic się nie otworzy, skopiuj zestawienie i wklej je do nowej wiadomości.</p>
    {SEND.show?<textarea key={'s'+RSEQ} className="sum-box" id="sum-box" readOnly={true} aria-label="Zestawienie wyników" defaultValue={summaryText()}/>:null}
  </section>;
}
function ResultM(){
  const r=RUN,s=r.summary,test=s.mode==='test',[g,gn]=gradeOf(s.pct);
  const full=r.res.filter(x=>x&&x.pts===x.max).length;
  const errTopics=[...new Set(r.qs.map((q,k)=>r.res[k]&&r.res[k].pts<q.max?q.topic:null).filter(Boolean))];
  const pathLost=r.qs.reduce((a,q,k)=>a+(r.res[k]?q.fields.filter((fd,j)=>fd.path&&!r.res[k].ok[j]).length:0),0);
  const pathAll=r.qs.reduce((a,q)=>a+q.fields.filter(fd=>fd.path).length,0);
  const names={6:'celujący',5:'bardzo dobry',4:'dobry',3:'dostateczny',2:'dopuszczający',1:'niedostateczny'};
  return <><section className="hello"><span className="eyebrow">{r.opts.smart?.title||(test?'Wynik sprawdzianu':'Wynik treningu')}</span><h1>{s.pct>=90?'Świetna robota!':s.pct>=60?'Dobra robota!':'Jest nad czym popracować'}</h1></section>
    <section className="card res-top">
      {test?<div className="stamp" aria-label={`Ocena ${g}`}><b>{g}</b><span>{gn}</span></div>:null}
      <div className="stack" style={{gap:'6px',minWidth:0}}>
        <div className="big">{`${s.pts} `}<small>{`/ ${s.max} p.`}</small></div>
        <p><b>{`${s.pct}%`}</b>{` ${test?`· ocena ${names[g]}`:`· ${full} ${plural(full,'zadanie','zadania','zadań')} w pełni dobrze`} · czas ${mmss(s.time)}`}</p>
        {pathAll?<p className="note">{`Droga do wyniku: ${pathAll-pathLost} z ${pathAll} kroków poprawnych.`}</p>:null}
        {test?<p className="scale">Skala: 98–100% = 6, 90–97% = 5, 75–89% = 4, 60–74% = 3, 40–59% = 2, 0–39% = 1.</p>:null}
      </div>
    </section>
    {r.opts.smart?<div className="stack"><p>{errTopics.length?'Wrócimy do trudnych tematów. Poniżej znajdziesz rozwiązania.':r.opts.smart.mode==='learn'?'Teraz sprawdź się bez pomocy.':'Zobacz, co warto zrobić dalej.'}</p><button className="primary" data-act="smart-back">Wróć do planu nauki →</button></div>:<div className="acts" style={{marginTop:0}}>{errTopics.length?<button className="primary" data-act="fix" data-v={errTopics.join(',')}>{`Poćwicz tematy z błędami (${errTopics.length})`}</button>:null}
      <button className={errTopics.length?'ghost':'primary'} data-act="again">{test?'Nowy sprawdzian':'Jeszcze raz'}</button><button className="ghost" data-act="go" data-v="progress">Zobacz postępy</button></div>}
    <section className="stack"><h2>Zadania</h2><p className="note">Kliknij zadanie, żeby zobaczyć rozwiązanie.</p><div className="rlist">
      {r.qs.map((q,k)=>{const x=r.res[k];if(!x)return null;const m=x.pts===x.max?['y','✓']:x.pts?['p','½']:['n','✗'];
        return <details key={k} className="ritem" open={x.pts<x.max&&test||undefined}><summary><span className={`mark ${m[0]}`}>{m[1]}</span><span {...RH(`Zadanie ${k+1}. ${T[q.topic].name}`)}/><span className="rp">{`${x.pts}/${x.max}`}</span></summary>
          <div className="rb">{q.kang?<Raw html={q.html}/>:<div className="q-text" {...RH(q.html)}/>}{q.line?<div className="axis"><LineSVG q={q} ns={'v'+k} vals={r.vals[k]} locked={true} show={true}/></div>:null}
            <p className="ans-line">Twoje odpowiedzi: <b {...RH(yoursText(q,r.vals[k]))}/></p><p className="ans-line" {...RH(`Poprawnie: ${q.fields.map(ansText).join('; ')}`)}/><p className="expl note" style={{color:'var(--fg)'}} {...RH(q.expl)}/></div></details>})}
    </div></section><SendPanelM/></>;
}
function ProgressM(){
  const all=TOPICS.flatMap(t=>(S.topics[t.id]||{recent:[]}).recent);
  const overall=all.length?Math.round(all.reduce((a,b)=>a+b,0)/all.length*100):null;
  const last=S.sessions.slice(-12),tests=S.sessions.filter(s=>s.mode==='test'),sk=streak();
  return <><section className="hello"><span className="eyebrow">Postępy</span><h1>Jak idzie nauka</h1>
      <p className="lead">Skuteczność liczona jest z ostatnich 20 zadań w każdym temacie, więc pokazuje, co umiesz teraz, a nie miesiąc temu.</p></section>
    <SendPanelM/>
    <section className="tiles">
      <div className="tile"><b>{S.count}</b><span>rozwiązanych zadań</span></div>
      <div className="tile"><b>{overall==null?'—':overall+'%'}</b><span>średnia skuteczność</span></div>
      <div className="tile"><b>{sk}</b><span>{`${plural(sk,'dzień','dni','dni')} nauki z rzędu`}</span></div>
      <div className="tile"><b>{tests.length?Math.max(...tests.map(s=>s.pct))+'%':'—'}</b><span>najlepszy wynik sprawdzianu</span></div>
    </section>
    <section className="stack"><h2>Ostatnie sesje</h2>
      {last.length?<div className="card chart"><ChartM list={last}/><div className="legend"><span><i style={{background:'var(--ink)'}}/>trening (% poprawnych)</span><span><i style={{background:'var(--red)'}}/>sprawdzian (ocena)</span></div></div>:<div className="empty">Tu pojawi się wykres po pierwszym treningu lub sprawdzianie.</div>}
    </section>
    {CH.map(c=>{const a=chAcc(c.id);return <section className="stack" key={c.id}><div className="row" style={{justifyContent:'space-between'}}><h2><span className="hl" {...RH(c.sym)}/>{' '}{c.name}</h2><span className="note">{a==null?'jeszcze nie ćwiczone':'skuteczność '+Math.round(a*100)+'%'}</span></div><div className="card ttable">
      {topicsOf(c.id).map(t=>{const a=acc(t.id),[cl]=status(a),L=lvl(t.id),n=(S.topics[t.id]||{att:0}).att;
        return <div className="trow" key={t.id}><span className="nm">{t.name}<br/><span className="note">{n?`${n} ${plural(n,'zadanie','zadania','zadań')}`:'jeszcze nie ćwiczone'}</span></span>
          <Mini a={a} c={cl}/>
          <span className="pc">{a==null?'—':Math.round(a*100)+'%'}</span>
          <span className="lvdots" title={`Poziom: ${LV[L]}`}>{[1,2,3].map(k=><i key={k} className={k<=L?'on':''}/>)}</span>
          <button className="soft" data-act="topic" data-id={t.id}>Ćwicz</button></div>})}
    </div></section>})}
    <p className="note">Kropki pokazują poziom automatyczny danego tematu: podstawowy, rozszerzony albo zaawansowany.</p>
    {S.sessions.length?<section className="stack"><h2>Historia</h2><div className="card hist">{S.sessions.slice(-15).reverse().map((s,i)=><HistRowM key={i} s={s}/>)}</div></section>:null}
    <section className="card stack v2-set"><h2>Ustawienia</h2><p className="note">Imię, wysyłanie wyników rodzicowi i kopia zapasowa są w ustawieniach aplikacji.</p><div><button className="primary" data-act="parent-settings">⚙️ Otwórz Ustawienia</button></div></section>
    <section className="card stack set-p"><h2>Ustawienia</h2>
      <label className="row" htmlFor="name-in"><span className="lbl">Imię ucznia</span><input key={'nm'+RSEQ} id="name-in" className="name-in" defaultValue={S.name} maxLength={24}/></label>
      <p className="note">Wyniki zapisują się w tej przeglądarce na tym urządzeniu.</p>
      {CONFIRM_RESET?<div className="confirm"><p>Usunąć wszystkie wyniki i poziomy? Tego nie da się cofnąć.</p><button className="primary danger" data-act="resetok">Tak, usuń</button><button className="ghost" data-act="resetno">Anuluj</button></div>:<div><button className="soft" data-act="reset">Wyczyść postępy</button></div>}
    </section></>;
}
function SchFieldM({fd,k}){
  const res=SCH.res,inp=(key,cls,extra)=>{const st=res?((cls||'')+' '+(res.ok[key.replace(/[ab]$/,'')]?'ok':'bad')):(cls||undefined);return <input key={key+'#'+RSEQ} data-sf={key} defaultValue={SCH.vals[key]??''} autoComplete="off" {...extra} className={st} disabled={!!res}/>};
  let c=null;
  if(fd.k==='n')c=<>{inp(k,'',{inputMode:'numeric','aria-label':fd.l})}{fd.u?<span className="u" {...RH(fd.u)}/>:null}</>;
  else if(fd.k==='pair')c=<>{inp(k+'a','s',{inputMode:'numeric'})}<span className="u" {...RH(fd.u[0])}/>{inp(k+'b','s',{inputMode:'numeric'})}<span className="u" {...RH(fd.u[1])}/></>;
  else if(fd.k==='w')c=inp(k,'w',{autoCapitalize:'off',spellCheck:'false',placeholder:'wpisz słowami'});
  else if(fd.k==='r')c=inp(k,'r',{autoCapitalize:'characters',spellCheck:'false',placeholder:'np. XIV'});
  else if(fd.k==='time')c=inp(k,'',{inputMode:'decimal',placeholder:'gg:mm'});
  else if(fd.k==='sel')c=<select key={k+'#'+RSEQ} data-sf={k} disabled={!!res} className={res?(res.ok[k]?'ok':'bad'):undefined} defaultValue={SCH.vals[k]||undefined}><option value="">?</option>{fd.o.map(o=><option key={o}>{o}</option>)}</select>;
  return <div className={'sq-row'+(fd.k==='w'?' wide':'')}><span className="sq-l" {...RH(fd.l+(fd.pre?' '+fd.pre:''))}/>{c}{fd.post?<span className="sq-l" {...RH(fd.post)}/>:null}{res?(res.ok[k]?<b className="sq-ok">✔</b>:<b className="sq-bad">{`✘ ${schAnsTxt(fd)}`}</b>):null}</div>;
}
function SchoolSectionM(){
  const d=schLoad(),B=({k})=>d.best[k]!=null?<small>{`najlepiej: ${d.best[k]}%`}</small>:<small>jeszcze nie</small>;
  return <section className="stack sch-group"><h2>📝 Sprawdziany ze szkoły</h2>
    <p className="note">Sprawdziany powtórkowe: wersja podstawowa i warianty z innymi liczbami.</p>
    <section className="card stack sq-card">
      <div className="sq-head"><span className="sym">🔢</span><div><b>Systemy zapisywania liczb</b><small>kl. 4 · 12 zadań, 25 p.</small></div></div>
      <p className="sq-was">Do poprawy: zamiana jednostek (km→m, dag→g), porównywanie dużych liczb, zadania z treścią (kroki, plan lekcji, owoce).</p>
      <div className="sq-vers">
        <button className="mode" data-act="sopen" data-v="orig"><span className="eyebrow">Wersja podstawowa</span><b>Zestaw bazowy</b><B k="orig"/></button>
        {['v1','v2','v3','v4','v5'].map((k,i)=><button key={k} className="mode" data-act="sopen" data-v={k}><span className="eyebrow">{`Wariant ${i+1}`}</span><b>Inne liczby</b><B k={k}/></button>)}
        <button className="mode" data-act="sopen" data-v="rand"><span className="eyebrow">Losowy 🎲</span><b>Za każdym razem nowy</b><B k="rand"/></button>
      </div></section>
    {d.hist.length?<section className="card stack"><h3>Ostatnie podejścia</h3><div className="sq-hist">{d.hist.slice(0,8).map((x,i)=><div key={i}><span>{`${new Date(x.d).toLocaleDateString('pl-PL',{day:'2-digit',month:'2-digit'})} · ${x.k==='orig'?'Wersja podstawowa':x.k==='rand'?'Losowy':'Wariant '+x.k.slice(1)}`}</span><b>{`${spts(x.p)}/25 p. · ${x.pct}%`}</b></div>)}</div></section>:null}
  </section>;
}
function SchoolM(){
  if(!(SCH.view==='test'&&SCH.test))return <TestM/>;
  const t=SCH.test,res=SCH.res;let top=null;
  if(res){const[g,gl]=gradeOf(res.pct);const bad=t.tasks.filter((q,i)=>res.per[i]<q.pts).map(q=>q.n);
    top=<section className="card sq-res"><div><span className="eyebrow">Wynik</span><b className="sq-big">{`${spts(res.tot)} / ${t.max} p.`}</b><span>{`${res.pct}% · ocena `}<b>{g}</b>{` (${gl})`}</span></div>
      <p>{bad.length?`Popraw zadania: ${bad.join(', ')}. Pod każdym jest wyjaśnienie, jak to policzyć.`:'Wszystko dobrze – brawo!'}</p>
      <div className="row"><button className="primary" data-act="sopen" data-v="rand">Nowy losowy zestaw</button><button className="ghost" data-act="sopen" data-v={t.kind}>{t.kind==='rand'?'Nowe liczby':'Jeszcze raz ten sam'}</button><button className="ghost" data-act="slist">Lista sprawdzianów</button></div></section>}
  return <><section className="hello"><span className="eyebrow">{`Systemy zapisywania liczb · ${t.title}`}</span><h1>{t.orig?'Sprawdzian powtórkowy':'Sprawdzian do ćwiczeń'}</h1>
      <p className="lead">{res?'Zielone – dobrze, czerwone – popraw. Obok jest poprawna odpowiedź.':'Rozwiąż wszystkie zadania jak w szkole (obliczenia na kartce), a na końcu kliknij „Sprawdź sprawdzian”.'}</p>
      <div className="row"><button className="soft" data-act="slist">◀ Wszystkie warianty</button></div></section>
    {top}
    {t.tasks.map((q,i)=><section className="card task sq" key={t.kind+i}>
      <div className="task-h"><span className="tn">{`Zadanie ${q.n}.`}</span><span className="pts">({res?<span className="got">{spts(res.per[i])}</span>:'.....'}{` / ${spts(q.pts)} p.)`}</span></div>
      <div className="q-text" {...RH(q.q)}/>
      <div className={q.grid?'sq-grid':''}>{q.f.map((fd,j)=><SchFieldM key={j} fd={fd} k={`${i}-${j}`}/>)}</div>
      {res?<div className={`fb ${res.per[i]===q.pts?'ok':res.per[i]?'part':'bad'}`}><p className="expl" {...RH(q.ex)}/>{t.orig&&q.err&&q.fr<q.pts?<p className="pathmsg" {...RH(`Na sprawdzianie: ${q.err}`)}/>:null}</div>:null}
    </section>)}
    {res?null:<section className="acts"><button className="primary" data-act="scheck">Sprawdź sprawdzian</button><button className="ghost" data-act="slist">Wróć</button></section>}</>;
}
Object.assign(MVIEWS,{test:TestM,result:ResultM,progress:ProgressM,school:SchoolM});
