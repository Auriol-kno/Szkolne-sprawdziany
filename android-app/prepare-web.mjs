/* Kopiuje zbudowaną aplikację (app/index.html) do www/ i dopisuje numer kompilacji Androida w stopce. */
import { cp, mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const dest = new URL('./www/', import.meta.url);
await mkdir(dest, { recursive: true });
await cp(new URL('app/chrono/', root), new URL('chrono/', dest), { recursive: true });
await cp(new URL('app/luna/', root), new URL('luna/', dest), { recursive: true });
for (const name of ['index.html', 'icon-512.png', 'apple-touch-icon.png']) {
  // aplikacja web jest w /app/ (od 2026-12-07; strona główna to strona KlasaUp 4), ikony w katalogu głównym
  await copyFile(fileURLToPath(new URL(name === 'index.html' ? 'app/index.html' : name, root)), fileURLToPath(new URL(name, dest)));
}
if (process.env.GITHUB_RUN_NUMBER) {
  const f = fileURLToPath(new URL('index.html', dest));
  const ver = (await readFile(fileURLToPath(new URL('./VERSION', import.meta.url)), 'utf8')).trim();
  const tag = `Android ${ver} (${process.env.GITHUB_RUN_NUMBER})`;
  await writeFile(f, (await readFile(f, 'utf8')).replace(/Kompilacja: web ([^<]*)/, `Kompilacja: ${tag} · web $1`));
}
