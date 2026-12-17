/* Moduł matematyki BEZ iframe (V3): ten sam interfejs i silnik (src/math_app.html + content/math/engine.js)
   osadzony w Shadow DOM strony – izolacja stylów i identyfikatorów jak w iframe, ale jeden dokument:
   wspólne przewijanie, czcionki, zapis przez StoragePort (`kv`), automatyczna synchronizacja wyników matematyki.
   Skrypt modułu działa w zakresie funkcji z podstawionym `document` (zawężonym do cienia), więc nie tworzy zmiennych globalnych.
   Każde zamontowanie = świeży stan modułu (tak jak przeładowanie iframe); dispose() zatrzymuje liczniki czasu. */
import { kv } from './infra/storage';
import { createElement, Fragment } from 'react';
import { showReact, hideReact, HtmlTree } from './ui/react';

export interface MathModule { dispose(): void; root: ShadowRoot; api: { smart?(run: import("./core/smartMath").SmartRun): void; openCh(ch: string): void; parity?(): { view: string; jsx: boolean; legacy: string } } }
interface Parsed { css: string; body: string; script: string }
let PARSED: Parsed | null = null;

/** html:root / :root / html → .mroot, body → .mbody (Shadow DOM nie ma <html> ani <body>) */
export function rewriteSelector(sel: string): string {
  return sel.split(',').map(s => s.trim()
    .replace(/^(?:html)?:root(?![\w-])|^html(?![\w-])/, '.mroot')
    .replace(/(^|[\s>+~(])body(?![\w-])/g, '$1.mbody')).join(',');
}
/** przepisuje selektory w tekście CSS (reguły zagnieżdżone w @media/@supports też); @keyframes i @font-face bez zmian */
export function rewriteCSS(css: string): string {
  let out = '', i = 0; const stack: boolean[] = [];
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  while (i < css.length) {
    const o = css.indexOf('{', i), c = css.indexOf('}', i);
    if (c >= 0 && (o < 0 || c < o)) { out += css.slice(i, c + 1); stack.pop(); i = c + 1; continue; }
    if (o < 0) { out += css.slice(i); break; }
    const head = css.slice(i, o), h = head.trim();
    const inKeyframes = stack.includes(true);
    if (h.startsWith('@')) { out += head + '{'; stack.push(/^@(-\w+-)?keyframes/.test(h)); }
    else { out += (inKeyframes ? head : rewriteSelector(head)) + '{'; const e = css.indexOf('}', o); out += css.slice(o + 1, e + 1); i = e + 1; continue; }
    i = o + 1;
  }
  return out;
}
export function parseModule(src: string): Parsed {
  const doc = new DOMParser().parseFromString(src, 'text/html');
  const css = [...doc.querySelectorAll('style')].map(s => s.textContent || '').join('\n');
  const script = [...doc.querySelectorAll('script')].map(s => s.textContent || '').join('\n');
  doc.querySelectorAll('style,script,link,meta,title').forEach(e => e.remove());
  return { css, body: doc.body.innerHTML, script };
}

/** dodatki V2 (wcześniej wstrzykiwane do srcdoc iframe) – bez marki modułu, ustawienia w aplikacji, przyklejony pasek pod nagłówkiem */
const EXTRA = `.top .brand{display:none}
.mroot{padding-top:0!important;padding-bottom:0!important}.mbody::before{display:none!important}.top{top:var(--m-top,0px)!important}.top-in{padding-top:6px!important}
.st.new{background:var(--card)!important;color:var(--fg)!important;box-shadow:inset 0 0 0 1.5px var(--line)}
.set-p,.send-p{display:none!important}.v2-set{display:block!important}
.mbody{min-height:calc(100vh - var(--m-top,0px));padding-bottom:var(--kph,0px)}`;

export function mountMathModule(host: HTMLElement, src: string, o: { looksCSS: string; look: Record<string, string>; ch?: string; top?: number }): MathModule {
  PARSED ??= parseModule(src);
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>${rewriteCSS(PARSED.css + '\n' + o.looksCSS)}\n${EXTRA}</style><div class="mroot"><div class="mbody">${PARSED.body}</div></div>`;
  const mroot = root.querySelector('.mroot') as HTMLElement, mbody = root.querySelector('.mbody') as HTMLElement;
  setMathLook(root, o.look); host.style.setProperty('--m-top', (o.top ?? 0) + 'px');
  const timers = new Set<number>(), intervals = new Set<number>();
  const setT = (f: () => void, ms?: number) => { const id = window.setTimeout(() => { timers.delete(id); f(); }, ms); timers.add(id); return id; };
  const setI = (f: () => void, ms?: number) => { const id = window.setInterval(f, ms); intervals.add(id); return id; };
  const clrI = (id: number) => { clearInterval(id); intervals.delete(id); };
  /* `document` modułu: zapytania i zdarzenia w obrębie cienia, body = .mbody */
  const doc = {
    querySelector: (s: string) => root.querySelector(s),
    querySelectorAll: (s: string) => root.querySelectorAll(s),
    getElementById: (id: string) => root.getElementById(id),
    addEventListener: (t: string, f: EventListener, x?: unknown) => root.addEventListener(t, f, x as AddEventListenerOptions),
    removeEventListener: (t: string, f: EventListener) => root.removeEventListener(t, f),
    createElement: (t: string) => document.createElement(t),
    get activeElement() { return root.activeElement; },
    body: mbody, documentElement: mroot,
  };
  let api: MathModule['api'] = { openCh() { /* */ } };
  try {
    const run = new Function('document', 'localStorage', 'setTimeout', 'setInterval', 'clearInterval', 'parent', 'h', 'Frag', 'showReact', 'HtmlTree',
      PARSED.script + `\n;return { smart(plan) { startRun(plan.mode==='learn'?'train':'test',{smart:plan,chs:[T[plan.topics[0]].ch],topics:plan.topics,n:plan.n,level:plan.mode==='learn'?'auto':plan.mode==='scan'?1:2,path:false}); }, openCh(ch) { CHV = ch; VIEW = 'ch'; render(); scrollTo(0, 0); }, parity() { return { view: VIEW, jsx: !!MVIEWS[VIEW], legacy: LEGACY[VIEW]() }; } };`);
    api = run(doc, kv, setT, setI, clrI, window, createElement, Fragment, showReact, HtmlTree);
  } catch (e) { console.error('Moduł matematyki:', e); root.innerHTML += '<p style="padding:16px">Nie udało się uruchomić modułu matematyki.</p>'; }
  if (o.ch && /^[a-z0-9]+$/.test(o.ch)) try { api.openCh(o.ch); } catch { /* zostaje start modułu */ }
  return {
    root, api,
    dispose() { const m = root.querySelector('#main'); if (m) hideReact(m); timers.forEach(clearTimeout); intervals.forEach(clearInterval); timers.clear(); intervals.clear(); },
  };
}
/** wygląd (wariant, tryb jasny/ciemny) na korzeniu modułu */
export function setMathLook(root: ShadowRoot, look: Record<string, string>) {
  const m = root.querySelector('.mroot') as HTMLElement | null; if (!m) return;
  for (const [k, v] of Object.entries(look)) m.dataset[k] = v;
}
