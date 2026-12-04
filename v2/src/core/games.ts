/* Gry do nauki. Każda gra = silnik (engine) + konfiguracja (cfg) z content/games.ts.
   Silnik daje: total (liczba rund), view() → HTML, on(akcja, wartość), opcjonalnie tick() co sekundę.
   Powłoka (mountGame) rysuje nagłówek, wynik i ekran końcowy; kliknięcia mają atrybut data-g (nie data-act). */
import type { Dzial, Question } from './types';

export interface GameDef { id: string; name: string; icon: string; desc: string; engine: string; cfg?: any }
export interface Engine { total: number; done: number; score: number; over: boolean; view(): string; on(a: string, v: string): void; tick?(): void; result?(): string }

const R = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const P = <T>(a: T[]): T => a[Math.floor(Math.random() * a.length)];
const shuffle = <T>(a: T[]): T[] => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = (s: unknown) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const btn = (g: string, v: string | number, label: string, cls = '', extra = '') => `<button class="g-btn ${cls}" data-g="${g}" data-v="${esc(v)}"${extra}>${label}</button>`;
const nextBtn = (last: boolean) => `<div class="g-acts">${btn('next', '', last ? 'Zobacz wynik' : 'Dalej →', 'pri')}</div>`;
const fbBox = (fb: { ok: boolean; msg: string } | null) => fb ? `<div class="g-fb ${fb.ok ? 'ok' : 'bad'}" role="status"><b>${fb.ok ? 'Dobrze!' : 'Jeszcze nie.'}</b> ${fb.msg}</div>` : '';
/** klawiatura ekranowa; keys = dozwolone znaki */
const pad = (val: string, keys = '1234567890', unit = '') => `<div class="g-disp" aria-live="polite">${esc(val) || '<span class="g-ph">?</span>'}${unit ? ` <small>${unit}</small>` : ''}</div>
  <div class="g-pad">${keys.split('').map(k => btn('k', k, k)).join('')}${btn('k', 'del', '⌫', 'soft', ' aria-label="Usuń"')}${btn('ok', '', 'OK', 'pri')}</div>`;
const pl3 = (n: number, f: [string, string, string]) => { if (n === 1) return f[0]; const u = n % 10, t = n % 100; return u >= 2 && u <= 4 && (t < 12 || t > 14) ? f[1] : f[2]; };
const yours = (v: string, unit = '') => `Twoja odpowiedź: <b>${esc(v)}${unit}</b>. `;
const typeKey = (cur: string, v: string, max = 8) => v === 'del' ? cur.slice(0, -1) : cur.length < max ? cur + v : cur;
const toBase = (n: number, b: number, len: number) => { const d: number[] = []; for (let i = 0; i < len; i++) { d.unshift(n % b); n = Math.floor(n / b); } return d; };
const opts4 = (ok: number, spread: number[], min = 0, max = 1e9) => { const s = new Set([ok]); let g = 0; while (s.size < 4 && g++ < 200) { const d = ok + P(spread); if (d >= min && d <= max) s.add(d); } let k = 1; while (s.size < 4) s.add(ok + spread.length + k++); return shuffle([...s]); };

/** prosta „runda z odpowiedzią i informacją zwrotną” – wspólny szkielet */
function base(total: number) {
  return { total, done: 0, score: 0, over: false, fb: null as null | { ok: boolean; msg: string } };
}

/* ---------- 1. Karty z kropkami (10 ↔ 2) ---------- */
function cards(cfg: any): Engine {
  const bits = cfg?.bits || 5, vals = Array.from({ length: bits }, (_, i) => 2 ** (bits - 1 - i));
  const st = { ...base(cfg?.n || 8), lit: [] as number[], t: 0, mode: 'bin', opts: [] as number[], pick: -1 };
  const round = () => { st.t = R(1, 2 ** bits - 1); st.mode = st.done % 2 ? 'dec' : 'bin'; st.lit = st.mode === 'dec' ? vals.map(v => (st.t & v) ? 1 : 0) : vals.map(() => 0); st.opts = opts4(st.t, [-1, 1, -2, 2, 4, -4, 8, -8], 1, 2 ** bits - 1); st.pick = -1; st.fb = null; };
  round();
  const sum = () => vals.reduce((a, v, i) => a + (st.lit[i] ? v : 0), 0);
  const expl = () => vals.filter((_, i) => st.lit[i]).join(' + ') || '0';
  return Object.assign(st, {
    view() {
      const dec = st.mode === 'dec';
      const cs = vals.map((v, i) => `<button class="g-card${st.lit[i] ? ' on' : ''}" data-g="flip" data-v="${i}"${dec || st.fb ? ' disabled' : ''} aria-label="Karta ${v}, ${st.lit[i] ? 'odkryta' : 'zakryta'}"><small>${v}</small><span class="g-dots">${st.lit[i] ? '<i></i>'.repeat(v) : ''}</span><b>${st.lit[i]}</b></button>`).join('');
      return `<p class="g-task">${dec ? 'Ile kropek razem? Zamień na system dziesiątkowy.' : 'Odkryj karty, żeby kropek było tyle, ile pokazuje liczba.'}</p>
        <div class="g-big ${dec ? 'blue' : ''}">${dec ? st.lit.join('') : st.t}<small>${dec ? '(2)' : '(10)'}</small></div>
        <div class="g-cards" style="--n:${bits}">${cs}</div>
        ${dec ? `<div class="g-opts">${st.opts.map(o => btn('pick', o, String(o), st.fb ? (o === st.t ? 'ok' : o === st.pick ? 'bad' : '') : '')).join('')}</div>`
          : `<p class="g-sum">Suma kropek: <b>${sum()}</b> · zapis: <b class="mono">${st.lit.join('')}</b></p>${st.fb ? '' : `<div class="g-acts">${btn('check', '', 'Sprawdź', 'pri')}</div>`}`}
        ${fbBox(st.fb)}${st.fb ? nextBtn(st.done + 1 >= st.total) : ''}`;
    },
    on(a: string, v: string) {
      if (a === 'flip') st.lit[+v] = st.lit[+v] ? 0 : 1;
      else if (a === 'check' || a === 'pick') {
        if (a === 'pick') st.pick = +v;
        const ok = a === 'pick' ? +v === st.t : sum() === st.t;
        if (a === 'check' && !ok) { const want = vals.map(x => (st.t & x) ? 1 : 0); st.fb = { ok, msg: `${st.t} = ${vals.filter((_, i) => want[i]).join(' + ')}, czyli <b class="mono">${want.join('')}</b>.` }; }
        else st.fb = { ok, msg: `${st.lit.join('')} → ${expl()} = <b>${st.t}</b>.` };
        if (ok) st.score++;
      } else if (a === 'next') { st.done++; if (st.done >= st.total) st.over = true; else round(); }
    },
  });
}

