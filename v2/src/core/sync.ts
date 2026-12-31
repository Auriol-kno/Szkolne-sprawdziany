import { MemoryKV } from '../infra/storage';
import { FLAGAMI_KEY, FLAGAMI_DRAFT, FLAGAMI_SCORES, FLAGAMI_CONFIG, mergeFlagami, mergeScores, mergeConfig } from './flagami';
/* Opcjonalna synchronizacja przez Supabase (web + iPhone, rodzina).
   Dane dalej żyją w localStorage – baza to tylko wspólna kopia jednej rodziny (wiersz app_state).
   Łączenie: klucz zmieniony tylko po jednej stronie → ta strona wygrywa; po obu → fiszki i wyniki łączone
   mądrze (nowsza ocena karty, suma sesji), pozostałe ustawienia – wygrywa to urządzenie, które synchronizuje.
   Bez bibliotek: REST (PostgREST) i Auth (GoTrue) przez fetch. */

export const SB_URL = 'https://eoqpnqwhwafzanrhorib.supabase.co';
export const SB_KEY = 'sb_publishable_zEelm_NcRFHaRAgDKFMB0g_58YZElNl';

const PREFIX = 'sprawdziany-';
const LEGACY = ['lid4-v1', 'hist4-v1', 'prz4-v1', 'ang4-v1', 'school-tests-v1', 'subj-order-v1', 'subj-order-v2', 'kontakt-v1'];
/** klucze tylko dla tego urządzenia – nie wędrują do chmury */
const LOCAL_ONLY = new Set(['sprawdziany-backup-prev', 'sprawdziany-draft', 'sprawdziany-look-ident-v1', 'sprawdziany-last-backup', 'sprawdziany-migrated-legacy', FLAGAMI_DRAFT]);
export const AUTH_KEY = 'klasaup-sync-auth';
/** własny projekt Supabase (inna rodzina): { url, key } – gdy brak, domyślny projekt aplikacji */
export const SERVER_KEY = 'klasaup-sync-server';
export const META_KEY = 'klasaup-sync-meta';
export const MEM_KEY = 'sprawdziany-memory-v2';
export const STORE_KEY = 'sprawdziany-v2';

export type Role = 'owner' | 'parent' | 'child' | 'viewer';
export type InviteRole = 'parent' | 'child' | 'viewer';
export interface KV { getItem(k: string): string | null; setItem(k: string, v: string): void; removeItem(k: string): void; key(i: number): string | null; readonly length: number }
export interface Session { access: string; refresh: string; exp: number; user: string; email: string | null; anon: boolean }
export interface Meta { fam: string | null; role: Role | null; base: Record<string, string>; last: number; rev: number }
export interface Remote { data: { keys: Record<string, { v: string; t: number }> }; rev: number }

export const tracked = (k: string) => !LOCAL_ONLY.has(k) && (k.startsWith(PREFIX) || LEGACY.includes(k));
/** krótki odcisk wartości (FNV-1a) – do wykrywania zmian od ostatniej synchronizacji */
export function hash(s: string | null | undefined): string {
  if (s == null) return '';
  let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(36) + ':' + s.length;
}

