import {ui} from './i18n';
/* Warsztat – widok gier bez limitu czasu (Przekładnia, Zapal diodę, Robot na kratce, Sekwencer rytmu).
   Logika i generatory: src/core/warsztat.ts. Osadzone w Obwodzie × (src/obwod.tsx), style .ws* w app.css. */
import { useEffect, useRef, useState } from 'react';
import { TASKS_PER_LEVEL, expand, progLen, rStart, rStep, robotStars, wStars, wTask, type Cmd, type RMap, type RState, type Vis, type WLvl, type WTask } from './core/warsztat';

/** błyskawica na przycisku ZASIL */
export const Bolt = () => <svg className="obw-bolt" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2 4 13.5h6.5L9 22l10-12h-6.6z" fill="#1A0F00" /></svg>;

/* ---------- dźwięk (Web Audio; działa po stuknięciu) ---------- */
let AC: AudioContext | null = null;
function ac(): AudioContext | null { try { AC = AC || new (window.AudioContext || (window as any).webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; } catch { return null; } }
function tone(c: AudioContext, t: number, f: number, d: number, type: OscillatorType = 'triangle', vol = 0.25) {
  const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.02);
}
/** nuty w ćwierćnutach (ujemna = pauza/luka), tempo 100 BPM */
function playNotes(notes: number[]) { const c = ac(); if (!c) return; let t = c.currentTime + 0.05; const q = 0.6; for (const v of notes) { if (v > 0) tone(c, t, 523, Math.max(0.12, v * q * 0.8)); t += Math.abs(v) * q; } }
function playSteps(rows: number[][], step = 0.18) { const c = ac(); if (!c) return; const t0 = c.currentTime + 0.05; rows.forEach((r, ri) => r.forEach((b, i) => { if (b) tone(c, t0 + i * step, ri ? 1046 : 196, ri ? 0.08 : 0.15, ri ? 'square' : 'sine', ri ? 0.12 : 0.4); })); }
const PlayBtn = ({ on }: { on: () => void }) => <button className="ws-play" onClick={on} aria-label={ui("Odtwórz")}>{ui("▶ Zagraj")}</button>;