/* ---------- 2. Pojedynek robotów (10 ↔ 2 na czas) ---------- */
function duel(cfg: any): Engine {
  const st = { ...base(cfg?.n || 10), t: 0, mode: 'dec', val: '', robot: 0, left: cfg?.sec || 150, next: R(8, 12) };
  const round = () => { st.t = R(2, 31); st.mode = st.done % 2 ? 'bin' : 'dec'; st.val = ''; st.fb = null; };
  round();
  return Object.assign(st, {
    view() {
      const bin = st.t.toString(2), askDec = st.mode === 'dec';
      return `<div class="g-duel"><span>Ty <b>${st.score}</b></span><span class="g-timer${st.left < 20 ? ' low' : ''}">${Math.floor(st.left / 60)}:${String(st.left % 60).padStart(2, '0')}</span><span>Robot <b>${st.robot}</b></span></div>
        <p class="g-task">${askDec ? 'Robot mówi liczbę dwójkową. Ile to dziesiątkowo?' : 'Robot mówi liczbę dziesiątkową. Zapisz ją dwójkowo.'}</p>
        <div class="g-big ${askDec ? 'blue' : ''}">${askDec ? bin : st.t}<small>${askDec ? '(2)' : '(10)'}</small></div>
        ${st.fb ? fbBox(st.fb) + nextBtn(st.done + 1 >= st.total) : pad(st.val, askDec ? '1234567890' : '10')}`;
    },
    on(a: string, v: string) {
      if (a === 'k') st.val = typeKey(st.val, v);
      else if (a === 'ok' && st.val) {
        const bin = st.t.toString(2), ok = st.mode === 'dec' ? +st.val === st.t : st.val.replace(/^0+/, '') === bin;
        const w = bin.split('').map((b, i) => b === '1' ? 2 ** (bin.length - 1 - i) : 0).filter(Boolean).join(' + ');
        st.fb = { ok, msg: (ok ? '' : yours(st.val)) + `${bin} (2) = ${w} = <b>${st.t}</b> (10).` }; if (ok) st.score++;
      } else if (a === 'next') { st.done++; if (st.done >= st.total) st.over = true; else round(); }
    },
    tick() { if (st.over) return; st.left--; if (--st.next <= 0) { st.robot = Math.min(st.total, st.robot + 1); st.next = R(9, 14); } if (st.left <= 0) st.over = true; },
    result() { return st.score > st.robot ? `Wygrana z robotem ${st.score} : ${st.robot}!` : st.score === st.robot ? `Remis ${st.score} : ${st.robot}.` : `Robot wygrał ${st.robot} : ${st.score}. Spróbuj jeszcze raz!`; },
  });
}

/* ---------- 3. Pizzeria ułamków ---------- */
function pizzaSvg(n: number, on: boolean[], eaten: boolean[] | null, click: boolean) {
  const c = 80, r = 72; let s = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
    const x0 = c + r * Math.cos(a0), y0 = c + r * Math.sin(a0), x1 = c + r * Math.cos(a1), y1 = c + r * Math.sin(a1);
    const d = n === 1 ? `M${c} ${c - r}A${r} ${r} 0 1 1 ${c - 0.01} ${c - r}Z` : `M${c} ${c}L${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 ${1 / n > 0.5 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z`;
    const fill = eaten ? (eaten[i] ? '#F3EEDF' : '#F2B64B') : on[i] ? '#E2571B' : '#F7E2B0';
    s += `<path d="${d}" fill="${fill}" stroke="#1B1B1B" stroke-width="3"${click ? ` data-g="sl" data-v="${i}" style="cursor:pointer"` : ''}/>`;
  }
  return `<svg class="g-pizza" viewBox="0 0 160 160" role="img" aria-label="Pizza podzielona na ${n} kawałków">${s}</svg>`;
}
function pizza(cfg: any): Engine {
  const st = { ...base(cfg?.n || 8), b: 4, a: 1, c: 0, kind: 'put', lit: [] as boolean[], eaten: [] as boolean[], opts: [] as string[], pick: '' };
  const round = () => {
    st.b = P([2, 3, 4, 5, 6, 8]); st.kind = ['put', 'left', 'sum'][st.done % 3]; st.fb = null; st.pick = '';
    st.a = R(1, st.b - 1); st.c = st.kind === 'sum' ? R(1, Math.max(1, st.b - st.a)) : 0; if (st.a + st.c > st.b) st.c = st.b - st.a;
    st.lit = Array(st.b).fill(false); st.eaten = Array(st.b).fill(false); shuffle([...Array(st.b).keys()]).slice(0, st.a).forEach(i => st.eaten[i] = true);
    const left = st.b - st.a; st.opts = shuffle([...new Set([`${left}/${st.b}`, `${st.a}/${st.b}`, `${left}/${st.b + 1 > 8 ? st.b - 1 : st.b + 1}`, `${st.b}/${left}`, `1/${st.b}`])]).slice(0, 4);
    if (!st.opts.includes(`${left}/${st.b}`)) st.opts[0] = `${left}/${st.b}`;
  };
  round();
  const cnt = () => st.lit.filter(Boolean).length;
  const frac = (a: number, b: number) => `<span class="g-frac"><b>${a}</b><i></i><b>${b}</b></span>`;
  return Object.assign(st, {
    view() {
      if (st.kind === 'left') return `<p class="g-task">Goście zjedli część pizzy. Jaka część <b>została</b>?</p>${pizzaSvg(st.b, [], st.eaten, false)}
        <div class="g-opts">${st.opts.map(o => btn('pick', o, frac(+o.split('/')[0], +o.split('/')[1]), st.fb ? (o === `${st.b - st.a}/${st.b}` ? 'ok' : o === st.pick ? 'bad' : '') : '')).join('')}</div>${fbBox(st.fb)}${st.fb ? nextBtn(st.done + 1 >= st.total) : ''}`;
      const want = st.kind === 'sum' ? `${frac(st.a, st.b)} + ${frac(st.c, st.b)}` : frac(st.a, st.b);
      return `<p class="g-task">Zamówienie: nałóż na talerz ${want} pizzy. Stukaj kawałki.</p>${pizzaSvg(st.b, st.lit, null, !st.fb)}
        <p class="g-sum">Na talerzu: ${frac(cnt(), st.b)}</p>${st.fb ? fbBox(st.fb) + nextBtn(st.done + 1 >= st.total) : `<div class="g-acts">${btn('check', '', 'Podaj klientowi', 'pri')}</div>`}`;
    },
    on(a: string, v: string) {
      if (a === 'sl') st.lit[+v] = !st.lit[+v];
      else if (a === 'check') { const want = st.a + st.c, ok = cnt() === want; st.fb = { ok, msg: st.kind === 'sum' ? `${st.a}/${st.b} + ${st.c}/${st.b} = <b>${want}/${st.b}</b> – dodajesz liczniki, mianownik zostaje.` : `${st.a}/${st.b} to ${st.a} z ${st.b} równych kawałków.` }; if (ok) st.score++; }
      else if (a === 'pick') { st.pick = v; const ok = v === `${st.b - st.a}/${st.b}`; st.fb = { ok, msg: `Pizza miała ${st.b} kawałków, zjedzono ${st.a}, zostało <b>${st.b - st.a}/${st.b}</b>.` }; if (ok) st.score++; }
      else if (a === 'next') { st.done++; if (st.done >= st.total) st.over = true; else round(); }
    },
  });
}

