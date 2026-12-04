/* React w KlasaUp 4 (V3): widoki przepisywane ekran po ekranie.
   - render() w main.ts woła showReact(#main, <Widok/>) dla widoków z REACT_VIEWS, a dla pozostałych hideReact() + innerHTML
   - flushSync: DOM gotowy od razu po render() (kod po render() ustawia fokus, przewija itd.)
   - zdarzenia jak dotąd: atrybuty data-act + jeden delegowany handler w main.ts (bez onClick)
   - Legacy(html): fragment z jeszcze nieprzepisanych funkcji zwracających HTML – element główny tworzy React,
     wnętrze przez dangerouslySetInnerHTML (bez dodatkowego opakowania, ten sam DOM i CSS) */
import { createElement, Fragment } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';

const ROOTS = new WeakMap<Element, Root>();
export function showReact(el: Element, node: any) {
  let r = ROOTS.get(el);
  if (!r) { el.innerHTML = ''; r = createRoot(el); ROOTS.set(el, r); }
  flushSync(() => r!.render(node));
}
export function hideReact(el: Element) { const r = ROOTS.get(el); if (r) { r.unmount(); ROOTS.delete(el); } }

const ATTR: Record<string, string> = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', maxlength: 'maxLength', readonly: 'readOnly', colspan: 'colSpan', rowspan: 'rowSpan', autocomplete: 'autoComplete', inputmode: 'inputMode', spellcheck: 'spellCheck', autofocus: 'autoFocus', contenteditable: 'contentEditable', enterkeyhint: 'enterKeyHint', autocapitalize: 'autoCapitalize', crossorigin: 'crossOrigin', srcset: 'srcSet', viewbox: 'viewBox' };
const BOOL = new Set(['hidden', 'open', 'disabled', 'checked', 'selected', 'readonly', 'required', 'multiple', 'autofocus']);
/** "a:b;--c:var(--x)" → { a: 'b', '--c': 'var(--x)' } (styl inline jako obiekt React) */
export function styleObj(s: string): Record<string, string> {
  const o: Record<string, string> = {};
  for (const part of s.split(';')) { const i = part.indexOf(':'); if (i < 0) continue; const k = part.slice(0, i).trim(), v = part.slice(i + 1).trim(); if (!k) continue; o[k.startsWith('--') ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = v; }
  return o;
}
export function propsOf(el: Element, key?: string | number): Record<string, unknown> {
  const p: Record<string, unknown> = key == null ? {} : { key };
  for (const a of Array.from(el.attributes)) {
    const n = a.name;
    if (n === 'style') p.style = styleObj(a.value);
    else if (BOOL.has(n)) p[ATTR[n] || n] = true;
    else if (n === 'value' && (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT' || el.tagName === 'SELECT')) p.defaultValue = a.value;
    else p[ATTR[n] || n] = a.value;
  }
  return p;
}
const tpl = typeof document !== 'undefined' ? document.createElement('template') : null;
/** HTML (z nieprzepisanych funkcji) → elementy React bez dodatkowego opakowania */
export function Legacy({ html }: { html: string }) {
  if (!html) return null;
  tpl!.innerHTML = html;
  const out: any[] = [];
  Array.from(tpl!.content.childNodes).forEach((n, i) => {
    if (n.nodeType === 3) { if (n.textContent) out.push(n.textContent); return; }
    if (n.nodeType !== 1) return;
    const el = n as Element, tag = el.tagName.toLowerCase();
    if (tag === 'textarea') out.push(createElement(tag, { ...propsOf(el, i), defaultValue: el.textContent || '' }));
    else out.push(createElement(tag, { ...propsOf(el, i), dangerouslySetInnerHTML: { __html: el.innerHTML } }));
  });
  return createElement(Fragment, null, ...out);
}
/** element z gotowym HTML w środku (ikony SVG, fragmenty) */
export const raw = (html: string) => ({ dangerouslySetInnerHTML: { __html: html } });
