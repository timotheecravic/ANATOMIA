/** Premier affichage plus rapide : sur une page 3D, demande dès le premier instant le code, le catalogue et les modèles
 *  qui seraient sinon découverts l'un après l'autre. L'empreinte de ce petit script est ajoutée à la politique de sécurité (_headers). */
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'
import { MODELES, MUSCLES } from '../../src/data/modeles-vues.ts'
const PAGES: [string, string][] = [['^/explorer', 'src/features/explorer/Explorer.tsx'], ['^/mouvements/.', 'src/features/mouvements/Lecteur.tsx'], ['^/physiologie/.', 'src/features/physiologie/Lecteur.tsx']]
const script = (codes: [string, string[]][], rig: string[]) => `(function(){var P=location.pathname,Q=new URLSearchParams(location.search),A=function(h,k){var e=document.createElement('link');if(k){e.rel='preload';e.as='fetch';if(k>1)e.fetchPriority='low'}else e.rel='modulepreload';e.crossOrigin='anonymous';e.href=h;document.head.appendChild(e)},C=${JSON.stringify(codes)},M=${JSON.stringify(MODELES)},R=${JSON.stringify(rig)},i,l;for(i=0;i<C.length;i++)if(new RegExp(C[i][0]).test(P)){C[i][1].forEach(function(h){A('/'+h)});A('/data/atlas.json',1);A('/data/fiches.json',1);l=i==1?M.muscles:i==2?[]:Q.has('s')||Q.has('g')||Q.has('r')||Q.has('sys')||Q.has('scene')||Q.has('reprendre')||Q.has('config')?['squelette']:M[Q.get('p')||''];(l||[]).forEach(function(s){A('/models/leger/'+s+'.glb',2)});if(i==1)A('/data/squelette.json',1),R.forEach(function(s){A('/models/rig/'+s,2)});break}})()`
export function amorce(): Plugin {
  let sortie = 'dist', empreinte = '', publics = 'public'
  return {
    name: 'anatomia-amorce', apply: 'build',
    configResolved(c) { sortie = path.resolve(c.root, c.build.outDir); publics = c.publicDir },
    transformIndexHtml: { order: 'post', handler(html, ctx) {
      const b = Object.values(ctx.bundle ?? {}).filter((x) => x.type === 'chunk'), parNom = new Map(b.map((x) => [x.fileName, x])), entree = b.find((x) => x.isEntry)
      const suite = (f: string, vus: Set<string>) => { if (vus.has(f)) return vus; vus.add(f); for (const i of parNom.get(f)?.imports ?? []) suite(i, vus); return vus }
      const deja = suite(entree!.fileName, new Set()), codes = PAGES.map(([re, m]) => { const c = b.find((x) => x.facadeModuleId?.split(path.sep).join('/').endsWith(m)); if (!c) throw new Error(`Page introuvable : ${m}`); return [re, [...suite(c.fileName, new Set())].filter((f) => !deja.has(f))] as [string, string[]] })
      const rig = fs.readdirSync(path.join(publics, 'models/rig')).filter((f) => new RegExp(`^l-(${MUSCLES.join('|')})[-.]`).test(f))
      const js = script(codes, rig); empreinte = createHash('sha256').update(js).digest('base64'); return html.replace('<script type="module"', () => `<script>${js}</script>\n    <script type="module"`)
    } },
    closeBundle: { sequential: true, order: 'pre', handler() { const f = path.join(sortie, '_headers'); if (empreinte && fs.existsSync(f)) fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace("script-src 'self'", `script-src 'self' 'sha256-${empreinte}'`)) } },
  }
}