/* ---------- 4. Ogród z kratek (pole i obwód) ---------- */
function garden(cfg: any): Engine {
  const W = 8, H = 6;
  const st = { ...base(cfg?.n || 8), kind: 'area', w: 3, h: 2, x: 0, y: 0, cells: new Set<number>(), val: '' };
  const round = () => { st.kind = ['area', 'per', 'paint'][st.done % 3]; st.w = R(2, 6); st.h = R(2, 5); st.x = R(0, W - st.w); st.y = R(0, H - st.h); st.cells = new Set(); st.val = ''; st.fb = null; };
  round();
  const inRect = (i: number) => { const x = i % W, y = Math.floor(i / W); return x >= st.x && x < st.x + st.w && y >= st.y && y < st.y + st.h; };
  return Object.assign(st, {
    view() {
      const paint = st.kind === 'paint';
      const g = Array.from({ length: W * H }, (_, i) => paint ? `<button class="g-cell${st.cells.has(i) ? ' on' : ''}" data-g="cell" data-v="${i}"${st.fb ? ' disabled' : ''} aria-label="kratka ${i % W + 1}, ${Math.floor(i / W) + 1}"></button>` : `<span class="g-cell${inRect(i) ? ' on' : ''}"></span>`).join('');
      const task = st.kind === 'area' ? 'Ile kratek ma pole tej grządki?' : st.kind === 'per' ? 'Jaki obwód ma ta grządka? (bok kratki = 1)' : `Zamaluj prostokątną grządkę o polu <b>${st.w * st.h}</b> ${pl3(st.w * st.h, KR)} i obwodzie <b>${2 * (st.w + st.h)}</b>.`;
      return `<p class="g-task">${task}</p><div class="g-grid" style="--w:${W}">${g}</div>
        ${st.fb ? fbBox(st.fb) + nextBtn(st.done + 1 >= st.total) : paint ? `<p class="g-sum">Zamalowane: <b>${st.cells.size}</b></p><div class="g-acts">${btn('clear', '', 'Wyczyść', 'soft')}${btn('check', '', 'Sprawdź', 'pri')}</div>` : pad(st.val)}`;
    },
    on(a: string, v: string) {
      if (a === 'cell') { const i = +v; st.cells.has(i) ? st.cells.delete(i) : st.cells.add(i); }
      else if (a === 'clear') st.cells.clear();
      else if (a === 'k') st.val = typeKey(st.val, v, 3);
      else if (a === 'ok' && st.val) { const want = st.kind === 'area' ? st.w * st.h : 2 * (st.w + st.h), ok = +st.val === want;
        st.fb = { ok, msg: (ok ? '' : yours(st.val)) + (st.kind === 'area' ? `W rzędzie: ${st.w} ${pl3(st.w, KR)}, rzędy: ${st.h}. ${st.w} · ${st.h} = <b>${want}</b> ${pl3(want, KR)}.` : `Obwód to suma wszystkich boków: ${st.w} + ${st.h} + ${st.w} + ${st.h} = <b>${want}</b>.`) }; if (ok) st.score++; }
      else if (a === 'check') {
        const xs = [...st.cells].map(i => i % W), ys = [...st.cells].map(i => Math.floor(i / W));
        const w = xs.length ? Math.max(...xs) - Math.min(...xs) + 1 : 0, h = ys.length ? Math.max(...ys) - Math.min(...ys) + 1 : 0;
        const rect = st.cells.size === w * h && w > 0, ok = rect && w * h === st.w * st.h && 2 * (w + h) === 2 * (st.w + st.h);
        st.fb = { ok, msg: ok ? `Prostokąt ${w} × ${h}: pole ${w * h}, obwód ${2 * (w + h)}.` : `Szukany prostokąt to <b>${st.w} × ${st.h}</b> (pole ${st.w * st.h}, obwód ${2 * (st.w + st.h)}).${rect ? '' : ' Zamalowane kratki muszą tworzyć pełny prostokąt.'}` }; if (ok) st.score++;
      } else if (a === 'next') { st.done++; if (st.done >= st.total) st.over = true; else round(); }
    },
  });
}

/* ---------- 5. Sklepik z resztą ---------- */
const GOODS: [string, number][] = [['chleb', 450], ['mleko', 320], ['jabłka', 590], ['jogurt', 260], ['zeszyt', 380], ['długopis', 250], ['banan', 140], ['sok', 470], ['bułka', 90], ['ser', 830], ['czekolada', 560], ['woda', 199]];
const zl = (g: number) => `${Math.floor(g / 100)},${String(g % 100).padStart(2, '0')} zł`;
function shop(cfg: any): Engine {
  const st = { ...base(cfg?.n || 8), kind: 'sum', items: [] as [string, number][], pay: 0, want: 0, val: '', txt: '' };
  const round = () => {
    st.kind = ['sum', 'change', 'kg'][st.done % 3]; st.val = ''; st.fb = null;
    if (st.kind === 'kg') { const g = P([100, 200, 300, 400, 500, 250, 750]), pk = P([10, 12, 16, 20, 24, 30, 40]); st.want = Math.round(pk * 100 * g / 1000); st.txt = `Ser kosztuje <b>${pk} zł za 1 kg</b>. Ile zapłacisz za <b>${g} g</b>?`; st.items = []; return; }
    st.items = shuffle(GOODS).slice(0, st.kind === 'sum' ? R(2, 3) : 2); const tot = st.items.reduce((a, x) => a + x[1], 0);
    if (st.kind === 'sum') { st.want = tot; st.txt = 'Ile razem kosztują zakupy?'; }
    else { st.pay = [1000, 2000, 5000].find(p => p > tot)!; st.want = st.pay - tot; st.txt = `Płacisz banknotem <b>${st.pay / 100} zł</b>. Ile reszty dostaniesz?`; }
  };
  round();
  const parse = (s: string) => { const [a, b = ''] = s.split(','); return (+a || 0) * 100 + +(b + '00').slice(0, 2); };
  return Object.assign(st, {
    view() {
      const list = st.items.length ? `<div class="g-receipt">${st.items.map(([n, p]) => `<div><span>${n}</span><b>${zl(p)}</b></div>`).join('')}</div>` : '';
      return `<p class="g-task">${st.txt}</p>${list}${st.fb ? fbBox(st.fb) + nextBtn(st.done + 1 >= st.total) : pad(st.val, '1234567890,', 'zł')}<p class="g-note">Grosze wpisz po przecinku, np. 7,50.</p>`;
    },
    on(a: string, v: string) {
      if (a === 'k') { if (v === ',' && st.val.includes(',')) return; const c = typeKey(st.val, v, 7); if (/,\d{3}/.test(c)) return; st.val = c; }
      else if (a === 'ok' && st.val) {
        const ok = parse(st.val) === st.want, tot = st.items.reduce((s, x) => s + x[1], 0);
        st.fb = { ok, msg: (ok ? '' : yours(st.val, ' zł')) + (st.kind === 'sum' ? `${st.items.map(x => zl(x[1])).join(' + ')} = <b>${zl(st.want)}</b>.` : st.kind === 'change' ? `Zakupy: ${zl(tot)}. ${st.pay / 100} zł − ${zl(tot)} = <b>${zl(st.want)}</b>.` : `1 kg = 1000 g. Policz, jaka to część kilograma, i pomnóż: <b>${zl(st.want)}</b>.`) };
        if (ok) st.score++;
      } else if (a === 'next') { st.done++; if (st.done >= st.total) st.over = true; else round(); }
    },
  });
}

