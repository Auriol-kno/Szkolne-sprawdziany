import { cp, mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const dest = new URL('./www/', import.meta.url);
await mkdir(dest, {recursive:true});
// aplikacja web jest w /app/ (od 2026-12-07; strona główna to strona KlasaUp 4), ikony w katalogu głównym
await cp(new URL('app/chrono/', root), new URL('chrono/', dest), { recursive: true });
await cp(new URL('app/luna/', root), new URL('luna/', dest), { recursive: true });
for (const name of ['index.html','icon-512.png','apple-touch-icon.png']) {
  await copyFile(fileURLToPath(new URL(name === 'index.html' ? 'app/index.html' : name,root)),fileURLToPath(new URL(name,dest)));
}
// numer kompilacji iOS w stopce (taki sam jak build w TestFlight: numer przebiegu.próba)
if (process.env.GITHUB_RUN_NUMBER) {
  const f = fileURLToPath(new URL('index.html', dest));
  const ver = (await readFile(fileURLToPath(new URL('./VERSION', import.meta.url)), 'utf8')).trim();
  const ios = `iOS ${ver} (${process.env.GITHUB_RUN_NUMBER}.${process.env.GITHUB_RUN_ATTEMPT || '1'})`;
  await writeFile(f, (await readFile(f, 'utf8')).replace(/Kompilacja: web ([^<]*)/, `Kompilacja: ${ios} · web $1`));
}
