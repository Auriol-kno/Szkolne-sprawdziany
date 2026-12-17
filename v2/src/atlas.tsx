import {ui} from './i18n';
import {Checkpoint,reviewRows} from './mastery'
import {KStar} from './orbits'
import {KONST,type KSubj} from '../content/konstelacja'
import {useState,useEffect} from 'react'
import {available,seedOf,branches,count,daily,themes,topics,type Topic,type Branch} from './core/atlas'
import {award,DAY,dueAt,kLoad,kStore,kTotal,type KSave} from './core/konst'
import {addSession} from './core/store'
import {logHist} from './core/history'
import {Luna} from './luna'

const css=`
.atlas{background:#fffcf4;color:#121326;border:3px solid #121326;border-radius:22px;padding:14px;line-height:1.4;overflow-wrap:anywhere;display:grid;gap:12px;min-width:0;grid-template-columns:100%}
.atlas *{box-sizing:border-box}
.atlas h2,.atlas p,.atlas h3{margin:0;color:#121326}
.atlas button,.atlas select{font:inherit;font-weight:750;color:#121326;min-height:46px;background:white;border:2px solid #121326;border-radius:14px;box-shadow:0 3px #121326;padding:9px;white-space:normal;line-height:1.25;max-width:100%;overflow-wrap:anywhere;cursor:pointer}
.atlas button[aria-pressed=true],.atlas button.go{background:#282160;color:white}
.atlas button:disabled{opacity:1;color:#424454;background:#ece9df;box-shadow:none;cursor:default}
.atlas button:focus-visible{outline:4px solid #195ee9;outline-offset:2px}
.atlas .row{display:flex;gap:9px;flex-wrap:wrap}
.atlas .row>*{flex:1 1 105px}
.atlas .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;font-size:15px}
.atlas .card{padding:14px;background:#e6e5ff;border-radius:15px;display:grid;gap:10px}
.atlas .tree{display:grid;gap:18px;background:linear-gradient(#292641,#292641) center/3px 100% no-repeat}
.atlas .tier{display:grid;gap:13px;background:#fffcf4;border:2px solid;border-radius:18px;padding:10px}
.atlas .nodes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;background:linear-gradient(#252443,#252443) center/90% 3px no-repeat}
.atlas .nodes button{min-height:118px;font-size:15px;border-radius:0;padding:24px 6px;position:relative;isolation:isolate;clip-path:polygon(50% 0,100% 17%,100% 83%,50% 100%,0 83%,0 17%);background:#121326;border:0}
.atlas .nodes button:before{content:"";position:absolute;inset:3px;clip-path:inherit;background:var(--star);z-index:-1}
.atlas .nodes button:focus-visible{background:#2155e8}
.atlas .nodes button:focus-visible:before{inset:6px}
.atlas small{font-size:13px;display:block}
.atlas progress{width:100%;accent-color:#5031c7}
@media(min-width:550px){.atlas .nodes{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(prefers-reduced-motion:no-preference){.atlas .tier{animation:appearK .35s ease-out}.atlas .pulse{animation:glowK 1s ease-in-out 2 alternate}}
@keyframes appearK{from{transform:translateY(8px);opacity:.4}}
@keyframes glowK{to{transform:scale(1.05);background:#6744d0}}
`
const facts=[
 'Światło Słońca dociera do Ziemi w około 8 minut i 20 sekund.',
 'Wielki Wóz to fragment gwiazdozbioru Wielkiej Niedźwiedzicy.',
 'W angielskim słowo „fly” może oznaczać muchę albo czynność latania.',
 'W liczbach rzymskich kolejność ma znaczenie. IV to 4, a VI to 6.',
 'W wyrazie „szum” są cztery litery, ale tylko trzy głoski.',
 'Ośmiornica ma trzy serca.',
 'Jeden bajt złożony z ośmiu bitów pozwala zapisać 256 różnych wartości.',
 'Flaga Nepalu składa się z dwóch połączonych proporców.'
]
const mark=['','✓','★','♛']
function mix(a:number[]){
 const b=a.slice()
 for(let n=b.length-1;n>0;n--){const j=Math.floor(Math.random()*(n+1));[b[n],b[j]]=[b[j],b[n]]}
 return b
}
function Round({t,hard,finish,back,sky}:{t:Topic,hard:boolean,finish:(score:number)=>number,back:()=>void,sky:()=>void}){
 const [retry,review]=useState(false)
 const ids=t.pairs.map((_,i)=>i), n=ids.length
 const [order]=useState(()=>mix(ids)),[cards]=useState(()=>mix(ids))
 const [step,advance]=useState(0),[miss,setMiss]=useState<number[]>([])
 const [msg,say]=useState(''),[rank,setRank]=useState(0)
 const [left,choose]=useState(-1),[peek,show]=useState(-1)
 const [done,setDone]=useState<number[]>([])
 const mode=hard?'Odwrócone pary':t.mode
 const reverse=hard||mode==='Mistrz'
 const memory=mode==='Pamięć',pairs=memory||mode==='Pary'||mode==='Orbity'
 const sorted=mode==='Kolejność'
 const q=left>=0?left:order[step]
 const prompt=(i:number)=>t.pairs[i][reverse?1:0]
 const answer=(i:number)=>t.pairs[i][reverse?0:1]
 useEffect(()=>()=>{if(mode==='Słuch')window.speechSynthesis?.cancel()},[])
 function wrong(){if(!miss.includes(q))setMiss([...miss,q])}
 function check(i:number){
  if(i!==q){wrong();show(i);say('Jeszcze raz. Poszukaj innego połączenia.');return}
  show(-1);choose(-1);say('✓ '+prompt(q)+' → '+answer(q));setDone([...done,q])
  if(step+1===n){if(miss.length){review(true);return}setRank(finish(n))}
  advance(step+1)
 }
 function speak(){
  try{const u=new SpeechSynthesisUtterance(prompt(q));u.lang='en-GB';u.rate=.8;u.onerror=()=>say('Dźwięk niedostępny. Skorzystaj z tekstu.');speechSynthesis.cancel();speechSynthesis.speak(u)}
  catch{say('Skorzystaj z tekstu.')}
 }
 if(retry)return <Checkpoint title={t.title+' · Utrwal pary'} rows={reviewRows(t.pairs,miss)} back={back} pass={()=>{setRank(finish(n-miss.length));review(false);advance(n)}}/>
 if(t.chapter===4&&step<n)return <Checkpoint title={t.title} rows={t.pairs} back={back} pass={p=>{setMiss(ids.slice(p));setRank(finish(p));advance(n)}}/>
 if(step===n)return <div className="card" role="status"><h2>{rank?mark[rank]+' Ukończono':'Podgląd zakończony'}</h2><strong>{t.title} {ui("· bez pomocy")} {n-miss.length}/{n}</strong>
 {t.bridge&&<b>{ui("Most do gałęzi „")}{themes[t.bridge].name}”</b>}
 {t.pairs.map(([a,b],i)=><div key={i}>{a} → <b>{b}</b></div>)}
 {rank>0&&t.b==='astro'&&<button onClick={sky}>{ui("Otwórz planetarium")}</button>}
 <button className="go" onClick={back}>{ui("Wróć do mapy")}</button></div>
 const suspect=cards[step]%2===0?q:(q+1)%n
 const flag=['🇯🇵','🇨🇭','🇨🇦','🇳🇵','🇸🇪']
 return <>
 <button onClick={back}>{ui("‹ Mapa")}</button>
 <small>{themes[t.b].name} · {mode} · {step+1}/{n}</small>
 <h2>{t.title}</h2><progress value={step} max={n}/>
 {pairs?<><p>{memory?'Odkryj kartę z lewej i szukaj pary z prawej.':'Wybierz kartę z lewej i jej parę z prawej.'}</p>
 <div className="grid">{order.flatMap((a,j)=>{
 const b=cards[j]
 return [<button key={'l'+a} disabled={done.includes(a)} aria-pressed={a===left} onClick={()=>{choose(a);show(-1);say('')}}>{memory&&left!==a&&!done.includes(a)?'◆ '+(j+1):prompt(a)}</button>,
 <button key={'r'+b} disabled={left<0||done.includes(b)} onClick={()=>check(b)}>{memory&&peek!==b&&!done.includes(b)?'◇ '+(j+1):answer(b)}</button>]
 })}</div></>:<>
 {sorted&&<div>{order.map((i,j)=><div key={i}>{j<step?'✓':j===step?'➜':j+1} {prompt(i)}</div>)}</div>}
 <div className="card"><small>{sorted?'Ułóż odpowiedzi według listy powyżej':mode==='Detektyw'?'Czy to poprawna para?':'Znajdź parę'}</small>
 {mode==='Obraz'&&<span style={{fontSize:56}}>{flag[q]}</span>}
 <h3>{prompt(q)}{mode==='Detektyw'?' → '+answer(suspect):''}</h3>
 {mode==='Słuch'&&<button onClick={speak}>{ui("♫ Posłuchaj po angielsku")}</button>}</div>
 {mode==='Detektyw'?<div className="row">{['Tak','Nie'].map((v,i)=><button key={v} onClick={()=>check((i===0)===(q===suspect)?q:-1)}>{v}</button>)}</div>:
 <div className="grid">{cards.filter(i=>!sorted||!done.includes(i)).map(i=><button key={i} onClick={()=>check(i)}>{answer(i)}</button>)}</div>}
 </>}
 <strong role="status">{msg}</strong>
 <button disabled={pairs&&left<0} onClick={()=>{wrong();show(q);say(prompt(q)+' → '+answer(q))}}>{ui("Podpowiedź")}</button>
 </>
}

