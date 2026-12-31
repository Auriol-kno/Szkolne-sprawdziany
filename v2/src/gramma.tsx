import {WebParent} from './webParent'
import {PlayGate} from './playGate';
import {assets} from './courierArt'
import {areas,district,receipts,delivered,stages} from './core/courier'
import {Courier,nounSummary} from './kurier';
import { ParentConfirm, OtherGames, ChronoParent, FlagamiParent } from './parentGames';
import { reviewGroups } from './core/parentGames';
import { kv } from './infra/storage';
import { G_KEY } from './core/gramma';
/* GRAMMA – moduł gramatyki polskiej (interfejs). Treść: content/gramma/, silnik: core/gramma.ts.
   Wszystko da się zrobić dotykiem (bez przeciągania). Czasomierz jest opcjonalny, błędna odpowiedź nie odbiera punktów. */
import { useEffect, useMemo, useRef, useState } from 'react';
import { getBank } from '../content/gramma/bank';
import { DZIALY, DZ, LEVELS, ANAL } from '../content/gramma/dzialy';
import { LESSONS, LESSON } from '../content/gramma/lessons';
import type { DzId, GTask, Lvl } from '../content/gramma/types';
import { addBonus, MECHS, answer, check, daily, doReset, endSession, gLoad, gStore, levelOf, mastery, mechOf, pickTasks, playable, refreshBadges, resetPreview, streakNow, suggestLevel, timeTotal, xpTotal, BADGES, type Answer, type GSave, type Mech, type Mode, type ResetScope } from './core/gramma';
import { addSession, recordGame } from './core/store';
import { logHist } from './core/history';

