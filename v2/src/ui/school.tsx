import {ui} from '../i18n';
/* React (V3): zadanie sprawdzianu powtórkowego i arkusz do druku – ten sam DOM co taskHTML()/printHTML() z core
   (funkcje w core zostają jako wzorzec testów zgodności). Treść zadań (q.q, q.ex, etykiety) to dane z HTML-em. */
import { ansText, spts, vName, type SResult, type Vals } from '../core/school';
import { tasksOf, type MyTest } from '../core/mytests';
import type { SField, STask, SchoolTest } from '../core/types';

const H = (html: string) => ({ dangerouslySetInnerHTML: { __html: html } });
function Inp({ k, vals, res, cls, seq, ...rest }: { k: string; vals: Vals; res: SResult | null; cls: string; seq: number; [x: string]: any }) {
  const good = res ? res.ok[k.replace(/[ab]$/, '')] : null;
  const c = [cls, res ? (good ? 'ok' : 'bad') : ''].filter(Boolean).join(' ');
  return <input key={k + '#' + seq} data-sf={k} defaultValue={vals[k] ?? ''} autoComplete="off" {...rest} className={c || undefined} disabled={!!res} />;
}
function Field({ fd, k, vals, res, seq }: { fd: SField; k: string; vals: Vals; res: SResult | null; seq: number }) {
  let c: any = null; const p = { vals, res, seq };
  if (fd.k === 'n') c = <><Inp k={k} cls="" inputMode="numeric" aria-label={fd.l} {...p} />{fd.u ? <span className="u" {...H(fd.u as string)} /> : null}</>;
  else if (fd.k === 'pair') { const u = fd.u as [string, string]; c = <><Inp k={k + 'a'} cls="s" inputMode="numeric" {...p} /><span className="u" {...H(u[0])} /><Inp k={k + 'b'} cls="s" inputMode="numeric" {...p} /><span className="u" {...H(u[1])} /></>; }
  else if (fd.k === 'w' || fd.k === 't') c = <Inp k={k} cls="w" autoCapitalize="off" spellCheck="false" placeholder={ui("wpisz")} {...p} />;
  else if (fd.k === 'r') c = <Inp k={k} cls="r" autoCapitalize="characters" spellCheck="false" placeholder={ui("np. XIV")} {...p} />;
  else if (fd.k === 'time') c = <Inp k={k} cls="" inputMode="decimal" placeholder={ui("gg:mm")} {...p} />;
  else if (fd.k === 'sel') c = <select key={k + '#' + seq} data-sf={k} disabled={!!res} className={res ? (res.ok[k] ? 'ok' : 'bad') : undefined} defaultValue={vals[k] || undefined}><option value="">?</option>{fd.o!.map(o => <option key={o}>{o}</option>)}</select>;
  return <div className={'sq-row' + (fd.k === 'w' || fd.k === 't' ? ' wide' : '')}><span className="sq-l" {...H(fd.l + (fd.pre ? ' ' + fd.pre : ''))} />{c}{fd.post ? <span className="sq-l" {...H(fd.post)} /> : null}
    {res ? (res.ok[k] ? <b className="sq-ok">✔</b> : <b className="sq-bad">{`✘ ${ansText(fd)}`}</b>) : null}</div>;
}
export function SchoolTask({ q, i, vals, res, orig, seq }: { q: STask; i: number; vals: Vals; res: SResult | null; orig: boolean; seq: number }) {
  return <section className="card task sq">
    <div className="task-h"><span className="tn">{`Zadanie ${q.n}.`}</span><span className="pts">({res ? <span className="got">{spts(res.per[i])}</span> : '.....'}{` / ${spts(q.pts)} p.)`}</span></div>
    <div className="q-text" {...H(q.q)} />
    <div className={q.grid ? 'sq-grid' : ''}>{q.f.map((fd, j) => <Field key={j} fd={fd} k={`${i}-${j}`} vals={vals} res={res} seq={seq} />)}</div>
    {res ? <div className={`fb ${res.per[i] === q.pts ? 'ok' : res.per[i] ? 'part' : 'bad'}`}><p className="expl" {...H(q.ex)} />{orig && q.err && q.fr! < q.pts ? <p className="pathmsg" {...H(`Na sprawdzianie: ${q.err}`)} /> : null}</div> : null}
  </section>;
}
const Ln = () => <span className="pr-ln" />;
function Blank({ fd }: { fd: SField }) {
  if (fd.k === 'pair') { const u = fd.u as [string, string]; return <><Ln />{' '}<span {...H(u[0])} />{' '}<Ln />{' '}<span {...H(u[1])} /></>; }
  if (fd.k === 'sel') return <>{fd.o!.map((o, i) => <span key={i}>{i ? ' ' : ''}<span className="pr-opt">{`☐ ${o}`}</span></span>)}</>;
  return <><Ln />{fd.u && fd.k === 'n' ? <span {...H(' ' + fd.u)} /> : null}</>;
}
/** arkusz do druku (sprawdzian powtórkowy lub ze zdjęcia) z opcjonalnym kluczem odpowiedzi */
export const printTasks = (t: MyTest | SchoolTest, variant: string): STask[] => 'variants' in t ? tasksOf(t, variant) : t.build(variant).tasks;
export function PrintSheet({ t, variant, answers, name, tasks }: { t: MyTest | SchoolTest; variant: string; answers: boolean; name: string; tasks: STask[] }) {
  const max = Math.round(tasks.reduce((a, x) => a + x.pts, 0) * 10) / 10;
  return <><div className="pr-sheet"><header className="pr-head"><div><b>{t.title.replace(/^📸 /, '')}</b><small>{variant === 'orig' && !(t as SchoolTest).names?.orig ? 'Arkusz do poprawy' : vName(t, variant)}</small></div><div className="pr-who">{ui("Imię i nazwisko:")} <span className="pr-ln long">{name}</span> {ui("Data:")} <Ln /></div></header>
    {tasks.map((q, i) => <section className="pr-task" key={i}><p><b>{`Zadanie ${i + 1}.`}</b>{' '}<span className="pr-pts">{`(…… / ${spts(q.pts)} p.)`}</span></p><div className="pr-q" {...H(q.q)} />
      <div className={'pr-fields' + (q.grid ? ' grid' : '')}>{q.f.map((fd, j) => <div className="pr-f" key={j}><span {...H(`${fd.l} ${fd.pre || ''} `)} /><Blank fd={fd} /><span {...H(` ${fd.post || ''}`)} /></div>)}</div></section>)}
    <p className="pr-sum">{`Razem: …… / ${spts(max)} p.`}</p></div>
    {answers ? <section className="pr-key"><h3>{ui("Odpowiedzi (dla rodzica)")}</h3><ol>{tasks.map((q, i) => <li key={i}>{q.f.map((fd, j) => <span key={j}>{j ? ' · ' : ''}<span {...H(fd.l + ' ')} /><b>{ansText(fd)}</b></span>)}</li>)}</ol></section> : null}</>;
}
