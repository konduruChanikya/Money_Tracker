// Money Tracker Pro - Service Worker
// Enables offline functionality and caching

const CACHE_NAME = 'money-tracker-v1';
const urlsToCache = [
  '/frontend/index.html',
  '/frontend/styles.css',
  '/frontend/script.js',
  '/frontend/manifest.json',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.js'
];

// Install Event
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Service Worker: Caching files');
        return cache.addAll(urlsToCache).catch(err => {
          console.log('Cache error:', err);
          // Continue even if some files fail to cache
          return Promise.resolve();
        });
      })
      .then(() => self.skipWaiting())
  );
});

// Activate Event
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Service Worker: Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Cache First Strategy
self.addEventListener('fetch', event => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached version if available
        if (response) {
          return response;
        }

        // Otherwise fetch from network
        return fetch(event.request)
          .then(response => {
            // Don't cache non-successful responses
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // Clone the response for caching
            const responseToCache = response.clone();

            caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(event.request, responseToCache);
              });

            return response;
          })
          .catch(() => {
            // Return offline page or empty response
            return new Response('Offline - Data from cache', {
              status: 503,
              statusText: 'Service Unavailable',
              headers: new Headers({
                'Content-Type': 'text/plain'
              })
            });
          });
      })
  );
});

// Background Sync for Data Sync
self.addEventListener('sync', event => {
  if (event.tag === 'sync-transactions') {
    event.waitUntil(
      // Sync transactions with backend
      fetchAndSyncData()
    );
  }
});

async function fetchAndSyncData() {
  try {
    // Get unsync data from IndexedDB or localStorage
    // Send to backend
    console.log('Background sync: Syncing transactions');
  } catch (error) {
    console.log('Background sync failed:', error);
  }
}

// Message Event for client communication
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }

  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: CACHE_NAME });
  }
});

// Periodic Sync for budget alerts (if supported)
self.addEventListener('periodicsync', event => {
  if (event.tag === 'budget-check') {
    event.waitUntil(
      checkBudgets()
    );
  }
});

async function checkBudgets() {
  try {
    // Check budgets and send notifications
    console.log('Periodic sync: Checking budgets');
  } catch (error) {
    console.log('Budget check failed:', error);
  }
}

// Push Notification
self.addEventListener('push', event => {
  const options = {
    body: 'You have a budget alert!',
    icon: '/frontend/icon-192x192.png',
    badge: '/frontend/icon-192x192.png',
    tag: 'budget-notification',
    requireInteraction: false
  };

  if (event.data) {
    try {
      const data = event.data.json();
      options.body = data.body || options.body;
      options.tag = data.tag || options.tag;
    } catch (e) {
      options.body = event.data.text() || options.body;
    }
  }

  event.waitUntil(
    self.registration.showNotification('Money Tracker Pro', options)
  );
});

// Notification Click
self.addEventListener('notificationclick', event => {
  event.notification.close();
  
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then(clientList => {
        // Check if client is already open
        for (let i = 0; i < clientList.length; i++) {
          const client = clientList[i];
          if (client.url === '/' && 'focus' in client) {
            return client.focus();
          }
        }
        // Otherwise open new window
        if (clients.openWindow) {
          return clients.openWindow('/frontend/index.html');
        }
      })
  );
});
