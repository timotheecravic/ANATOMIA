/** Après la compilation : inventaire des ressources (taille, empreinte) et service worker correspondant. */
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'
const lister = (d: string, b = d): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((x) => (x.name.startsWith('.') ? [] : x.isDirectory() ? lister(path.join(d, x.name), b) : [path.relative(b, path.join(d, x.name)).split(path.sep).join('/')])).sort()
/** Fichiers indispensables, gardés dès la première visite. Tout le reste est chargé à l'usage ou sur demande. */
const SOCLE = (p: string) => p === 'index.html' || (/^assets\//.test(p) && (!/\.woff2?$/.test(p) || /latin/.test(p))) || /^(icone.*|manifest\.webmanifest|ressources\.json)$/.test(p) || /^data\/(atlas|fiches|voisins)\.json$/.test(p)
const IGNORE = (p: string) => /^(sw\.js|_headers|_redirects|robots\.txt|partage\.jpg|favicon\.ico|.*\.map)$/.test(p)
export function horsLigne(): Plugin {
  let sortie = 'dist', racine = '.'; const inventaire = (dir: string) => lister(dir).filter((p) => !IGNORE(p) && p !== 'ressources.json').map((p) => { const b = fs.readFileSync(path.join(dir, p)); return { p, t: b.length, h: createHash('sha256').update(b).digest('hex').slice(0, 10) } })
  const fiche = (l: { p: string; t: number; h: string }[]) => ({ v: createHash('sha256').update(l.map((x) => x.p + x.h).join()).digest('hex').slice(0, 10), app: l.filter((x) => SOCLE(x.p)).reduce((a, x) => a + x.t, 0), l: l.filter((x) => !SOCLE(x.p) && !/\.woff2?$/.test(x.p)).map((x) => [x.p, x.t, x.h]) })
  return {
    name: 'anatomia-hors-ligne',
    configResolved(c) { racine = c.root; sortie = path.resolve(c.root, c.build.outDir) },
    configureServer(s) { s.middlewares.use((q, r, n) => { if (q.url?.split('?')[0] !== '/ressources.json') return n(); r.setHeader('content-type', 'application/json'); r.end(JSON.stringify(fiche(inventaire(path.join(racine, 'public'))))) }) },
    closeBundle: { sequential: true, order: 'post', handler() {
      if (!fs.existsSync(path.join(sortie, 'index.html'))) return; const l = inventaire(sortie), f = fiche(l); fs.writeFileSync(path.join(sortie, 'ressources.json'), JSON.stringify(f))
      const app = [...l.filter((x) => SOCLE(x.p)).map((x) => x.p), 'ressources.json'], sw = fs.readFileSync(path.join(racine, 'src/sw/sw.js'), 'utf8').replace('__VERSION__', f.v).replace('__APP__', JSON.stringify(app)).replace('__RESS__', JSON.stringify(Object.fromEntries(f.l.map(([p, , h]) => [p, h])))); fs.writeFileSync(path.join(sortie, 'sw.js'), sw)
    } },
  }
}
