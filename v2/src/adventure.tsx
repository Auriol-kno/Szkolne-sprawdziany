import {ui} from './i18n';
/* Math Adventure – kosmiczna mapa misji z całej matematyki klasy 4.
   Planety = działy, misje = gry działu, misja bossa = mieszanka zadań działu, Wielki finał = wszystkie działy.
   Postęp liczony z tych samych wyników gier co w zakładce „Gry” (S.games), więc nic się nie dubluje. */
import type { Dzial, Subject } from './core/types';
import type { GameDef } from './core/games';
import { Legacy } from './ui/react';

export interface AdvCtx { subj: Subject; best: (d: Dzial, g: GameDef) => { best: number; plays: number } | undefined; xp: number }

const esc = (s: unknown) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const fmtN = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const starsOf = (pct: number) => pct >= 90 ? 3 : pct >= 60 ? 2 : pct >= 30 ? 1 : 0;
const starRow = (n: number, label = true) => `<span class="adv-st"${label ? ` aria-label="${n} z 3 gwiazdek"` : ' aria-hidden="true"'}>${[0, 1, 2].map(i => `<i class="${i < n ? 'on' : ''}">★</i>`).join('')}</span>`;

/** wygląd planet: kolory kuli, emblemat i krótka nazwa */
const LOOK: Record<string, { a: string; b: string; glow: string; em: string; short?: string }> = {
  'mat-c1': { a: '#5AA9FF', b: '#1B3FA8', glow: '#4DA3FF', em: '+−<br>×÷' },
  'mat-c2': { a: '#41E3C3', b: '#0B6E79', glow: '#2EE6C7', em: '1011', short: 'Systemy liczb' },
  'mat-c3': { a: '#FFB648', b: '#B4501A', glow: '#FFA733', em: '<b>123</b><br><b>+45</b>' },
  'mat-c4': { a: '#8BE36A', b: '#2D7A2A', glow: '#7BE05A', em: '△' },
  'mat-c5': { a: '#FF8CC6', b: '#A7286E', glow: '#FF6FB5', em: '½' },
  'mat-c6': { a: '#7FD8FF', b: '#1C5BA0', glow: '#59C7FF', em: '0,75' },
  'mat-c7': { a: '#C4F07A', b: '#4F8A22', glow: '#B6EB5A', em: 'm²' },
  'mat-c8': { a: '#B98CFF', b: '#5126A8', glow: '#A57BFF', em: 'cm³', short: 'Prostopadłościany' },
};

export interface Planet { d: Dzial; pct: number; stars: number; open: boolean; done: boolean; i: number }
export function planets(c: AdvCtx): Planet[] {
  const ds = c.subj.dzialy.filter(d => LOOK[d.id] && d.games?.length);
  const out: Planet[] = [];
  ds.forEach((d, i) => {
    const gs = d.games || [];
    const pct = Math.round(gs.reduce((a, g) => a + (c.best(d, g)?.best || 0), 0) / Math.max(1, gs.length));
    const stars = starsOf(pct);
    out.push({ d, pct, stars, i, done: stars === 3, open: i === 0 || out[i - 1].stars >= 1 });
  });
  return out;
}
/** wszystkie gwiazdki, monety i poziom gracza */
export function stats(c: AdvCtx) {
  const ps = planets(c); let stars = 0, coins = 0, played = 0, games = 0;
  for (const p of ps) for (const g of p.d.games || []) { games++; const b = c.best(p.d, g); if (b) { stars += starsOf(b.best); coins += b.best * 10 + b.plays * 25; played++; } }
  const lvl = 1 + Math.floor(c.xp / 500), xpIn = c.xp % 500;
  return { ps, stars, maxStars: games * 3, coins, played, games, lvl, xpIn };
}
/** następna misja: pierwsza otwarta planeta bez 3 gwiazdek i jej najsłabsza gra */
export function nextMission(c: AdvCtx): { d: Dzial; g: GameDef } | null {
  const p = planets(c).find(x => x.open && !x.done) || planets(c).find(x => x.open);
  if (!p) return null;
  const g = (p.d.games || []).slice().sort((a, b) => (c.best(p.d, a)?.best ?? -1) - (c.best(p.d, b)?.best ?? -1))[0];
  return g ? { d: p.d, g } : null;
}

