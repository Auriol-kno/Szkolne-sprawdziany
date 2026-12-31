import {Atlas} from './atlas'
import {openSignal} from './signal';
import {names,report,key as signalKey,fresh} from './core/signal';
function SignalReport(){
  try{
    const s=JSON.parse(kv.getItem(signalKey)||'null')||fresh()
    return <div><strong>Misje · {s.best}/45</strong>{names.map((name,i)=><p key={name}>{report(s,i)}</p>)}</div>
  }catch{return <p>Nie można odczytać statystyk.</p>}
}
import {SUBJECTS} from '../content/index';
import {dailyTime,limitKey,gameClock} from './core/playTime';
import {openChrono} from './chronoFrame';
import { useRef, useState } from 'react';
import { cloud, isViewer, syncOn } from './syncUI';
import { kv } from './infra/storage';
import { archiveGame, games, previewGame, type Other } from './core/parentGames';
import { STORE_KEY } from './core/sync';
import { S } from './core/store';
import { FLAGAMI_CONFIG, FLAGAMI_DEFAULT, type FlagamiConfig } from './core/flagami';

export function ParentConfirm({ commit, label, cancel }: { commit: () => void; label: string; cancel: () => void }) {
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const email = useRef<HTMLInputElement | null>(null), pass = useRef<HTMLInputElement | null>(null);
  const pending = useRef(false);
  async function submit() {
    if (pending.current || !pass.current || !email.current) return;
    const field = pass.current;
    pending.current = true; setBusy(true); setMsg('');
    try {
      const result = cloud.verifyParent(email.current.value, field.value);
      field.value = '';
      if (!await result) throw Error();
      if (pass.current !== field || !field.isConnected) return;
      try { commit(); }
      catch { setMsg('Nie zapisano zmian. Sprawdź wolne miejsce i otwórz ponownie podgląd.'); }
    } catch { setMsg('Nie potwierdzono konta rodzica tej rodziny. Sprawdź dane i połączenie.'); }
    finally { pending.current = false; setBusy(false); }
  }
  return <div className="parent-confirm">
    {!syncOn() || isViewer() ? <p>Ta czynność wymaga połączenia z rodziną i dostępu do zapisu. Sprawdź konto w Ustawieniach.</p> : <>
      <p>Potwierdź hasłem rodzica. Wymagany jest internet. Serwer konta: {cloud.server.url}</p>
      <label>E-mail rodzica<input ref={email} type="email" autoComplete="off" disabled={busy} defaultValue={cloud.session?.anon ? '' : cloud.session?.email || ''} /></label>
      <label>Hasło rodzica<input ref={pass} type="password" autoComplete="off" disabled={busy} /></label>
      <button type="button" className="primary" disabled={busy} onClick={submit}>{busy ? 'Sprawdzam…' : label}</button>
      <p role="alert">{msg}</p>
    </>}
    <button className="ghost" onClick={cancel}>Anuluj</button>
  </div>;
}

export function OtherGames() {
  const [state, set] = useState<{ game: Other; preview: ReturnType<typeof previewGame>; op: string } | null>(null);
  const [msg, message] = useState('');
  function open(game: Other) {
    set(null); message('');
    try { set({ game, preview: previewGame(kv, game), op: crypto.randomUUID() }); }
    catch { message('Nie można odczytać wyników. Zachowano zapis.'); }
  }
  function commit() {
    if (!state?.preview) return;
    const { game, preview, op } = state;
    if (preview.key === STORE_KEY && JSON.stringify(S.games) !== JSON.stringify(JSON.parse(preview.raw).games)) throw Error();
    if (!archiveGame(kv, game, preview, op)) throw Error();
    if (preview.key === STORE_KEY) Object.assign(S, preview.next);
    set(null); message(games[game] + ' – wyniki przeniesione do archiwum.');
  }
  return <section className="gr-card"><h3>Reset pozostałych gier</h3>
    <p>Wybierz grę, aby zobaczyć skutki. Archiwum przechowuje 30 ostatnich resetów tych gier.</p>
    <div className="gr-chips">{(Object.keys(games) as Other[]).map(g => <button className="soft" key={g} onClick={() => open(g)}>{games[g]}</button>)}</div>
    <p role="status">{msg}</p>
    {state && <div><h4>{games[state.game]}</h4>{state.preview ? <><p>{state.preview.text}</p>
      <ParentConfirm key={state.op} label="Zarchiwizuj i wyzeruj wyniki" cancel={() => set(null)} commit={commit} /></> : <p>Brak wyników do wyzerowania.</p>}</div>}
  </section>;
}

