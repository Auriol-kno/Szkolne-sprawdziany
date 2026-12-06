/* Plan ze zrzutów ekranu: odczyt widoku Dzień / Tydzień, dopasowanie przedmiotów, dzwonki.
   Dane syntetyczne (wymyślony uczeń i plan) – w układzie linii takim, jaki zwraca rozpoznawanie tekstu. */
import { expect, test } from 'bun:test';
import { parseShot, mergeShots, buildBells, matchSubject, cleanTitle, dayFromText, type OcrLine } from '../src/core/planOcr';

const K = { mat: { name: 'Matematyka' }, his: { name: 'Historia' }, prz: { name: 'Przyroda' }, ang: { name: 'Angielski' }, pol: { name: 'Język polski' },
  wf: { name: 'W-F' }, muz: { name: 'Muzyka' }, pla: { name: 'Plastyka' }, inf: { name: 'Informatyka' }, rel: { name: 'Religia' }, zpt: { name: 'ZPT' },
  zdr: { name: 'Edukacja zdrowotna' }, wyc: { name: 'Zajęcia z wychowawcą' }, jud: { name: 'Judo' } };
const L = (text: string, x: number, y: number, w = 0.3, h = 0.012): OcrLine => ({ text, x, y, w, h });
/** oś czasu jak w dzienniku: etykieta co 30 min, 0,05 wysokości ekranu na pół godziny */
const axis = (from: number, to: number, y0: number) => { const out: OcrLine[] = []; for (let m = from, y = y0; m <= to; m += 30, y += 0.05) out.push(L(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`, 0.038, y, 0.06)); return out; };
const yAt = (min: number, from: number, y0: number) => y0 + (min - from) / 30 * 0.05 + 0.006;
const head = (t: string) => [L('9:41', 0.11, 0.026, 0.08), L('Jan Nowak', 0.55, 0.056), L('(konto rodzica)', 0.63, 0.075), L('Dzień Tydzień Miesiąc', 0.04, 0.105, 0.5), L(t, 0.09, 0.139, 0.7), L('Brak wydarzeń całodniowych', 0.3, 0.25, 0.5)];
const tile = (title: string, s: string, e: string, min: number, from: number, y0: number, withTime = true) => {
  const y = yAt(min, from, y0) + 0.01; return withTime ? [L(title, 0.137, y), L(`${s} - ${e}`, 0.138, y + 0.016, 0.18)] : [L(title, 0.137, y)];
};

test('dopasowanie nazw z dziennika do przedmiotów', () => {
  expect(matchSubject('Język angielski', K).id).toBe('ang');
  expect(matchSubject('Wychowanie fizyczne', K).id).toBe('wf');
  expect(matchSubject('Wychowe nie fizyczne', K).id).toBe('wf');            // błąd odczytu
  expect(matchSubject('Godzina wychowawcza', K).id).toBe('wyc');
  expect(matchSubject('Jezyk polski', K).id).toBe('pol');
  expect(matchSubject('tyka', K).id).toBe(null);                          // kawałek „Informaty-ka” to nie etyka
  expect(matchSubject('Geografia', K).id).toBe(null);
  expect(cleanTitle('judo → Język angielski')).toEqual(['judo', 'Język angielski']);
  expect(cleanTitle('↑↓ Plastyka')).toEqual(['Plastyka']);
});

test('widok Dzień: godziny, zastępstwo, przesunięcie, kafelek bez odczytanej godziny, wydarzenie', () => {
  const from = 10 * 60, y0 = 0.276;
  const lines = [...head('< Poniedziałek, 7 grudnia 2026 >'), ...axis(from, 16 * 60, y0),
    ...tile('Przyroda', '10:30', '11:15', 630, from, y0), ...tile('Język angielski', '11:35', '12:20', 695, from, y0),
    ...tile('Matematyka', '', '', 760, from, y0, false),                                         // godzina nieodczytana
    ...tile('↑↓ Plastyka', '13:45', '14:30', 825, from, y0), ...tile('judo → Język angielski', '14:35', '15:20', 875, from, y0),
    ...tile('Kartkówka – ułamki', '11:35', '12:20', 695, from, y0)];
  const s = parseShot(lines, K);
  expect(s.kind).toBe('day'); expect(s.day).toBe(0);
  expect(s.days[0].map(r => [r.start, r.subj])).toEqual([['10:30', 'prz'], ['11:35', 'ang'], [expect.any(String), 'mat'], ['13:45', 'pla'], ['14:35', 'jud']]);
  const b = buildBells(s.days, ['7:10', '7:45', '8:40', '9:35', '10:30', '11:35', '12:40', '13:45', '14:35', '15:25'], Array(10).fill(''));
  expect(b.changed).toBe(false);
  expect(s.days[0].map(r => b.num(r.start))).toEqual([4, 5, 6, 7, 8]);
  expect(b.ends[4]).toBe('11:15'); expect(b.ends[8]).toBe('15:20');
});

test('dzień z daty, gdy nazwa dnia jest nieczytelna; linia „10:30” + „- 11:15” sklejona', () => {
  expect(dayFromText([L('< Wt0rek, 8 grudnia 2026 >', 0.1, 0.14)])).toBe(1);
  const s = parseShot([...head('8 grudnia 2026'), ...axis(7 * 60 + 30, 12 * 60, 0.3), L('Historia', 0.139, 0.614), L('10:30', 0.138, 0.630, 0.07), L('- 11:15', 0.211, 0.629, 0.08)], K);
  expect(s.day).toBe(1); expect(s.days[1][0]).toMatchObject({ start: '10:30', end: '11:15', subj: 'his', fromRange: true });
});

test('nowa szkoła: inne dzwonki → numeracja od 1, nieznany przedmiot zostaje do decyzji', () => {
  const from = 8 * 60, y0 = 0.3;
  const s = parseShot([...head('Środa, 9 grudnia 2026'), ...axis(from, 13 * 60, y0), ...tile('Matematyka', '8:00', '8:45', 480, from, y0),
    ...tile('Geografia', '8:55', '9:40', 535, from, y0), ...tile('Język polski', '9:50', '10:35', 590, from, y0)], K);
  const b = buildBells(s.days, ['7:10', '7:45', '8:40', '9:35', '10:30', '11:35', '12:40', '13:45', '14:35', '15:25'], Array(10).fill(''));
  expect(b.changed).toBe(true);
  expect(b.hours.slice(1, 4)).toEqual(['8:00', '8:55', '9:50']); expect(b.ends.slice(1, 4)).toEqual(['8:45', '9:40', '10:35']);
  expect(s.days[2].map(r => [b.num(r.start), r.subj, r.raw])).toEqual([[1, 'mat', 'Matematyka'], [2, null, 'Geografia'], [3, 'pol', 'Język polski']]);
});

test('widok Tydzień: kolumny dni, nazwy dzielone na sylaby, wydarzenia pomijane', () => {
  const from = 8 * 60, y0 = 0.303, x = (c: number) => 0.125 + c * 0.122;
  const at = (m: number) => yAt(m, from, y0) - 0.003;
  const lines = [...head('< 7 gru - 13 gru 2026 >'), ...axis(from, 15 * 60, y0).map(l => ({ ...l, x: 0.047 })),
    L('Matema-', x(0), at(465), 0.1), L('tyka', x(0), at(465) + 0.012, 0.05), L('Przyroda', x(0), at(630), 0.1),
    L('Język pol-', x(1), at(520), 0.1), L('ski', x(1), at(520) + 0.012, 0.04), L('Pra-', x(1), at(630), 0.04), L('ca', x(1), at(630) + 0.012, 0.03), L('kla-', x(1), at(630) + 0.024, 0.04), L('sowa', x(1), at(630) + 0.036, 0.05),
    L('Informaty-', x(4), at(630), 0.1), L('ka', x(4), at(630) + 0.012, 0.03)];
  const s = parseShot(lines, K);
  expect(s.kind).toBe('week');
  expect(s.days.map(d => d.map(r => r.subj))).toEqual([['mat', 'prz'], ['pol'], [], [], ['inf']]);
  const m = mergeShots([{ shot: s, pick: null }, { shot: parseShot([...head('Wtorek, 8 grudnia 2026'), ...axis(from, 12 * 60, y0), ...tile('Historia', '8:55', '9:40', 535, from, y0)], K), pick: null }]);
  expect(m.days[1]!.map(r => r.subj)).toEqual(['his']);                    // widok Dzień wygrywa z tygodniem
  expect(m.days[0]!.map(r => r.subj)).toEqual(['mat', 'prz']);
});

test('wybór dnia przez użytkownika i zrzut bez rozpoznanego dnia', () => {
  const from = 8 * 60, y0 = 0.3, body = [...axis(from, 12 * 60, y0), ...tile('Muzyka', '8:00', '8:45', 480, from, y0)];
  const s = parseShot(body, K);
  expect(s.day).toBe(null);
  expect(mergeShots([{ shot: s, pick: null }]).unassigned).toBe(1);
  expect(mergeShots([{ shot: s, pick: 3 }]).days[3]!.map(r => r.subj)).toEqual(['muz']);
});
