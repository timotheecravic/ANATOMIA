/** Planche de vues fixes : node scripts/validation/vues.mjs <sortie.png> '<json>' — json = [{ sys: { peau: 1, squelette: .2 }, ids: ['femur-r'], op: { 'femur-r': .5 }, c: [x, y, z], d: distance, t: azimut, p: hauteur, titre }] ; sans c : cadrage sur les ids. */
import { chromium } from 'playwright'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
const [out, js, col = '4', T = '520'] = process.argv.slice(2), L = JSON.parse(js), dir = fs.mkdtempSync('/tmp/vues-'), w = +T
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), c = await b.newContext({ viewport: { width: w, height: w }, locale: 'fr-FR' }); await c.addInitScript(() => localStorage.setItem('anatomia-accueil', '1')); const p = await c.newPage(); p.on('console', (m) => m.type() === 'error' && console.log(m.text().slice(0, 300)))
await p.goto((process.env.URL_APP ?? 'http://localhost:5173') + '/explorer?p=squelette&nu=1&test=1'); await p.waitForSelector('[data-pret="1"]', { timeout: 30000 }); await p.addStyleTag({ content: 'body *:not(:has(canvas[data-scene])):not(canvas[data-scene]) { visibility: hidden !important }' }); const f = []
for (const [i, v] of L.entries()) {
  const err = await p.evaluate(async (v) => {
    const { m, atlas, useScene, ctl } = window.ANATOMIA, sid = (x) => atlas.sidParId.get(x), man = [...(v.ids ?? []), ...Object.keys(v.op ?? {})].filter((x) => sid(x) === undefined); if (man.length) return 'inconnus : ' + man.join(' ')
    const S = useScene.getState(), cs = {}; for (const y of atlas.systemes) cs[y.id] = { v: (v.sys?.[y.id] ?? 0) > 0, o: v.sys?.[y.id] ?? 1, verrou: false, col: null }
    S.charger({ couches: cs, forcees: (v.ids ?? []).map(sid), masquees: (v.sans ?? []).map(sid), opacites: Object.fromEntries(Object.entries(v.op ?? {}).map(([k, x]) => [sid(k), x])), ...(v.coupe ? { coupe: { mode: 'aucune', pos: 0.5, a: 0, b: 0, inverse: false, plan: true, double: false, epaisseur: 0.12, ...v.coupe } } : {}) }); await new Promise((r) => setTimeout(r, 300))
    const g = m.camera; g.marges.g = g.marges.d = g.marges.h = g.marges.b = 0; g.projeter(); const pose = { t: v.t ?? 0, p: v.p ?? 1.5 }
    if (v.c) Object.assign(g.pose, { c: v.c, d: v.d, ...pose }); else { const b = atlas.bornes(v.ids.map(sid)); g.cadrer(b.min, b.max, { angle: [pose.t, pose.p], ms: 0, marge: v.marge ?? 1.1 }) }
    m.demander(); await new Promise((r) => setTimeout(r, 700)); for (let i = 0, n = 0; i < 60 && n < 3; i++) { m.demander(); await new Promise((r) => setTimeout(r, 80)); n = m.chargementDetail ? 0 : n + 1 } return null
  }, v)
  if (err) { console.log(i, err); continue }
  const n = `${dir}/${i}.png`; await p.locator('canvas[data-scene]').screenshot({ path: n }); f.push(n)
}
await b.close()
spawnSync('.venv/bin/python', ['-c', `import sys\nfrom PIL import Image\nF=[Image.open(x).convert('RGB') for x in sys.argv[3:]];c=min(int(sys.argv[2]),len(F));w=F[0].width;P=Image.new('RGB',(w*c,w*-(-len(F)//c)))\nfor i,x in enumerate(F):P.paste(x,(i%c*w,i//c*w))\nP.save(sys.argv[1])`, out, col, ...f], { stdio: 'inherit' })
