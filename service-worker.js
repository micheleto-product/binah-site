/* Binah PWA — service worker offline.
   Estratégia:
   - Páginas (navegação): rede primeiro, com fallback para a cópia em cache
     e, por último, para offline.html. Assim o conteúdo nunca fica preso
     numa versão antiga quando há conexão.
   - Arquivos do próprio site (CSS/JS/ícones): stale-while-revalidate.
   - Fontes do Google: cache-first (arquivos versionados e imutáveis).
   Só GET é tratado; nada de dados do usuário passa por aqui — progresso,
   onboarding e lembretes vivem no localStorage do aparelho. */
'use strict';

var VERSION = 'binah-pwa-v12';
var STATIC_CACHE = VERSION + '-static';
var PAGES_CACHE = VERSION + '-pages';
var FONTS_CACHE = VERSION + '-fonts';
var KNOWN_CACHES = [STATIC_CACHE, PAGES_CACHE, FONTS_CACHE];
var MAX_PAGES = 90;
var MAX_FONTS = 24;

/* Casca do app + páginas principais + entrada de cada trilha.
   As lições entram no cache conforme são visitadas (runtime caching),
   para a instalação ser leve e rápida. */
var PRECACHE = [
  './',
  './index.html',
  './offline.html','./privacidade.html','./termos.html',
  './manifest.webmanifest',
  './assets/binah-app.css',
  './assets/binah-app.js',
  './assets/binah-progress.js',
  './assets/icons/icon.svg',
  './style/style.css',
  './script/script.js',
  './roots/trilhas/trilhas.html',
  './roots/trilhas/style/trilhas.css',
  './roots/trilhas/script/trilhas.js',
  './roots/biblioteca/biblioteca.html',
  './roots/biblioteca/style/biblioteca.css',
  './roots/biblioteca/script/biblioteca.js',
  './roots/painel/dashboard.html',
  './roots/painel/style/dashboard.css',
  './roots/painel/script/dashboard.js',
  './roots/perfil/perfil.html',
  './roots/trilhas/roots/01.trilha/introducao-judaismo.html',
  './roots/trilhas/roots/01.trilha/style/introducao-judaismo.css',
  './roots/trilhas/roots/01.trilha/script/introducao-judaismo.js',
  './roots/trilhas/roots/02.trilha/historia-judaica.html',
  './roots/trilhas/roots/02.trilha/style/historia-judaica.css',
  './roots/trilhas/roots/02.trilha/script/historia-judaica.js',
  './roots/trilhas/roots/03.trilha/tora.html',
  './roots/trilhas/roots/03.trilha/style/tora.css',
  './roots/trilhas/roots/03.trilha/script/tora.js',
  './roots/trilhas/roots/04.trilha/festas-judaicas.html',
  './roots/trilhas/roots/04.trilha/style/festas-judaicas.css',
  './roots/trilhas/roots/04.trilha/script/festas-judaicas.js',
  './roots/trilhas/roots/05.trilha/hebraico.html',
  './roots/trilhas/roots/05.trilha/style/hebraico.css',
  './roots/trilhas/roots/05.trilha/script/hebraico.js'
];

/* Ícones PNG: entram se existirem no servidor, mas um 404 neles nunca
   pode derrubar a instalação inteira (o addAll é atômico). */
