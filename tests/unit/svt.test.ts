import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { chargerNiveau } from '@/data/svt'
import { melange, type Chapitre } from '@/data/svt/lire'
import { CHAPITRES, NIVEAUX, SVT_RECHERCHE, themesDe } from '@/data/svt/liste'
import { element } from '@/features/apprendre/element'
const tout: Record<string, Chapitre> = Object.assign({}, ...(await Promise.all(NIVEAUX.map((n) => chargerNiveau(n.id)))))
describe('SVT', () => {
  it('chaque chapitre de la liste a son texte, et inversement', () => { expect(new Set(CHAPITRES.map((c) => c.id)).size).toBe(CHAPITRES.length); expect(Object.keys(tout).sort()).toEqual(CHAPITRES.map((c) => c.id).sort()) })
  it('chaque niveau a plusieurs thèmes et chapitres', () => { for (const n of NIVEAUX) { expect(themesDe(n.id).length).toBeGreaterThan(1); expect(CHAPITRES.filter((c) => c.niveau === n.id).length).toBeGreaterThan(5) } })
  it.each(CHAPITRES)('$id : liens valides, texte complet, questions correctes', (c) => {
    expect(c.liens.length).toBeGreaterThan(2); expect(new Set(c.liens).size).toBe(c.liens.length)
    for (const l of c.liens) expect(element(l)?.image, l).toBeTruthy()
    const x = tout[c.id]; expect(x.essentiel.length).toBeGreaterThan(4); expect(x.vocabulaire.length).toBeGreaterThan(4); expect(x.classe).toHaveLength(2); expect(x.idees).toHaveLength(1); expect(x.questions).toHaveLength(6)
    for (const e of x.essentiel) { expect(e.length).toBeGreaterThan(30); expect(e.length).toBeLessThan(260) }
    for (const [m, d] of [...x.vocabulaire, ...x.idees]) { expect(m.length).toBeGreaterThan(1); expect(d.length, m).toBeGreaterThan(15) }
    expect(new Set(x.vocabulaire.map((v) => v[0])).size).toBe(x.vocabulaire.length)
    for (const q of x.questions) { expect(q.choix).toHaveLength(3); expect(new Set(q.choix).size, q.q).toBe(3); expect(q.explication.length, q.q).toBeGreaterThan(15) }
    expect(JSON.stringify(x)).not.toMatch(/'|undefined| {2}/)
  })
  it('la recherche générale propose les chapitres, avec une image', () => { expect(SVT_RECHERCHE).toHaveLength(CHAPITRES.length); for (const x of SVT_RECHERCHE) expect(existsSync(`public/vignettes/${x.image}.webp`), x.id).toBe(true) })
  it('la bonne réponse change de place', () => { const p = CHAPITRES.flatMap((c) => tout[c.id].questions.map((q, k) => melange(c.id, k, q.choix.length).indexOf(0))); for (const k of [0, 1, 2]) expect(p.filter((x) => x === k).length / p.length).toBeGreaterThan(0.25); expect(melange('a', 1, 3)).toEqual(melange('a', 1, 3)) })
})
