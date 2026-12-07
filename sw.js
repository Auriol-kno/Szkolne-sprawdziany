/* Stary service worker strony głównej (do 2026-12-07 pod / działała aplikacja). Aplikacja jest teraz w /app/ ze swoim app/sw.js.
   Ten plik tylko sprząta: usuwa stare kopie offline i wyrejestrowuje się, żeby strona główna zawsze była z sieci. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.map(x => caches.delete(x)))).then(() => self.registration.unregister())); });
