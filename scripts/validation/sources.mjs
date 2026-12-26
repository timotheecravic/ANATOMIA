/** Recopie dans docs/SOURCES.md les études et chapitres cités par l'application. node scripts/validation/sources.mjs */
import fs from 'node:fs'
import { createServer } from 'vite'
const v = await createServer({ server: { middlewareMode: true, hmr: false, ws: false, watch: null }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } }), F = 'docs/SOURCES.md'
const { ETUDES } = await v.ssrLoadModule('/src/data/mouvements/sources.ts'), { REFS, lienRef } = await v.ssrLoadModule('/src/data/processus/sources.ts'); await v.close()
const mv = Object.values(ETUDES).map((e) => `- ${e.ref}${e.pmid ? ` ([PubMed ${e.pmid}](https://pubmed.ncbi.nlm.nih.gov/${e.pmid}/))` : ''}`), ph = Object.entries(REFS).map(([k, r]) => `- ${r.ref} ([${r.pmid ? `PubMed ${r.pmid}` : 'lire'}](${lienRef(k)}))`)
let s = fs.readFileSync(F, 'utf8'); const remplacer = (titre, l) => { const i = s.indexOf(`## ${titre}`), a = s.indexOf('\n- ', i) + 1, m = s.slice(a).match(/\n(?!- )/); if (i < 0 || !a) throw new Error(titre); s = s.slice(0, a) + l.join('\n') + s.slice(m ? a + m.index : s.length) }
remplacer(process.argv[2] ?? 'Études sur les mouvements', mv); remplacer('Physiologie', ph); fs.writeFileSync(F, s); console.log(mv.length, 'études,', ph.length, 'références')
