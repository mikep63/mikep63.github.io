// Replaces the offline worker the old site installed at this address: it
// deletes that site's saved copy and unregisters, so nobody is left reading a
// stale site from the old address. Then any open page reloads, reaching the
// forwarding page and so the new address.
const OLD_CACHES = /^(deepsky-site|baseball-records-|dxdial-|radio-stations)/;
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (OLD_CACHES.test(name)) await caches.delete(name);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: "window" })) client.navigate(client.url);
  })());
});
