import {fresh,key as signalKey} from './signal';
import { retired } from '../../content/gramma/retired';
import { MemoryKV, type KV } from '../infra/storage';
import { KEY, load } from './obwod';
import { K_KEY } from './konst';
import { STORE_KEY } from './sync';
import type { GSave } from './gramma';
import { FLAGAMI_KEY, FLAGAMI_SCORES, freshFlagami, freshBook } from './flagami';

export const games = { chrono: 'CHRONO / Impuls', signal:'SIGNAL', lab: 'Math Lab', stars: 'Konstelacja', adventure: 'Math Adventure', flagami: 'Flagami · postęp', flagamiRank: 'Flagami · ranking' };
export type Other = keyof typeof games;
const keys = { chrono: 'impuls-campaign-v1', signal:signalKey, lab: KEY, stars: K_KEY, adventure: STORE_KEY, flagami: FLAGAMI_KEY, flagamiRank: FLAGAMI_SCORES };
const archive = 'sprawdziany-game-archive';
export function previewGame(store: KV, game: Other) {
  const key = keys[game], raw = store.getItem(key);
  if (!raw) return null;
  const old = JSON.parse(raw);
  if (game === 'flagami') {
    if (old?.version !== 3) throw Error('Nieznana wersja zapisu.');
    const runs = Object.values(old.runs as Record<string, number>).reduce((a, b) => a + b, 0);
    if (!runs && !old.album.length && old.unlocked === 1) return null;
    return { key, raw, data: old, next: freshFlagami(old, Date.now()), text: `Otwarte etapy: ${old.unlocked}/20. Kraje w albumie: ${old.album.length}/196. Rozegrane rundy: ${runs}. Wyzerujesz trasę, album i powtórki na wszystkich połączonych urządzeniach. Ranking, pseudonimy, limit czasu i ustawienia zostaną.` };
  }
  if (game === 'flagamiRank') {
    if (old?.v !== 1) throw Error('Nieznana wersja zapisu.');
    return old.list.length ? { key, raw, data: old, next: freshBook(Date.now()), text: `Zapisane gry w rankingu: ${old.list.length}. Usuniesz je na wszystkich połączonych urządzeniach. Postęp w grze zostanie.` } : null;
  }
  if (game === 'chrono') {
    if (!old || (old.v !== undefined && old.v !== 1)) throw Error('Nieznana wersja zapisu.');
    const n = old.rank?.length || 0;
    if (!old.alternate && !old.best && !n && !old.done?.length && !old.friends?.length && !old.rounds?.some((r: any) => r?.elapsed) && !old.cp?.some((i: number) => i >= 0) && !old.loot?.flat().some(Boolean)) return null;
    return { key, raw, data: old, next: { v: 1, easy: !!old.easy }, text: `Zagadki: ${old.done?.length || 0}. Wpisy w rankingu: ${n}. Wyzerujesz również zapis rundy, odblokowane etapy, roboty i pamiątki na tym urządzeniu.` };
  }
  if (old?.v !== (game === 'adventure' ? 2 : 1)) throw Error('Nieznana wersja zapisu.');
  if(game==='signal')return old.best||Object.keys(old.stats).length ? {key,raw,data:old,next:fresh(),text:'Ukończone misje: '+old.best+'/45. Wyzerujesz również zapis misji i statystyki znaków. Limit czasu pozostanie.'}:null;
  if (game === 'stars') {
    const n = Object.keys(old.done).length;
    return n ? { key, raw, data: old.done, next: { ...old, done: {} }, text: 'Ukończone gwiazdy: ' + n + '. Mapa wróci do początku.' } : null;
  }
  if (game === 'lab') {
    const { nick, ...data } = old;
    const n = Object.keys(old.stars).length;
    const records = Object.values(old.lb as Record<string, unknown[]>).reduce((a,b) => a+b.length, 0);
    if (!n && !records && !['best','pl','pairs','gates','bin','pw'].some(k => Object.keys(old[k] || {}).length)) return null;
    return { key, raw, data, next: { ...load(new MemoryKV()), nick }, text: `Poziomy z gwiazdkami: ${n}. Wpisy w rankingu: ${records}. Wyzerujesz również rekordy, liczniki gier i opanowanie działań. Pseudonim zostanie.` };
  }
  const ids = Object.keys(old.games).filter(k => /^mat-c[1-8]\//.test(k));
  if (!ids.length) return null;
  const next = structuredClone(old);
  const at = Date.now();
  next.gameResets = { ...old.gameResets };
  for (const id of ids) { delete next.games[id]; next.gameResets[id] = at; }
  return { key, raw, data: Object.fromEntries(ids.map(k => [k, old.games[k]])), next,
    text: `Wyniki gier do wyzerowania: ${ids.length}. Mapa i gry działowe matematyki korzystają z tych samych wyników. Historia sesji zostanie.` };
}

// Najpierw archiwum. Brak miejsca lub zmiana od podglądu nie może wyzerować wyników.
export function archiveGame(store: KV, game: Other, preview: NonNullable<ReturnType<typeof previewGame>>, op: string) {
  const history = JSON.parse(store.getItem(archive) || '[]');
  if (history.some((h: { op: string }) => h.op === op)) return false;
  if (preview.key !== keys[game] || store.getItem(preview.key) !== preview.raw) throw Error('Wyniki się zmieniły. Otwórz ponownie podgląd.');
  const saved = store.getItem(archive);
  store.setItem(archive, JSON.stringify([{ at: Date.now(), op, game, data: preview.data, text: preview.text }, ...history].slice(0,30)));
  try { store.setItem(preview.key, JSON.stringify(preview.next)); }
  catch (e) { if (saved === null) store.removeItem(archive); else store.setItem(archive, saved); throw e; }
  return true;
}

export function reviewGroups(s: GSave, now = Date.now()) {
  const groups = new Map<string, { d: string; lvl: number; n: number }>();
  const wrong = new Set(s.wrong);
  for (const [id, t] of Object.entries(s.tasks)) {
    if (retired[id] || (!wrong.has(id) && t.due > now)) continue;
    const key = t.d + '/' + t.lvl;
    const row = groups.get(key) || { d: t.d, lvl: t.lvl, n: 0 };
    row.n++; groups.set(key, row);
  }
  return [...groups.values()].sort((a,b) => b.n - a.n);
}
