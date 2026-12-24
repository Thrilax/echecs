/* Hors ligne : la page vient du réseau si elle répond vite, sinon de la copie gardée. Moteur, Maia et icônes : copie d'abord. */
const V = 'revue-2aec241f69', FIX = ['moteur/stockfish-19-lite-single.js', 'moteur/stockfish-19-lite-single.wasm', 'maia-1100.bin', 'maia-1900.bin', 'manifest.webmanifest', 'icones/icone-192.png', 'icones/icone-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(['./'].concat(FIX))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('revue-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const put = r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(V).then(x => x.put(e.request.mode === 'navigate' ? './' : e.request, c))); } return r; };
  if (e.request.mode === 'navigate') {
    const net = fetch(e.request).then(put);
    e.respondWith(Promise.race([net, new Promise((_, ko) => setTimeout(() => ko(new Error('lent')), 3000))]).catch(() => caches.match('./').then(r => r || net)));
  } else e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(put)));
});
