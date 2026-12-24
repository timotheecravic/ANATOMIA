/** Icônes tirées du logo vectoriel public/icone.svg : favicon.ico (A seul, transparent) et icônes d'application (A sur fond clair). node scripts/optimization/icones.mjs */
import fs from 'node:fs'
import { chromium } from 'playwright'
const svg = fs.readFileSync('public/icone.svg', 'utf8'), corps = svg.replace(/^<svg[^>]*>|<\/svg>\s*$/g, ''), b = await chromium.launch({ channel: 'chrome' })
/** `k` : part de la tuile occupée par le logo ; `r` : arrondi des coins sur 64. Le A est remonté d'un rien, son poids est en bas. */
const tuile = (k, r) => `<svg viewBox="0 0 64 64"><defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#E8EAFB"/></linearGradient></defs><rect width="64" height="64" rx="${r}" fill="url(#f)"/><g transform="translate(32 31.2) scale(${k}) translate(-32 -32)">${corps}</g></svg>`
const rendre = async (code, t) => { const p = await b.newPage({ viewport: { width: t, height: t } }); await p.setContent(`<style>*{margin:0}svg{width:${t}px;height:${t}px;display:block}</style>${code}`); const x = await p.screenshot({ omitBackground: true }); await p.close(); return x }
for (const [nom, t, k, r] of [['icone-180', 180, 0.72, 0], ['icone-192', 192, 0.72, 14.5], ['icone-512', 512, 0.72, 14.5], ['icone-masque-512', 512, 0.56, 0]]) fs.writeFileSync(`public/${nom}.png`, await rendre(tuile(k, r), t))
const T = [16, 32, 48], I = await Promise.all(T.map((t) => rendre(svg, t))), tete = Buffer.alloc(6 + 16 * T.length); tete.writeUInt16LE(1, 2); tete.writeUInt16LE(T.length, 4); let o = tete.length
T.forEach((t, i) => { const p = 6 + 16 * i; tete[p] = t; tete[p + 1] = t; tete.writeUInt16LE(1, p + 4); tete.writeUInt16LE(32, p + 6); tete.writeUInt32LE(I[i].length, p + 8); tete.writeUInt32LE(o, p + 12); o += I[i].length }); fs.writeFileSync('public/favicon.ico', Buffer.concat([tete, ...I]))
await b.close()