/* ---------- wspólne elementy ---------- */
function header(c: AdvCtx) {
  const s = stats(c);
  return `<header class="adv-hud">
    <div class="adv-brand">${advEmblem(44, 'hud')}<span><b>KlasaUp 4</b><span>MATH ADVENTURE</span></span></div>
    <div class="adv-pills"><span class="adv-pill" aria-label="${s.stars} gwiazdek"><i class="adv-star" aria-hidden="true">★</i>${s.stars}</span>
      <span class="adv-pill" aria-label="${fmtN(s.coins)} monet"><i class="adv-coin" aria-hidden="true">✦</i>${fmtN(s.coins)}</span></div>
    <div class="adv-xp"><span class="adv-shield" aria-label="Poziom ${s.lvl}">${s.lvl}</span>
      <span class="adv-xpbar" role="progressbar" aria-valuemin="0" aria-valuemax="500" aria-valuenow="${s.xpIn}" aria-label="Doświadczenie"><i style="width:${Math.max(4, s.xpIn / 5)}%"></i><b>${s.xpIn} / 500 XP</b></span></div>
  </header>`;
}
const planetBall = (id: string, size: number, lock = false, done = false) => {
  const L = LOOK[id];
  return `<span class="adv-ball${lock ? ' lock' : ''}" style="--pa:${L.a};--pb:${L.b};--pg:${L.glow};--sz:${size}px" aria-hidden="true">
    <span class="adv-ring"></span><span class="adv-em">${L.em}</span>${done ? '<span class="adv-badge ok">✓</span>' : lock ? '<span class="adv-badge lk">🔒</span>' : ''}</span>`;
};
export const planetName = (d: Dzial) => LOOK[d.id]?.short || d.name;

