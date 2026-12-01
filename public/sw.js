// Network-first for app files so updates land; falls back to cache offline.
const CACHE = "pizza-0.8.0"; // must equal APP_VERSION in src/version.js
const ASSETS = ["./", "index.html", "style.css", "manifest.webmanifest", "icon.svg", "src/app.js", "src/calc.js", "src/recipe.js", "src/method.js", "src/version.js"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
