/* Flagami: składa grę z tools/flagami (src, assets) w jeden dokument i zapisuje src/flagami/payload.ts.
   Uruchamia to build.ts przy każdym budowaniu. Ten sam układ co tools/flagami/tools/build.py (wersja samodzielna do testów).
   Dokument jest skompresowany (zlib), bo trafia do jednego pliku aplikacji. */
import {readFileSync, writeFileSync, readdirSync, existsSync} from 'fs';
import {join, basename} from 'path';
import {zlibSync, unzlibSync, strToU8, strFromU8} from 'fflate';

const root = new URL('../flagami/', import.meta.url).pathname;
const out = new URL('../../src/flagami/payload.ts', import.meta.url).pathname;
const read = (f: string) => readFileSync(join(root, f), 'utf8');
const b64 = (f: string) => readFileSync(join(root, f)).toString('base64');
const list = (dir: string, ext: string) => readdirSync(join(root, dir)).filter(f => f.endsWith(ext)).sort().map(f => dir + '/' + f);

export function flagamiSource(): string {
  const art = Object.fromEntries([...list('assets', '.svg'), ...list('assets/flags', '.svg')].map(f => [basename(f, '.svg'), 'data:image/svg+xml;base64,' + b64(f)]));
  const db = ['countries', 'atlas', 'questions'].map(k => `const ${k}=${JSON.stringify(JSON.parse(read(`src/${k}.json`)))};\n`).join('') + `const art=${JSON.stringify(art)};`;
  const css = `/* ${read('assets/Fonts/LICENSE')} */`
    + list('assets/Fonts', '.woff2').map(f => `@font-face{font-family:${f.includes('ext') ? 'NExt' : 'Nunito'};font-weight:200 1000;src:url(data:font/woff2;base64,${b64(f)}) format('woff2')}`).join('')
    + read('src/style.css').replace('system-ui,sans-serif', 'Nunito,NExt,system-ui,sans-serif');
  return `<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#fff7e9"><title>Flagami · 50 krajów</title><style>${css}</style></head>
<body><main id="root"></main><dialog id="modal"></dialog><div id="warning" role="status"></div><script>
'use strict';
${db}
${read('src/engine.js')}
${read('src/game.js')}</script></body></html>`;
}
const packed = () => { const m = existsSync(out) && /encoded = '([^']+)'/.exec(readFileSync(out, 'utf8')); return m ? strFromU8(unzlibSync(Buffer.from(m[1], 'base64'))) : ''; };
/** odświeża payload tylko wtedy, gdy zmieniły się źródła gry */
export function writeFlagami() {
  const html = flagamiSource();
  if (packed() === html) return;
  const encoded = Buffer.from(zlibSync(strToU8(html), {level: 9})).toString('base64');
  writeFileSync(out, `// WYGENEROWANE przez tools/lib/flagamiSource.ts z tools/flagami. Nie edytuj ręcznie.
import {unzlibSync, strFromU8} from 'fflate'
const encoded = '${encoded}'
export const flagamiHTML = (): string => strFromU8(unzlibSync(Uint8Array.from(atob(encoded), c => c.charCodeAt(0))))
`);
  console.log('src/flagami/payload.ts', encoded.length, 'B');
}
