// The website's service worker: it keeps a whole copy of the game, so it opens without internet.
// build.mjs fills in the version and the files. A new version is fetched in the background and
// waits until the player taps Update (web/offline.js) or has closed every open copy of the game.
const CACHE = 'button-up-__VERSION__', FILES = ["__FILES__"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('button-up-') && k !== CACHE).map(k => caches.delete(k))))));
addEventListener('message', e => { if (e.data === 'update') skipWaiting(); });
addEventListener('fetch', e => {
	const url = new URL(e.request.url);
	if (e.request.method !== 'GET' || url.origin !== location.origin) return;
	const key = url.pathname === '/index.html' ? '/' : url.pathname;
	e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(hit => hit ?? fetch(e.request)));
});
