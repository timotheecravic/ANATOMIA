import fs from 'node:fs'
import { describe, expect, it } from 'vitest'
import { Atlas } from '@/data/atlas'
import { Savoir } from '@/data/fiches'
import { accorder, avecArticle, cibleDe, creerPaires, creerQuestions, hasard, questionDe, vivier } from '@/data/apprendre/questions'
import { disperser, seuil } from '@/data/apprendre/puzzle'
import { preparer, vues } from '@/data/apprendre/cours'
import { LIENS } from '@/data/apprendre/liens'
import { cleRelief } from '@/data/reliefs'
import { MOUVEMENTS } from '@/data/mouvements'
import { PROCESSUS } from '@/data/processus/liste'
import { SAVOIRS } from '@/data/apprendre/savoirs'
import { THEMES } from '@/data/apprendre/themes'
import { PUZZLES, VISITES } from '@/data/apprendre/visites'
const lire = (f: string) => JSON.parse(fs.readFileSync(`public/data/${f}.json`, 'utf8')), atlas = new Atlas(lire('atlas')), sv = new Savoir(lire('fiches'))
describe('contenus', () => {
  it('chaque identifiant cité existe dans le modèle', () => {
    const l = [...THEMES.flatMap((t) => t.essentiels.split(' ')), ...SAVOIRS.flatMap((s) => [s[1], ...s[3].split(' ')]), ...VISITES.flatMap((v) => v.etapes.flatMap((e) => e.c.split(' ').filter(Boolean))), ...PUZZLES.flatMap((p) => p.pieces.split(' '))]
    expect([...new Set(l)].filter((id) => !cibleDe(atlas, sv, id))).toEqual([])
  })
  it('chaque visite cite des pièces, reliefs, mouvements et extraits qui existent', async () => {
    const mvts = new Set(MOUVEMENTS.map((m) => m.id)), films = new Set(PROCESSUS.map((p) => p.id)), reliefs = lire('reliefs') as Record<string, [string, ...unknown[]][]>, l = (s?: string) => (s ? s.split(' ').filter(Boolean) : []), faux: string[] = []
    expect(new Set(VISITES.map((v) => v.id)).size).toBe(VISITES.length)
    for (const v of VISITES) { if (v.suite && !VISITES.some((x) => x.id === v.suite)) faux.push(`${v.id} suite ${v.suite}`)
      for (const e of v.etapes) { for (const id of [...l(e.noms).map((k) => k.split('=')[0]), ...l(e.pose), ...l(e.voile), ...(e.pres === '*' ? [] : l(e.pres)), ...l(v.autour), ...l(v.fond)]) if (!cibleDe(atlas, sv, id, v.cote ?? null)) faux.push(`${v.id} ${id}`); if (e.mvt && !mvts.has(e.mvt)) faux.push(`${v.id} mvt ${e.mvt}`); if (e.film && !films.has(e.film.id)) faux.push(`${v.id} film ${e.film.id}`)
        for (const k of l(e.reperes)) { const [id, r] = k.includes('/') ? k.split('/') : [e.c.split(' ')[0], k]; if (!(reliefs[id] ?? []).some((x) => cleRelief(x[0]) === r)) faux.push(`${v.id} relief ${id}/${r}`) } } }
    expect(faux).toEqual([])
  })
  it('chaque question de compréhension a un thème et trois leurres au moins deux à deux différents de la réponse', () => { for (const s of SAVOIRS) { expect(THEMES.some((t) => t.id === s[2]), s[0]).toBe(true); expect(s[3].split(' ').includes(s[1]), s[0]).toBe(false); expect(new Set(s[3].split(' ')).size, s[0]).toBeGreaterThanOrEqual(3) } })
  it('chaque étape de visite a un texte', () => { for (const v of VISITES) for (const e of v.etapes) if (!e.texte && !e.chaine) expect(cibleDe(atlas, sv, e.c.split(' ')[0])!.texte.length, `${v.id} ${e.c}`).toBeGreaterThan(20) })
})
describe('liens et lexique des cours', () => {
  it('chaque lien vise une étape de son cours, et chaque cours construit finit par un enchaînement', () => {
    for (const [id, l] of Object.entries(LIENS)) { const v = VISITES.find((x) => x.id === id)!; expect(v, id).toBeTruthy(); for (const [k, t] of Object.entries(l.donc)) { expect(v.etapes.some((e) => (e.nom ?? e.c) === k), `${id} : ${k}`).toBe(true); expect(t, `${id} : ${k}`).toMatch(/^[^'|]{18,120}[.]$/) } expect(l.chaine!.length, id).toBeGreaterThanOrEqual(3); expect(v.etapes.at(-1)!.chaine, id).toEqual(l.chaine) }
    expect(VISITES.filter((v) => !LIENS[v.id]).map((v) => v.id)).toEqual(['squelette', 'muscles', 'organes'])
  })
  it('un mot savant est défini une seule fois, à sa première apparition', () => {
    for (const v of VISITES) { const P = preparer(atlas, sv, v), M = P.flatMap((p) => (p.e.mots ?? []).map((m) => m[0])); expect(new Set(M).size, v.id).toBe(M.length); for (const p of P) expect(p.e.mots?.length ?? 0).toBeLessThanOrEqual(2) }
    const g = preparer(atlas, sv, VISITES.find((v) => v.id === 'genou')!); expect(g.flatMap((p) => p.e.mots ?? []).map((m) => m[0])).toEqual(expect.arrayContaining(['Cartilage', 'Condyle']))
  })
})
describe('questions', () => {
  const types = ['trouver', 'nommer', 'savoir', 'action', 'nerf'] as const
  for (const t of [{ id: 'tout' }, ...THEMES]) it(`thème ${t.id} : dix questions valides`, () => { for (const niveau of ['essentiel', 'complet'] as const) for (const graine of [1, 2, 3]) {
    const q = creerQuestions(atlas, sv, { theme: t.id, n: 10, niveau, types: [...types], graine }); expect(q.length).toBe(10); expect(new Set(q.map((x) => x.cle)).size).toBe(10)
    for (const x of q) { expect(x.cible.sids.length).toBeGreaterThan(0); if (!x.toucher) { expect(x.bonne, x.titre).toBeGreaterThanOrEqual(0); expect(new Set(x.choix).size).toBe(x.choix.length); expect(x.choix.length).toBeGreaterThanOrEqual(3) } else expect(x.cible.ok.length).toBeGreaterThan(0) } } })
  it('chaque cours a un quiz sur ce qu’il montre', () => { for (const v of VISITES) { const pool = vues(v), q = creerQuestions(atlas, sv, { theme: 'tout', pool, n: 10, niveau: 'essentiel', types: ['trouver', 'nommer', 'savoir'], graine: 3 }); if (pool.length < 4) continue; expect(q.length, v.id).toBeGreaterThanOrEqual(6); for (const x of q) expect(pool, `${v.id} ${x.cle}`).toContain(x.cible.id) } })
  it('même graine, mêmes questions', () => { const f = () => creerQuestions(atlas, sv, { theme: 'muscles', n: 8, niveau: 'essentiel', types: [...types], graine: 42 }).map((x) => x.titre + x.choix.join()); expect(f()).toEqual(f()) })
  it('une question se reconstruit depuis sa clé', () => { const q = creerQuestions(atlas, sv, { theme: 'squelette', n: 5, niveau: 'essentiel', types: ['trouver', 'nommer'], graine: 7 }); for (const x of q) { const y = questionDe(atlas, sv, x.cle, hasard(1))!; expect(y.titre).toBe(x.titre); expect(y.cible.sids).toEqual(x.cible.sids) } })
  it('le côté demandé est le seul accepté', () => { const c = cibleDe(atlas, sv, 'femur', 'r')!; expect(c.nom).toBe('Fémur droit'); expect(c.ok.every((s) => atlas.structures[s].cote === 'r')).toBe(true); const b = cibleDe(atlas, sv, 'g:biceps', 'l')!; expect(b.sids.every((s) => atlas.structures[s].cote === 'l')).toBe(true) })
  it('articles', () => { expect(['Fémur droit', 'Artère fémorale', 'Fibula gauche', 'Humérus droit', 'Muscles de l’œil', 'Hamatum'].map(avecArticle)).toEqual(['le fémur droit', 'l’artère fémorale', 'la fibula gauche', 'l’humérus droit', 'les muscles de l’œil', 'le hamatum']) })
  it('paires à associer différentes, sans donner la réponse', () => { for (const t of ['tout', 'muscles', 'organes', 'squelette', 'nerfs', 'circulation', 'articulations']) for (const g of [1, 2, 3, 4]) { const p = creerPaires(atlas, sv, t, 5, g); expect(p.length, t).toBe(5); expect(new Set(p.map((x) => x.fait)).size).toBe(5) } })
  it('vivier complet plus large que l’essentiel', () => { for (const t of THEMES.filter((x) => x.type === 'systeme')) expect(vivier(atlas, sv, t, 'complet').length).toBeGreaterThanOrEqual(vivier(atlas, sv, t, 'essentiel').length) })
})
if (process.env.MONTRER) for (const t of ['tout', 'muscles', 'squelette', 'main']) for (const x of creerQuestions(atlas, sv, { theme: t, n: 12, niveau: t === 'tout' ? 'essentiel' : 'complet', types: ['trouver', 'nommer', 'savoir', 'action', 'nerf'], graine: 5 })) console.log(`[${x.type}${x.toucher ? ' 3D' : ''}] ${x.titre} => ${x.choix.map((c, i) => (i === x.bonne ? `*${c}*` : c)).join(' | ') || x.cible.nom}`)
if (process.env.MONTRER) for (const t of ['muscles', 'organes', 'nerfs']) console.log(creerPaires(atlas, sv, t, 5, 3).map((x) => `${x.nom} = ${x.fait}`).join('\n'))
describe('reconstruction', () => {
  const pieces = (id: string) => { const z = PUZZLES.find((p) => p.id === id)!; return z.pieces.split(' ').flatMap((x) => cibleDe(atlas, sv, x, z.cote ?? null)!.sids).map((sid) => { const s = atlas.structures[sid]; return { sid, ctr: s.ctr, t: Math.hypot(...s.max.map((v, i) => v - s.min[i])) } }) }
  for (const z of PUZZLES) it(`${z.nom} : toutes les pièces sont écartées sauf la première, dans le plan de l’écran`, () => { for (const g of [1, 2, 3]) { const P = pieces(z.id), d = disperser(P, [1, 0, 0], [0, 1, 0], 1.4, hasard(g), z.ecart); expect(P.length).toBeGreaterThanOrEqual(5); expect(d.pos.has(P[0].sid)).toBe(false); expect(d.pos.size).toBe(P.length - 1); for (const v of d.pos.values()) { expect(Math.abs(v[2])).toBeLessThan(1e-9); expect(Math.hypot(...v)).toBeGreaterThan(0.01) } } })
  it('même graine, même disposition', () => { const P = pieces('crane'), f = () => [...disperser(P, [1, 0, 0], [0, 1, 0], 1, hasard(9)).pos]; expect(f()).toEqual(f()) })
  it('aimantation plus large au doigt, bornée', () => { expect(seuil(true, 40)).toBeGreaterThan(seuil(false, 40)); expect(seuil(false, 5000)).toBe(36); expect(seuil(true, 1)).toBe(26) })
})
describe('qualité des questions', () => {
  const Q = THEMES.flatMap((t) => (['action', 'nerf'] as const).flatMap((type) => [1, 2, 3].flatMap((g) => creerQuestions(atlas, sv, { theme: t.id, n: 10, niveau: 'complet', types: [type], graine: g }))))
  it('assez de questions d’action et de nerf', () => { expect(Q.filter((q) => q.type === 'action').length).toBeGreaterThan(80); expect(Q.filter((q) => q.type === 'nerf').length).toBeGreaterThan(80) })
  it('l’intitulé ne contient pas l’action demandée', () => { expect(Q.filter((q) => q.type === 'action' && /élévateur|abaisseur|fléchisseur|extenseur|adducteur|abducteur|opposant|supinateur|pronateur/i.test(q.titre)).map((q) => q.titre)).toEqual([]) })
  it('verbes accordés avec le sujet, pour tous les choix', () => { for (const q of Q.filter((x) => x.type === 'action')) { const pl = q.titre.startsWith('Que font'); for (const c of q.choix) expect(accorder(c, pl), q.titre).toBe(c); if (/^Que (fait|font) (les )/.test(q.titre)) expect(pl, q.titre).toBe(true) } })
  it('un nerf proposé à tort n’est jamais un nerf réel du muscle', () => { for (const q of Q.filter((x) => x.type === 'nerf')) q.choix.forEach((c, i) => { if (i !== q.bonne) for (const y of c.split(/ et |, /)) expect((q.cible.fiche!.n ?? '').toLowerCase().includes(y.toLowerCase().replace(/^nerfs? /, '')), `${q.titre} ${c}`).toBe(false) }) })
  it('accord des verbes', () => { expect(accorder('Rapprochent les doigts', false)).toBe('Rapproche les doigts'); expect(accorder('Élève et avance la lèvre', true)).toBe('Élèvent et avancent la lèvre'); expect(accorder('Fléchissent la base des doigts', false)).toBe('Fléchit la base des doigts'); expect(accorder('Rotation latérale du bras', true)).toBe('Rotation latérale du bras') })
  it('le niveau complet évite les subdivisions répétitives', () => { for (const t of THEMES) for (const id of vivier(atlas, sv, t, 'complet').filter((x) => !t.essentiels.split(' ').includes(x))) expect(atlas.parId.get(id)?.fr ?? '').not.toMatch(/^(Rameau|Branche|Artère segmentaire|Bronche segmentaire)/) })
})
