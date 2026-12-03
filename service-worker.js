/* =========================================================================
   BitDuda — service-worker.js
   Guarda todos os arquivos do jogo em cache para funcionar offline.
   IMPORTANTE: ao publicar uma atualização, aumente o número da VERSAO
   para os celulares baixarem os arquivos novos.
   ========================================================================= */
const VERSAO = 'bitduda-v3';

const ARQUIVOS = [
  './',
  './index.html',
  './style.css',
  './manifest.json',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './js/rng.js',
  './js/data/countries.js',
  './js/data/education-data.js',
  './js/data/jobs.js',
  './js/data/assets-data.js',
  './js/data/health-data.js',
  './js/data/misc.js',
  './js/data/achievements.js',
  './js/data/events-bebe.js',
  './js/data/events-infancia.js',
  './js/data/events-adolescencia.js',
  './js/data/events-adulto.js',
  './js/data/events-idoso.js',
  './js/data/events-prisao.js',
  './js/data/celebs.js',
  './js/audio.js',
  './js/storage.js',
  './js/engine.js',
  './js/ui.js',
  './js/systems/relations.js',
  './js/systems/health.js',
  './js/systems/education.js',
  './js/systems/career.js',
  './js/systems/assets.js',
  './js/systems/crime.js',
  './js/systems/celebs.js',
  './js/systems/activities.js',
  './js/systems/death.js',
  './js/main.js'
];

// Instala: baixa tudo para o cache
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(VERSAO).then(cache => cache.addAll(ARQUIVOS)).then(() => self.skipWaiting())
  );
});

// Ativa: apaga caches de versões antigas
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSAO).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Busca: cache primeiro, rede como reserva (e atualiza o cache)
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(cached => {
      if (cached) return cached;
      return fetch(req).then(resp => {
        if (resp && resp.ok) {
          const copy = resp.clone();
          caches.open(VERSAO).then(cache => cache.put(req, copy));
        }
        return resp;
      }).catch(() => {
        if (req.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
