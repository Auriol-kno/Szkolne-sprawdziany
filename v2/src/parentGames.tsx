import { useRef, useState } from 'react';
import { cloud, isViewer, syncOn } from './syncUI';
import { kv } from './infra/storage';
import { archiveGame, games, previewGame, type Other } from './core/parentGames';
import { STORE_KEY } from './core/sync';
import { S } from './core/store';

export function ParentConfirm({ commit, label, cancel }: { commit: () => void; label: string; cancel: () => void }) {
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const email = useRef<HTMLInputElement | null>(null), pass = useRef<HTMLInputElement | null>(null);
  const pending = useRef(false);
  async function submit() {
    if (pending.current || !pass.current || !email.current) return;
    const field = pass.current;
    pending.current = true; setBusy(true); setMsg('');
    try {
      const result = cloud.verifyParent(email.current.value, field.value);
      field.value = '';
      if (!await result) throw Error();
      if (pass.current !== field || !field.isConnected) return;
      try { commit(); }
      catch { setMsg('Nie zapisano resetu. Sprawdź wolne miejsce i otwórz ponownie podgląd.'); }
    } catch { setMsg('Nie potwierdzono konta rodzica tej rodziny. Sprawdź dane i połączenie.'); }
    finally { pending.current = false; setBusy(false); }
  }
  return <div className="parent-confirm">
    {!syncOn() || isViewer() ? <p>Reset wymaga połączenia z rodziną i dostępu do zapisu. Sprawdź konto w Ustawieniach.</p> : <>
      <p>Potwierdź hasłem rodzica. Wymagany jest internet. Serwer konta: {cloud.server.url}</p>
      <label>E-mail rodzica<input ref={email} type="email" autoComplete="off" disabled={busy} defaultValue={cloud.session?.anon ? '' : cloud.session?.email || ''} /></label>
      <label>Hasło rodzica<input ref={pass} type="password" autoComplete="off" disabled={busy} /></label>
      <button type="button" className="primary" disabled={busy} onClick={submit}>{busy ? 'Sprawdzam…' : label}</button>
      <p role="alert">{msg}</p>
    </>}
    <button className="ghost" onClick={cancel}>Anuluj</button>
  </div>;
}

export function OtherGames() {
  const [state, set] = useState<{ game: Other; preview: ReturnType<typeof previewGame>; op: string } | null>(null);
  const [msg, message] = useState('');
  function open(game: Other) {
    set(null); message('');
    try { set({ game, preview: previewGame(kv, game), op: crypto.randomUUID() }); }
    catch { message('Nie można odczytać wyników. Zachowano zapis.'); }
  }
  function commit() {
    if (!state?.preview) return;
    const { game, preview, op } = state;
    if (preview.key === STORE_KEY && JSON.stringify(S.games) !== JSON.stringify(JSON.parse(preview.raw).games)) throw Error();
    if (!archiveGame(kv, game, preview, op)) throw Error();
    if (preview.key === STORE_KEY) Object.assign(S, preview.next);
    set(null); message(games[game] + ' – wyniki przeniesione do archiwum.');
  }
  return <section className="gr-card"><h3>Reset pozostałych gier</h3>
    <p>Wybierz grę, aby zobaczyć skutki. Archiwum przechowuje 30 ostatnich resetów tych gier.</p>
    <div className="gr-chips">{(Object.keys(games) as Other[]).map(g => <button className="soft" key={g} onClick={() => open(g)}>{games[g]}</button>)}</div>
    <p role="status">{msg}</p>
    {state && <div><h4>{games[state.game]}</h4>{state.preview ? <><p>{state.preview.text}</p>
      <ParentConfirm key={state.op} label="Zarchiwizuj i wyzeruj wyniki" cancel={() => set(null)} commit={commit} /></> : <p>Brak wyników do wyzerowania.</p>}</div>}
  </section>;
}
