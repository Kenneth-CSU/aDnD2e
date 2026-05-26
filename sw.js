const CACHE_NAME = 'adnd2e-offline-v1';
const ASSETS = [
  './',
  './index.html',
  './races.html',
  './classes.html',
  './wizardSpells.html',
  './clericSpells.html',
  './weapons.html',
  './armour.html',
  './items.html',
  './itemMechanics.html',
  './proficiencies.html',
  './combat.html',
  './crafting.html',
  './campaign.html',
  './admin.html',
  './styles/shared.css',
  './scripts/nav.js',
  './scripts/local-default-data.js',
  './scripts/file-fetch-shim.js',
  './scripts/index-app.js',
  './scripts/index-calc.js',
  './scripts/index-char.js',
  './scripts/index-data.js',
  './scripts/index-dice.js',
  './scripts/index-equip.js',
  './scripts/index-features.js',
  './scripts/index-items.js',
  './scripts/index-loaders.js',
  './scripts/index-prof.js',
  './scripts/index-save.js',
  './data/armour.json',
  './data/armour.js',
  './data/classes.json',
  './data/classes.js',
  './data/clericSpells.json',
  './data/clericSpells.js',
  './data/itemClassifications.json',
  './data/itemClassifications.js',
  './data/items.json',
  './data/items.js',
  './data/proficiencies.json',
  './data/proficiencies.js',
  './data/races.json',
  './data/races.js',
  './data/weaponProficiencies.json',
  './data/weaponProficiencies.js',
  './data/weapons.json',
  './data/weapons.js',
  './data/wizardSpells.json',
  './data/wizardSpells.js'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.map(key => key !== CACHE_NAME ? caches.delete(key) : null))));
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (!response || response.status !== 200 || response.type !== 'basic') return response;
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