/* ---------- wizualizacje ---------- */
function gearPath(t: number, ro: number, ri: number) {
  const n = t * 4, pts: string[] = [];
  for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n - Math.PI / 2, r = i % 4 === 1 || i % 4 === 2 ? ro : ri; pts.push(`${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`); }
  return 'M' + pts.join(' L') + 'Z';
}
function Gears({ teeth, dirs }: { teeth: number[]; dirs?: boolean }) {
  const rs = teeth.map(t => t ? Math.max(18, t * 2.1) : 26), xs: number[] = []; let x = 0;
  rs.forEach((r, i) => { x += i ? rs[i - 1] + r - 4 : r + 6; xs.push(x); });
  const W = x + rs[rs.length - 1] + 6, H = Math.max(...rs) * 2 + 34, cy = H / 2 + 6;
  return <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxHeight: '30vh' }} role="img" aria-label={`Zębatki: ${teeth.map(t => t || '?').join(', ')} zębów`}>
    {teeth.map((t, i) => { const r = rs[i], spin = !dirs && t ? 6 * t / 12 : 0;
      return <g key={i}>{t ? <path d={gearPath(t, r, r - 5)} transform={`translate(${xs[i]} ${cy})`} className={i ? 'ws-g2' : 'ws-g1'} fillRule="evenodd">
        {spin ? <animateTransform attributeName="transform" type="rotate" additive="sum" from={i % 2 ? '360' : '0'} to={i % 2 ? '0' : '360'} dur={`${spin}s`} repeatCount="indefinite" /> : null}</path>
        : <circle cx={xs[i]} cy={cy} r={r} className="ws-gq" />}
        <circle cx={xs[i]} cy={cy} r={Math.max(5, r * 0.25)} className="ws-hub" />
        <text x={xs[i]} y={cy - r - 8} textAnchor="middle" className="ws-gt">{t ? `${t}` : '?'}</text>
        {dirs && i === 0 ? <text x={xs[i]} y={cy + 6} textAnchor="middle" className="ws-arrow">↻</text> : null}
        {dirs && i === teeth.length - 1 && i ? <text x={xs[i]} y={cy + 6} textAnchor="middle" className="ws-arrow q">?</text> : null}</g>; })}</svg>;
}
function Circuit({ v, lit }: { v: Extract<Vis, { t: 'circuit' }>; lit: 0 | 1 | 2 }) {
  const n = v.rs.length, par = !!v.par, W = 320, H = par ? 70 + n * 34 : 150;
  const R = ({ x, y, val }: { x: number; y: number; val: number | null }) => <g><rect x={x - 28} y={y - 11} width="56" height="22" rx="4" className="ws-res" /><text x={x} y={y + 5} textAnchor="middle" className="ws-rt">{val == null ? '? Ω' : `${val} Ω`}</text></g>;
  return <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxHeight: '30vh' }} role="img" aria-label={`Obwód: bateria ${v.u || '?'} V, ${n} ${n === 1 ? 'rezystor' : 'rezystory'}${par ? ' równolegle' : ''}${v.led ? ', dioda' : ''}`}>
    <g className="ws-wire" fill="none"><path d={`M30 ${H - 30} V30 H290 V${H - 30} H30`} /></g>
    <rect x="14" y={H / 2 - 22} width="32" height="44" rx="4" className="ws-bat" /><text x="30" y={H / 2 + 5} textAnchor="middle" className="ws-bt">{v.u ? `${v.u}V` : '?V'}</text>
    {par ? v.rs.map((r, i) => { const y = 30 + (i + 0.5) * (H - 60) / n; return <g key={i}><path d={`M120 ${y} H240`} className="ws-wire" fill="none" /><R x={180} y={y} val={r} /></g>; }).concat(<path key="p" d={`M120 30 V${H - 30} M240 30 V${H - 30}`} className="ws-wire" fill="none" />)
      : v.rs.map((r, i) => <R key={i} x={n === 1 ? 160 : 120 + i * 90} y={30} val={r} />)}
    {v.led ? <g><circle cx="290" cy={H / 2} r="16" className={'ws-led' + (lit === 1 ? ' on' : lit === 2 ? ' burnt' : '')} /><path d={`M283 ${H / 2 - 6} l14 6 l-14 6 z M297 ${H / 2 - 7} v14`} className="ws-ledsym" /></g> : null}</svg>;
}
const NAME: Record<string, string> = { '4': 'cała', '2': '½', '1': '¼', '0.5': '⅛', '0.25': '1/16' };
function Notes({ notes, gap }: { notes: number[]; gap?: boolean }) {
  return <div className="ws-notes-w"><div className="ws-notes" role="img" aria-label={`Takt: ${notes.map(v => v < 0 ? 'luka' : NAME[String(v)]).join(', ')}`}>
    {notes.map((v, i) => <span key={i} className={v < 0 ? 'gap' : ''} style={{ flexGrow: Math.abs(v) }}>{v < 0 ? '?' : NAME[String(v)]}</span>)}</div>
    {gap ? <div className="ws-beats" aria-hidden="true">{[1, 2, 3, 4].map(b => <i key={b}>{b}</i>)}</div> : null}
    <PlayBtn on={() => playNotes(notes)} /></div>;
}
function Poly({ a, b, len }: { a: number; b: number; len: number }) {
  const rows = [Array.from({ length: len }, (_, i) => i % a === 0 ? 1 : 0), Array.from({ length: len }, (_, i) => i % b === 0 ? 1 : 0)];
  return <div className="ws-seq-w"><div className="ws-seq" style={{ gridTemplateColumns: `auto repeat(${len}, minmax(0,1fr))` }}>
    {rows.map((r, ri) => [<b key={'h' + ri}>{ri ? 'talerz' : 'bęben'}</b>, ...r.map((x, i) => <span key={ri + '-' + i} className={x ? 'on' + (ri ? ' t' : '') : ''} />)])}</div>
    <PlayBtn on={() => playSteps(rows)} /></div>;
}
const W8 = [128, 64, 32, 16, 8, 4, 2, 1];
function Steps({ bits, set }: { bits: number[]; set?: (b: number[]) => void }) {
  return <div className="ws-seq-w"><div className="ws-steps">{bits.map((x, i) => set
    ? <button key={i} className={x ? 'on' : ''} aria-pressed={!!x} aria-label={`Krok o wadze ${W8[i]}: ${x ? 'uderzenie' : 'cisza'}`} onClick={() => { const n = [...bits]; n[i] = n[i] ? 0 : 1; set(n); }}><small>{W8[i]}</small>{x}</button>
    : <span key={i} className={x ? 'on' : ''}><small>{W8[i]}</small>{x}</span>)}</div>
    <PlayBtn on={() => playSteps([bits], 0.22)} /></div>;
}
function VisView({ v, lit }: { v?: Vis; lit: 0 | 1 | 2 }) {
  if (!v) return null;
  if (v.t === 'gears') return <Gears teeth={v.teeth} dirs={v.dirs} />;
  if (v.t === 'circuit') return <Circuit v={v} lit={lit} />;
  if (v.t === 'notes') return <Notes notes={v.notes} gap={v.gap} />;
  if (v.t === 'poly') return <Poly a={v.a} b={v.b} len={v.len} />;
  return <Steps bits={v.bits} />;
}

