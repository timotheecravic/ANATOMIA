// Mesure rapide de fluidité dans Chrome (rotation continue), serveur de dev lancé. Usage : node perf-dev.mjs [url] [largeur] [hauteur] [dpr]
import { chromium } from '@playwright/test'
const [url = 'http://localhost:5173/', w = 1440, h = 900, dpr = 2] = process.argv.slice(2)
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dpr }); p.on('pageerror', (e) => console.log('ERREUR', e.message))
const t0 = Date.now(); await p.goto(url); await p.waitForFunction(() => window.M?.stats.triangles > 1000); console.log('premier affichage', Date.now() - t0, 'ms')
await p.waitForTimeout(4000)
const m = await p.evaluate(async () => { const M = window.M, d = []; let l = performance.now(); await new Promise((ok) => { const f = (n) => { d.push(n - l); l = n; M.camera.rotation(4, 0.2); d.length < 180 ? requestAnimationFrame(f) : ok() }; requestAnimationFrame(f) }); d.sort((a, b) => a - b); const g = M.renderer.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'); return { mediane: d[90].toFixed(1), p95: d[171].toFixed(1), ...M.stats, gpu: g.getParameter(e.UNMASKED_RENDERER_WEBGL) } })
console.log(m); await b.close()