/* ---------- łączenie danych z dwóch urządzeń ---------- */
const byId = <T>(a: T[], id: (x: T) => string) => new Map(a.map(x => [id(x), x]));
/** fiszki: karty – nowsza ocena wygrywa; notatki – suma; dziennik – suma bez powtórzeń; dni i liczniki – większa wartość */
export function mergeMem(a: any, b: any): any {
  if (!a) return b; if (!b) return a;
  const del = [...new Set([...(a.del || []), ...(b.del || [])])];
  const notes = byId<any>(a.notes || [], n => n.id); for (const n of b.notes || []) if (!notes.has(n.id)) notes.set(n.id, n);
  const cards = byId<any>(a.cards || [], c => c.id);
  for (const c of b.cards || []) { const o = cards.get(c.id); if (!o || (c.f?.last || 0) > (o.f?.last || 0) || ((c.f?.last || 0) === (o.f?.last || 0) && (c.f?.reps || 0) > (o.f?.reps || 0))) cards.set(c.id, c); }
  for (const id of [...notes.keys()]) if (del.includes(id)) notes.delete(id);
  const cardList = [...cards.values()].filter(c => notes.has(c.note));
  const seen = new Set<string>(); const log = [...(a.log || []), ...(b.log || [])].filter(e => { const k = e.t + '|' + e.c; if (seen.has(k)) return false; seen.add(k); return true; }).sort((x, y) => x.t - y.t).slice(-4000);
  const days: Record<string, any> = { ...(b.days || {}) };
  for (const [d, s] of Object.entries<any>(a.days || {})) { const o = days[d]; days[d] = !o ? s : { n: Math.max(s.n, o.n), ok: Math.max(s.ok, o.ok), nw: Math.max(s.nw, o.nw), xp: Math.max(s.xp, o.xp), ms: Math.max(s.ms, o.ms), subj: [...new Set([...(s.subj || []), ...(o.subj || [])])] }; }
  const ach: Record<string, number> = { ...(b.ach || {}) }; for (const [k, t] of Object.entries<number>(a.ach || {})) ach[k] = ach[k] ? Math.min(ach[k], t) : t;
  const cnt: Record<string, number> = { ...(b.cnt || {}) }; for (const [k, n] of Object.entries<number>(a.cnt || {})) cnt[k] = Math.max(cnt[k] || 0, n);
  return { ...b, ...a, notes: [...notes.values()], cards: cardList, log, days, ach, cnt, del, xp: Math.max(a.xp || 0, b.xp || 0), starter: Math.max(a.starter || 0, b.starter || 0), set: a.set || b.set };
}
/** wyniki ćwiczeń: sesje – suma; umiejętności – ta z większą liczbą prób; gry i sprawdziany – lepszy wynik */
export function mergeStore(a: any, b: any): any {
  if (!a) return b; if (!b) return a;
  const seen = new Set<string>(); const sessions = [...(a.sessions || []), ...(b.sessions || [])].filter(s => { const k = s.d + '|' + s.label; if (seen.has(k)) return false; seen.add(k); return true; }).sort((x, y) => y.d - x.d);
  const skills: Record<string, any> = { ...(b.skills || {}) }; for (const [k, s] of Object.entries<any>(a.skills || {})) if (!skills[k] || (s.n || 0) >= (skills[k].n || 0)) skills[k] = s;
  const school: Record<string, number> = { ...(b.school || {}) }; for (const [k, v] of Object.entries<number>(a.school || {})) school[k] = Math.max(school[k] ?? -1, v);
  const games: Record<string, any> = { ...(b.games || {}) };
  for (const [k, g] of Object.entries<any>(a.games || {})) { const o = games[k]; games[k] = !o ? g : { plays: Math.max(g.plays, o.plays), best: Math.max(g.best, o.best), last: (g.d || 0) >= (o.d || 0) ? g.last : o.last, d: Math.max(g.d || 0, o.d || 0), ...(g.sum != null || o.sum != null ? { sum: Math.max(g.sum ?? g.best, o.sum ?? o.best) } : {}) }; }
  // Wynik sprzed resetu nie może wrócić przy konflikcie dwóch urządzeń.
  const gameResets: Record<string, number> = {};
  for (const k of new Set([...Object.keys(a.gameResets || {}), ...Object.keys(b.gameResets || {})])) {
    const at = gameResets[k] = Math.max(a.gameResets?.[k] || 0, b.gameResets?.[k] || 0);
    const left = a.gameResets?.[k] === at, right = b.gameResets?.[k] === at;
    if (left && right) continue;
    const fresh = (left ? a : b).games?.[k];
    if (fresh) games[k] = fresh; else delete games[k];
  }
  return { ...b, ...a, ...(Object.keys(gameResets).length ? { gameResets } : {}), sessions, skills, school, games, days: [...new Set([...(a.days || []), ...(b.days || [])])].sort() };
}
export const mergeable = (k: string) => k === MEM_KEY || k === STORE_KEY || k === FLAGAMI_KEY || k === FLAGAMI_SCORES || k === FLAGAMI_CONFIG;
export function mergeValue(k: string, local: string, remote: string): string {
  try {
    if (k === MEM_KEY) return JSON.stringify(mergeMem(JSON.parse(local), JSON.parse(remote)));
    if (k === FLAGAMI_KEY) return JSON.stringify(mergeFlagami(JSON.parse(local), JSON.parse(remote)));
    if (k === FLAGAMI_CONFIG) return JSON.stringify(mergeConfig(JSON.parse(local), JSON.parse(remote)));
    if (k === FLAGAMI_SCORES) return JSON.stringify(mergeScores(JSON.parse(local), JSON.parse(remote)));
    if (k === STORE_KEY) return JSON.stringify(mergeStore(JSON.parse(local), JSON.parse(remote)));
  } catch { /* uszkodzone dane – wygrywa to urządzenie */ }
  return local;
}

