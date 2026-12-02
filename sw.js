// Service worker: makes the guide usable with weak or no signal.
// - App files: cache first, refreshed in the background.
// - Photos, fonts, map tiles, Leaflet: cached as they are viewed (with limits).
const VERSION = 'beyond-angkor-v5';
const SHELL = [
  './', 'index.html', 'css/main.css', 'manifest.webmanifest', 'icons/icon.svg',
  'js/app.js', 'js/i18n.js', 'js/store.js', 'js/util.js',
  'js/components/blocks.js', 'js/components/checklist.js', 'js/components/map.js',
  'js/components/timeline.js', 'js/components/watermap.js', 'js/components/guide.js', 'js/game/registry.js', 'js/game/engine.js', 'js/game/ui.js', 'js/game/missions.js', 'js/game/duel.js', 'js/game/models.js', 'js/game/audio.js', 'css/game.css', 'data/erik-cards.js', 'data/erik-quests.js',
  'js/views/home.js', 'js/views/day.js', 'js/views/discover.js', 'js/views/journal.js', 'js/views/info.js', 'js/views/game.js', 'js/views/places.js', 'js/views/food.js', 'data/restaurants.js', 'js/views/footer.js',
  'data/trip.js', 'data/places.js', 'data/temples.js', 'data/articles.js', 'data/articles-history.js', 'data/articles-life.js', 'data/articles-days.js',
  'data/timeline.js', 'data/photos.js', 'data/info.js', 'data/expenses.js', 'data/game.js', 'data/guides.js', 'data/place-list.js', 'data/guide-temples-a.js', 'data/guide-temples-b.js', 'data/guide-province.js', 'data/guide-town.js',
];
const RUNTIME = 'runtime-v1';
const LIMITS = { tiles: 400, media: 250 };

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => ![VERSION, RUNTIME + '-tiles', RUNTIME + '-media'].includes(k)).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

async function trim(name, max) {
  const c = await caches.open(name);
  const keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}

async function staleWhileRevalidate(req, cacheName, limit) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  const net = fetch(req).then((res) => {
    if (res && (res.ok || res.type === 'opaque')) { cache.put(req, res.clone()); if (limit) trim(cacheName, limit); }
    return res;
  }).catch(() => hit);
  return hit || net;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(staleWhileRevalidate(req, VERSION).then((r) => r || caches.match('index.html')));
    return;
  }
  if (url.hostname === 'tile.openstreetmap.org') { e.respondWith(staleWhileRevalidate(req, RUNTIME + '-tiles', LIMITS.tiles)); return; }
  if (/(upload|thumb)\.wikimedia\.org|fonts\.(googleapis|gstatic)\.com|unpkg\.com/.test(url.hostname)) {
    e.respondWith(staleWhileRevalidate(req, RUNTIME + '-media', LIMITS.media));
  }
});
