import {ui} from './i18n';
/* „Math Lab” (dawniej „Obwód ×”) – widok gry (React). Logika: src/core/obwod.ts. Style: .obw* w app.css.
   Ekrany: menu (obwody i poziomy) → gra (60 s) → wynik (gwiazdki, ksywka na tablicy rekordów); ukryte menu
   „Tryb serwisowy” (5 stuknięć w chip w nagłówku): cała tabliczka 10 × 10 – co opanowane, co jeszcze nie. */
import { useEffect, useRef, useState } from 'react';
import { WS, WLEVELS, type Ws, type WLvl } from './core/warsztat';
import { Bolt, WsPlay } from './warsztat';
import { logHist } from './core/history';
import { sup, CIRCS, LEVELS, REACTOR, ROUND_MS, addRecord, answer, cleanNick, fromBits, gateOut, hintOf, load, lvlById, mastery, newRun, nextTask, rankOf, recordTask, save, starsOf, takeHint, toBits, turboOn, unlocked, volt, weakPairs,
  logPlay, type Circ, type Gate, type Lvl, type ObwSave, type Run, type Task } from './core/obwod';

const ymd = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fmt = (n: number) => n.toLocaleString('pl-PL');
const pl = (n: number, a: string, b: string, c: string) => n === 1 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? b : c;
const clock = (ms: number) => { const t = Math.ceil(ms / 1000); return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
const binLabel = (k: string) => { const m = /^(b2d|d2b)-(\d+)$/.exec(k); if (!m) return k; const n = +m[2]; return `${m[1] === 'b2d' ? '0/1 → liczba' : 'liczba → 0/1'}, ${n} ${pl(n, 'bit', 'bity', 'bitów')}`; };

/** chip – logo gry; 5 szybkich stuknięć otwiera tryb serwisowy */
const Chip = ({ size = 34 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true"><rect x="16" y="16" width="32" height="32" rx="4" fill="#05010D" stroke="currentColor" strokeWidth="3" /><path d="M24 6v10M32 6v10M40 6v10M24 48v10M32 48v10M40 48v10M6 24h10M6 32h10M6 40h10M48 24h10M48 32h10M48 40h10" stroke="currentColor" strokeWidth="3" /><text x="32" y="39" textAnchor="middle" fontSize="17" fontWeight="700" fill="#FFE500" fontFamily="ui-monospace, monospace">×</text></svg>;

/* ---------- bramki: symbole (ANSI) ---------- */
function GateShape({ g, x, y }: { g: Gate; x: number; y: number }) {
  const bubble = (cx: number) => <circle cx={x + cx} cy={y + 30} r="5" fill="#05010D" stroke="#FF2BD6" strokeWidth="3" />;
  const body = g === 'AND' || g === 'NAND' ? <path d={`M${x} ${y} H${x + 30} A30 30 0 0 1 ${x + 30} ${y + 60} H${x} Z`} />
    : g === 'NOT' ? <path d={`M${x} ${y + 4} L${x + 50} ${y + 30} L${x} ${y + 56} Z`} />
    : <path d={`M${x} ${y} Q${x + 18} ${y + 30} ${x} ${y + 60} Q${x + 45} ${y + 60} ${x + 64} ${y + 30} Q${x + 45} ${y} ${x} ${y} Z`} />;
  return <g fill="#1E0F3D" stroke="#FF2BD6" strokeWidth="3">{body}
    {g === 'XOR' ? <path d={`M${x - 8} ${y} Q${x + 10} ${y + 30} ${x - 8} ${y + 60}`} fill="none" /> : null}
    {g === 'NAND' ? bubble(66) : g === 'NOR' ? bubble(70) : g === 'NOT' ? bubble(55) : null}
    <text x={x + (g === 'NOT' ? 18 : 26)} y={y + 35} fill="#FFFFFF" stroke="none" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="ui-monospace, monospace">{g}</text></g>;
}
const Led = ({ x, y, v, label }: { x: number; y: number; v: number | null; label?: string }) => <g>
  <circle cx={x} cy={y} r="12" fill={v == null ? '#1E0F3D' : v ? '#7CFF4F' : '#05010D'} stroke={v == null ? '#FFE500' : v ? '#7CFF4F' : '#3D2470'} strokeWidth="3" />
  <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={v ? '#0B1F00' : v == null ? '#FFE500' : '#C9B8FF'} fontFamily="ui-monospace, monospace">{v == null ? '?' : v}</text>
  {label ? <text x={x} y={y - 18} textAnchor="middle" fontSize="13" fontWeight="800" style={{ fill: 'var(--o-mut)' }} fontFamily="ui-monospace, monospace">{label}</text> : null}</g>;
function GateSvg({ t }: { t: Extract<Task, { k: 'gate' }> }) {
  const two = t.g !== 'NOT';
  if (t.g2) {
    return <svg viewBox="0 0 340 170" width="100%" role="img" aria-label={`Układ: A=${t.ins[0]}, B=${t.ins[1]} do bramki ${t.g}, jej wynik i C=${t.ins[2]} do bramki ${t.g2}. Ile jest na wyjściu?`}>
      <g style={{ stroke: 'var(--o-cy)' }} strokeWidth="3" fill="none"><path d="M30 45 H95 M30 85 H95 M159 65 H200 V75 H215 M30 140 H200 V115 H215 M279 95 H306" /></g>
      <Led x={22} y={45} v={t.ins[0]} label="A" /><Led x={22} y={85} v={t.ins[1]} label="B" /><Led x={22} y={140} v={t.ins[2]} label="C" />
      <GateShape g={t.g} x={95} y={35} /><GateShape g={t.g2} x={215} y={65} />
      <Led x={318} y={95} v={null} label="WY" /></svg>;
  }
  return <svg viewBox="0 0 300 120" width="100%" role="img" aria-label={two ? `Bramka ${t.g}: A=${t.ins[0]}, B=${t.ins[1]}. Ile jest na wyjściu?` : `Bramka NOT: A=${t.ins[0]}. Ile jest na wyjściu?`}>
    <g style={{ stroke: 'var(--o-cy)' }} strokeWidth="3" fill="none">{two ? <path d="M34 40 H110 M34 80 H110" /> : <path d="M34 60 H110" />}<path d={`M${t.g === 'NOT' ? 170 : t.g === 'NAND' || t.g === 'NOR' ? 186 : 176} 60 H262`} /></g>
    {two ? <><Led x={22} y={40} v={t.ins[0]} label="A" /><Led x={22} y={80} v={t.ins[1]} label="B" /></> : <Led x={22} y={60} v={t.ins[0]} label="A" />}
    <GateShape g={t.g} x={110} y={30} /><Led x={276} y={60} v={null} label="WY" /></svg>;
}

/* ---------- widok ---------- */
type Scr = 'home' | 'levels' | 'play' | 'end' | 'serwis' | 'wlv' | 'wplay' | 'wend';
/** systemowy „Wstecz” (przycisk w aplikacji, Android): cofa o jeden ekran gry; false = jesteśmy na wyborze obwodu */
let BACK: (() => boolean) | null = null;
export const obwBack = () => BACK ? BACK() : false;
const ICON: Record<Circ, string> = { mul: '×', pow: 'x²', gate: '&', bin: '01' };

/** otwarcie od razu konkretnej gry (z zestawienia „najwięcej punktów / ostatnio grane”) */
let OPEN: { c?: Circ; w?: Ws } | null = null;
export const obwOpen = (x: { c?: Circ; w?: Ws } | null) => { OPEN = x; };
export function Obwod() {
  const [open0] = useState(() => { const o = OPEN; OPEN = null; return o; });
  const [s, setS] = useState<ObwSave>(() => load());
  const [scr, setScr] = useState<Scr>(open0?.c ? 'levels' : open0?.w ? 'wlv' : 'home');
  const [circ, setCirc] = useState<Circ>(open0?.c || 'mul');
  const [lvl, setLvl] = useState<Lvl | 'fix'>(LEVELS[0]);
  const [task, setTask] = useState<Task | null>(null);
  const [inp, setInp] = useState('');
  const [bits, setBits] = useState<number[]>([]);
  const [hint, setHint] = useState(false);
  const [msg, setMsg] = useState<{ t: string; ok: boolean } | null>(null);
  const [now, setNow] = useState(Date.now());
  const [nick, setNick] = useState('');
  const [saved, setSaved] = useState(-1);
  const [ws, setWs] = useState<Ws>(open0?.w || 'gear');
  const [wl, setWl] = useState<WLvl>(WLEVELS[0]);
  const [wres, setWres] = useState<{ st: number; info: string; best: boolean }>({ st: 0, info: '', best: false });
  const run = useRef<Run | null>(null);
  const taps = useRef<number[]>([]);
  const done = useRef(false);
  const persist = (n: ObwSave) => { save(n); setS({ ...n }); };
  const to = (x: Scr) => { if (x !== 'play' && x !== 'end') run.current = null; setScr(x); scrollTo(0, 0); };
  BACK = () => { if (scr === 'home') return false; to(scr === 'play' || scr === 'end' ? (lvl === 'fix' ? 'serwis' : 'levels') : scr === 'wplay' || scr === 'wend' ? 'wlv' : 'home'); return true; };
  useEffect(() => () => { BACK = null; document.body.classList.remove('obw-lock'); }, []);
  useEffect(() => { document.body.classList.toggle('obw-lock', scr === 'play' || scr === 'wplay'); }, [scr]);

  const chipTap = () => { const t = Date.now(); taps.current = [...taps.current.filter(x => t - x < 2500), t]; if (taps.current.length >= 5) { taps.current = []; to('serwis'); } };
  const fresh = (l: Lvl | 'fix', prev?: Task) => { const t = nextTask(l, s, Math.random, prev); setTask(t); setInp(''); setHint(false); setBits(t.k === 'd2b' ? Array(t.bits).fill(0) : []); };
  const start = (l: Lvl | 'fix') => { done.current = false; setLvl(l); run.current = newRun(l === 'fix' ? 'fix' : l.id, Date.now()); setMsg(null); setSaved(-1); setNick(s.nick || ''); fresh(l); setNow(Date.now()); setScr('play'); };
  const finish = () => {
    const r = run.current; if (!r || done.current) return; done.current = true; const n = { ...s, stars: { ...s.stars }, best: { ...s.best } };
    if (lvl !== 'fix') { const st = starsOf(lvl, r.ok); n.stars[lvl.id] = Math.max(n.stars[lvl.id] || 0, st); n.best[lvl.id] = Math.max(n.best[lvl.id] || 0, r.score); }
    logPlay(n, lvl === 'fix' ? 'mul' : lvl.c, r.score); logHist('game', `Math Lab · ${lvl === 'fix' ? 'Naprawa diod' : `${CIRCS.find(c => c.id === lvl.c)!.name}, ${lvl.challenge ? 'CHALLENGE' : 'poziom ' + lvl.n}`} – ${r.score} pkt`); persist(n); setScr('end'); scrollTo(0, 0);
  };
  useEffect(() => {
    if (scr !== 'play') return;
    const id = setInterval(() => { const t = Date.now(); setNow(t); if (run.current && t >= run.current.end) { clearInterval(id); finish(); } }, 100);
    return () => clearInterval(id);
  });
  const submit = (val: number) => {
    const r = run.current; if (!r || !task) return; const t = Date.now();
    const ok = val === task.ans; const pts = answer(r, ok, t);
    const st = { ...s, pairs: { ...s.pairs }, gates: { ...s.gates }, bin: { ...s.bin }, pw: { ...s.pw } }; recordTask(st, task, ok); persist(st);
    setMsg(ok ? { t: `+${pts}${turboOn(r, t) ? ' TURBO' : ''}`, ok } : { t: `Zwarcie! ${say(task)} · −3 s`, ok });
    if (!ok) { try { navigator.vibrate?.(80); } catch { /* */ } }
    fresh(lvl, task);
  };
  const ok = () => { if (!task) return; if (task.k === 'd2b') submit(fromBits(bits)); else if (inp !== '') submit(+inp); };
  const key = (k: string) => { if (k === '⌫') setInp(v => v.slice(0, -1)); else setInp(v => (v + k).replace(/^0+(?=\d)/, '').slice(0, 3)); };
  useEffect(() => {
    if (scr !== 'play') return;
    const h = (e: KeyboardEvent) => {
      if (!task || (e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (task.k === 'gate') { if (e.key === '0' || e.key === '1') { e.preventDefault(); submit(+e.key); } return; }
      if (/^\d$/.test(e.key) && task.k !== 'd2b') { e.preventDefault(); key(e.key); } else if (e.key === 'Backspace') { e.preventDefault(); key('⌫'); } else if (e.key === 'Enter') { e.preventDefault(); ok(); }
    };
    document.addEventListener('keydown', h); return () => document.removeEventListener('keydown', h);
  });

  const r = run.current, left = r ? Math.max(0, r.end - now) : ROUND_MS, turbo = r ? turboOn(r, now) : false;
  const C = CIRCS.find(c => c.id === circ)!;
  const head = (title: string, back?: [string, Scr]) => <div className="obw-head">
    {back ? <button className="obw-back" onClick={() => to(back[1])}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>{back[0]}</button> : null}
    <b>{title}</b><button className="obw-chip" onClick={chipTap} aria-label="Math Lab"><Chip size={30} /></button></div>;

  if (scr === 'serwis') return <div className="obw">{head('TRYB SERWISOWY', ['Math Lab', 'home'])}<Serwis s={s} onFix={() => start('fix')} /></div>;

  if (scr === 'play' && r && task) {
    const L = lvl === 'fix' ? null : lvl;
    return <div className={'obw obw-play' + (turbo ? ' turbo' : '')} role="dialog" aria-label={ui("Gra Math Lab")}>
      {head(L ? (L.challenge ? `CHALLENGE · ${CIRCS.find(c => c.id === L.c)!.short}` : `LVL ${L.n} · ${L.name}`) : 'NAPRAWA DIOD', [L ? 'Poziomy' : 'Serwis', L ? 'levels' : 'serwis'])}
      <div className="obw-hud">
        <div><small>{ui("CZAS")}</small><b className={left < 10000 ? 'low' : ''}>{clock(left)}</b></div>
        <div><small>{ui("ENERGIA")}</small><b className="lime">{fmt(r.score)}</b></div>
        <div className="volt"><small>{ui("NAPIĘCIE")}</small><b>{`×${volt(r.streak)}`}</b></div></div>
      <div className="obw-leds" role="img" aria-label={turbo ? 'TURBO – punkty ×2' : `Reaktor ${r.reactor} z ${REACTOR}`}>{Array.from({ length: REACTOR }, (_, i) => <span key={i} className={turbo ? 'on t' : i < r.reactor ? 'on' : ''} />)}</div>
      <div className={'obw-task' + (msg ? (msg.ok ? ' ok' : ' bad') : '')} key={r.ok + r.bad}>
        <TaskView t={task} inp={inp} bits={bits} setBits={setBits} />
        {hint ? <div className="obw-hint"><b>{ui("SKANER")}</b><span>{hintOf(task)}</span>{task.k === 'mul' ? <Dots a={task.a} b={task.b} /> : null}</div> : null}</div>
      <div className="obw-mid"><p className={'obw-msg' + (msg && !msg.ok ? ' bad' : '')} role="status">{msg ? msg.t : turbo ? 'TURBO! Punkty ×2' : `Reaktor ${r.reactor}/${REACTOR}`}</p>
        {hint ? null : <button className="obw-scan" onClick={() => { takeHint(r); setHint(true); }}>{ui("🔍 Skaner")}</button>}</div>
      {task.k === 'gate' ? <div className="obw-bin2"><button onClick={() => submit(0)} aria-label={ui("Wyjście 0")}>0</button><button onClick={() => submit(1)} aria-label={ui("Wyjście 1")}>1</button></div>
        : task.k === 'd2b' ? <div className="obw-keys one"><button className="go" onClick={ok} aria-label={ui("ZASIL – sprawdź odpowiedź")}><Bolt /><span>{ui("ZASIL")}</span></button></div>
        : <div className="obw-keys">{['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0'].map(k => <button key={k} onClick={() => key(k)} aria-label={k === '⌫' ? 'Usuń cyfrę' : k}>{k}</button>)}<button className="go" onClick={ok} aria-label={ui("ZASIL – sprawdź odpowiedź")}><Bolt /><span>{ui("ZASIL")}</span></button></div>}</div>;
  }

  if (scr === 'end' && r) {
    const L = lvl === 'fix' ? null : lvl, st = L ? starsOf(L, r.ok) : 0, ch = !!L?.challenge, rank = L && ch && saved < 0 ? rankOf(s, L.c, r.score) : -1;
    const lb = L ? s.lb[L.c] : [];
    return <div className="obw">{head('KONIEC CZASU!', [L ? 'Poziomy' : 'Serwis', L ? 'levels' : 'serwis'])}
      <div className="obw-score"><small>{ui("ENERGIA ZEBRANA")}</small><b>{fmt(r.score)}</b>
        <div className="obw-stats"><span><b>{r.ok}</b><small>{pl(r.ok, 'trafienie', 'trafienia', 'trafień')}</small></span><span><b>{`×${r.maxVolt}`}</b><small>{ui("napięcie")}</small></span><span><b>{r.turbos}</b><small>TURBO</small></span></div>
        {L && !ch ? <p className="obw-stars" aria-label={`${st} z 3 gwiazdek`}>{[0, 1, 2].map(i => <span key={i} className={i < st ? 'on' : ''}>★</span>)}</p> : null}
        {L && !ch && st < 3 ? <small>{`Następna gwiazdka: ${L.stars[Math.min(st, 2)]} trafień`}</small> : null}</div>
      {rank >= 0 ? <div className="obw-nick"><label htmlFor="obw-nick">{`${rank + 1}. miejsce na tablicy! Wpisz ksywkę (do 8 znaków)`}</label>
        <div className="row"><input id="obw-nick" maxLength={8} value={nick} onChange={(e: { target: HTMLInputElement }) => setNick(cleanNick(e.target.value))} placeholder={ui("KSYWKA")} autoComplete="off" autoCapitalize="characters" />
          <button className="go" onClick={() => { const n = { ...s, lb: { ...s.lb, [L!.c]: [...s.lb[L!.c]] } }; const i = addRecord(n, L!.c, nick, r.score, ymd()); persist(n); setSaved(i); }}>{ui("ZAPISZ")}</button></div></div> : null}
      {L && (ch || lb.length) ? <Top lb={lb} me={saved} title={`TOP 5 · ${CIRCS.find(c => c.id === L.c)!.name}`} /> : null}
      <div className="obw-row">{(() => { const nx = L && !ch ? LEVELS.find(x => x.c === L.c && x.n === L.n + 1) : null; const open = nx && unlocked(s, nx);
        return <><button className={open ? 'obw-back c' : 'go'} onClick={() => start(lvl)}>{ui("Jeszcze raz")}</button>{open ? <button className="go" onClick={() => start(nx!)}>{`Następny poziom: ${nx!.name} →`}</button> : null}</>; })()}</div>
      {L && !ch && !st ? <p className="obw-sub">{`Następny poziom otworzy się po pierwszej gwiazdce (${L.stars[0]} trafień).`}</p> : null}</div>;
  }

  const W = WS.find(w => w.id === ws)!;
  const wOpen = (l: WLvl) => l.n === 1 || (s.stars[WLEVELS.find(x => x.w === l.w && x.n === l.n - 1)!.id] || 0) >= 1;
  if (scr === 'wplay') return <div className="obw ws obw-play ws-full" role="dialog" aria-label={W.name}>{head(`${W.name.toUpperCase()} · ${wl.n}`, ['Poziomy', 'wlv'])}<p className="obw-sub">{`${wl.name} – ${wl.sub}`}</p>
    <WsPlay key={wl.id + now} l={wl} onDone={(st, info) => { const n = { ...s, stars: { ...s.stars } }; const best = st > (n.stars[wl.id] || 0); n.stars[wl.id] = Math.max(n.stars[wl.id] || 0, st); logPlay(n, wl.w, Math.round(st / 3 * 100)); logHist('game', `Math Lab · ${WS.find(w => w.id === wl.w)!.name}, poziom ${wl.n} – ${'★'.repeat(st) || '0★'}`); persist(n); setWres({ st, info, best }); setScr('wend'); scrollTo(0, 0); }} /></div>;
  if (scr === 'wend') { const nx = WLEVELS.find(x => x.w === wl.w && x.n === wl.n + 1);
    return <div className="obw ws">{head('POZIOM ZALICZONY!', ['Poziomy', 'wlv'])}
      <div className="obw-score"><small>{`${W.name} · ${wl.name}`}</small>
        <p className="obw-stars" aria-label={`${wres.st} z 3 gwiazdek`}>{[0, 1, 2].map(i => <span key={i} className={i < wres.st ? 'on' : ''}>★</span>)}</p>
        <p className="ws-info">{wres.info}</p>{wres.best ? <small>{ui("Nowy rekord poziomu!")}</small> : null}</div>
      <div className="obw-row"><button className="obw-back c" onClick={() => { setNow(Date.now()); setScr('wplay'); }}>{ui("Jeszcze raz")}</button>{nx ? <button className="go" onClick={() => { setWl(nx); setNow(Date.now()); setScr('wplay'); }}>{`Dalej: ${nx.name} →`}</button> : null}</div></div>; }
  if (scr === 'wlv') {
    const lv = WLEVELS.filter(l => l.w === ws);
    return <div className="obw ws">{head(W.name.toUpperCase(), ['Math Lab', 'home'])}<p className="obw-sub">{`${W.desc}. Bez limitu czasu – gwiazdki za dokładność${ws === 'robot' ? ' i krótki program' : ''}.`}</p>
      <div className="obw-lvls">{lv.map(l => { const open = wOpen(l), st = s.stars[l.id] || 0;
        return <button key={l.id} className="obw-lvl" disabled={!open} onClick={() => { setWl(l); setNow(Date.now()); setScr('wplay'); scrollTo(0, 0); }} aria-label={`Poziom ${l.n}: ${l.name}, ${l.sub}${open ? `, ${st} z 3 gwiazdek` : ', zablokowany'}`}>
          <small>{`LVL ${l.n} · ${open ? '★'.repeat(st) + '☆'.repeat(3 - st) : '🔒'}`}</small><b>{l.name}</b><span>{l.sub}</span></button>; })}</div></div>;
  }
  if (scr === 'levels') {
    const lv = LEVELS.filter(l => l.c === circ);
    return <div className="obw">{head(C.name.toUpperCase(), ['Math Lab', 'home'])}
      <p className="obw-sub">{circ === 'mul' ? 'Dobre odpowiedzi ładują reaktor. Pełny reaktor = 10 s TURBO z podwójnymi punktami. Co 3 trafienia z rzędu rośnie napięcie (mnożnik punktów).'
        : circ === 'pow' ? 'Potęga to mnożenie tej samej liczby: 5² = 5 × 5. Pierwiastek działa odwrotnie: √25 = 5, bo 5 × 5 = 25.'
        : circ === 'gate' ? 'Bramki logiczne liczą na zerach i jedynkach – tak działa każdy procesor. Sprawdź, co pojawi się na wyjściu: 0 czy 1.'
        : 'Komputer zapisuje liczby samymi zerami i jedynkami. Każda dioda ma swoją wagę: 1, 2, 4, 8, 16…'}</p>
      <div className="obw-lvls">{lv.map(l => { const open = unlocked(s, l), st = s.stars[l.id] || 0;
        return <button key={l.id} className={'obw-lvl' + (l.challenge ? ' ch' : '')} disabled={!open} onClick={() => start(l)} aria-label={`${l.challenge ? 'Challenge' : 'Poziom ' + l.n}: ${l.name}, ${l.sub}${open ? l.challenge ? '' : `, ${st} z 3 gwiazdek` : ', zablokowany'}`}>
          <small>{l.challenge ? '★ REKORDY' : `LVL ${l.n} · ${open ? '★'.repeat(st) + '☆'.repeat(3 - st) : '🔒'}`}</small><b>{l.name}</b><span>{l.sub}</span></button>; })}</div>
      <Top lb={s.lb[circ]} me={-1} title="TOP 5 · CHALLENGE" />
      <p className="obw-foot">{ui("Każdy poziom trwa 60 sekund. Następny otwiera się po pierwszej gwiazdce.")}</p></div>;
  }

  return <div className="obw">{head('MATH LAB')}
    <svg className="lab-core" viewBox="0 0 360 112" aria-hidden="true">
     <defs>
      <radialGradient id="labGlow"><stop stopColor="#15e9ff" stopOpacity=".55"/><stop offset="1" stopColor="#07122a" stopOpacity="0"/></radialGradient>
      <linearGradient id="labEdge" x2="1" y2="1"><stop stopColor="#a4ffff"/><stop offset=".5" stopColor="#14daff"/><stop offset="1" stopColor="#f569ff"/></linearGradient>
     </defs>
     <ellipse cx="180" cy="56" rx="170" ry="94" fill="url(#labGlow)"/>
     {[1,-1].map(d=><g key={d} transform={d===1?'':'translate(360 112) rotate(180)'}>
      {[-3,-2,-1,0,1,2,3].map(n=><g key={n} transform={'translate(0 '+(56+n*8)+')'} fill="none" stroke={n%2?'#34eaff':'#db8aff'}>
       <path d={'M144 0H'+(88+Math.abs(n)*11)+'l-24 '+n*9+'H0'} opacity=".4"/>
       <circle cx={64+Math.abs(n)*11} cy={n*9} r="2.7"/>
       <path className="lab-spark" d={'M0 '+n*9+'H'+(64+Math.abs(n)*11)+'l24 '+(-n*9)+'H144'} strokeWidth="2" style={{animationDelay:n*.47+'s'}}/>
      </g>)}
     </g>)}
     {[82,68,54].map(a=><rect key={a} x={180-a/2} y={56-a/2} width={a} height={a} rx="13" fill="#091936" stroke="url(#labEdge)" strokeWidth={a===68?3:1}/>)}
     <path d="M166 42l28 28m0-28l-28 28" stroke="url(#labEdge)" strokeWidth="8" strokeLinecap="round"/>
    </svg>
    <p className="obw-sub">{ui("Wybierz grę. Każda ma poziomy z gwiazdkami, a gry na czas także CHALLENGE z tablicą rekordów.")}</p>
    <div className="obw-circs">{CIRCS.map(c => { const lv = LEVELS.filter(l => l.c === c.id && !l.challenge), got = lv.reduce((a, l) => a + (s.stars[l.id] || 0), 0);
      return <button key={c.id} className={'obw-circ c-' + c.id} onClick={() => { setCirc(c.id); to('levels'); }} aria-label={`${c.name}: ${c.desc}. Gwiazdki ${got} z ${lv.length * 3}`}>
        <span className="obw-ci" aria-hidden="true">{ICON[c.id]}</span><span className="obw-ct"><b>{c.name}</b><span>{c.desc}</span><small>{`★ ${got}/${lv.length * 3}`}</small></span></button>; })}</div>
    <p className="obw-sec">{ui("WARSZTAT · bez limitu czasu")}</p>
    <div className="obw-circs">{WS.map(w => { const lv = WLEVELS.filter(l => l.w === w.id), got = lv.reduce((a, l) => a + (s.stars[l.id] || 0), 0);
      return <button key={w.id} className={'obw-circ ws-' + w.id} onClick={() => { setWs(w.id); to('wlv'); }} aria-label={`${w.name}: ${w.desc}. Gwiazdki ${got} z ${lv.length * 3}`}>
        <span className="obw-ci" aria-hidden="true">{w.icon}</span><span className="obw-ct"><b>{w.name}</b><span>{w.desc}</span><small>{`★ ${got}/${lv.length * 3}`}</small></span></button>; })}</div></div>;
}
function Top({ lb, me, title }: { lb: { n: string; p: number }[]; me: number; title: string }) {
  return <div className="obw-lb"><b>{title}</b>{lb.length ? lb.map((x, i) => <div key={i} className={i === me ? 'me' : ''}><span>{String(i + 1).padStart(2, '0')}</span><span>{x.n}</span><span>{fmt(x.p)}</span></div>) : <p className="obw-sub">{ui("Pusto – zagraj CHALLENGE i wpisz swoją ksywkę.")}</p>}</div>;
}
function say(t: Task): string {
  if (t.k === 'mul') return `${t.a} × ${t.b} = ${t.ans}`; if (t.k === 'div') return `${t.a} : ${t.b} = ${t.ans}`;
  if (t.k === 'pow') return `${t.a}${sup(t.e)} = ${t.ans}`; if (t.k === 'root') return `${t.n === 3 ? '∛' : '√'}${t.x} = ${t.ans}`;
  if (t.k === 'gate') return `wyjście = ${t.ans}`; return t.k === 'b2d' ? `${toBits(t.v, t.bits).join('')} = ${t.v}` : `${t.v} = ${toBits(t.v, t.bits).join('')}`;
}
function Dots({ a, b }: { a: number; b: number }) {
  return <div className="obw-dots" style={{ gridTemplateColumns: `repeat(${b}, 9px)` }} aria-hidden="true">{Array.from({ length: a * b }, (_, i) => <i key={i} />)}</div>;
}
function TaskView({ t, inp, bits, setBits }: { t: Task; inp: string; bits: number[]; setBits: (b: number[]) => void }) {
  if (t.k === 'mul' || t.k === 'div') return <div className="obw-eq"><span>{t.k === 'mul' ? `${t.a} × ${t.b} =` : `${t.a} : ${t.b} =`}</span><b aria-live="polite">{inp || '_'}</b></div>;
  if (t.k === 'pow') return <div className="obw-eq"><span>{t.a}<sup>{t.e}</sup>{' ='}</span><b aria-live="polite">{inp || '_'}</b></div>;
  if (t.k === 'root') return <div className="obw-eq"><span>{t.n === 3 ? '∛' : '√'}<span className="rad">{t.x}</span>{' ='}</span><b aria-live="polite">{inp || '_'}</b></div>;
  if (t.k === 'gate') return <div className="obw-gate"><GateSvg t={t} /><p>{t.g2 ? 'Co pojawi się na wyjściu układu?' : 'Co pojawi się na wyjściu bramki?'}</p></div>;
  const w = Array.from({ length: t.bits }, (_, i) => 2 ** (t.bits - 1 - i));
  if (t.k === 'b2d') { const b = toBits(t.v, t.bits);
    return <div className="obw-binw"><div className="obw-bits" role="img" aria-label={`Liczba dwójkowa ${b.join('')}`}>{b.map((x, i) => <span key={i} className={x ? 'on' : ''}><small>{w[i]}</small>{x}</span>)}</div><div className="obw-eq sm c"><span>=</span><b aria-live="polite">{inp || '_'}</b></div></div>; }
  return <div className="obw-binw"><p className="obw-d2b">{`Ustaw diody: ${t.v}`}</p>
    <div className="obw-bits sw">{bits.map((x, i) => <button key={i} className={x ? 'on' : ''} aria-pressed={!!x} aria-label={`Bit o wadze ${w[i]}: ${x}`} onClick={() => { const n = [...bits]; n[i] = n[i] ? 0 : 1; setBits(n); }}><small>{w[i]}</small>{x}</button>)}</div></div>;
}
function Serwis({ s, onFix }: { s: ObwSave; onFix: () => void }) {
  const c = [0, 0, 0]; const rows = [];
  for (let a = 1; a <= 10; a++) { const cells = []; for (let b = 1; b <= 10; b++) { const m = mastery(s, a, b); c[m]++; cells.push(<span key={b} className={`m${m}`}>{a * b}</span>); } rows.push(<Fragment2 key={a} a={a} cells={cells} />); }
  const weak = weakPairs(s, 6), gl = Object.entries(s.gates), bl = Object.entries(s.bin), pw = Object.entries(s.pw || {});
  return <><p className="obw-sub">{ui("Ukryte menu: cała tabliczka mnożenia. Świeci = opanowane, mruga = ćwiczone, zgaszone = jeszcze nie.")}</p>
    <div className="obw-grid" role="table" aria-label={ui("Tabliczka mnożenia – postęp")}><span className="h">×</span>{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(b => <span key={b} className="h">{b}</span>)}{rows}</div>
    <p className="obw-legend"><span><i className="m2" />{`świeci ${c[2]}`}</span><span><i className="m1" />{`mruga ${c[1]}`}</span><span><i className="m0" />{`zgaszone ${c[0]}`}</span></p>
    <div className="obw-fix"><b>{ui("USZKODZONE DIODY")}</b><p>{weak.length ? weak.map(([a, b]) => `${a} × ${b}`).join(' · ') : 'Brak – wszystko, co ćwiczone, działa bez zwarć.'}</p>
      <button className="go" onClick={onFix}>{ui("Napraw diody (60 s)")}</button></div>
    {gl.length || bl.length || pw.length ? <div className="obw-lb"><b>{ui("POTĘGI, BRAMKI I SYSTEMY")}</b>{[...pw, ...gl, ...bl].map(([k, [o, n]]) => <div key={k} className="obw-st"><span>{binLabel(k)}</span><span>{`${o}/${n}`}</span></div>)}</div> : null}</>;
}
const Fragment2 = ({ a, cells }: { a: number; cells: any[] }) => <><span className="h">{a}</span>{cells}</>;
