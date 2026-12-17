import {ui} from './i18n';
import {t as tr} from './i18n';
/* Ustawienia → Synchronizacja (opcjonalnie) i automatyczna synchronizacja w tle. */
import { Cloud, SyncError, tracked, type Role, type Prefer, type InviteRole } from './core/sync';
import { qrSvg } from './core/qr';
const WEB_URL = 'https://auriol-kno.github.io/Szkolne-sprawdziany/app/';
/** strona zaproszenia (kod QR prowadzi tutaj; stamtąd do aplikacji albo przeglądarki) */
const JOIN_URL = 'https://auriol-kno.github.io/Szkolne-sprawdziany/dolacz/';
const REPO_SQL = 'https://github.com/Auriol-kno/Szkolne-sprawdziany/blob/main/supabase/schema.sql';
import { esc } from './core/kit';
import { kv } from './infra/storage';
import { PREVIEW } from './infra/flags';

interface Ctx { renderSettings: () => void; idle: () => boolean; openSync?: () => void }
let C: Ctx = { renderSettings: () => {}, idle: () => true };
const fetchFn = (u: string, i?: any) => fetch(u, i) as any;
export const cloud = new Cloud(kv, fetchFn);

let STEP: 'start' | 'sent' | 'confirm' | 'reset' = 'start',
  SETPW = false, EMAIL = '', MSG = '', ERR = '', BUSY = false, INVITE: { code: string; role: InviteRole; until: number } | null = null, DEL = false, DELACC = false;
let CHOICE: string[] = [];
/** aplikacja iOS: link z e-maila otwiera się w Safari, więc tu łączymy się kodem rodzinnym */
const NATIVE = (() => { const c = (globalThis as any).Capacitor; if (!c) return false; try { if (typeof c.isNativePlatform === 'function') return !!c.isNativePlatform(); if (typeof c.getPlatform === 'function') return c.getPlatform() !== 'web'; } catch { /* */ } return !!c.nativePromise || location.protocol === 'capacitor:'; })();
let APPLYING = false, TIMER: ReturnType<typeof setTimeout> | null = null, PENDING_RELOAD = false;
const ROLE: Record<Role, string> = { owner: 'Rodzic (właściciel danych)', parent: 'Drugi rodzic', child: 'Urządzenie dziecka', viewer: 'Podgląd rodzica – tylko odczyt' };
/** kogo można dodać do rodziny (zaproszenie: kod + kod QR) */
const INV: [InviteRole, string, string, string][] = [
  ['parent', '👨‍👩‍👧', 'Drugi rodzic', 'Widzi i zmienia wszystko, może dodawać kolejne urządzenia'],
  ['child', '📱', 'Telefon dziecka', 'Nauka, plan i karteczki – zmiany wracają do rodziny'],
  ['viewer', '👀', 'Tylko podgląd', 'Plan, sprawdziany i wyniki bez możliwości zmian']];