/** jeden krok łączenia: co zapisać lokalnie i co wysłać do chmury */
/** prefer: przy pierwszym połączeniu urządzenia – czyje dane zostają, gdy różnią się po obu stronach (poza fiszkami i wynikami, które się łączą) */
export type Prefer = 'local' | 'remote';
export function reconcile(store: KV, meta: Meta, remote: Remote['data'], role: Role, now = Date.now(), prefer?: Prefer): { local: Record<string, string | null>; out: Remote['data']; pushed: boolean; pulled: string[]; conflicts: string[] } {
  const localKeys: string[] = []; for (let i = 0; i < store.length; i++) { const k = store.key(i)!; if (tracked(k)) localKeys.push(k); }
  const rk = remote?.keys || {};
  const keys = [...new Set([...localKeys, ...Object.keys(rk)])].filter(tracked);
  const outKeys: Record<string, { v: string; t: number }> = { ...rk };
  const local: Record<string, string | null> = {}; const pulled: string[] = []; const conflicts: string[] = []; let pushed = false;
  for (const k of keys) {
    const lv = store.getItem(k), rv = rk[k]?.v ?? null, base = meta.base[k] ?? '';
    const lh = hash(lv), rh = hash(rv);
    if (lh === rh) continue;
    const lChanged = lh !== base, rChanged = rh !== base;
    if (role === 'viewer' || (!lChanged && rChanged)) { local[k] = rv; pulled.push(k); continue; }
    if (lChanged && !rChanged) { if (lv == null) delete outKeys[k]; else outKeys[k] = { v: lv, t: now }; pushed = true; continue; }
    // zmiana po obu stronach
    if (lv == null || rv == null) { const keep = lv ?? rv; if (keep == null) { delete outKeys[k]; } else { outKeys[k] = { v: keep, t: now }; if (lv == null) { local[k] = keep; pulled.push(k); } } pushed = true; continue; }
    if (!(k in meta.base) && !mergeable(k)) {
      // pierwsze spotkanie tego klucza na tym urządzeniu: nie zgadujemy – pyta użytkownik
      if (!prefer) { conflicts.push(k); continue; }
      if (prefer === 'remote') { local[k] = rv; pulled.push(k); continue; }
      outKeys[k] = { v: lv, t: now }; pushed = true; continue;
    }
    const mv = mergeValue(k, lv, rv);
    if (mv !== lv) { local[k] = mv; pulled.push(k); }
    outKeys[k] = { v: mv, t: now }; pushed = true;
  }
  return { local, out: { keys: outKeys }, pushed: role !== 'viewer' && pushed, pulled, conflicts };
}

