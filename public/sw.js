self.addEventListener('push', function (event) {
  console.log('Push event received:', event)
  if (event.data) {
    let data
    try {
      data = event.data.json()
    } catch (e) {
      // If it's not JSON (like from DevTools test), use the text directly
      data = {
        title: 'Test Notification',
        body: event.data.text(),
      }
    }
    console.log('Push data:', data)
    const options = {
      body: data.body,
      icon: data.icon || '/icon-192x192.png',
      badge: '/icon-192x192.png',
      vibrate: [100, 50, 100],
      data: {
        dateOfArrival: Date.now(),
        primaryKey: '2',
      },
    }
    event.waitUntil(self.registration.showNotification(data.title, options))
  }
})

self.addEventListener('notificationclick', function (event) {
  console.log('Notification click received.')
  event.notification.close()
  event.waitUntil(clients.openWindow('http://localhost:3000'))
})