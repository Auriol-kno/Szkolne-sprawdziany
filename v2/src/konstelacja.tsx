import {Luna} from './luna'
/* KONSTELACJA – mapa wiedzy (5 przedmiotów × 15 gwiazd) i gra „Zbuduj sieć”.
   Mapa: przeciąganie = przesuwanie, uszczypnięcie / kółko / + − = skalowanie. Ukończone ścieżki rysowane kolorem przedmiotu.
   Gwiazda: pojęcie w środku, orbity z relacjami, karty z pułapkami i wyjaśnieniem błędu. Bez limitu czasu. */
import { useEffect, useRef, useState } from 'react';
import { KONST, PARENTS, TIER, type KSubj, type Star } from '../content/konstelacja';
import { K_SUBJ, K_THEME, K_W, NODE_R, kLoad, kStore, nState, kCount, kTotal, kAll, kFinish, kHub, kPos, kFocus, type KSave, type NState } from './core/konst';
import { addSession } from './core/store';
import { logHist } from './core/history';

type Cam = { k: number; x: number; y: number }; /* punkt ekranu (w jednostkach viewBox) = świat · k + (x, y) */
const FIT: Cam = { k: 1, x: 0, y: 0 };
const INK = '#111111', LOCK_BG = '#efece4', LOCK_LINE = '#8f8a80', DIM = '#c8c2b4';
const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const focusCam = (s: KSubj): Cam => { const [cx, cy] = kFocus(s), k = K_W / 820; return { k, x: -cx * k, y: -cy * k }; };
const hex = (cx: number, cy: number, r: number) => Array.from({ length: 6 }, (_, i) => { const a = (-90 + 60 * i) * Math.PI / 180; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
/** podział tytułu na linie (max 3) */
function lines(t: string, max = 10): string[] {
  const out: string[] = [];
  for (const w of t.split(' ')) { const l = out.length - 1; if (l >= 0 && (out[l] + ' ' + w).length <= max) out[l] += ' ' + w; else out.push(w); }
  return out.length > 3 ? [...out.slice(0, 2), out.slice(2).join(' ')] : out;
}
function Label({ x, y, text, size, weight = 800, w = NODE_R * 1.68 }: { x: number; y: number; text: string; size: number; weight?: number; w?: number }) {
  const ls = lines(text), lh = size * 1.12, y0 = y - (ls.length - 1) * lh / 2;
  return <text x={x} textAnchor="middle" fontWeight={weight} fill={INK} style={{ fontFamily: '"Space Grotesk",system-ui,sans-serif' }}>
    {ls.map((l, j) => <tspan key={j} x={x} y={y0 + j * lh} dominantBaseline="middle" fontSize={Math.min(size, w / (l.length * 0.58))}>{l}</tspan>)}
  </text>;
}

export function Konst() {
  const [sky,openSky]=useState(-1)
  const [save, setSave] = useState<KSave>(() => kLoad());
  const [play, setPlay] = useState<{ s: KSubj; i: number } | null>(null);
  const [note, setNote] = useState('');
  if(sky>=0)return <Luna start={sky} back={()=>{openSky(-1);window.scrollTo(0,0)}}/>
  if (play) {
    const star = KONST[play.s][play.i];
    return <KStar key={star.id} subj={play.s} star={star} onBack={() => setPlay(null)} onDone={(p, m) => {
      const { save: n, opened } = kFinish(save, play.s, star, p, m);
      kStore(n); setSave(n);
      logHist('game', `Konstelacja: ${star.t} (${p}/${m})`);
      addSession({ subj: play.s, dzial: star.s[0][3], mode: 'game', label: `Konstelacja · ${star.t}`, pts: p, max: m, pct: Math.round(100 * p / m) });
      setNote(opened.length ? `Otwarte nowe gwiazdy: ${opened.map(i => KONST[play.s][i].t).join(', ')}.` : '');
      return opened.length;
    }} />;
  }
  return <KMap sky={openSky} save={save} note={note} onOpen={(s, i) => { const n = { ...save, last: s }; kStore(n); setSave(n); setNote(''); setPlay({ s, i }); }} />;
}

function KMap({ save, note, onOpen, sky }: { sky:(n:number)=>void;  save: KSave; note: string; onOpen: (s: KSubj, i: number) => void }) {
  const [cam, setCam] = useState<Cam>(() => save.last ? focusCam(save.last) : FIT);
  const [sel, setSel] = useState<KSubj | null>(save.last || null);
  const [msg, setMsg] = useState(note || 'Stuknij przedmiot, by przybliżyć jego gałąź. Przeciągnij, by przesunąć mapę, uszczypnij albo użyj + i −, by ją skalować.');
  const svg = useRef<SVGSVGElement | null>(null), camRef = useRef(cam), anim = useRef(0);
  const ptr = useRef(new Map<number, { x: number; y: number }>());
  const tap = useRef<{ moved: number; el: Element | null } | null>(null);
  camRef.current = cam;
  const unit = () => { const r = svg.current!.getBoundingClientRect(); return K_W / Math.min(r.width, r.height); };
  const toView = (cx: number, cy: number): [number, number] => { const r = svg.current!.getBoundingClientRect(), u = unit(); return [(cx - r.left - r.width / 2) * u, (cy - r.top - r.height / 2) * u]; };
  const clampK = (k: number) => Math.min(6, Math.max(0.8, k));
  const zoomAt = (f: number, vx = 0, vy = 0) => setCam(c => { const k = clampK(c.k * f), r = k / c.k; return { k, x: vx - (vx - c.x) * r, y: vy - (vy - c.y) * r }; });
  /** płynne przejście kamery (bez animacji przy prefers-reduced-motion) */
  const flyTo = (to: Cam) => {
    cancelAnimationFrame(anim.current);
    if (reduced()) { setCam(to); return; }
    const from = camRef.current, t0 = performance.now();
    const step = (t: number) => { const p = Math.min(1, (t - t0) / 380), e = 1 - (1 - p) ** 3; setCam({ k: from.k + (to.k - from.k) * e, x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e }); if (p < 1) anim.current = requestAnimationFrame(step); };
    anim.current = requestAnimationFrame(step);
  };
  const focus = (s: KSubj | null) => { setSel(s); flyTo(s ? focusCam(s) : FIT); if (s) setMsg(`${K_THEME[s].name}: ukończone ${kCount(save, s)} z 15. Zacznij od dowolnej otwartej gwiazdy.`); };
  useEffect(() => {
    const el = svg.current; if (!el) return;
    const wheel = (e: WheelEvent) => { e.preventDefault(); const [vx, vy] = toView(e.clientX, e.clientY); zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, vx, vy); };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => { el.removeEventListener('wheel', wheel); cancelAnimationFrame(anim.current); };
  }, []);
  const act = (el: Element | null) => {
    const k = el?.getAttribute('data-k'); if (!k) return;
    const [kind, s, i] = k.split(':') as [string, KSubj, string];
    if (kind === 'all') return focus(null);
    if (kind === 'hub') return focus(s);
    const n = +i, st = nState(save, s, n);
    if (st === 'locked') { setMsg(`„${KONST[s][n].t}” jest jeszcze zamknięta. Otworzysz ją po ukończeniu: ${PARENTS[n].map(p => `„${KONST[s][p].t}”`).join(' albo ')}.`); return; }
    onOpen(s, n);
  };
  const down = (e: PointerEvent) => {
    cancelAnimationFrame(anim.current);
    ptr.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    tap.current = ptr.current.size === 1 ? { moved: 0, el: (e.target as Element).closest('[data-k]') } : { moved: 99, el: null };
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    const prev = ptr.current.get(e.pointerId); if (!prev) return;
    const cur = { x: e.clientX, y: e.clientY };
    if (ptr.current.size === 1) {
      const u = unit(), dx = (cur.x - prev.x) * u, dy = (cur.y - prev.y) * u;
      if (tap.current) tap.current.moved += Math.abs(cur.x - prev.x) + Math.abs(cur.y - prev.y);
      ptr.current.set(e.pointerId, cur);
      if (!tap.current || tap.current.moved > 6) setCam(c => ({ ...c, x: c.x + dx, y: c.y + dy }));
      return;
    }
    const other = [...ptr.current.entries()].find(([id]) => id !== e.pointerId)?.[1]; ptr.current.set(e.pointerId, cur); if (!other) return;
    const d0 = Math.hypot(prev.x - other.x, prev.y - other.y), d1 = Math.hypot(cur.x - other.x, cur.y - other.y); if (d0 < 4) return;
    const [mx0, my0] = toView((prev.x + other.x) / 2, (prev.y + other.y) / 2), [mx1, my1] = toView((cur.x + other.x) / 2, (cur.y + other.y) / 2);
    setCam(c => { const k = clampK(c.k * d1 / d0), r = k / c.k; return { k, x: mx1 - (mx0 - c.x) * r, y: my1 - (my0 - c.y) * r }; });
  };
  const up = (e: PointerEvent) => {
    ptr.current.delete(e.pointerId);
    if (!ptr.current.size) { const t = tap.current; tap.current = null; if (t && t.moved <= 6) act(t.el); }
  };
  const key = (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act((e.target as Element).closest('[data-k]')); } };

  const total = kTotal(save), all = kAll();
  const nextUp = (sel ? [sel] : K_SUBJ).flatMap(s => KONST[s].map((x, i) => ({ s, i, x })).filter(o => nState(save, o.s, o.i) === 'open')).slice(0, 8);
  const edge = (a: NState | 'hub', b: NState) => a !== 'locked' && b === 'done' && (a === 'done' || a === 'hub') ? { s: '', w: 13, d: undefined } : (a === 'done' || a === 'hub') && b === 'open' ? { s: INK, w: 5, d: '16 12' } : { s: DIM, w: 4, d: undefined };
  return <div className="kst kst-home">
    <section className="kst-head">
      <p className="kst-eye">KlasaUp 4 · Konstelacja wiedzy</p>
      <h1>Mapa wiedzy</h1>
      <p className="kst-lead">Każdy przedmiot ma 15 gwiazd. Przejdź wszystkie – do trudniejszych prowadzi kilka dróg.</p>
      <div className="kst-total" aria-label={`Ukończone gwiazdy: ${total} z ${all}`}><b>{total}</b> / {all} gwiazd</div>
    </section>
    <div className="luEntry"><button onClick={()=>{sky(0);window.scrollTo(0,0)}}>☾ Kalendarz pełni</button><button onClick={()=>{sky(2);window.scrollTo(0,0)}}>✧ Gwiazdozbiory</button></div>
    <div className="kst-chips" role="group" aria-label="Przedmioty">
      {K_SUBJ.map(s => <button key={s} type="button" className="kst-chip" aria-pressed={sel === s} style={{ background: sel === s ? K_THEME[s].center : K_THEME[s].bg }} onClick={() => focus(sel === s ? null : s)}>
        {K_THEME[s].name} <small>{kCount(save, s)}/15</small></button>)}
    </div>
    <div className="kst-mapwrap">
      <svg ref={svg} className="kst-map" viewBox={`${-K_W / 2} ${-K_W / 2} ${K_W} ${K_W}`} role="group" aria-label="Mapa wiedzy – przedmioty i gwiazdy"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}>
        <g transform={`translate(${cam.x.toFixed(2)} ${cam.y.toFixed(2)}) scale(${cam.k.toFixed(4)})`}>
          {K_SUBJ.map(s => { const [hx, hy] = kHub(s); return <line key={s} x1={0} y1={0} x2={hx} y2={hy} stroke={INK} strokeWidth={6} />; })}
          {K_SUBJ.map(s => { const th = K_THEME[s], st = KONST[s].map((_, i) => nState(save, s, i)), [hx, hy] = kHub(s);
            return <g key={s}>
              {KONST[s].map((_, i) => { const [x, y] = kPos(s, i); return (PARENTS[i].length ? PARENTS[i] : [-1]).map(p => {
                const [px, py] = p < 0 ? [hx, hy] : kPos(s, p), e = edge(p < 0 ? 'hub' : st[p], st[i]);
                return <line key={`${i}-${p}`} x1={px} y1={py} x2={x} y2={y} stroke={e.s || th.primary} strokeWidth={e.w} strokeDasharray={e.d} strokeLinecap="round" />; }); })}
              <g data-k={`hub:${s}`} role="button" tabIndex={0} aria-label={`${th.name}: ukończone ${kCount(save, s)} z 15. Przybliż gałąź.`} className="kst-node">
                <polygon points={hex(hx + 8, hy + 8, 96)} fill={INK} />
                <polygon points={hex(hx, hy, 96)} fill={th.center} stroke={INK} strokeWidth={6} />
                <Label x={hx} y={hy - 14} text={th.name} size={30} weight={900} w={150} />
                <text x={hx} y={hy + 36} textAnchor="middle" fontSize={26} fontWeight={800} fill={INK}>{kCount(save, s)} / 15</text>
              </g>
              {KONST[s].map((x, i) => { const [cx, cy] = kPos(s, i), n = st[i], boss = TIER[i] === 5;
                const lbl = `${x.t}${boss ? ' (mistrz)' : ''}: ${n === 'done' ? 'ukończona' : n === 'open' ? 'otwarta' : 'zamknięta'}`;
                return <g key={x.id} data-k={`node:${s}:${i}`} role="button" tabIndex={0} aria-label={lbl} className="kst-node">
                  {n === 'open' && <polygon points={hex(cx, cy, NODE_R + 16)} fill="none" stroke={th.primary} strokeWidth={6} strokeDasharray="10 8" />}
                  {n !== 'locked' && <polygon points={hex(cx + 7, cy + 7, NODE_R)} fill={INK} />}
                  <polygon points={hex(cx, cy, NODE_R)} fill={n === 'done' ? th.center : n === 'open' ? '#ffffff' : LOCK_BG} stroke={n === 'locked' ? LOCK_LINE : INK} strokeWidth={n === 'locked' ? 4 : 6} strokeDasharray={n === 'locked' ? '9 7' : undefined} />
                  <Label x={cx} y={cy + 4} text={x.t} size={22} />
                  {n === 'done' && <g><circle cx={cx + 52} cy={cy - 46} r={19} fill={INK} /><path d={`M${cx + 43} ${cy - 46}l6 6 11-12`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
                  {n === 'locked' && <path d={`M${cx - 9} ${cy - 44}v-6a9 9 0 0 1 18 0v6M${cx - 13} ${cy - 44}h26v16h-26z`} fill="none" stroke={LOCK_LINE} strokeWidth={4} />}
                  {boss && <text x={cx} y={cy + NODE_R + 30} textAnchor="middle" fontSize={22} fontWeight={900} fill={INK}>★ MISTRZ</text>}
                </g>; })}
            </g>; })}
          <g data-k="all" role="button" tabIndex={0} aria-label="Pokaż całą mapę" className="kst-node">
            <polygon points={hex(10, 10, 118)} fill={INK} />
            <polygon points={hex(0, 0, 118)} fill="#ffffff" stroke={INK} strokeWidth={7} />
            <text x={0} y={-22} textAnchor="middle" fontSize={34} fontWeight={900} fill={INK}>KlasaUp 4</text>
            <text x={0} y={22} textAnchor="middle" fontSize={24} fontWeight={700} fill={INK}>Mapa wiedzy</text>
            <text x={0} y={60} textAnchor="middle" fontSize={24} fontWeight={800} fill={INK}>{total} / {all}</text>
          </g>
        </g>
      </svg>
      <div className="kst-zoom">
        <button type="button" aria-label="Przybliż" onClick={() => zoomAt(1.35)}>+</button>
        <button type="button" aria-label="Oddal" onClick={() => zoomAt(1 / 1.35)}>−</button>
        <button type="button" className="kst-all" onClick={() => focus(null)}>Cała mapa</button>
      </div>
    </div>
    <p className="kst-status" role="status" aria-live="polite">{msg}</p>
    <div className="kst-legend" aria-hidden="true"><span><i className="lg-done" />ukończona</span><span><i className="lg-open" />otwarta</span><span><i className="lg-lock" />zamknięta</span><span><i className="lg-path" />przebyta ścieżka</span></div>
    {nextUp.length > 0 && <section className="kst-next"><h2>Otwarte gwiazdy{sel ? ` · ${K_THEME[sel].name}` : ''}</h2>
      <div className="kst-next-g">{nextUp.map(o => <button key={o.x.id} type="button" className="kst-nb" style={{ background: K_THEME[o.s].bg }} onClick={() => onOpen(o.s, o.i)}>
        <small>{K_THEME[o.s].name}{TIER[o.i] === 5 ? ' · mistrz' : ''}</small><b>{o.x.t}</b></button>)}</div></section>}
  </div>;
}

const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let j = b.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)); [b[j], b[k]] = [b[k], b[j]]; } return b; };
const pos = (n: number, k: number): [number, number] => { const a = ((n === 4 ? -135 : -90) + k * 360 / n) * Math.PI / 180; return [50 + 35 * Math.cos(a), 50 + 35 * Math.sin(a)]; };
type Card = { text: string; slot?: number; why?: string };