/* ---------- Supabase: logowanie i dane ---------- */
export type Fetch = (url: string, init?: any) => Promise<{ ok: boolean; status: number; json(): Promise<any>; text(): Promise<string> }>;
export class SyncError extends Error {}
/** komunikaty Supabase po polsku (najczęstsze) */
export function plError(raw: string, st = 0): string {
  const m = raw.toLowerCase();
  if (m.includes('email rate limit') || m.includes('over_email_send_rate_limit') || (st === 429 && m.includes('email'))) return 'Wysłano za dużo e-maili w krótkim czasie – darmowa poczta Supabase pozwala tylko na kilka na godzinę. Spróbuj za około godzinę albo połącz to urządzenie kodem rodzinnym.';
  if (m.includes('rate limit') || st === 429) return 'Za dużo prób w krótkim czasie – spróbuj za kilka minut.';
  if (m.includes('anonymous sign-ins are disabled')) return 'W Supabase wyłączone jest logowanie anonimowe: Authentication → Sign In / Providers → Allow anonymous sign-ins.';
  if (m.includes('signups not allowed') || m.includes('signup is disabled')) return 'W Supabase wyłączone są nowe konta: Authentication → Sign In / Providers → Allow new users to sign up.';
  if (m.includes('invalid login credentials')) return 'Zły e-mail albo hasło.';
  if (m.includes('email not confirmed')) return 'Najpierw potwierdź adres – kliknij link w e-mailu od Supabase, a potem wróć tutaj i kliknij „Zaloguj”.';
  if (m.includes('already registered') || m.includes('already exists')) return 'To konto już istnieje – wpisz hasło i kliknij „Zaloguj”.';
  if (m.includes('password') && (m.includes('at least') || m.includes('weak') || m.includes('short'))) return 'Hasło jest za słabe – użyj co najmniej 8 znaków.';
  if (m.includes('same_password') || m.includes('different from the old')) return 'To hasło jest już ustawione.';
  if (m.includes('invalid') && m.includes('email')) return 'Nieprawidłowy adres e-mail.';
  if (m.includes('klasaup_too_big')) return 'Za dużo danych do synchronizacji (najczęściej obrazki w fiszkach) – usuń część fiszek z obrazkiem i spróbuj ponownie. Na tym urządzeniu nic nie zginęło.';
  if (m.includes('delete_my_account') && (m.includes('could not find') || m.includes('pgrst202') || st === 404)) return 'Ta baza nie umie jeszcze usuwać kont – właściciel bazy musi uruchomić nowy skrypt schema.sql w Supabase.';
  if (m.includes('zła rola') || m.includes('family_invites_role_check') || m.includes('family_members_role_check')) return 'Ta baza nie zna jeszcze roli „drugi rodzic” – właściciel bazy musi uruchomić nowy skrypt schema.sql w Supabase (SQL Editor). Telefon dziecka i podgląd działają bez zmian.';
  if (m.includes('jwt') && m.includes('expired')) return 'Sesja wygasła – zaloguj się ponownie.';
  return raw;
}
const msg = (d: any, st: number) => plError(String(d?.msg || d?.message || d?.error_description || d?.error || `błąd ${st}`), st);