/* ---------- 6. Maszyna systemów: kropki / monety / liczydło / paczki ---------- */
const SKINS: Record<string, { unit: [string, string, string]; places: string[]; verb: string }> = {
  dots: { unit: ['kropka', 'kropki', 'kropek'], places: ['', '', '', ''], verb: 'Stuknij pudełko, w którym jest za dużo kropek – wybuchną i zrobią 1 kropkę po lewej.' },
  coins: { unit: ['moneta', 'monety', 'monet'], places: ['złota', 'srebrna', 'miedziana', 'drobna'], verb: 'Stuknij stos, w którym jest za dużo monet – kantor wymieni je na 1 monetę o większej wartości.' },
  abacus: { unit: ['koralik', 'koraliki', 'koralików'], places: ['', '', '', ''], verb: 'Stuknij pełny pręt – koraliki spadną, a na pręcie wyżej przybędzie 1.' },
  packs: { unit: ['cukierek', 'cukierki', 'cukierków'], places: ['skrzynie', 'pudła', 'woreczki', 'luzem'], verb: 'Stuknij miejsce, w którym jest za dużo – zapakujesz je do 1 większej paczki.' },
};
const KR: [string, string, string] = ['kratka', 'kratki', 'kratek'];
const PLANETS: Record<number, string> = { 2: 'Dwójkowo', 3: 'Trójkowo', 4: 'Czwórkowo', 5: 'Piątkowo', 10: 'Ziemia' };
function machine(cfg: any): Engine {
  const skin = SKINS[cfg?.skin || 'dots'], bases: number[] = cfg?.bases || [2, 3, 2, 5, 10, 2], cols = 4;
  const st = { ...base(cfg?.n || 6), b: 2, n: 0, box: [] as number[], kind: 'build', val: '', moves: 0 };
  const round = () => {
    st.b = bases[st.done % bases.length]; st.kind = st.done % 2 ? 'read' : 'build'; st.val = ''; st.fb = null; st.moves = 0;
    st.n = st.b === 10 ? R(11, 39) : R(st.b + 1, Math.min(st.b ** cols - 1, st.b === 2 ? 15 : st.b === 3 ? 26 : 40));
    st.box = st.kind === 'build' ? [0, 0, 0, st.n] : toBase(st.n, st.b, cols);
  };
  round();
  const stable = () => st.box.every(x => x < st.b);
  const pv = (i: number) => st.b ** (cols - 1 - i);
  const items = (k: number) => {
    if (cfg?.skin === 'coins') return Array.from({ length: k }, () => `<i class="coin"></i>`).join('');
    if (cfg?.skin === 'abacus') return Array.from({ length: k }, () => `<i class="bead"></i>`).join('');
    if (cfg?.skin === 'packs') return Array.from({ length: k }, () => `<i class="pack"></i>`).join('');
    return Array.from({ length: k }, () => '<i></i>').join('');
  };
  return Object.assign(st, {
    view() {
      const build = st.kind === 'build';
      const boxes = st.box.map((k, i) => `<button class="g-box ${cfg?.skin || 'dots'}${k >= st.b ? ' full' : ''}" data-g="ex" data-v="${i}"${!build || st.fb || k < st.b || i === 0 ? ' disabled' : ''} aria-label="${skin.places[i] || 'miejsce ' + pv(i)}: ${k}">
        <small>${skin.places[i] ? skin.places[i] + ' · ' : ''}×${pv(i)}</small><span class="g-items">${items(k)}</span><b>${k}</b></button>`).join('');
      const head = cfg?.skin === 'coins' ? `Planeta ${PLANETS[st.b] || st.b}: kurs ${st.b} za 1` : `Maszyna 1 ← ${st.b}`;
      const task = build ? (stable() ? `Gotowe! Odczytaj liczbę od lewej (bez zer na początku).` : `Masz <b>${st.n}</b> ${pl3(st.n, skin.unit)}. ${skin.verb}`) : `Ile ${skin.unit[2]} jest razem, gdy policzysz wszystko po jednym?`;
      return `<div class="g-badge">${head}</div><p class="g-task">${task}</p><div class="g-boxes">${boxes}</div>
        ${st.fb ? fbBox(st.fb) + nextBtn(st.done + 1 >= st.total) : build ? (stable() ? pad(st.val, st.b === 10 ? '1234567890' : '0123456789'.slice(0, st.b)) : '') : pad(st.val)}`;
    },
    on(a: string, v: string) {
      if (a === 'ex') { const i = +v; if (st.box[i] >= st.b && i > 0) { st.box[i] -= st.b; st.box[i - 1]++; st.moves++; } }
      else if (a === 'k') st.val = typeKey(st.val, v, 5);
      else if (a === 'ok' && st.val) {
        const digits = toBase(st.n, st.b, cols).join('').replace(/^0+/, '');
        const ok = st.kind === 'build' ? st.val.replace(/^0+/, '') === digits : +st.val === st.n;
        const w = toBase(st.n, st.b, cols).map((d, i) => d ? `${d}·${pv(i)}` : '').filter(Boolean).join(' + ');
        st.fb = { ok, msg: (ok ? '' : yours(st.val)) + `${st.n} w systemie o podstawie ${st.b} to <b class="mono">${digits}</b>, bo ${w} = ${st.n}.` }; if (ok) st.score++;
      } else if (a === 'next') { st.done++; if (st.done >= st.total) st.over = true; else round(); }
    },
  });
}

/* ---------- 7. Własny system plemienia ---------- */
const SYM = ['○', '△', '◇', '☆', '□'];
function ownsys(cfg: any): Engine {
  const bases: number[] = cfg?.bases || [3, 3, 4, 4, 5, 5, 3, 4];
  const st = { ...base(cfg?.n || 8), b: 3, n: 0, kind: 'write', val: '', opts: [] as number[], pick: -1 };
  const round = () => { st.b = bases[st.done % bases.length]; st.kind = st.done % 2 ? 'read' : 'write'; st.n = R(st.b, st.b ** 3 - 1 > 40 ? 40 : st.b ** 3 - 1); st.val = ''; st.fb = null; st.pick = -1; st.opts = opts4(st.n, [-1, 1, -st.b, st.b, 2, -2], 1, 99); };
  round();
  const enc = (n: number) => n.toString(st.b).split('').map(d => SYM[+d]).join('');
  return Object.assign(st, {
    view() {
      const legend = `<div class="g-legend">${SYM.slice(0, st.b).map((s, i) => `<span><b>${s}</b> = ${i}</span>`).join('')}</div><p class="g-note">Plemię liczy po <b>${st.b}</b>: miejsca od prawej znaczą 1, ${st.b}, ${st.b * st.b}.</p>`;
      if (st.kind === 'read') return `${legend}<p class="g-task">Ile to jest?</p><div class="g-big sym">${enc(st.n)}</div>
        <div class="g-opts">${st.opts.map(o => btn('pick', o, String(o), st.fb ? (o === st.n ? 'ok' : o === st.pick ? 'bad' : '') : '')).join('')}</div>${fbBox(st.fb)}${st.fb ? nextBtn(st.done + 1 >= st.total) : ''}`;
      return `${legend}<p class="g-task">Zapisz znakami plemienia liczbę <b>${st.n}</b>.</p><div class="g-disp sym">${esc(st.val) || '<span class="g-ph">?</span>'}</div>
        ${st.fb ? fbBox(st.fb) + nextBtn(st.done + 1 >= st.total) : `<div class="g-pad">${SYM.slice(0, st.b).map(s => btn('k', s, s, 'sym')).join('')}${btn('k', 'del', '⌫', 'soft', ' aria-label="Usuń"')}${btn('ok', '', 'OK', 'pri')}</div>`}`;
    },
    on(a: string, v: string) {
      if (a === 'k') st.val = v === 'del' ? [...st.val].slice(0, -1).join('') : [...st.val].length < 5 ? st.val + v : st.val;
      else if (a === 'ok' && st.val) { const ok = st.val.replace(new RegExp('^' + SYM[0] + '+'), '') === enc(st.n); st.fb = { ok, msg: (ok ? '' : yours(st.val)) + `${st.n} = ${st.n.toString(st.b).split('').map((d, i, arr) => `${d}·${st.b ** (arr.length - 1 - i)}`).join(' + ')} → <b>${enc(st.n)}</b>.` }; if (ok) st.score++; }
      else if (a === 'pick') { st.pick = +v; const ok = +v === st.n; st.fb = { ok, msg: `${enc(st.n)} = ${st.n.toString(st.b).split('').map((d, i, arr) => `${d}·${st.b ** (arr.length - 1 - i)}`).join(' + ')} = <b>${st.n}</b>.` }; if (ok) st.score++; }
      else if (a === 'next') { st.done++; if (st.done >= st.total) st.over = true; else round(); }
    },
  });
}

