import { readFileSync } from 'node:fs'
import { beforeAll, describe, expect, it } from 'vitest'
import { Atlas } from '@/data/atlas'
import { Savoir } from '@/data/fiches'
import { MOUVEMENTS_RECHERCHE } from '@/data/catalogue-mouvements'
import { construire, distance, normaliser, phonetique, type Moteur } from '@/services/search/recherche'
let m: Moteur
const J = (f: string) => JSON.parse(readFileSync(`public/data/${f}.json`, 'utf8'))
beforeAll(() => { const a = new Atlas(J('atlas')); m = construire(a, new Savoir(J("fiches")), MOUVEMENTS_RECHERCHE) })
const premiers = (q: string, n = 4) => m.chercher(q, n).map((r) => r.e.nom.toLowerCase()).join(' | ')
describe('recherche', () => {
  it('normalise accents, ligatures et ponctuation', () => { expect(normaliser('  Œsophage, É-pi ')).toBe('oesophage e pi') })
  it('mesure les fautes de frappe, transposition comprise', () => { expect(distance('femur', 'fmeur', 2)).toBe(1); expect(distance('tibia', 'tibla', 2)).toBe(1); expect(distance('a', 'abcdef', 2)).toBe(3) })
  it('rapproche les écritures phonétiques', () => { expect(phonetique('bissep')).toBe(phonetique('bicep')); expect(phonetique('brakial')).toBe(phonetique('brachial')) })
  it.each([['biceps', 'biceps'], ['bisseps brakial', 'biceps brachial'], ['femur', 'fémur'], ['fémur', 'fémur'], ['FEMURE', 'fémur'], ['rotule', 'patella'], ['omoplate', 'scapula'], ['cubitus', 'ulna'], ['peroné', 'fibula'], ['grand fessié', 'grand fessier'], ['ischio', 'ischio'], ['ligament croisé antérieur', 'croisé antérieur'], ['LCA', 'croisé antérieur'], ['nerf ciatique', 'sciatique'], ['coeur', 'cœur'], ['foi', 'foie'], ['aorte', 'aorte'], ['squat', 'squat'], ['developé couché', 'développé couché'], ['genou', 'genou']])('« %s » trouve « %s »', (q, attendu) => { expect(premiers(q)).toContain(attendu) })
  it('comprend le côté', () => { expect(m.chercher('fémur gauche', 1)[0].e.id).toMatch(/-l$/); expect(m.chercher('fémur droit', 1)[0].e.id).toMatch(/-r$/) })
  it('ne renvoie rien pour un mot sans rapport', () => { expect(m.chercher('xqzwvv')).toEqual([]) })
  it('répond en moins de 100 ms', () => { const L = ['b', 'bi', 'bicep', 'ligament croise anterieur du genou', 'artere', 'nerf mediam', 'muscl', 'os']; for (const q of L) m.chercher(q, 12); const t = L.map((q) => { const a = performance.now(); m.chercher(q, 12); return performance.now() - a }); expect(Math.max(...t)).toBeLessThan(100) })
})
