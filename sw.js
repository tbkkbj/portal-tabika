self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

// Tidak cache respons Apps Script supaya data sentiasa terkini
self.addEventListener("fetch", function () {});