/* ---------- 8. Quiz z nagrodą: piramida, mapa, wyścig, zwykły ---------- */
export interface QItem { q: string; ok: string; bad: string[]; ex?: string; t?: number }
/** pytania jednokrotnego wyboru z generatorów działu */
export function itemsFromGens(dz: Dzial, skills?: string[], n = 40): QItem[] {
  const gens = dz.lessons.flatMap(l => l.skills).filter(s => !skills || skills.includes(s.id)).flatMap(s => s.gens);
  const out: QItem[] = []; const seen = new Set<string>(); let g = 0;
  while (out.length < n && g++ < n * 8 && gens.length) {
    const q: Question = P(gens).f(); if (q.type !== 'one' || !q.opts || seen.has(q.html)) continue;
    if (/<div class="tree"|<svg/.test(q.html)) continue; seen.add(q.html);
    const ok = q.opts[q.fields[0].ans]; out.push({ q: q.html, ok, bad: q.opts.filter(o => o !== ok), ex: q.expl });
  }
  return out;
}
function quiz(cfg: any, dz: Dzial): Engine {
  const skinName: string = cfg?.skin || 'plain', race = skinName === 'race';
  let pool: QItem[] = cfg?.items ? shuffle(cfg.items) : itemsFromGens(dz, cfg?.skills);
  const st = { ...base(race ? 999 : Math.min(cfg?.n || 10, pool.length || 1)), i: 0, cur: null as QItem | null, opts: [] as string[], pick: '', left: cfg?.sec || 60, answered: 0 };
  const round = () => { if (st.i >= pool.length) { pool = cfg?.items ? shuffle(cfg.items) : itemsFromGens(dz, cfg?.skills); st.i = 0; } st.cur = pool[st.i++] || { q: 'Brak pytań', ok: 'OK', bad: ['–'] }; st.opts = shuffle([st.cur.ok, ...st.cur.bad.slice(0, 3)]); st.pick = ''; st.fb = null; };
  round();
  const reward = () => {
    const tot = race ? 10 : st.total;
    if (skinName === 'pyramid') { let rows = '', k = 0; for (let r = 1; r <= 4; r++) { rows += `<div>${Array.from({ length: r }, () => `<i class="${k++ >= 10 - st.score ? 'on' : ''}"></i>`).join('')}</div>`; } return `<div class="g-pyr" aria-label="Piramida: ${st.score} z 10 bloków">${rows}</div>`; }
    if (skinName === 'map') return `<div class="g-map" aria-label="Mapa: ${st.score} z ${tot} fragmentów">${Array.from({ length: tot }, (_, i) => `<i class="${i < st.score ? 'on' : ''}"></i>`).join('')}</div>`;
    if (skinName === 'thermo' && st.cur?.t != null) { const p = Math.max(5, Math.min(95, (st.cur.t + 20) / 1.4)); return `<div class="g-thermo"><span class="g-tube"><i style="height:${p}%"></i></span><b>${st.cur.t}°C</b></div>`; }
    if (race) return `<div class="g-duel"><span>Dobrze: <b>${st.score}</b></span><span class="g-timer${st.left < 10 ? ' low' : ''}">0:${String(st.left).padStart(2, '0')}</span><span>Odpowiedzi: <b>${st.answered}</b></span></div>`;
    return '';
  };
  return Object.assign(st, {
    view() {
      const c = st.cur!;
      return `${reward()}<div class="g-q">${c.q}</div><div class="g-opts col">${st.opts.map(o => btn('pick', o, o, st.fb ? (o === c.ok ? 'ok' : o === st.pick ? 'bad' : '') : '', st.fb ? ' disabled' : '')).join('')}</div>
        ${race ? '' : fbBox(st.fb) + (st.fb ? nextBtn(st.done + 1 >= st.total) : '')}`;
    },
    on(a: string, v: string) {
      if (a === 'pick' && !st.fb) { st.pick = v; const ok = v === st.cur!.ok; st.answered++; if (ok) st.score++;
        if (race) { round(); return; }
        st.fb = { ok, msg: st.cur!.ex || `Poprawna odpowiedź: <b>${st.cur!.ok}</b>.` }; }
      else if (a === 'next') { st.done++; if (st.done >= st.total) st.over = true; else round(); }
    },
    tick: race ? () => { if (st.over) return; if (--st.left <= 0) { st.over = true; st.total = 10; st.score = Math.min(st.score, 10); } } : undefined,
    result() { return race ? `W minutę: ${st.score} dobrych odpowiedzi na ${st.answered}.` : skinName === 'pyramid' ? `Piramida: ${st.score} z ${st.total} bloków.` : skinName === 'map' ? `Mapa: ${st.score} z ${st.total} fragmentów.` : ''; },
  });
}

/* ---------- 9. Memory ---------- */
function memory(cfg: any): Engine {
  const pairs: [string, string][] = shuffle<[string, string]>(cfg?.pairs || []).slice(0, cfg?.k || 6);
  const cardsArr = shuffle(pairs.flatMap((p, i) => [{ t: p[0], p: i }, { t: p[1], p: i }]));
  const st = { ...base(pairs.length), open: [] as number[], found: new Set<number>(), moves: 0, lock: false };
  return Object.assign(st, {
    view() {
      return `<p class="g-task">Odkryj dwie karty. Szukaj par: ${esc(cfg?.hint || 'które do siebie pasują')}.</p><div class="g-mem">${cardsArr.map((c, i) => { const up = st.open.includes(i) || st.found.has(c.p);
        return `<button class="g-mc${up ? ' up' : ''}${st.found.has(c.p) ? ' ok' : ''}" data-g="mc" data-v="${i}"${up ? ' disabled' : ''} aria-label="${up ? esc(c.t) : 'Zakryta karta'}">${up ? esc(c.t) : '?'}</button>`; }).join('')}</div>
        <p class="g-sum">Ruchy: <b>${st.moves}</b> · pary: <b>${st.found.size}</b> / ${pairs.length}</p>${st.open.length === 2 ? `<div class="g-acts">${btn('hide', '', 'Zakryj', 'pri')}</div>` : ''}`;
    },
    on(a: string, v: string) {
      if (a === 'mc' && st.open.length < 2) { st.open.push(+v); if (st.open.length === 2) { st.moves++; const [x, y] = st.open; if (cardsArr[x].p === cardsArr[y].p) { st.found.add(cardsArr[x].p); st.open = []; st.done = st.found.size; if (st.found.size === pairs.length) { st.over = true; st.score = Math.round(pairs.length * Math.min(1, (pairs.length + 2) / st.moves)); } } } }
      else if (a === 'hide') st.open = [];
    },
    result() { return `Wszystkie pary w ${st.moves} ruchach.`; },
  });
}

