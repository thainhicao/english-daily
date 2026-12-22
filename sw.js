// Lưu sẵn app để học được khi mất mạng. Khi sửa app, đổi số VERSION.
// Tiến độ học nằm ở localStorage nên không bị ảnh hưởng.
const VERSION = 'v4';
const PREFIX = 'engdaily-'; // khác tiền tố của app Cụm từ vì hai app chung tên miền
const CACHE = PREFIX + VERSION;
const FILES = ['./', 'index.html', 'tu-dien.js', 'cum-tu.js', 'thanh-ngu.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Mở ngay từ bộ nhớ máy; có mạng thì tải bản mới cho lần mở sau. Không đụng tới lời gọi AI (khác tên miền).
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(CACHE).then(async cache => {
      const hit = await cache.match(req, { ignoreSearch: true });
      const net = fetch(req).then(async res => {
        if (res.ok) await cache.put(req, res.clone());
        return res;
      }).catch(() => null);
      if (hit) { e.waitUntil(net); return hit; }
      return (await net) || (req.mode === 'navigate' ? cache.match('index.html') : Response.error());
    })
  );
});