const canInvite = (r: Role | null) => r === 'owner' || r === 'parent';
/** zaproszenie odczytane z linku / kodu QR (czeka na potwierdzenie) */
let JOINQ: { code: string; s?: string; k?: string } | null = null;
/** link z kodu QR: …/dolacz/?kod=…, …/app/?dolacz=… albo klasaup4://dolacz?kod=… (+ własna baza: s, k) */
export function parseJoin(url: string): { code: string; s?: string; k?: string } | null {
  try {
    const u = new URL(url.replace(/^klasaup4:\/\//, 'https://klasaup4.invalid/')), q = u.searchParams;
    const code = (q.get('kod') || q.get('dolacz') || '').trim().toUpperCase();
    if (!/^[A-Z0-9]{4,12}$/.test(code)) return null;
    const s = q.get('s') || undefined, k = q.get('k') || undefined;
    return s && k ? { code, s, k } : { code };
  } catch { return null; }
}
export function joinLink(code: string, server: { url: string; key: string; custom: boolean }): string {
  return `${JOIN_URL}?kod=${code}${server.custom ? `&s=${encodeURIComponent(server.url)}&k=${encodeURIComponent(server.key)}` : ''}`;
}
const fmtCode = (c: string) => c.length === 8 ? c.slice(0, 4) + ' ' + c.slice(4) : c;
const hhmm = (t: number) => new Date(t).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
/** Dodaj do rodziny: wybór roli i karta z kodem QR (wspólne dla wersji klasycznej i React) */
function famHtml(): string {
  const i = INVITE, r = i ? INV.find(x => x[0] === i.role)! : null;
  return `<div class="sy-box sy-fam"><b>Dodaj do rodziny</b><p class="note-s">Kogo dodajesz? Pokażę kod QR – zeskanujesz go aparatem drugiego telefonu, bez e-maila i hasła.</p>
    <div class="sy-roles" role="group" aria-label="Kogo dodajesz">${INV.map(([v, ic, n, d]) => `<button class="sy-role${i?.role === v ? ' on' : ''}" data-act="sy-inv" data-v="${v}" aria-pressed="${i?.role === v}"${BUSY ? ' disabled' : ''}><span class="sy-role-ic" aria-hidden="true">${ic}</span><span class="sy-role-t"><b>${n}</b><small>${d}</small></span></button>`).join('')}</div>
    ${i && r ? `<div class="sy-qr" role="group" aria-label="Zaproszenie: ${r[2]}"><div class="sy-qr-h"><span class="sy-qr-ic" aria-hidden="true">${r[1]}</span><b>${r[2]}</b><button class="sy-qr-x" data-act="sy-inv-close" aria-label="Zamknij zaproszenie">✕</button></div>
      <div class="sy-qr-img">${qrSvg(joinLink(i.code, cloud.server), { dark: '#1E0F4A', label: `Kod QR zaproszenia: ${r[2]}` })}</div>
      <ol class="sy-qr-steps"><li>Na drugim telefonie otwórz <b>Aparat</b> i skieruj go na kod.</li><li>Dotknij linku, który się pojawi, i wybierz <b>Otwórz w aplikacji KlasaUp 4</b>.</li><li>Potwierdź <b>Dołącz do rodziny</b>.</li></ol>
      <p class="sy-qr-code"><span>Albo wpisz kod: Ustawienia → Synchronizacja → Mam kod rodzinny</span><b>${fmtCode(i.code)}</b></p>
      <p class="note-s sy-qr-t">Kod jest jednorazowy i ważny 30 minut – do ${hhmm(i.until)}.</p>
      <button class="ghost" data-act="sy-inv" data-v="${i.role}">Nowy kod</button></div>` : ''}</div>`;
}
/** potwierdzenie zaproszenia z linku / kodu QR */
function joinQHtml(on: boolean): string {
  const j = JOINQ; if (!j) return '';
  return `<div class="sy-box sy-joinq" role="alert"><b>👪 Zaproszenie do rodziny</b><p class="note-s">Kod <b>${fmtCode(esc(j.code))}</b>. Po dołączeniu ten telefon będzie synchronizował plan, karteczki i postępy z rodziną.${j.s ? ` Baza rodziny: <b>${esc(host(j.s))}</b>.` : ''}${on ? ' To urządzenie jest już w rodzinie – dołączenie przełączy je do nowej.' : ''}</p>
    <div class="row"><button class="primary" data-act="sy-join-link"${BUSY ? ' disabled' : ''}>Dołącz do rodziny</button><button class="ghost" data-act="sy-join-no">Anuluj</button></div></div>`;
}
/** zaproszenie z adresu strony (przeglądarka) albo z linku klasaup4:// (aplikacja) */
function takeJoin(url: string) { const j = parseJoin(url); if (!j) return; JOINQ = j; ERR = ''; MSG = ''; C.openSync?.(); C.renderSettings(); }

export const syncOn = () => !!cloud.session && !!cloud.meta.fam;
export const isViewer = () => syncOn() && cloud.meta.role === 'viewer';

/** synchronizacja; gdy przyszły zmiany z innego urządzenia – przeładowanie (tylko na wolnym ekranie startowym) */
export async function syncNow(manual = false, prefer?: Prefer): Promise<void> {
  if (PREVIEW) return;
  if (!syncOn() || BUSY) return;
  BUSY = true; if (manual) { ERR = ''; MSG = 'Synchronizuję…'; C.renderSettings(); }
  APPLYING = true;
  try {
    const r = await cloud.sync(Date.now(), prefer);
    CHOICE = r.conflicts;
    if (CHOICE.length) { MSG = ''; return; }
    MSG = manual ? (r.pulled.length ? 'Pobrano zmiany. Widoki odświeżą się po powrocie na ekran startowy.' : r.pushed ? 'Wysłano zmiany do chmury ✓' : 'Wszystko aktualne ✓') : MSG;
    if (r.pulled.length) PENDING_RELOAD = true;
  } catch (e) { ERR = e instanceof SyncError ? e.message : 'Synchronizacja nie powiodła się.'; if (!manual) ERR = 'Ostatnia synchronizacja: ' + ERR; }
  finally { APPLYING = false; BUSY = false; C.renderSettings(); syncIdleCheck(); }
}
let refreshTimer: ReturnType<typeof setTimeout> | null = null;
/** Pobranie zapisuje dane od razu. W czasie oczekiwania użytkownik może otworzyć grę. */
export function syncIdleCheck() {
  if (!PENDING_RELOAD || BUSY || refreshTimer !== null || !C.idle() || document.hidden) return;
  refreshTimer = setTimeout(() => {
    refreshTimer = null;
    if (BUSY || !C.idle() || document.hidden) return;
    PENDING_RELOAD = false;
    try { sessionStorage.setItem('klasaup-sync-note', '1'); } catch { /* */ }
    location.reload();
  }, 400);
}
function schedule() { if (!syncOn() || APPLYING || isViewer()) return; if (TIMER) clearTimeout(TIMER); TIMER = setTimeout(() => { TIMER = null; syncNow(); }, 12_000); }

export function initSync(c: Ctx) {
  C = c;
  if (PREVIEW) return; // podgląd V3: synchronizacja odłączona (tryb testowy)
  const set = Storage.prototype.setItem, rem = Storage.prototype.removeItem;
  Storage.prototype.setItem = function (k: string, v: string) { set.call(this, k, v); if (this === localStorage && tracked(k)) schedule(); };
  Storage.prototype.removeItem = function (k: string) { rem.call(this, k); if (this === localStorage && tracked(k)) schedule(); };
  // powrót z linku logowania z e-maila: sesja w adresie strony
  if (/access_token=|error_description=/.test(location.hash)) {
    const h = location.hash; history.replaceState(null, '', location.pathname + location.search);
    if (cloud.fromHash(h)) { MSG = 'Zalogowano ✓'; if (/type=recovery/.test(h)) { SETPW = true; C.openSync?.(); } run(async () => { if (!(await cloud.findFamily())) await cloud.createFamily(); await first(); }); }
    else { const e = new URLSearchParams(h.slice(1)).get('error_description'); ERR = e ? 'Logowanie: ' + e.replace(/\+/g, ' ') + '. Wyślij link jeszcze raz.' : 'Nie udało się zalogować – wyślij link jeszcze raz.'; }
  }
  if (/[?&]dolacz=/.test(location.search)) { const u = location.href; const q = new URLSearchParams(location.search); ['dolacz', 's', 'k'].forEach(x => q.delete(x)); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); setTimeout(() => takeJoin(u), 0); }
  // aplikacja (iOS/Android): link klasaup4://dolacz?kod=… z kodu QR – wtyczka @capacitor/app
  const cap = (globalThis as any).Capacitor;
  if (NATIVE && cap) {
    const on = (e?: { url?: string }) => { if (e?.url) takeJoin(e.url); };
    try { if (cap.Plugins?.App?.addListener) cap.Plugins.App.addListener('appUrlOpen', on); else cap.addListener?.('App', 'appUrlOpen', on); } catch { /* starsza wersja aplikacji bez wtyczki */ }
    try { Promise.resolve(cap.Plugins?.App?.getLaunchUrl ? cap.Plugins.App.getLaunchUrl() : cap.nativePromise?.('App', 'getLaunchUrl', {})).then(on, () => {}); } catch { /* */ }
  }
  try { if (sessionStorage.getItem('klasaup-sync-note')) { sessionStorage.removeItem('klasaup-sync-note'); MSG = 'Pobrano zmiany z innego urządzenia ✓'; } } catch { /* */ }
  if (syncOn()) syncNow();
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { syncIdleCheck(); syncNow(); } else if (TIMER) { clearTimeout(TIMER); TIMER = null; syncNow(); } });
  addEventListener('online', () => syncNow());
}

