/** Fluidité mesurée dans Chrome, scène en lecture et caméra en rotation. Une page à la fois pour ne pas fausser la mesure.
 *  node scripts/validation/fluidite.mjs [--l=1440 --h=900 --dpr=2 --cpu=4 --base=http://localhost:5173 --json=sortie.json] /url1 /url2 … */
import fs from 'node:fs'
import { chromium } from 'playwright'
const A = process.argv.slice(2), o = Object.fromEntries(A.filter((x) => x.startsWith('--')).map((x) => x.slice(2).split('='))), U = A.filter((x) => !x.startsWith('--')), base = o.base ?? 'http://localhost:5173'
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), out = []
for (const u of U) {
  const c = await b.newContext({ viewport: { width: +(o.l ?? 1440), height: +(o.h ?? 900) }, deviceScaleFactor: +(o.dpr ?? 2) }), p = await c.newPage(); p.on('pageerror', (e) => console.log('ERREUR', u, e.message)); if (o.cpu) await (await c.newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: +o.cpu }); const t0 = Date.now(); await p.goto(`${base}${u}${u.includes('?') ? '&' : '?'}test=1`); await p.waitForSelector('[data-pret="1"]', { state: 'attached', timeout: 30000 }); const pret = Date.now() - t0; await p.waitForTimeout(1200)
  const r = await p.evaluate(async () => { const m = window.ANATOMIA.m, d = []; let l = performance.now(); const t0 = l; await new Promise((ok) => { const f = (n) => { d.push(n - l); l = n; m.camera.rotation(2, 0); if (n - t0 < 2500) requestAnimationFrame(f); else ok() }; requestAnimationFrame(f) }); d.sort((a, b) => a - b); const s = d.reduce((a, b) => a + b, 0); return { ips: Math.round(d.length / (s / 1000)), median: +d[d.length >> 1].toFixed(1), p95: +d[Math.floor(d.length * 0.95)].toFixed(1), pire: +d[d.length - 1].toFixed(1), triangles: m.stats.triangles, appels: m.stats.appels ?? m.stats.calls } })
  out.push({ url: u, pret, ...r }); console.log(u.padEnd(58), `prêt ${String(pret).padStart(5)} ms`, `${r.ips} ips`, `méd ${r.median}`, `p95 ${r.p95}`, `pire ${r.pire}`, `${Math.round(r.triangles / 1000)}k tri`); await c.close()
}
await b.close(); if (o.json) fs.writeFileSync(o.json, JSON.stringify(out, null, 1))
