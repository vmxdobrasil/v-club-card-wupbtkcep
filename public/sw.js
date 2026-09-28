/**
 * Service Worker for V CLUB CARD PWA
 * Security rules:
 * - NEVER caches user credentials, sensitive personal data, tokens, financial data or authenticated API responses.
 * - Caches ONLY static assets (HTML shell, CSS, JS, fonts, static icons) and fallback offline page.
 */

const CACHE_NAME = 'vclubcard-static-v1'
const OFFLINE_URL = '/offline.html'

// Minimal static assets pre-cached on install
const PRECACHE_ASSETS = [
  '/',
  '/offline.html',
  '/manifest.webmanifest',
  '/favicon.ico',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/icons/shortcut-asaas.png',
  '/icons/shortcut-holder.png',
]

// Excluded paths from any caching
const NEVER_CACHE_PATTERNS = [
  /\/api\//i,
  /\/backend\//i,
  /\/auth/i,
  /\/realtime/i,
  /\/goskip\.dev/i,
  /\/asaas/i,
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
      .catch((err) => {
        console.warn('SW Precache error:', err)
      }),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)),
        )
      })
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  const url = new URL(req.url)

  // 1. Only handle GET requests
  if (req.method !== 'GET') {
    return
  }

  // 2. NEVER cache sensitive APIs, backend calls, PocketBase, Asaas or Skip Cloud endpoints
  for (const pattern of NEVER_CACHE_PATTERNS) {
    if (pattern.test(url.pathname) || pattern.test(url.href)) {
      return
    }
  }

  // 3. For navigation requests (HTML pages): Network-first with offline fallback
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).catch(async () => {
        const cache = await caches.open(CACHE_NAME)
        const offlineRes = await cache.match(OFFLINE_URL)
        return offlineRes || new Response('Offline', { status: 503, statusText: 'Offline' })
      }),
    )
    return
  }

  // 4. For static assets (JS, CSS, images, fonts): Stale-while-revalidate or Network-first
  if (
    url.origin === self.location.origin &&
    (url.pathname.startsWith('/assets/') ||
      url.pathname.startsWith('/icons/') ||
      url.pathname.endsWith('.js') ||
      url.pathname.endsWith('.css') ||
      url.pathname.endsWith('.png') ||
      url.pathname.endsWith('.svg') ||
      url.pathname.endsWith('.ico') ||
      url.pathname.endsWith('.woff2'))
  ) {
    event.respondWith(
      caches.match(req).then((cachedResponse) => {
        const fetchPromise = fetch(req)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              const resClone = networkResponse.clone()
              caches.open(CACHE_NAME).then((cache) => cache.put(req, resClone))
            }
            return networkResponse
          })
          .catch(() => cachedResponse)

        return cachedResponse || fetchPromise
      }),
    )
  }
})
