/* Service worker: de app werkt ook zonder internet.
   Eerst proberen we altijd de nieuwste versie van internet te halen
   (zo komen verbeteringen meteen door); lukt dat niet, dan de opgeslagen kopie.
   Alles wat de app ophaalt wordt bewaard, dus een nieuwe unité hoeft hier
   niet per se bij; in FILES staat wat er meteen offline moet zijn. */
const CACHE = "frans-v3";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png", "thema.css",
  "../engine/overhoor.js", "../engine/overhoor.css", "../inhoud/frans/taal.js",
  "../inhoud/frans/libre-service-1havo/unite-1.js", "../inhoud/frans/libre-service-1havo/unite-2.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("frans-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" })
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then(r => r || (e.request.mode === "navigate" ? caches.match("index.html") : undefined)))
  );
});
