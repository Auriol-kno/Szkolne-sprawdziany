import { test, expect } from 'bun:test';
const mem: Record<string, string> = {};
(globalThis as any).localStorage = { getItem: (k: string) => mem[k] ?? null, setItem: (k: string, v: string) => { mem[k] = v; }, removeItem: (k: string) => { delete mem[k]; }, key: (i: number) => Object.keys(mem)[i], get length() { return Object.keys(mem).length; } };
const C = await import('../src/core/custom');
const P = await import('../content/plan');
const M = await import('../src/core/memory');

test('własny przedmiot: dodanie, duplikat, rejestracja w planie', () => {
  const r = C.addSubject('Hiszpański'); expect(r.ok).toBe(true);
  const id = (r as any).id; expect(id).toMatch(/^c-[a-z0-9]+$/);
  expect(P.PSUBJ[id].name).toBe('Hiszpański');
  expect(C.addSubject('hiszpański').ok).toBe(false);
  expect(C.addSubject('Matematyka').ok).toBe(false);
  expect(JSON.parse(mem['sprawdziany-custom']).subjects.length).toBe(1);
});
test('materiały: dodanie, duplikat, usunięcie', () => {
  const id = C.CUSTOM[0].id;
  expect(C.addMaterial(id, 'Liczebniki', 'uno, dos, tres')).toBe('');
  expect(C.addMaterial(id, 'liczebniki', '')).not.toBe('');
  expect(C.addMaterial(id, '', 'x')).not.toBe('');
  const mid = C.CUSTOM[0].materials[0].id; C.deleteMaterial(id, mid); expect(C.CUSTOM[0].materials.length).toBe(0);
});
test('fiszki własnego przedmiotu i blokada usunięcia, gdy jest w planie', () => {
  const id = C.CUSTOM[0].id; M.setCustomSubjects([id]);
  const m = M.migrateV1(null); expect(M.addNote(m, { subject: id as any, deck: '', type: 'basic', front: 'uno', back: 'jeden', src: 'user' }).ok).toBe(true);
  P.PLAN[0].push([9, id, '', '']); expect(C.deleteSubject(id)).not.toBe(''); P.PLAN[0].pop();
  expect(C.deleteSubject(id)).toBe(''); expect(P.PSUBJ[id]).toBeUndefined();
  M.setCustomSubjects([]); expect(M.noteError({ subject: id as any, type: 'basic', front: 'a', back: 'b' })).not.toBe('');
});
