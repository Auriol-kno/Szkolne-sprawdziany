import {LearnBanner} from './learnBanner';
import {focusFor} from '../content/focus';
import { SUBJECTS } from '../content';
import { stat } from './core/store';
import { kv } from './infra/storage';
import { addExam, daysTo, shortDate, todayYmd, upcoming } from './core/exams';
import { plusDays, stage, priority, suggested, updateChapter, type Chapter, type SmartRun, type Mode } from './core/smartMath';

let subject=SUBJECTS[0];
const chaptersOf=(s:typeof subject)=>s.dzialy.filter(d=>s.id==='math'?/^mat-c[1-8]$/.test(d.id):d.lessons.some(l=>l.skills.some(t=>t.gens.length)));
const storageKey=(id:string)=>'sprawdziany-smart-'+id+'-v1';
type Data={day?:string; rounds?:number; chapters:Record<string,Chapter>; current?:string; detailed?:boolean};
function load(id:string=subject.id):Data {
  try {const d=JSON.parse(kv.getItem(storageKey(id))||'null'); if(d?.chapters && typeof d.chapters==='object')return d;} catch {}
  return {chapters:{}};
}
let view='closed', warning='';
const titles={scan:'Zobacz, co już umiesz',learn:'Ćwiczenia',verify:'Sprawdź się',mock:'Próbny sprawdzian'};
const names=['Poćwicz','Powtórz dziś','Sprawdź się','Poznaj','Utrwalaj'];
function context(){
  const chapters=chaptersOf(subject);
  const data=load();
  const exams=upcoming(subject.id);
  const chapter=chapters.find(d=>d.id===data.current)||chapters.find(d=>d.id===exams[0]?.dz)||chapters[0];
  const c=data.chapters[chapter.id]??={skills:{}};
  const skills=data.detailed?focusFor(chapter.id):chapter.lessons.flatMap(l=>l.skills).filter(t=>subject.id==='math'||t.gens.length); const ids=skills.map(s=>s.id);
  let recent={};
  if(subject.id!=='math')recent=Object.fromEntries(ids.map(id=>[id,stat(subject.id,id)]));
  else try { recent=JSON.parse(kv.getItem('lid4-v1')||'{}')?.topics||{}; }catch{}
  const next=suggested(ids,c,recent);
  const exam=exams.find(e=>e.dz===chapter.id);
  return {chapters,data,chapter,c,skills,ids,next,exam,exams};
}
function save(data:Data,id:string=subject.id){
  try{kv.setItem(storageKey(id),JSON.stringify(data));warning='';}
  catch{warning='Brak miejsca na zapis. Sprawdź pamięć urządzenia.';}
}
export function smartAction(action:string,value:string,refresh:()=>void,start:(ch:string,run:SmartRun)=>void,back:()=>void){
  const daily=action==='daily'
  if(action==='time'){minutes=Number(value);refresh();return}
  if(action==='daily'||action==='subject'){
    subject=SUBJECTS.find(s=>s.id===value)!
    const info=overview(subject), chosen=action==='daily'?info.next:info.active
    if(chosen&&chosen.id!==load().current)save({...load(),current:chosen.id,detailed:false})
    if(action==='daily')action='next'
  }
  const {data,chapter,c,ids,next,exams,exam}=context();
  warning='';
  if(action==='subject'){
    subject=SUBJECTS.find(s=>s.id===value)!;
    view=load().current?'plan':'list';
  }
  else if(action==='scope'){data.detailed=!data.detailed;save(data);view='plan';}
  else if(action==='select'){data.detailed=false;data.current=value;save(data);view='plan';}
  else if(action==='date'){
    const date=document.querySelector<HTMLInputElement>('#smart-date')?.value;
    if(!date || date<todayYmd())warning='Wybierz dzisiejszy lub późniejszy termin.';
    else if(exams.some(e=>e.dz===chapter.id&&e.date===date))warning='Ten termin jest już w planerze.';
    else {
      addExam({date,dz:chapter.id,subj:subject.id,note:c.correction?'Poprawa • '+chapter.name:chapter.name,kind:'test'});
      if(upcoming(subject.id).some(e=>e.dz===chapter.id&&e.date===date))view='plan';
      else warning='Nie udało się dodać terminu.';
    }
  } else if(action==='mark'||action==='unknown'||action==='positive'){
    const grade=document.querySelector<HTMLSelectElement>('#smart-grade')!.value;
    const selected=Array.from(document.querySelectorAll<HTMLInputElement>('.smart input:checked')).map(el=>el.value);
    if(action==='mark'&&!selected.length){warning='Zaznacz trudne tematy albo wybierz krótką diagnozę.';refresh();return;}
    c.grade=grade;c.last='';c.mock='';c.mockDay='';c.correction=action!=='positive';
    if(action==='mark')for(const id of selected)c.skills[id]={...c.skills[id],step:0,due:undefined,missed:true,since:undefined};
    save(data);view='plan';
    if(action==='unknown'&&!warning){action='scan';value='';}
  } else if(daily&&exam&&daysTo(exam.date)===3&&c.mockDay!==todayYmd()&&next.mode!=='learn'){action='mock';value=''}
  else if(action==='next'){action=next.mode;value=next.topics.join(',');}
  else if(!Object.hasOwnProperty.call(titles,action))view=action;
  if(Object.hasOwnProperty.call(titles,action)){
    const mode=action as Mode;
    const sample=[...ids];
    if(mode==='scan'&&!value)for(let i=sample.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [sample[i],sample[j]]=[sample[j],sample[i]];
    }
    const topics=value?value.split(','):mode==='scan'?sample.slice(0,3):ids;
    data.current=chapter.id;save(data);view='plan';
    const sid=subject.id;
    start(chapter.id,{mode,topics,n:mode==='learn'?3:mode==='verify'?2:topics.length,title:titles[mode],back,
      finish(answers){
        finishSmart(sid,chapter.id,mode,answers);
      }});
    return;
  }
  refresh();
  document.querySelector('.smart')?.scrollIntoView({block:'start'});
}
function button(a:string,label:string,v='',cls='soft'){
  return <button className={cls} data-act={'smart-'+a} data-v={v}>{label}</button>;
}
export function finishSmart(sid:string,id:string,mode:Mode,answers:Parameters<SmartRun['finish']>[0]){
  const fresh=load(sid);
  const state=fresh.chapters[id]??={skills:{}};
  if(answers.length){
    fresh.rounds=(fresh.day===todayYmd()?fresh.rounds||0:0)+1
    fresh.day=todayYmd()
  }
  updateChapter(state,mode,answers);
  save(fresh,sid);
}
export function showSmartPlan(sid:string,id:string){
  subject=SUBJECTS.find(s=>s.id===sid)!;
  const data=load();
  if(data.current!==id){data.current=id;save(data);}
  view='plan';
}

