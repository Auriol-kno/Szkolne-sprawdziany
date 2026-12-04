/* Pilotaż ADR 0001: ten sam komponent (zwijana sekcja) w TS i w React 19 – rozmiar bundla (minify) i gzip.
   React z /opt/npm-tools (środowisko bez rejestru npm); bun run tools/pilot-react.ts */
import { gzipSync } from 'zlib';
const NM = process.env.REACT_NM || '/opt/npm-tools/node_modules';
const res: Record<string, { min: number; gzip: number }> = {};
for (const [name, entry] of [['ts', './tools/pilot/fold-ts.ts'], ['react', './tools/pilot/fold-react.tsx']] as const) {
  const out = await Bun.build({ entrypoints: [entry], target: 'browser', minify: true, define: { 'process.env.NODE_ENV': '"production"' }, plugins: [{ name: 'nm', setup(b) { b.onResolve({ filter: /^react(-dom)?(\/.*)?$|^scheduler$/ }, a => ({ path: Bun.resolveSync(a.path, NM) })); } }] });
  if (!out.success) { console.error(out.logs); process.exit(1); }
  const t = await out.outputs[0].text(); res[name] = { min: t.length, gzip: gzipSync(t).length };
}
console.log(JSON.stringify(res));
