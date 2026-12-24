/** Couches, filtres, visibilité, opacité, annulation et sérialisation d'une scène. */
import { readFileSync } from 'node:fs'
import { beforeEach, describe, expect, it } from 'vitest'
import { Atlas } from '@/data/atlas'
import { calculer, capsule, sidsRegion } from '@/engine/layers/visibilite'
import { couches, exporterScene, importerScene, PRESETS, scene0, SYSTEMES, useScene, type Scene } from '@/state/scene'
const a = new Atlas(JSON.parse(readFileSync('public/data/atlas.json', 'utf8'))), S = (id: string) => { const s = a.sidParId.get(id); if (s === undefined) throw new Error(`structure absente : ${id}`); return s }
const ids = { id: (s: number) => (a.structures[s].c >= 0 && a.structures[s].sys !== a.sys('attaches') ? a.idDe(s) : `#${s}`), sid: (i: string) => (i[0] === '#' ? +i.slice(1) : a.sidParId.get(i)) }
const voir = (p: Partial<Scene>, extra?: Map<number, number>) => calculer(a, { ...scene0(), ...p }, extra), F = S('femur-r'), G = S('femur-l'), D = S('acromial-part-of-deltoid-muscle-r')
describe('couches et visibilité', () => {
  it('n’affiche que les systèmes allumés', () => { const v = voir({ couches: couches(['squelette']) }); for (const s of a.structures) expect(v.dehors[s.sid]).toBe(a.systemes[s.sys].id === 'squelette' ? 1 : 0) })
  it('applique l’opacité de la couche puis celle de la structure', () => { const v = voir({ couches: couches(['squelette'], { squelette: 0.4 }), opacites: { [F]: 0.9 } }); expect(v.dehors[G]).toBeCloseTo(0.4); expect(v.dehors[F]).toBeCloseTo(0.9) })
  it('masque une structure sans toucher à sa jumelle', () => { const v = voir({ masquees: [F] }); expect(v.dehors[F]).toBe(0); expect(v.dehors[G]).toBe(1) })
  it('isole en estompant ou en retirant le reste', () => { expect(voir({ isole: [F], reste: 0.1 }).dehors[G]).toBeCloseTo(0.1); const v = voir({ isole: [F] }); expect(v.dehors.filter((x) => x > 0).length).toBe(1) })
  it('garde une couche verrouillée pendant l’isolation', () => { const c = couches(['squelette', 'muscles']); c.muscles.verrou = true; expect(voir({ couches: c, isole: [F] }).dehors[D]).toBe(1) })
  it('affiche une structure forcée dans une couche éteinte', () => { expect(voir({ couches: couches([]), forcees: [F] }).dehors[F]).toBe(1) })
  it('filtre par côté', () => { const v = voir({ cote: 'r' }); expect(v.dehors[F]).toBe(1); expect(v.dehors[G]).toBe(0) })
  it('filtre par région', () => { const v = voir({ region: 'cuisse' }); expect(a.regParId.has('cuisse')).toBe(true); expect(v.dehors[F]).toBe(1); expect(v.dehors[S('mandible')]).toBe(0) })
  it('filtre par plan', () => { const sup = a.structures.find((s) => s.prof === 1 && a.systemes[s.sys].id === 'muscles')!.sid, pro = a.structures.find((s) => s.prof === 3 && a.systemes[s.sys].id === 'muscles')!.sid; const u = voir({ plan: 'superficiel' }), w = voir({ plan: 'profond' }); expect([u.dehors[sup], u.dehors[pro], w.dehors[sup], w.dehors[pro]]).toEqual([1, 0, 0, 1]) })
  it('retire progressivement les plans superficiels', () => { let avant = Infinity; for (const p of [0, 0.25, 0.5, 0.75, 1]) { const n = voir({ couches: couches([...SYSTEMES]), profondeur: { v: p, portee: 'corps', cible: null, sids: [] } }).dehors.reduce((t, x) => t + (x > 0.5 ? 1 : 0), 0); expect(n).toBeLessThanOrEqual(avant); avant = n } expect(avant).toBeGreaterThan(0) })
  it('la profondeur locale ne vide que la capsule visée', () => { const v = voir({ profondeur: { v: 1, portee: 'region', cible: 'genou', sids: [] } }); expect(v.capsule).not.toBeNull(); expect(v.dehors[D]).toBe(1) })
  it('englobe une cible dans une capsule finie', () => { const c = capsule(a, sidsRegion(a, 'genou', 'r'))!; expect(c.r).toBeGreaterThan(0.02); expect([...c.a, ...c.b, c.r].every(Number.isFinite)).toBe(true); expect(capsule(a, [])).toBeNull() })
  it('la cornée est transparente, sauf choisie ou isolée', () => { const K = S('cornea-r'), c = couches(['sens']); expect(voir({ couches: c }).dehors[K]).toBeLessThan(0.3); expect(voir({ couches: c }).dehors[S('iris-r')]).toBe(1); expect(voir({ couches: c, selection: [K] }).dehors[K]).toBe(1); expect(voir({ couches: c, isole: [K] }).dehors[K]).toBe(1); expect(voir({ couches: c, opacites: { [K]: 0.9 } }).dehors[K]).toBeCloseTo(0.9) })
  it('laisse la priorité aux animations', () => { expect(voir({}, new Map([[F, 0.25]])).dehors[F]).toBeCloseTo(0.25) })
  it.each(PRESETS.map((p) => [p.id, p]))('la vue rapide %s montre des structures', (_i, p) => { expect(voir(p.scene).dehors.filter((x) => x > 0).length).toBeGreaterThan(20) })
  it('calcule la visibilité du corps entier en moins de 16 ms', () => { voir({}); const t = performance.now(); for (let i = 0; i < 20; i++) voir({ couches: couches([...SYSTEMES]) }); expect((performance.now() - t) / 20).toBeLessThan(16) })
})
describe('annuler et rétablir', () => {
  beforeEach(() => useScene.setState({ scene: scene0(), passe: [], futur: [], geste: null })); const st = () => useScene.getState()
  it('revient en arrière puis en avant', () => { st().modifier(() => ({ masquees: [F] })); st().modifier(() => ({ masquees: [F, G] })); st().annuler(); expect(st().scene.masquees).toEqual([F]); st().annuler(); expect(st().scene.masquees).toEqual([]); st().annuler(); st().retablir(); st().retablir(); expect(st().scene.masquees).toEqual([F, G]) })
  it('un glissement ne compte que pour une étape', () => { for (let i = 1; i <= 30; i++) st().modifier(() => ({ reste: i / 100 }), { geste: true }); st().finGeste(); expect(st().passe.length).toBe(1); st().annuler(); expect(st().scene.reste).toBe(0) })
  it('une nouvelle action efface l’avenir', () => { st().modifier(() => ({ reste: 0.2 })); st().annuler(); st().modifier(() => ({ reste: 0.5 })); st().retablir(); expect(st().scene.reste).toBe(0.5) })
  it('l’historique reste borné', () => { for (let i = 0; i < 300; i++) st().modifier(() => ({ reste: i / 300 })); expect(st().passe.length).toBeLessThanOrEqual(80) })
})
describe('sérialisation', () => {
  const riche = (): Scene => ({ ...scene0(), couches: couches(['squelette', 'muscles'], { muscles: 0.3 }), masquees: [G], opacites: { [F]: 0.5 }, couleurs: { [D]: '#112233' }, isole: [F, D], reste: 0.2, selection: [F], cote: 'r', region: 'cuisse', plan: 'profond', profondeur: { v: 0.4, portee: 'region', cible: 'genou', sids: [] }, eclate: { ...scene0().eclate, v: 0.7, methode: 'radiale' }, places: { [F]: { p: [0.1, 0, -0.2], q: [0, 0, 0, 1] } }, verrous: [F], coupe: { ...scene0().coupe, mode: 'sagittal', pos: 0.3 }, etiquettes: 'os', rayonX: true, titre: 'Essai' })
  it('conserve toute la scène à l’aller-retour', () => { const s = riche(), cam = { c: [0, 1, 0] as [number, number, number], d: 2, t: 0.5, p: 1.4 }, r = importerScene(JSON.parse(JSON.stringify(exporterScene(s, ids, cam))), ids); expect(r.scene).toEqual(s); expect(r.camera).toEqual(cam) })
  it('n’écrit que ce qui diffère de la scène de départ', () => { expect(exporterScene(scene0(), ids).scene).toEqual({}) })
  it('utilise des identifiants stables, jamais des numéros internes', () => { expect(exporterScene(riche(), ids).scene.selection).toEqual(['femur-r']) })
  it('refuse un fichier étranger', () => { for (const x of [null, {}, { app: 'autre', scene: {} }, 'texte']) expect(() => importerScene(x, ids)).toThrow() })
  it('neutralise les valeurs invalides', () => { const r = importerScene({ app: 'anatomia', v: 1, scene: { opacites: { 'femur-r': 9, inconnu: 1 }, couleurs: { 'femur-r': 'javascript:1' }, selection: ['nexistepas', 'femur-r'], reste: 'x', eclate: { v: 99, methode: 3 }, coupe: { pos: -4 }, etiquettes: 'pirate', cote: 'z', titre: 'a'.repeat(500) } }, ids).scene; expect(r.opacites).toEqual({ [F]: 1 }); expect(r.couleurs).toEqual({}); expect(r.selection).toEqual([F]); expect(r.reste).toBe(0); expect(r.eclate.v).toBe(1); expect(r.eclate.methode).toBe('anatomique'); expect(r.coupe.pos).toBe(0); expect(r.cote).toBe('tous'); expect(r.etiquettes).toBe('selection'); expect(r.titre!.length).toBe(80) })
})
