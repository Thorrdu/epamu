// Service worker EPAMU 112 : réseau d'abord (avec délai), cache en secours pour le hors ligne.
// Augmenter CACHE_VERSION à chaque publication pour purger l'ancien cache.
const CACHE_VERSION = 'epamu-v2.0.0';
const NETWORK_TIMEOUT_MS = 4000;
const CORE_ASSETS = [
    './',
    'index.html',
    'styles.css',
    'questions.js',
    'js/engine.js',
    'js/storage.js',
    'js/app.js',
    'manifest.webmanifest',
    'icons/icon.svg'
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_VERSION)
            .then((cache) => cache.addAll(CORE_ASSETS.map((url) => new Request(url, { cache: 'reload' }))))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

function fetchWithTimeout(request) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), NETWORK_TIMEOUT_MS);
    return fetch(request, { signal: controller.signal }).finally(() => clearTimeout(timer));
}

async function storeResponse(request, response) {
    const cache = await caches.open(CACHE_VERSION);
    if (response.type === 'opaque') {
        // Statut illisible : on ne remplace jamais une copie existante par une réponse opaque.
        if (await cache.match(request)) return;
    } else if (response.status !== 200) {
        return;
    }
    await cache.put(request, response);
}

async function fromCache(request) {
    const cached = await caches.match(request, { ignoreSearch: true });
    if (cached) return cached;
    if (request.mode === 'navigate') {
        const shell = await caches.match('index.html');
        if (shell) return shell;
    }
    return Response.error();
}

self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    const sameOrigin = url.origin === self.location.origin;
    if (!sameOrigin && !FONT_HOSTS.includes(url.hostname)) return;

    const networkRequest = sameOrigin ? new Request(request, { cache: 'no-cache' }) : request;
    event.respondWith(
        fetchWithTimeout(networkRequest)
            .then((response) => {
                event.waitUntil(
                    storeResponse(request, response.clone()).catch((error) => console.warn('[EPAMU SW] Mise en cache impossible', error))
                );
                return response;
            })
            .catch(() => fromCache(request))
    );
});