var PRECACHE_OPTIONAL = [
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(STATIC_CACHE).then(function (cache) {
      return cache.addAll(PRECACHE).then(function () {
        return Promise.all(PRECACHE_OPTIONAL.map(function (url) {
          return cache.add(url).catch(function () { return undefined; });
        }));
      });
    })
    /* Sem skipWaiting automático: a página avisa que há versão nova e
       só troca quando a pessoa aceita (mensagem SKIP_WAITING). */
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return KNOWN_CACHES.indexOf(key) === -1 ? caches.delete(key) : Promise.resolve(false);
      }));
    }).then(function () {
      if (self.registration.navigationPreload) {
        return self.registration.navigationPreload.enable().catch(function () { return undefined; });
      }
      return undefined;
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

/* Mantém o cache enxuto: apaga as entradas mais antigas além do limite. */
function trimCache(cacheName, maxEntries) {
  return caches.open(cacheName).then(function (cache) {
    return cache.keys().then(function (keys) {
      if (keys.length <= maxEntries) return undefined;
      return Promise.all(keys.slice(0, keys.length - maxEntries).map(function (key) {
        return cache.delete(key);
      }));
    });
  }).catch(function () { return undefined; });
}

function isCacheable(response) {
  return response && (response.status === 200 || response.type === 'opaque');
}

function putInCache(cacheName, request, response) {
  if (!isCacheable(response)) return Promise.resolve();
  var copy = response.clone();
  return caches.open(cacheName).then(function (cache) {
    return cache.put(request, copy);
  }).catch(function () { return undefined; });
}

/* Navegação: rede primeiro (com navigation preload quando houver),
   depois cache da própria página, depois a home em cache, depois offline. */
function handleNavigation(event) {
  var request = event.request;
  var network = (event.preloadResponse ? event.preloadResponse : Promise.resolve(null))
    .then(function (preloaded) {
      return preloaded || fetch(request);
    })
    .then(function (response) {
      event.waitUntil(Promise.all([
        putInCache(PAGES_CACHE, request, response),
        trimCache(PAGES_CACHE, MAX_PAGES)
      ]));
      return response;
    });
  return network.catch(function () {
    return caches.match(request, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      return caches.match('./index.html', { ignoreSearch: true });
    }).then(function (cached) {
      if (cached) return cached;
      return caches.match('./offline.html');
    }).then(function (fallback) {
      return fallback || new Response('Você está offline.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    });
  });
}

/* Arquivos estáticos do site: entrega o cache na hora e atualiza atrás. */
function handleStatic(event) {
  var request = event.request;
  return caches.match(request, { ignoreSearch: true }).then(function (cached) {
    var network = fetch(request).then(function (response) {
      event.waitUntil(putInCache(STATIC_CACHE, request, response));
      return response;
    }).catch(function () { return null; });
    if (cached) {
      event.waitUntil(network);
      return cached;
    }
    return network.then(function (response) {
      if (response) return response;
      return new Response('', { status: 504, statusText: 'Offline' });
    });
  });
}

/* Fontes: cache-first, com teto de entradas. */
function handleFont(event) {
  var request = event.request;
  return caches.match(request).then(function (cached) {
    if (cached) return cached;
    return fetch(request).then(function (response) {
      event.waitUntil(Promise.all([
        putInCache(FONTS_CACHE, request, response),
        trimCache(FONTS_CACHE, MAX_FONTS)
      ]));
      return response;
    });
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  if (request.headers && request.headers.get && request.headers.get('range')) return;

  var url;
  try {
    url = new URL(request.url);
  } catch (e) {
    return;
  }

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(handleFont(event));
    return;
  }

  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigation(event));
    return;
  }

  event.respondWith(handleStatic(event));
});

/* Lembrete local: tocar na notificação abre (ou foca) a Binah na fase certa.
   Não há push de servidor nesta versão; quem agenda é a própria página,
   só com opt-in da pessoa. */
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var target = (event.notification.data && event.notification.data.url) ||
    new URL('./index.html', self.registration.scope).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clients) {
      for (var i = 0; i < clients.length; i++) {
        var client = clients[i];
        if (client.url === target && 'focus' in client) return client.focus();
      }
      for (var j = 0; j < clients.length; j++) {
        if ('navigate' in clients[j] && 'focus' in clients[j]) {
          return clients[j].navigate(target).then(function (client) {
            return client ? client.focus() : undefined;
          }).catch(function () {
            return self.clients.openWindow(target);
          });
        }
      }
      return self.clients.openWindow(target);
    })
  );
});
