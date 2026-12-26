import { readFileSync } from 'node:fs'
import { beforeAll, describe, expect, it } from 'vitest'
import { Atlas } from '@/data/atlas'
import { Savoir } from '@/data/fiches'
import { MOUVEMENTS_RECHERCHE } from '@/data/catalogue-mouvements'
import { PROCESSUS_RECHERCHE } from '@/data/processus/liste'
import { MALADIES, MALADIES_RECHERCHE } from '@/data/maladies/liste'
import { CHAPITRES, SVT_RECHERCHE } from '@/data/svt/liste'
import { construire, distance, normaliser, phonetique, type Moteur } from '@/services/search/recherche'
let m: Moteur
const J = (f: string) => JSON.parse(readFileSync(`public/data/${f}.json`, 'utf8'))
beforeAll(() => { const a = new Atlas(J('atlas')); m = construire(a, new Savoir(J("fiches")), MOUVEMENTS_RECHERCHE, J('reliefs')) })
const premiers = (q: string, n = 4) => m.chercher(q, n).map((r) => r.e.nom.toLowerCase()).join(' | ')
describe('recherche', () => {
  it('normalise accents, ligatures et ponctuation', () => { expect(normaliser('  Œsophage, É-pi ')).toBe('oesophage e pi') })
  it('mesure les fautes de frappe, transposition comprise', () => { expect(distance('femur', 'fmeur', 2)).toBe(1); expect(distance('tibia', 'tibla', 2)).toBe(1); expect(distance('a', 'abcdef', 2)).toBe(3) })
  it('rapproche les écritures phonétiques', () => { expect(phonetique('bissep')).toBe(phonetique('bicep')); expect(phonetique('brakial')).toBe(phonetique('brachial')) })
  it.each([['biceps', 'biceps'], ['bisseps brakial', 'biceps brachial'], ['femur', 'fémur'], ['fémur', 'fémur'], ['FEMURE', 'fémur'], ['rotule', 'patella'], ['omoplate', 'scapula'], ['cubitus', 'ulna'], ['peroné', 'fibula'], ['grand fessié', 'grand fessier'], ['ischio', 'ischio'], ['ligament croisé antérieur', 'croisé antérieur'], ['LCA', 'croisé antérieur'], ['nerf ciatique', 'sciatique'], ['coeur', 'cœur'], ['foi', 'foie'], ['aorte', 'aorte'], ['squat', 'squat'], ['developé couché', 'développé couché'], ['genou', 'genou']])('« %s » trouve « %s »', (q, attendu) => { expect(premiers(q)).toContain(attendu) })
  it.each([['grand trochanter', 'fémur'], ['trochanter major', 'fémur'], ['malléole latérale', 'fibula'], ['épine de la scapula', 'scapula'], ['tubérosité tibiale', 'tibia'], ['acromion', 'scapula'], ['foramen magnum', 'os occipital']])('trouve le relief « %s »', (q, os) => { const r = m.chercher(q, 3).find((x) => x.e.type === 'relief'); expect(r?.e.region.toLowerCase()).toContain(os); expect(r?.e.relief).toMatch(/^[a-z0-9-]+$/) })
  it('garde les structures entières devant leurs reliefs', () => { for (const [q, id] of [['fémur', 'femur-r'], ['foie', 'foie'], ['scapula', 'scapula-r'], ['rein', 'rein']]) { const r = m.chercher(q, 1)[0].e; expect(r.type, q).not.toBe('relief'); expect(`${r.id}`).toContain(id.replace('-r', '')) } })
  it('comprend le côté', () => { expect(m.chercher('fémur gauche', 1)[0].e.id).toMatch(/-l$/); expect(m.chercher('fémur droit', 1)[0].e.id).toMatch(/-r$/) })
  it('ne renvoie rien pour un mot sans rapport', () => { expect(m.chercher('xqzwvv')).toEqual([]) })
  it('répond en moins de 100 ms', () => { const L = ['b', 'bi', 'bicep', 'ligament croise anterieur du genou', 'artere', 'nerf mediam', 'muscl', 'os']; for (const q of L) m.chercher(q, 12); const t = L.map((q) => { const a = performance.now(); m.chercher(q, 12); return performance.now() - a }); expect(Math.max(...t)).toBeLessThan(100) })
  it('mots courants', () => { for (const [q, r] of [['épiderme', /peau/], ['pomme d’Adam', /cartilage thyroïde/], ['côte flottante', /onzième côte/], ['matière grise', /encéphale/], ['pénis', /pénis/], ['anus', /sphincter anal/], ['grand droit', /droit de l’abdomen/], ['mal de dos', /dos/], ['lobe frontal', /gyrus frontal/]] as const) expect(premiers(q), q).toMatch(r) })
  it('croise la nature et la région', () => { for (const [q, r] of [['nerf de la main', /nerf/], ['muscle de la cuisse', /sartorius|quadriceps|gracile/], ['cartilage de la hanche', /cartilage articulaire de la tête fémorale/], ['vertèbre lombaire', /vertèbre l\d/], ['cartilage du genou', /cartilage|ménisque/]] as const) expect(premiers(q, 6), q).toMatch(r) })
})
describe('recherche complète, comme dans l’application', () => {
  let c: Moteur; beforeAll(() => { c = construire(new Atlas(J('atlas')), new Savoir(J('fiches')), [...MOUVEMENTS_RECHERCHE, ...PROCESSUS_RECHERCHE, ...MALADIES_RECHERCHE, ...SVT_RECHERCHE], J('reliefs')) })
  it('chaque blessure ou maladie sort en premier quand on tape son nom', () => { for (const x of MALADIES) expect(c.chercher(x.nom, 1)[0]?.e.id, x.nom).toBe(`/maladies/${x.id}`) }, 20_000)
  it('chaque chapitre de SVT est dans les deux premiers résultats', () => { for (const x of CHAPITRES) expect(c.chercher(x.titre, 2).map((y) => y.e.id), x.titre).toContain(`/svt/${x.id}`) }, 20_000)
  it.each([['infarctus', 'Infarctus du myocarde'], ['crise cardiaque', 'Infarctus du myocarde'], ['entorse', 'Entorse de la cheville'], ['fracture', 'Fracture\u00a0: comment l’os se répare'], ['cancers', 'Comment naît un cancer'], ['tumeur', 'Tumeur\u00a0: bénigne ou cancer\u00a0?'], ['alcool', 'Addictions\u00a0: tabac, alcool, drogues, jeux'], ['urgence', 'Arrêt cardiaque\u00a0: masser et défibriller'], ['crise de panique', 'Anxiété et crise de panique'], ['tique', 'Maladie de Lyme'], ['jaunisse', 'Hépatites virales'], ['hernie discale', 'Sciatique et hernie discale'], ['LCA', 'Rupture du ligament croisé antérieur'], ['SEP', 'Sclérose en plaques'], ['plaie', 'Plaie et cicatrisation'], ['vertige', 'Vertige des positions (VPPB)'], ['rotule', 'Patella'], ['prostate', 'Prostate'], ['tendinite', 'Tendinopathie (tendinite)'], ['lumbago', 'Mal de dos aigu (lumbago)']])('« %s » donne d’abord « %s »', (q, nom) => { expect(c.chercher(q, 1)[0].e.nom).toBe(nom) })
})
