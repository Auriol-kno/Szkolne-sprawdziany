import type { Fetch } from '../src/core/sync';

/** udawany Supabase: Auth + PostgREST + funkcje z supabase/schema.sql (z regułami ról) */
export function fakeSupabase(opts: { confirm?: boolean } = {}) {
  const pw = new Map<string, string>(); const confirmed = new Set<string>();
  let uid = 0; const users = new Map<string, { id: string; email: string | null; anon: boolean }>();
  const tokens = new Map<string, string>(); // access → user id
  const deleted = new Set<string>(); // usunięte konta
  const fams = new Map<string, { state: any; rev: number; members: Map<string, string> }>();
  const invites = new Map<string, { fam: string; role: string; used: boolean }>();
  let fid = 0, inv = 0; const sent = new Map<string, string>();
  const b64 = (o: unknown) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const issue = (u: { id: string; email: string | null; anon: boolean }) => { const a = b64({ alg: 'HS256' }) + '.' + b64({ sub: u.id, email: u.email, is_anonymous: u.anon, n: Math.random() }) + '.sig'; tokens.set(a, u.id); return { access_token: a, refresh_token: 'r' + a, expires_in: 3600, user: { id: u.id, email: u.email, is_anonymous: u.anon } }; };
  const res = (status: number, body: unknown) => ({ ok: status < 300, status, json: async () => body, text: async () => body == null ? '' : JSON.stringify(body) });
  const f: Fetch = async (url, init = {}) => {
    const u = new URL(url); const p = u.pathname; const body = init.body ? JSON.parse(init.body) : {};
    const tw = tokens.get((init.headers?.Authorization || '').replace('Bearer ', '')); const who = tw && !deleted.has(tw) ? tw : undefined;
    if (p === '/auth/v1/otp') { sent.set(body.email, '123456'); return res(200, {}); }
    if (p === '/auth/v1/verify') { if (sent.get(body.email) !== body.token) return res(403, { msg: 'Kod nieprawidłowy' }); let x = [...users.values()].find(v => v.email === body.email); if (!x) { x = { id: 'u' + ++uid, email: body.email, anon: false }; users.set(x.id, x); } return res(200, issue(x)); }
    if (p === '/auth/v1/token' && u.searchParams.get('grant_type') === 'password') { const x = [...users.values()].find(v => v.email === body.email); if (!x || pw.get(x.id) !== body.password) return res(400, { error_description: 'Invalid login credentials' }); if (!confirmed.has(x.id)) return res(400, { msg: 'Email not confirmed' }); return res(200, issue(x)); }
    if (p === '/auth/v1/signup' && body.email) { if ([...users.values()].some(v => v.email === body.email)) return res(200, { id: 'fake', email: body.email, identities: [] }); if (String(body.password || '').length < 8) return res(422, { msg: 'Password should be at least 8 characters.' }); const x = { id: 'u' + ++uid, email: body.email, anon: false }; users.set(x.id, x); pw.set(x.id, body.password); if (opts.confirm) return res(200, { id: x.id, email: x.email }); confirmed.add(x.id); return res(200, issue(x)); }
    if (p === '/auth/v1/user' && init.method === 'PUT') { const w = tokens.get((init.headers?.Authorization || '').replace('Bearer ', '')); if (!w) return res(401, {}); pw.set(w, body.password); confirmed.add(w); return res(200, { id: w }); }
    if (p === '/auth/v1/signup') { const x = { id: 'u' + ++uid, email: null, anon: true }; users.set(x.id, x); return res(200, issue(x)); }
    if (p === '/auth/v1/recover') return res(200, {});
    if (p === '/auth/v1/logout') return res(204, null);
    if (!who) return res(401, { message: 'JWT' });
    const roleIn = (fam: string) => fams.get(fam)?.members.get(who);
    if (p === '/rest/v1/rpc/create_family') { for (const [id, fm] of fams) if (fm.members.get(who) === 'owner') return res(200, id); const id = 'f' + ++fid; fams.set(id, { state: { keys: {} }, rev: 0, members: new Map([[who, 'owner']]) }); return res(200, id); }
    if (p === '/rest/v1/rpc/make_invite') { if (!['parent', 'child', 'viewer'].includes(body.p_role)) return res(400, { message: 'Zła rola' }); const own = [...fams].find(([, fm]) => fm.members.get(who) === 'owner') || [...fams].find(([, fm]) => fm.members.get(who) === 'parent'); if (!own) return res(400, { message: 'Tylko rodzic' }); const c = 'KOD' + String(++inv).padStart(5, '0'); invites.set(c, { fam: own[0], role: body.p_role, used: false }); return res(200, c); }
    if (p === '/rest/v1/rpc/join_family') { const i = invites.get(body.p_code); if (!i || i.used) return res(400, { message: 'Kod jest nieprawidłowy albo wygasł' }); i.used = true; fams.get(i.fam)!.members.set(who, i.role); return res(200, i.fam); }
    if (p === '/rest/v1/rpc/delete_my_account') { if (!who) return res(401, { message: 'Nie zalogowano' }); for (const [id, fm] of [...fams]) { if (fm.members.get(who) === 'owner') fams.delete(id); else fm.members.delete(who); } deleted.add(who); users.delete(who); return res(204, null); }
    if (p === '/rest/v1/rpc/delete_family') { if (roleIn(body.p_family) !== 'owner') return res(400, { message: 'Tylko rodzic' }); fams.delete(body.p_family); return res(204, null); }
    const q = (k: string) => (u.searchParams.get(k) || '').replace(/^eq\./, '');
    if (p === '/rest/v1/family_members') { if (q('family_id')) { const r = roleIn(q('family_id')); return res(200, r ? [{ role: r }] : []); } return res(200, [...fams].filter(([, fm]) => fm.members.has(who)).map(([id, fm]) => ({ family_id: id, role: fm.members.get(who) }))); }
    if (p === '/rest/v1/app_state') {
      const fam = q('family_id'), fm = fams.get(fam), r = roleIn(fam); if (!fm || !r) return res(200, []);
      if ((init.method || 'GET') === 'GET') return res(200, [{ data: fm.state, rev: fm.rev }]);
      if (init.method === 'PATCH') { if (r === 'viewer' || String(fm.rev) !== q('rev')) return res(200, []); fm.state = body.data; fm.rev = body.rev; return res(200, [{ rev: fm.rev }]); }
    }
    return res(404, { message: 'brak ' + p });
  };
  /** to, co Supabase dopisuje do adresu po kliknięciu linku z e-maila */
  const confirm = (email: string) => { const x = [...users.values()].find(v => v.email === email); if (x) confirmed.add(x.id); };
  const magic = (email: string) => { let x = [...users.values()].find(v => v.email === email); if (!x) { x = { id: 'u' + ++uid, email, anon: false }; users.set(x.id, x); } const t = issue(x); return `#access_token=${t.access_token}&expires_in=3600&refresh_token=${t.refresh_token}&token_type=bearer&type=magiclink`; };
  return { f, fams, magic, confirm, users };
}

