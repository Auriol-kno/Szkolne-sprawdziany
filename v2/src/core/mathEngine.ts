/* Silnik matematyki (generatory, zadania z gwiazdką, ciekawostki, ocenianie) jako czysty moduł – bez iframe i DOM.
   Źródło: część skryptu modułu matematyki od początku do „storage” oraz sekcja „questions” do selLabel.
   Używane przez testy (golden + 150 losowań na generator) i przyszły renderer bez iframe.
   Losowość i data są wstrzykiwane, więc ten sam seed daje te same zadania. */

export interface MathField { kind?: string; label?: string; ans: any; opts?: [string, string][]; mark?: boolean; path?: boolean; dp?: number; exact?: boolean; form?: string; nowhole?: boolean; show?: string }
export interface MathQ { html: string; fields: MathField[]; path?: MathField[]; topic?: string; level?: number; max?: number; hasPath?: boolean; [k: string]: unknown }
export interface MathEngine {
  G: Record<string, (L: number) => MathQ>;
  TOPICS: { id: string; ch: string; name: string }[];
  CH: { id: string; name: string; sym: string; pages: string }[];
  KANG: unknown[];
  FUN: { t: string; pg: string; tx: string; ex?: string }[];
  PATHTOP: Set<string>;
  makeQ(id: string, L: number, seen?: Set<string>, wp?: boolean): MathQ;
  gradeQ(q: MathQ, vals: unknown[]): { ok: boolean[]; pts: number; max: number };
  chkField(fd: MathField, v: unknown): boolean;
}

/** wyciąga treść skryptu (bez UI i zapisu) z dokumentu modułu matematyki */
export function engineSource(html: string): string {
  const s = html.slice(html.indexOf('<script>') + 8, html.lastIndexOf('</script>'));
  const a = s.indexOf('/* ---------- storage ---------- */');
  const b = s.indexOf('/* ---------- questions ---------- */');
  const c = s.indexOf('function selLabel');
  if (a < 0 || b < a || c < b) throw new Error('mathEngine: nie znaleziono znaczników sekcji');
  return s.slice(0, a) + '\n' + s.slice(b, c);
}

/** deterministyczny generator (mulberry32) */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/** html: dokument modułu (V2) albo sam skrypt content/math/engine.js (V3) */
export function loadMathEngine(html: string, opts: { random?: () => number; now?: number } = {}): MathEngine {
  const M = Object.create(Math); if (opts.random) M.random = opts.random;
  const now = opts.now;
  const D: any = now == null ? Date : class extends Date { constructor(...a: any[]) { if (a.length) super(...(a as [])); else super(now!); } static now() { return now!; } };
  const fn = new Function('Math', 'Date', 'localStorage', 'document', 'window', (html.includes('<script>') ? engineSource(html) : html) + '\nreturn {G,TOPICS,CH,KANG,FUN,PATHTOP,makeQ,gradeQ,chkField};');
  return fn(M, D, undefined, undefined, undefined);
}

/** poprawne wartości pól (tak, jak wpisałby je uczeń) – do testów i podpowiedzi */
export function correctValues(q: MathQ): unknown[] {
  return q.fields.map(fd => {
    if (fd.mark || fd.kind === 'sel') return fd.ans;
    if (fd.kind === 'frac') return (fd.ans as number[]).map(String);
    if (fd.kind === 'dec') return String(fd.ans).replace('.', ',');
    return String(fd.ans);
  });
}
