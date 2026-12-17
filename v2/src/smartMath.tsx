import { mathDzialy } from '../content/math';
import { kv } from './infra/storage';
import { addExam, daysTo, shortDate, todayYmd, upcoming } from './core/exams';
import { plusDays, priority, suggested, updateChapter, type Chapter, type SmartRun, type Mode } from './core/smartMath';

const chapters=mathDzialy.filter(d=>/^mat-c[1-8]$/.test(d.id));
const key='sprawdziany-smart-math-v1';
type Data={chapters:Record<string,Chapter>; current?:string};
function load():Data {
  try {const d=JSON.parse(kv.getItem(key)||'null'); if(d?.chapters && typeof d.chapters==='object')return d;} catch {}
  return {chapters:{}};
}
let view='closed', warning='';
const titles={scan:'Diagnoza',learn:'Ćwiczenia',verify:'Sprawdź się',mock:'Próbny sprawdzian'};
const names=['Poćwicz','Powtórz dziś','Sprawdź się','Poznaj','Utrwalaj'];
function context(){
  const data=load();
  const exams=upcoming('math');
  const chapter=chapters.find(d=>d.id===data.current)||chapters.find(d=>d.id===exams[0]?.dz)||chapters[0];
  const c=data.chapters[chapter.id]??={skills:{}};
  const skills=chapter.lessons[0].skills, ids=skills.map(s=>s.id);
  let recent={};
  try { recent=JSON.parse(kv.getItem('lid4-v1')||'{}')?.topics||{}; }catch{}
  const next=suggested(ids,c,recent);
  const exam=exams.find(e=>e.dz===chapter.id);
  return {data,chapter,c,skills,ids,next,exam,exams};
}
function save(data:Data){
  try{kv.setItem(key,JSON.stringify(data));warning='';}
  catch{warning='Brak miejsca na zapis. Sprawdź pamięć urządzenia.';}
}
export function smartAction(action:string,value:string,refresh:()=>void,start:(ch:string,run:SmartRun)=>void,back:()=>void){
  const {data,chapter,c,ids,next,exams}=context();
  warning='';
  if(action==='select'){data.current=value;save(data);view='plan';}
  else if(action==='date'){
    const date=document.querySelector<HTMLInputElement>('#smart-date')?.value;
    if(!date || date<todayYmd())warning='Wybierz dzisiejszy lub późniejszy termin.';
    else if(exams.some(e=>e.dz===chapter.id&&e.date===date))warning='Ten termin jest już w planerze.';
    else {
      addExam({date,dz:chapter.id,subj:'math',note:c.correction?'Poprawa • '+chapter.name:chapter.name,kind:'test'});
      if(upcoming('math').some(e=>e.dz===chapter.id&&e.date===date))view='plan';
      else warning='Nie udało się dodać terminu.';
    }
  } else if(action==='mark'||action==='unknown'||action==='positive'){
    const grade=document.querySelector<HTMLSelectElement>('#smart-grade')!.value;
    const selected=Array.from(document.querySelectorAll<HTMLInputElement>('.smart input:checked')).map(el=>el.value);
    if(action==='mark'&&!selected.length){warning='Zaznacz trudne tematy albo wybierz krótką diagnozę.';refresh();return;}
    c.grade=grade;c.last='';c.mock='';c.mockDay='';c.correction=action!=='positive';
    if(action==='mark')for(const id of selected)c.skills[id]={step:0,missed:true};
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
    start(chapter.id,{mode,topics,n:mode==='learn'?3:mode==='verify'?2:topics.length,title:titles[mode],back,
      finish(answers){
        const fresh=load();
        const state=fresh.chapters[chapter.id]??={skills:{}};
        updateChapter(state,mode,answers);
        save(fresh);
      }});
    return;
  }
  refresh();
  document.querySelector('.smart')?.scrollIntoView({block:'start'});
}
function button(a:string,label:string,v='',cls='soft'){
  return <button className={cls} data-act={'smart-'+a} data-v={v}>{label}</button>;
}
export function SmartMath(){
  const {data,c,chapter,skills,ids,next,exam,exams}=context();
  const current=skills.find(s=>s.id===next.topics[0])!;
  const checked=skills.filter(s=>c.skills[s.id]?.due).length;
  const due=skills.filter(s=>priority(c.skills[s.id])===1).length;
  const date=exam?.date;
  const left=date?daysTo(date):Infinity;
  const mockNow=left===1 && c.mockDay!==todayYmd() && next.mode!=='learn';
  const review=skills.filter(s=>c.skills[s.id]?.due).sort((a,b)=>c.skills[a.id].due!.localeCompare(c.skills[b.id].due!))[0];
  const finished=checked===ids.length && !due && !mockNow;
  const step=mockNow?'mock':next.mode;
  const line=finished?'Cały dział sprawdzony!':step==='scan'?'Zacznij od krótkiej diagnozy':step==='mock'?'Sprawdź cały dział':current.name;
  return <section className="subj-panel smart" aria-label="Uczymy się inteligentnie">
    <div className="subj-panel-h"><h2>Uczymy się inteligentnie</h2>{view!=='closed'&&button('closed','Zwiń','','ghost')}</div>
    {warning&&<p role="alert">{warning}</p>}
    {view==='closed'?<button className="sm-hero" data-act={data.current?'smart-plan':'smart-list'}>
      <svg viewBox="0 0 76 76" width="70" height="70" aria-hidden="true"><circle cx="38" cy="38" r="36" fill="#ffffff20"/><g transform="rotate(-10 38 38)"><rect x="14" y="12" width="46" height="52" rx="11" fill="#effaff"/><path d="M22 28h13m-6-7v14m10-7h13M23 44l10 10m0-10L23 54m16-8h13m-13 6h13" stroke="#304baa" strokeWidth="4" strokeLinecap="round"/></g><path fill="#ffe371" d="M59 0l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/></svg>
      <span><b>Matematyka</b><small>{data.current?chapter.name+' · '+(due?'Powtórz dziś':titles[step]):'Wybierz dział i sprawdź, co już umiesz'}</small></span><b>›</b></button>:
    view==='list'?<><p>Matematyka · Wybierz dział</p><div className="sm-grid">{chapters.map((d,i)=>{
      const e=exams.find(x=>x.dz===d.id);
      return <button className="soft" key={d.id} data-act="smart-select" data-v={d.id}><span>{i+1}</span><b>{d.name}{e&&<small>Sprawdzian {shortDate(e.date)}</small>}</b></button>;
    })}</div></>:<>
    <div className="sm-head">{button('list','‹ Działy','','ghost')}<b>{chapter.name}</b></div>
    {view==='result'?<>
      <h3>Jak poszło w szkole?</h3>
      <label>Ocena <select id="smart-grade" defaultValue=""><option value="">Pomiń</option>{[1,2,3,4,5,6].map(n=><option key={n}>{n}</option>)}</select></label>
      <p>Zaznacz tematy, które sprawiły Ci trudność.</p>
      {skills.map(s=><label key={s.id}><input type="checkbox" value={s.id}/>{s.name}</label>)}
      {button('mark','Ułóż plan poprawy','','primary')}
      <p className="note-s">Znasz tylko ocenę? Sprawdźmy kilka tematów na początek.</p>
      {button('unknown','Rozwiąż 3 zadania')}{button('positive','Zapisz wynik bez poprawy')}{button('plan','Wróć bez zapisu','','ghost')}
    </>:view==='schedule'?<>
      <h3>{c.correction?'Kiedy piszesz poprawę?':'Kiedy piszesz sprawdzian?'}</h3>
      <label>Termin<input type="date" min={todayYmd()} id="smart-date"/></label>
      {button('date','Dodaj do planera','','primary')}{button('plan','Wróć','','ghost')}
    </>:<>
      {c.last&&<p role="status">{c.last}</p>}
      <div className="sm-focus">
        <small>{due&&step==='verify'?('Powtórka na dziś · '+due):'Twój kolejny krok'}</small><h3>{line}</h3>
        <p>{finished?'Kolejna powtórka '+shortDate(c.skills[review.id].due!)+'. Możesz już odpocząć albo rozwiązać próbny sprawdzian.':step==='scan'?'Po jednym zadaniu z wybranych tematów. Na tej podstawie dobierzemy ćwiczenia.':step==='learn'?'Zobacz rozwiązany przykład. Potem spróbuj z pomocą na trzech nowych zadaniach.':step==='verify'?'Rozwiąż dwa zadania bez pomocy. Wrócimy do tematu po przerwie.':'Po jednym zadaniu z każdego tematu, bez podpowiedzi.'}</p>
        {button(mockNow?'mock':'next',titles[step]+' →','','primary')}
      </div>
      <details className="sm-map"><summary>Mapa umiejętności · {checked}/{ids.length} <progress max={ids.length} value={checked}/></summary>
        <p className="note-s">Licznik pokazuje tematy sprawdzone samodzielnie. Wybierz temat, żeby zobaczyć przykład i poćwiczyć.</p>
        {skills.map(s=>{const p=c.skills[s.id],k=priority(p);return <div className="sm-item" key={s.id}>
          <button className="ghost" data-act="smart-learn" data-v={s.id}><span className={'sm-dot k'+k}/><span>{s.name}<small>{k===4?(p.step>1?'Utrwalone':'Samodzielnie')+' · powtórka '+shortDate(p.due!):names[k]}</small></span></button>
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
