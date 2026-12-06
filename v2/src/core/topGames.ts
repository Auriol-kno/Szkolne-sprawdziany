/* Zestawienie gier pod panelem „Gry”: z których gier najwięcej punktów i które były ostatnio grane.
   Gry przedmiotów: punkty = suma wyników (%) z S.games; Math Lab: punkty energii z rund (obwody),
   Warsztat: % gwiazdek za poziom. Starsze zapisy bez historii liczą się od najlepszych wyników. */
import type { GameStat } from './store';
import { CIRCS, LEVELS, type ObwSave } from './obwod';
import { WS, WLEVELS } from './warsztat';

export interface SubjGame { key: string; subj: string; subjName: string; dz: string; id: string; name: string; icon: string }
export interface GItem { go: string; name: string; sub: string; icon: string; pts: number; plays: number; d: number }

const CI: Record<string, string> = { mul: '×', pow: 'x²', gate: '&', bin: '01' };

export function gameItems(subj: SubjGame[], games: Record<string, GameStat>, obw: ObwSave | null): GItem[] {
  const out: GItem[] = [];
  for (const g of subj) { const st = games[g.key]; if (!st || !st.plays) continue;
    out.push({ go: `sg|${g.subj}|${g.dz}|${g.id}`, name: g.name, sub: g.subjName, icon: g.icon, pts: Math.round(st.sum ?? st.best), plays: st.plays, d: st.d || 0 }); }
  if (obw) {
    for (const c of CIRCS) { const p = obw.pl?.[c.id], lv = LEVELS.filter(l => l.c === c.id);
      const seed = lv.reduce((a, l) => a + (obw.best[l.id] || 0), 0), seedN = lv.filter(l => obw.best[l.id]).length;
      if (p) out.push({ go: `ml|${c.id}`, name: c.name, sub: 'Math Lab', icon: CI[c.id], pts: Math.max(p[1], seed), plays: p[0], d: p[2] });
      else if (seed) out.push({ go: `ml|${c.id}`, name: c.name, sub: 'Math Lab', icon: CI[c.id], pts: seed, plays: seedN, d: 0 }); }
    for (const w of WS) { const p = obw.pl?.[w.id], lv = WLEVELS.filter(l => l.w === w.id);
      const seed = lv.reduce((a, l) => a + Math.round((obw.stars[l.id] || 0) / 3 * 100), 0), seedN = lv.filter(l => obw.stars[l.id]).length;
      if (p) out.push({ go: `ws|${w.id}`, name: w.name, sub: 'Math Lab · Warsztat', icon: w.icon, pts: Math.max(p[1], seed), plays: p[0], d: p[2] });
      else if (seed) out.push({ go: `ws|${w.id}`, name: w.name, sub: 'Math Lab · Warsztat', icon: w.icon, pts: seed, plays: seedN, d: 0 }); }
  }
  return out;
}
/** [najwięcej punktów, ostatnio grane] – po n pozycji */
export function gameBoard(items: GItem[], n = 3): [GItem[], GItem[]] {
  const top = items.filter(i => i.pts > 0).sort((a, b) => b.pts - a.pts || b.d - a.d || (a.name < b.name ? -1 : 1)).slice(0, n);
  const recent = items.filter(i => i.d > 0).sort((a, b) => b.d - a.d).slice(0, n);
  return [top, recent];
}
/** „dziś”, „wczoraj”, „3 dni temu” (dni kalendarzowe) */
export function agoTxt(d: number, now = Date.now()): string {
  const day = (t: number) => { const x = new Date(t); return Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()) / 864e5; };
  const n = Math.round(day(now) - day(d));
  return n <= 0 ? 'dziś' : n === 1 ? 'wczoraj' : n < 7 ? `${n} dni temu` : n < 14 ? 'tydzień temu' : `${Math.floor(n / 7)} tyg. temu`;
}
export const ptsTxt = (p: number) => String(p).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' pkt';
