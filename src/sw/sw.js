/* Service worker d'Anatomia : interface disponible hors connexion, ressources gardées au fil de l'usage ou téléchargées à la demande. */
const VERSION = '__VERSION__', APP = __APP__, RESS = __RESS__
const BASE = new URL('./', self.location.href).pathname, C_APP = `anatomia-app-${VERSION}`, C_RES = 'anatomia-ressources'
const cle = (p) => `${BASE}${p}?v=${RESS[p]}`
self.addEventListener('install', (e) => e.waitUntil(caches.open(C_APP).then((c) => c.addAll(APP.map((p) => new Request(BASE + p, { cache: p.startsWith('assets/') ? 'default' : 'reload' }))))))
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('anatomia-app-') && n !== C_APP) await caches.delete(n)
  // une ressource modifiée change d'empreinte : l'ancienne copie est supprimée, les autres restent valables
  const c = await caches.open(C_RES), bons = new Set(Object.keys(RESS).map(cle)); for (const r of await c.keys()) { const u = new URL(r.url); if (!bons.has(u.pathname + u.search)) await c.delete(r) }
  await self.clients.claim()
})()))
self.addEventListener('message', (e) => { if (e.data === 'passer') self.skipWaiting(); if (e.data === 'version') e.ports[0]?.postMessage(VERSION) })
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(BASE) || u.searchParams.has('v')) return
  const p = decodeURIComponent(u.pathname.slice(BASE.length))
  if (r.mode === 'navigate') { e.respondWith(caches.open(C_APP).then((c) => c.match(`${BASE}index.html`)).then((x) => x ?? fetch(r))); return }
  if (APP.includes(p)) { e.respondWith(caches.open(C_APP).then((c) => c.match(BASE + p)).then((x) => x ?? fetch(r))); return }
  if (!RESS[p]) return
  e.respondWith((async () => {
    const c = await caches.open(C_RES), x = await c.match(cle(p)); if (x) return x
    try { const n = await fetch(r); if (n.ok) { const k = n.clone(); e.waitUntil(c.put(cle(p), k).catch(() => {})) } return n } catch (err) { if (err && err.name === 'AbortError') throw err; return new Response('Hors connexion', { status: 503, statusText: 'Hors connexion', headers: { 'x-hors-connexion': '1' } }) }
  })())
})
