/* Pages are network-first so updates arrive when online; the saved copy opens when offline. Prices are never cached. */
const CACHE = "family-runway-92408dc4", FILES = ["./", "./index.html", "./figtree.woff2", "./fav.png", "./apple-touch-icon.png", "./manifest.json"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(u => c.add(new Request(u, { cache: "reload" }))))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("family-runway-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (e.request.mode === "navigate") { e.respondWith(fetch(u.href, { cache: "no-cache" }).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put("./index.html", k)); } return r; }).catch(() => caches.match("./index.html"))); return; }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