export const validServer = (url: string, key: string) => /^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)+\/?$/i.test(url.trim()) && /^(sb_publishable_[\w-]{10,}|eyJ[\w-]+\.[\w-]+\.[\w-]+)$/.test(key.trim());
export class Cloud {
  constructor(private store: KV, private f: Fetch, private fixed?: { url: string; key: string }) {}
  /** serwer: stały (testy), własny z ustawień albo domyślny */
  get server(): { url: string; key: string; custom: boolean } {
    if (this.fixed) return { ...this.fixed, custom: false };
    try { const c = JSON.parse(this.store.getItem(SERVER_KEY) || 'null'); if (c?.url && c?.key) return { url: String(c.url).replace(/\/+$/, ''), key: c.key, custom: true }; } catch { /* */ }
    return { url: SB_URL, key: SB_KEY, custom: false };
  }
  setServer(url: string, key: string) { if (!validServer(url, key)) throw new SyncError('Sprawdź adres projektu (https://…supabase.co) i klucz publishable.'); this.store.setItem(SERVER_KEY, JSON.stringify({ url: url.trim().replace(/\/+$/, ''), key: key.trim() })); }
  resetServer() { this.store.removeItem(SERVER_KEY); }
  get session(): Session | null { try { return JSON.parse(this.store.getItem(AUTH_KEY) || 'null'); } catch { return null; } }
  set session(s: Session | null) { if (s) this.store.setItem(AUTH_KEY, JSON.stringify(s)); else this.store.removeItem(AUTH_KEY); }
  get meta(): Meta { try { return Object.assign({ fam: null, role: null, base: {}, last: 0, rev: 0 }, JSON.parse(this.store.getItem(META_KEY) || '{}')); } catch { return { fam: null, role: null, base: {}, last: 0, rev: 0 }; } }
  set meta(m: Meta) { this.store.setItem(META_KEY, JSON.stringify(m)); }

