/* KONSTELACJA – postęp i układ mapy wiedzy. Klucz z prefiksem „sprawdziany-”, więc trafia do kopii zapasowej i synchronizacji. */
import { kv, type KV } from '../infra/storage';
import { KONST, PARENTS, TIER, LANE, type KSubj, type Star } from '../../content/konstelacja';

export const K_KEY = 'sprawdziany-konstelacja';
export const K_SUBJ: KSubj[] = ['math', 'hist', 'przyroda', 'english', 'polski'];
export interface KDone { rank?: number; first?: number; due?: number; step?: number; d: number; p: number; m: number }
export interface KSave { v: 1; done: Record<string, KDone>; last?: KSubj }

/** jasne palety przedmiotów (neo-brutalizm): tekst #111 na bg/center/filled/hot, biały tylko na primary – pilnuje tests/konst.test.ts */
export const K_THEME: Record<KSubj, { name: string; bg: string; center: string; filled: string; hot: string; primary: string }> = {
  math: { name: 'Matematyka', bg: '#fff1c9', center: '#ffd23f', filled: '#a7f3d0', hot: '#ff9ccf', primary: '#3d5afe' },
  hist: { name: 'Historia', bg: '#fde4d0', center: '#ffb36b', filled: '#fde68a', hot: '#c4b5fd', primary: '#b4381f' },
  przyroda: { name: 'Przyroda', bg: '#e2f5df', center: '#86efac', filled: '#bae6fd', hot: '#fcd34d', primary: '#15803d' },
  english: { name: 'Angielski', bg: '#e3edff', center: '#93c5fd', filled: '#fbcfe8', hot: '#fde047', primary: '#1d4ed8' },
  polski: { name: 'Język polski', bg: '#f3e8ff', center: '#d8b4fe', filled: '#fecaca', hot: '#a7f3d0', primary: '#7e22ce' },
};

export function kLoad(store: KV = kv): KSave {
  try {
    const d = JSON.parse(store.getItem(K_KEY) || 'null');
    if (d && d.v === 1 && d.done && typeof d.done === 'object') return { v: 1, done: d.done, last: K_SUBJ.includes(d.last) ? d.last : undefined };
  } catch { /* uszkodzony zapis – zaczynamy od nowa, nie nadpisujemy do pierwszego ukończenia */ }
  return { v: 1, done: {} };
}
export function kStore(s: KSave, store: KV = kv) { try { store.setItem(K_KEY, JSON.stringify(s)); } catch { /* tryb prywatny */ } }

export type NState = 'done' | 'open' | 'locked';
/** gwiazda otwarta: poziom 1 albo ukończony KTÓRYKOLWIEK z rodziców (do trudniejszych prowadzi kilka dróg) */
export function nState(s: KSave, subj: KSubj, i: number): NState {
  const list = KONST[subj];
  if (s.done[list[i].id]) return 'done';
  return !PARENTS[i].length || PARENTS[i].some(p => s.done[list[p].id]) ? 'open' : 'locked';
}
export const kCount = (s: KSave, subj: KSubj) => KONST[subj].filter(x => s.done[x.id]).length;
export const kTotal = (s: KSave) => K_SUBJ.reduce((a, x) => a + kCount(s, x), 0);
export const kAll = () => K_SUBJ.reduce((a, x) => a + KONST[x].length, 0);

/** zapisuje ukończenie (lepszy wynik zostaje) i zwraca nowe gwiazdy, które się otworzyły */
export function kFinish(s: KSave, subj: KSubj, star: Star, p: number, m: number, now = Date.now()): { save: KSave; opened: number[] } {
  const before = KONST[subj].map((_, i) => nState(s, subj, i));
  const old = s.done[star.id];
  const save: KSave = { v: 1, last: subj, done: { ...s.done, [star.id]: award(old,p,m,now) } };
  const opened = KONST[subj].map((_, i) => i).filter(i => before[i] === 'locked' && nState(save, subj, i) === 'open');
  return { save, opened };
}

/* ---------- układ mapy (jednostki SVG, środek = 0,0) ---------- */
export const K_ANG: Record<KSubj, number> = { math: -90, hist: -18, przyroda: 54, english: 126, polski: 198 };
export const HUB_R = 360, STEP = 200, GAP = 165, NODE_R = 72, K_W = 3000;
const axis = (subj: KSubj) => { const a = K_ANG[subj] * Math.PI / 180; return { ux: Math.cos(a), uy: Math.sin(a) }; };
export function kHub(subj: KSubj): [number, number] { const { ux, uy } = axis(subj); return [ux * HUB_R, uy * HUB_R]; }
export function kPos(subj: KSubj, i: number): [number, number] {
  const { ux, uy } = axis(subj), r = HUB_R + TIER[i] * STEP, l = LANE[i] * GAP;
  return [ux * r - uy * l, uy * r + ux * l];
}
/** środek widoku przy przybliżeniu gałęzi (między 2. a 3. poziomem) */
export function kFocus(subj: KSubj, tier = 2.4): [number, number] { const { ux, uy } = axis(subj), r = HUB_R + tier * STEP; return [ux * r, uy * r]; }

export const DAY = 86400000
const intervals = [1,3,7,14,30]
export const dueAt = (d:KDone) => d.due ?? d.d + DAY
export function award(old:KDone|undefined,p:number,m:number,now:number,reverse=false):KDone {
  const first=old?.first ?? old?.d ?? now
  const rank=Math.max(old?.rank??1,old && p===m ? (reverse && now-first>=3*DAY && (old.rank??1)>=2 ? 3 : 2) : 1)
  const early=old && dueAt(old)>now
  const step=!old||p<m ? 0 : Math.min(4,(old.step??0)+(early?0:1))
  const due=early && p===m ? dueAt(old) : now+intervals[step]*DAY
  return {d:now,first,rank,step,due,...(old && old.p>=p?{p:old.p,m:old.m}:{p,m})}
}
