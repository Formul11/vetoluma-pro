// VetoLuma Pro : petit service worker pour que le site s'installe comme une
// appli. Il ne garde rien en cache : les demandes et les messages viennent
// toujours en direct de Supabase.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
