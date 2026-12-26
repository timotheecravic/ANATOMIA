import { describe, expect, it } from 'vitest'
import { BASES } from '@/data/bases/liste'
import { leconBase, leconMaladie, leconProcessus, leconSvt } from '@/data/lecons'
import type { Lecon } from '@/data/lecons/lire'
import { MALADIES } from '@/data/maladies/liste'
import { PROCESSUS } from '@/data/processus/liste'
import { CHAPITRES } from '@/data/svt/liste'
import { charger } from '@/features/physiologie/films'

/** Une leçon est lisible quand elle part de zéro, avance pas à pas et relie chaque étape à la suivante. */
async function verifier(L: Lecon | undefined, id: string, min: number) {
  expect(L, `${id} : leçon absente`).toBeTruthy(); if (!L) return
  expect(L.intro.length, id).toBeGreaterThan(40); expect(L.intro.length, id).toBeLessThan(230)
  expect(L.etapes.length, id).toBeGreaterThanOrEqual(min)
  expect(L.etapes[0].chap, `${id} : première partie sans titre`).toBeTruthy()
  expect(L.etapes.filter((e) => e.chap).length, `${id} : parties`).toBeGreaterThan(1)
  expect(L.etapes.filter((e) => e.donc).length, `${id} : liens de cause à effet`).toBeGreaterThan(1)
  expect(L.etapes.some((e) => e.mots?.length), `${id} : mots expliqués`).toBe(true)
  expect(L.chaine.length, `${id} : enchaînement`).toBeGreaterThanOrEqual(4)
  for (const e of L.etapes) {
    const ou = `${id} / ${e.nom}`, nom = e.nom ?? '', texte = e.texte ?? ''
    expect(nom.length, ou).toBeGreaterThan(1); expect(nom.length, ou).toBeLessThan(48)
    expect(texte.length, ou).toBeGreaterThan(20); expect(texte.length, ou).toBeLessThan(290)
    if (e.donc) expect(e.donc.length, ou).toBeLessThan(190)
    for (const [m, d] of e.mots ?? []) { expect(m.length, ou).toBeGreaterThan(1); expect(d.length, ou).toBeGreaterThan(8) }
    if (!e.film) expect(e.c || e.mvt, `${ou} : rien à montrer`).toBeTruthy()
  }
  for (const f of [...L.etapes.map((e) => e.film), L.signes?.film]) if (f) {
    const p = await charger(f.id), ou = `${id} : ${f.id} ${f.de} ${f.a}`
    expect(p, ou).toBeTruthy(); expect(f.de, ou).toBeGreaterThanOrEqual(0); expect(f.a, ou).toBeLessThanOrEqual(1); expect(f.a, ou).toBeGreaterThan(f.de)
    if (p?.vues) expect(p.vues.map((v) => v.id as string), `${ou} : vue`).toContain(f.vue); else expect(f.vue, `${ou} : vue`).toBeUndefined()
  }
  for (const q of L.questions) { expect(q.choix, q.q).toHaveLength(3); expect(new Set(q.choix).size, q.q).toBe(3); expect(q.explication.length, q.q).toBeGreaterThan(15) }
  expect(JSON.stringify(L), id).not.toMatch(/'|undefined| {2}|\|/)
}
describe('Leçons guidées', () => {
  it.each(MALADIES.map((m) => [m.id, m] as const))('maladie %s', async (id, m) => { const L = await leconMaladie(m); await verifier(L, id, 5); expect(L!.signes?.texte.length, id).toBeGreaterThan(40); expect(L!.questions, id).toHaveLength(2) })
  it.each(PROCESSUS.map((p) => [p.id, p] as const))('physiologie %s', async (id, p) => { const L = await leconProcessus(p); await verifier(L, id, 4); expect(L!.questions, id).toHaveLength(2) })
  it.each(BASES.map((b) => [b.id, b] as const))('bases %s', async (id, b) => { const L = await leconBase(b); await verifier(L, id, 6); expect(L!.questions.length, id).toBeGreaterThan(2); expect(L!.etapes[b.image - 1], `${id} : image`).toBeTruthy() })
  it.each(CHAPITRES.map((c) => [c.id, c] as const))('SVT %s', async (id, c) => { await verifier(await leconSvt(c), id, 6) })
})

describe('Le ton', () => {
  it('toutes les leçons vouvoient le lecteur, sauf dans une parole citée', async () => {
    const tu = /(?<![A-Za-zà-ÿ’])(tu|ton|ta|tes|toi|te)(?![A-Za-zà-ÿ’])|-toi(?![a-zà-ÿ])/i
    const L = await Promise.all([...MALADIES.map(async (m) => [m.id, await leconMaladie(m)] as const), ...PROCESSUS.map(async (p) => [p.id, await leconProcessus(p)] as const), ...CHAPITRES.map(async (c) => [c.id, await leconSvt(c)] as const), ...BASES.map(async (b) => [b.id, await leconBase(b)] as const)])
    const fautes = L.flatMap(([id, l]) => [l?.intro, ...(l?.etapes ?? []).flatMap((e) => [e.nom, e.texte, e.donc]), l?.signes?.texte].filter((t) => t && tu.test(t.replace(/«[^»]*»/g, ''))).map((t) => `${id} : ${t}`))
    expect(fautes).toEqual([])
  })
})
