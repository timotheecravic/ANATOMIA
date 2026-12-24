/** Pose à la main : les poignées atteignent leur cible, dans les limites des articulations ; les longueurs de muscles restent justes. */
import { readFileSync } from 'node:fs'
import { beforeAll, describe, expect, it } from 'vitest'
import type { V3 } from '@/data/atlas'
import { elevationMax, glisser, lieu, LIMITES, PARTIES, type Partie } from '@/engine/biomechanics/poignees'
import { add, len, qr, sub } from '@/engine/skeleton/quat'
import { Squelette, type Pose } from '@/engine/skeleton/squelette'
let sq: Squelette, a: any
const longueur = (k: string) => { let l = 0, v: V3 | null = null; for (const x of sq.d.m[k][1]) { let s: V3 = [0, 0, 0]; for (const [i, w] of x.slice(3) as [number, number][]) { const r = add(qr(sq.q[i], x.slice(0, 3) as unknown as V3), sq.t[i]); s = [s[0] + r[0] * w, s[1] + r[1] * w, s[2] + r[2] * w] } if (v) l += len(sub(s, v)); v = s } return l }
const nom = (k: string): string => a.c[a.s[+k][0]][1], tire = (p: Partie, c: V3, P0: Pose = {}) => { const r = glisser(sq, P0, p, c); sq.poser(r.P); return { ...r, ou: lieu(sq, p) } }
beforeAll(() => { sq = new Squelette(JSON.parse(readFileSync('public/data/squelette.json', 'utf8'))); a = JSON.parse(readFileSync('public/data/atlas.json', 'utf8')) })
describe('longueur des muscles', () => {
  it('ne change pas quand tout le corps se déplace ou tourne d’un bloc', () => { sq.poser({}); const ks = Object.keys(sq.d.m), r = ks.map(longueur); for (const P of [{ 'racine.x': 1, 'racine.y': 0.4 }, { 'racine.tangage': 90 }, { 'racine.lacet': 120, 'racine.z': -0.8 }] as Pose[]) { sq.poser(P); ks.forEach((k, i) => expect(Math.abs(longueur(k) / r[i] - 1), nom(k)).toBeLessThan(1e-6)) } })
  it('plier le coude n’étire aucun muscle propre de la main', () => { const ks = Object.keys(sq.d.m).filter((k) => /petit doigt|pouce|interosseux palmaires/.test(nom(k)) && !/Extenseur|extenseur|Long|long/.test(nom(k))); expect(ks.length).toBeGreaterThan(10); sq.poser({}); const r = ks.map(longueur); sq.poser({ coude: 120 }); ks.forEach((k, i) => expect(Math.abs(longueur(k) / r[i] - 1), nom(k)).toBeLessThan(0.01)) })
})
describe('poignées', () => {
  const cibles: [Partie, V3][] = [['main.d', [0, 1.52, 0.17]], ['main.d', [-0.3, 2.0, 0.02]], ['main.g', [0.2, 1.38, 0.52]], ['main.g', [0.75, 1.4, 0]], ['pied.d', [-0.1, 0.55, 0.35]], ['pied.g', [0.1, 0.5, -0.38]], ['pied.d', [-0.45, 0.22, 0]], ['tronc', [0, 1.28, 0.3]]]
  it.each(cibles)('%s atteint un point accessible %j', (p, c) => { const r = tire(p, c); expect(len(sub(r.ou, c))).toBeLessThan(0.02) })
  it('un objectif hors de portée ne force jamais une articulation', () => {
    for (const p of PARTIES) for (const c of [[0, 3, 0], [2, 1, 0], [-2, 1, 0], [0, 1, 2], [0, 1, -2], [0, -1, 0], [0, 1.2, 0]] as V3[]) {
      const { P } = tire(p.id, c); for (const [k, v] of Object.entries(P)) { expect(Number.isFinite(v), `${p.id} ${k}`).toBe(true); const l = LIMITES[k.replace(/\.[dg]$/, '')]; if (l && P[k] !== undefined) { expect(v, `${p.id} ${c} ${k}`).toBeGreaterThanOrEqual(l[0] - 0.01); expect(v, `${p.id} ${c} ${k}`).toBeLessThanOrEqual(l[1] + 0.01) } }
      for (const s of ['d', 'g']) if (P[`epaule.elev.${s}`] !== undefined) expect(P[`epaule.elev.${s}`]).toBeLessThanOrEqual(Math.max(elevationMax(P[`epaule.plan.${s}`]), sq.bras0.e) + 0.01)
    }
  })
  it('les pieds restent posés quand on descend le bassin', () => { sq.poser({}); const d = lieu(sq, 'pied.d'), g = lieu(sq, 'pied.g'), r = tire('bassin', [0, 0.62, -0.08]); expect(r.ou[1]).toBeLessThan(0.78); expect(len(sub(lieu(sq, 'pied.d'), d))).toBeLessThan(0.006); expect(len(sub(lieu(sq, 'pied.g'), g))).toBeLessThan(0.006) })
  it('le côté gauche fait comme le droit', () => { const d = tire('main.d', [-0.1, 1.5, 0.3]).P, g = tire('main.g', [0.1, 1.5, 0.3]).P; for (const k of ['epaule.elev', 'coude', 'epaule.rot']) expect(Math.abs(d[`${k}.d`] - g[`${k}.g`]), k).toBeLessThan(2) })
  it('le coude ne saute pas pendant un geste continu', () => { let P: Pose = {}, av: V3 | null = null; for (let i = 1; i <= 40; i++) { const c: V3 = [-0.27 + (0.27 * i) / 40, 0.78 + (0.74 * i) / 40, 0.07 + (0.3 * Math.sin((Math.PI * i) / 40)) + (0.1 * i) / 40]; P = tire('main.d', c, P).P; const e = sq.point('ulna-r'); if (av) expect(len(sub(e, av))).toBeLessThan(0.08); av = e } })
  it('la main ne traverse pas le tronc', () => { const r = tire('main.d', [0, 1.25, 0]); expect(Math.hypot(r.ou[0] / 0.185, r.ou[2] / 0.15)).toBeGreaterThan(0.9) })
  // la cible traverse la zone interdite derrière l'épaule : le bras la contourne, seule la limite est contrôlée ici
  it('tirer longtemps ne contourne pas la limite de l’épaule', () => { let P: Pose = {}; const suite: V3[] = [[-0.3, 2.0, 0.05], [-0.35, 1.9, -0.3], [-0.4, 1.6, -0.6], [-0.3, 1.3, -0.7], [0, 1.3, -0.6], [-0.3, 2.0, 0.05]]; let de: V3 = [-0.27, 0.78, 0.07]; for (const c of suite) { const d0 = de; for (let i = 1; i <= 24; i++) { de = [0, 1, 2].map((k) => d0[k] + ((c[k] - d0[k]) * i) / 24) as unknown as V3; P = tire('main.d', de, P).P; expect(P['epaule.elev.d']).toBeLessThanOrEqual(Math.max(elevationMax(P['epaule.plan.d']), sq.bras0.e) + 0.01); } } })
  it('genou tendu, la cuisse monte moins haut que genou plié', () => { const t = tire('pied.d', [-0.1, 0.95, 0.95]).P, p = tire('pied.d', [-0.1, 0.85, 0.25]).P; expect(t['genou.d']).toBeLessThan(25); expect(t['hanche.flex.d']).toBeLessThan(100); expect(p['hanche.flex.d']).toBeGreaterThan(105) })
})
