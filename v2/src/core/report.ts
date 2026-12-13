/* Zgłoszenia od użytkownika: błąd aplikacji, błąd w zadaniu, propozycja.
   Bez backendu: składamy gotową wiadomość i oddajemy ją do poczty/udostępniania (użytkownik jeszcze ją wysyła).
   Zgłoszenie NIE zawiera imienia ucznia ani wyników – tylko to, co wpisze użytkownik, wersję aplikacji i rodzaj urządzenia. */
import { kv } from '../infra/storage';

export type RKind = 'app' | 'task' | 'idea';
export const R_KINDS: { id: RKind; ic: string; name: string; hint: string }[] = [
  { id: 'app', ic: '🐞', name: 'Błąd aplikacji', hint: 'Co się stało, co chciałeś zrobić i na którym ekranie?' },
  { id: 'task', ic: '📝', name: 'Błąd w zadaniu', hint: 'Co jest źle: pytanie, odpowiedź, wyjaśnienie, literówka?' },
  { id: 'idea', ic: '💡', name: 'Mój pomysł', hint: 'Co dodać albo zmienić w aplikacji?' },
];
export const R_KEY = 'zgloszenia-v1';
export const R_MAX = 1500;
export interface RDraft { kind: RKind; text: string; ref: string; to: string }
export interface RSave { to: string; sent: number; last?: { at: number; kind: RKind } }
export const R_BLANK: RDraft = { kind: 'app', text: '', ref: '', to: '' };

/** adres docelowy wpisany na stałe przy kompilacji (puste = użytkownik podaje własny, domyślnie e-mail rodzica) */
export const REPORT_TO = 'tomek.kno@gmail.com';
export const validMail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());

export function rLoad(): RSave { try { return Object.assign({ to: '', sent: 0 }, JSON.parse(kv.getItem(R_KEY) || '{}')); } catch { return { to: '', sent: 0 }; } }
export function rStore(s: RSave) { try { kv.setItem(R_KEY, JSON.stringify(s)); } catch { /* brak miejsca */ } }

/** błędy formularza; pusta lista = można wysyłać */
export function rCheck(d: RDraft, to: string): string[] {
  const e: string[] = [];
  if (d.text.trim().length < 5) e.push('Opisz krótko, o co chodzi (co najmniej kilka słów).');
  if (d.text.length > R_MAX) e.push(`Opis jest za długi (maksymalnie ${R_MAX} znaków).`);
  if (!validMail(to)) e.push('Wpisz poprawny adres e-mail, na który ma pójść zgłoszenie.');
  return e;
}

/** tekst wiadomości; nic o uczniu – tylko wersja, ekran i rodzaj urządzenia */
export function rBody(d: RDraft, ctx: { build: string; view: string; ua: string }): string {
  const k = R_KINDS.find(x => x.id === d.kind)!;
  const L = [`Rodzaj: ${k.name}`];
  if (d.ref.trim()) L.push(`${d.kind === 'task' ? 'Zadanie (identyfikator)' : 'Dotyczy'}: ${d.ref.trim().slice(0, 120)}`);
  L.push('', d.text.trim().slice(0, R_MAX), '', '---', `Aplikacja: ${ctx.build || 'nieznana kompilacja'}`, `Ekran: ${ctx.view || '-'}`, `Urządzenie: ${ctx.ua.slice(0, 160)}`);
  return L.join('\n');
}
export const rSubject = (d: RDraft) => `KlasaUP – ${R_KINDS.find(x => x.id === d.kind)!.name}`;
export const rMailto = (to: string, subj: string, body: string) => `mailto:${to.trim()}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
