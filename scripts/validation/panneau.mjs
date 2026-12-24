/** Texte et image des fiches : node scripts/validation/panneau.mjs <sortie.png> <approfondi|simple> "<id structure> <onglet>" … */
import { chromium } from 'playwright'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
const [out, niv, ...L] = process.argv.slice(2), dir = fs.mkdtempSync('/tmp/fiches-'), f = []
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), c = await b.newContext({ viewport: { width: 1200, height: 900 }, locale: 'fr-FR' }); await c.addInitScript(() => localStorage.setItem('anatomia-accueil', '1')); const p = await c.newPage(); p.on('pageerror', (e) => console.log(String(e).slice(0, 400)))
for (const l of L) { const [id, o] = l.split(' '); await p.goto(`http://localhost:5173/explorer?s=${id}&test=1`); await p.waitForSelector('[data-test="fiche"]', { timeout: 30000 }); await p.getByRole('button', { name: niv === 'simple' ? 'Simple' : 'Approfondi', exact: true }).or(p.getByRole('radio', { name: niv === 'simple' ? 'Simple' : 'Approfondi', exact: true })).first().click().catch(() => {}); await p.click(`[data-test="onglet-${o}"]`); await p.waitForTimeout(1200); console.log(`== ${id} ${o}\n${await p.textContent('#rubrique')}`); const n = `${dir}/${f.length}.png`; await p.screenshot({ path: n }); f.push(n) }
await b.close()
spawnSync('.venv/bin/python', ['-c', `import sys\nfrom PIL import Image\nF=[Image.open(x).convert('RGB') for x in sys.argv[2:]];c=min(4,len(F));w,h=F[0].size;P=Image.new('RGB',(w*c,h*-(-len(F)//c)))\nfor i,x in enumerate(F):P.paste(x,(i%c*w,i//c*h))\nP.save(sys.argv[1])`, out, ...f], { stdio: 'inherit' })
