import fs from 'node:fs'
import { describe, expect, it } from 'vitest'
import { Atlas } from '@/data/atlas'
import { Savoir } from '@/data/fiches'
import { avecArticle, cibleDe, creerPaires, creerQuestions, hasard, questionDe, vivier } from '@/data/apprendre/questions'
import { SAVOIRS } from '@/data/apprendre/savoirs'
import { THEMES } from '@/data/apprendre/themes'
import { PUZZLES, VISITES } from '@/data/apprendre/visites'
const lire = (f: string) => JSON.parse(fs.readFileSync(`public/data/${f}.json`, 'utf8')), atlas = new Atlas(lire('atlas')), sv = new Savoir(lire('fiches'))
describe('contenus', () => {
  it('chaque identifiant cité existe dans le modèle', () => {
    const l = [...THEMES.flatMap((t) => t.essentiels.split(' ')), ...SAVOIRS.flatMap((s) => [s[1], ...s[3].split(' ')]), ...VISITES.flatMap((v) => v.etapes.flatMap((e) => e.c.split(' '))), ...PUZZLES.flatMap((p) => p.pieces.split(' '))]
    expect([...new Set(l)].filter((id) => !cibleDe(atlas, sv, id))).toEqual([])
  })
  it('chaque question de compréhension a un thème et trois leurres au moins deux à deux différents de la réponse', () => { for (const s of SAVOIRS) { expect(THEMES.some((t) => t.id === s[2]), s[0]).toBe(true); expect(s[3].split(' ').includes(s[1]), s[0]).toBe(false); expect(new Set(s[3].split(' ')).size, s[0]).toBeGreaterThanOrEqual(3) } })
  it('chaque étape de visite a un texte', () => { for (const v of VISITES) for (const e of v.etapes) if (!e.texte) expect(cibleDe(atlas, sv, e.c.split(' ')[0])!.texte.length, `${v.id} ${e.c}`).toBeGreaterThan(20) })
})
describe('questions', () => {
  const types = ['trouver', 'nommer', 'savoir', 'action', 'nerf'] as const
  for (const t of [{ id: 'tout' }, ...THEMES]) it(`thème ${t.id} : dix questions valides`, () => { for (const niveau of ['essentiel', 'complet'] as const) for (const graine of [1, 2, 3]) {
    const q = creerQuestions(atlas, sv, { theme: t.id, n: 10, niveau, types: [...types], graine }); expect(q.length).toBe(10); expect(new Set(q.map((x) => x.cle)).size).toBe(10)
    for (const x of q) { expect(x.cible.sids.length).toBeGreaterThan(0); if (!x.toucher) { expect(x.bonne, x.titre).toBeGreaterThanOrEqual(0); expect(new Set(x.choix).size).toBe(x.choix.length); expect(x.choix.length).toBeGreaterThanOrEqual(3) } else expect(x.cible.ok.length).toBeGreaterThan(0) } } })
  it('même graine, mêmes questions', () => { const f = () => creerQuestions(atlas, sv, { theme: 'muscles', n: 8, niveau: 'essentiel', types: [...types], graine: 42 }).map((x) => x.titre + x.choix.join()); expect(f()).toEqual(f()) })
  it('une question se reconstruit depuis sa clé', () => { const q = creerQuestions(atlas, sv, { theme: 'squelette', n: 5, niveau: 'essentiel', types: ['trouver', 'nommer'], graine: 7 }); for (const x of q) { const y = questionDe(atlas, sv, x.cle, hasard(1))!; expect(y.titre).toBe(x.titre); expect(y.cible.sids).toEqual(x.cible.sids) } })
  it('le côté demandé est le seul accepté', () => { const c = cibleDe(atlas, sv, 'femur', 'r')!; expect(c.nom).toBe('Fémur droit'); expect(c.ok.every((s) => atlas.structures[s].cote === 'r')).toBe(true); const b = cibleDe(atlas, sv, 'g:biceps', 'l')!; expect(b.sids.every((s) => atlas.structures[s].cote === 'l')).toBe(true) })
  it('articles', () => { expect(['Fémur droit', 'Artère fémorale', 'Fibula gauche', 'Humérus droit', 'Muscles de l’œil', 'Hamatum'].map(avecArticle)).toEqual(['le fémur droit', 'l’artère fémorale', 'la fibula gauche', 'l’humérus droit', 'les muscles de l’œil', 'le hamatum']) })
  it('paires à associer différentes, sans donner la réponse', () => { for (const t of ['tout', 'muscles', 'organes', 'squelette', 'nerfs', 'circulation', 'articulations']) for (const g of [1, 2, 3, 4]) { const p = creerPaires(atlas, sv, t, 5, g); expect(p.length, t).toBe(5); expect(new Set(p.map((x) => x.fait)).size).toBe(5) } })
  it('vivier complet plus large que l’essentiel', () => { for (const t of THEMES.filter((x) => x.type === 'systeme')) expect(vivier(atlas, sv, t, 'complet').length).toBeGreaterThanOrEqual(vivier(atlas, sv, t, 'essentiel').length) })
})
if (process.env.MONTRER) for (const t of ['tout', 'muscles', 'squelette', 'main']) for (const x of creerQuestions(atlas, sv, { theme: t, n: 12, niveau: t === 'tout' ? 'essentiel' : 'complet', types: ['trouver', 'nommer', 'savoir', 'action', 'nerf'], graine: 5 })) console.log(`[${x.type}${x.toucher ? ' 3D' : ''}] ${x.titre} => ${x.choix.map((c, i) => (i === x.bonne ? `*${c}*` : c)).join(' | ') || x.cible.nom}`)
if (process.env.MONTRER) for (const t of ['muscles', 'organes', 'nerfs']) console.log(creerPaires(atlas, sv, t, 5, 3).map((x) => `${x.nom} = ${x.fait}`).join('\n'))
