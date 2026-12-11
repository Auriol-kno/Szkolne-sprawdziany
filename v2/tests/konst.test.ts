import { describe, expect, test } from 'bun:test';
import { KONST, PARENTS, TIER, LANE } from '../content/konstelacja';
import { SUBJECTS } from '../content/index';
import { K_SUBJ, K_THEME, kFinish, kLoad, kPos, nState, NODE_R, type KSave } from '../src/core/konst';
import { MemoryKV } from '../src/infra/storage';

const lum = (hex: string) => { const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

describe('Konstelacja – treść', () => {
  test('5 przedmiotów po 15 gwiazd, ID unikalne', () => {
    expect(K_SUBJ.length).toBe(5);
    for (const s of K_SUBJ) expect(KONST[s].length).toBe(15);
    const ids = K_SUBJ.flatMap(s => KONST[s].map(x => x.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
  test('gwiazdy jednoznaczne: 4–6 orbit, karty i relacje bez powtórzeń, pułapki z wyjaśnieniem', () => {
    for (const s of K_SUBJ) for (const st of KONST[s]) {
      expect(st.s.length).toBeGreaterThanOrEqual(4); expect(st.s.length).toBeLessThanOrEqual(6);
      const cards = [...st.s.map(o => o[1]), ...st.x.map(t => t[0])];
      expect(new Set(cards).size).toBe(cards.length);
      expect(new Set(st.s.map(o => o[0])).size).toBe(st.s.length);
      expect(st.x.length).toBeGreaterThanOrEqual(2);
      for (const [, why] of st.x) expect(why.length).toBeGreaterThan(3);
      for (const o of st.s) expect(o[4].length).toBeGreaterThan(2);
    }
  });
  test('każda orbita wskazuje istniejący dział i umiejętność tego działu w KlasaUp 4', () => {
    for (const s of K_SUBJ) {
      const subj = SUBJECTS.find(x => x.id === s)!;
      expect(subj).toBeTruthy();
      for (const st of KONST[s]) for (const [rel, , skill, dz] of st.s) {
        const d = subj.dzialy.find(x => x.id === dz);
        if (!d) throw new Error(`${st.id} „${rel}”: brak działu ${dz}`);
        if (!d.lessons.some(l => l.skills.some(k => k.id === skill))) throw new Error(`${st.id} „${rel}”: umiejętność ${skill} nie należy do ${dz}`);
      }
    }
  });
});

describe('Konstelacja – mapa', () => {
  test('drzewo: rodzice z niższego poziomu, od 3. poziomu zawsze co najmniej 2 drogi', () => {
    expect(PARENTS.length).toBe(15); expect(TIER.length).toBe(15); expect(LANE.length).toBe(15);
    PARENTS.forEach((ps, i) => {
      for (const p of ps) expect(TIER[p]).toBe(TIER[i] - 1);
      if (TIER[i] === 1) expect(ps.length).toBe(0); else expect(ps.length).toBeGreaterThan(0);
      if (TIER[i] >= 3) expect(ps.length).toBeGreaterThanOrEqual(2);
    });
  });
  test('odblokowanie: poziom 1 otwarty, dalej wystarczy jeden ukończony rodzic', () => {
    const s0: KSave = { v: 1, done: {} };
    expect([0, 1, 2].map(i => nState(s0, 'math', i))).toEqual(['open', 'open', 'open']);
    expect(nState(s0, 'math', 3)).toBe('locked');
    const { save, opened } = kFinish(s0, 'math', KONST.math[1], 4, 5, 1);
    expect(opened).toEqual([4, 5]);
    expect(nState(save, 'math', 1)).toBe('done');
    expect(nState(save, 'math', 7)).toBe('locked');
    const b = kFinish(save, 'math', KONST.math[1], 2, 5, 2).save;
    expect(b.done[KONST.math[1].id].p).toBe(4); /* lepszy wynik zostaje */
  });
  test('zapis: uszkodzone dane nie psują mapy', () => {
    const kv = new MemoryKV(); kv.setItem('sprawdziany-konstelacja', '{zepsute');
    expect(kLoad(kv)).toEqual({ v: 1, done: {} });
  });
  test('gwiazdy na mapie nie nachodzą na siebie', () => {
    const pts = K_SUBJ.flatMap(s => KONST[s].map((_, i) => kPos(s, i)));
    for (let a = 0; a < pts.length; a++) for (let b = a + 1; b < pts.length; b++)
      expect(Math.hypot(pts[a][0] - pts[b][0], pts[a][1] - pts[b][1])).toBeGreaterThan(NODE_R * 2 + 10);
  });
  test('czytelność palet: #111 na kolorach ≥ 7:1, biały na kolorze głównym ≥ 4,5:1', () => {
    for (const t of Object.values(K_THEME)) {
      for (const c of [t.bg, t.center, t.filled, t.hot]) expect(ratio('#111111', c)).toBeGreaterThanOrEqual(7);
      expect(ratio('#ffffff', t.primary)).toBeGreaterThanOrEqual(4.5);
    }
  });
});
