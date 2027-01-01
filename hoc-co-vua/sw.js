// Cho phép học khi không có mạng. Đổi số phiên bản mỗi lần cập nhật app.
const V = 'covua-4';
const FILES = ['./', 'index.html', 'style.css', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'manifest.webmanifest', 'js/app.js', 'js/util.js', 'js/store.js', 'js/board.js', 'js/engine.js', 'js/content.js', 'js/explain.js', 'js/steps.js', 'js/practice.js', 'js/play.js', 'data/lessons-1.js', 'data/lessons-2.js', 'data/lessons-3.js', 'data/test.js', 'data/openings.js', 'data/games.js', 'data/puzzles.json', 'vendor/chess.js', 'vendor/pieces.svg', 'vendor/stockfish-19-lite-single.js', 'vendor/stockfish-19-lite-single.wasm', 'vendor/fonts/lexend-latin-wght-normal.woff2', 'vendor/fonts/lexend-latin-ext-wght-normal.woff2', 'vendor/fonts/lexend-vietnamese-wght-normal.woff2'];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('covua-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
// có mạng thì lấy bản mới, mất mạng thì dùng bản đã lưu
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(V).then(x => x.put(e.request, c))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
