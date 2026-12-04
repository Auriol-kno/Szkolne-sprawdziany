/* Zwijana sekcja (Dzisiaj, Nauka, Postępy) – ten sam DOM co foldSec() w memoryUI; stan otwarcia w sessionStorage 'lvl4-fold-open'
   (zapisuje go nasłuchiwacz „toggle” w main.tsx), przy każdym uruchomieniu wszystkie zamknięte. */
import { Legacy } from './react';
const KEY = 'lvl4-fold-open';
export const foldIsOpen = (k: string) => { try { return !!(JSON.parse(sessionStorage.getItem(KEY) || '{}') as Record<string, boolean>)[k]; } catch { return false; } };
export function Fold({ k, title, note = '', extra = '', cls = '', children }: { k: string; title: string; note?: string; extra?: any; cls?: string; children?: any }) {
  return <details className={'subj-panel fold mm-fold' + (cls ? ' ' + cls : '')} data-home-fold={k} open={foldIsOpen(k)}><summary className="subj-panel-h"><h2>{title}</h2>{typeof extra === 'string' ? (extra ? <Legacy html={extra} /> : null) : extra}{note ? <span className="note-s">{note}</span> : null}<span className="fold-ar" aria-hidden="true">›</span></summary><div className="stack">{children}</div></details>;
}
