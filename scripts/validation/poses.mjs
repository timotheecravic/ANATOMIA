/** Captures de poses du squelette articulé. node scripts/validation/poses.mjs <dossier> <poses.json>
 *  poses.json : { "l":600,"h":900, "vues":[{ "nom":"genou", "pr":"muscles", "P":{...}, "O":"code JS facultatif", "cam":{"t":0.6,"p":0.1,"c":[0,0.5,0],"d":2} }] } */
import fs from 'node:fs'
import { chromium } from 'playwright'
const [dir, f] = process.argv.slice(2), J = JSON.parse(fs.readFileSync(f, 'utf8')); fs.mkdirSync(dir, { recursive: true })
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const groupes = new Map(); for (const v of J.vues) { const k = v.pr ?? 'corps'; if (!groupes.has(k)) groupes.set(k, []); groupes.get(k).push(v) }
await Promise.all([...groupes].map(async ([pr, vues]) => {
  const c = await b.newContext({ viewport: { width: J.l ?? 600, height: J.h ?? 900 }, locale: 'fr-FR' }), p = await c.newPage(); p.on('pageerror', (e) => console.log('ERREUR', e.message)); p.on('console', (m) => m.type() === 'error' && console.log(m.text().slice(0, 300)))
  await p.goto(`http://localhost:5173/explorer?p=${pr}&nu=1`); await p.waitForSelector('[data-pret="1"]', { timeout: 25000 }).catch(() => console.log('jamais prêt', pr)); await p.evaluate(async () => { const r = await window.ANATOMIA.rig(); await r.activer(); window.R = r })
  for (const v of vues) { const x = await p.evaluate(async (v) => { const { m } = window.ANATOMIA; const o = v.O ? new Function('sq', `return (${v.O})`)(window.R.sq) : undefined; window.R.poser(v.P ?? {}, o); Object.assign(m.camera.pose, v.cam ?? {}); m.demander(); await new Promise((r) => setTimeout(r, 350)); return v.dit ? new Function('R', `return ${v.dit}`)(window.R) : undefined }, v); if (x !== undefined) console.log(v.nom, JSON.stringify(x)); await p.locator('canvas[data-scene]').screenshot({ path: `${dir}/${v.nom}.png` }) }
}))
await b.close()