function KStar({ subj, star, onBack, onDone }: { subj: KSubj; star: Star; onBack: () => void; onDone: (p: number, m: number) => number }) {
  const th = K_THEME[subj];
  const [deck, setDeck] = useState<Card[]>(() => shuffle([...star.s.map((o, k) => ({ text: o[1], slot: k })), ...star.x.map(([text, why]) => ({ text, why }))]));
  const [sel, setSel] = useState(-1), [filled, setFilled] = useState<Set<number>>(new Set()), [wrong, setWrong] = useState<Set<number>>(new Set()), [hints, setHints] = useState<Set<number>>(new Set());
  const [bad, setBad] = useState(-1), [done, setDone] = useState(false), [msg, setMsg] = useState('Wybierz kartę, a potem orbitę, do której pasuje.');
  const n = star.s.length;
  const restart = () => { setDeck(shuffle(deck)); setSel(-1); setFilled(new Set()); setWrong(new Set()); setHints(new Set()); setBad(-1); setDone(false); setMsg('Wybierz kartę, a potem orbitę, do której pasuje.'); };
  const place = (k: number) => {
    if (done) return; if (sel < 0) { setMsg('Najpierw wybierz kartę.'); return; }
    const d = deck[sel];
    if (d.slot === k) {
      const f = new Set(filled).add(k); setFilled(f); setSel(-1); setBad(-1);
      if (f.size === n) {
        const p = star.s.filter((_, j) => !wrong.has(j) && !hints.has(j)).length, opened = onDone(p, n);
        setDone(true); setMsg(`Gwiazda gotowa! Bez pomyłki: ${p} / ${n} orbit.${opened ? ` Otworzyłeś ${opened} ${opened === 1 ? 'nową gwiazdę' : opened < 5 ? 'nowe gwiazdy' : 'nowych gwiazd'} na mapie.` : ''}`);
      } else setMsg('Dobrze! ' + star.s[k][4]);
      return;
    }
    setWrong(new Set(wrong).add(k)); setBad(k);
    setMsg(`Nie pasuje do „${star.s[k][0]}”. ${d.why || 'Ta karta należy do innej orbity.'}`);
  };
  const hint = () => {
    const d = deck[sel]; if (d?.why) { setMsg('Ta karta to pułapka: ' + d.why); return; }
    const k = d && d.slot != null && !filled.has(d.slot) ? d.slot : star.s.findIndex((_, j) => !filled.has(j)); if (k < 0) return;
    setHints(new Set(hints).add(k)); setMsg(`Podpowiedź do „${star.s[k][0]}”: ${star.s[k][4]}`);
  };
  const vars = { '--k-bg': th.bg, '--k-center': th.center, '--k-filled': th.filled, '--k-hot': th.hot, '--k-primary': th.primary } as Record<string, string>;
  return <div className="kst kst-play" style={vars}>
    <div className="kst-top"><button type="button" className="kst-back" onClick={onBack}>← Mapa wiedzy</button><span className="kst-pill">Orbity {filled.size} / {n}</span></div>
    <p className="kst-eye">{th.name} · Konstelacja{TIER[KONST[subj].indexOf(star)] === 5 ? ' · mistrz' : ''}</p>
    <h1>Zbuduj sieć: {star.t}</h1>
    <div className="kst-board">
      <svg viewBox="0 0 100 100" aria-hidden="true">{star.s.map((_, k) => { const [x, y] = pos(n, k); return <line key={k} x1={50} y1={50} x2={x} y2={y} stroke={INK} strokeWidth={filled.has(k) ? 1.1 : 0.7} strokeLinecap="round" strokeDasharray={filled.has(k) ? undefined : '2 2'} />; })}</svg>
      <div className="kst-center" aria-hidden="true">{star.c}</div>
      {star.s.map((o, k) => { const [x, y] = pos(n, k), f = filled.has(k);
        return <button key={k} type="button" className={'kst-slot' + (f ? ' done' : k === bad ? ' bad' : sel >= 0 ? ' ready' : '')} style={{ left: x + '%', top: y + '%' }} disabled={f || done}
          aria-label={`${o[0]}: ${f ? o[1] : 'puste'}`} onClick={() => place(k)}><small>{o[0]}</small><strong>{f ? o[1] : '?'}</strong></button>; })}
    </div>
    {!done && <div className="kst-cards" aria-label="Karty">{deck.map((d, k) => d.slot != null && filled.has(d.slot) ? null :
      <button key={d.text} type="button" className="kst-card" aria-pressed={k === sel} onClick={() => { setSel(k); setBad(-1); setMsg(`Karta „${d.text}” wybrana. Stuknij pasującą orbitę.`); }}>{d.text}</button>)}</div>}
    <p className="kst-status" role="status" aria-live="polite">{msg}</p>
    <div className="kst-actions">
      {done ? <button type="button" className="kst-primary kst-wide" onClick={onBack}>Wróć do mapy →</button> : <>
        <button type="button" onClick={hint}>Podpowiedź</button>
        <button type="button" className="kst-primary" onClick={restart}>Od nowa</button></>}
    </div>
  </div>;
}
