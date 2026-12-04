/* Własne przedmioty (dodane przez ucznia/rodzica): nazwa + materiały (notatki).
   Rejestrowane w planie lekcji (PSUBJ) i w Akademii pamięci (fiszki; materiał = dział fiszek).
   localStorage 'sprawdziany-custom' – trafia do pełnej kopii zapasowej. */
import { PSUBJ, PLAN } from '../../content/plan';
import { kv } from '../infra/storage';

export interface CMat { id: string; title: string; text: string; d: number }
export interface CSubj { id: string; name: string; materials: CMat[] }
const KEY = 'sprawdziany-custom';
/** ikona własnego przedmiotu (książka z gwiazdką) */
export const CUSTOM_ICON = 'M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2v14M16.5 8.5l.7 1.4 1.6.2-1.2 1.1.3 1.6-1.4-.8-1.4.8.3-1.6-1.2-1.1 1.6-.2z';
const uid = (p: string) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

function load(): CSubj[] {
  try {
    const d = JSON.parse(kv.getItem(KEY) || 'null');
    if (d && d.v === 1 && Array.isArray(d.subjects)) return d.subjects
      .filter((s: any) => s && /^c-[a-z0-9]+$/.test(s.id) && typeof s.name === 'string')
      .map((s: any) => ({ id: s.id, name: s.name.slice(0, 40), materials: (Array.isArray(s.materials) ? s.materials : []).filter((m: any) => m && typeof m.id === 'string' && typeof m.title === 'string').map((m: any) => ({ id: m.id, title: m.title.slice(0, 80), text: String(m.text || '').slice(0, 5000), d: +m.d || 0 })) }));
  } catch { /* */ }
  return [];
}
export let CUSTOM: CSubj[] = load();
function register() { for (const s of CUSTOM) PSUBJ[s.id] = { name: s.name, icon: CUSTOM_ICON }; }
register();
function save(): boolean { register(); try { kv.setItem(KEY, JSON.stringify({ v: 1, subjects: CUSTOM })); return true; } catch { return false; } }

export const isCustom = (id: string) => /^c-/.test(id);
export const customById = (id: string) => CUSTOM.find(s => s.id === id);
export function addSubject(name: string): { ok: true; id: string } | { ok: false; error: string } {
  const n = name.trim().replace(/\s+/g, ' ').slice(0, 40);
  if (n.length < 2) return { ok: false, error: 'Wpisz nazwę przedmiotu (min. 2 znaki).' };
  if (Object.values(PSUBJ).some(p => p.name.toLowerCase() === n.toLowerCase())) return { ok: false, error: 'Taki przedmiot już jest.' };
  if (CUSTOM.length >= 12) return { ok: false, error: 'Można dodać najwyżej 12 własnych przedmiotów.' };
  const id = uid('c-').replace(/[^a-z0-9-]/g, '');
  CUSTOM.push({ id, name: n, materials: [] });
  return save() ? { ok: true, id } : { ok: false, error: 'Nie udało się zapisać.' };
}
export function renameSubject(id: string, name: string): string {
  const s = customById(id), n = name.trim().slice(0, 40); if (!s) return 'Nie ma takiego przedmiotu.'; if (n.length < 2) return 'Za krótka nazwa.';
  s.name = n; save(); return '';
}
/** usunięcie – tylko gdy przedmiotu nie ma w planie lekcji */
export function deleteSubject(id: string): string {
  if (PLAN.some(day => day.some(l => l[1] === id))) return 'Ten przedmiot jest w planie lekcji – najpierw usuń go z planu.';
  CUSTOM = CUSTOM.filter(s => s.id !== id); delete PSUBJ[id]; save(); return '';
}
export function addMaterial(sid: string, title: string, text: string): string {
  const s = customById(sid); if (!s) return 'Nie ma takiego przedmiotu.';
  const t = title.trim().slice(0, 80); if (!t) return 'Wpisz tytuł materiału (np. temat lekcji).';
  if (s.materials.some(m => m.title.toLowerCase() === t.toLowerCase())) return 'Materiał o takim tytule już jest.';
  s.materials.push({ id: uid('m-'), title: t, text: text.trim().slice(0, 5000), d: Date.now() }); return save() ? '' : 'Nie udało się zapisać (brak miejsca).';
}
export function updateMaterial(sid: string, mid: string, title: string, text: string): string {
  const m = customById(sid)?.materials.find(x => x.id === mid); if (!m) return 'Nie ma takiego materiału.';
  const t = title.trim().slice(0, 80); if (!t) return 'Wpisz tytuł.'; m.title = t; m.text = text.trim().slice(0, 5000); return save() ? '' : 'Nie udało się zapisać.';
}
export function deleteMaterial(sid: string, mid: string) { const s = customById(sid); if (s) { s.materials = s.materials.filter(m => m.id !== mid); save(); } }