/* ---------- 10. Sortownia ---------- */
function sorter(cfg: any, dz: Dzial): Engine {
  const gens = dz.lessons.flatMap(l => l.skills).filter(s => !cfg?.skills || cfg.skills.includes(s.id)).flatMap(s => s.gens);
  const rounds: { cats: string[]; items: [string, number][] }[] = cfg?.sets ? cfg.sets.map((s: any) => ({ cats: s.cats, items: shuffle(s.items).slice(0, 6) })) : [];
  for (let g = 0; rounds.length < 2 && g < 200 && gens.length; g++) { const q = P(gens).f(); if (q.type === 'sort' && q.cats && !rounds.some(r => r.cats.join() === q.cats!.join())) rounds.push({ cats: q.cats, items: q.fields.map(f => [f.item!, f.ans]) }); }
  const all = rounds.flatMap((r, ri) => r.items.map(it => ({ ri, it })));
  const st = { ...base(all.length || 1), last: null as null | { ok: boolean; item: string; cat: string } };
  return Object.assign(st, {
    view() {
      const cur = all[st.done]; if (!cur) return '<p>Brak zadań do sortowania w tym dziale.</p>';
      const r = rounds[cur.ri];
      return `<p class="g-task">Do którego kosza?</p><div class="g-item">${cur.it[0]}</div><div class="g-bins">${r.cats.map((c, i) => btn('bin', i, c, 'bin')).join('')}</div>
        ${st.last ? `<div class="g-fb ${st.last.ok ? 'ok' : 'bad'}"><b>${st.last.ok ? 'Dobrze!' : 'Nie.'}</b> ${st.last.item} → ${st.last.cat}</div>` : ''}<p class="g-sum">${st.done + 1} / ${all.length}</p>`;
    },
    on(a: string, v: string) {
      if (a !== 'bin') return; const cur = all[st.done]; if (!cur) { st.over = true; return; }
      const ok = +v === cur.it[1]; if (ok) st.score++; st.last = { ok, item: cur.it[0], cat: rounds[cur.ri].cats[cur.it[1]] };
      st.done++; if (st.done >= all.length) st.over = true;
    },
  });
}

/* ---------- 11. Kolejność: oś czasu, cykle, zdania ---------- */
function order(cfg: any, dz: Dzial): Engine {
  const make = (): { q: string; steps: string[]; ex: string } => {
    if (cfg?.events) { const e = shuffle(cfg.events as { t: string; y: number }[]).slice(0, cfg.k || 4).sort((a, b) => a.y - b.y);
      const lab = (y: number) => y < 0 ? `${-y} p.n.e.` : `${y}`; return { q: cfg.q || 'Ułóż od najdawniejszego.', steps: e.map(x => x.t), ex: e.map(x => cfg.plain ? x.t : `${x.t} (${lab(x.y)})`).join(cfg.plain ? ' < ' : ' → ') }; }
    if (cfg?.cycles) { const c = P(cfg.cycles as { q: string; steps: string[] }[]); return { q: c.q, steps: c.steps, ex: c.steps.join(' → ') }; }
    const gens = dz.lessons.flatMap(l => l.skills).filter(s => !cfg?.skills || cfg.skills.includes(s.id)).flatMap(s => s.gens);
    for (let g = 0; g < 200 && gens.length; g++) { const q = P(gens).f(); if (q.type === 'order' && q.steps && q.steps.length <= 9) return { q: q.html, steps: q.steps, ex: q.expl }; }
    return { q: 'Brak zadań', steps: ['OK'], ex: '' };
  };
  const st = { ...base(cfg?.n || 6), cur: make(), pool: [] as number[], seq: [] as number[] };
  const round = () => { st.cur = make(); let s: number[]; do { s = shuffle(st.cur.steps.map((_, i) => i)); } while (s.length > 1 && s.every((v, i) => v === i)); st.pool = s; st.seq = []; st.fb = null; };
  round();
  return Object.assign(st, {
    view() {
      const c = st.cur, line = cfg?.events ? ' g-line' : '';
      return `<div class="g-q">${c.q}</div><ol class="g-seq${line}">${c.steps.map((_, k) => { const it = st.seq[k]; const cls = st.fb ? (it != null && c.steps[it] === c.steps[k] ? ' ok' : ' bad') : '';
        return `<li class="${it != null ? 'full' : ''}${cls}">${it != null ? btn('un', k, c.steps[it], 'step', st.fb ? ' disabled' : '') : '<span class="g-ph">…</span>'}</li>`; }).join('')}</ol>
        ${st.fb ? fbBox(st.fb) + nextBtn(st.done + 1 >= st.total) : `<div class="g-pool">${st.pool.filter(i => !st.seq.includes(i)).map(i => btn('put', i, c.steps[i], 'step')).join('')}</div>${st.seq.length === c.steps.length ? `<div class="g-acts">${btn('check', '', 'Sprawdź', 'pri')}</div>` : ''}`}`;
    },
    on(a: string, v: string) {
      if (a === 'put') st.seq.push(+v);
      else if (a === 'un') st.seq.splice(+v, 1);
      else if (a === 'check') { const ok = st.seq.every((v2, i) => st.cur.steps[v2] === st.cur.steps[i]); st.fb = { ok, msg: st.cur.ex }; if (ok) st.score++; }
      else if (a === 'next') { st.done++; if (st.done >= st.total) st.over = true; else round(); }
    },
  });
}

/* ---------- 12. Wisielec ---------- */
const ABC = 'abcdefghijklmnopqrstuvwxyz';
function hangman(cfg: any): Engine {
  const words: [string, string][] = shuffle<[string, string]>((cfg?.voc || []).filter((w: [string, string]) => /^[a-z][a-z -]{2,13}$/i.test(w[0])));
  const st = { ...base(Math.min(cfg?.n || 6, words.length || 1)), w: ['', ''] as [string, string], hit: new Set<string>(), miss: 0 };
  const round = () => { st.w = words[st.done] || ['cat', 'kot']; st.hit = new Set(); st.miss = 0; st.fb = null; };
  round();
  const word = () => st.w[0].toLowerCase(), solved = () => word().split('').every(ch => !/[a-z]/.test(ch) || st.hit.has(ch));
  return Object.assign(st, {
    view() {
      const shown = word().split('').map(ch => /[a-z]/.test(ch) ? (st.hit.has(ch) || st.fb ? ch : '_') : ch === ' ' ? '&nbsp;' : ch).join(' ');
      const lives = 7 - st.miss;
      return `<p class="g-task">Po polsku: <b>${esc(st.w[1])}</b></p><div class="g-word">${shown}</div><p class="g-sum">Szanse: ${'♥'.repeat(Math.max(0, lives))}${'♡'.repeat(Math.min(7, st.miss))}</p>
        ${st.fb ? fbBox(st.fb) + nextBtn(st.done + 1 >= st.total) : `<div class="g-kb">${ABC.split('').map(ch => btn('l', ch, ch, st.hit.has(ch) ? 'ok' : '', st.hit.has(ch) || (st as any)['x' + ch] ? ' disabled' : '')).join('')}</div>`}`;
    },
    on(a: string, v: string) {
      if (a === 'l' && !st.fb) { if (word().includes(v)) st.hit.add(v); else { st.miss++; (st as any)['x' + v] = 1; }
        if (solved()) { st.fb = { ok: true, msg: `<b>${esc(st.w[0])}</b> – ${esc(st.w[1])}.` }; st.score++; } else if (st.miss >= 7) st.fb = { ok: false, msg: `To słowo: <b>${esc(st.w[0])}</b> – ${esc(st.w[1])}.` }; }
      else if (a === 'next') { for (const ch of ABC) delete (st as any)['x' + ch]; st.done++; if (st.done >= st.total) st.over = true; else round(); }
    },
  });
}

