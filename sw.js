// Push notifications only. Nothing is cached here, so the page always loads the latest version.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json() } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || '授乳の目安の時間', {
    body: d.body || '', tag: d.tag || 'feed', renotify: true, icon: 'icon-192.png', badge: 'icon-192.png', lang: 'ja',
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const open = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of open) if (c.url.startsWith(self.registration.scope)) return c.focus();
    return self.clients.openWindow(self.registration.scope); // the family key is already in localStorage
  })());
});
