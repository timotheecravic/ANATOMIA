/** Place nécessaire en largeur pour chaque mouvement du corps entier, pour que rien ne sorte de l'écran d'un téléphone tenu droit.
 *  node scripts/rig/largeurs.mjs -> src/data/mouvements/largeurs.ts (à relancer quand une pose ou une vue change) */
import fs from 'node:fs'
import { createServer } from 'vite'
const v = await createServer({ server: { middlewareMode: true, hmr: false, ws: false, watch: null }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } })
const { MOUVEMENTS, CATEGORIES } = await v.ssrLoadModule('/src/data/mouvements/index.ts'), { Squelette } = await v.ssrLoadModule('/src/engine/skeleton/squelette.ts'), { largeur } = await v.ssrLoadModule('/src/engine/biomechanics/largeur.ts')
const sq = new Squelette(JSON.parse(fs.readFileSync('public/data/squelette.json'))), local = new Set(CATEGORIES.filter((c) => c[2] === 'articulaire').map((c) => c[0])), l = MOUVEMENTS.filter((m) => !local.has(m.cat) && (m.vue.d ?? 4) >= 3).map((m) => [m.id, Math.ceil(largeur(sq, m) * 50) / 50]).filter(([, k]) => k > 0.72)
fs.writeFileSync('src/data/mouvements/largeurs.ts', `/** Largeur à garder visible, par mouvement (0,72 par défaut). Fichier produit par scripts/rig/largeurs.mjs : ne pas modifier à la main. */\nexport const LARGEURS: Record<string, number> = { ${l.map(([i, k]) => `'${i}': ${k}`).join(', ')} }\n`)
console.log(l.length, 'mouvements élargis'); await v.close()
