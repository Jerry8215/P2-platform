const cachePrefix = "appV1";

this.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(`${cachePrefix}-static`).then((cache) => {
      return cache.addAll([
        "/static/js/main.0e0cc054.js",
        "/static/js/0.chuck.js",
        "/static/js/bundle.js",
        "/static/css/main.d42e18d4.css",
        "/static/css/main.72fc5990.css",
        "/sw.js",
        "/manifest.json",
        "/index.html",
        "/",
      ]);
    })
  );
});

this.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.open(`${cachePrefix}-static`).then((cache) => {
      return cache.match(event.request).then((cachedResponse) => {
        const fetchPromise = fetch(event.request).then((networkResponse) => {
          cache.put(event.request, networkResponse.clone());
          return networkResponse;
        }).catch(() => {
          // If fetch fails and there's no cached response, return a fallback response
          if (!cachedResponse) {
            return new Response("You are offline");
          }
          return cachedResponse;
        });

        return cachedResponse || fetchPromise;
      });
    })
  );
});