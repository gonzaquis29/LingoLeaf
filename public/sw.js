// Guarda lo que no cambia (programa, fotos y audios ya vistos) para abrir más rápido, y muestra una página
// propia cuando no hay red. Las páginas con datos de la persona nunca se guardan aquí.
const STATIC = 'lingoleaf-static-v2'
const SHELL = ['/sin-conexion.html', '/manifest.json', '/icon-192.png']
const LIMIT = 250

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(STATIC).then((cache) => cache.addAll(SHELL)))
  self.skipWaiting()
})
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== STATIC).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})

async function cacheFirst(request) {
  const cache = await caches.open(STATIC)
  const hit = await cache.match(request)
  if (hit) return hit
  const response = await fetch(request)
  if (response.status === 200) {
    await cache.put(request, response.clone())
    const keys = await cache.keys()
    if (keys.length > LIMIT) await cache.delete(keys[SHELL.length])
  }
  return response
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== location.origin) return
  if (request.mode === 'navigate') event.respondWith(fetch(request).catch(() => caches.match('/sin-conexion.html')))
  else if (/^\/(_next\/static|photos|audio)\//.test(url.pathname) && !request.headers.has('range')) event.respondWith(cacheFirst(request))
})
