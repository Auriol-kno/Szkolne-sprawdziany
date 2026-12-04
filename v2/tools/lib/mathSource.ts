/* Źródło modułu matematyki: szablon src/math_app.html + silnik v2/content/math/engine.js (wstawiany w miejsce znacznika).
   Jedno miejsce składania – używa go build.ts (iframe) i testy (silnik bez iframe). Tylko Bun/Node (fs). */
import { readFileSync, existsSync } from 'fs';
export const ENGINE_MARK = '/*@@MATH_ENGINE@@*/', UI_MARK = '/*@@MATH_UI@@*/';
/** interfejs modułu: JSX → h(...) (klasyczne JSX, bez importów – h i Frag podaje mathHost) */
export function mathUiJs(): string {
  const src = readFileSync(rel('../../content/math/ui.jsx'), 'utf8');
  const t = new (globalThis as any).Bun.Transpiler({ loader: 'jsx', target: 'browser', deadCodeElimination: false, minifyWhitespace: true, tsconfig: { compilerOptions: { jsx: 'react', jsxFactory: 'h', jsxFragmentFactory: 'Frag' } } });
  return t.transformSync(src);
}
const rel = (p: string) => new URL(p, import.meta.url).pathname;
export function mathHtml(): string {
  const tpl = readFileSync(rel('../../../src/math_app.html'), 'utf8');
  if (!tpl.includes(ENGINE_MARK)) return tpl;
  const eng = rel('../../content/math/engine.js');
  if (!existsSync(eng)) throw new Error('Brak content/math/engine.js');
  return tpl.replace(ENGINE_MARK, () => readFileSync(eng, 'utf8')).replace(UI_MARK, () => mathUiJs());
}
export const mathEngineJs = () => readFileSync(rel('../../content/math/engine.js'), 'utf8');
