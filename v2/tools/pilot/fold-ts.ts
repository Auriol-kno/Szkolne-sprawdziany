const KEY = 'lvl4-fold-open';
function fold(id: string, title: string, body: string) {
  let open = false; try { open = !!JSON.parse(sessionStorage.getItem(KEY) || '{}')[id]; } catch { /* */ }
  return `<details data-fold="${id}"${open ? ' open' : ''}><summary>${title}</summary>${body}</details>`;
}
const el = document.getElementById('pilot')!; el.innerHTML = fold('p', 'Sekcja', 'treść');
el.addEventListener('toggle', e => { const d = e.target as HTMLDetailsElement; try { const m = JSON.parse(sessionStorage.getItem(KEY) || '{}'); m[d.dataset.fold!] = d.open; sessionStorage.setItem(KEY, JSON.stringify(m)); } catch { /* */ } }, true);
