import {focusFor} from '../content/focus';
import { SUBJECTS } from '../content';
import { stat } from './core/store';
import { kv } from './infra/storage';
import { addExam, daysTo, shortDate, todayYmd, upcoming } from './core/exams';
import { plusDays, stage, priority, suggested, updateChapter, type Chapter, type SmartRun, type Mode } from './core/smartMath';

let subject=SUBJECTS[0];
const chaptersOf=(s:typeof subject)=>s.dzialy.filter(d=>s.id==='math'?/^mat-c[1-8]$/.test(d.id):d.lessons.some(l=>l.skills.some(t=>t.gens.length)));
const storageKey=(id:string)=>'sprawdziany-smart-'+id+'-v1';
type Data={chapters:Record<string,Chapter>; current?:string; detailed?:boolean};
function load(id:string=subject.id):Data {
  try {const d=JSON.parse(kv.getItem(storageKey(id))||'null'); if(d?.chapters && typeof d.chapters==='object')return d;} catch {}
  return {chapters:{}};
}
let view='closed', warning='';
const titles={scan:'Diagnoza',learn:'Ćwiczenia',verify:'Sprawdź się',mock:'Próbny sprawdzian'};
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
  const {data,chapter,c,ids,next,exams}=context();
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
  } else if(action==='next'){action=next.mode;value=next.topics.join(',');}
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
  updateChapter(state,mode,answers);
  save(fresh,sid);
}
export function showSmartPlan(sid:string,id:string){
  subject=SUBJECTS.find(s=>s.id===sid)!;
  const data=load();
  if(data.current!==id){data.current=id;save(data);}
  view='plan';
}