type Scr = 'kurier' | 'home' | 'nauka' | 'lesson' | 'level' | 'section' | 'play' | 'sum' | 'stats';
interface Run { tasks: GTask[]; i: number; ok: number; sec: number; xp: number; mode: Mode; d: DzId | 'mix'; lvl: Lvl; mech?: Mech; wrongIds: string[]; t0: number; done: boolean }
const mark = (s: string) => s.split(/(\[[^\]]+\])/).map((x, i) => x.startsWith('[') ? <mark key={i}>{x.slice(1, -1)}</mark> : x);
const minsOf = (sec: number) => sec < 90 ? `${sec} s` : `${Math.round(sec / 60)} min`;
const shuf = <T,>(a: T[], seed: number) => { const r = [...a]; let x = seed || 1; for (let i = r.length - 1; i > 0; i--) { x = (x * 1664525 + 1013904223) >>> 0; const j = x % (i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const hash = (s: string) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

export function Gramma({ onBack, parent, cityStart }: { cityStart?:boolean; parent?: boolean; onBack: () => void }) {
  const [save, setSaveS] = useState<GSave>(() => gLoad());
  const [scr, setScr] = useState<Scr>(parent ? 'stats' : cityStart?'kurier':'home');
  const [lvl, setLvl] = useState<Lvl>(() => suggestLevel(gLoad()));

  const [lid, setLid] = useState<string>('');
  const [run, setRun] = useState<Run | null>(null);
  const [q, setQ] = useState('');
  const [rs, setRs] = useState<{ sc: ResetScope; label: string; snapshot: string | null; op: string } | null>(null);
  const bank = useMemo(() => getBank(), []);
  const pool = useMemo(() => playable(bank, save), [bank, save.reports]);
  const sv = (f: (s: GSave) => void) => { const n = structuredClone(save); f(n); gStore(n); setSaveS(n); return n; };
  const xp = xpTotal(save), L = levelOf(xp);

  const start = (o: { d: DzId | 'mix'; sd?: string; mech?: Mech; n: number; mode: Mode; lvl?: Lvl }) => {
    const l = o.lvl ?? lvl; const tasks = o.mode === 'daily' ? (() => { const s2 = structuredClone(save); const dd = daily(bank, s2, Date.now()); gStore(s2); setSaveS(s2); return dd.ids.map(id => bank.find(t => t.id === id)!).filter(Boolean); })() : pickTasks(bank, save, { lvl: l, d: o.d, sd: o.sd, mech: o.mech, n: o.n, mode: o.mode });
    if (!tasks.length) { setRun(null); setScr('section'); return; }
    setLvl(l); setRun({ tasks, i: 0, ok: 0, sec: 0, xp: 0, mode: o.mode, d: o.d, lvl: l, mech: o.mech, wrongIds: [], t0: Date.now(), done: false }); setScr('play');
  };
  const finish = (r: Run) => {
    const n = r.tasks.length; const sec = Math.round((Date.now() - r.t0) / 1000);
    const n2 = sv(s => { const g = endSession(s, { at: Date.now(), d: r.d, lvl: r.lvl, mode: r.mode, n, ok: r.ok, sec, xp: r.xp, mech: r.mech }, r.tasks.map(t => t.id)); r.xp += g; refreshBadges(s, bank); s.last = { d: r.d === 'mix' ? (s.last?.d || 'cm') : r.d, at: Date.now() }; });
    const pct = Math.round(100 * r.ok / n);
    recordGame('gramma', pct); addSession({ subj: 'polski', dzial: 'gramma', mode: 'game', label: `GRAMMA · ${r.d === 'mix' ? 'mieszane' : DZ[r.d].short}`, pts: r.ok, max: n, pct });
    logHist('game', `GRAMMA: ${r.ok}/${n}`); void n2; setRun({ ...r, sec, done: true }); setScr('sum');
  };

  const shell = (title: string, back: () => void, body: any) => <div className="gr" data-scr={scr}>
    <div className="gr-bar"><button className="soft gr-back" onClick={back} aria-label="Wróć">←</button><b>{title}</b><span className="gr-xp" aria-label={`Poziom ${L.lv}, ${xp} punktów doświadczenia`}>{`Poz. ${L.lv} · ${xp} XP`}</span></div>{body}</div>;

  if(scr==='kurier')return shell('Kurier',()=>setScr('home'),<PlayGate id="kurier"><CourierCity pool={pool} award={id=>sv(s=>{addBonus(s,id,2,'rz');refreshBadges(s,bank)})} record={(t,ok,sec,picked)=>sv(s=>{answer(s,t,ok,'train',sec,picked);refreshBadges(s,bank)})}/></PlayGate>);
  if (scr === 'play' && run && !run.done) return shell('GRAMMA', () => setScr('home'), <PlayGate id="gramma"><Play key={run.tasks[run.i].id} t={run.tasks[run.i]} idx={run.i} n={run.tasks.length} timer={save.timer} dzName={DZ[run.tasks[run.i].d].short}
    onAnswer={(ok, sec, picked) => { const t = run.tasks[run.i]; const nr = { ...run }; sv(s => { nr.xp += answer(s, t, ok, run.mode, sec, picked); refreshBadges(s, bank); }); if (ok) nr.ok++; else nr.wrongIds = [...nr.wrongIds, t.id]; setRun(nr); }}
    onNext={() => { if (run.i + 1 >= run.tasks.length) finish(run); else setRun({ ...run, i: run.i + 1 }); }}
    onLesson={id => { setLid(id); setScr('lesson'); }} /></PlayGate>);

  if (scr === 'sum' && run) {
    const n = run.tasks.length, pct = Math.round(100 * run.ok / n); const lessons = [...new Set(run.tasks.filter(t => run.wrongIds.includes(t.id)).map(t => t.lesson))].filter(id => LESSON[id]);
    return shell('Podsumowanie', () => setScr('home'), <div className="gr-card gr-sum"><h2>{pct >= 80 ? 'Świetna robota!' : pct >= 50 ? 'Dobra runda!' : 'Ćwiczenie czyni mistrza!'}</h2>
      <p className="gr-big">{`${run.ok} / ${n}`}</p><p>{`Poprawnie: ${pct}% · czas: ${minsOf(run.sec)} · zdobyte XP: ${run.xp}`}</p>
      {lessons.length ? <><h3>Warto powtórzyć</h3><div className="gr-chips">{lessons.map(id => <button key={id} className="soft" onClick={() => { setLid(id); setScr('lesson'); }}>{`📖 ${LESSON[id].title}`}</button>)}</div></> : <p>Bez błędów – tak trzymaj!</p>}
      <div className="row"><button className="primary" onClick={() => start({ d: run.d, mech: run.mech, n: run.tasks.length, mode: run.mode, lvl: run.lvl })}>Jeszcze raz</button>{run.wrongIds.length ? <button className="soft" onClick={() => start({ d: 'mix', n: 10, mode: 'wrong' })}>Powtórz błędy</button> : null}<button className="ghost" onClick={() => setScr('home')}>Menu GRAMMA</button></div></div>);
  }

  if (scr === 'lesson' && LESSON[lid]) { const l = LESSON[lid]; return shell(l.title, () => setScr('nauka'), <LessonView l={l} saved={save.saved.includes(l.id)} onSave={() => sv(s => { s.saved = s.saved.includes(l.id) ? s.saved.filter(x => x !== l.id) : [...s.saved, l.id]; })} onVisit={() => { if (save.last?.lesson !== l.id) sv(s => { s.last = { d: l.d, lesson: l.id, at: Date.now() }; }); }} onPractice={() => { setScr('section'); start({ d: l.d, sd: l.sd, n: 10, mode: 'train' }); }} />); }

  if (scr === 'nauka') {
    const ql = q.trim().toLowerCase();
    const hits = ql ? LESSONS.filter(l => (l.title + ' ' + l.def + ' ' + l.terms.join(' ')).toLowerCase().includes(ql)) : [];
    const terms = ql ? Object.entries(ANAL).filter(([, v]) => (v[0] + ' ' + v[1]).toLowerCase().includes(ql)) : [];
    return shell('NAUKA – encyklopedia', () => setScr('home'), <div className="gr-stack">
      <label className="fld-s"><span className="lbl">Szukaj pojęcia (słowniczek)</span><input type="search" value={q} onChange={(e: any) => setQ(e.target.value)} placeholder="np. dopełnienie, przypadek, aspekt" /></label>
      {ql ? <div className="gr-card"><h3>{`Wyniki (${hits.length + terms.length})`}</h3>{terms.map(([k, v]) => <p key={k}><b>{v[0]}</b>{' – ' + v[1]}</p>)}{hits.map(l => <button key={l.id} className="gr-row" onClick={() => { setLid(l.id); setScr('lesson'); }}>{`📖 ${l.title}`}</button>)}{!hits.length && !terms.length ? <p>Nic nie znaleziono – spróbuj innego słowa.</p> : null}</div> : null}
      {save.saved.length ? <div className="gr-card"><h3>⭐ Zapisane do powtórki</h3>{save.saved.filter(id => LESSON[id]).map(id => <button key={id} className="gr-row" onClick={() => { setLid(id); setScr('lesson'); }}>{LESSON[id].title}</button>)}</div> : null}
      {DZIALY.filter(d => LESSONS.some(l => l.d === d.id)).map(d => <div key={d.id} className="gr-card" style={{ '--gc': `var(--gr-${d.color})` } as any}><h3><span className="gr-ic">{d.icon}</span>{d.name}{d.ext ? <small className="gr-ext">rozszerzenie</small> : null}</h3>
        {LESSONS.filter(l => l.d === d.id).map(l => <button key={l.id} className="gr-row" onClick={() => { setLid(l.id); setScr('lesson'); }}>{l.title}{l.ext ? <small className="gr-ext">rozszerzenie</small> : null}<small>{`kl. ${l.kl[0]}–${l.kl[1]}`}</small></button>)}</div>)}
    </div>);
  }

  if (scr === 'level') return shell('GRA – wybierz poziom', () => setScr('home'), <div className="gr-stack"><p className="gr-note">Poziom trudności nie zależy od klasy. Przy zadaniach zobaczysz osobno, do której klasy pasują.</p>
    {LEVELS.map(l => { const have = pool.filter(t => t.lvl === l.n).length; return <button key={l.n} className={'gr-card gr-lv' + (lvl === l.n ? ' on' : '')} disabled={!have} onClick={() => { setLvl(l.n); setScr('section'); }}><b>{`${l.n}. ${l.name}`}</b>{suggestLevel(save) === l.n ? <small className="gr-tag">polecany</small> : null}<span>{l.desc}</span><small>{have ? `${have} zadań` : 'wkrótce'}</small></button>; })}</div>);

  if (scr === 'section') return shell(`GRA · poziom ${lvl}`, () => setScr('level'), <div className="gr-stack">
    <div className="gr-card"><h3>Dobór zadań</h3><div className="gr-chips">{[5, 10, 20].map(n => <button key={n} className="soft" onClick={() => start({ d: 'mix', n, mode: 'train' })}>{`Mieszane ${n}`}</button>)}<button className="soft" onClick={() => start({ d: 'mix', n: 10, mode: 'duel' })}>⚔ Pojedynek</button><button className="soft" onClick={() => start({ d: 'mix', n: 15, mode: 'master' })}>🏆 Mistrz</button></div>
      <label className="gr-check"><input type="checkbox" checked={save.timer} onChange={(e: any) => sv(s => { s.timer = e.target.checked; })} />Pokaż czasomierz (opcjonalnie)</label></div>
    {DZIALY.filter(d => pool.some(t => t.d === d.id)).map(d => { const dp = pool.filter(t => t.d === d.id), m = mastery(save, dp); return <div key={d.id} className="gr-card" style={{ '--gc': `var(--gr-${d.color})` } as any}>
      <h3><span className="gr-ic">{d.icon}</span>{d.name}{d.ext ? <small className="gr-ext">rozszerzenie</small> : null}<small>{`kl. ${d.kl[0]}–${d.kl[1]}`}</small></h3>
      <div className="gr-bar2" role="img" aria-label={`Opanowanie ${m.pct}%`}><i style={{ width: `${m.pct}%` }} /></div><small>{`Opanowanie ${m.pct}% · ${dp.length} zadań${m.due ? ` · do powtórki: ${m.due}` : ''}`}</small>
      <div className="gr-chips">{[5, 10, 20].map(n => <button key={n} className="primary" onClick={() => start({ d: d.id, n, mode: 'train' })}>{n}</button>)}</div></div>; })}
    <div className="gr-card"><h3>Mechaniki</h3><div className="gr-chips">{MECHS.filter(m => m.types).map(m => <button key={m.id} className="soft" onClick={() => start({ d: 'mix', mech: m.id, n: 10, mode: 'train' })} title={m.desc}>{m.name}</button>)}<button className="soft" onClick={() => start({ d: 'mix', mech: 'C', n: 10, mode: 'train' })}>Wybór odpowiedzi i przypadki</button></div></div></div>);

  if (scr === 'stats') return <Stats save={save} bank={bank} onBack={parent ? onBack : () => setScr('home')} onReset={(sc, label) => setRs({ sc, label, snapshot: kv.getItem(G_KEY), op: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}` })} rs={rs} cancel={() => setRs(null)} confirm={() => { if (rs) { const next = structuredClone(save);
      if (kv.getItem(G_KEY) !== rs.snapshot || (rs.snapshot !== null && JSON.stringify(gLoad()) !== JSON.stringify(save))) throw Error();
      if (!doReset(next, rs.sc, bank, rs.label, rs.op)) throw Error();
      kv.setItem(G_KEY, JSON.stringify(next)); setSaveS(next); setRs(null); } }} />;

  /* ---- ekran główny */
  const m = mastery(save, pool), dd = daily(bank, structuredClone(save)), last = save.last; const due = pool.filter(t => save.tasks[t.id]?.due <= Date.now() && save.tasks[t.id].box > 0).length;
  const wrongCount = pool.filter(t => save.wrong.includes(t.id)).length;
  return shell('GRAMMA', onBack, <div className="gr-stack">
    <div className="gr-card gr-hero"><div aria-hidden="true" className="realm ink-book" /><div><b>{`Poziom ${L.lv}`}</b><div className="gr-bar2" role="img" aria-label={`${L.rest} z ${L.need} XP do następnego poziomu`}><i style={{ width: `${Math.round(100 * L.rest / L.need)}%` }} /></div><small>{`${xp} XP · seria: ${streakNow(save)} dni · opanowanie ${m.pct}%`}</small></div></div>
    <button className="deliveryStart city-entry" onClick={()=>setScr('kurier')}><span><b>Kurier</b><small>10 dzielnic · części mowy</small><small>Rzeczownik · {nounSummary().done}/184 →</small></span><img src={assets[0]} alt=""/></button>
    <details className="gr-card"><summary>10 części mowy · ćwiczenia</summary>
     <div className="pos-grid">{([['rz','Rzeczownik'],['cz','Czasownik'],['pm','Przymiotnik'],['lb','Liczebnik'],['zm','Zaimek'],['ps','Przysłówek'],['nd','Przyimek','pi'],['nd','Spójnik','sp'],['nd','Partykuła','pt'],['nd','Wykrzyknik','wy']] as const).map(([d,title,sd],i)=>{
      const list=pool.filter(x=>x.d===d&&(!sd||x.sd===sd))
      return <button key={title} className="soft" onClick={()=>start({d,sd,mode:'train',n:8})}>{title}<small>{i<5?'Odmienny':'Nieodmienny'} · {list.length} zadań</small></button>
     })}</div></details>
    <div className="gr-big2"><button className="gr-main gr-nauka" onClick={() => setScr('nauka')}><span aria-hidden="true">📖</span><b>NAUKA</b><small>Encyklopedia gramatyki</small></button><button className="gr-main gr-gra" onClick={() => setScr('level')}><span aria-hidden="true">🎮</span><b>GRA</b><small>Ćwicz i zdobywaj XP</small></button></div>
    <div className="gr-card"><div className="gr-chips">
      {last?.lesson && LESSON[last.lesson] ? <button className="soft" onClick={() => { setLid(last.lesson!); setScr('lesson'); }}>{`▶ Wróć do: ${LESSON[last.lesson].title}`}</button> : last ? <button className="soft" onClick={() => start({ d: last.d, n: 10, mode: 'train' })}>{`▶ Kontynuuj: ${DZ[last.d].short}`}</button> : null}
      <button className="soft" disabled={!wrongCount} onClick={() => start({ d: 'mix', n: 10, mode: 'wrong' })}>{`🔁 Błędy (${wrongCount})`}</button>
      <button className="soft" disabled={!due} onClick={() => start({ d: 'mix', n: 10, mode: 'review' })}>{`⏰ Powtórki (${due})`}</button>
      <button className="soft" disabled={!!dd.done} onClick={() => start({ d: 'mix', n: 5, mode: 'daily' })}>{dd.done ? '✅ Wyzwanie dnia zrobione' : '🔥 Wyzwanie dnia (+50 XP)'}</button></div></div>
    <div className="gr-card"><h3>Odznaki</h3><div className="gr-chips">{BADGES.map(b => <span key={b.id} className={'gr-badge' + (save.badges[b.id] ? ' on' : '')} title={b.desc}>{(save.badges[b.id] ? '🏅 ' : '🔒 ') + b.name}</span>)}</div></div>
    <div className="row"><button className="soft" onClick={() => setScr('stats')}>📊 Statystyki i reset</button></div>
    <p className="gr-note">{`Zadań w grze: ${pool.length}. Wszystkie sprawdzone merytorycznie przez AI, jeszcze bez kontroli polonisty. Błąd? Zgłoś go w Ustawieniach.`}</p></div>);
}

function Stats({ save, bank, onBack, onReset, rs, cancel, confirm }: { save: GSave; bank: GTask[]; onBack: () => void; onReset: (s: ResetScope, label: string) => void; rs: { sc: ResetScope; label: string; snapshot: string | null; op: string } | null; cancel: () => void; confirm: () => void }) {
  const due = reviewGroups(save);
  const pv = rs ? resetPreview(save, rs.sc, bank) : null; const acc = (n: number, ok: number) => n ? Math.round(100 * ok / n) + '%' : '–';
  return <div className="gr"><div className="gr-bar"><button className="soft gr-back" onClick={onBack} aria-label="Wróć">←</button><b>Panel rodzica</b></div><div className="gr-stack"><WebParent/><ChronoParent/><FlagamiParent/>
    <div className="gr-card"><h3>Ogółem</h3><p>{`Sesji: ${save.sessions.length} · czas: ${minsOf(timeTotal(save))} · cykl nauki: ${save.cycle}`}</p></div>
    <section className="gr-card"><h3>Do powtórki</h3>
      <p>Zadania z błędem lub z terminem powtórki na dziś i wcześniej. Każde liczy się raz.</p>
      {due.length ? <ul>{due.map(r => <li key={r.d + r.lvl}>{DZ[r.d as DzId]?.name || r.d} · poziom {r.lvl} · zadania: {r.n}</li>)}</ul> : <p>Brak zaległych powtórek.</p>}
    </section>
    <section className="gr-card"><h3>Mechaniki w tym cyklu</h3><p>Czas do odpowiedzi, maksymalnie 120 s na próbę. Reset działu lub poziomu pozostawia te statystyki.</p>
      {MECHS.map(m => { const s = save.mech[m.id]; return <div className="gr-line" key={m.id}><b>{m.name}</b>
        {s?.n ? <><p>{s.ok} z {s.n} poprawnie · {acc(s.n,s.ok)} · {s.sec} s</p>
        <button className="soft" aria-label={'Reset – ' + m.name} onClick={() => onReset({ kind: 'mech', m: m.id }, 'Mechanika – ' + m.name)}>Reset</button></> : <p>Brak prób</p>}</div>; })}
    </section>
    <div className="gr-card"><h3>Reset (dla rodzica)</h3><p className="gr-note">Archiwum zawiera 30 ostatnich resetów GRAMMA. Historia we wspólnych statystykach zostaje. Najpierw zobaczysz, czego dotyczy.</p>
      <div className="gr-chips"><button className="soft" onClick={() => onReset({ kind: 'cycle' }, 'Nowy cykl nauki GRAMMA')}>Nowy cykl nauki (cały moduł)</button>{DZIALY.filter(d => Object.values(save.tasks).some(x => x.d === d.id)).map(d => <button key={d.id} className="soft" onClick={() => onReset({ kind: 'dzial', d: d.id }, `Dział: ${d.name}`)}>{d.short}</button>)}{[1, 2, 3, 4, 5].map(l => <button key={l} className="soft" onClick={() => onReset({ kind: 'level', lvl: l as Lvl }, `Poziom ${l}`)}>{`Poziom ${l}`}</button>)}</div>
      {rs && pv ? <div className="confirm" role="alertdialog" aria-labelledby="gr-rs"><p id="gr-rs"><b>{rs.label}</b></p><p>{`Zostanie zarchiwizowane: zadań ${pv.tasks}, rozwiązanych ${pv.solved}, błędów w banku ${pv.wrong}${pv.sessions ? `, sesji ${pv.sessions}` : ''}, XP ${pv.xp}.`}</p>{pv.tasks || rs.sc.kind === 'cycle' || rs.sc.kind === 'mech'
        ? <ParentConfirm key={rs.op} commit={confirm} label="Zarchiwizuj i zacznij od nowa" cancel={cancel} />
        : <button className="ghost" onClick={cancel}>Brak wyników · zamknij</button>}</div> : null}
      {save.history.length ? <><h4>Archiwum</h4><ul>{save.history.map((h, i) => <li key={i}>{`${new Date(h.at).toLocaleDateString('pl-PL')} · ${h.label} · ${h.solved} rozw. · ${h.acc}% · ${h.xp} XP`}</li>)}</ul></> : null}</div><OtherGames /></div></div>;
}

function LessonView({ l, saved, onSave, onVisit, onPractice }: { l: (typeof LESSONS)[number]; saved: boolean; onSave: () => void; onVisit: () => void; onPractice: () => void }) {
  const [pick, setPick] = useState<number | null>(null); const [code, setCode] = useState<string>('');
  useEffect(() => { onVisit(); }, [l.id]);
  return <div className="gr-stack">
    <div className="gr-card"><p className="gr-tags">{`kl. ${l.kl[0]}–${l.kl[1]}`}{l.ext ? <small className="gr-ext">rozszerzenie</small> : null}</p><h3>Co to jest?</h3><p>{l.def}</p><h3>Po co to wiedzieć?</h3><p>{l.why}</p><h3>Pytania pomocnicze</h3><ul>{l.qs.map((x, i) => <li key={i}>{x}</li>)}</ul></div>
    <div className="gr-card"><h3>Przykłady</h3><ul>{l.examples.map((x, i) => <li key={i}>{mark(x)}</li>)}</ul>
      <h3>Zdania z analizą (dotknij wyrazu)</h3>{l.sentences.map((s, i) => <p key={i} className="gr-sent">{s.split(' ').map((w, j) => { const [a, c] = w.split('|'); return c && ANAL[c] ? <button key={j} className={'gr-w' + (code === `${i}:${j}` ? ' on' : '')} onClick={() => setCode(code === `${i}:${j}` ? '' : `${i}:${j}`)}>{a}</button> : <span key={j}>{a + ' '}</span>; })}</p>)}
      {code ? (() => { const [i, j] = code.split(':').map(Number); const c = l.sentences[i]?.split(' ')[j]?.split('|')[1]; return c && ANAL[c] ? <p className="gr-expl"><b>{ANAL[c][0]}</b>{' – ' + ANAL[c][1]}</p> : null; })() : null}</div>
    {l.table ? <div className="gr-card"><table className="gr-tab"><thead><tr>{l.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead><tbody>{l.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table></div> : null}
    <div className="gr-card"><h3>Typowe błędy</h3><ul>{l.mistakes.map((x, i) => <li key={i}>{x}</li>)}</ul>{l.exceptions.length ? <><h3>Wyjątki</h3><ul>{l.exceptions.map((x, i) => <li key={i}>{x}</li>)}</ul></> : null}<h3>Jak zapamiętać?</h3><ul>{l.tips.map((x, i) => <li key={i}>{x}</li>)}</ul></div>
    <div className="gr-card"><h3>Sprawdź się</h3><p>{l.check.q}</p><div className="gr-opts">{l.check.opts.map((o, i) => <button key={i} className={'gr-opt' + (pick === i ? (i === l.check.ok ? ' good' : ' bad') : '')} onClick={() => setPick(i)}>{o}</button>)}</div>{pick != null ? <p className="gr-expl">{(pick === l.check.ok ? 'Tak! ' : 'Jeszcze nie. ') + l.check.ex}</p> : null}</div>
    <div className="row"><button className="primary" onClick={onPractice}>🎮 Ćwicz to</button><button className="soft" onClick={onSave} aria-pressed={saved}>{saved ? '⭐ Zapisane do powtórki' : '☆ Zapisz do powtórki'}</button></div></div>;
}

/* ---- jedno zadanie: wszystkie typy rozwiązywane dotykiem */
function Play({ t, idx, n, timer, dzName, onAnswer, onNext, onLesson, retry }: { retry?:boolean; t: GTask; idx: number; n: number; timer: boolean; dzName: string; onAnswer: (ok: boolean, sec: number, picked?: string) => void; onNext: () => void; onLesson: (id: string) => void }) {
  const t0 = useRef(Date.now()); const [A, setA] = useState<Answer>({}); const [res, setRes] = useState<boolean | null>(null); const [tick, setTick] = useState(0);
  const seed = hash(t.id);
  // Mieszamy tylko prezentację. Indeksy klucza i identyfikatory zadań są stałe.
  const options = useMemo(() => t.t === 'choice' || t.t === 'fix'
    ? shuf(t.opts.map((o, i) => ({o, i})), seed) : [], [t.id]);
  const poolB = useMemo(() => t.t === 'build' ? shuf([...t.parts, ...t.wrong], seed) : [], [t.id]);
  const rightP = useMemo(() => t.t === 'pairs' ? shuf(t.pairs.map((p, i) => [p[1], i] as [string, number]), seed) : [], [t.id]);
  useEffect(() => { if (!timer || res !== null) return; const h = setInterval(() => setTick(x => x + 1), 1000); return () => clearInterval(h); }, [t.id, timer, res]);
  const ready = (() => { switch (t.t) { case 'pick': return (A.pick?.length || 0) > 0; case 'sort': return (A.sort?.filter(x => x != null).length || 0) === t.items.length; case 'choice': return A.choice != null; case 'build': return (A.build?.length || 0) >= 2; case 'fix': return !!A.fix && A.fix.opt >= 0; case 'map': return t.labels.every((l,i) => l < 0 || A.map?.[i] != null); case 'pairs': return (A.pairs?.filter(x => x != null).length || 0) === t.pairs.length; case 'gap': return !!A.gap?.trim(); } })();
  const submit = () => { const ok = check(t, A); setRes(ok); onAnswer(ok, Math.round((Date.now() - t0.current) / 1000), t.t === 'choice' && A.choice != null ? t.opts[A.choice] : undefined); };
  const tog = (arr: number[] | undefined, i: number) => (arr || []).includes(i) ? (arr || []).filter(x => x !== i) : [...(arr || []), i];
  const set = (key: 'sort' | 'map' | 'pairs', len: number, i: number, v: number) => { const a = [...(A[key] || Array(len).fill(undefined))]; a[i] = v; setA({ ...A, [key]: a as number[] }); };
  const lock = res !== null;
  const body = (() => {
    switch (t.t) {
      case 'pick': return <div className="gr-chips">{t.words.map((w, i) => <button key={i} disabled={lock} aria-pressed={String(!!A.pick?.includes(i))} className={'gr-w' + (A.pick?.includes(i) ? ' on' : '') + (lock && t.ok.includes(i) ? ' good' : '') + (lock && A.pick?.includes(i) && !t.ok.includes(i) ? ' bad' : '')} onClick={() => setA({ pick: tog(A.pick, i) })}>{w}</button>)}</div>;
      case 'sort': return <div className="gr-stack">{t.items.map((it, i) => <div key={i} className="gr-line" role="group" aria-label={it}><b>{it}</b><div className="gr-chips">{t.cats.map((c, k) => <button key={k} disabled={lock} aria-pressed={String(A.sort?.[i] === k)} className={'gr-opt' + (A.sort?.[i] === k ? ' on' : '') + (lock && t.ok[i] === k ? ' good' : '') + (lock && A.sort?.[i] === k && t.ok[i] !== k ? ' bad' : '')} onClick={() => set('sort', t.items.length, i, k)}>{c}</button>)}</div></div>)}</div>;
      case 'choice': return <><p className="gr-text">{mark(t.text)}</p><div className="gr-opts">{options.map(({o, i}) => <button key={i} disabled={lock} aria-pressed={String(A.choice === i)} className={'gr-opt' + (A.choice === i ? ' on' : '') + (lock && t.ok.includes(i) ? ' good' : '') + (lock && A.choice === i && !t.ok.includes(i) ? ' bad' : '')} onClick={() => setA({ choice: i })}>{o}</button>)}</div></>;
      case 'build': return <><p className="gr-text gr-built" aria-live="polite">{A.build?.length ? A.build.join(' ') + t.end : 'Stuknij cząstki w wybranej kolejności (szyk jest dowolny).'}</p>
        <div className="gr-chips">{poolB.map((p, i) => { const used = (A.build || []).includes(p); return <button key={i} disabled={lock} className={'gr-w' + (used ? ' on' : '')} onClick={() => setA({ build: used ? (A.build || []).filter(x => x !== p) : [...(A.build || []), p] })}>{p}</button>; })}</div>
        {lock ? <p className="gr-expl">{`Przykład: ${t.model}`}</p> : <button className="ghost" onClick={() => setA({ build: [] })}>Wyczyść</button>}</>;
      case 'fix': return <><div className="gr-chips">{t.words.map((w, i) => <button key={i} disabled={lock} className={'gr-w' + (A.fix?.word === i ? ' on' : '') + (lock && i === t.bad ? ' good' : '')} onClick={() => setA({ fix: { word: i, opt: -1 } })}>{w}</button>)}</div>
        {A.fix ? <><p>Jak powinno być?</p><div className="gr-opts">{options.map(({o, i}) => <button key={i} disabled={lock} className={'gr-opt' + (A.fix!.opt === i ? ' on' : '') + (lock && t.ok.includes(i) ? ' good' : '')} onClick={() => setA({ fix: { word: A.fix!.word, opt: i } })}>{o}</button>)}</div></> : <p className="gr-note">Najpierw dotknij błędnego wyrazu.</p>}</>;
      case 'map': return <div className="gr-stack">{t.units.map((u, i) => t.labels[i] < 0 ? <span key={i}>{u}</span> : <div key={i} className="gr-line" role="group" aria-label={u}><b>{u}</b><div className="gr-chips">{t.cats.map((c, k) => <button key={k} disabled={lock} aria-pressed={String(A.map?.[i] === k)} className={'gr-opt' + (A.map?.[i] === k ? ' on' : '') + (lock && t.labels[i] === k ? ' good' : '') + (lock && A.map?.[i] === k && t.labels[i] !== k ? ' bad' : '')} onClick={() => set('map', t.units.length, i, k)}>{c}</button>)}</div></div>)}</div>;
      case 'pairs': return <div className="gr-stack">{t.pairs.map((p, i) => <div key={i} className="gr-line" role="group" aria-label={p[0]}><b>{p[0]}</b><div className="gr-chips">{rightP.map(([txt, orig]) => <button key={orig} disabled={lock} aria-pressed={String(A.pairs?.[i] === orig)} className={'gr-opt' + (A.pairs?.[i] === orig ? ' on' : '') + (lock && orig === i ? ' good' : '') + (lock && A.pairs?.[i] === orig && orig !== i ? ' bad' : '')} onClick={() => set('pairs', t.pairs.length, i, orig)}>{txt}</button>)}</div></div>)}</div>;
      case 'gap': return <><p className="gr-text">{t.text.split('___').map((x, i, a) => <span key={i}>{x}{i < a.length - 1 ? <input className="gr-gap" disabled={lock} value={A.gap || ''} onChange={(e: any) => setA({ gap: e.target.value })} aria-label="Brakująca forma" autoCapitalize="none" autoComplete="off" /> : null}</span>)}</p>{t.hint ? <p className="gr-note">{`Podpowiedź: ${t.hint}`}</p> : null}{lock ? <p className="gr-expl">{`Poprawnie: ${t.ok.join(' / ')}`}</p> : null}</>;
    }
  })();
  return <div className="gr-card gr-play" style={{ '--gc': `var(--gr-${DZ[t.d].color})` } as any}>
    <div className="gr-prog" role="progressbar" aria-label="Postęp rundy" aria-valuemin={0} aria-valuetext={`Zadanie ${idx + 1} z ${n}`} aria-valuemax={n} aria-valuenow={idx + 1}><i style={{ width: `${100 * (idx + 1) / n}%` }} /></div>
    <p className="gr-meta">{`${idx + 1}/${n} · ${dzName} · ${MECHS.find(m => m.id === mechOf(t, 'train'))!.name}`}{timer ? ` · ⏱ ${Math.round((Date.now() - t0.current) / 1000) + 0 * tick} s` : ''}<span className="gr-kl">{`poziom ${t.lvl} · kl. ${t.kl[0]}–${t.kl[1]}`}{t.ext ? ' · rozszerzenie' : ''}</span></p>
    <h3 className="gr-cmd">{t.cmd}</h3>{t.t === 'build' && t.first ? <p>Zacznij od „{t.first}”.</p> : null}{body}
    {lock ? <div className={'gr-fb ' + (res ? 'good' : 'bad')} role="status"><b>{res ? '✓ Dobrze!' : 'Jeszcze nie – to się zdarza każdemu.'}</b><p>{t.ex}</p>{!res && t.err ? <p><i>{t.err}</i></p> : null}<div className="gr-chips"><button className="soft" onClick={() => onLesson(t.lesson)}>📖 Zobacz lekcję</button></div></div> : null}
    <div className="row">{lock ? <button className="primary" onClick={onNext}>{retry?'Spróbuj ponownie':idx + 1 >= n ? 'Zakończ' : 'Dalej →'}</button> : <button className="primary" disabled={!ready} onClick={submit}>Sprawdź</button>}</div></div>;
}
function CourierCity({pool,record,award}:{pool:GTask[],award:(id:string)=>void,record:(t:GTask,ok:boolean,sec:number,picked?:string)=>void}){
 const [zone,go]=useState(-1)
 const [page,setPage]=useState<'map'|'area'|'run'>('map')
 const [attempt,retry]=useState(0)
 const [batch,queue]=useState<GTask[]>([])
 const [idx,at]=useState(0)
 const [status,mark]=useState<'ok'|'wrong'|'error'|''>('')
 const [notice,notify]=useState('')
 const [lesson,learn]=useState('')
 const [seen,update]=useState(()=>{try{return receipts()}catch{return null}})
 const cards=useMemo(()=>areas.map(([code,name,desc],i)=>{
  const list=i?district(pool,code):[]
  const done=i?list.filter(t=>seen?.has(t.id)).length:nounSummary().done
  return {name,desc,list,done,total:i?list.length:184}
 }),[pool,seen,page])
 if(!seen)return <p role="alert">Nie udało się odczytać postępów. Zapis pozostał bez zmian.</p>
 const done=cards.reduce((n,x)=>n+x.done,0),total=cards.reduce((n,x)=>n+x.total,0)
 const area=cards[zone]
 function open(where:'map'|'area'|'run'){
  setPage(where);learn('');mark('')
  requestAnimationFrame(()=>document.querySelector('.gr-bar')?.scrollIntoView({block:'start'}))
 }
 if(page==='map')return <section className="city">
  <header className="city-head"><div><small>MAPA MIASTA</small><h2>{done} / {total}</h2><span>Dostarczone przesyłki</span></div><img src={assets[8]} alt=""/></header>
  <div className="city-route">{cards.map(({name,desc,done,total},i)=><button key={name} onClick={()=>{go(i);notify('');open('area')}}>
    <span className="city-pin">{String(i+1).padStart(2,'0')}</span>
    <span><b>{name}</b><small>{desc}</small><progress max={total||1} value={done}/></span>
    <span>{done}/{total} ›</span>
  </button>)}</div></section>
 const map=<button className="soft" onClick={()=>open('map')}>‹ Mapa miasta</button>
 if(page==='area'){
  const noun=nounSummary(),parts=stages(area.list,seen)
  const active=parts.find(p=>p.pending.length)
  return <section className="city">{map}<div className="gr-card city-stage">
   <h2>{area.name}</h2><b>{area.done} / {area.total} · Zostało {area.total-area.done}</b>
   {notice&&<p role="status">{notice}</p>}
   {(zone?parts.map(p=>({name:p.label,done:p.done,n:p.total})):noun.parts).map((p,i)=>{
     const locked=zone?!!active&&parts.indexOf(active)<i:noun.parts.slice(0,i).some(k=>k.done<k.n)&&p.done===0
     return <div key={p.name}><small>{i+1}. {p.name} · {p.done}/{p.n} {locked?'· później':p.done===p.n?'· gotowe':''}</small><progress max={p.n} value={p.done}/></div>
   })}
   <button className="primary" disabled={!area.total} onClick={()=>{
    if(zone){queue((active?.pending||area.list).slice(0,8));at(0);retry(0)}
    open('run')
   }}>{area.done===area.total?(zone?'Powtórz serię':'Podsumowanie'):area.done?'Kontynuuj':'Rozpocznij'} {zone&&active?'· '+Math.min(8,active.pending.length)+' przesyłek':''} →</button>
  </div></section>
 }
 if(!zone)return <section className="city">{map}<Courier award={award} onMap={()=>open('map')}/></section>
 const t=batch[idx]
 return <section className="city">{map}
 <Play key={t.id+'-'+attempt} t={t} retry={status==='wrong'||status==='error'} idx={idx} n={batch.length} timer={false} dzName={area.name}
  onLesson={learn} onAnswer={(ok,sec,picked)=>{
   try{
    if(ok)update(delivered(t.id))
    record(t,ok,sec,picked);mark(ok?'ok':'wrong')
   }catch{mark('error')}
  }} onNext={()=>{
   learn('')
   if(status!=='ok'){retry(attempt+1);mark('');return}
   if(idx+1===batch.length){notify('Seria zakończona · '+batch.length+' przesyłek');open('area')}
   else{at(idx+1);mark('')}
  }}/>
  {status==='wrong'&&<small>Po przeczytaniu wyjaśnienia spróbuj ponownie.</small>}
  {status==='error'&&<p role="alert">Błąd zapisu. Sprawdź wolne miejsce.</p>}
  {lesson&&LESSON[lesson]&&<div className="gr-card"><h3>{LESSON[lesson].title}</h3><p>{LESSON[lesson].def}</p></div>}
 </section>
}