const NAMES: Record<string, string> = { 'sprawdziany-plan': 'plan lekcji i przerwy', 'sprawdziany-exams': 'sprawdziany i prace domowe', 'sprawdziany-lnotes': 'karteczki przy lekcjach', 'sprawdziany-custom': 'własne przedmioty', 'sprawdziany-mytests': 'własne sprawdziany', 'sprawdziany-look': 'wygląd', 'sprawdziany-mode': 'tryb jasny/ciemny', 'kontakt-v1': 'kontakt do rodzica', 'lid4-v1': 'postępy z matematyki' };
const keyName = (k: string) => NAMES[k] || 'inne ustawienia';
const host = (u: string) => u.replace(/^https?:\/\//, '');
/** opcja dodatkowa: własny projekt Supabase (inna rodzina, własne dane) */
function vServer(): string {
  const sv = cloud.server;
  return `<details class="sy-adv"${sv.custom ? ' open' : ''}><summary>⚙️ Własna baza danych (opcja dodatkowa)</summary>
    <p class="note-s">Domyślnie aplikacja łączy się z bazą twórcy aplikacji – każda rodzina widzi tylko swoje dane. Jeśli wolisz własną: załóż darmowy projekt na supabase.com, w SQL Editor uruchom <a href="${REPO_SQL}" target="_blank" rel="noopener">skrypt schema.sql</a>, włącz Allow anonymous sign-ins, w URL Configuration wpisz adres tej strony, a tu podaj adres projektu i klucz publishable.</p>
    <p class="note-s">Teraz: <b>${esc(host(sv.url))}</b>${sv.custom ? ' (własna)' : ' (domyślna)'}</p>
    <label class="sy-l">Adres projektu<input id="sy-url" inputmode="url" autocomplete="off" placeholder="https://twoj-projekt.supabase.co" value="${sv.custom ? esc(sv.url) : ''}"></label>
    <label class="sy-l">Klucz publishable (nie secret!)<input id="sy-key" autocomplete="off" placeholder="sb_publishable_…" value="${sv.custom ? esc(sv.key) : ''}"></label>
    <div class="row"><button class="soft" data-act="sy-srv">Zapisz własną bazę</button>${sv.custom ? '<button class="ghost" data-act="sy-srv-reset">Wróć do domyślnej</button>' : ''}</div></details>`;
}
const when = (t: number) => t ? new Date(t).toLocaleString('pl-PL', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : 'jeszcze nie';
export function vSync(): string {
  if (PREVIEW) return '<p class="set-desc">Podgląd V3 – tryb testowy: synchronizacja z chmurą jest wyłączona, dane zostają tylko w tej przeglądarce.</p>';
  const s = cloud.session, m = cloud.meta, on = !!s && !!m.fam;
  const msg = `${ERR ? `<p class="sy-err" role="alert">${esc(ERR)}</p>` : ''}${MSG && !ERR ? `<p class="okmsg" role="status">${esc(MSG)}</p>` : ''}`;
  let body: string;
  if (!on) body = `<p class="note">Opcjonalnie: te same postępy, fiszki i plan na iPhonie i w przeglądarce, a rodzina może podglądać wyniki. Dane dalej są w telefonie – chmura to wspólna kopia na serwerze w UE. Zdjęcia sprawdzianów nie trafiają do chmury.</p>
    <div class="sy-box"><b>Rodzic: konto rodzica</b>
      <label class="sy-l">E-mail<input id="sy-email" type="email" autocomplete="username" inputmode="email" autocapitalize="none" value="${esc(EMAIL)}" placeholder="rodzic@example.com"></label>
      <label class="sy-l">Hasło<input id="sy-pass" type="password" autocomplete="current-password" minlength="8" placeholder="co najmniej 8 znaków"></label>
      <div class="row"><button class="primary" data-act="sy-login"${BUSY ? ' disabled' : ''}>Zaloguj</button><button class="soft" data-act="sy-signup"${BUSY ? ' disabled' : ''}>Załóż konto</button></div>
      <p class="note-s"><button class="sy-link" data-act="sy-forgot">Nie pamiętam hasła / konto bez hasła</button></p>
      ${STEP === 'reset' ? `<p class="note-s sy-info">📧 Wysłaliśmy e-mail na <b>${esc(EMAIL)}</b>. Kliknij w nim link – otworzy się strona KlasaUp w przeglądarce, gdzie ustawisz nowe hasło.${NATIVE ? ' Potem wróć do aplikacji i zaloguj się tym hasłem.' : ''}</p>` : ''}
      ${STEP === 'confirm' ? `<p class="note-s sy-info">📧 Wysłaliśmy e-mail na <b>${esc(EMAIL)}</b>. Kliknij w nim link potwierdzający (może otworzyć się w przeglądarce), a potem wróć tutaj i kliknij „Zaloguj”.</p>` : ''}
      ${!NATIVE ? (STEP === 'sent' ? `<p class="note-s sy-info">📧 Wysłano link na <b>${esc(EMAIL)}</b>. Otwórz e-mail <b>w tej przeglądarce</b> i kliknij link – wrócisz tu zalogowany.</p>`
        : `<p class="note-s">Bez hasła? <button class="sy-link" data-act="sy-send">Wyślij link logowania na e-mail</button></p>`) : ''}
    </div>
    <div class="sy-box"><b>Mam kod rodzinny</b><p class="note-s">Drugi rodzic, telefon dziecka albo podgląd – kod tworzy rodzic w swojej aplikacji. Kod QR zeskanuj po prostu aparatem. Bez e-maila.</p>
      <label class="sy-l">Kod rodzinny<input id="sy-join" autocapitalize="characters" maxlength="12" placeholder="np. K7PQ2MXA"></label>
      <button class="soft" data-act="sy-join"${BUSY ? ' disabled' : ''}>Połącz</button></div>
    ${vServer()}`;
  else body = `<p class="sy-st"><span class="sy-dot" aria-hidden="true"></span><b>${ROLE[m.role || 'child']}</b></p>${s!.email ? `<p class="note-s sy-acc">Konto: ${esc(s!.email)}</p>` : ''}<p class="note-s sy-acc">Baza: ${esc(host(cloud.server.url))}${cloud.server.custom ? ' (własna)' : ''}</p>
    <p class="note-s">Ostatnia synchronizacja: ${when(m.last)}. ${m.role === 'viewer' ? 'Podgląd pobiera dane dziecka – zmiany na tym urządzeniu nie trafiają do chmury.' : 'Zmiany wysyłają się same po chwili, a nowe dane z innych urządzeń pobierają się przy otwarciu aplikacji.'}</p>
    ${CHOICE.length ? `<div class="sy-box sy-choice" role="alert"><b>Na tym urządzeniu i w chmurze są różne dane</b><p class="note-s">Różnią się: ${[...new Set(CHOICE.map(keyName))].join(', ')}. Fiszki i wyniki połączę automatycznie – nic z nich nie zginie. Które z pozostałych danych zostawić?</p>
      <div class="row"><button class="primary" data-act="sy-pick" data-v="remote">☁️ Z chmury (rodziny)</button><button class="soft" data-act="sy-pick" data-v="local">📱 Z tego urządzenia</button></div></div>` : ''}
    <div class="row"><button class="primary" data-act="sy-now"${BUSY || CHOICE.length ? ' disabled' : ''}>Synchronizuj teraz</button></div>
    ${canInvite(m.role) ? `<div class="sy-fw">${famHtml()}</div>` : ''}
    ${s!.email && !s!.anon ? `<details class="sy-adv"${SETPW ? ' open' : ''}><summary>🔑 Hasło do konta rodzica</summary>${SETPW ? '<p class="sy-info note-s">Ustaw nowe hasło – potem zaloguj się nim w aplikacji na iPhonie.</p>' : ''}<p class="note-s">Hasłem zalogujesz się w aplikacji na iPhonie i w każdej przeglądarce – bez czekania na e-mail.</p>
      <label class="sy-l">Nowe hasło<input id="sy-newpass" type="password" autocomplete="new-password" minlength="8" placeholder="co najmniej 8 znaków"></label>
      <button class="soft" data-act="sy-setpw">Zapisz hasło</button></details>` : ''}
    <div class="row"><button class="ghost" data-act="sy-out">Wyloguj to urządzenie</button>${m.role === 'owner' ? `<button class="ghost danger-t" data-act="sy-del">Usuń dane z chmury</button>` : ''}</div>
    ${DEL ? `<div class="confirm"><p>Usunąć wszystkie dane rodziny z chmury? Dane w telefonach zostają, ale urządzenia przestaną się synchronizować.</p><button class="primary danger" data-act="sy-del-ok">Tak, usuń z chmury</button><button class="ghost" data-act="sy-del-no">Anuluj</button></div>` : ''}
    <div class="row"><button class="ghost danger-t" data-act="sy-acc">🗑️ Usuń konto</button></div>
    ${DELACC ? `<div class="confirm"><p>${accText(m.role)}</p><button class="primary danger" data-act="sy-acc-ok">Tak, usuń konto</button><button class="ghost" data-act="sy-acc-no">Anuluj</button></div>` : ''}`;
  return `<details data-fold="sync" class="stack set-sub"><summary class="set-sub-h"><span aria-hidden="true">☁️</span>Synchronizacja (opcjonalnie)${on ? ' <small class="sy-on">włączona</small>' : ''}</summary>${msg}<div class="sy-jw">${joinQHtml(on)}</div>${body}</details>`;
}

/** treść potwierdzenia usunięcia konta – zależnie od roli */
const accText = (r: Role | null) => r === 'owner'
  ? 'Usunąć konto rodzica? Znikną: konto, wszystkie dane rodziny z chmury i połączenia innych urządzeń. Dane w telefonach zostają. Tego nie da się cofnąć.'
  : 'Usunąć konto tego urządzenia z chmury? Urządzenie odłączy się od rodziny, a dane na nim zostaną. Tego nie da się cofnąć.';
const val = (id: string) => ((document.getElementById(id) as HTMLInputElement | null)?.value || '').trim();
async function run(f: () => Promise<void>) {
  if (BUSY) return; BUSY = true; ERR = ''; C.renderSettings();
  try { await f(); } catch (e) { ERR = e instanceof SyncError ? e.message : 'Coś poszło nie tak – spróbuj ponownie.'; }
  finally { BUSY = false; C.renderSettings(); }
}
/** pierwsze połączenie: łączy dane z telefonu z chmurą (nic nie ginie) */
async function first() { MSG = 'Połączono – łączę dane z chmurą…'; C.renderSettings(); BUSY = false; await syncNow(); if (!CHOICE.length) MSG = MSG.startsWith('Pobrano') ? MSG : 'Synchronizacja włączona ✓'; }

export function syncAct(a: string, el: HTMLElement): boolean {
  if (PREVIEW) return false;
  if (!a.startsWith('sy-')) return false;
  MSG = '';
  switch (a) {
    case 'sy-login': case 'sy-signup': { EMAIL = val('sy-email'); const pw = (document.getElementById('sy-pass') as HTMLInputElement | null)?.value || '';
      if (!/^\S+@\S+\.\S+$/.test(EMAIL)) { ERR = 'Wpisz poprawny adres e-mail.'; C.renderSettings(); break; }
      if (pw.length < 8) { ERR = 'Hasło musi mieć co najmniej 8 znaków.'; C.renderSettings(); break; }
      run(async () => {
        if (a === 'sy-signup' && (await cloud.signUpPassword(EMAIL, pw)) === 'confirm') { STEP = 'confirm'; MSG = 'Konto założone ✓'; return; }
        if (a === 'sy-login') await cloud.signInPassword(EMAIL, pw);
        STEP = 'start'; if (!(await cloud.findFamily())) await cloud.createFamily(); await first();
      }); break; }
    case 'sy-forgot': { EMAIL = val('sy-email'); if (!/^\S+@\S+\.\S+$/.test(EMAIL)) { ERR = 'Wpisz najpierw swój e-mail.'; C.renderSettings(); break; }
      run(async () => { await cloud.recover(EMAIL, NATIVE ? WEB_URL : location.origin + location.pathname); STEP = 'reset'; }); break; }
    case 'sy-setpw': { const pw = (document.getElementById('sy-newpass') as HTMLInputElement | null)?.value || ''; if (pw.length < 8) { ERR = 'Hasło musi mieć co najmniej 8 znaków.'; C.renderSettings(); break; }
      run(async () => { await cloud.setPassword(pw); SETPW = false; MSG = 'Hasło zapisane ✓ – możesz nim logować się w aplikacji.'; }); break; }
    case 'sy-send': EMAIL = val('sy-email'); if (!/^\S+@\S+\.\S+$/.test(EMAIL)) { ERR = 'Wpisz poprawny adres e-mail.'; C.renderSettings(); break; }
      run(async () => { await cloud.sendLink(EMAIL, location.origin + location.pathname); STEP = 'sent'; MSG = 'Wysłano link ✓'; }); break;
    case 'sy-back': STEP = 'start'; ERR = ''; C.renderSettings(); break;
    case 'sy-join': { const code = val('sy-join'); if (code.length < 4) { ERR = 'Wpisz kod rodzinny.'; C.renderSettings(); break; }
      run(async () => { if (!cloud.session) await cloud.anonymous(); try { await cloud.joinFamily(code); } catch (e) { if (cloud.session?.anon && !cloud.meta.fam) cloud.signOutLocal(); throw e; } await first(); }); break; }
    case 'sy-now': syncNow(true); break;
    case 'sy-srv': try { cloud.setServer(val('sy-url'), val('sy-key')); ERR = ''; MSG = 'Zapisano własną bazę ✓ – teraz zaloguj się albo połącz kodem.'; } catch (e) { ERR = (e as Error).message; } C.renderSettings(); break;
    case 'sy-srv-reset': cloud.resetServer(); ERR = ''; MSG = 'Przywrócono domyślną bazę.'; C.renderSettings(); break;
    case 'sy-pick': syncNow(true, el.dataset.v as Prefer); break;
    case 'sy-inv': { const r = el.dataset.v as InviteRole; run(async () => { INVITE = { code: await cloud.makeInvite(r), role: r, until: Date.now() + 30 * 60_000 }; }); break; }
    case 'sy-inv-close': INVITE = null; C.renderSettings(); break;
    case 'sy-join-no': JOINQ = null; C.renderSettings(); break;
    case 'sy-join-link': { const j = JOINQ; if (!j) break;
      run(async () => {
        if (j.s && j.k && (j.s !== cloud.server.url || j.k !== cloud.server.key)) { cloud.signOutLocal(); cloud.setServer(j.s, j.k); }
        if (!cloud.session) await cloud.anonymous();
        try { await cloud.joinFamily(j.code); } catch (e) { if (cloud.session?.anon && !cloud.meta.fam) cloud.signOutLocal(); throw e; }
        JOINQ = null; await first();
      }); break; }
    case 'sy-out': run(async () => { await cloud.signOut(); INVITE = null; MSG = 'Wylogowano – dane zostały na tym urządzeniu.'; }); break;
    case 'sy-del': DEL = true; DELACC = false; C.renderSettings(); break;
    case 'sy-del-no': DEL = false; C.renderSettings(); break;
    case 'sy-del-ok': DEL = false; run(async () => { await cloud.deleteCloud(); INVITE = null; MSG = 'Dane usunięte z chmury. Na tym urządzeniu wszystko zostało.'; }); break;
    case 'sy-acc': DELACC = true; DEL = false; C.renderSettings(); break;
    case 'sy-acc-no': DELACC = false; C.renderSettings(); break;
    case 'sy-acc-ok': DELACC = false; run(async () => { await cloud.deleteAccount(); INVITE = null; MSG = 'Konto usunięte. Na tym urządzeniu wszystko zostało – aplikacja działa dalej bez synchronizacji.'; }); break;
  }
  return true;
}

/* ======================= React (V3): Synchronizacja ======================= */
function Server({ seq }: { seq: number }) {
  const sv = cloud.server;
  return <details className="sy-adv" open={sv.custom || undefined}><summary>{ui("⚙️ Własna baza danych (opcja dodatkowa)")}</summary>
    <p className="note-s">{ui("Domyślnie aplikacja łączy się z bazą twórcy aplikacji – każda rodzina widzi tylko swoje dane. Jeśli wolisz własną: załóż darmowy projekt na supabase.com, w SQL Editor uruchom")} <a href={REPO_SQL} target="_blank" rel="noopener">{ui("skrypt schema.sql")}</a>{ui(", włącz Allow anonymous sign-ins, w URL Configuration wpisz adres tej strony, a tu podaj adres projektu i klucz publishable.")}</p>
    <p className="note-s">{ui("Teraz:")} <b>{host(sv.url)}</b>{sv.custom ? ' (własna)' : ' (domyślna)'}</p>
    <label className="sy-l">{ui("Adres projektu")}<input key={'u' + seq} id="sy-url" inputMode="url" autoComplete="off" placeholder={ui("https://twoj-projekt.supabase.co")} defaultValue={sv.custom ? sv.url : ''} /></label>
    <label className="sy-l">{ui("Klucz publishable (nie secret!)")}<input key={'k' + seq} id="sy-key" autoComplete="off" placeholder="sb_publishable_…" defaultValue={sv.custom ? sv.key : ''} /></label>
    <div className="row"><button className="soft" data-act="sy-srv">{ui("Zapisz własną bazę")}</button>{sv.custom ? <button className="ghost" data-act="sy-srv-reset">{ui("Wróć do domyślnej")}</button> : null}</div></details>;
}
export function Sync({ seq }: { seq: number }) {
  if (PREVIEW) return <p className="set-desc">{ui("Podgląd V3 – tryb testowy: synchronizacja z chmurą jest wyłączona, dane zostają tylko w tej przeglądarce.")}</p>;
  const s = cloud.session, m = cloud.meta, on = !!s && !!m.fam;
  const msg = <>{ERR ? <p className="sy-err" role="alert">{ERR}</p> : null}{MSG && !ERR ? <p className="okmsg" role="status">{MSG}</p> : null}</>;
  let body: any;
  if (!on) body = <><p className="note">{tr("Opcjonalnie: te same postępy, fiszki i plan na iPhonie i w przeglądarce, a rodzina może podglądać wyniki. Dane dalej są w telefonie – chmura to wspólna kopia na serwerze w UE. Zdjęcia sprawdzianów nie trafiają do chmury.","Sync your progress, flashcards and schedule across iPhone and the web, and let your family view results. A copy is stored on an EU server. Photos of tests stay on your device.")}</p>
    <div className="sy-box"><b>{tr("Rodzic: konto rodzica","Parent account")}</b>
      <label className="sy-l">E-mail<input key={'e' + seq} id="sy-email" type="email" autoComplete="username" inputMode="email" autoCapitalize="none" defaultValue={EMAIL} placeholder={ui("rodzic@example.com")} /></label>
      <label className="sy-l">{tr("Hasło","Password")}<input key={'p' + seq} id="sy-pass" type="password" autoComplete="current-password" minLength={8} placeholder={tr("co najmniej 8 znaków","At least 8 characters")} /></label>
      <div className="row"><button className="primary" data-act="sy-login" disabled={BUSY}>{tr("Zaloguj","Sign in")}</button><button className="soft" data-act="sy-signup" disabled={BUSY}>{tr("Załóż konto","Create account")}</button></div>
      <p className="note-s"><button className="sy-link" data-act="sy-forgot">{tr("Nie pamiętam hasła / konto bez hasła","Forgotten your password or don’t have one?")}</button></p>
      {STEP === 'reset' ? <p className="note-s sy-info">{'📧 Wysłaliśmy e-mail na '}<b>{EMAIL}</b>{`. Kliknij w nim link – otworzy się strona KlasaUp w przeglądarce, gdzie ustawisz nowe hasło.${NATIVE ? ' Potem wróć do aplikacji i zaloguj się tym hasłem.' : ''}`}</p> : null}
      {STEP === 'confirm' ? <p className="note-s sy-info">{'📧 Wysłaliśmy e-mail na '}<b>{EMAIL}</b>{'. Kliknij w nim link potwierdzający (może otworzyć się w przeglądarce), a potem wróć tutaj i kliknij „Zaloguj”.'}</p> : null}
      {!NATIVE ? (STEP === 'sent' ? <p className="note-s sy-info">{'📧 Wysłano link na '}<b>{EMAIL}</b>{'. Otwórz e-mail '}<b>{ui("w tej przeglądarce")}</b>{' i kliknij link – wrócisz tu zalogowany.'}</p>
        : <p className="note-s">{tr('Bez hasła? ','No password? ')}<button className="sy-link" data-act="sy-send">{tr("Wyślij link logowania na e-mail","Email me a sign-in link")}</button></p>) : null}
    </div>
    <div className="sy-box"><b>{tr("Mam kod rodzinny","I have a family code")}</b><p className="note-s">{tr("Drugi rodzic, telefon dziecka albo podgląd – kod tworzy rodzic w swojej aplikacji. Kod QR zeskanuj po prostu aparatem. Bez e-maila.","A parent can create a code in the app for another parent, a child’s phone or read-only access. Scan it with the Camera app. No email required.")}</p>
      <label className="sy-l">{tr("Kod rodzinny","Family code")}<input key={'j' + seq} id="sy-join" autoCapitalize="characters" maxLength={12} placeholder={ui("np. K7PQ2MXA")} /></label>
      <button className="soft" data-act="sy-join" disabled={BUSY}>{tr("Połącz","Connect")}</button></div>
    <Server seq={seq} /></>;
  else body = <><p className="sy-st"><span className="sy-dot" aria-hidden="true" /><b>{ROLE[m.role || 'child']}</b></p>{s!.email ? <p className="note-s sy-acc">{`Konto: ${s!.email}`}</p> : null}<p className="note-s sy-acc">{`Baza: ${host(cloud.server.url)}${cloud.server.custom ? ' (własna)' : ''}`}</p>
    <p className="note-s">{`Ostatnia synchronizacja: ${when(m.last)}. ${m.role === 'viewer' ? 'Podgląd pobiera dane dziecka – zmiany na tym urządzeniu nie trafiają do chmury.' : 'Zmiany wysyłają się same po chwili, a nowe dane z innych urządzeń pobierają się przy otwarciu aplikacji.'}`}</p>
    {CHOICE.length ? <div className="sy-box sy-choice" role="alert"><b>{ui("Na tym urządzeniu i w chmurze są różne dane")}</b><p className="note-s">{`Różnią się: ${[...new Set(CHOICE.map(keyName))].join(', ')}. Fiszki i wyniki połączę automatycznie – nic z nich nie zginie. Które z pozostałych danych zostawić?`}</p>
      <div className="row"><button className="primary" data-act="sy-pick" data-v="remote">{ui("☁️ Z chmury (rodziny)")}</button><button className="soft" data-act="sy-pick" data-v="local">{ui("📱 Z tego urządzenia")}</button></div></div> : null}
    <div className="row"><button className="primary" data-act="sy-now" disabled={BUSY || !!CHOICE.length}>{ui("Synchronizuj teraz")}</button></div>
    {canInvite(m.role) ? <div className="sy-fw" dangerouslySetInnerHTML={{ __html: famHtml() }} /> : null}
    {s!.email && !s!.anon ? <details className="sy-adv" open={SETPW || undefined}><summary>{ui("🔑 Hasło do konta rodzica")}</summary>{SETPW ? <p className="sy-info note-s">{ui("Ustaw nowe hasło – potem zaloguj się nim w aplikacji na iPhonie.")}</p> : null}<p className="note-s">{ui("Hasłem zalogujesz się w aplikacji na iPhonie i w każdej przeglądarce – bez czekania na e-mail.")}</p>
      <label className="sy-l">{ui("Nowe hasło")}<input key={'np' + seq} id="sy-newpass" type="password" autoComplete="new-password" minLength={8} placeholder={tr("co najmniej 8 znaków","At least 8 characters")} /></label>
      <button className="soft" data-act="sy-setpw">{ui("Zapisz hasło")}</button></details> : null}
    <div className="row"><button className="ghost" data-act="sy-out">{ui("Wyloguj to urządzenie")}</button>{m.role === 'owner' ? <button className="ghost danger-t" data-act="sy-del">{ui("Usuń dane z chmury")}</button> : null}</div>
    {DEL ? <div className="confirm"><p>{ui("Usunąć wszystkie dane rodziny z chmury? Dane w telefonach zostają, ale urządzenia przestaną się synchronizować.")}</p><button className="primary danger" data-act="sy-del-ok">{ui("Tak, usuń z chmury")}</button><button className="ghost" data-act="sy-del-no">{tr("Anuluj","Cancel")}</button></div> : null}
    <div className="row"><button className="ghost danger-t" data-act="sy-acc">{ui("🗑️ Usuń konto")}</button></div>
    {DELACC ? <div className="confirm"><p>{accText(m.role)}</p><button className="primary danger" data-act="sy-acc-ok">{ui("Tak, usuń konto")}</button><button className="ghost" data-act="sy-acc-no">{tr("Anuluj","Cancel")}</button></div> : null}</>;
  return <details data-fold="sync" className="stack set-sub"><summary className="set-sub-h"><span aria-hidden="true">☁️</span>{tr("Synchronizacja (opcjonalnie)","Account sync (optional)")}{on ? <>{' '}<small className="sy-on">{tr("włączona","on")}</small></> : null}</summary>{msg}<div className="sy-jw" dangerouslySetInnerHTML={{ __html: joinQHtml(on) }} />{body}</details>;
}
