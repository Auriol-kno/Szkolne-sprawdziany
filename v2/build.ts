/* Buduje v2/index.html – jedna samodzielna strona (JS + CSS + moduł matematyki w środku).
   Uruchom: bun run build.ts (z katalogu v2) */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'fs';
/* Wersja web aplikacji: /app/ (strona główna / to strona KlasaUp 4 dla App Store – ręcznie pisany index.html w katalogu głównym). */
import { mathHtml } from './tools/lib/mathSource';
import { writeFlagami } from './tools/lib/flagamiSource';
writeFlagami();

/** --preview: podgląd V3 do v2/dist-preview/ (nigdy nie nadpisuje produkcyjnego /index.html) */
const PREVIEW = process.argv.includes('--preview');
const out = await Bun.build({ entrypoints: ['./src/boot.ts'], target: 'browser', minify: true, format: 'esm', define: { __PREVIEW__: PREVIEW ? 'true' : 'false', 'process.env.NODE_ENV': '"production"' } });
if (!out.success) { console.error(out.logs); process.exit(1); }
const js = (await out.outputs[0].text()).replace(/<\/script/gi, '<\\/script');
const css = readFileSync('./src/legacy.css', 'utf8') + '\n' + readFileSync('./src/app.css', 'utf8');
const math = mathHtml().replace(/<\/script/g, '<%%/S').replace(/<script/g, '<%%S');

