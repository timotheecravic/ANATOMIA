/** Cœur animé : contraction, valves et débits, à partir de la phase du cycle. */
import type { V3 } from '@/data/atlas'
import type { Q } from '../skeleton/quat'
import type { Atelier } from './atelier'
import { cycle } from './vie'
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const tourner = (q: Q, v: V3): V3 => { const t = cross([q[0], q[1], q[2]], v).map((x) => x * 2) as V3, u = cross([q[0], q[1], q[2]], t); return [v[0] + q[3] * t[0] + u[0], v[1] + q[3] * t[1] + u[1], v[2] + q[3] * t[2] + u[2]] }
const Z: V3 = [0, 0, 0]
interface Feuillet { sid: number; ctr: V3; pivot: V3; axe: V3; ouvert: number; ferme: number; valve: 'av' | 'sl' }
/** Feuillets du modèle : charnière au bord d'insertion, angles d'ouverture et de fermeture en radians. */
const SIGMOIDES: [string[], V3][] = [[['left-coronary-leaflet', 'right-coronary-leaflet', 'non-coronary-leaflet'], [0, 1, 0.12]], [['left-semilunar-leaflet-of-pulmonary-valve', 'right-semilunar-leaflet-of-pulmonary-valve', 'anterior-semilunar-leaflet-of-pulmonary-valve'], [0, 0.97, -0.24]]]
/** Anneaux mesurés sur les ventricules du modèle : centre, sens du sang, rayon, feuillets. */
const ANNEAUX: [V3, V3, number, string[]][] = [[[-0.0105, 1.2843, 0.0298], [0.848, -0.249, 0.469], 0.0183, ['inferior-leaflet-of-right-atrioventricular-valve', 'septal-leaflet-of-right-atrioventricular-valve', 'superior-leaflet-of-right-atrioventricular-valve']], [[0.0235, 1.2857, -0.0042], [0.644, -0.342, 0.684], 0.0159, ['posterior-leaflet-of-left-atrioventricular-valve', 'anterior-leaflet-of-left-atrioventricular-valve']]]
export class Coeur {
  f: Feuillet[] = []; etat = cycle(0); /** écartement de chaque pièce en vue éclatée */ ecart = new Map<number, V3>()
  constructor(private a: Atelier) {
    for (const [ids, n0] of SIGMOIDES) { const s = ids.map((i) => a.sids(i)[0]), v = a.centre(...ids), n = unit(n0); for (const sid of s) { const c = a.atlas.structures[sid].ctr, r = sub(c, v), h = dot(r, n), d = unit(r.map((x, i) => x - n[i] * h) as V3), rho = Math.hypot(...r.map((x, i) => x - n[i] * h)); this.f.push({ sid, ctr: c, pivot: c.map((x, i) => x + d[i] * rho * 0.95 - n[i] * 0.004) as V3, axe: cross(n, d), ouvert: 0.62, ferme: 0, valve: 'sl' }) } }
    for (const [v, n0, R, ids] of ANNEAUX) { const n = unit(n0); for (const i of ids) { const sid = a.sids(i)[0]; if (sid === undefined) continue; const c = a.atlas.structures[sid].ctr, r = sub(c, v), h = dot(r, n), d = unit(r.map((x, k) => x - n[k] * h) as V3); this.f.push({ sid, ctr: c, pivot: v.map((x, k) => x + d[k] * R * 0.9) as V3, axe: cross(n, d), ouvert: 0.1, ferme: -0.42, valve: 'av' }) } }
  }
  /** Sépare les pièces du cœur ; k = 0 le réassemble. */
  eclater(k: number, L: [string[], V3][]) { for (const s of this.ecart.keys()) this.a.m.etat.deplacer(s, 0, 0, 0); this.ecart.clear(); if (k) for (const [ids, d] of L) for (const s of this.a.sids(...ids)) { const e = d.map((x) => x * k) as V3; this.ecart.set(s, e); this.a.m.etat.deplacer(s, ...e) } this.a.m.etat.sale() }
  image(u: number) {
    const e = (this.etat = cycle(u)), { vie, m } = this.a; vie.coeur(e.k, e.a)
    for (const f of this.f) {
      const o = f.valve === 'av' ? e.av : e.sl, an = f.ferme + (f.ouvert - f.ferme) * o, q: Q = [f.axe[0] * Math.sin(an / 2), f.axe[1] * Math.sin(an / 2), f.axe[2] * Math.sin(an / 2), Math.cos(an / 2)]
      // La carte graphique tourne autour du centre de la pièce : le décalage ramène la rotation sur la charnière déplacée par le battement.
      const P = vie.point(3, f.pivot), d = sub(f.ctr, P), r = tourner(q, d), E = this.ecart.get(f.sid) ?? Z; m.etat.tourner(f.sid, q); m.etat.deplacer(f.sid, r[0] - d[0] + E[0], r[1] - d[1] + E[1], r[2] - d[2] + E[2])
    }
    m.etat.sale(); return e
  }
}
/** Classes de particules dans le cœur, commandées par le cycle. */
export const debiterCoeur = (a: Atelier, e: ReturnType<typeof cycle>) => { const f = a.flux, r = 0.15 + 2.2 * e.remplissage + 0.9 * e.a * e.av, j = 2.6 * e.ejection; f.debiter('od', 0.55 + 0.4 * e.k); f.debiter('og', 0.55 + 0.4 * e.k); f.debiter('rd', e.av > 0 ? r : 0); f.debiter('rg', e.av > 0 ? r : 0); f.debiter('ed', j); f.debiter('eg', j) }
