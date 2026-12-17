import {ui,t as tr} from './i18n';
import {Atlas} from './atlas'
import {openSignal} from './signal';
import {names,report,key as signalKey,fresh} from './core/signal';
function SignalReport(){
  try{
    const s=JSON.parse(kv.getItem(signalKey)||'null')||fresh()
    return <div><strong>{ui("Misje ·")} {s.best}/45</strong>{names.map((name,i)=><p key={name}>{report(s,i)}</p>)}</div>
  }catch{return <p>{ui("Nie można odczytać statystyk.")}</p>}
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
    } catch { setMsg(tr('Nie potwierdzono konta rodzica tej rodziny. Sprawdź dane i połączenie.','Could not verify the parent account. Check your details and connection.')); }
    finally { pending.current = false; setBusy(false); }
  }
  return <div className="parent-confirm">
    {!syncOn() || isViewer() ? <p>{ui("Ta czynność wymaga połączenia z rodziną i dostępu do zapisu. Sprawdź konto w Ustawieniach.")}</p> : <>
      <p>{tr("Potwierdź hasłem rodzica. Wymagany jest internet. Serwer konta: ","Enter the parent password. An internet connection is required. Account server: ")}{cloud.server.url}</p>
      <label>{ui("E-mail rodzica")}<input ref={email} type="email" autoComplete="off" disabled={busy} defaultValue={cloud.session?.anon ? '' : cloud.session?.email || ''} /></label>
      <label>{ui("Hasło rodzica")}<input ref={pass} type="password" autoComplete="off" disabled={busy} /></label>
      <button type="button" className="primary" disabled={busy} onClick={submit}>{busy ? tr('Sprawdzam…','Checking…') : label}</button>
      <p role="alert">{msg}</p>
    </>}
    <button className="ghost" onClick={cancel}>{ui("Anuluj")}</button>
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
  return <section className="gr-card"><h3>{ui("Reset pozostałych gier")}</h3>
    <p>{ui("Wybierz grę, aby zobaczyć skutki. Archiwum przechowuje 30 ostatnich resetów tych gier.")}</p>
    <div className="gr-chips">{(Object.keys(games) as Other[]).map(g => <button className="soft" key={g} onClick={() => open(g)}>{games[g]}</button>)}</div>
    <p role="status">{msg}</p>
    {state && <div><h4>{games[state.game]}</h4>{state.preview ? <><p>{state.preview.text}</p>
      <ParentConfirm key={state.op} label="Zarchiwizuj i wyzeruj wyniki" cancel={() => set(null)} commit={commit} /></> : <p>{ui("Brak wyników do wyzerowania.")}</p>}</div>}
  </section>;
}

const choices=[
  ['chrono','CHRONO'],['signal','SIGNAL'],['gramma','GRAMMA · zadania'],['kurier','Kurier · rzeczownik'],
  ['lab','Math Lab'],['adventure','Math Adventure'],['stars','Konstelacja wiedzy'],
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
    <h3>{ui("Czas gry na tym urządzeniu")}</h3>
    <label>{ui("Wybierz grę")}<select disabled={!!action} value={id} onChange={(e:{target:HTMLSelectElement})=>{
      const next=e.target.value;choose(next);setMinutes(kv.getItem(limitKey(next))??'');report('')
    }}>{choices.map(([value,name])=><option key={value} value={value}>{name}</option>)}</select></label>
    <strong>{tr('Dzisiaj','Today')} · {used}</strong>
    <p>{ui("Limit na tym urządzeniu odnawia się o północy. Czas liczy się na pierwszym planie. W CHRONO i SIGNAL pauza zatrzymuje licznik. W Math Adventure obowiązują też limity poszczególnych gier. Wpisz 0, by zablokować grę, lub zostaw puste pole, by usunąć limit.")}</p>
    {id==='signal'&&<SignalReport/>}
    <label>{ui("Minuty dziennie")}<input type="text" inputMode="numeric" placeholder={ui("Bez limitu")} value={minutes} disabled={!!action} onChange={(e:{target:HTMLInputElement})=>{setMinutes(e.target.value);report('')}} /></label>
    {!valid&&<p>{ui("Wpisz liczbę całkowitą od 0 do 1440.")}</p>}
    {!action?<><button className="soft" disabled={!valid} onClick={()=>ask('limit')}>{ui("Ustaw limit")}</button>
    <button className="soft" onClick={()=>ask('test')}>{id==='stars'?'Konstelacja':id==='signal'?'SIGNAL':'CHRONO'} · {tr("sprawdź plansze bez zapisu","preview levels without saving")}</button></>:
    <ParentConfirm label={action==='test'?tr('Otwórz tryb rodzica','Open parent mode'):tr('Zatwierdź limit','Confirm limit')} cancel={()=>ask(null)} commit={()=>{
      if(action==='test'){if(id==='stars')setPreview(true);else if(id==='signal')openSignal(true);else openChrono(true)}
      else {
        if(minutes==='')kv.removeItem(limitKey(id));
        else kv.setItem(limitKey(id),String(Number(minutes)));
        report(minutes===''?tr('Usunięto limit.','Limit removed.'):tr('Zapisano limit · ','Limit saved · ')+Number(minutes)+tr(' min dziennie.',' min per day.'));
      }
      ask(null)
    }}/>}
    <span role="status">{msg}</span>
  </section>
}