/** numer kompilacji (czas budowania, UTC); w aplikacji iOS prepare-web.mjs dopisuje numer buildu TestFlight */
const STAMP = new Date().toISOString().slice(0, 16).replace(/[-:]/g, '').replace('T', '.');
const PREVIEW_BAR = `<div class="v3-preview" role="note" style="background:#5B12D6;color:#fff;font:700 12px/1.4 system-ui,sans-serif;text-align:center;padding:4px 8px;padding-top:max(4px,var(--safe-area-inset-top, env(safe-area-inset-top)))">PODGLĄD V3 · tryb testowy · bez synchronizacji · ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC</div>
<script>if(/(^|\\.)auriol-kno\\.github\\.io$/.test(location.hostname)){document.write('<p style="font:16px system-ui;padding:24px">Podgląd V3 nie może działać pod adresem produkcyjnym (wspólne dane ucznia). Otwórz go z pliku lub osobnego adresu.</p>');throw new Error('preview on production origin')}</script>`;
/** --dev-html: dev.html dla Vite (skrypt z src/boot.ts zamiast wklejonego bundla) */
const DEV = process.argv.includes('--dev-html');
const page = (base: string, dev = false) => `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover">
<title>KlasaUp 4</title>
${base === '' && !dev ? '<meta name="robots" content="noindex">\n' : ''}<link rel="icon" type="image/png" href="${base}icon-512.png?v=9">
<link rel="apple-touch-icon" sizes="180x180" href="${base}apple-touch-icon.png?v=9">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="KlasaUp 4">
<meta name="theme-color" content="#2F4F4F">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;600;700;800&family=Caveat:wght@600;700&family=Fredoka:wght@500;600;700&family=Inter:wght@400;500;600;700;800&family=Bangers&display=swap">
<style>
${css}
</style>
</head>
<body>
${PREVIEW ? PREVIEW_BAR : ''}<header class="top"><div class="top-in">
  <div class="brand-w"><div class="brand" id="brand" data-act="home" role="button" tabindex="0" aria-label="KlasaUp 4 – strona startowa" title="Strona startowa"></div><div class="brand-d" id="brand-d"></div></div>
  <nav class="nav topic" id="nav" aria-label="Narzędzia">
    <button data-act="cal" class="calb" id="calb" aria-label="Kalendarz: sprawdziany i prace domowe" title="Kalendarz"><svg aria-hidden="true" class="calb-ic" width="34" height="34" viewBox="0 0 34 34"><rect x="3" y="5" width="28" height="26" rx="4" fill="#fff" stroke="#1B1B1B" stroke-width="2"/><path d="M3 9a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v4H3z" fill="#D7261E" stroke="#1B1B1B" stroke-width="2"/><rect x="9" y="2" width="3" height="6" rx="1.5" fill="#1B1B1B"/><rect x="22" y="2" width="3" height="6" rx="1.5" fill="#1B1B1B"/><text id="calb-day" x="17" y="27.5" text-anchor="middle" font-size="13" font-weight="800" fill="#1B1B1B" font-family="system-ui,sans-serif">1</text></svg><span class="calb-n" id="calb-n" hidden></span></button>
    <button data-act="alarms" class="calb alb" aria-label="Budzik" title="Budzik"><svg aria-hidden="true" class="calb-ic" width="34" height="34" viewBox="0 0 34 34"><path d="M4 9.5a5.5 5.5 0 0 1 8-4.6M30 9.5a5.5 5.5 0 0 0-8-4.6" fill="none" stroke="#1B1B1B" stroke-width="2.4" stroke-linecap="round"/><path d="M9 29l2.5-3M25 29l-2.5-3" stroke="#1B1B1B" stroke-width="2.4" stroke-linecap="round"/><circle cx="17" cy="18" r="11" fill="#FFD66B" stroke="#1B1B1B" stroke-width="2"/><circle cx="17" cy="18" r="7.6" fill="#fff"/><path d="M17 13v5l3.2 2" fill="none" stroke="#1B1B1B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <button data-act="settings" class="gear" aria-label="Ustawienia" title="Ustawienia"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button>
  </nav>
  <button class="back" id="back" data-act="back" aria-label="Wstecz" title="Wstecz" hidden><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg><span>Wstecz</span></button>
</div></header>
<main id="main"></main>
<nav class="tabbar" id="tabbar" aria-label="Widoki"><button data-act="go" data-v="hub" class="tab"><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4v-6h-5v6h-4A1.5 1.5 0 0 1 4 19z"/></svg><span>Dzisiaj</span></button><button data-act="go" data-v="plan" class="tab"><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01"/></svg><span>Plan</span></button><button data-act="go" data-v="home" class="tab ku-start"><img src="${base}icon-512.png" alt=""><span>Start</span></button><button data-act="go" data-v="memory" class="tab"><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10 5 7.5 4.5 4 4.8v13.5c3.5-.3 6 .2 8 1.7 2-1.5 4.5-2 8-1.7V4.8c-3.5-.3-6 .2-8 1.7z"/><path d="M12 6.5V20"/></svg><span>Nauka</span></button><button data-act="go" data-v="progress" class="tab"><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20V12M10 20V6M15 20v-9M20 20V9"/></svg><span>Postępy</span></button></nav>
<footer class="made"><small class="build" id="build">Kompilacja: web ${STAMP}</small></footer>
<script type="text/plain" id="math-src">${math}</script>
${dev ? '<script type="module" src="/src/boot.ts"></script>' : `<script type="module">\n${js}\n</script>`}
</body>
</html>
`;
if (DEV) { writeFileSync('./dev.html', page('../', true)); console.log('dev.html (Vite: npx vite → /dev.html)'); process.exit(0); }
if (PREVIEW) {
  mkdirSync('./dist-preview', { recursive: true });
  mkdirSync('./dist-preview/luna', {recursive:true}); for (const f of ['moon.jpg','heights.jpg']) copyFileSync('../app/luna/'+f,'./dist-preview/luna/'+f);
  writeFileSync('./dist-preview/index.html', page(''));
  for (const f of ['icon-512.png', 'apple-touch-icon.png']) copyFileSync('../' + f, './dist-preview/' + f);
  console.log('dist-preview/index.html', page('').length, 'B (podgląd V3)');
  process.exit(0);
}
/* aplikacja web: /app/ (ikony obok, service worker app/sw.js); /v2/ przekierowuje na /app/ */
mkdirSync('../app', { recursive: true });
writeFileSync('../app/index.html', page(''));
for (const f of ['icon-512.png', 'apple-touch-icon.png']) copyFileSync('../' + f, '../app/' + f);
writeFileSync('./index.html', `<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=../app/"><link rel="canonical" href="../app/"><title>KlasaUp 4</title></head><body><script>location.replace('../app/'+location.search+location.hash)</script><a href="../app/">Przejdź do aplikacji</a></body></html>\n`);
console.log('app/index.html', page('').length, 'B');

