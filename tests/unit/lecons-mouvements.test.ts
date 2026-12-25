import { describe, expect, it } from 'vitest'
import { LIEU, monterMouvement, mots, suivant } from '@/data/lecons/mouvement'
import { MOUVEMENTS, MUSCLES } from '@/data/mouvements'
import { relu, TRAVAIL } from '@/data/mouvements/travail'
describe('leçons guidées des mouvements', () => {
  it('chaque muscle a un emplacement dit simplement', () => { expect(Object.keys(MUSCLES).filter((k) => !LIEU[k])).toEqual([]) })
  it('les valeurs relues visent des muscles et des phases qui existent', () => {
    for (const [id, l] of Object.entries(TRAVAIL)) { const m = MOUVEMENTS.find((x) => x.id === id)!; expect(m, id).toBeTruthy(); for (const [k, t] of Object.entries(l)) { expect(m.muscles.some((x) => x[0] === k), `${id} ${k}`).toBe(true); expect(t.length, `${id} ${k}`).toBe(m.phases.length); expect(t, `${id} ${k}`).toMatch(/^[rasRAS-]+$/) } }
    expect(relu('extension-mollets', 'gastro', 0)).toEqual({ etat: 'raccourcit', actif: true }); expect(relu('tractions', 'biceps', 0)).toBeNull(); expect(relu('squat', 'quadriceps', 0)).toBeUndefined()
  })
  it.each(MOUVEMENTS.map((m) => [m.id, m] as const))('%s', (id, m) => {
    const v = monterMouvement(m), E = v.etapes, noms = E.map((e) => e.nom!)
    expect(v.geste?.id).toBe(id); expect(E.length).toBeGreaterThanOrEqual(6); expect(E.filter((e) => e.chap).length).toBeGreaterThanOrEqual(4); expect(noms.some((x) => x === 'Ce qui bouge' || x === 'Ce qui tient')).toBe(true); expect(mots(m).length, 'mots définis').toBeGreaterThan(0)
    for (const e of E) {
      expect(e.geste?.id).toBe(id); const g = e.geste!; if (g.a !== undefined) { expect(g.de).toBeGreaterThanOrEqual(0); expect(g.a).toBeLessThanOrEqual(1); expect(g.a).toBeGreaterThanOrEqual(g.de!) }
      const t = [e.nom, e.texte, ...(e.liste ?? []), ...(e.chaine ?? []), ...(e.mots ?? []).flat(), ...(e.question ? [e.question.q, ...e.question.choix, e.question.explication] : [])].filter(Boolean).join(' § '); expect(t, e.nom).not.toMatch(/undefined|null|'|  |@|\|/); expect(!!(e.texte || e.liste || e.chaine || e.question), e.nom).toBe(true)
      if (e.question) { expect(new Set(e.question.choix).size, e.nom).toBe(3); expect(e.question.choix.every(Boolean)).toBe(true) }
      if (e.liste) expect(new Set(e.liste).size, e.nom).toBe(e.liste.length); if (e.chaine) expect(new Set(e.chaine).size, e.nom).toBe(e.chaine.length)
    }
    // les mauvaises réponses n'ont aucun rôle dans le geste
    const q = E.find((e) => /^Quel muscle/.test(e.nom!))?.question; if (q) { const pris = [...m.muscles, ...m.phases.flatMap((p) => p.roles ?? [])].map((x) => MUSCLES[x[0]][0]); for (const c of q.choix.slice(1)) expect(pris.some((n) => c.startsWith(n)), c).toBe(false) }
    expect(suivant(m)?.id).not.toBe(id)
  })
})
