/* Karteczki dnia: kilka na dzień, przedmiot i kolor, zgodność ze starym zapisem (jedna karteczka `info-RRRR-MM-DD`). */
import { afterAll, describe, expect, test, beforeEach } from 'bun:test';
import { MemoryKV, setKV } from '../src/infra/storage';
import * as P from '../content/plan';

const KEY = 'sprawdziany-lnotes';
let kv: MemoryKV;
afterAll(() => setKV(null));
beforeEach(() => { kv = new MemoryKV(); setKV(kv); for (const k of Object.keys(P.LNOTES)) P.setNote(k, ''); });

describe('karteczki dnia', () => {
  test('stary zapis (jedna karteczka, bez meta) wczytuje się jako żółta, bez przedmiotu', () => {
    kv.setItem(KEY, JSON.stringify({ v: 1, notes: { 'info-2026-12-07': 'strój na W-F', '0-1-mat': 'linijka' } }));
    P.loadNotes();
    expect(P.dayNoteKeys('2026-12-07')).toEqual(['info-2026-12-07']);
    expect(P.noteColor('info-2026-12-07')).toBe('y');
    expect(P.NMETA['info-2026-12-07']).toBeUndefined();
  });
  test('pierwsza karteczka dostaje klucz dnia, kolejne – dopisek; kolejność dodania', () => {
    const a = P.newDayNoteKey('2026-12-07', 1000); expect(a).toBe('info-2026-12-07'); P.setNote(a, 'pierwsza');
    const b = P.newDayNoteKey('2026-12-07', 2000); P.setNote(b, 'druga', { s: 'his', c: 'r' });
    const c = P.newDayNoteKey('2026-12-07', 2000); expect(c).not.toBe(b); P.setNote(c, 'trzecia', { c: 'b' });
    expect(P.dayNoteKeys('2026-12-07')).toEqual([a, b, c]);
    expect(P.dayNoteKeys('2026-12-08')).toEqual([]);
    expect(P.isDayNote(b)).toBe(true); expect(P.isDayNote('0-1-mat')).toBe(false);
  });
  test('przedmiot i kolor zapisują się i wracają po ponownym wczytaniu; usunięcie czyści meta', () => {
    const k = P.newDayNoteKey('2026-12-09'); P.setNote(k, 'oddać książkę', { s: 'pol', c: 'g' });
    P.loadNotes();
    expect(P.LNOTES[k]).toBe('oddać książkę'); expect(P.NMETA[k]).toEqual({ s: 'pol', c: 'g' }); expect(P.noteColor(k)).toBe('g');
    P.setNote(k, 'oddać książkę', { s: '', c: 'y' }); expect(P.NMETA[k]).toBeUndefined();
    P.setNote(k, 'x', { c: 'v' }); P.setNote(k, ''); expect(P.NMETA[k]).toBeUndefined();
    expect(JSON.parse(kv.getItem(KEY)!).meta).toBeUndefined();
  });
  test('zmiana samego tekstu nie gubi koloru; śmieci w meta są odrzucane', () => {
    const k = P.newDayNoteKey('2026-12-10'); P.setNote(k, 'a', { c: 'o' }); P.setNote(k, 'b');
    expect(P.noteColor(k)).toBe('o');
    kv.setItem(KEY, JSON.stringify({ v: 1, notes: { [k]: 'b' }, meta: { [k]: { c: 'zielony<script>', s: '../../x' }, 'info-2026-01-01': { c: 'r' } } }));
    P.loadNotes(); expect(P.NMETA).toEqual({});
  });
});