/* ---------- 13. Zegar (godziny po angielsku) ---------- */
const NUM = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const MIN: Record<number, string> = { 5: 'five', 10: 'ten', 15: 'quarter', 20: 'twenty', 25: 'twenty-five', 30: 'half' };
export function timeEn(h: number, m: number): string {
  if (m === 0) return `It's ${NUM[h % 12 || 12]} o'clock.`;
  if (m <= 30) return `It's ${MIN[m]} past ${NUM[h % 12 || 12]}.`;
  return `It's ${MIN[60 - m]} to ${NUM[(h + 1) % 12 || 12]}.`;
}
const clockSvg = (h: number, m: number) => { const ah = ((h % 12) + m / 60) * 30 * Math.PI / 180, am = m * 6 * Math.PI / 180;
  const ticks = Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return `<text x="${(60 + 44 * Math.sin(a)).toFixed(1)}" y="${(64 - 44 * Math.cos(a)).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="#1B1B1B">${i || 12}</text>`; }).join('');
  return `<svg class="g-clock" viewBox="0 0 120 120" role="img" aria-label="Zegar ${h}:${String(m).padStart(2, '0')}"><circle cx="60" cy="60" r="56" fill="#fff" stroke="#1B1B1B" stroke-width="4"/>${ticks}
  <line x1="60" y1="60" x2="${(60 + 28 * Math.sin(ah)).toFixed(1)}" y2="${(60 - 28 * Math.cos(ah)).toFixed(1)}" stroke="#1B1B1B" stroke-width="6" stroke-linecap="round"/>
  <line x1="60" y1="60" x2="${(60 + 42 * Math.sin(am)).toFixed(1)}" y2="${(60 - 42 * Math.cos(am)).toFixed(1)}" stroke="#E2571B" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#1B1B1B"/></svg>`; };
function clock(cfg: any): Engine {
  const st = { ...base(cfg?.n || 8), h: 3, m: 15, kind: 'read', opts: [] as string[], pick: '', sh: 12, sm: 0 };
  const round = () => { st.h = R(1, 12); st.m = P([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]); st.kind = st.done % 2 ? 'set' : 'read'; st.pick = ''; st.fb = null; st.sh = 12; st.sm = 0;
    const s = new Set([timeEn(st.h, st.m)]); while (s.size < 4) s.add(timeEn(P([st.h, st.h % 12 + 1, R(1, 12)]), P([st.m, (st.m + 30) % 60, 60 - st.m === 60 ? 0 : 60 - st.m, R(0, 11) * 5]))); st.opts = shuffle([...s]); };
  round();
  return Object.assign(st, {
    view() {
      if (st.kind === 'read') return `<p class="g-task">Która godzina? Wybierz po angielsku.</p>${clockSvg(st.h, st.m)}<div class="g-opts col">${st.opts.map(o => btn('pick', o, o, st.fb ? (o === timeEn(st.h, st.m) ? 'ok' : o === st.pick ? 'bad' : '') : '', st.fb ? ' disabled' : '')).join('')}</div>${fbBox(st.fb)}${st.fb ? nextBtn(st.done + 1 >= st.total) : ''}`;
      return `<p class="g-task">Ustaw wskazówki: <b>${timeEn(st.h, st.m)}</b></p>${clockSvg(st.sh, st.sm)}
        ${st.fb ? fbBox(st.fb) + nextBtn(st.done + 1 >= st.total) : `<div class="g-set"><span>godzina</span>${btn('h', -1, '−', 'soft', ' aria-label="Godzina mniej"')}${btn('h', 1, '+', 'soft', ' aria-label="Godzina więcej"')}<span>minuty</span>${btn('m', -5, '−5', 'soft')}${btn('m', 5, '+5', 'soft')}</div><div class="g-acts">${btn('check', '', 'Sprawdź', 'pri')}</div>`}`;
    },
    on(a: string, v: string) {
      if (a === 'pick') { st.pick = v; const ok = v === timeEn(st.h, st.m); st.fb = { ok, msg: `${st.h}:${String(st.m).padStart(2, '0')} → <b>${timeEn(st.h, st.m)}</b> (past – po, to – za ile do pełnej godziny).` }; if (ok) st.score++; }
      else if (a === 'h') st.sh = ((st.sh - 1 + +v + 12) % 12) + 1;
      else if (a === 'm') { st.sm = (st.sm + +v + 60) % 60; }
      else if (a === 'check') { const ok = st.sh % 12 === st.h % 12 && st.sm === st.m; st.fb = { ok, msg: `${timeEn(st.h, st.m)} = <b>${st.h}:${String(st.m).padStart(2, '0')}</b>.` }; if (ok) st.score++; }
      else if (a === 'next') { st.done++; if (st.done >= st.total) st.over = true; else round(); }
    },
  });
}

