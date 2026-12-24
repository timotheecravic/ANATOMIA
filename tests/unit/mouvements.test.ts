/** Cohérence des textes de la bibliothèque de mouvements : identifiants, muscles, études, phases, conseils. */
import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { MOUVEMENTS_RECHERCHE } from '@/data/catalogue-mouvements'
import { CATEGORIES, mouvement, MOUVEMENTS, MUSCLES } from '@/data/mouvements'
import { CONSEILS, GROUPES, MATERIELS, NIVEAUX } from '@/data/mouvements/conseils'
import { ETUDES } from '@/data/mouvements/sources'
const genre = (cat: string) => CATEGORIES.find((c) => c[0] === cat)![2]
describe('bibliothèque de mouvements', () => {
  it('a des identifiants uniques, des catégories et des muscles connus', () => {
    expect(new Set(MOUVEMENTS.map((m) => m.id)).size).toBe(MOUVEMENTS.length); expect(MOUVEMENTS.length).toBeGreaterThan(150)
    const d: string[] = []; for (const m of MOUVEMENTS) { if (!CATEGORIES.some((c) => c[0] === m.cat)) d.push(`${m.id} catégorie ${m.cat}`); const L = [...m.muscles, ...m.phases.flatMap((p) => p.roles ?? [])]; for (const [k] of L) if (!MUSCLES[k]) d.push(`${m.id} muscle ${k}`); if (new Set(m.muscles.map((x) => `${x[0]}${x[3] ?? ''}`)).size !== m.muscles.length) d.push(`${m.id} muscle en double`); if (!m.muscles.some((x) => x[1] === 'moteur' || x[1] === 'etire')) d.push(`${m.id} sans muscle principal`) }
    expect(d).toEqual([])
  })
  it('ne cite que des études connues, et chaque étude sert', () => {
    const cite = new Set(MOUVEMENTS.flatMap((m) => [...m.sources, m.angle?.src ?? ''])), d = MOUVEMENTS.flatMap((m) => m.sources.filter((s) => !ETUDES[s]).map((s) => `${m.id} ${s}`)); expect(d).toEqual([])
    expect(Object.keys(ETUDES).filter((k) => k !== 'usuel' && !cite.has(k))).toEqual([]); const n = Object.values(ETUDES).map((e) => e.pmid).filter(Boolean); expect(new Set(n).size).toBe(n.length); for (const x of n) expect(x).toMatch(/^\d{6,8}$/)
    expect(MOUVEMENTS.filter((m) => genre(m.cat) !== 'articulaire' && !m.sources.length).map((m) => m.id)).toEqual([])
  })
  it('a des phases qui couvrent tout le cycle', () => { expect(MOUVEMENTS.filter((m) => m.phases[0].de !== 0 || m.phases.at(-1)!.a !== 1 || m.phases.some((p, i) => i && Math.abs(p.de - m.phases[i - 1].a) > 1e-6)).map((m) => m.id)).toEqual([]) })
  it('donne des conseils complets pour chaque exercice, avec des renvois qui existent', () => {
    expect(MOUVEMENTS.filter((m) => genre(m.cat) !== 'articulaire' && m.cat !== 'fonctionnel' && !CONSEILS[m.id]).map((m) => m.id)).toEqual([])
    const d: string[] = []; for (const [id, k] of Object.entries(CONSEILS)) { if (!mouvement(id)) d.push(id); if (!MATERIELS[k.mat] || !NIVEAUX[k.niv]) d.push(`${id} étiquettes`); if (k.cles.length < 2 || k.erreurs.length < 1 || !k.facile || !k.difficile) d.push(`${id} incomplet`); for (const v of [k.facile, k.difficile]) if (v.startsWith('@') && (!mouvement(v.slice(1)) || v.slice(1) === id)) d.push(`${id} renvoi ${v}`) } expect(d).toEqual([])
  })
  it('permet de filtrer par muscle', () => { for (const [, nom, l] of GROUPES) { expect(l.filter((k) => !MUSCLES[k])).toEqual([]); expect(MOUVEMENTS.some((m) => m.muscles.some((x) => (x[1] === 'moteur' || x[1] === 'etire') && l.includes(x[0]))), nom).toBe(true) } })
  it('a une image et une entrée de recherche par mouvement', () => { expect(MOUVEMENTS.filter((m) => !existsSync(`public/vignettes/mouvements/${m.id}.webp`)).map((m) => m.id)).toEqual([]); expect(MOUVEMENTS_RECHERCHE.map((m) => m.id.replace('/mouvements/', '')).sort()).toEqual(MOUVEMENTS.map((m) => m.id).sort()) })
})
