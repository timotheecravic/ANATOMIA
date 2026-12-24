/** Ordre et durée des téléchargements au premier affichage, en 4G simulée : node scripts/validation/cascade.mjs [chemin] [mbit/s] [ms] [ralentissement du processeur] [base] */
import { chromium } from 'playwright'
const [u = '/explorer?p=muscles', mb = 9, lat = 85, cpu = 4, base = 'http://localhost:4180'] = process.argv.slice(2), b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), T = []
for (let k = 0; k < 3; k++) {
  const c = await b.newContext({ viewport: { width: 412, height: 839 }, deviceScaleFactor: 2, serviceWorkers: 'block' }), p = await c.newPage(), d = await c.newCDPSession(p); await d.send('Network.enable'); await d.send('Network.emulateNetworkConditions', { offline: false, latency: +lat, downloadThroughput: (mb * 1e6) / 8, uploadThroughput: (mb * 1e6) / 16 }); await d.send('Emulation.setCPUThrottlingRate', { rate: +cpu })
  const R = new Map(); let t0 = 0; d.on('Network.requestWillBeSent', (e) => { t0 ||= e.timestamp; R.set(e.requestId, { u: e.request.url.replace(base, ''), a: e.timestamp - t0 }) }); d.on('Network.loadingFinished', (e) => { const r = R.get(e.requestId); if (r) { r.z = e.timestamp - t0; r.o = e.encodedDataLength } })
  const t = Date.now(); await p.goto(`${base}${u}${u.includes('?') ? '&' : '?'}test=1`, { waitUntil: 'commit' }); await p.waitForFunction(() => window.ANATOMIA?.m.stats.triangles > 0 && document.querySelector('[data-pret="1"]'), undefined, { timeout: 60000, polling: 50 }); const s = Date.now() - t; T.push(s)
  if (!k) { await p.waitForTimeout(200); for (const r of R.values()) if (r.a * 1000 < s) console.log(`${(r.a * 1000).toFixed(0).padStart(5)} → ${(r.z * 1000 || 0).toFixed(0).padStart(5)} ms  ${((r.o ?? 0) / 1000).toFixed(0).padStart(5)} Ko  ${r.u.slice(0, 80)}`); console.log('tâches', await p.evaluate(() => performance.getEntriesByType('measure').map((m) => `${m.name} ${m.duration | 0}`).join(', '))) }
  await c.close()
}
await b.close(); console.log(`scène 3D : ${T.join(', ')} ms (médiane ${T.sort((a, b) => a - b)[1]})`)
