// Minimal service worker so the app can be installed. It does NOT cache anything,
// so schools always get the newest version of the app.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
