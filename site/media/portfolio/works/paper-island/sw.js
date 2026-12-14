// Keep this book available after its first visit on localhost or HTTPS.
const cachePrefix =
  "paper-island-second-edition-" +
  new URL(self.registration.scope).pathname +
  "-";
const edition = cachePrefix + "2026-12-02.7";
const assets = [
  "index.html",
  "book.css",
  "vendor/three.min.js",
  "paper-art.js",
  "pages.js",
  "field-plates.js",
  "theatre.js",
  "storybook.js",
];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(edition)
      .then((cache) => cache.addAll(assets))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(cachePrefix) && key !== edition)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  const scope = self.registration.scope;
  if (!url.href.startsWith(scope)) return;
  const path = url.pathname.slice(new URL(scope).pathname.length);
  if (path !== "" && !assets.includes(path)) return;
  event.respondWith(
    caches.open(edition).then(async (cache) => {
      const saved = await cache.match(new URL(path || "index.html", scope));
      return saved || fetch(event.request);
    }),
  );
});
