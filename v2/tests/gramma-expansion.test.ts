import { test, expect } from 'bun:test';
import { getBank } from '../content/gramma/bank';
import * as batch from '../content/gramma/extra12';
import { check, playable } from '../src/core/gramma';

const bank = getBank();
const rows = (s: string) => s.trim().split('\n');

test('partia 12 – liczebność, osiem mechanik i grywalność', () => {
  const counts = Object.values(batch).map(s => rows(s).length);
  expect(counts.length).toBe(8);
  expect(counts.reduce((a,b) => a+b, 0)).toBe(2000);
  expect(playable(bank).length).toBeGreaterThanOrEqual(3615);
});

test('partia 12 – materiał się nie powtarza po zmianie kolejności par lub elementów sortowania', () => {
  const seen = new Set<string>();
  for (const [type, source] of Object.entries(batch)) {
    for (const row of rows(source)) {
      const fields = row.split('|');
      const material = type === 'X12_SORT' ? fields[5].split(';').map(x => x.replace(/:\d+$/, '')).sort().join(' ')
        : type === 'X12_PAIRS' ? fields[4].split(';').map(x => x.split('=')[0]).sort().join(' ')
        : type === 'X12_MAP' ? fields[1].replace(/:\w+/g, '')
        : type === 'X12_PICK' ? fields[2].replace(/\/\w+/g, '') : fields[3];
      const key = material.normalize('NFC').toLowerCase().replace(/[^\p{L}\d]/gu, '');
      expect(key.length).toBeGreaterThan(0);
      expect(seen.has(key)).toBe(false);
      seen.add(key);
    }
  }
});

test('partia 12 – niezależne przeliczenie liter i sylab w przykładach bez sąsiadujących samogłosek', () => {
  function verify(w: string, label: string, sd: string) {
    if (sd === 'syl') expect(w).not.toMatch(/[aąeęiouóy]{2}/i);
    const count = sd === 'gl' ? [...w].length : w.match(/[aąeęiouóy]/gi)?.length;
    expect(count).toBe(parseInt(label,10));
  }
  for (const row of rows(batch.X12_PAIRS)) {
    const [d,sd,,,pairs] = row.split('|');
    if (d !== 'fo') continue;
    for (const item of pairs.split(';')) {
      const [word,label] = item.split('=');
      verify(word,label,sd);
    }
  }
  for (const row of rows(batch.X12_SORT)) {
    const [d,sd,,,cats,items] = row.split('|');
    if (d !== 'fo' || sd !== 'syl') continue;
    for (const item of items.split(';')) {
      const [word,i] = item.split(':');
      verify(word,cats.split(';')[Number(i)],sd);
    }
  }
});

test('cały bank – błędny wybór, brak elementu lub pojedyncza błędna etykieta nie zaliczają zadania', () => {
  const errors = new Set<string>();
  for (const t of bank) {
    const reject = (a: Parameters<typeof check>[1]) => { if (check(t,a)) errors.add(t.id); };
    switch (t.t) {
      case 'choice': t.opts.forEach((_,i) => { if (!t.ok.includes(i)) reject({choice:i}); }); break;
      case 'gap': reject({gap:'___'}); break;
      case 'fix':
        t.words.forEach((_,i) => { if (i !== t.bad) reject({fix:{word:i,opt:t.ok[0]}}); });
        t.opts.forEach((_,i) => { if (!t.ok.includes(i)) reject({fix:{word:t.bad,opt:i}}); });
        break;
      case 'pick':
        t.words.forEach((_,i) => reject({pick:t.ok.includes(i) ? t.ok.filter(k=>k!==i) : [...t.ok,i]}));
        break;
      case 'build': t.wrong.forEach(w=>reject({build:[w,...t.parts.slice(1)]})); break;
      case 'pairs': t.pairs.forEach((_,i)=>reject({pairs:t.pairs.map((_,j)=>i===j?(j+1)%t.pairs.length:j)})); break;
      case 'sort': case 'map': {
        const labels = t.t === 'sort' ? t.ok : t.labels;
        labels.forEach((n,i) => {
          if (n < 0) return;
          const bad = labels.slice();
          bad[i] = (n+1)%t.cats.length;
          reject({[t.t]:bad});
        });
      }
    }
  }
  expect([...errors]).toEqual([]);
});