/* ---------- mapa misji ---------- */
export function vAdvMap(c: AdvCtx, tab: string, msg: string): string {
  const s = stats(c), ps = s.ps, n = ps.length;
  const ROW = 168, H = 60 + n * ROW;
  /* start przy statku na dole – kolejne planety coraz wyżej */
  const pos = ps.map(p => ({ x: p.i % 2 ? 72 : 28, y: 40 + (n - 1 - p.i) * ROW + 62 }));
  let path = `M ${pos[0].x} ${pos[0].y}`;
  for (let i = 1; i < n; i++) { const a = pos[i - 1], b = pos[i], my = (a.y + b.y) / 2; path += ` C ${a.x} ${my + 40}, ${b.x} ${my - 40}, ${b.x} ${b.y}`; }
  const coins = pos.slice(1).map((b, i) => { const a = pos[i]; return `<i class="adv-dot${ps[i + 1].open ? ' on' : ''}" style="left:${(a.x + b.x) / 2}%;top:${(a.y + b.y) / 2}px"></i>`; }).join('');
  const allOpen = ps.every(p => p.stars >= 1);
  const next = nextMission(c);
  const body = tab === 'trophy' ? vTrophies(c) : tab === 'stats' ? vStats(c) : `
    <button class="adv-final${allOpen ? '' : ' locked'}" data-act="adv-final" aria-label="Wielki finał: zadania ze wszystkich planet${allOpen ? '' : ', zablokowany'}">
      <span class="adv-final-ic" aria-hidden="true">🏆</span><span><b>Wielki finał galaktyki</b><small>${allOpen ? 'Zadania ze wszystkich planet w jednej misji' : 'Zdobądź choć 1 gwiazdkę na każdej planecie'}</small></span>${allOpen ? '' : '<span aria-hidden="true">🔒</span>'}</button>
    <div class="adv-map" style="height:${H}px">
      <svg class="adv-path" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${path}" vector-effect="non-scaling-stroke"/><path class="glow" d="${path}" vector-effect="non-scaling-stroke"/></svg>
      ${coins}
      ${ps.map((p, k) => `<button class="adv-planet${p.open ? '' : ' locked'}${next && next.d.id === p.d.id ? ' cur' : ''}" style="left:${pos[k].x}%;top:${pos[k].y - 62}px;--pg:${LOOK[p.d.id].glow}" data-act="adv-planet" data-v="${p.d.id}"
        aria-label="${esc(p.d.name)}: ${p.stars} z 3 gwiazdek, ${p.pct}%${p.open ? '' : ', zablokowana'}">
        <svg class="adv-isle" viewBox="0 0 160 60" aria-hidden="true">
          <path fill="#292459" d="M4 13L23 40 41 36 58 54 88 47 104 59 141 35 156 13Z"/>
          <path fill="#55468c" d="M4 13L23 40 30 18 58 54 65 21 104 59 121 18 141 35 156 13Z"/>
          <ellipse cx="80" cy="13" rx="76" ry="12" fill="#17143c" stroke="var(--pg)" stroke-width="2"/>
          <ellipse cx="80" cy="13" rx="63" ry="8" fill="none" stroke="#fff9" stroke-dasharray="4 7"/>
        </svg>
        ${planetBall(p.d.id, 104, !p.open, p.done)}
        ${next && next.d.id === p.d.id ? '<span class="adv-here" aria-hidden="true">🚀</span>' : ''}
        <span class="adv-card"><b>${esc(planetName(p.d))}</b><span class="adv-row">${starRow(p.stars, false)}<em>${p.pct}%</em></span><span class="adv-bar"><i style="width:${Math.max(3, p.pct)}%"></i></span></span>
      </button>`).join('')}
    </div>`;
  return `<div class="adv">${header(c)}
    <div class="realm sky-fort" aria-hidden="true"></div><div class="adv-title"><h1><span>Math</span> Adventure</h1><span class="adv-sub">MISJE KLASY 4</span></div>
    ${msg ? `<p class="adv-msg" role="status">${msg}</p>` : ''}
    ${body}
    <div class="adv-launch">
      <div class="adv-ship" aria-hidden="true">${SHIP}</div>
      <div class="adv-earth" aria-hidden="true"></div>
      <div class="adv-acts">
        <button class="adv-round${tab === 'trophy' ? ' on' : ''}" data-act="adv-tab" data-v="${tab === 'trophy' ? 'map' : 'trophy'}" aria-label="Osiągnięcia" aria-pressed="${tab === 'trophy'}">🏆</button>
        <button class="adv-go" data-act="adv-start"${next ? '' : ' disabled'}><span aria-hidden="true">▶</span> ${tab === 'map' ? 'Rozpocznij misję' : 'Wróć do mapy'}</button>
        <button class="adv-round${tab === 'stats' ? ' on' : ''}" data-act="adv-tab" data-v="${tab === 'stats' ? 'map' : 'stats'}" aria-label="Postęp" aria-pressed="${tab === 'stats'}"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="13" width="4" height="8" rx="1"/><rect x="10" y="8" width="4" height="13" rx="1"/><rect x="17" y="3" width="4" height="18" rx="1"/></svg></button>
      </div>
      ${next && tab === 'map' ? `<p class="adv-next">Następna misja: <b>${esc(next.g.name)}</b> · ${esc(planetName(next.d))}</p>` : ''}
    </div></div>`;
}

/* ---------- planeta ---------- */
export function vAdvPlanet(c: AdvCtx, id: string): string {
  const p = planets(c).find(x => x.d.id === id); if (!p) return '';
  const L = LOOK[id];
  const missions = (p.d.games || []).map((g, k) => { const b = c.best(p.d, g), st = b ? starsOf(b.best) : 0;
    return `<button class="adv-mis" data-act="adv-game" data-v="${g.id}" style="--pg:${L.glow}">
      <span class="adv-mis-n" aria-hidden="true">${k + 1}</span><span class="adv-mis-ic" aria-hidden="true">${g.icon}</span>
      <span class="adv-mis-b"><b>${esc(g.name)}</b><small>${esc(g.desc)}</small><span class="adv-row">${starRow(st)}<em>${b ? `${b.best}% · ${b.plays}×` : 'nowa misja'}</em></span></span>
      <span class="adv-mis-go" aria-hidden="true">▶</span></button>`; }).join('');
  const boss = hasBoss(p.d);
  return `<div class="adv">${header(c)}
    <section class="adv-hero" style="--pg:${L.glow}">${planetBall(id, 150, false, p.done)}
      <h1>${esc(p.d.name)}</h1><div class="adv-row big">${starRow(p.stars)}<em>${p.pct}% planety</em></div>
      <span class="adv-bar"><i style="width:${Math.max(3, p.pct)}%"></i></span>
      <p class="adv-hint">${p.done ? 'Planeta zdobyta! Możesz poprawiać wyniki albo lecieć dalej.' : p.stars ? 'Zdobądź 3 gwiazdki: średnio co najmniej 90% we wszystkich misjach.' : 'Zagraj w misje – 1 gwiazdka planety otwiera następną.'}</p></section>
    <h2 class="adv-h">Misje na planecie</h2>
    <div class="adv-list">${missions}</div>
    ${boss ? `<button class="adv-boss" data-act="adv-boss" style="--pg:${L.glow}"><span class="adv-mis-ic" aria-hidden="true">👾</span><span class="adv-mis-b"><b>Misja bossa</b><small>10 zadań ze wszystkich misji tej planety. Pokonaj strażnika!</small>
      ${(() => { const b = c.best(p.d, bossDef(p.d)!); return `<span class="adv-row">${starRow(b ? starsOf(b.best) : 0)}<em>${b ? `${b.best}%` : 'czeka na Ciebie'}</em></span>`; })()}</span><span class="adv-mis-go" aria-hidden="true">▶</span></button>` : ''}
  </div>`;
}

