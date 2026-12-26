self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { title: 'Smart Queue Update', body: event.data ? event.data.text() : 'Your turn is approaching.' };
  }
  const title = data.title || 'Smart Queue Update';
  event.waitUntil(
    self.registration.showNotification(title, {
      body: data.body || 'Please stay near the consultation room.',
      tag: data.tag || 'smart-queue-alert',
      renotify: true,
      data: { url: data.url || '/#display' }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if (client.url.includes(target) && 'focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(target);
    })
  );
});
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
