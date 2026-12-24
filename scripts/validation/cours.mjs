/** Photographie chaque étape des visites pour les relire d'un coup d'œil (serveur de développement lancé).
 *  node scripts/validation/cours.mjs <dossier> <visite> [visite…] [--niveau=essentiel|lycee|sup] [--l=1440] [--h=900] [--sombre] */
import { chromium } from 'playwright'
import fs from 'node:fs'
const [dir, ...r] = process.argv.slice(2), o = Object.fromEntries(r.filter((x) => x.startsWith('--')).map((x) => x.slice(2).split('='))), ids = r.filter((x) => !x.startsWith('--')); fs.mkdirSync(dir, { recursive: true })
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const c = await b.newContext({ viewport: { width: +(o.l ?? 1440), height: +(o.h ?? 900) }, colorScheme: 'sombre' in o ? 'dark' : 'light', locale: 'fr-FR' }), p = await c.newPage()
p.on('pageerror', (e) => console.log('[erreur]', e.message.slice(0, 300))); p.on('console', (m) => { if (m.type() === 'error') console.log('[console]', m.text().slice(0, 300)) })
for (const id of ids) { await p.goto(`http://localhost:5173/apprendre/visite/${id}?test=1`); await p.waitForSelector('[data-pret="1"]', { state: 'attached', timeout: 25000 }).catch(() => console.log(id, 'jamais prêt'))
  if (o.niveau) await p.getByRole('radio', { name: { essentiel: 'Essentiel', lycee: 'Lycée', sup: 'Supérieur' }[o.niveau] }).click().catch(() => p.getByText({ lycee: 'Lycée', sup: 'Supérieur', essentiel: 'Essentiel' }[o.niveau], { exact: true }).click())
  for (let k = 1; ; k++) { const s = p.locator('[data-test="suivant"]'); if (!(await s.count())) break; await s.click(); await p.waitForTimeout(1650); await p.screenshot({ path: `${dir}/${id}-${String(k).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 80 }) } }
await b.close()