/* ---------- osiągnięcia i postęp ---------- */
function vTrophies(c: AdvCtx): string {
  const s = stats(c);
  const bestOf = (id: string) => Math.max(0, ...s.ps.flatMap(p => (p.d.games || []).filter(g => g.id === id).map(g => c.best(p.d, g)?.best || 0)));
  const T: [string, string, string, boolean][] = [
    ['🚀', 'Start rakiety', 'Zagraj w pierwszą misję', s.played > 0],
    ['🪐', 'Zdobywca planety', 'Zdobądź 3 gwiazdki na dowolnej planecie', s.ps.some(p => p.done)],
    ['⚡', 'Kosmiczny rachmistrz', 'Błyskawiczny rachmistrz: co najmniej 90%', bestOf('rachmistrz') >= 90],
    ['⭐', 'Zbieracz gwiazd', 'Zbierz 25 gwiazdek', s.stars >= 25],
    ['🌟', 'Gwiezdny kolekcjoner', 'Zbierz 60 gwiazdek', s.stars >= 60],
    ['🗺️', 'Odkrywca galaktyki', 'Otwórz wszystkie planety', s.ps.every(p => p.open)],
    ['🎖️', 'Weteran misji', 'Zagraj we wszystkie misje', s.played === s.games],
    ['👑', 'Mistrz Matematyki', 'Wszystkie planety na 3 gwiazdki', s.ps.every(p => p.done)],
  ];
  return `<section class="adv-panel"><h2 class="adv-h">Osiągnięcia <small>${T.filter(t => t[3]).length} / ${T.length}</small></h2>
    <div class="adv-tro">${T.map(([ic, n, d, ok]) => `<div class="adv-t${ok ? ' ok' : ''}"><span aria-hidden="true">${ok ? ic : '🔒'}</span><b>${n}</b><small>${d}</small></div>`).join('')}</div></section>`;
}
function vStats(c: AdvCtx): string {
  const s = stats(c);
  return `<section class="adv-panel"><h2 class="adv-h">Postęp misji <small>${s.stars} / ${s.maxStars} ★</small></h2>
    ${s.ps.map(p => `<button class="adv-srow" data-act="adv-planet" data-v="${p.d.id}" style="--pg:${LOOK[p.d.id].glow}">${planetBall(p.d.id, 44, !p.open, p.done)}
      <span class="adv-mis-b"><b>${esc(p.d.name)}</b><span class="adv-bar"><i style="width:${Math.max(3, p.pct)}%"></i></span></span><em>${p.pct}%</em></button>`).join('')}
    <p class="adv-hint">Poziom rośnie z każdą zagraną misją (500 XP na poziom). Monety to suma Twoich najlepszych wyników i zagranych misji.</p></section>`;
}

