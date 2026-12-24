/** Planche d'un processus à plusieurs instants : node scripts/validation/films.mjs <sortie.png> "<id> <instant> <instant>…" … */
import { chromium } from 'playwright'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
const [out, ...L] = process.argv.slice(2), dir = fs.mkdtempSync('/tmp/films-'), f = []
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), c = await b.newContext({ viewport: { width: 900, height: 640 }, locale: 'fr-FR' }); await c.addInitScript(() => localStorage.setItem('anatomia-accueil', '1')); const p = await c.newPage(); p.on('console', (m) => m.type() === 'error' && console.log(m.text().slice(0, 400))); p.on('pageerror', (e) => console.log(String(e).slice(0, 400))); let col = 1
for (const l of L) { const [id, ...T] = l.split(' '); col = Math.max(col, T.length); await p.goto(`http://localhost:5173/physiologie/${id}?test=1`); await p.waitForSelector('[data-pret="1"]', { timeout: 30000, state: 'attached' }); await p.waitForTimeout(1500)
  for (const t of T) { await p.evaluate((t) => { const r = document.querySelector('[data-test="chronologie"] input, input[data-test="chronologie"], input[type=range]'); if (!r) return; const s = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; s.call(r, String(+r.min + (+r.max - +r.min) * t)); r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })) }, +t); await p.waitForTimeout(900); const n = `${dir}/${f.length}.png`; await p.screenshot({ path: n }); f.push(n) } }
await b.close()
spawnSync('.venv/bin/python', ['-c', `import sys\nfrom PIL import Image\nF=[Image.open(x).convert('RGB') for x in sys.argv[3:]];c=int(sys.argv[2]);w,h=F[0].size;P=Image.new('RGB',(w*c,h*-(-len(F)//c)))\nfor i,x in enumerate(F):P.paste(x,(i%c*w,i//c*h))\nP.save(sys.argv[1])`, out, String(col), ...f], { stdio: 'inherit' })
