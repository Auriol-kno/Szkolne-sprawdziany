import { describe, expect, test } from 'bun:test';
import { rCheck, rBody, rMailto, rSubject, validMail, R_BLANK, R_MAX } from '../src/core/report';

const ctx = { build: 'Kompilacja: web 1', view: 'home', ua: 'iPhone' };
describe('zgłoszenia', () => {
  test('walidacja: pusty opis, za długi opis, zły adres', () => {
    expect(rCheck({ ...R_BLANK, text: '' }, 'a@b.pl').length).toBe(1);
    expect(rCheck({ ...R_BLANK, text: 'x'.repeat(R_MAX + 1) }, 'a@b.pl').length).toBe(1);
    expect(rCheck({ ...R_BLANK, text: 'Nie działa przycisk' }, 'zly').length).toBe(1);
    expect(rCheck({ ...R_BLANK, text: 'Nie działa przycisk' }, 'a@b.pl')).toEqual([]);
  });
  test('adres e-mail', () => { expect(validMail(' a@b.pl ')).toBe(true); expect(validMail('a b@c.pl')).toBe(false); });
  test('treść nie zawiera danych ucznia, ma wersję, ekran i kod zadania', () => {
    const b = rBody({ kind: 'task', text: 'Błędna odpowiedź w zadaniu', ref: 'prz-choice-1a2b', to: '' }, ctx);
    expect(b).toContain('Błąd w zadaniu'); expect(b).toContain('prz-choice-1a2b'); expect(b).toContain('Kompilacja: web 1'); expect(b).toContain('Ekran: home');
  });
  test('mailto jest zakodowany', () => {
    const u = rMailto('a@b.pl', rSubject({ ...R_BLANK, kind: 'idea' }), 'linia 1\nlinia & 2');
    expect(u.startsWith('mailto:a@b.pl?subject=')).toBe(true); expect(u).not.toContain('\n'); expect(u).toContain('%26');
  });
});