/* ---------- robot ---------- */
/* ikony poleceń robota (obrys, kolor z CSS) */
const IC: Record<string, string> = {
  F: 'M12 20V5M5 11.5 12 4.5l7 7',
  L: 'M17 21v-7.5a5 5 0 0 0-5-5H5.5M9.5 4 5 8.5 9.5 13',
  R: 'M7 21v-7.5a5 5 0 0 1 5-5h6.5M14.5 4l4.5 4.5-4.5 4.5',
  P: 'M17 2.5 20.5 6 17 9.5M3.5 11V10a4 4 0 0 1 4-4h13M7 21.5 3.5 18 7 14.5M20.5 13v1a4 4 0 0 1-4 4h-13',
  E: 'M8 4h7v16H8M18.5 9v6',
  N: 'M8 9.5 12 5.5l4 4M8 14.5l4 4 4-4',
  B: 'M21 5H9.5L3 12l6.5 7H21zM17.5 9.5l-5 5M12.5 9.5l5 5',
  X: 'M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10.5 11v5.5M13.5 11v5.5',
};
export const CmdIc = ({ c, size = 26 }: { c: string; size?: number }) => <svg className="ws-ci" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={IC[c]} /></svg>;
const CMD_TXT: Record<string, string> = { F: 'Naprzód', L: 'W lewo', R: 'W prawo', E: 'Koniec' };
const cmdLabel = (c: Cmd) => c[0] === 'P' ? `${c.slice(1)}×` : CMD_TXT[c];
const cmdCls = (c: Cmd) => c[0] === 'P' || c === 'E' ? 'loop' : c === 'F' ? 'mv' : 'turn';
/** robot (patrzy w górę, obracany przez CSS) i bateria */
const BotSvg = () => <svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><path d="M16 2.5 21 8H11z" fill="#FFE500" stroke="#1A0F00" strokeWidth="1.5" strokeLinejoin="round" /><rect x="6.5" y="9" width="19" height="16" rx="5" fill="#00F0FF" stroke="#05010D" strokeWidth="2" /><circle cx="12.5" cy="16" r="2.6" fill="#05010D" /><circle cx="19.5" cy="16" r="2.6" fill="#05010D" /><path d="M12 21.5h8" stroke="#05010D" strokeWidth="2" strokeLinecap="round" /><rect x="8.5" y="25" width="5" height="4" rx="1.5" fill="#05010D" /><rect x="18.5" y="25" width="5" height="4" rx="1.5" fill="#05010D" /></svg>;
const BatSvg = () => <svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true"><rect x="12" y="3" width="8" height="4" rx="1.5" fill="#05010D" /><rect x="7.5" y="6" width="17" height="23" rx="4" fill="#7CFF4F" stroke="#05010D" strokeWidth="2" /><path d="M17.5 9.5 12 18h4.5l-2 7.5 6-9.5h-4.5z" fill="#05010D" /></svg>;
function Robot({ map, par, hint, onDone }: { map: RMap; par: number; hint: string; onDone: (stars: number, info: string) => void }) {
  const [prog, setProg] = useState<Cmd[]>([]);
  const [st, setSt] = useState<RState>(() => rStart(map));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [loopN, setLoopN] = useState(2);
  const [showHint, setShowHint] = useState(false);
  const tm = useRef<any>(null);
  useEffect(() => () => clearInterval(tm.current), []);
  const open = prog.filter(c => c[0] === 'P').length - prog.filter(c => c === 'E').length;
  const add = (c: Cmd) => { if (busy || prog.length >= 30) return; setProg([...prog, c]); setMsg(''); setSt(rStart(map)); };
  const run = () => {
    if (busy || !prog.length) return; const moves = expand(prog); let s = rStart(map), i = 0; setBusy(true); setMsg(''); setSt(s);
    tm.current = setInterval(() => {
      if (i >= moves.length || s.crash || s.done) {
        clearInterval(tm.current); setBusy(false);
        if (s.done) { const len = progLen(prog), stars = robotStars(len, par); setMsg(`Wszystkie baterie! Program: ${len} ${len === 1 ? 'blok' : len < 5 ? 'bloki' : 'bloków'}.`); setTimeout(() => onDone(stars, len <= par ? 'Najkrótszy program – mistrz!' : `Da się krócej: ${par} ${par < 5 ? 'bloki' : 'bloków'}. Spróbuj z pętlą „Powtórz”.`), 900); }
        else setMsg(s.crash ? 'Bum! Robot uderzył w ścianę albo wyjechał z planszy.' : `Zebrano ${s.got.length} z ${map.bat.length} baterii. Popraw program.`);
        return;
      }
      s = rStep(map, s, moves[i++]); setSt(s);
    }, 320);
  };
  const cells = [];
  for (let y = 0; y < map.h; y++) for (let x = 0; x < map.w; x++) {
    const wall = map.wall.some(([a, b]) => a === x && b === y), bat = map.bat.some(([a, b]) => a === x && b === y) && !st.got.includes(`${x},${y}`), bot = st.x === x && st.y === y;
    cells.push(<span key={`${x}-${y}`} className={'ws-cell' + (wall ? ' wall' : '') + (bot && st.crash ? ' crash' : '')}>{bot ? <i className="ws-bot" style={{ transform: `rotate(${st.d * 90}deg)` }}><BotSvg /></i> : bat ? <i className="ws-batt"><BatSvg /></i> : null}</span>);
  }
  return <div className="ws-rgame">
    <p className="ws-q">{`Zbierz wszystkie baterie (${map.bat.length}). Ułóż program i naciśnij Start. Najlepszy wynik: ${par} ${par < 5 ? 'bloki' : 'bloków'}.`}</p>
    <div className="ws-grid" style={{ gridTemplateColumns: `repeat(${map.w}, minmax(0,1fr))` }} role="img" aria-label={`Plansza ${map.w}×${map.h}, robot na polu ${st.x + 1}, ${st.y + 1}, baterii do zebrania: ${map.bat.length - st.got.length}`}>{cells}</div>
    <div className="ws-prog" aria-label="Program">{prog.length ? prog.map((c, i) => <span key={i} className={cmdCls(c)}><CmdIc c={c[0]} size={16} />{cmdLabel(c)}</span>) : <small>{ui("Program jest pusty – dodaj polecenia poniżej.")}</small>}</div>
    {msg ? <p className="ws-msg" role="status">{msg}</p> : null}
    {showHint ? <p className="ws-hint">{hint}</p> : null}
    <div className="ws-dock">
      <div className="ws-pal">
        <button className="mv" onClick={() => add('F')}><CmdIc c="F" /><span>{ui("Naprzód")}</span></button>
        <button className="turn" onClick={() => add('L')}><CmdIc c="L" /><span>{ui("W lewo")}</span></button>
        <button className="turn" onClick={() => add('R')}><CmdIc c="R" /><span>{ui("W prawo")}</span></button>
        <button className="loop" onClick={() => add(`P${loopN}` as Cmd)} aria-label={`Powtórz ${loopN} razy – początek pętli`}><CmdIc c="P" /><span>{`Powtórz ${loopN}×`}</span></button>
        <button className="loop" onClick={() => setLoopN(loopN >= 5 ? 2 : loopN + 1)} aria-label={ui("Zmień liczbę powtórzeń")}><CmdIc c="N" /><span>{`${loopN}× zmień`}</span></button>
        <button className="loop" onClick={() => add('E')} disabled={open <= 0}><CmdIc c="E" /><span>{ui("Koniec pętli")}</span></button>
        <button className="ed" onClick={() => { if (!busy) { setProg(prog.slice(0, -1)); setSt(rStart(map)); setMsg(''); } }} aria-label={ui("Usuń ostatnie polecenie")}><CmdIc c="B" /><span>{ui("Cofnij")}</span></button>
        <button className="ed" onClick={() => { if (!busy) { setProg([]); setSt(rStart(map)); setMsg(''); } }}><CmdIc c="X" /><span>{ui("Wyczyść")}</span></button>
      </div>
      <div className="ws-row"><button className="ws-go" onClick={run} disabled={busy || !prog.length}><svg className="obw-bolt" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="#1A0F00" /></svg><span>Start</span></button><button className="ws-soft" onClick={() => setShowHint(true)}>{ui("Podpowiedź")}</button></div></div></div>;
}

