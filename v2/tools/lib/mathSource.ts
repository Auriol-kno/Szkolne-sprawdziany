/* Źródło modułu matematyki: szablon src/math_app.html + silnik v2/content/math/engine.js (wstawiany w miejsce znacznika).
   Jedno miejsce składania – używa go build.ts (iframe) i testy (silnik bez iframe). Tylko Bun/Node (fs). */
import { readFileSync, existsSync } from 'fs';
export const ENGINE_MARK = '/*@@MATH_ENGINE@@*/';
const rel = (p: string) => new URL(p, import.meta.url).pathname;
export function mathHtml(): string {
  const tpl = readFileSync(rel('../../../src/math_app.html'), 'utf8');
  if (!tpl.includes(ENGINE_MARK)) return tpl;
  const eng = rel('../../content/math/engine.js');
  if (!existsSync(eng)) throw new Error('Brak content/math/engine.js');
  return tpl.replace(ENGINE_MARK, () => readFileSync(eng, 'utf8'));
}
export const mathEngineJs = () => readFileSync(rel('../../content/math/engine.js'), 'utf8');
