/** Plusieurs captures dans la même page, pour vérifier une suite d'actions.
 *  node scripts/validation/serie.mjs <dossier> <scenario.json> ; scénario : [{url?, js?, attente?, nom?, l?, h?}] */
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'
const [dir, f, theme] = process.argv.slice(2), L = JSON.parse(readFileSync(f, 'utf8')), b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const o = L[0]?.ctx ?? {}, c = await b.newContext({ viewport: { width: o.l ?? 1440, height: o.h ?? 900 }, deviceScaleFactor: o.dpr ?? 1, colorScheme: theme === 'sombre' ? 'dark' : 'light', hasTouch: !!o.tactile, isMobile: !!o.tactile, locale: 'fr-FR' }), p = await c.newPage()
const vus = new Map(); p.on('console', (m) => { const n = (vus.get(m.text()) ?? 0) + 1; vus.set(m.text(), n); if (n === 1 && ['error', 'warning'].includes(m.type())) console.log(`[${m.type()}]`, m.text().slice(0, 500)) }); p.on('pageerror', (e) => console.log('[erreur]', e.stack?.slice(0, 700)))
for (const s of L) {
  try {
    if (s.url) { await p.goto('http://localhost:5173' + s.url, { waitUntil: 'load' }); if (/explorer|comparer|mouvements\/|physiologie\/|quiz|visite/.test(s.url)) await p.waitForSelector('[data-pret="1"]', { timeout: 25000 }) }
    if (s.clic) await p.click(s.clic, { timeout: 4000, button: s.bouton ?? 'left', position: s.pos }); if (s.xy) await p.mouse.click(s.xy[0], s.xy[1], { button: s.bouton ?? 'left' }); if (s.survol) await p.mouse.move(s.survol[0], s.survol[1], { steps: 4 }); if (s.texte) await p.keyboard.type(s.texte); if (s.touche) await p.keyboard.press(s.touche)
    if (s.js) { const x = await p.evaluate(async (t) => { const F = Object.getPrototypeOf(async function () {}).constructor; return await new F('A', 'S', t)(window.ANATOMIA, window.ANATOMIA?.useScene.getState()) }, s.js); if (x !== undefined) console.log(s.nom ?? '', JSON.stringify(x)) }
    await p.waitForTimeout(s.attente ?? 1300); if (s.nom) await p.screenshot({ path: `${dir}/${s.nom}.png` })
  } catch (e) { console.log('ECHEC', s.nom ?? JSON.stringify(s).slice(0, 80), String(e).slice(0, 300)); if (s.nom) await p.screenshot({ path: `${dir}/${s.nom}.png` }) }
}
await b.close()