/* ---------- 14. Bingo ---------- */
function bingo(cfg: any): Engine {
  const voc = shuffle(uniqBy<[string, string]>(uniqBy<[string, string]>(cfg?.voc || [], x => x[1]), x => x[0].toLowerCase())).slice(0, 9);
  const st = { ...base(9), call: [] as number[], hit: new Set<number>(), miss: 0, wrong: -1 };
  st.call = shuffle(voc.map((_, i) => i));
  const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const bingoNow = () => lines.some(l => l.every(i => st.hit.has(i)));
  const speak = (t: string) => { try { const u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { /* brak mowy */ } };
  return Object.assign(st, {
    view() {
      const cur = voc[st.call[st.done]];
      return `<p class="g-task">Znajdź po angielsku: <b>${esc(cur ? cur[1] : '')}</b> ${btn('say', '', '🔊', 'soft', ' aria-label="Posłuchaj"')}</p>
        <div class="g-bingo">${voc.map((w, i) => btn('b', i, esc(w[0]), st.hit.has(i) ? 'ok' : st.wrong === i ? 'bad' : '', st.hit.has(i) ? ' disabled' : '')).join('')}</div>
        <p class="g-sum">Trafione: <b>${st.hit.size}</b> · pomyłki: <b>${st.miss}</b> · trzy w linii = BINGO!</p>`;
    },
    on(a: string, v: string) {
      if (a === 'say') { const cur = voc[st.call[st.done]]; if (cur) speak(cur[0]); return; }
      if (a !== 'b') return; const i = +v;
      if (i === st.call[st.done]) { st.hit.add(i); st.wrong = -1; st.done++; if (bingoNow() || st.done >= voc.length) { st.over = true; st.score = Math.max(0, Math.round(9 * st.hit.size / (st.hit.size + st.miss))); st.total = 9; } }
      else { st.miss++; st.wrong = i; }
    },
    result() { return bingoNow() ? `BINGO! ${st.hit.size} trafień, ${st.miss} pomyłek.` : `${st.hit.size} trafień, ${st.miss} pomyłek.`; },
  });
}
function uniqBy<T>(a: T[], k: (x: T) => string): T[] { const s = new Set<string>(); return a.filter(x => { const v = k(x); if (s.has(v)) return false; s.add(v); return true; }); }

/* ---------- powłoka ---------- */

/* ---------- Gry matematyczne z generatorów (content/mathgames.ts) ---------- */
interface MItem { q: string; a: string; opts?: string[]; ex: string; keys?: string; unit?: string }
/** porównanie odpowiedzi: liczby z przecinkiem lub kropką, bez spacji i zbędnych zer */
const sameAns = (x: string, y: string) => {
  const n = (s: string) => s.replace(/\s/g, '').replace(',', '.');
  const a = n(x), b = n(y);
  return a === b || (a !== '' && !isNaN(+a) && !isNaN(+b) && Math.abs(+a - +b) < 1e-9);
};
function mathq(cfg: any): Engine {
  const race = cfg?.skin === 'race'; let typed = cfg?.mode === 'pad' && !race;
  const st = { ...base(race ? 999 : cfg?.n || 8), cur: null as null | (MItem & { ok: string }), opts: [] as string[], val: '', pick: '', left: cfg?.sec || 60, answered: 0, seen: new Set<string>() };
  const round = () => {
    let c: MItem = cfg.gen(); for (let g = 0; g < 20 && st.seen.has(c.q); g++) c = cfg.gen();
    st.seen.add(c.q); st.cur = { ...c, ok: c.a }; if (cfg?.mode === 'mix') typed = !race && !c.opts; st.opts = c.opts ? shuffle(c.opts.includes(c.a) ? c.opts : [...c.opts.slice(0, 3), c.a]) : []; st.val = ''; st.pick = ''; st.fb = null;
  };
  round();
  const reward = () => {
    if (race) return `<div class="g-duel"><span>Dobrze: <b>${st.score}</b></span><span class="g-timer${st.left < 10 ? ' low' : ''}">0:${String(st.left).padStart(2, '0')}</span><span>Odpowiedzi: <b>${st.answered}</b></span></div>`;
    if (cfg?.skin === 'rocket') return `<div class="g-track" aria-label="Postęp ${st.done} z ${st.total}"><i style="left:${Math.round(st.done / st.total * 88)}%">🚀</i><b>🪐</b></div>`;
    return `<div class="g-stars" aria-label="${st.score} gwiazdek">${'★'.repeat(st.score)}${'☆'.repeat(Math.max(0, st.total - st.score))}</div>`;
  };
  const answer = (v: string) => {
    const c = st.cur!, ok = sameAns(v, c.a); st.answered++; if (ok) st.score++;
    if (race) { round(); return; }
    st.fb = { ok, msg: (ok || !typed ? '' : yours(v, c.unit ? ' ' + c.unit : '')) + c.ex };
  };
  return Object.assign(st, {
    view() {
      const c = st.cur!;
      const body = typed ? (st.fb ? '' : pad(st.val, c.keys || '1234567890', c.unit))
        : `<div class="g-opts${st.opts.some(o => o.length > 14) ? ' col' : ''}">${st.opts.map(o => btn('pick', o, esc(o), st.fb ? (sameAns(o, c.a) ? 'ok' : o === st.pick ? 'bad' : '') : '', st.fb ? ' disabled' : '')).join('')}</div>`;
      return `${reward()}<div class="g-q">${c.q}</div>${body}${race ? '' : fbBox(st.fb) + (st.fb ? nextBtn(st.done + 1 >= st.total) : '')}`;
    },
    on(a: string, v: string) {
      if (a === 'k' && !st.fb) st.val = typeKey(st.val, v, 10);
      else if (a === 'ok' && st.val && !st.fb) answer(st.val);
      else if (a === 'pick' && !st.fb) { st.pick = v; answer(v); }
      else if (a === 'next') { st.done++; if (st.done >= st.total) st.over = true; else round(); }
    },
    tick: race ? () => { if (st.over) return; if (--st.left <= 0) { st.over = true; st.total = 10; st.score = Math.min(st.score, 10); } } : undefined,
    result() { return race ? `W minutę: ${st.score} dobrych odpowiedzi na ${st.answered}.` : `Wynik: ${st.score} z ${st.total}.`; },
  });
}

export function makeEngine(g: GameDef, dz: Dzial): Engine {
  const c = g.cfg || {};
  switch (g.engine) {
    case 'cards': return cards(c); case 'duel': return duel(c); case 'pizza': return pizza(c); case 'garden': return garden(c); case 'shop': return shop(c);
    case 'machine': return machine(c); case 'ownsys': return ownsys(c); case 'quiz': return quiz(c, dz); case 'memory': return memory(c);
    case 'sort': return sorter(c, dz); case 'order': return order(c, dz); case 'hangman': return hangman(c); case 'clock': return clock(c); case 'bingo': return bingo(c); case 'mathq': return mathq(c);
  }
  throw new Error('Nieznana gra: ' + g.engine);
}

let TIMER: any = null;
export function stopGames() { clearInterval(TIMER); TIMER = null; }
/** rysuje grę w root; finish(pct, opis) wołane raz na końcu */
/** błysk krawędzi ekranu + krótka wibracja (gdzie telefon ją obsługuje) */
export function signal(root: HTMLElement, kind: 'ok' | 'bad' | string) {
  const host = root.closest('.adv') as HTMLElement || root;
  host.classList.remove('g-sig-ok', 'g-sig-bad'); void host.offsetWidth; host.classList.add('g-sig-' + kind);
  setTimeout(() => host.classList.remove('g-sig-' + kind), 700);
  try { navigator.vibrate?.(kind === 'ok' ? 30 : [60, 50, 60]); } catch { /* */ }
}
export function mountGame(root: HTMLElement, g: GameDef, dz: Dzial, finish: (pct: number, label: string) => void, best: () => number | null, exitLabel = 'Wróć do działu') {
  stopGames();
  let e = makeEngine(g, dz), reported = false;
  const draw = () => {
    if (e.over) {
      stopGames();
      const pct = Math.round(100 * Math.min(e.score, e.total) / Math.max(1, e.total));
      if (!reported) { reported = true; finish(pct, e.result?.() || `${e.score} / ${e.total}`); }
      const stars = pct >= 90 ? 3 : pct >= 60 ? 2 : pct >= 30 ? 1 : 0, b = best();
      root.innerHTML = `<section class="g-end card"><div class="g-stars" aria-label="${stars} z 3 gwiazdek">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><h2>${pct >= 90 ? 'Mistrzowsko!' : pct >= 60 ? 'Dobra robota!' : 'Ćwiczymy dalej!'}</h2>
        <p class="g-res">${e.result?.() || `Dobrze: ${e.score} z ${e.total}`} · <b>${pct}%</b></p>${b != null ? `<p class="note">Twój najlepszy wynik w tej grze: ${b}%</p>` : ''}
        <div class="g-acts">${btn('again', '', 'Zagraj jeszcze raz', 'pri')}${btn('exit', '', exitLabel, 'soft')}</div></section>`;
      return;
    }
    root.innerHTML = `<section class="g-wrap card"><div class="g-top"><b>${g.icon} ${g.name}</b>${e.total < 100 ? `<span class="g-prog" aria-label="Runda ${Math.min(e.done + 1, e.total)} z ${e.total}"><i style="width:${Math.round(100 * e.done / e.total)}%"></i></span><span class="g-cnt">${Math.min(e.done + 1, e.total)}/${e.total}</span>` : ''}<span class="g-score">★ ${e.score}</span></div>${e.view()}</section>`;
  };
  const onClick = (ev: Event) => {
    const el = (ev.target as Element).closest('[data-g]') as HTMLElement | null; if (!el || !root.contains(el) || (el as HTMLButtonElement).disabled) return;
    const a = el.dataset.g!, v = el.dataset.v ?? '';
    if (a === 'exit') { stopGames(); root.dispatchEvent(new CustomEvent('game-exit', { bubbles: true })); return; }
    if (a === 'again') { e = makeEngine(g, dz); reported = false; start(); draw(); return; }
    const before = { fb: (e as any).fb, score: e.score, answered: (e as any).answered };
    e.on(a, v); draw();
    /* sygnał dobrze/źle: nowa informacja zwrotna, wzrost wyniku albo odpowiedź w wyścigu */
    const fb = (e as any).fb, kind = fb && fb !== before.fb ? (fb.ok ? 'ok' : 'bad') : e.score > before.score ? 'ok' : (e as any).answered > before.answered ? 'bad' : '';
    if (kind) signal(root, kind);
  };
  const start = () => { stopGames(); if (e.tick) TIMER = setInterval(() => { e.tick!(); if (document.body.contains(root)) draw(); else stopGames(); }, 1000); };
  root.addEventListener('click', onClick);
  start(); draw();
}