const choices=[
  ['chrono','CHRONO'],['signal','SIGNAL'],['gramma','GRAMMA · zadania'],['kurier','Kurier · rzeczownik'],
  ['lab','Math Lab'],['adventure','Math Adventure'],['stars','Konstelacja wiedzy'],['flagami','Flagami'],
  ...SUBJECTS.flatMap(s=>s.dzialy.flatMap(d=>(d.games||[]).map(g=>[gameClock(s.id,d.id,g.id),s.name+' · '+d.name+' · '+g.name])))
]
export function ChronoParent(){
  const [preview,setPreview]=useState(false)
  const [id,choose]=useState('chrono')
  let used='Brak odczytu'
  try{const sec=Math.floor(dailyTime(id).used/1000);used=Math.floor(sec/60)+' min '+sec%60+' s'}catch{}
  const [minutes,setMinutes]=useState(()=>kv.getItem('chrono-minutes')??'');
  const [action,ask]=useState<'limit'|'test'|null>(null);
  const [msg,report]=useState('');
  if(preview)return <Atlas parent back={()=>setPreview(false)}/>
  const valid=minutes===''||/^\d{1,4}$/.test(minutes)&&Number(minutes)<=1440;
  return <section className="gr-card parent-confirm">
    <h3>Czas gry na tym urządzeniu</h3>
    <label>Wybierz grę<select disabled={!!action} value={id} onChange={(e:{target:HTMLSelectElement})=>{
      const next=e.target.value;choose(next);setMinutes(kv.getItem(limitKey(next))??'');report('')
    }}>{choices.map(([value,name])=><option key={value} value={value}>{name}</option>)}</select></label>
    <strong>Dzisiaj · {used}</strong>
    <p>Limit na tym urządzeniu odnawia się o północy. Czas liczy się na pierwszym planie. W CHRONO i SIGNAL pauza zatrzymuje licznik. W Math Adventure obowiązują też limity poszczególnych gier. Wpisz 0, by zablokować grę, lub zostaw puste pole, by usunąć limit.</p>
    {id==='signal'&&<SignalReport/>}
    <label>Minuty dziennie<input type="text" inputMode="numeric" placeholder="Bez limitu" value={minutes} disabled={!!action} onChange={(e:{target:HTMLInputElement})=>{setMinutes(e.target.value);report('')}} /></label>
    {!valid&&<p>Wpisz liczbę całkowitą od 0 do 1440.</p>}
    {!action?<><button className="soft" disabled={!valid} onClick={()=>ask('limit')}>Ustaw limit</button>
    {id!=='flagami'&&<button className="soft" onClick={()=>ask('test')}>{id==='stars'?'Konstelacja':id==='signal'?'SIGNAL':'CHRONO'} · sprawdź plansze bez zapisu</button>}</>:
    <ParentConfirm label={action==='test'?'Otwórz tryb rodzica':'Zatwierdź limit'} cancel={()=>ask(null)} commit={()=>{
      if(action==='test'){if(id==='stars')setPreview(true);else if(id==='signal')openSignal(true);else openChrono(true)}
      else {
        if(minutes==='')kv.removeItem(limitKey(id));
        else kv.setItem(limitKey(id),String(Number(minutes)));
        report(minutes===''?'Usunięto limit.':'Zapisano limit · '+Number(minutes)+' min dziennie.');
      }
      ask(null)
    }}/>}
    <span role="status">{msg}</span>
  </section>
}

