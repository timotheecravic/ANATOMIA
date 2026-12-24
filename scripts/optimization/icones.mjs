/** Icônes PNG tirées de l'icône vectorielle originale : node scripts/optimization/icones.mjs */
import fs from 'node:fs'
import { chromium } from 'playwright'
const svg = fs.readFileSync('public/icone.svg', 'utf8'), plein = svg.replace('rx="9"', 'rx="0"'), b = await chromium.launch({ channel: 'chrome' })
for (const [nom, t, masque] of [['icone-180', 180, 1], ['icone-192', 192, 0], ['icone-512', 512, 0], ['icone-masque-512', 512, 2]]) {
  const p = await b.newPage({ viewport: { width: t, height: t } }), s = masque === 2 ? plein.replace(/(<rect[^>]*\/>)(.*)(<\/svg>)/s, '$1<g transform="translate(16 16) scale(.74) translate(-16 -16)">$2</g>$3') : masque ? plein : svg
  await p.setContent(`<style>*{margin:0}svg{width:${t}px;height:${t}px;display:block}</style>${s}`); await p.screenshot({ path: `public/${nom}.png`, omitBackground: true }); await p.close()
}
await b.close()
