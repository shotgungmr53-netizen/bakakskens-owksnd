const CACHE_NAME = "school-schedule-v2";

const FILES = [
  "./",
  "./index.html",
  "./manifest.json"
];


// Install new version
self.addEventListener("install", event => {

  event.waitUntil(

    caches
      .open(CACHE_NAME)
      .then(cache => cache.addAll(FILES))
      .then(() => self.skipWaiting())

  );

});


// Delete old versions
self.addEventListener("activate", event => {

  event.waitUntil(

    caches
      .keys()
      .then(keys => {

        return Promise.all(

          keys
            .filter(key => key !== CACHE_NAME)
            .map(key => caches.delete(key))

        );

      })
      .then(() => self.clients.claim())

  );

});


// Load cached version first
self.addEventListener("fetch", event => {

  event.respondWith(

    caches
      .match(event.request)
      .then(cached => {

        return cached || fetch(event.request);

      })

  );

});