const badges=['＋','Aa','','','Ą'];
const colors=['#394fbd','#006c78','#9b4825','#246b48','#823986'];
export function SubjectChoices({games=false}:{games?:boolean}){
  return <div className="subject-choices">{SUBJECTS.map((s,i)=>{
    const chapters=chaptersOf(s), data=load(s.id);
    const current=chapters.find(d=>d.id===data.current);
    const count=s.dzialy.reduce((a,d)=>a+(d.games?.length||0),0);
    const label=games?count+' '+(count===1?'gra':count%10>=2&&count%10<=4&&Math.floor(count/10)!==1?'gry':'gier'):
      current?'Kontynuuj · '+current.name:chapters.length+' działów';
    return <button key={s.id} data-act={games?'games-open':'smart-subject'} data-v={s.id}
      aria-label={(games?'Gry: ':'Nauka: ')+s.name+', '+label} style={{'--badge':colors[i]}}>
      <span className="course-icon" aria-hidden="true">{i===2?<svg viewBox="0 0 32 32"><path d="M3 11L16 4l13 7H3zm3 4v9m7-9v9m6-9v9m7-9v9M3 28h26"/></svg>:i===3?<svg viewBox="0 0 32 32"><path d="M4 28L21 12M9 23C1 7 19 10 27 4c0 12-2 26-18 19Z"/></svg>:badges[i]}</span>
      <span><b>{s.name}</b><small>{label}</small></span><span aria-hidden="true">›</span>
    </button>;
  })}</div>;
}
export function SmartMath(){
  const {chapters,data,c,chapter,skills,ids,next,exam,exams}=context();
  const current=skills.find(s=>s.id===next.topics[0])!;
  const checked=skills.filter(s=>c.skills[s.id]?.since&&!c.skills[s.id]?.missed).length;
  const due=skills.filter(s=>priority(c.skills[s.id])===1).length;
  const date=exam?.date;
  const left=date?daysTo(date):Infinity;
  const mockNow=left===1 && c.mockDay!==todayYmd() && next.mode!=='learn';
  const review=skills.filter(s=>c.skills[s.id]?.due).sort((a,b)=>c.skills[a.id].due!.localeCompare(c.skills[b.id].due!))[0];
  const finished=checked===ids.length && !due && !mockNow;
  const step=mockNow?'mock':next.mode;
  const line=finished?'Cały dział sprawdzony!':step==='scan'?'Zacznij od krótkiej diagnozy':step==='mock'?'Sprawdź cały dział':current.name;
  return <section className="subj-panel smart" style={{'--focus-bg':'var(--cs-'+subject.id+')'}} aria-label="Uczymy się inteligentnie">
    <div className="subj-panel-h"><h2>Uczymy się inteligentnie</h2>{view!=='closed'&&button('closed','‹ Przedmioty','','ghost')}</div>
    {warning&&<p role="alert">{warning}</p>}
    {view==='closed'?<><p className="note-s">Wybierz przedmiot. Sprawdzimy, co już umiesz i co warto poćwiczyć.</p><SubjectChoices/></>:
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
      <div className="sm-scope"><b>{data.detailed?'Cele szczegółowe':'Tematy główne'} · {ids.length}</b>
      {button('scope',data.detailed?'Tematy główne':'Cele szczegółowe ('+focusFor(chapter.id).length+')')}</div>
      {c.last&&<p role="status">{c.last}</p>}
      <div className="sm-focus">
        <small>{due&&step==='verify'?('Powtórka na dziś · '+due):'Twój kolejny krok'}</small><h3>{line}</h3>
        <p>{finished?'Kolejna powtórka '+shortDate(c.skills[review.id].due!)+'. Możesz już odpocząć albo rozwiązać próbny sprawdzian.':step==='scan'?'Po jednym zadaniu z wybranych tematów. Na tej podstawie dobierzemy ćwiczenia.':step==='learn'?'Zobacz przykład i spróbuj rozwiązać trzy zadania.':step==='verify'?'Rozwiąż dwa zadania bez pomocy. Wrócimy do tematu po przerwie.':'Po jednym zadaniu z każdego tematu, bez podpowiedzi.'}</p>
        {button(mockNow?'mock':'next',titles[step]+' →','','primary')}
      </div>
      <details className="sm-map"><summary>Mapa umiejętności · {checked}/{ids.length} <progress max={ids.length} value={checked}/></summary>
        <p className="note-s">Cel to 8 poprawnych odpowiedzi na 10 różnych zadań bez pomocy. Wybierz temat, aby zobaczyć przykład.</p>
        {skills.map(s=>{const p=c.skills[s.id],k=priority(p);return <div className="sm-item" key={s.id}>
          <button className="sm-topic" data-act="smart-learn" data-v={s.id}><span className={'sm-dot k'+k}/><span>{s.name}<small>{p?stage(p)+(p.due?' · '+(k===1?'Powtórz dziś':shortDate(p.due)):''):names[k]}</small></span></button>
          {button('verify','Sprawdź',s.id)}</div>;})}
      </details>
      {date&&<div className="sm-focus"><b>{exam?.note?.startsWith('Poprawa')?'Poprawa':'Sprawdzian'} · {shortDate(date)}</b>
        {left>1&&<p>Dziś · {line}</p>}
        {left>2&&<p>{shortDate(plusDays(1))} · Wróć do błędów i sprawdź się bez pomocy.</p>}
        {left>0&&<p>{shortDate(plusDays(left-1))} · Próbny sprawdzian i omówienie błędów.</p>}
        <p>{left===0?'Dziś':shortDate(date)} · Krótkie przypomnienie przed lekcją.</p></div>}
      {c.mock&&<small>Ostatnia próba · {c.mock}</small>}
      {c.grade&&<small>Ostatnia ocena w szkole · {c.grade}</small>}
      <div className="sm-grid">{step!=='mock'&&button('mock','Próbny sprawdzian')}{button('schedule',c.correction?'Dodaj termin poprawy':'Dodaj termin')}{button('result','Mam wynik ze szkoły')}</div>
    </>}
    </>}
  </section>;
}
