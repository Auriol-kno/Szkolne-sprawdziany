/* Kopiuje zbudowaną aplikację (index.html z katalogu głównego) do www/ i dopisuje numer kompilacji Androida w stopce. */
import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const dest = new URL('./www/', import.meta.url);
await mkdir(dest, { recursive: true });
for (const name of ['index.html', 'icon-512.png', 'apple-touch-icon.png']) {
  await copyFile(fileURLToPath(new URL(name, root)), fileURLToPath(new URL(name, dest)));
}
if (process.env.GITHUB_RUN_NUMBER) {
  const f = fileURLToPath(new URL('index.html', dest));
  const ver = (await readFile(fileURLToPath(new URL('./VERSION', import.meta.url)), 'utf8')).trim();
  const tag = `Android ${ver} (${process.env.GITHUB_RUN_NUMBER})`;
  await writeFile(f, (await readFile(f, 'utf8')).replace(/Kompilacja: web ([^<]*)/, `Kompilacja: ${tag} · web $1`));
}
