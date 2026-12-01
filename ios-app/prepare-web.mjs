import { mkdir, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const dest = new URL('./www/', import.meta.url);
await mkdir(dest, {recursive:true});
for (const name of ['index.html','icon-512.png','apple-touch-icon.png']) {
  await copyFile(fileURLToPath(new URL(name,root)),fileURLToPath(new URL(name,dest)));
}
