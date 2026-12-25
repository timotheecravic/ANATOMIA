import fs from 'node:fs'
import { describe, expect, it } from 'vitest'
import { DOSSIERS } from '@/data/maladies/dossiers'
import { FAMILLES, MALADIES } from '@/data/maladies/liste'
import { PROCESSUS } from '@/data/processus/liste'
import { lienRef, REFS } from '@/data/processus/sources'
import { charger } from '@/features/physiologie/films'

describe('Fiches des blessures et maladies', () => {
  it('chaque maladie a une fiche, et chaque fiche une maladie', () => {
    expect(Object.keys(DOSSIERS).sort()).toEqual(MALADIES.map((m) => m.id).sort())
  })
  it('chaque famille contient au moins une maladie', () => {
    for (const [f] of FAMILLES) expect(MALADIES.some((m) => m.fam === f), f).toBe(true)
  })
  it.each(MALADIES.map((m) => m.id))('%s : la fiche est complète', (id) => {
    const d = DOSSIERS[id]
    expect(d.signes.length).toBeGreaterThanOrEqual(3)
    expect(d.causes.length).toBeGreaterThanOrEqual(2)
    expect(d.soins.length).toBeGreaterThanOrEqual(3)
    expect(d.prevention.length).toBeGreaterThanOrEqual(1)
    for (const t of [d.evolution, d.examens, d.avis]) expect(t.length).toBeGreaterThan(20)
    expect(d.pro.length).toBeGreaterThanOrEqual(3)
    for (const [a, b] of d.pro) { expect(a.length, id).toBeGreaterThan(1); expect(b.length, id).toBeGreaterThan(3) }
    expect(d.idee?.[0].length).toBeGreaterThan(5)
    expect(d.idee?.[1].length).toBeGreaterThan(10)
    if (d.urgence) expect(d.urgence).toMatch(/15|3114|[Uu]rgence|[Uu]rgent|jour même|jours qui suivent|24 à 48/)
  })
})

describe('Animations des blessures et maladies', () => {
  it.each(MALADIES.map((m) => [m.id, m.film ?? m.id]))('%s : film, étapes, sources, comparaison et vignette', async (id, film) => {
    const p = (await charger(film))!
    expect(p, film).toBeTruthy()
    expect(p.sain, `${film} : instant sain`).toBeDefined()
    expect(p.limites.length).toBeGreaterThan(30)
    expect(p.approfondi.length).toBeGreaterThan(80)
    expect(p.sources.length).toBeGreaterThan(0)
    for (const s of p.sources) { expect(REFS[s], s).toBeTruthy(); expect(lienRef(s)).toMatch(/^https:\/\/\S+[\w/]$/) }
    const e = p.etapes
    expect(e.length).toBeGreaterThanOrEqual(2)
    expect(e[0].de).toBe(0)
    expect(e[e.length - 1].a).toBe(1)
    e.slice(1).forEach((x, i) => expect(x.de, x.nom).toBeCloseTo(e[i].a, 6))
    for (const x of e) { expect(x.texte.length, x.nom).toBeGreaterThan(20); expect(x.texte.length, x.nom).toBeLessThanOrEqual(190) }
    expect(fs.existsSync(`public/vignettes/maladies/${id}.webp`), 'vignette').toBe(true)
  })
  it('un identifiant ne sert qu’une fois dans toute l’application', () => {
    const l = [...PROCESSUS.map((p) => p.id), ...MALADIES.filter((m) => !m.film).map((m) => m.id)]
    expect(new Set(l).size).toBe(l.length)
  })
})
