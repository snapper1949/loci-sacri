/*
 * Offline support for Loci Sacri.
 * App files are cached at install and fetched fresh from the network first, falling back to the cache offline. Photos, fonts and libraries are cached
 * the first time they load, so places you have opened still work without a signal. Map tiles and live
 * Wikidata/Wikipedia requests always go to the network (tiles fall back to the browser's own cache).
 * Bump VERSION whenever app files change.
 */
const VERSION = "2026-12-16-02";
const SHELL = `shell-${VERSION}`;
const MEDIA = "media-v1";
const SHELL_FILES = [
  "./",
  "index.html",
  "styles.css",
  "favicon.png",
  "manifest.webmanifest",
  "icons/apple-touch-icon.png",
  "ornaments/boss.png",
  "ornaments/trefoil.svg",
  "icons/icon-192.png",
  "src/app.js",
  "src/data.js",
  "src/more-places.js",
  "src/basilicas.js",
  "src/sections.js",
  "src/sources.js",
  "src/churches.js",
  "src/trip.js",
  "src/trip-places.js",
  "src/history.js",
  "src/saints.js",
  "src/indepth.js",
  "src/trip-visit.js",
  "src/trip-mass.js",
  "src/travel-guides.js",
  "src/catholic-refs.js",
];
const CACHE_HOSTS = ["unpkg.com", "fonts.googleapis.com", "fonts.gstatic.com", "commons.wikimedia.org", "upload.wikimedia.org"];
const MEDIA_LIMIT = 400;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(SHELL).then((cache) => cache.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("shell-") && k !== SHELL).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function trimMedia() {
  const cache = await caches.open(MEDIA);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MEDIA_LIMIT; i++) await cache.delete(keys[i]);
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  if (url.origin === self.location.origin) {
    // Network first for the app's own files, so updates show on the next open; the cached copy is used
    // offline or when the network is slow (over 4 seconds).
    event.respondWith(
      caches.open(SHELL).then(async (cache) => {
        const network = fetch(request, { cache: "no-cache" }).then((response) => {
          if (response.ok) cache.put(request, response.clone());
          return response;
        });
        const cachedLater = new Promise((resolve) => setTimeout(resolve, 4000)).then(() =>
          cache.match(request, { ignoreSearch: true })
        );
        const fromCache = () => cache.match(request, { ignoreSearch: true });
        const networkOrCache = network.catch(async () => (await fromCache()) || Response.error());
        return Promise.race([networkOrCache, cachedLater.then((c) => c || networkOrCache)]);
      })
    );
    return;
  }

  if (CACHE_HOSTS.includes(url.hostname)) {
    event.respondWith(
      caches.open(MEDIA).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok || response.type === "opaque") {
          cache.put(request, response.clone());
          trimMedia();
        }
        return response;
      })
    );
  }
});