  private async req(path: string, init: { method?: string; body?: unknown; auth?: boolean; headers?: Record<string, string> } = {}): Promise<any> {
    const sv = this.server;
    const h: Record<string, string> = { apikey: sv.key, 'Content-Type': 'application/json', ...(init.headers || {}) };
    if (init.auth !== false) { const s = await this.fresh(); h.Authorization = 'Bearer ' + s.access; }
    let r; try { r = await this.f(sv.url + path, { method: init.method || 'GET', headers: h, body: init.body === undefined ? undefined : JSON.stringify(init.body) }); }
    catch { throw new SyncError('Brak połączenia z internetem.'); }
    const t = await r.text(); let d: any = null; try { d = t ? JSON.parse(t) : null; } catch { d = t; }
    if (!r.ok) throw new SyncError(msg(d, r.status));
    return d;
  }
  private take(d: any): Session {
    const s: Session = { access: d.access_token, refresh: d.refresh_token, exp: Date.now() + (d.expires_in || 3600) * 1000 - 60_000, user: d.user?.id, email: d.user?.email || null, anon: !!d.user?.is_anonymous };
    if (!s.access || !s.user) throw new SyncError('Logowanie nie powiodło się.');
    this.session = s; return s;
  }
  private async fresh(): Promise<Session> {
    const s = this.session; if (!s) throw new SyncError('Nie zalogowano.');
    if (Date.now() < s.exp) return s;
    return this.take(await this.req('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: s.refresh }, auth: false }));
  }
  /** konto rodzica: e-mail + hasło – działa w aplikacji iOS i w przeglądarce, bez wysyłania e-maili przy logowaniu */
  async signInPassword(email: string, password: string) { return this.take(await this.req('/auth/v1/token?grant_type=password', { method: 'POST', body: { email: email.trim(), password }, auth: false })); }
  /** Jednorazowe potwierdzenie. Tokeny rodzica nigdy nie trafiają do pamięci urządzenia. */
  async verifyParent(email: string, password: string) {
    const { fam, role } = this.meta, user = this.session?.user, sv = this.server;
    if (!fam || !user || !role || role === 'viewer' || !email.trim() || !password || !validServer(sv.url, sv.key)) return false;
    const auth = new Cloud(new MemoryKV(), this.f, sv);
    const parent = await auth.signInPassword(email, password);
    if (parent.anon || !parent.email || parent.email.toLowerCase() !== email.trim().toLowerCase()) return false;
    const confirmed = await auth.myRole(fam);
    if (confirmed !== 'owner' && confirmed !== 'parent') return false;
    if (this.server.url !== sv.url || this.meta.fam !== fam || this.session?.user !== user) return false;
    const device = await this.myRole(fam);
    return ['owner','parent','child'].includes(device) && this.meta.fam === fam && this.meta.role === role
      && this.session?.user === user && this.server.url === sv.url;
  }
  /** nowe konto; 'confirm' = Supabase wymaga potwierdzenia adresu (link w e-mailu), potem logowanie hasłem */
  async signUpPassword(email: string, password: string): Promise<'ok' | 'confirm'> {
    const d = await this.req('/auth/v1/signup', { method: 'POST', body: { email: email.trim(), password }, auth: false });
    if (d?.access_token) { this.take(d); return 'ok'; }
    // Supabase nie zdradza, że adres jest zajęty: zwraca „pustego” użytkownika bez tożsamości i nie wysyła e-maila
    const ids = d?.identities ?? d?.user?.identities; if (Array.isArray(ids) && ids.length === 0) throw new SyncError('To konto już istnieje. Wpisz hasło i kliknij „Zaloguj”, a jeśli konto nie ma jeszcze hasła – kliknij „Nie pamiętam hasła”.');
    return 'confirm';
  }
  /** e-mail z linkiem do ustawienia hasła (otwiera stronę aplikacji w przeglądarce, zalogowaną) */
  recover(email: string, redirect: string) { return this.req('/auth/v1/recover?redirect_to=' + encodeURIComponent(redirect), { method: 'POST', body: { email: email.trim() }, auth: false }); }
  /** zalogowany rodzic ustawia/zmienia hasło (np. konto założone linkiem) */
  async setPassword(password: string) { await this.req('/auth/v1/user', { method: 'PUT', body: { password } }); }
  /** link logowania na e-mail (domyślny szablon Supabase) – po kliknięciu wraca na `redirect` z sesją w adresie (#access_token=…) */
  sendLink(email: string, redirect: string) { return this.req('/auth/v1/otp?redirect_to=' + encodeURIComponent(redirect), { method: 'POST', body: { email: email.trim(), create_user: true }, auth: false }); }
  /** odczyt sesji z adresu po kliknięciu linku; true = zalogowano */
  fromHash(hash: string): boolean {
    const q = new URLSearchParams(hash.replace(/^#/, '')); const access = q.get('access_token'), refresh = q.get('refresh_token');
    if (!access || !refresh) return false;
    let p: any = {}; try { const b = access.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); p = JSON.parse(decodeURIComponent(escape(atob(b + '='.repeat((4 - b.length % 4) % 4))))); } catch { return false; }
    if (!p.sub) return false;
    this.session = { access, refresh, exp: Date.now() + (+(q.get('expires_in') || 3600)) * 1000 - 60_000, user: p.sub, email: p.email || null, anon: !!p.is_anonymous };
    return true;
  }
  /** kod logowania na e-mail (wymaga własnego szablonu z {{ .Token }}) */
  sendCode(email: string) { return this.req('/auth/v1/otp', { method: 'POST', body: { email: email.trim(), create_user: true }, auth: false }); }
  async verifyCode(email: string, code: string) { return this.take(await this.req('/auth/v1/verify', { method: 'POST', body: { type: 'email', email: email.trim(), token: code.replace(/\s/g, '') }, auth: false })); }
  /** urządzenie bez e-maila (dziecko, podgląd) – konto anonimowe, potem kod rodzinny */
  async anonymous() { return this.take(await this.req('/auth/v1/signup', { method: 'POST', body: { data: {} }, auth: false })); }
  async createFamily(): Promise<string> { const fam = await this.req('/rest/v1/rpc/create_family', { method: 'POST', body: { p_name: 'Rodzina' } }); const m = this.meta; this.meta = { ...m, fam, role: 'owner' }; return fam; }
  async joinFamily(code: string): Promise<void> {
    const fam = await this.req('/rest/v1/rpc/join_family', { method: 'POST', body: { p_code: code.trim().toUpperCase() } });
    const role = await this.myRole(fam); this.meta = { ...this.meta, fam, role, base: {}, rev: 0 };
  }
  async myRole(fam: string): Promise<Role> {
    const s = await this.fresh(); const r = await this.req(`/rest/v1/family_members?select=role&family_id=eq.${fam}&user_id=eq.${s.user}`);
    if (!r?.[0]) throw new SyncError('To urządzenie nie należy już do rodziny.'); return r[0].role;
  }
  async findFamily(): Promise<string | null> {
    const s = await this.fresh(); const r = await this.req(`/rest/v1/family_members?select=family_id,role&user_id=eq.${s.user}&order=created_at.asc`);
    if (!r?.length) return null; const own = r.find((x: any) => x.role === 'owner') || r.find((x: any) => x.role === 'parent') || r[0];
    this.meta = { ...this.meta, fam: own.family_id, role: own.role }; return own.family_id;
  }
  makeInvite(role: InviteRole): Promise<string> { return this.req('/rest/v1/rpc/make_invite', { method: 'POST', body: { p_role: role } }); }
  members(): Promise<{ role: Role; label: string | null; user_id: string }[]> { return this.req(`/rest/v1/family_members?select=role,label,user_id&family_id=eq.${this.meta.fam}&order=created_at.asc`); }
  async deleteCloud(): Promise<void> { await this.req('/rest/v1/rpc/delete_family', { method: 'POST', body: { p_family: this.meta.fam } }); this.signOutLocal(); }
  /** usuwa konto z chmury (rodzic – razem z danymi rodziny); dane na urządzeniu zostają */
  async deleteAccount(): Promise<void> { await this.req('/rest/v1/rpc/delete_my_account', { method: 'POST', body: {} }); this.signOutLocal(); }
  async signOut(): Promise<void> { try { await this.req('/auth/v1/logout', { method: 'POST' }); } catch { /* i tak wylogowujemy lokalnie */ } this.signOutLocal(); }
  signOutLocal() { this.session = null; this.store.removeItem(META_KEY); }

  /** pełna synchronizacja; zwraca klucze pobrane z chmury (gdy niepuste – aplikacja przeładowuje dane) */
  async sync(now = Date.now(), prefer?: Prefer): Promise<{ pulled: string[]; pushed: boolean; conflicts: string[] }> {
    const m0 = this.meta; if (!m0.fam) throw new SyncError('Brak rodziny.');
    const role = await this.myRole(m0.fam);
    for (let attempt = 0; attempt < 4; attempt++) {
      const meta = this.meta;
      const rows = await this.req(`/rest/v1/app_state?select=data,rev&family_id=eq.${meta.fam}`);
      if (!rows?.[0]) throw new SyncError('Brak danych rodziny w chmurze.');
      const remote: Remote = { data: rows[0].data && rows[0].data.keys ? rows[0].data : { keys: {} }, rev: rows[0].rev };
      const r = reconcile(this.store, meta, remote.data, role, now, prefer);
      if (r.conflicts.length) return { pulled: [], pushed: false, conflicts: r.conflicts };
      if (r.pushed) {
        const upd = await this.req(`/rest/v1/app_state?family_id=eq.${meta.fam}&rev=eq.${remote.rev}`, { method: 'PATCH', body: { data: r.out, rev: remote.rev + 1, updated_at: new Date(now).toISOString() }, headers: { Prefer: 'return=representation' } });
        if (!upd?.length) continue; // ktoś zapisał w międzyczasie – jeszcze raz z nowszymi danymi
        remote.rev++; remote.data = r.out;
      }
      for (const [k, v] of Object.entries(r.local)) { if (v == null) this.store.removeItem(k); else this.store.setItem(k, v); }
      const base: Record<string, string> = {}; for (const [k, e] of Object.entries((r.pushed ? r.out : remote.data).keys)) base[k] = hash(e.v);
      this.meta = { ...meta, role, base, last: now, rev: remote.rev };
      return { pulled: r.pulled, pushed: r.pushed, conflicts: [] };
    }
    throw new SyncError('Dane zmieniały się zbyt szybko – spróbuj za chwilę.');
  }
}