const AERO=['Początkujący','Spokojny','Uważny','Bystry','Mistrz']
const AERO_INFO=['Prawie nic nie pamięta i często się myli.','Pamięta pojedyncze karty, zostawia dużo szans.','Pamięta kilka kart, odpowiada raz dobrze, raz źle.','Pamięta wiele kart i zwykle zna odpowiedzi.','Pamięta prawie wszystko. Wyzwanie dla dorosłych.']
const PACE=['Bardzo wolno','Wolno','Średnio','Szybko','Bardzo szybko']
const PACE_INFO=['Trudność nie rośnie. Następny etap po 3 zaliczonych rundach.','Trudność rośnie powoli. Następny etap po 2 zaliczonych rundach, czyli po poznaniu wszystkich krajów.','Trudność rośnie umiarkowanie. Następny etap po 2 zaliczonych rundach.','Trudność rośnie szybko. Następny etap po 1 zaliczonej rundzie.','Pełna trudność na końcu trasy. Następny etap po 1 zaliczonej rundzie.']
const readFlagami=():FlagamiConfig=>{try{const c=JSON.parse(kv.getItem(FLAGAMI_CONFIG)||'null');return c?.v===1?{...FLAGAMI_DEFAULT,...c}:FLAGAMI_DEFAULT}catch{return FLAGAMI_DEFAULT}}
export function FlagamiParent(){
  const [c,set]=useState(readFlagami)
  const [action,ask]=useState<'save'|Other|null>(null)
  const [reset,prepare]=useState<{preview:NonNullable<ReturnType<typeof previewGame>>;op:string}|null>(null)
  const [msg,report]=useState('')
  const now=readFlagami(),changed=(['ai','pace','time'] as const).some(k=>c[k]!==now[k])
  const slide=(k:'ai'|'pace'|'time',label:string,value:string,info:string)=><label className="fl-slide"><span>{label}<b>{value}</b></span>
    <input type="range" min="1" max="5" step="1" value={c[k]} disabled={!!action} aria-valuetext={value} onChange={(e:{target:HTMLInputElement})=>{set({...c,[k]:Number(e.target.value)});report('')}}/><small>{info}</small></label>
  function open(game:'flagami'|'flagamiRank'){
    report('')
    try{const preview=previewGame(kv,game);if(!preview){report(game==='flagami'?'Gra jest już na początku.':'Ranking jest pusty.');return}prepare({preview,op:crypto.randomUUID()});ask(game)}
    catch{report('Nie można odczytać zapisu gry. Niczego nie zmieniono.')}
  }
  return <section className="gr-card parent-confirm fl-parent">
    <h3>Flagami · poziom gry</h3>
    <p>Zmiany działają od następnej rundy na wszystkich urządzeniach rodziny. Limit czasu gry ustawisz powyżej.</p>
    {slide('ai','Przeciwnik Aero',AERO[c.ai-1],AERO_INFO[c.ai-1])}
    {slide('pace','Tempo postępu',PACE[c.pace-1],PACE_INFO[c.pace-1])}
    {slide('time','Czas na odpowiedź',[20,30,40,50,60][c.time-1]+' s','Na pierwszym etapie. Przy szybszym tempie na dalszych etapach jest go trochę mniej.')}
    {!action&&<><button className="primary" disabled={!changed} onClick={()=>ask('save')}>Zapisz ustawienia</button>
      <div className="fl-resets"><button className="soft" onClick={()=>open('flagami')}>Zacznij grę od nowa</button><button className="soft" onClick={()=>open('flagamiRank')}>Wyczyść ranking</button></div></>}
    {action==='save'&&<ParentConfirm label="Zapisz ustawienia" cancel={()=>ask(null)} commit={()=>{kv.setItem(FLAGAMI_CONFIG,JSON.stringify({...c,t:Date.now()}));ask(null);report('Zapisano. Nowe ustawienia zadziałają od następnej rundy.')}}/>}
    {action&&action!=='save'&&reset&&<><p>{reset.preview.text}</p><ParentConfirm key={reset.op} label={action==='flagami'?'Zacznij od nowa':'Wyczyść ranking'} cancel={()=>ask(null)} commit={()=>{
      if(!archiveGame(kv,action,reset.preview,reset.op))throw Error()
      ask(null);report(action==='flagami'?'Gra zaczyna się od nowa. Poprzedni zapis jest w archiwum.':'Ranking wyczyszczony. Kopia jest w archiwum.')}}/></>}
    <span role="status">{msg}</span>
  </section>
}
