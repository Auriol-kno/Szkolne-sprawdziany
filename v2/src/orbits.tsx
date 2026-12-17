import {ui} from './i18n';
import {Checkpoint,reviewRows} from './mastery'
import {useState} from 'react'
import {KONST,TIER,type KSubj,type Star} from '../content/konstelacja'
import {K_THEME} from './core/konst'
const INK='#111111'
const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let j = b.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)); [b[j], b[k]] = [b[k], b[j]]; } return b; };
const pos = (n: number, k: number): [number, number] => { const a = ((n === 4 ? -135 : -90) + k * 360 / n) * Math.PI / 180; return [50 + 35 * Math.cos(a), 50 + 35 * Math.sin(a)]; };
type Card = { text: string; slot?: number; why?: string };

export function KStar({ subj, star, onBack, onDone }: { subj: KSubj; star: Star; onBack: () => void; onDone: (p: number, m: number) => number }) {
  const [retry,review]=useState<number[]>([])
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
        const errors=[...new Set([...wrong,...hints])]
        if(errors.length){review(errors);return}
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
  if(retry.length)return <Checkpoint title={star.c+' · Utrwal pary'} rows={reviewRows(star.s,retry)} back={onBack} pass={()=>{
    onDone(n-retry.length,n);review([]);setDone(true);setMsg('Powtórka zaliczona. Gwiazda zdobyta!')
  }}/>
  const vars = { '--k-bg': th.bg, '--k-center': th.center, '--k-filled': th.filled, '--k-hot': th.hot, '--k-primary': th.primary } as Record<string, string>;
  return <div className="kst kst-play" style={vars}>
    <div className="kst-top"><button type="button" className="kst-back" onClick={onBack}>{ui("← Mapa wiedzy")}</button><span className="kst-pill">{ui("Orbity")} {filled.size} / {n}</span></div>
    <p className="kst-eye">{th.name} {ui("· Konstelacja")}{TIER[KONST[subj].indexOf(star)] === 5 ? ' · mistrz' : ''}</p>
    <h1>{ui("Zbuduj sieć:")} {star.t}</h1>
    <div className="kst-board">
      <svg viewBox="0 0 100 100" aria-hidden="true">{star.s.map((_, k) => { const [x, y] = pos(n, k); return <line key={k} x1={50} y1={50} x2={x} y2={y} stroke={INK} strokeWidth={filled.has(k) ? 1.1 : 0.7} strokeLinecap="round" strokeDasharray={filled.has(k) ? undefined : '2 2'} />; })}</svg>
      <div className="kst-center" aria-hidden="true">{star.c}</div>
      {star.s.map((o, k) => { const [x, y] = pos(n, k), f = filled.has(k);
        return <button key={k} type="button" className={'kst-slot' + (f ? ' done' : k === bad ? ' bad' : sel >= 0 ? ' ready' : '')} style={{ left: x + '%', top: y + '%' }} disabled={f || done}
          aria-label={`${o[0]}: ${f ? o[1] : 'puste'}`} onClick={() => place(k)}><small>{o[0]}</small><strong>{f ? o[1] : '?'}</strong></button>; })}
    </div>
    {!done && <div className="kst-cards" aria-label={ui("Karty")}>{deck.map((d, k) => d.slot != null && filled.has(d.slot) ? null :
      <button key={d.text} type="button" className="kst-card" aria-pressed={k === sel} onClick={() => { setSel(k); setBad(-1); setMsg(`Karta „${d.text}” wybrana. Stuknij pasującą orbitę.`); }}>{d.text}</button>)}</div>}
    <p className="kst-status" role="status" aria-live="polite">{msg}</p>
    <div className="kst-actions">
      {done ? <button type="button" className="kst-primary kst-wide" onClick={onBack}>{ui("Wróć do mapy →")}</button> : <>
        <button type="button" onClick={hint}>{ui("Podpowiedź")}</button>
        <button type="button" className="kst-primary" onClick={restart}>{ui("Od nowa")}</button></>}
    </div>
  </div>;
}
