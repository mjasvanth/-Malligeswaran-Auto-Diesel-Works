const CACHE_NAME = "malligeswaran-auto-v1";
const APP_SHELL = [
  "./",
  "index.html",
  "style.css",
  "navigation.js",
  "config.js",
  "app.js",
  "services.html",
  "booking.html",
  "booking-enhancements.js",
  "service-status.html",
  "service-status.js",
  "about.html",
  "contact.html",
  "roadside-assistance.html",
  "auth.html",
  "manifest.webmanifest",
  "assets/malligeswaran-logo.png.png",
  "assets/malligeswaran-logo-transparent.png",
  "assets/engine.png",
  "assets/ecu.png",
  "assets/break.png",
  "assets/gear.png",
  "assets/wheel.png",
  "assets/care.png"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))));
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match("index.html"))));
});
