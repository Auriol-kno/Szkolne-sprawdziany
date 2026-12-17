/* KlasaUp 4 – działanie offline: najpierw sieć (zawsze najnowsza wersja), bez sieci – ostatnia zapisana kopia strony.
   Dane ucznia są w localStorage i nigdy nie trafiają do tego bufora. */
const CACHE = 'level4-offline-v15';
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './luna/moon.jpg','./luna/heights.jpg','./apple-touch-icon.png', './icon-512.png', ...['index.html','history.js','journey.js','story.js','adventure.js','challenge.js','access.js','motion.js','expeditions.js','style.css','castle.png','worlds.png','realms.webp'].map(f=>'./chrono/'+f)]).catch(() => {}))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; const u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/chrono/') || u.pathname.includes('/luna/')) {
    e.respondWith(caches.match(r).then(hit => hit || fetch(r))); return;
  }
  // strony informacyjne (polityka prywatności, pomoc) – zwykle z sieci, bez podmiany kopii aplikacji offline
  if (r.mode === 'navigate' && !/\/(index\.html)?$/.test(u.pathname)) return;
  e.respondWith(fetch(r).then(res => { if (res.ok && (r.mode === 'navigate' || /\.(png|html)$|\/$/.test(new URL(r.url).pathname))) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r.mode === 'navigate' ? './' : r, cp)); } return res; })
    .catch(() => caches.match(r.mode === 'navigate' ? './' : r).then(x => x || caches.match('./'))));
});
