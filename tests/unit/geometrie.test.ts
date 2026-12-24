/** Vue éclatée, coupes, rotations et angles articulaires. */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { Atlas, type V3 } from '@/data/atlas'
import { meilleurAngle } from '@/engine/camera/angle'
import { plansDe, retiree } from '@/engine/clipping/coupe'
import { appliquerIntensite, cibles } from '@/engine/explosion/eclate'
import { sidsRegion } from '@/engine/layers/visibilite'
import { axe, entre, ID, len, qi, qm, qr, slerp, torsion, type Q } from '@/engine/skeleton/quat'
import { COUPE0, scene0, type MethodeEclate } from '@/state/scene'
const a = new Atlas(JSON.parse(readFileSync('public/data/atlas.json', 'utf8'))), genou = sidsRegion(a, 'genou', 'r'), E = scene0().eclate, proche = (x: number[], y: number[], n = 6) => x.forEach((v, i) => expect(v).toBeCloseTo(y[i], n))
const METH: MethodeEclate[] = ['anatomique', 'radiale', 'verticale', 'horizontale', 'couche', 'groupe', 'axe']
describe('vue éclatée et réassemblage', () => {
  it('à 0 % chaque pièce revient exactement à sa place', () => { for (const v of cibles(a, genou, E).values()) expect(appliquerIntensite(v, 0)).toEqual([0, 0, 0]) })
  it.each(METH)('la méthode %s écarte les pièces et reste stable', (methode) => { const x = cibles(a, genou, { ...E, methode }), y = cibles(a, genou, { ...E, methode }); expect(x.size).toBe(genou.length); expect([...x]).toEqual([...y]); const l = [...x.values()].map(len); expect(l.every((v) => Number.isFinite(v) && v < 3)).toBe(true); expect(l.filter((v) => v > 0.005).length).toBeGreaterThan(genou.length * 0.6) })
  it('l’intensité est proportionnelle', () => { proche(appliquerIntensite([0.2, -0.4, 0.6], 0.5), [0.1, -0.2, 0.3]) })
  it('ne déplace pas une pièce seule', () => { expect(cibles(a, [genou[0]], E).size).toBe(0) })
  it('réduit nettement les recouvrements du genou', () => { const x = cibles(a, genou, E), n = (v: number) => { let k = 0; for (let i = 0; i < genou.length; i++) for (let j = i + 1; j < genou.length; j++) { const s = a.structures[genou[i]], t = a.structures[genou[j]], p = appliquerIntensite(x.get(s.sid)!, v), q = appliquerIntensite(x.get(t.sid)!, v); if ([0, 1, 2].every((c) => Math.min(s.max[c] + p[c], t.max[c] + q[c]) > Math.max(s.min[c] + p[c], t.min[c] + q[c]))) k++ } return k }; expect(n(1)).toBeLessThan(n(0) * 0.6) })
})
describe('coupes', () => {
  const min: V3 = [-1, 0, -1], max: V3 = [1, 2, 1]
  it('sans mode, aucun plan', () => expect(plansDe(COUPE0, min, max)).toBeNull())
  it.each([['sagittal', 0], ['transversal', 1], ['frontal', 2]] as const)('le plan %s suit son axe', (mode, k) => { const p = plansDe({ ...COUPE0, mode }, min, max)!; expect(Math.abs(p.normale[k])).toBeCloseTo(1); proche(p.centre, [0, 1, 0]) })
  it('parcourt toute la boîte', () => { proche(plansDe({ ...COUPE0, mode: 'transversal', pos: 0 }, min, max)!.centre, [0, 0, 0]); proche(plansDe({ ...COUPE0, mode: 'transversal', pos: 1 }, min, max)!.centre, [0, 2, 0]) })
  it('retire un côté, puis l’autre une fois inversée', () => { const c = { ...COUPE0, mode: 'transversal' as const }, p = plansDe(c, min, max)!.plans, i = plansDe({ ...c, inverse: true }, min, max)!.plans, H: [V3, V3] = [[-0.1, 1.5, -0.1], [0.1, 1.9, 0.1]], B: [V3, V3] = [[-0.1, 0.1, -0.1], [0.1, 0.5, 0.1]]; expect(retiree(...H, p)).not.toBe(retiree(...H, i)); expect(retiree(...H, p)).not.toBe(retiree(...B, p)) })
  it('la double coupe garde une tranche', () => { const p = plansDe({ ...COUPE0, mode: 'transversal', double: true, epaisseur: 0.2 }, min, max)!.plans; expect(p.length).toBe(2); expect(retiree([-0.1, 1.9, -0.1], [0.1, 2, 0.1], p)).toBe(true); expect(retiree([-0.1, 0, -0.1], [0.1, 0.1, 0.1], p)).toBe(true) })
  it('la normale reste unitaire après inclinaison', () => { for (const [x, y] of [[0.3, 0.7], [-1.2, 0.4]]) expect(len(plansDe({ ...COUPE0, mode: 'oblique', a: x, b: y }, min, max)!.normale)).toBeCloseTo(1) })
})
describe('rotations et angles', () => {
  it('tourne un vecteur de 90°', () => proche(qr(axe([0, 0, 1], 90), [1, 0, 0]), [0, 1, 0]))
  it('une rotation suivie de son inverse ne change rien', () => { const q = axe([0.6, 0.8, 0], 73); proche(qm(q, qi(q)), ID) })
  it('retrouve l’angle de flexion et de torsion', () => { for (const x of [-120, -35, 0, 10, 90, 140]) expect(torsion(axe([1, 0, 0], x), [1, 0, 0])[0]).toBeCloseTo(x, 4) })
  it('aligne deux directions, même opposées', () => { proche(qr(entre([1, 0, 0], [0, 0, 1]), [1, 0, 0]), [0, 0, 1]); proche(qr(entre([1, 0, 0], [-1, 0, 0]), [1, 0, 0]), [-1, 0, 0]) })
  it('interpole à mi-chemin', () => expect(torsion(slerp(ID, axe([0, 1, 0], 80) as Q, 0.5), [0, 1, 0])[0]).toBeCloseTo(40, 3))
  it('propose un angle de vue fini pour chaque structure', () => { for (const s of a.structures) if (s.c >= 0) expect(meilleurAngle(a, [s.sid]).every(Number.isFinite)).toBe(true) })
})
