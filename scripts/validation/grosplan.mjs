/** Gros plans d'une articulation en mouvement : node scripts/validation/grosplan.mjs <sortie.png> "<mouvement> <instant> <segment> <t> <p> <distance>" … [--sans : même vue sans la répulsion des os] */
import { chromium } from 'playwright'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
const [out, ...r] = process.argv.slice(2), sans = r.includes('--sans'), L = r.filter((x) => !x.startsWith('--')).map((x) => x.split(' ')), dir = fs.mkdtempSync('/tmp/gp-')
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), c = await b.newContext({ viewport: { width: 520, height: 520 }, locale: 'fr-FR' }); await c.addInitScript(() => localStorage.setItem('anatomia-accueil', '1')); const p = await c.newPage(); p.on('console', (m) => m.type() === 'error' && console.log(m.text().slice(0, 400)))
await p.goto('http://localhost:5173/explorer?p=muscles&nu=1'); await p.waitForSelector('[data-pret="1"]', { timeout: 30000 }); await p.evaluate(async () => { const A = window.ANATOMIA; window.J = await A.joueur(); window.L = await import('/src/data/mouvements/index.ts') }); const f = []; await p.addStyleTag({ content: 'body *:not(:has(canvas[data-scene])):not(canvas[data-scene]) { visibility: hidden !important }' })
for (const [i, [id, u, seg, t, ph, d]] of L.entries()) for (const k of sans ? [0, 1] : [1]) {
  await p.evaluate(async ([id, u, seg, t, ph, d, k]) => { const { m } = window.ANATOMIA; m.u.uPousse.value = k; window.J.charger(window.L.mouvement(id)); window.J.aller(u); const q = window.J.rig.sq.point(seg); m.camera.marges.g = m.camera.marges.d = m.camera.marges.h = m.camera.marges.b = 0; m.camera.projeter(); Object.assign(m.camera.pose, { t, p: ph, c: q, d }); m.demander(); await new Promise((r) => setTimeout(r, 350)); for (let i = 0, n = 0; i < 40 && n < 3; i++) { m.demander(); await new Promise((r) => setTimeout(r, 80)); n = m.chargementDetail ? 0 : n + 1 } }, [id, +u, seg, +t, +ph, +d, k])
  const n = `${dir}/${i}-${k}.png`; await p.locator('canvas[data-scene]').screenshot({ path: n }); f.push(n)
}
await b.close(); const col = sans ? 4 : Math.min(4, f.length)
spawnSync('.venv/bin/python', ['-c', `import sys\nfrom PIL import Image\nF=[Image.open(x).convert('RGB') for x in sys.argv[3:]];c=int(sys.argv[2]);w=F[0].width;P=Image.new('RGB',(w*c,w*-(-len(F)//c)))\nfor i,x in enumerate(F):P.paste(x,(i%c*w,i//c*w))\nP.save(sys.argv[1])`, out, String(col), ...f], { stdio: 'inherit' })