/* ---------- misja bossa i wielki finał: zadania z generatorów gier „mathq” ---------- */
const gensOf = (ds: Dzial[]) => ds.flatMap(d => (d.games || []).filter(g => g.engine === 'mathq').map(g => g.cfg.gen as () => any));
const hasBoss = (d: Dzial) => gensOf([d]).length >= 2;
export function bossDef(d: Dzial): GameDef | null {
  const gens = gensOf([d]); if (gens.length < 2) return null;
  return { id: 'boss', icon: '👾', name: `Boss: ${planetName(d)}`, desc: 'Zadania ze wszystkich misji planety', engine: 'mathq', cfg: { gen: () => gens[Math.floor(Math.random() * gens.length)](), mode: 'mix', skin: 'rocket', n: 10 } };
}
export function finalDef(subj: Subject): GameDef {
  const gens = gensOf(subj.dzialy);
  return { id: 'final', icon: '🏆', name: 'Wielki finał galaktyki', desc: 'Zadania ze wszystkich planet', engine: 'mathq', cfg: { gen: () => gens[Math.floor(Math.random() * gens.length)](), mode: 'mix', skin: 'rocket', n: 15 } };
}

/* statek z obrazka: kadłub, skrzydła, trzy dysze z płomieniem */
const SHIP = `<svg viewBox="0 0 220 130" width="220" height="130">
  <defs><linearGradient id="advHull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9EEF8"/><stop offset=".55" stop-color="#7C88A8"/><stop offset="1" stop-color="#2B3350"/></linearGradient>
  <radialGradient id="advFl" cx=".5" cy=".2" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".35" stop-color="#7FE3FF"/><stop offset="1" stop-color="#2A7BFF" stop-opacity="0"/></radialGradient></defs>
  <g class="adv-flames"><ellipse cx="110" cy="112" rx="13" ry="22" fill="url(#advFl)"/><ellipse cx="72" cy="104" rx="9" ry="16" fill="url(#advFl)"/><ellipse cx="148" cy="104" rx="9" ry="16" fill="url(#advFl)"/></g>
  <path d="M110 8 C124 26 132 52 134 86 L86 86 C88 52 96 26 110 8Z" fill="url(#advHull)" stroke="#1B2038" stroke-width="2"/>
  <path d="M86 62 L18 92 L22 100 L88 86Z M134 62 L202 92 L198 100 L132 86Z" fill="url(#advHull)" stroke="#1B2038" stroke-width="2"/>
  <path d="M64 70 L56 100 L80 92Z M156 70 L164 100 L140 92Z" fill="#3A4466" stroke="#1B2038" stroke-width="2"/>
  <ellipse cx="110" cy="40" rx="9" ry="14" fill="#1C2D5E" stroke="#7FE3FF" stroke-width="2"/>
  <circle cx="110" cy="92" r="11" fill="#2A3352" stroke="#7FE3FF" stroke-width="3"/><circle cx="72" cy="90" r="7" fill="#2A3352" stroke="#7FE3FF" stroke-width="2"/><circle cx="148" cy="90" r="7" fill="#2A3352" stroke="#7FE3FF" stroke-width="2"/>
  <path d="M28 94 l6 -2 M186 92 l6 2" stroke="#FF5A5A" stroke-width="3" stroke-linecap="round"/></svg>`;
/** Emblemat Math Adventure: tarcza z π; kolory z wybranego motywu (--adv-*) */
export function advEmblem(size: number, id = 'ae', largePi = false): string {
  const h = Math.round(size * 112 / 96);
  const SH = 'M48 6 L88 19 V55 C88 80 71 97 48 106 C25 97 8 80 8 55 V19 Z';
  return `<svg class="adv-emblem" width="${size}" height="${h}" viewBox="0 0 96 112" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--adv-mid,#0E1E63)"/><stop offset="1" style="stop-color:var(--adv-deep,#050A24)"/></linearGradient></defs>
<path d="${SH}" fill="url(#${id}g)" style="stroke:var(--adv-cy,#4FD8FF)" stroke-width="5" stroke-linejoin="round"/>
<path d="M48 16 L80 26.5 V55 C80 75 67 89 48 96.5 C29 89 16 75 16 55 V26.5 Z" fill="none" style="stroke:var(--adv-cy,#4FD8FF)" stroke-opacity=".45" stroke-width="1.5" stroke-linejoin="round"/>
${largePi
  ? '<path d="M24 46Q26 36 36 36H72L70 44H62L59 63Q58 69 66 66L67 72Q50 81 50 66L53 44H43Q41 65 36 74H26Q33 61 34 44Q30 44 27 48Z" fill="#fff"/>'
  : `<text x="46" y="72" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-weight="700" font-size="54" style="fill:var(--adv-ink,#fff)">π</text>`}</svg>`;
}

