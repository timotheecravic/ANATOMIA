import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { Atlas } from '@/data/atlas'
import { compositionDe, REGLES, tissusDuCorps } from '@/data/bases/composition'
import { basesDe, basesPour, TABLES } from '@/data/bases/liens'
import { MALADIES } from '@/data/maladies/liste'
import { PROCESSUS } from '@/data/processus/liste'
import { CHAPITRES } from '@/data/svt/liste'
import { BASES, PARTIES } from '@/data/bases/liste'
import { leconBase } from '@/data/lecons'
import { REFS } from '@/data/processus/sources'
import { charger } from '@/features/physiologie/films'
import { element } from '@/features/apprendre/element'

describe('Les bases', () => {
  it('chaque partie a ses leçons, chaque leçon ses liens et ses références', () => {
    expect(new Set(BASES.map((b) => b.id)).size).toBe(BASES.length)
    for (const p of PARTIES) expect(BASES.filter((b) => b.partie === p.id).length, p.id).toBeGreaterThan(2)
    for (const b of BASES) { expect(b.question, b.id).toMatch(/[?]$|^[A-ZÀ-Ý]/); for (const l of b.liens) expect(element(l), `${b.id} : ${l}`).toBeTruthy(); expect(b.sources.length, b.id).toBeGreaterThan(0); for (const s of b.sources) expect(REFS[s], `${b.id} : ${s}`).toBeTruthy() }
  })
  it('chaque animation des bases cite des références qui existent', async () => {
    for (const b of BASES) for (const e of (await leconBase(b))!.etapes) if (e.film) { const p = await charger(e.film.id); for (const s of p!.sources) expect(REFS[s], `${p!.id} : ${s}`).toBeTruthy() }
  })
})

describe('De quoi chaque pièce est faite', () => {
  const atlas = new Atlas(JSON.parse(readFileSync('public/data/atlas.json', 'utf8'))), pieces = atlas.concepts.filter((c) => c.sids.length && atlas.systemes[c.sys].id !== 'attaches')
  it('chaque structure du modèle a ses tissus et sa leçon', () => {
    const sans = pieces.filter((c) => !compositionDe(atlas.systemes[c.sys].id, c.id)).map((c) => c.id); expect(sans).toEqual([]); expect(tissusDuCorps(atlas).size).toBeGreaterThan(3000)
  })
  it('chaque règle sert, cite une leçon qui existe et se lit facilement', () => {
    const servies = new Set(pieces.map((c) => REGLES.find((r) => r.sys === atlas.systemes[c.sys].id && (!r.motif || r.motif.test(c.id)))))
    for (const r of REGLES) { const nom = `${r.sys} ${r.motif}`; expect(servies.has(r), nom).toBe(true); expect(BASES.some((b) => b.id === r.lecon), `${nom} : ${r.lecon}`).toBe(true); expect(r.tissus.length, nom).toBeGreaterThan(0); expect(new Set(r.tissus.map((t) => t[0])).size, nom).toBe(r.tissus.length); for (const [, x] of r.tissus) { expect(x.length, `${nom} : ${x}`).toBeLessThan(96); expect(x, nom).not.toMatch(/['%]|\.$/) } if (r.note) expect(r.note, nom).toMatch(/\.$/) }
  })
  it('les cas particuliers sont justes', () => {
    const p = (s: string, c: string) => compositionDe(s, c)!, t = (s: string, c: string) => p(s, c).tissus.map((x) => x[0])
    expect(t('muscles', 'biceps-femoris')[0]).toBe('musculaire'); expect(t('squelette', 'femur')).not.toContain('musculaire'); expect(t('articulations', 'articular-cartilage-of-patella')).toEqual(['conjonctif']); expect(t('sens', 'lens')).toEqual(['epithelial'])
    expect(p('digestif', 'mesocolon').lecon.id).toBe('cavites'); expect(p('digestif', 'mesocolic-taenia').tissus[0][0]).toBe('musculaire'); expect(p('veines', 'superior-sagittal-sinus').note).toMatch(/Ni muscle/); expect(p('veines', 'coronary-sinus').note).toBeUndefined(); expect(t('snc', 'precentral-gyrus')[0]).toBe('nerveux'); expect(p('peau', 'lobule-of-auricle').tissus[0][1]).toMatch(/sans cartilage/)
    for (const c of pieces) if (/^(femur|heart|stomach|liver|skin)$/.test(c.id)) expect(p(atlas.systemes[c.sys].id, c.id)).toBeTruthy()
  })
})

describe('Les bases à connaître', () => {
  it('chaque animation, chaque maladie et chaque chapitre renvoie à une à trois leçons qui existent', () => {
    for (const p of PROCESSUS) { const l = basesDe(`f:${p.id}`); expect(l.length, p.id).toBeGreaterThan(0); expect(l.length).toBeLessThan(4) }
    for (const m of MALADIES) { const l = basesDe(`b:${m.id}`); expect(l.length, m.id).toBeGreaterThan(0); expect(l.length).toBeLessThan(4) }
    for (const c of CHAPITRES) expect(basesPour(c.liens).length, c.id).toBeGreaterThan(0)
  })
  it('les tables ne citent que des fiches et des leçons connues, une seule fois', () => {
    for (const [i, l] of [...Object.entries(TABLES.F), ...Object.entries(TABLES.B)]) for (const b of l) expect(BASES.some((x) => x.id === b), `${i} : ${b}`).toBe(true)
    for (const i of Object.keys(TABLES.F)) expect(PROCESSUS.some((p) => p.id === i), i).toBe(true); for (const i of Object.keys(TABLES.B)) expect(MALADIES.some((m) => m.id === i), i).toBe(true)
  })
})
