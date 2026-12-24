/** Sert dist/ comme le ferait l'hébergeur : applique _headers et _redirects. Usage : node scripts/servir.mjs [port] */
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
const D = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist'), port = +(process.argv[2] ?? 4180)
const T = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json', webmanifest: 'application/manifest+json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', ico: 'image/x-icon', webp: 'image/webp', woff2: 'font/woff2', glb: 'model/gltf-binary', bin: 'application/octet-stream' }
/** Relu après chaque compilation : l'empreinte du script de démarrage change avec lui. */
let regles = [], date = 0
function relire() { const t = fs.statSync(path.join(D, '_headers')).mtimeMs; if (t === date) return; date = t; regles = []; for (const l of fs.readFileSync(path.join(D, '_headers'), 'utf8').split('\n')) { if (!l.trim() || l.startsWith('#')) continue; if (l.startsWith('/')) regles.push([new RegExp(`^${l.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`), {}]); else { const i = l.indexOf(':'); regles.at(-1)[1][l.slice(0, i).trim()] = l.slice(i + 1).trim() } } }
relire()
http.createServer((q, r) => {
  relire(); const u = decodeURIComponent(new URL(q.url, 'http://x').pathname); let f = path.join(D, u)
  if (!f.startsWith(D + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(D, 'index.html')
  const e = path.extname(f).slice(1), h = { 'Content-Type': T[e] ?? 'application/octet-stream' }; for (const [x, k] of regles) if (x.test(u)) Object.assign(h, k)
  let b = fs.readFileSync(f); if (/^(html|js|css|json|svg|webmanifest)$/.test(e) && /gzip/.test(q.headers['accept-encoding'] ?? '')) { b = gzipSync(b); h['Content-Encoding'] = 'gzip' }
  r.writeHead(200, { ...h, 'Content-Length': b.length }); r.end(q.method === 'HEAD' ? undefined : b)
}).listen(port, '127.0.0.1', () => console.log(`Anatomia : http://localhost:${port}`))