export function Atlas({parent=false,back,initial,target}:{parent?:boolean,back:()=>void,initial?:KSave,target?:Topic}){
 const [s,save]=useState(()=>initial??kLoad())
 const [chapter,setChapter]=useState(parent?1:2)
 const [b,select]=useState<Branch>('math')
 const [play,start]=useState<Topic|null>(target??null),[sky,setSky]=useState(-1)
 const [recent,setRecent]=useState('')
 const [hard,challenge]=useState(!!target&&(s.done[target.id]?.rank??1)>=2&&Date.now()-(s.done[target.id]?.first??s.done[target.id]?.d)>=3*DAY)
 const open=parent?topics:available(s)
 const all=topics.filter(t=>t.chapter===chapter)
 const list=all.filter(t=>t.b===b)
 const day=daily(s)
 const [today]=useState(day)
 const top=()=>window.scrollTo(0,0)
 const enter=(t:Topic,special=false)=>{
  const d=s.done[t.id]
  setChapter(t.chapter);select(t.b)
  challenge(special||!!d&&(d.rank??1)>=2&&Date.now()-(d.first??d.d)>=3*DAY)
  start(t);top()
 }
 function finish(p:number){
  if(parent||!play)return 0
  const {id,b,title,pairs}=play,m=pairs.length
  const d=award(s.done[id],p,m,Date.now(),hard&&play.chapter!==4)
  const next={...s,done:{...s.done,[id]:d}}
  save(next);kStore(next);setRecent(id)
  logHist('game','Konstelacja · '+title+' ('+p+'/'+m+')')
  addSession({subj:b==='astro'||b==='world'?'przyroda':b==='tech'?'math':b,dzial:play.chapter===1?KONST[b as KSubj][play.i].s[0][3]:'atlas-'+b,mode:'game',label:'Konstelacja · '+title,pts:p,max:m,pct:Math.round(100*p/m)})
  return d.rank??1
 }
 useEffect(()=>{
  if(!play&&recent)document.getElementById('node-'+recent)?.scrollIntoView({block:'center'})
 },[play])
 if(play?.chapter===1&&!hard)return <>{parent&&<b>{ui("Podgląd rodzica · bez zapisu")}</b>}<KStar subj={play.b as KSubj} star={KONST[play.b as KSubj][play.i]} onBack={()=>{if(target)back();else start(null);top()}} onDone={p=>{finish(p);return 0}}/></>
 if(sky>=0)return <Luna start={sky} back={()=>{setSky(-1);if(target)back();else start(null);top()}}/>
 const subjectList=branches.filter(k=>all.some(t=>t.b===k))
 const prev=s.done[recent]
 const treasures=branches.filter(k=>count(s,topics.filter(t=>t.b===k&&t.chapter>1))>=3)
 return <section className="atlas"><style>{css}</style>
 {parent&&<strong>{ui("Tryb rodzica · bez zapisu")}</strong>}
 {play?<Round t={play} hard={hard} finish={finish} back={()=>{if(target)back();else start(null);top()}} sky={()=>{setSky(play.i>=4&&play.i<=7?0:2);top()}}/>:<>
 <button onClick={back}>‹ {parent?'Zamknij podgląd':'Odkrywca · pierwsza mapa '+kTotal(s)+'/75'}</button>
 <h2>{ui("Konstelacja ·")} {count(s)}/1000</h2>
 <progress value={count(s)} max={1000}/>
 {!parent&&<details className="card"><summary style={{minHeight:44,cursor:'pointer'}}><b>{ui("✧ Misja dnia")}</b> · {day.review?'czeka powtórka':'odkryj nowe gwiazdy'}</summary>
 <div style={{display:'grid',gap:9}}>{today.fresh.map(t=><button key={t.id} onClick={()=>enter(t)}>{s.done[t.id]?'✓ ':''}{t.title}</button>)}
 {day.review&&<button onClick={()=>enter(day.review)}>{ui("Powtórka ·")} {day.review.title}</button>}
 <button onClick={()=>enter(today.special,true)}>{ui("Wyzwanie dnia ·")} {today.special.title}</button>
 <p>✦ {facts[Math.floor(Date.now()/DAY)%facts.length]}</p></div></details>}
 {!parent&&<details><summary style={{minHeight:44,cursor:'pointer'}}>{ui("✦ Sekrety gałęzi ·")} {treasures.length}/8</summary><p>{ui("Zdobądź po 3 nowe gwiazdy z jednego przedmiotu, aby odkryć jego sekret.")}</p>
 {treasures.map(k=><p className="card" key={k}><b>{themes[k].name}</b>{[
 'Mnożąc dwie liczby nieparzyste, zawsze otrzymasz liczbę nieparzystą.',
 'Pierwsze igrzyska olimpijskie ery nowożytnej odbyły się w Atenach w 1896 roku.',
 'Nietoperze są ssakami. Potrafią aktywnie latać, a niektóre polują dzięki echolokacji.',
 'Słowo „level” czytane od końca też brzmi „level”. To palindrom.',
 'Rzeczownik „drzwi” ma tylko formy liczby mnogiej. Mówimy „jedne drzwi”.',
 'Na Wenus obrót wokół osi trwa dłużej niż obieg wokół Słońca.',
 'W alfabecie Morse’a litera E to jedna kropka, a T to jedna kreska.',
 'Afrykę przecinają zarówno równik, jak i południk zerowy.'
 ][branches.indexOf(k)]}</p>)}</details>}
 <div className="row">{[1,2,3,4].map(c=><button key={c} aria-pressed={chapter===c} onClick={()=>{setChapter(c);if(c!==3&&!branches.slice(0,5).includes(b))select('math')}}>
 {['','I · Odkrywca','II · Badacz','III · Specjalista','IV · Wyprawy'][c]}<small>{count(s,topics.filter(t=>t.chapter===c))} / {[0,75,125,170,630][c]}</small></button>)}</div>
 {all.some(t=>open.includes(t))?<><div className="grid">{subjectList.map(k=>{
 const part=all.filter(t=>t.b===k)
 return <button key={k} aria-pressed={b===k} style={{borderBottom:'6px solid '+themes[k].center}} onClick={()=>select(k)}>{themes[k].name}<small>{count(s,part)} / {part.length}</small></button>
 })}</div>
 <p>{ui("Wyprawy otwierają się po ukończeniu powiązanego tematu. ✓ ukończona · ★ powtórzona bez błędu i pomocy · ♛ odwrócone pary po zdobyciu ★ i 3 dniach od pierwszej gry.")}</p>
 {prev&&<small>{ui("Powtórka ostatniej gwiazdy od")} {new Date(dueAt(prev)).toLocaleDateString('pl-PL')}</small>}
 <div className="tree">{[1,2,3,4,5].map(level=>{
 const group=list.filter(t=>t.level===level&&(chapter!==4||open.includes(t)))
 const unlocked=group.some(t=>open.includes(t))
 return <div key={b+chapter+level} className="tier">
 <b>{unlocked?'✦':'🔒'} {ui("Poziom")} {level} · {count(s,group)}/{group.length}</b>
 {unlocked&&<div className="nodes">{group.map(t=>{
 const d=s.done[t.id],color=themes[b].center
 return <button key={t.id} id={'node-'+t.id} className={recent===t.id?'pulse':''} disabled={!open.includes(t)} onClick={()=>enter(t)}
 style={{'--star':d&&t.bridge?'linear-gradient(120deg,'+color+' 50%,'+themes[t.bridge].center+' 50%)':d?color:open.includes(t)?'white':'#e2dfd9'}}>
 {!open.includes(t)&&t.level===1&&<small>{ui("Najpierw")} {topics.find(x=>x.id===seedOf(t))?.title}</small>}
 <small>{d?mark[d.rank??1]:t.mode==='Mistrz'?'◆':''} {t.mode}</small>{t.title}
 {t.bridge&&<small>↔ {themes[t.bridge].name}</small>}</button>
 })}</div>}</div>
 })}</div></>:<div className="card">{chapter===4?'Ukończ temat z rozdziału II lub III, aby otworzyć jego wyprawę.':chapter===2?'Zdobądź 5 gwiazd i ukończ np. Liczbę 12 lub Części mowy.':'Zdobądź 15 gwiazd Badacza lub wszystkie 75 gwiazd Odkrywcy.'}</div>}
 </>}
 </section>
}