/* ---------- poziom: 8 zadań ---------- */
export function WsPlay({ l, onDone }: { l: WLvl; onDone: (stars: number, info: string) => void }) {
  const [i, setI] = useState(0);
  const [task, setTask] = useState<WTask>(() => wTask(l));
  const [mist, setMist] = useState(0);
  const [inp, setInp] = useState('');
  const [bits, setBits] = useState<number[]>(Array(8).fill(0));
  const [fb, setFb] = useState<{ ok: boolean; t: string } | null>(null);
  const [hint, setHint] = useState(false);
  const [lit, setLit] = useState<0 | 1 | 2>(0);
  const lock = useRef(false);
  const next = () => {
    lock.current = false;
    if (i + 1 >= TASKS_PER_LEVEL) { onDone(wStars(mist), mist ? `Pomyłki: ${mist}` : 'Bez pomyłek!'); return; }
    setI(i + 1); setTask(wTask(l)); setInp(''); setBits(Array(8).fill(0)); setFb(null); setHint(false); setLit(0);
  };
  const judge = (ok: boolean, why?: string) => {
    if (lock.current) return;
    if (ok) { lock.current = true; setFb({ ok, t: why || 'Dobrze!' }); setLit(1); setTimeout(next, why ? 1300 : 800); }
    else { setMist(m => m + 1); setFb({ ok, t: why || 'Jeszcze nie – spróbuj jeszcze raz.' }); setHint(true); setLit(2); try { navigator.vibrate?.(60); } catch { /* */ } }
  };
  if (task.k === 'robot') return <Robot key={l.id} map={task.map} par={task.par} hint={task.hint} onDone={onDone} />;
  const key = (k: string) => { setFb(null); setLit(0); if (k === '⌫') setInp(v => v.slice(0, -1)); else setInp(v => (v + k).replace(/^0+(?=\d)/, '').slice(0, 3)); };
  return <div className="ws-task">
    <div className="ws-prog-bar" role="progressbar" aria-valuemin={1} aria-valuemax={TASKS_PER_LEVEL} aria-valuenow={i + 1} aria-label={`Zadanie ${i + 1} z ${TASKS_PER_LEVEL}`}>{Array.from({ length: TASKS_PER_LEVEL }, (_, k) => <i key={k} className={k < i ? 'done' : k === i ? 'cur' : ''} />)}</div>
    <div className="ws-card"><VisView v={task.k === 'steps' ? undefined : task.vis} lit={lit} />
      {task.k === 'steps' ? <Steps bits={bits} set={b => { setBits(b); setFb(null); }} /> : null}
      <p className="ws-q">{task.q}</p>
      {task.k === 'num' ? <div className="ws-ans"><b aria-live="polite">{inp || '_'}</b>{task.unit ? <span>{task.unit}</span> : null}</div> : null}</div>
    {fb ? <p className={'ws-msg' + (fb.ok ? ' ok' : ' bad')} role="status">{fb.t}</p> : null}
    {hint ? <p className="ws-hint">{task.hint}</p> : <button className="ws-soft" onClick={() => setHint(true)}>{ui("Podpowiedź")}</button>}
    {task.k === 'choice' ? <div className="ws-opts">{task.opts.map((o, k) => <button key={k} onClick={() => judge(k === task.ans, task.why?.[k])}>{o}</button>)}</div>
      : task.k === 'steps' ? <div className="ws-row"><button className="ws-go" onClick={() => judge(bits.join('') === task.ans.join(''))}><Bolt /><span>{ui("Sprawdź")}</span></button></div>
      : <div className="ws-keys">{['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0'].map(k => <button key={k} onClick={() => key(k)} aria-label={k === '⌫' ? 'Usuń cyfrę' : k}>{k}</button>)}<button className="ws-go" onClick={() => inp && judge(+inp === task.ans)} aria-label={ui("ZASIL – sprawdź odpowiedź")}><Bolt /><span>{ui("ZASIL")}</span></button></div>}
  </div>;
}
