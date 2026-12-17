import {ui} from '../i18n';
/* React (V3): gra – stan silnika (core/games.ts: logika rund) w komponencie, licznik czasu w useEffect,
   zakończenie zgłaszane raz (zaraz po ruchu, który kończy grę), sygnał dobrze/źle, „Zagraj jeszcze raz”.
   Plansza rundy: HTML z silnika (view) renderowany jako drzewo React (HtmlTree). */
import { useEffect, useRef, useState } from 'react';
import { makeEngine, signal, type Engine, type GameDef } from '../core/games';
import type { Dzial } from '../core/types';
import { HtmlTree } from './react';

export function GameHost({ g, dz, finish, best, exitLabel, onExit }: { g: GameDef; dz: Dzial; finish: (pct: number, label: string) => void; best: () => number | null; exitLabel: string; onExit: () => void }) {
  const [gen, setGen] = useState(0), [tick, setTick] = useState(0);
  const st = useRef<{ gen: number; e: Engine; reported: boolean } | null>(null);
  if (!st.current || st.current.gen !== gen) st.current = { gen, e: makeEngine(g, dz), reported: false };
  const e = st.current.e;
  const root = useRef<HTMLDivElement | null>(null);
  const pctOf = () => Math.round(100 * Math.min(e.score, e.total) / Math.max(1, e.total));
  const report = () => { const s = st.current!; if (s.e.over && !s.reported) { s.reported = true; finish(pctOf(), s.e.result?.() || `${s.e.score} / ${s.e.total}`); } };
  useEffect(() => {
    if (!e.tick) return;
    const id = setInterval(() => { if (e.over) { clearInterval(id); return; } e.tick!(); report(); setTick(x => x + 1); }, 1000);
    return () => clearInterval(id);
  }, [gen]);
  const click = (ev: any) => {
    const el = (ev.target as Element).closest('[data-g]') as HTMLButtonElement | null; if (!el || !root.current?.contains(el) || el.disabled) return;
    const a = el.dataset.g!, v = el.dataset.v ?? '';
    if (a === 'exit') { onExit(); return; }
    if (a === 'again') { setGen(x => x + 1); return; }
    const before = { fb: (e as any).fb, score: e.score, answered: (e as any).answered };
    e.on(a, v); report(); setTick(x => x + 1);
    const fb = (e as any).fb, kind = fb && fb !== before.fb ? (fb.ok ? 'ok' : 'bad') : e.score > before.score ? 'ok' : (e as any).answered > before.answered ? 'bad' : '';
    if (kind && root.current) signal(root.current, kind);
  };
  if (e.over) {
    const pct = pctOf(), stars = pct >= 90 ? 3 : pct >= 60 ? 2 : pct >= 30 ? 1 : 0, b = best();
    return <div id="game-root" ref={root} onClick={click}><section className="g-end card"><div className="g-stars" aria-label={`${stars} z 3 gwiazdek`}>{'★'.repeat(stars) + '☆'.repeat(3 - stars)}</div><h2>{pct >= 90 ? 'Mistrzowsko!' : pct >= 60 ? 'Dobra robota!' : 'Ćwiczymy dalej!'}</h2>
      <p className="g-res"><span dangerouslySetInnerHTML={{ __html: e.result?.() || `Dobrze: ${e.score} z ${e.total}` }} />{' · '}<b>{`${pct}%`}</b></p>{b != null ? <p className="note">{`Twój najlepszy wynik w tej grze: ${b}%`}</p> : null}
      <div className="g-acts"><button className="g-btn pri" data-g="again" data-v="">{ui("Zagraj jeszcze raz")}</button><button className="g-btn soft" data-g="exit" data-v="">{exitLabel}</button></div></section></div>;
  }
  return <div id="game-root" ref={root} onClick={click}><section className="g-wrap card"><div className="g-top"><b>{`${g.icon} ${g.name}`}</b>{e.total < 100 ? <><span className="g-prog" aria-label={`Runda ${Math.min(e.done + 1, e.total)} z ${e.total}`}><i style={{ width: `${Math.round(100 * e.done / e.total)}%` }} /></span><span className="g-cnt">{`${Math.min(e.done + 1, e.total)}/${e.total}`}</span></> : null}<span className="g-score">{`★ ${e.score}`}</span></div>
    <HtmlTree html={e.view()} seq={tick} /></section></div>;
}
