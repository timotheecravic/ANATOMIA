/** Capture d'écran d'une page de l'application avec un vrai GPU.
 *  node scripts/validation/voir.mjs <sortie.png> <url> [--t=clair|sombre] [--l=1440] [--h=900] [--js="code"] [--attente=ms] [--tactile] [--dpr=1] */
import { chromium } from 'playwright'
const [out, url, ...r] = process.argv.slice(2), o = Object.fromEntries(r.map((x) => { const [k, ...v] = x.replace(/^--/, '').split('='); return [k, v.join('=') || '1'] }))
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const c = await b.newContext({ viewport: { width: +(o.l ?? 1440), height: +(o.h ?? 900) }, deviceScaleFactor: +(o.dpr ?? 1), colorScheme: o.t === 'sombre' ? 'dark' : 'light', hasTouch: !!o.tactile, isMobile: !!o.tactile, locale: 'fr-FR' }), p = await c.newPage()
const vus = new Map(); p.on('console', (m) => { const n = (vus.get(m.text()) ?? 0) + 1; vus.set(m.text(), n); if (n === 1 && ['error', 'warning'].includes(m.type())) console.log(`[${m.type()}]`, m.text().slice(0, 600)) }); p.on('pageerror', (e) => console.log('[erreur]', e.stack?.slice(0, 900)))
const base = o.base ?? 'http://localhost:5173'; await p.goto(base + url, { waitUntil: 'load' })
if (/explorer|comparer|mouvements\/|physiologie\/|apprendre\/(quiz|visite|reassemblage)/.test(url)) await p.waitForSelector("[data-pret=\"1\"]", { state: "attached", timeout: 25000 }).catch(() => console.log('jamais prêt'))
await p.waitForTimeout(+(o.attente ?? 1500))
if (o.js) { const x = await p.evaluate(async (s) => { const F = Object.getPrototypeOf(async function () {}).constructor; return await new F(s)() }, o.js); if (x !== undefined) console.log(JSON.stringify(x, null, 1)); await p.waitForTimeout(+(o.apres ?? 1200)) }
await p.screenshot({ path: out }); await b.close()