import {art} from './missionArt'
const colors=['#1549be','#006984','#ad3904','#086a46','#7024ba']
const lights=['#228aff','#00a4b1','#ed7822','#2db961','#b84cff']
function overview(s:typeof subject){
 const data=load(s.id),chapters=chaptersOf(s)
 const exam=upcoming(s.id).find(e=>e.dz&&chapters.some(d=>d.id===e.dz)&&daysTo(e.date)<=7)
 const active=chapters.find(d=>d.id===exam?.dz)||chapters.find(d=>d.id===data.current)
 let old:Record<string,{recent?:number[]}>={}
 if(s.id==='math')try{old=JSON.parse(kv.getItem('lid4-v1')||'{}')?.topics||{}}catch{}
 let known=0,working=0,total=0
 const rows=chapters.map(d=>{
  const c=data.chapters[d.id]
  let rank=4,done=0,n=0
  for(const skill of d.lessons.flatMap(l=>l.skills).filter(t=>s.id==='math'||t.gens.length)){
   const p=c?.skills[skill.id], r=old[skill.id]?.recent||stat(s.id,skill.id).recent
   const mastered=p?.since||p?.step||(!p?.evidence?.length&&r.length>=3&&r.reduce((a,b)=>a+b,0)/r.length>=.8)
   if(mastered){known++;done++}else if(p||r.length)working++
   total++;n++;rank=Math.min(rank,priority(p))
  }
  return {d,rank,done,n}
 })
 const ordered=rows.slice().sort((a,b)=>a.rank-b.rank)
 const next=exam?active:ordered[0]?.rank<=1?ordered[0].d:active||ordered[0]?.d
 const rank=exam?daysTo(exam.date)-10:ordered[0]?.rank??4
 return {s,rows,active,known,working,total,next,rank,exam,completed:data.day===todayYmd()?data.rounds||0:0}
}
export function MissionSummary(){
 const all=SUBJECTS.map(overview)
 const sum=(key:'known'|'working'|'total')=>all.reduce((a,b)=>a+b[key],0)
 const done=sum('known'),work=sum('working'),n=sum('total')
 return <section className="card stack ku-summary"><h2>Ile już umiem?</h2>
  <div className="ku-cards"><img src={art[7]} alt=""/><span>{done} z {n}<small>Do opanowania · {n-done}</small></span></div>
  <div className="ku-meter"><i style={{width:100*done/n+'%'}}/><i style={{width:100*work/n+'%'}}/></div>
  <b>Umiem {done} · Ćwiczę {work} · Nowe {n-work-done}</b>
  <small>Główne umiejętności. Liczymy zaliczone serie oraz starsze wyniki od 80% po minimum trzech próbach. Szczegółowe cele są w mapie działu.</small>
  {all.map(({s,rows,known,working,total},i)=><details key={s.id}><summary><img src={art[i]} alt=""/>{s.name} · {known}/{total}</summary>
   <p>Ćwiczę {working} · Nowe {total-known-working}</p>
   {rows.map(x=><p key={x.d.id}>{x.d.name} · {x.done}/{x.n}</p>)}</details>)}
 </section>
}
let minutes=10
function Daily(){
 const all=SUBJECTS.map(overview).sort((a,b)=>a.completed-b.completed||a.rank-b.rank)
 const done=all.reduce((a,x)=>a+x.completed,0)
 const list=all.slice(0,Math.max(0,minutes/5-done))
 return <div className="stack ku-day"><b>Plan na dziś · ukończone serie {done}</b>
 <div className="seg">{[5,10,15].map(m=><button key={m} data-act="smart-time" data-v={m} className={m===minutes?'on':''}>{m} min</button>)}</div>
 {list.map(({s,next,exam,rank},i)=><button key={s.id} data-act="smart-daily" data-v={s.id} className={i?'soft':'primary'}>{i?'':'Zacznij · '}{s.name} →<small>{next?.name} · {exam?'Sprawdzian '+shortDate(exam.date):rank===0?'Ćwiczenia':rank===1?'Powtórka':'Trening'}</small></button>)}
 <small>{list.length?'Jedna seria zajmuje około 5 minut.':'Gotowe na dziś! Możesz odpocząć lub wybrać przedmiot.'}</small></div>
}
export function SubjectChoices({games=false}:{games?:boolean}){
 return <div className="subject-choices ku-subjects">{SUBJECTS.map((s,i)=>{
  const {active,known,total,working,exam}=overview(s)
  const count=s.dzialy.reduce((a,d)=>a+(d.games?.length||0),0)
  return <button key={s.id} data-act={games?'games-open':'smart-subject'} data-v={s.id} style={{'--badge':colors[i],'--bright':lights[i]}}>
   <img alt="" src={art[i]}/><span><b>{s.name}</b>
   <small>{games?'Liczba gier · '+count:active?.name||'Wybierz dział'}{!games&&exam?' · '+shortDate(exam.date):''}</small>
   {!games&&<><progress max={total} value={known}/><small>Umiem {known}/{total} · Ćwiczę {working}</small></>}
   </span><span aria-hidden="true">›</span></button>
 })}</div>
}
export function SmartMath(){
  const {chapters,data,c,chapter,skills,ids,next,exam,exams}=context();
  const current=skills.find(s=>s.id===next.topics[0])!;
  const checked=skills.filter(s=>c.skills[s.id]?.since&&!c.skills[s.id]?.missed).length;
  const due=skills.filter(s=>priority(c.skills[s.id])===1).length;
  const date=exam?.date;
  const left=date?daysTo(date):Infinity;
  const mockNow=left===3 && c.mockDay!==todayYmd() && next.mode!=='learn';
  const review=skills.filter(s=>c.skills[s.id]?.due).sort((a,b)=>c.skills[a.id].due!.localeCompare(c.skills[b.id].due!))[0];
  const finished=checked===ids.length && !due && !mockNow && !!review;
  const step=mockNow?'mock':next.mode;
  const line=finished?'Cały dział sprawdzony!':step==='scan'?'Zacznij od krótkiej diagnozy':step==='mock'?'Sprawdź cały dział':current.name;
  return <LearnBanner style={{'--focus-bg':'var(--cs-'+subject.id+')'}}>
    {view!=='closed'&&button('closed','‹ Przedmioty','','ghost')}
    {warning&&<p role="alert">{warning}</p>}
    {view==='closed'?<><Daily/><b>Wybierz przedmiot</b><SubjectChoices/></>:
    view==='list'?<><h3>{subject.name} · Wybierz dział</h3><div className="sm-grid">{chapters.map((d,i)=>{
      const e=exams.find(x=>x.dz===d.id);
      return <button className="soft" key={d.id} data-act="smart-select" data-v={d.id}><span>{i+1}</span><b>{d.name}{e&&<small>Sprawdzian {shortDate(e.date)}</small>}</b></button>;
    })}</div></>:<>
    <div className="sm-head">{button('list','‹ Działy','','ghost')}<b><small>{subject.name}</small>{chapter.name}</b></div>
    {view==='result'?<>
      <h3>Jak poszło w szkole?</h3>
      <label>Ocena <select id="smart-grade" defaultValue=""><option value="">Pomiń</option>{[1,2,3,4,5,6].map(n=><option key={n}>{n}</option>)}</select></label>
      <p>Zaznacz tematy, które sprawiły Ci trudność.</p>
      {skills.map(s=><label key={s.id}><input type="checkbox" value={s.id}/>{s.name}</label>)}
      {button('mark','Ułóż plan poprawy','','primary')}
      <p className="note-s">Znasz tylko ocenę? Sprawdźmy kilka tematów na początek.</p>
      {button('unknown','Krótka diagnoza')}{button('positive','Zapisz wynik bez poprawy')}{button('plan','Wróć bez zapisu','','ghost')}
    </>:view==='schedule'?<>
      <h3>{c.correction?'Kiedy piszesz poprawę?':'Kiedy piszesz sprawdzian?'}</h3>
      <label>Termin<input type="date" min={todayYmd()} id="smart-date"/></label>
      {button('date','Dodaj do planera','','primary')}{button('plan','Wróć','','ghost')}
    </>:<>
      <div className="sm-scope"><b>{data.detailed?'Małe kroki':'Tematy główne'} · {ids.length}</b>
      {button('scope',data.detailed?'Tematy główne':'Małe kroki ('+focusFor(chapter.id).length+')')}</div>
      {c.last&&button('closed','Plan na dziś →')}
      {c.last&&<p role="status">{c.last}</p>}
      <div className="sm-focus">
        <small>{due&&step==='verify'?('Powtórka na dziś · '+due):'Twój kolejny krok'}</small><h3>{line}</h3>
        <p>{finished?'Kolejna powtórka '+shortDate(c.skills[review.id].due!)+'. Możesz już odpocząć albo rozwiązać próbny sprawdzian.':step==='scan'?'Po jednym zadaniu z wybranych tematów. Na tej podstawie dobierzemy ćwiczenia.':step==='learn'?'Zobacz przykład i spróbuj rozwiązać trzy zadania.':step==='verify'?'Rozwiąż dwa zadania bez pomocy. Wrócimy do tematu po przerwie.':'Po jednym zadaniu z każdego tematu, bez podpowiedzi.'}</p>
        {step==='verify'&&<small>Seria · {c.skills[current.id]?.evidence?.length||0}/10 różnych zadań. Cel · co najmniej 8 poprawnych.</small>}
        {step==='verify'&&button('learn','Nie rozumiem · pokaż przykład',current.id)}
        {button(mockNow?'mock':'next',titles[step]+' →','','primary')}
      </div>
      <details className="sm-map"><summary>Mapa umiejętności · {checked}/{ids.length} <progress max={ids.length} value={checked}/></summary>
        <p className="note-s">Cel to 8 poprawnych odpowiedzi na 10 różnych zadań bez pomocy. Wybierz temat, aby zobaczyć przykład.</p>
        {skills.map(s=>{const p=c.skills[s.id],k=priority(p);return <div className="sm-item" key={s.id}>
          <button className="sm-topic" data-act="smart-learn" data-v={s.id}><span className={'sm-dot k'+k}/><span>{s.name}<small>{p?stage(p)+(p.due?' · '+(k===1?'Powtórz dziś':shortDate(p.due)):''):names[k]}</small></span></button>
          {button('verify','Sprawdź',s.id)}</div>;})}
      </details>
      {date&&<div className="sm-focus"><b>{exam?.note?.startsWith('Poprawa')?'Poprawa':'Sprawdzian'} · {shortDate(date)}</b>
        {['Przypomnij sobie zasady','Krótka powtórka','Popraw błędy','Próba generalna','Sprawdź się samodzielnie','Ćwicz na przykładach','Wróć do trudnych tematów','Zobacz, co już umiesz'].slice(0,Math.min(left+1,8)).reverse().map((label,i)=><p key={label}>{left<=7&&i===0?'Dziś':shortDate(plusDays(Math.max(0,left-7)+i))} · {label}</p>)}</div>}
      {c.mock&&<small>Ostatnia próba · {c.mock}</small>}
      {c.grade&&<small>Ostatnia ocena w szkole · {c.grade}</small>}
      <div className="sm-grid">{step!=='mock'&&button('mock','Próbny sprawdzian')}{button('schedule',c.correction?'Dodaj termin poprawy':'Dodaj termin')}{button('result','Mam wynik ze szkoły')}</div>
    </>}
    </>}
  </LearnBanner>;
}