/* ======================= React (V3): Math Adventure ======================= */
const R = (html: string) => ({ dangerouslySetInnerHTML: { __html: html } });
function Hud({ c }: { c: AdvCtx }) {
  const s = stats(c);
  return <header className="adv-hud">
    <div className="adv-brand"><Legacy html={advEmblem(44, 'hud')} /><span><b>KlasaUp 4</b><span>MATH ADVENTURE</span></span></div>
    <div className="adv-pills"><span className="adv-pill" aria-label={`${s.stars} gwiazdek`}><i className="adv-star" aria-hidden="true">★</i>{s.stars}</span>
      <span className="adv-pill" aria-label={`${fmtN(s.coins)} monet`}><i className="adv-coin" aria-hidden="true">✦</i>{fmtN(s.coins)}</span></div>
    <div className="adv-xp"><span className="adv-shield" aria-label={`Poziom ${s.lvl}`}>{s.lvl}</span>
      <span className="adv-xpbar" role="progressbar" aria-valuemin={0} aria-valuemax={500} aria-valuenow={s.xpIn} aria-label={ui("Doświadczenie")}><i style={{ width: `${Math.max(4, s.xpIn / 5)}%` }} /><b>{`${s.xpIn} / 500 XP`}</b></span></div>
  </header>;
}
function Ball({ id, size, lock = false, done = false }: { id: string; size: number; lock?: boolean; done?: boolean }) {
  const L = LOOK[id];
  return <span className={'adv-ball' + (lock ? ' lock' : '')} style={{ '--pa': L.a, '--pb': L.b, '--pg': L.glow, '--sz': `${size}px` }} aria-hidden="true">
    <span className="adv-ring" /><span className="adv-em" {...R(L.em)} />{done ? <span className="adv-badge ok">✓</span> : lock ? <span className="adv-badge lk">🔒</span> : null}</span>;
}
const Stars = ({ n, big }: { n: number; big?: boolean }) => <Legacy html={big === false ? starRow(n, false) : starRow(n)} />;
function Trophies({ c }: { c: AdvCtx }) {
  const s = stats(c);
  const bestOf = (id: string) => Math.max(0, ...s.ps.flatMap(p => (p.d.games || []).filter(g => g.id === id).map(g => c.best(p.d, g)?.best || 0)));
  const T: [string, string, string, boolean][] = [
    ['🚀', 'Start rakiety', 'Zagraj w pierwszą misję', s.played > 0], ['🪐', 'Zdobywca planety', 'Zdobądź 3 gwiazdki na dowolnej planecie', s.ps.some(p => p.done)],
    ['⚡', 'Kosmiczny rachmistrz', 'Błyskawiczny rachmistrz: co najmniej 90%', bestOf('rachmistrz') >= 90], ['⭐', 'Zbieracz gwiazd', 'Zbierz 25 gwiazdek', s.stars >= 25],
    ['🌟', 'Gwiezdny kolekcjoner', 'Zbierz 60 gwiazdek', s.stars >= 60], ['🗺️', 'Odkrywca galaktyki', 'Otwórz wszystkie planety', s.ps.every(p => p.open)],
    ['🎖️', 'Weteran misji', 'Zagraj we wszystkie misje', s.played === s.games], ['👑', 'Mistrz Matematyki', 'Wszystkie planety na 3 gwiazdki', s.ps.every(p => p.done)],
  ];
  return <section className="adv-panel"><h2 className="adv-h">{ui("Osiągnięcia")} <small>{`${T.filter(t => t[3]).length} / ${T.length}`}</small></h2>
    <div className="adv-tro">{T.map(([ic, n, d, ok]) => <div key={n} className={'adv-t' + (ok ? ' ok' : '')}><span aria-hidden="true">{ok ? ic : '🔒'}</span><b>{n}</b><small>{d}</small></div>)}</div></section>;
}
function AdvStatsPanel({ c }: { c: AdvCtx }) {
  const s = stats(c);
  return <section className="adv-panel"><h2 className="adv-h">{ui("Postęp misji")} <small>{`${s.stars} / ${s.maxStars} ★`}</small></h2>
    {s.ps.map(p => <button key={p.d.id} className="adv-srow" data-act="adv-planet" data-v={p.d.id} style={{ '--pg': LOOK[p.d.id].glow }}><Ball id={p.d.id} size={44} lock={!p.open} done={p.done} />
      <span className="adv-mis-b"><b>{p.d.name}</b><span className="adv-bar"><i style={{ width: `${Math.max(3, p.pct)}%` }} /></span></span><em>{`${p.pct}%`}</em></button>)}
    <p className="adv-hint">{ui("Poziom rośnie z każdą zagraną misją (500 XP na poziom). Monety to suma Twoich najlepszych wyników i zagranych misji.")}</p></section>;
}
export function AdvMap({ c, tab, msg }: { c: AdvCtx; tab: string; msg: string }) {
  const s = stats(c), ps = s.ps, n = ps.length;
  const ROW = 168, H = 60 + n * ROW;
  const pos = ps.map(p => ({ x: p.i % 2 ? 72 : 28, y: 40 + (n - 1 - p.i) * ROW + 62 }));
  let path = `M ${pos[0].x} ${pos[0].y}`;
  for (let i = 1; i < n; i++) { const a = pos[i - 1], b = pos[i], my = (a.y + b.y) / 2; path += ` C ${a.x} ${my + 40}, ${b.x} ${my - 40}, ${b.x} ${b.y}`; }
  const allOpen = ps.every(p => p.stars >= 1);
  const next = nextMission(c);
  const body = tab === 'trophy' ? <Trophies c={c} /> : tab === 'stats' ? <AdvStatsPanel c={c} /> : <>
    <button className={'adv-final' + (allOpen ? '' : ' locked')} data-act="adv-final" aria-label={`Wielki finał: zadania ze wszystkich planet${allOpen ? '' : ', zablokowany'}`}>
      <span className="adv-final-ic" aria-hidden="true">🏆</span><span><b>{ui("Wielki finał galaktyki")}</b><small>{allOpen ? 'Zadania ze wszystkich planet w jednej misji' : 'Zdobądź choć 1 gwiazdkę na każdej planecie'}</small></span>{allOpen ? null : <span aria-hidden="true">🔒</span>}</button>
    <div className="adv-map" style={{ height: `${H}px` }}>
      <svg className="adv-path" viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" aria-hidden="true"><path d={path} vectorEffect="non-scaling-stroke" /><path className="glow" d={path} vectorEffect="non-scaling-stroke" /></svg>
      {pos.slice(1).map((b, i) => { const a = pos[i]; return <i key={'d' + i} className={'adv-dot' + (ps[i + 1].open ? ' on' : '')} style={{ left: `${(a.x + b.x) / 2}%`, top: `${(a.y + b.y) / 2}px` }} />; })}
      {ps.map((p, k) => <button key={p.d.id} className={`adv-planet${p.open ? '' : ' locked'}${next && next.d.id === p.d.id ? ' cur' : ''}`} style={{ left: `${pos[k].x}%`, top: `${pos[k].y - 62}px`, '--pg': LOOK[p.d.id].glow }} data-act="adv-planet" data-v={p.d.id}
        aria-label={`${p.d.name}: ${p.stars} z 3 gwiazdek, ${p.pct}%${p.open ? '' : ', zablokowana'}`}>
        <svg className="adv-isle" viewBox="0 0 160 60" aria-hidden="true">
          <path fill="#292459" d="M4 13L23 40 41 36 58 54 88 47 104 59 141 35 156 13Z"/>
          <path fill="#55468c" d="M4 13L23 40 30 18 58 54 65 21 104 59 121 18 141 35 156 13Z"/>
          <ellipse cx="80" cy="13" rx="76" ry="12" fill="#17143c" stroke="var(--pg)" strokeWidth="2"/>
          <ellipse cx="80" cy="13" rx="63" ry="8" fill="none" stroke="#fff9" strokeDasharray="4 7"/>
        </svg>
        <Ball id={p.d.id} size={104} lock={!p.open} done={p.done} />
        {next && next.d.id === p.d.id ? <span className="adv-here" aria-hidden="true">🚀</span> : null}
        <span className="adv-card"><b>{planetName(p.d)}</b><span className="adv-row"><Stars n={p.stars} big={false} /><em>{`${p.pct}%`}</em></span><span className="adv-bar"><i style={{ width: `${Math.max(3, p.pct)}%` }} /></span></span>
      </button>)}
    </div></>;
  return <div className="adv"><Hud c={c} />
    <div className="realm sky-fort" aria-hidden="true" /><div className="adv-title"><h1><span>Math</span> Adventure</h1><span className="adv-sub">{ui("MISJE KLASY 4")}</span></div>
    {msg ? <p className="adv-msg" role="status" {...R(msg)} /> : null}
    {body}
    <div className="adv-launch">
      <div className="adv-ship" aria-hidden="true" {...R(SHIP)} />
      <div className="adv-earth" aria-hidden="true" />
      <div className="adv-acts">
        <button className={'adv-round' + (tab === 'trophy' ? ' on' : '')} data-act="adv-tab" data-v={tab === 'trophy' ? 'map' : 'trophy'} aria-label={ui("Osiągnięcia")} aria-pressed={String(tab === 'trophy')}>🏆</button>
        <button className="adv-go" data-act="adv-start" disabled={!next}><span aria-hidden="true">▶</span>{` ${tab === 'map' ? 'Rozpocznij misję' : 'Wróć do mapy'}`}</button>
        <button className={'adv-round' + (tab === 'stats' ? ' on' : '')} data-act="adv-tab" data-v={tab === 'stats' ? 'map' : 'stats'} aria-label={ui("Postęp")} aria-pressed={String(tab === 'stats')}><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="13" width="4" height="8" rx="1" /><rect x="10" y="8" width="4" height="13" rx="1" /><rect x="17" y="3" width="4" height="18" rx="1" /></svg></button>
      </div>
      {next && tab === 'map' ? <p className="adv-next">{ui("Następna misja:")} <b>{next.g.name}</b>{` · ${planetName(next.d)}`}</p> : null}
    </div></div>;
}
export function AdvPlanet({ c, id }: { c: AdvCtx; id: string }) {
  const p = planets(c).find(x => x.d.id === id); if (!p) return null;
  const L = LOOK[id], boss = hasBoss(p.d), bb = boss ? c.best(p.d, bossDef(p.d)!) : null;
  return <div className="adv"><Hud c={c} />
    <section className="adv-hero" style={{ '--pg': L.glow }}><Ball id={id} size={150} done={p.done} />
      <h1>{p.d.name}</h1><div className="adv-row big"><Stars n={p.stars} /><em>{`${p.pct}% planety`}</em></div>
      <span className="adv-bar"><i style={{ width: `${Math.max(3, p.pct)}%` }} /></span>
      <p className="adv-hint">{p.done ? 'Planeta zdobyta! Możesz poprawiać wyniki albo lecieć dalej.' : p.stars ? 'Zdobądź 3 gwiazdki: średnio co najmniej 90% we wszystkich misjach.' : 'Zagraj w misje – 1 gwiazdka planety otwiera następną.'}</p></section>
    <h2 className="adv-h">{ui("Misje na planecie")}</h2>
    <div className="adv-list">{(p.d.games || []).map((g, k) => { const b = c.best(p.d, g), st = b ? starsOf(b.best) : 0;
      return <button key={g.id} className="adv-mis" data-act="adv-game" data-v={g.id} style={{ '--pg': L.glow }}>
        <span className="adv-mis-n" aria-hidden="true">{k + 1}</span><span className="adv-mis-ic" aria-hidden="true">{g.icon}</span>
        <span className="adv-mis-b"><b>{g.name}</b><small>{g.desc}</small><span className="adv-row"><Stars n={st} /><em>{b ? `${b.best}% · ${b.plays}×` : 'nowa misja'}</em></span></span>
        <span className="adv-mis-go" aria-hidden="true">▶</span></button>; })}</div>
    {boss ? <button className="adv-boss" data-act="adv-boss" style={{ '--pg': L.glow }}><span className="adv-mis-ic" aria-hidden="true">👾</span><span className="adv-mis-b"><b>{ui("Misja bossa")}</b><small>{ui("10 zadań ze wszystkich misji tej planety. Pokonaj strażnika!")}</small>
      <span className="adv-row"><Stars n={bb ? starsOf(bb.best) : 0} /><em>{bb ? `${bb.best}%` : 'czeka na Ciebie'}</em></span></span><span className="adv-mis-go" aria-hidden="true">▶</span></button> : null}
  </div>;
}
