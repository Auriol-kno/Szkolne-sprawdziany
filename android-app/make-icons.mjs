/* Ikony Androida z ios-app/AppIcon-1024.png (jednorazowo, lokalnie; wynik w res/ jest w repo).
   Adaptacyjna: tło = fiolet ikony, pierwszy plan = ikona 60/108 dp (cała treść w bezpiecznym kole 66 dp).
   node make-icons.mjs  (wymaga sharp) */
import { createRequire } from 'node:module'; import { mkdir, writeFile } from 'node:fs/promises';
const require = createRequire(import.meta.url);
const sharp = (() => { try { return require('sharp'); } catch { return require('/opt/npm-tools/node_modules/sharp'); } })();
const SRC = new URL('../ios-app/AppIcon-1024.png', import.meta.url).pathname;
const BG = { r: 74, g: 2, b: 135 };
const D = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
const out = (p) => new URL('./res/' + p, import.meta.url).pathname;
for (const [d, k] of Object.entries(D)) {
  await mkdir(out(`mipmap-${d}`), { recursive: true });
  const full = Math.round(108 * k), inner = Math.round(60 * k), leg = Math.round(48 * k);
  const icon = await sharp(SRC).resize(inner, inner).png().toBuffer();
  // pierwszy plan: przezroczyste płótno 108 dp z ikoną 60 dp na środku
  await sharp({ create: { width: full, height: full, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: icon, gravity: 'center' }]).png().toFile(out(`mipmap-${d}/ic_launcher_foreground.png`));
  // starsze Androidy: kwadrat i koło
  const sq = Math.round(leg * 0.86), iconL = await sharp(SRC).resize(sq, sq).png().toBuffer();
  await sharp({ create: { width: leg, height: leg, channels: 4, background: { ...BG, alpha: 1 } } }).composite([{ input: iconL, gravity: 'center' }]).png().toFile(out(`mipmap-${d}/ic_launcher.png`));
  const circle = Buffer.from(`<svg width="${leg}" height="${leg}"><circle cx="${leg / 2}" cy="${leg / 2}" r="${leg / 2}" fill="#fff"/></svg>`);
  const inR = Math.round(leg * 0.72), iconR = await sharp(SRC).resize(inR, inR).png().toBuffer();
  await sharp({ create: { width: leg, height: leg, channels: 4, background: { ...BG, alpha: 1 } } }).composite([{ input: iconR, gravity: 'center' }, { input: circle, blend: 'dest-in' }]).png().toFile(out(`mipmap-${d}/ic_launcher_round.png`));
}
await mkdir(out('values'), { recursive: true });
await writeFile(out('values/ic_launcher_background.xml'), `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#4A0287</color>\n</resources>\n`);
await mkdir(out('mipmap-anydpi-v26'), { recursive: true });
const adaptive = `<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n    <background android:drawable="@color/ic_launcher_background"/>\n    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n</adaptive-icon>\n`;
await writeFile(out('mipmap-anydpi-v26/ic_launcher.xml'), adaptive);
await writeFile(out('mipmap-anydpi-v26/ic_launcher_round.xml'), adaptive);
console.log('ikony gotowe');
