import { BASES } from '../../src/data/bases/liste'
import fs from 'node:fs'
import { describe, expect, it } from 'vitest'
import { fait, liens, marque, PROGRAMMES } from '@/data/apprendre/parcours'
import { THEMES } from '@/data/apprendre/themes'
import { GROUPES_VISITE, PUZZLES, VISITES } from '@/data/apprendre/visites'
import { CATEGORIES, MOUVEMENTS } from '@/data/mouvements'
import { LARGEURS } from '@/data/mouvements/largeurs'
import { processusDe } from '@/data/processus/liens'
import { MALADIES } from '@/data/maladies/liste'
import { CATS, NIVEAUX_FILM, niveauFilm, PROCESSUS } from '@/data/processus/liste'
import { lienRef, REFS } from '@/data/processus/sources'
import { largeur } from '@/engine/biomechanics/largeur'
import { Squelette } from '@/engine/skeleton/squelette'
import { charger } from '@/features/physiologie/films'
const image = (f: string) => fs.existsSync(`public/vignettes/${f}.webp`)
describe('processus de physiologie', () => {
  it('chaque processus de la liste a son animation, une seule fois, avec une vignette', async () => { expect(new Set(PROCESSUS.map((p) => p.id)).size).toBe(PROCESSUS.length); for (const f of PROCESSUS) { const p = await charger(f.id); expect(p, f.id).toBeTruthy(); expect(p!.nom, f.id).toBe(f.nom); expect(image(`processus/${f.id}`), f.id).toBe(true); expect(CATS.some((c) => c[0] === f.cat), f.id).toBe(true) } })
  it('les étapes se suivent sans trou du début à la fin', async () => { for (const f of PROCESSUS) { const e = (await charger(f.id))!.etapes; expect(e.length, f.id).toBeGreaterThanOrEqual(2); expect(e[0].de, f.id).toBe(0); expect(e[e.length - 1].a, f.id).toBe(1); e.slice(1).forEach((x, i) => expect(x.de, `${f.id} ${x.nom}`).toBeCloseTo(e[i].a, 6)); for (const x of e) { expect(x.a, f.id).toBeGreaterThan(x.de); expect(x.texte.length, `${f.id} ${x.nom}`).toBeGreaterThan(20); expect(x.texte.length, `${f.id} ${x.nom}`).toBeLessThan(190) } } })
  it('chaque processus cite des sources vérifiables et ses limites', async () => { for (const f of PROCESSUS) { const p = (await charger(f.id))!; expect(p.sources.length, f.id).toBeGreaterThan(0); expect(p.limites.length, f.id).toBeGreaterThan(30); expect(p.approfondi.length, f.id).toBeGreaterThan(80); for (const s of p.sources) { expect(REFS[s], `${f.id} ${s}`).toBeTruthy(); expect(lienRef(s)).toMatch(/^https:\/\/\S+[\w/]$/) } } })
  it('chaque niveau propose plusieurs processus', () => { for (const [n] of NIVEAUX_FILM) expect(PROCESSUS.filter((f) => niveauFilm(f.id) === n).length).toBeGreaterThan(8) })
  it('les fiches renvoient vers les bons processus', () => { const v = (s: string, c: string) => processusDe(s, c).map((f) => f.id); expect(v('genital', 'testis')).toContain('spermatozoides'); expect(v('endocrinien', 'suprarenal-gland')).toContain('stress'); expect(v('squelette', 'femur')).toContain('os-vivant'); expect(v('nerfs', 'tibial-nerve')).toContain('douleur'); expect(v('coeur', 'left-ventricle')).toContain('electricite-coeur'); const src = fs.readFileSync('src/data/processus/liens.ts', 'utf8'); for (const m of src.matchAll(/(?:null|\/), '([a-z -]+)'\]/g)) for (const id of m[1].split(' ')) expect(PROCESSUS.some((p) => p.id === id), id).toBe(true) })
})
describe('parcours par public', () => {
  it('chaque élément existe et n’apparaît qu’une fois par parcours', () => { for (const p of PROGRAMMES) { const l = liens(p); expect(new Set(l).size, p.id).toBe(l.length); for (const x of l) { const [t, id] = x.split(':'), ok = t === 'a' ? BASES.some((b) => b.id === id) && image(`bases/${id}`) : t === 'v' ? VISITES.some((v) => v.id === id) : t === 'f' ? PROCESSUS.some((f) => f.id === id) : t === 'm' ? MOUVEMENTS.some((m) => m.id === id) && image(`mouvements/${id}`) : t === 'q' ? id === 'tout' || THEMES.some((q) => q.id === id) : t === 'b' ? MALADIES.some((m) => m.id === id) : PUZZLES.some((r) => r.id === id); expect(ok, `${p.id} ${x}`).toBe(true) } } })
  it('la progression suit ce qui est terminé', () => { expect(marque('v:main')).toBe('main'); expect(fait('f:coeur', ['f-coeur'], [])).toBe(true); expect(fait('f:coeur', ['coeur'], [])).toBe(false); expect(fait('q:muscles', [], [{ theme: 'muscles' }])).toBe(true); expect(fait('r:genou', ['r-genou'], [])).toBe(true) })
  it('chaque cours a une image et un groupe affiché', () => { const src = fs.readFileSync('src/features/apprendre/Carte.tsx', 'utf8'), film = Object.fromEntries([...src.match(/FILM[^{]*\{([^}]*)\}/)![1].matchAll(/(\w+): '([a-z-]+)'/g)].map((m) => [m[1], m[2]])); for (const v of VISITES) { expect(image(film[v.id] ? `processus/${film[v.id]}` : `cours/${v.id}`), v.id).toBe(true); expect(GROUPES_VISITE.some((g) => g[0] === v.groupe), v.id).toBe(true) } })
})
describe('cadrage sur téléphone', () => {
  it('le corps entier tient en largeur pendant tout le mouvement (sinon relancer scripts/rig/largeurs.mjs)', () => { const sq = new Squelette(JSON.parse(fs.readFileSync('public/data/squelette.json', 'utf8'))), local = CATEGORIES.filter((c) => c[2] === 'articulaire').map((c) => c[0]); for (const m of MOUVEMENTS) if (!local.includes(m.cat) && (m.vue.d ?? 4) >= 3) expect(largeur(sq, m), m.id).toBeLessThanOrEqual((LARGEURS[m.id] ?? 0.72) + 0.001) })
})
describe('projecteur', () => {
  it('ne donne jamais de temps négatif aux particules, même en revenant en arrière ou en lisant à l’envers', async () => {
    const { Projecteur } = await import('@/engine/physiology/atelier'); const images = new Set<(dt: number) => boolean>(); let t = 0, min = 0, n = 0
    const a = { m: { surImage: images, demander() {} }, ctl: {} } as any, p = { duree: 40, etapes: [{ de: 0, a: 1 }] } as any, j = new Projecteur(a, p, { image: (_u: number, dt: number) => { t += dt; min = Math.min(min, t); n++ } } as any)
    j.u = 0.8; j.montrer(); j.aller(0.1); j.extraire({ de: 0.5, a: 0.6, une: true }, true); j.extraire({ de: 0, a: 0.2 }, true); j.borne = null; j.sens = -1; j.jouer(); for (let i = 0; i < 400; i++) images.forEach((f) => f(0.4)); for (let i = 0; i < 50; i++) j.image_(-1); j.arreter()
    expect(n).toBeGreaterThan(400); expect(min).toBe(0)
  })
})
