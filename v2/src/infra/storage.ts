/* StoragePort – jedno wejście do trwałych danych aplikacji (klucz → tekst, semantyka Web Storage).
   Domyślny adapter = localStorage przeglądarki/WKWebView (bez zmiany formatu danych V2).
   Testy i przyszłe adaptery (IndexedDB/SQLite) podstawiają własną implementację przez setKV().
   Wywołania rzucają wyjątek tak jak localStorage (brak miejsca, tryb prywatny) – wołający łapie go jak dotąd. */
export interface KV {
  readonly length: number;
  key(i: number): string | null;
  getItem(k: string): string | null;
  setItem(k: string, v: string): void;
  removeItem(k: string): void;
}

let impl: KV | null = null;
const cur = (): KV => impl ?? ((globalThis as any).localStorage as KV);

/** port używany przez cały kod aplikacji zamiast bezpośredniego localStorage */
export const kv: KV = {
  get length() { return cur().length; },
  key: i => cur().key(i),
  getItem: k => cur().getItem(k),
  setItem: (k, v) => cur().setItem(k, v),
  removeItem: k => cur().removeItem(k),
};
export const setKV = (x: KV | null) => { impl = x; };

/** magazyn w pamięci (testy, tryb awaryjny) */
export class MemoryKV implements KV {
  m = new Map<string, string>();
  constructor(init: Record<string, string> = {}) { for (const [k, v] of Object.entries(init)) this.m.set(k, v); }
  get length() { return this.m.size; }
  key(i: number) { return [...this.m.keys()][i] ?? null; }
  getItem(k: string) { return this.m.has(k) ? this.m.get(k)! : null; }
  setItem(k: string, v: string) { this.m.set(k, String(v)); }
  removeItem(k: string) { this.m.delete(k); }
  dump() { return Object.fromEntries([...this.m.entries()].sort(([a], [b]) => a < b ? -1 : 1)); }
}

/** Raw browser storage for device-only settings outside the active profile. */
export const browserKV=():KV=>(globalThis as any).localStorage as KV;
export function scopedKV(store:KV,prefix:string):KV{
  const keys=()=>Array.from({length:store.length},(_,i)=>store.key(i))
    .filter((k):k is string=>!!k&&k.startsWith(prefix)).map(k=>k.slice(prefix.length));
  return {
    get length(){return keys().length},key:i=>keys()[i]??null,
    getItem:k=>store.getItem(prefix+k),setItem:(k,v)=>store.setItem(prefix+k,v),
    removeItem:k=>store.removeItem(prefix+k)
  };
}
