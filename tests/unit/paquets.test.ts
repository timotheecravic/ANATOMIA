import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { aRetirer, cle, contenu, etatPaquet, PAQUETS, placeSuffisante, poids, taille, type Fichier } from '@/data/paquets'
const lister = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((x) => (x.isDirectory() ? lister(path.join(d, x.name)) : [path.relative('public', path.join(d, x.name))]))
const L: Fichier[] = lister('public').map((p) => [p, fs.statSync(path.join('public', p)).size, 'abc'])
describe('ensembles hors connexion', () => {
  it('chaque ensemble contient des modèles et a une taille raisonnable', () => { for (const p of PAQUETS) { const c = contenu(p.id, L); expect(c.some((f) => f[0].startsWith('models/')), p.id).toBe(true); expect(poids(c), p.id).toBeGreaterThan(1e6); expect(poids(c), p.id).toBeLessThan(40e6) } })
  it('un ensemble détaillé contient toujours le modèle léger des mêmes systèmes', () => { for (const p of PAQUETS) { const c = contenu(p.id, L).map((f) => f[0]); for (const d of c.filter((x) => x.startsWith('models/detail/'))) expect(c, `${p.id} ${d}`).toContain(d.replace('detail', 'leger').replace(/-[a-z]+\.glb$|\.glb$/, '.glb')) } })
  it('tous les fichiers de modèles appartiennent à au moins un ensemble précis', () => { const vus = new Set(PAQUETS.filter((p) => p.id !== 'tout').flatMap((p) => contenu(p.id, L).map((f) => f[0]))); const seuls = L.map((f) => f[0]).filter((f) => f.startsWith('models/') && !vus.has(f)); expect(seuls.every((f) => /peau-[ct]|attaches/.test(f)), seuls.join()).toBe(true) })
  it('état : absent, partiel, complet', () => { const c = contenu('squelette', L); expect(etatPaquet('squelette', L, new Set()).fait).toBe(0); const m = etatPaquet('squelette', L, new Set(c.slice(0, 3).map(cle))); expect(m.complet).toBe(false); expect(m.reste.length).toBe(c.length - 3); expect(etatPaquet('squelette', L, new Set(c.map(cle))).complet).toBe(true) })
  it('une empreinte différente compte comme absente', () => { expect(etatPaquet('squelette', L.map((f) => [f[0], f[1], 'neuf'] as Fichier), new Set(contenu('squelette', L).map(cle))).fait).toBe(0) })
  it('supprimer un ensemble garde les fichiers des autres', () => { const r = aRetirer('muscles', L, ['muscles', 'squelette']).map((f) => f[0]), g = contenu('squelette', L).map((f) => f[0]); expect(r.length).toBeGreaterThan(0); expect(r.some((x) => g.includes(x))).toBe(false); expect(aRetirer('muscles', L, ['muscles']).length).toBe(contenu('muscles', L).length) })
  it('quota et tailles lisibles', () => { expect(placeSuffisante(10e6, { usage: 0, quota: 10.5e6 })).toBe(false); expect(placeSuffisante(10e6, { usage: 0, quota: 20e6 })).toBe(true); expect(placeSuffisante(1e9, {})).toBe(true); expect(taille(4.26e6)).toBe('4,3 Mo'); expect(taille(28.1e6)).toBe('28 Mo'); expect(taille(2500)).toBe('3 Ko') })
})
