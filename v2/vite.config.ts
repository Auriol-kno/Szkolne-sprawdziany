/* Vite – serwer deweloperski i kontrolna kompilacja w CI (npm i --no-save vite@7).
   Produkcyjny plik index.html (jedna strona offline z wklejonym modułem matematyki) buduje build.ts (Bun) – patrz ADR 0001.
   Start: bun run build.ts --dev-html && npx vite  → http://localhost:5173/dev.html */
import { defineConfig } from 'vite';
export default defineConfig({
  root: '.',
  define: { __PREVIEW__: 'false' },
  esbuild: { jsx: 'automatic' },
  server: { open: '/dev.html', fs: { allow: ['..'] } },
  build: { outDir: 'dist-vite', emptyOutDir: true, rollupOptions: { input: 'dev.html' } },
});
