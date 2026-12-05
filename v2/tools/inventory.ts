/* Inwentaryzacja treści i rozmiarów (baseline V2 / porównanie V3).
   Uruchom: bun run tools/inventory.ts [ścieżka/do/math_app.html] – wypisuje JSON. */
import { readFileSync, statSync } from 'fs';
import { SUBJECTS } from '../content/index';
import { starterNotes } from '../content/memory';
import { LOOKS } from '../src/themes';
import { loadMathEngine } from '../src/core/mathEngine';

const mathHtml = process.argv[2] || '../src/math_app.html';
const out: Record<string, unknown> = {};
let dz = 0, lessons = 0, skills = 0, gens = 0, games = 0, tests = 0;
const per: Record<string, unknown> = {};
for (const s of SUBJECTS) {
  let d = 0, l = 0, k = 0, g = 0, gm = 0, t = 0;
  for (const x of s.dzialy) {
    d++; gm += x.games?.length || 0; t += x.schoolTests?.length || 0;
    for (const le of x.lessons) { l++; for (const sk of le.skills) { k++; g += sk.gens.length; } }
  }
  per[s.id] = { dzialy: d, lekcje: l, umiejetnosci: k, generatory: g, gry: gm, sprawdzianyPowtorkowe: t };
  dz += d; lessons += l; skills += k; gens += g; games += gm; tests += t;
}
const notes = starterNotes();
const bySubj: Record<string, number> = {};
for (const n of notes) bySubj[n.subject] = (bySubj[n.subject] || 0) + 1;
const eng = loadMathEngine(readFileSync(mathHtml, 'utf8'));
const mathGens = Object.keys(eng.G).length;
out.przedmioty = SUBJECTS.length;
out.dzialy = dz; out.lekcje = lessons; out.umiejetnosci = skills; out.generatoryV2 = gens; out.gry = games; out.sprawdzianyPowtorkowe = tests;
out.perSubject = per;
out.fiszkiStartowe = notes.length; out.fiszkiPerPrzedmiot = bySubj;
out.matematykaModul = { dzialy: eng.CH.length, tematy: eng.TOPICS.length, generatory: mathGens, gwiazdka: eng.KANG.length, ciekawostki: eng.FUN.length };
out.motywy = LOOKS.map(l => l.id);
const size = (p: string) => { try { return statSync(p).size; } catch { return null; } };
out.rozmiary = { 'index.html': size('../index.html'), 'src/math_app.html': size('../src/math_app.html') };
console.log(JSON.stringify(out, null, 1));
