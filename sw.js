
const CACHE_NAME = "gb-marketplace-v2";

const APP_FILES = [
    "./",
    "./index.html",
    "./cart.html",
    "./checkout.html",
    "./orders.html",
    "./account.html",
    "./about.html",
    "./privacy.html",
    "./help.html",
    "./categories.html",
    "./search.html",
    "./product.html",
    "./wishlist.html",
    "./manifest.json",
    "./css/style.css",
    "./js/app.js",
    "./assets/icon-192.png",
    "./assets/icon-512.png"
];

// INSTALL
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(APP_FILES);
        })
    );

    self.skipWaiting();
});

// ACTIVATE
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            );
        })
    );

    self.clients.claim();
});

// FETCH
self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    event.respondWith(
        caches.match(event.request).then(cached => {
            if (cached) return cached;

            return fetch(event.request).then(response => {
                if (response && response.status === 200) {
                    const copy = response.clone();

                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(event.request, copy);
                    });
                }

                return response;
            }).catch(() => {
                if (event.request.mode === "navigate") {
                    return caches.match("./index.html");
                }
            });
        })
    );
});
