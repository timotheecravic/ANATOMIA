/** À la compilation : publie le catalogue compacté (src/data/compact.ts) et le fichier des voisins. */
import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'
import { compacter } from '../../src/data/compact.ts'
export function catalogue(): Plugin {
  let sortie = 'dist'
  return { name: 'anatomia-catalogue', apply: 'build', configResolved(c) { sortie = path.resolve(c.root, c.build.outDir) },
    closeBundle: { sequential: true, order: 'pre', handler() { const f = path.join(sortie, 'data/atlas.json'); if (!fs.existsSync(f)) return; const b = JSON.parse(fs.readFileSync(f, 'utf8')); if (!Array.isArray(b.s)) return; const { atlas, voisins } = compacter(b); fs.writeFileSync(f, JSON.stringify(atlas)); fs.writeFileSync(path.join(sortie, 'data/voisins.json'), JSON.stringify(voisins)) } } }
}
