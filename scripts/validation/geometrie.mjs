/** Contrôle chiffré des poses : node scripts/validation/geometrie.mjs <ids|cat:x|tous> [instants=0.02,0.49]
 *  Donne la hauteur du point le plus bas de chaque région (peau estimée), les angles principaux et l'écart des mains et des pieds à leur cible. */
import fs from 'node:fs'
import { createServer } from 'vite'
const [quoi, inst = '0.02,0.49'] = process.argv.slice(2), U = inst.split(',').map(Number)
const v = await createServer({ server: { middlewareMode: true, hmr: false, ws: false, watch: null }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } })
const { MOUVEMENTS } = await v.ssrLoadModule('/src/data/mouvements/index.ts'), { Squelette } = await v.ssrLoadModule('/src/engine/skeleton/squelette.ts')
const sq = new Squelette(JSON.parse(fs.readFileSync(new URL('../../public/data/squelette.json', import.meta.url)))), f = (x) => (x * 100).toFixed(1), lu = (x) => (typeof x === 'function' ? x() : x)
if (quoi === 'repos') { sq.poser({}); for (const k of ['bassin', 'l5', 'l2', 't12', 't6', 't2', 'c7', 'tete', 'scapula-r', 'humerus-r', 'ulna-r', 'carpe-r', 'ph31-r', 'femur-r', 'tibia-r', 'patella-r', 'talus-r', 'pied-r', 'ort11-r']) console.log(k, sq.c(k).map(f).join(' ')); await v.close(); process.exit() }
/** Épaisseur de chair sous chaque repère, en mètres. */
const PTS = { talon: ['pied', [-0.074, 0.003, -0.078], 0], avantPied: ['pied', [-0.08, 0.004, 0.085], 0], genou: ['patella', null, 0.035], fesse: ['bassin', [-0.07, 0.9, -0.08], 0.06], dos: ['t6', [0, 1.3, -0.1], 0.03], ventre: ['l3', [0, 1.07, 0.11], 0.01], poitrine: ['sternum', null, 0.02], occiput: ['tete', [0, 1.65, -0.1], 0.01], coude: ['ulna', null, 0.03], main: ['ph31', null, 0.02] }
const RAD = Math.PI / 180, pire = []
for (const m of MOUVEMENTS.filter((m) => quoi === 'tous' || quoi.split(',').some((x) => x === m.id || x === `cat:${m.cat}`))) for (const u of U) {
  const im = m.image(u), o = im.O?.(sq); void o; let cible; sq.poser(im.P, (s) => (cible = im.O ? im.O(s) : {})); const bas = []
  for (const [k, [seg, p, e]] of Object.entries(PTS)) for (const s of ['r', 'l']) { const med = sq.ix.has(seg), nom = med ? seg : `${seg}-${s}`; if (med && s === 'l') continue; const q = p ?? sq.c(nom), w = sq.point(nom, !med && s === 'l' && p ? [-q[0], q[1], q[2]] : q); bas.push([k + (med ? '' : s === 'r' ? '.d' : '.g'), w[1] - e]) }
  const err = []; for (const s of ['d', 'g']) { const S = s === 'd' ? 'r' : 'l'; for (const [g, seg] of [['pied', 'pied'], ['main', 'carpe']]) { const c = cible?.[g]?.[s]; if (!c) continue; const p = lu(c.p), pt = c.point ?? (g === 'main' ? sq.prise(s).p : sq.c(`talus-${S}`)), w = sq.point(`${seg}-${S}`, pt), d = Math.hypot(...p.map((x, i) => x - w[i])); if (d > 0.012) err.push(`${g}.${s} à ${f(d)} cm`) } }
  const ang = ['racine.y', 'racine.z', 'hanche.flex.d', 'genou.d', 'cheville.d', 'genou.g', 'epaule.elev.d', 'coude.d', 'poignet.flex.d'].map((k) => `${k.replace('racine.', '')}=${k.startsWith('racine.y') || k.startsWith('racine.z') ? f(sq.P[k] ?? 0) : Math.round(sq.P[k] ?? sq.P[k.slice(0, -2)] ?? 0)}`).join(' ')
  bas.sort((a, b) => a[1] - b[1]); const g = sq.gravite(); if (err.length || bas[0][1] < -0.02) pire.push(`${m.id}@${u}`)
  console.log(`${m.id}@${u}  bas: ${bas.slice(0, 5).map((x) => `${x[0]} ${f(x[1])}`).join(', ')}  | cg z ${f(g[2])} | ${ang}${err.length ? '  !! ' + err.join(', ') : ''}`)
}
void RAD; if (pire.length) console.log('À revoir :', pire.join(' ')); await v.close()
