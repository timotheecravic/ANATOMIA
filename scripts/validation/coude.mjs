/** Cherche la meilleure direction du coude : node scripts/validation/coude.mjs <mouvement> <d|g> [instants]
 *  Affiche les cinq directions (monde) qui gardent l'épaule, l'avant-bras et le poignet le plus près de leur position neutre. */
import fs from 'node:fs'
import { createServer } from 'vite'
const [id, s = 'd', inst = '0.02,0.3,0.5,0.8'] = process.argv.slice(2), U = inst.split(',').map(Number), g = s === 'd' ? -1 : 1
const v = await createServer({ server: { middlewareMode: true, hmr: false, ws: false, watch: null }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } })
const { mouvement } = await v.ssrLoadModule('/src/data/mouvements/index.ts'), { Squelette } = await v.ssrLoadModule('/src/engine/skeleton/squelette.ts')
const sq = new Squelette(JSON.parse(fs.readFileSync(new URL('../../public/data/squelette.json', import.meta.url)))), m = mouvement(id), r = []
const LIM = { 'epaule.rot': [-85, 85], 'poignet.flex': [-75, 65], 'poignet.dev': [-25, 28], prono: [5, 155] }
const noter = (pole) => { let c = 0; const d = []; for (const u of U) { const im = m.image(u); sq.poser(im.P, (q) => { const o = im.O?.(q) ?? {}; return pole && o.main?.[s] ? { ...o, main: { ...o.main, [s]: { ...o.main[s], pole } } } : o }); for (const [k, [a, b]] of Object.entries(LIM)) { const x = sq.P[`${k}.${s}`] ?? sq.P[k] ?? 0; c += Math.max(0, a - x, x - b) } d.push(`rot ${Math.round(sq.P[`epaule.rot.${s}`])} pro ${Math.round(sq.P[`prono.${s}`])} pf ${Math.round(sq.P[`poignet.flex.${s}`])} pd ${Math.round(sq.P[`poignet.dev.${s}`])} el ${Math.round(sq.P[`epaule.elev.${s}`])}`) } return { c, d } }
const p0 = noter(null); console.log('actuel', p0.c.toFixed(0), p0.d.join(' | '))
for (let x = -1; x <= 1; x += 0.5) for (let y = -1; y <= 1; y += 0.5) for (let z = -1; z <= 1; z += 0.5) if (x || y || z) r.push({ p: [x * g, y, z], ...noter([x * g, y, z]) })
r.sort((a, b) => a.c - b.c); for (const x of r.slice(0, 5)) console.log(`[${x.p[0] * g} g, ${x.p[1]}, ${x.p[2]}]`, x.c.toFixed(0), x.d.join(' | ')); await v.close()
