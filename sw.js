const VERSION = '4.1.1';
const root = self.registration.scope;
const prefix = 'hp:' + root + ':';
const cacheName = prefix + VERSION;
const files = ('index.html style.css manifest.webmanifest icon.svg icon-192.png ' +
  'icon-512.png apple-touch-icon.png app.js views.js timer.js nutrition.js ' +
  'builder.js tracker.js charts.js report.js coach.html data-strength.js ' +
  'data-programs.js data-run.js data-hyrox.js data-flex.js data-hiit.js ' +
  'data-nutrition.js anatomy-1.bin anatomy-2.bin anatomy-3.bin anatomy-4.bin anatomy-5.bin anatomy-6.bin anatomy-7.bin anatomy-8.bin').split(' ');
const urls = files.map(f => new URL('./' + f, root).href);
async function refresh(cache, url) {
  const r = await fetch(url, {cache:'no-cache'});
  if (r.ok && !r.redirected) await cache.put(url, r.clone());
  return r;
}
self.addEventListener('install', e => e.waitUntil(
  caches.open(cacheName).then(c => Promise.all(urls.map(async u => {const r=await refresh(c,u);if(!r.ok||r.redirected)throw Error('Incomplete release')})))
));
self.addEventListener('message', e => {
  if (e.data === 'ACTIVATE') e.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', e => e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith(prefix) && k !== cacheName)
    .map(k => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  u.search = '';
  const key = u.href === root ? urls[0] : u.href;
  if (!urls.includes(key)) return;
  const cache = caches.open(cacheName);
  const hit = cache.then(c => c.match(key));
  const fresh = hit.then(r => !r
    ? cache.then(c => refresh(c,key)) : r);
  e.waitUntil(fresh.then(() => {}, () => {}));
  e.respondWith(hit.then(r => r || fresh).catch(() =>
    fetch(e.request).catch(() => new Response('Offline', {status:503}))));
});
