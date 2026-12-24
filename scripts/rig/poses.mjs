/** Rejoue les mouvements hors navigateur et écrit la position de chaque segment osseux et le gonflement de chaque muscle.
 *  SEULS=id,id node scripts/rig/poses.mjs : seulement ces mouvements, pour régler une pose.
 *  node scripts/rig/poses.mjs [instants par mouvement = 9] -> sources/work/rig/poses.bin + poses.json (lus par collisions.cpp) */
import fs from 'node:fs'
import { createServer } from 'vite'
const n = +(process.argv[2] ?? 9), W = new URL('../../sources/work/rig/', import.meta.url)
const v = await createServer({ server: { middlewareMode: true, hmr: false, ws: false, watch: null }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } })
const { MOUVEMENTS } = await v.ssrLoadModule('/src/data/mouvements/index.ts'), { Squelette } = await v.ssrLoadModule('/src/engine/skeleton/squelette.ts'), { add, qr } = await v.ssrLoadModule('/src/engine/skeleton/quat.ts')
const D = JSON.parse(fs.readFileSync(new URL('../../public/data/squelette.json', import.meta.url))), sq = new Squelette(D), L = Object.entries(D.m)
const lon = (pts) => { let l = 0, a = null; for (const x of pts) { let s = [0, 0, 0]; for (const [i, w] of x.slice(3)) { const r = add(qr(sq.q[i], x.slice(0, 3)), sq.t[i]); s = [s[0] + r[0] * w, s[1] + r[1] * w, s[2] + r[2] * w] } if (a) l += Math.hypot(s[0] - a[0], s[1] - a[1], s[2] - a[2]); a = s } return l }
sq.poser({}); const repos = L.map(([, [, p]]) => lon(p)), noms = [], os = [], go = [], ou = []
const noter = (nom) => { noms.push(nom); ou.push(...sq.ouverture()); for (let i = 0; i < sq.n; i++) os.push(...sq.q[i], ...sq.t[i]); L.forEach(([, [, p]], i) => { const k = repos[i] ? lon(p) / repos[i] : 1; go.push(Math.abs(k - 1) < 0.004 ? 0 : 1 / Math.sqrt(Math.min(1.7, Math.max(0.5, k))) - 1) }) }
noter('repos@0')
const choix = process.env.SEULS?.split(',')
for (const m of MOUVEMENTS) {
  if (choix && !choix.includes(m.id)) continue
  // les mouvements symétriques dans le temps passent deux fois par la même pose : instants décalés
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, im = m.image(u); sq.poser(im.P, im.O); noter(`${m.id}@${u.toFixed(3)}`) }
  if (m.angle) for (const x of [m.angle.min, m.angle.max]) { sq.poser(m.angle.pose(x)); noter(`${m.id}@${x}°`) }
}
fs.writeFileSync(new URL('poses.bin', W), new Uint8Array(new Float32Array([...os, ...go, ...ou]).buffer)); fs.writeFileSync(new URL('poses.json', W), JSON.stringify({ n: sq.n, muscles: L.map((x) => +x[0]), noms }))
console.log(noms.length, 'poses,', sq.n, 'segments,', L.length, 'muscles'); await v.close()
