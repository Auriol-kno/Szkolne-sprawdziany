import { test, expect } from 'bun:test';
import { qrEncode, qrSvg } from '../src/core/qr';
import { Cloud, MEM_KEY, plError, type KV } from '../src/core/sync';
import { fakeSupabase } from './fake-supabase';

class Mem implements KV {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.has(k) ? this.m.get(k)! : null; }
  setItem(k: string, v: string) { this.m.set(k, String(v)); }
  removeItem(k: string) { this.m.delete(k); }
  key(i: number) { return [...this.m.keys()][i] ?? null; }
  get length() { return this.m.size; }
}

test('kod QR: wersja rośnie z długością, wzorce narożne na miejscu', () => {
  const a = qrEncode('A')!; expect(a.version).toBe(1); expect(a.size).toBe(21);
  const link = qrEncode('https://auriol-kno.github.io/Szkolne-sprawdziany/dolacz/?kod=K7PQ2MXA')!;
  expect(link.version).toBeGreaterThan(1); expect(link.size).toBe(link.version * 4 + 17);
  for (const [x, y] of [[0, 0], [link.size - 7, 0], [0, link.size - 7]]) {
    expect(link.m[y][x]).toBe(true); expect(link.m[y + 1][x + 1]).toBe(false); expect(link.m[y + 3][x + 3]).toBe(true);
  }
  expect(link.m[link.size - 8][8]).toBe(true); // ciemny moduł
  expect(qrEncode('x'.repeat(800))).toBeNull();
  const svg = qrSvg('KlasaUp'); expect(svg.startsWith('<svg class="qr"')).toBe(true); expect(svg).toContain('viewBox="0 0 29 29"');
});

test('drugi rodzic dołącza kodem, zmienia dane i może zapraszać; nie usuwa danych rodziny', async () => {
  const sb = fakeSupabase();
  const A = new Mem(); A.setItem('sprawdziany-plan', 'PLAN-A');
  const ca = new Cloud(A, sb.f); await ca.sendCode('rodzic@example.com'); await ca.verifyCode('rodzic@example.com', '123456'); await ca.createFamily(); await ca.sync(1000);
  const B = new Mem(); const cb = new Cloud(B, sb.f);
  await cb.anonymous(); await cb.joinFamily(await ca.makeInvite('parent'));
  expect(cb.meta.role).toBe('parent');
  await cb.sync(2000); expect(B.getItem('sprawdziany-plan')).toBe('PLAN-A');
  B.setItem('sprawdziany-plan', 'PLAN-B'); const r = await cb.sync(3000); expect(r.pushed).toBe(true);
  await ca.sync(4000); expect(A.getItem('sprawdziany-plan')).toBe('PLAN-B');
  // drugi rodzic tworzy kod dla telefonu dziecka
  const C = new Mem(); C.setItem(MEM_KEY, JSON.stringify({ v: 2, notes: [], cards: [], log: [] })); const cc = new Cloud(C, sb.f);
  await cc.anonymous(); await cc.joinFamily(await cb.makeInvite('child')); expect(cc.meta.role).toBe('child');
  await expect(cb.deleteCloud()).rejects.toThrow();
  expect(sb.fams.has(ca.meta.fam!)).toBe(true);
});

test('stara baza bez roli „drugi rodzic” – czytelny komunikat', () => {
  expect(plError('Zła rola')).toContain('schema.sql');
  expect(plError('new row for relation "family_invites" violates check constraint "family_invites_role_check"')).toContain('drugi rodzic');
});
