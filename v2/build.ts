/* Buduje v2/index.html – jedna samodzielna strona (JS + CSS + moduł matematyki w środku).
   Uruchom: bun run build.ts (z katalogu v2) */
import { readFileSync, writeFileSync } from 'fs';

const out = await Bun.build({ entrypoints: ['./src/main.ts'], target: 'browser', minify: false, format: 'esm' });
if (!out.success) { console.error(out.logs); process.exit(1); }
const js = (await out.outputs[0].text()).replace(/<\/script/gi, '<\\/script');
const css = readFileSync('./src/legacy.css', 'utf8') + '\n' + readFileSync('./src/app.css', 'utf8');
const math = readFileSync('../src/math_app.html', 'utf8').replace(/<\/script/g, '<%%/S').replace(/<script/g, '<%%S');

const page = (base: string) => `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Szkolne sprawdziany Franka</title>
<link rel="icon" type="image/png" href="${base}icon-512.png?v=2">
<link rel="apple-touch-icon" sizes="180x180" href="${base}apple-touch-icon.png?v=2">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Sprawdziany">
<meta name="theme-color" content="#2F4F4F">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;600;700;800&family=Caveat:wght@600;700&family=Fredoka:wght@500;600;700&family=Bangers&display=swap">
<style>
${css}
</style>
</head>
<body>
<header class="top"><div class="top-in">
  <button class="back" id="back" data-act="back" aria-label="Wstecz" title="Wstecz" hidden><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
  <div class="brand" id="brand"></div>
  <nav class="nav" id="nav" aria-label="Widoki">
    <button data-act="go" data-v="hub">Przedmioty</button>
    <button data-act="go" data-v="progress">Postępy</button>
    <button data-act="settings" class="gear" aria-label="Ustawienia">⚙️ Ustawienia</button>
    <button data-act="cal" class="calb" id="calb" aria-label="Kalendarz sprawdzianów"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/></svg><span class="calb-n" id="calb-n" hidden></span></button>
  </nav>
</div></header>
<main id="main"></main>
<footer class="made">Made by tomek.kno</footer>
<script type="text/plain" id="math-src">${math}</script>
<script type="module">
${js}
</script>
</body>
</html>
`;
/* główny adres (/) = nowa wersja; /v2/ przekierowuje na / */
writeFileSync('../index.html', page(''));
writeFileSync('./index.html', `<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=../"><link rel="canonical" href="../"><title>Szkolne sprawdziany</title></head><body><script>location.replace('../'+location.hash)</script><a href="../">Przejdź do aplikacji</a></body></html>\n`);
console.log('index.html', page('').length, 'B');

