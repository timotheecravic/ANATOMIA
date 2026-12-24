/** Briques communes aux exercices : tempo, appuis au sol, prises et accessoires. */
import type { V3 } from '@/data/atlas'
import { add, axe, borne, entre, lisse, mul, sub, type Q } from '@/engine/skeleton/quat'
import type { Cible, Cote, Objectifs, Pose, Squelette } from '@/engine/skeleton/squelette'
import type { Accessoire } from './types'
export const X: V3 = [1, 0, 0]
/** 0 -> 1 pendant [0, a], tenu jusqu'à b, 1 -> 0 jusqu'à c, puis repos. */
export const ar = (u: number, a = 0.46, b = 0.52, c = 0.94) => (u < a ? lisse(u / a) : u < b ? 1 : u < c ? 1 - lisse((u - b) / (c - b)) : 0)
export const entreDeux = (a: number, b: number, k: number) => a + (b - a) * k
export const mix3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]
/** Courbe périodique passant par des points [position 0-100, valeur] (Hermite). */
export function courbe(pts: [number, number][]) { const n = pts.length - 1; return (u: number) => { const x = (((u % 1) + 1) % 1) * 100; let i = 0; while (i < n - 1 && x >= pts[i + 1][0]) i++; const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], p = i > 0 ? pts[i - 1] : [pts[n - 1][0] - 100, pts[n - 1][1]], q = i + 2 <= n ? pts[i + 2] : [pts[1][0] + 100, pts[1][1]], h = x1 - x0, t = (x - x0) / h, m0 = ((y1 - p[1]) / (x1 - p[0])) * h, m1 = ((q[1] - y0) / (q[0] - x0)) * h, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * m1 } }
/** Suite d'étapes [instant, valeur] reliées en douceur. */
export const etapes = (u: number, l: [number, number][]) => { if (u <= l[0][0]) return l[0][1]; for (let i = 1; i < l.length; i++) if (u <= l[i][0]) return entreDeux(l[i - 1][1], l[i][1], lisse((u - l[i - 1][0]) / (l[i][0] - l[i - 1][0]))); return l[l.length - 1][1] }
export const sg = (s: Cote) => (s === 'd' ? -1 : 1)
export const S = (s: Cote) => (s === 'd' ? 'r' : 'l')
export const deux = <T,>(f: (s: Cote, k: number) => T): { d: T; g: T } => ({ d: f('d', -1), g: f('g', 1) })
export const POING: Pose = { doigts: 82, pouce: 70, 'pouce.opp': 30 }
const SOLE: V3 = [0.0775, 0, 0.0], MTP: V3 = [0.08, 0.004, 0.085]
/** Pied posé : x écart, z avancée, ouverture de la pointe, talon levé (pivot sur l'avant-pied). */
export function pied(sq: Squelette, s: Cote, o: { x: number; y?: number; z: number; ouv?: number; talon?: number; pole?: V3 }): Cible {
  const k = sg(s), t = o.talon ?? 0, ouv = o.ouv ?? 8, a = (ouv * Math.PI) / 180, base = t ? MTP : SOLE, q = sq.pied(s, ouv, t), av = t ? add([0, 0, 0], [k * Math.sin(a) * 0.085, 0, Math.cos(a) * 0.085]) : ([0, 0, 0] as V3)
  return { p: [k * o.x + av[0], (o.y ?? 0) + (t ? 0.004 : 0), o.z + av[2]], q, point: [k * base[0], base[1], base[2]], pole: o.pole ?? [k * Math.sin(a), 0.12, Math.cos(a)] }
}
export const pieds = (sq: Squelette, o: Parameters<typeof pied>[2]) => deux((s) => pied(sq, s, o))
type D = V3 | (() => V3)
const val = (x: D) => (typeof x === 'function' ? x() : x)
export function main(sq: Squelette, s: Cote, p: Cible['p'], long: D, paume: D, pole: Cible['pole']): Cible { return { p, q: () => sq.main(s, val(long), val(paume)), pole } }
/** Position et axe de la prise d'une main dans la pose courante. */
export const tenu = (sq: Squelette, s: Cote) => { const g = sq.prise(s); return { p: sq.point(`carpe-${S(s)}`, g.p), axe: sq.dir(`carpe-${S(s)}`, g.axe) } }
export const haltere = (sq: Squelette, s: Cote): Accessoire => { const t = tenu(sq, s); return { t: 'haltere', p: t.p, q: entre(X, mul(t.axe, t.axe[0] < 0 ? -1 : 1)), d: [0.13, 0.055] } }
export const halteres = (sq: Squelette): Accessoire[] => [haltere(sq, 'd'), haltere(sq, 'g')]
/** Barre passant par les deux mains. */
export const barreMains = (sq: Squelette, d: number[] = [1.9, 0.2, 0.05], t: Accessoire['t'] = 'barre'): Accessoire => { const a = tenu(sq, 'd').p, b = tenu(sq, 'g').p; const v = sub(b, a), l = Math.hypot(...v); return { t, p: mix3(a, b, 0.5), q: entre(X, mul(v, 1 / l)), d } }
export const rx = (deg: number): Q => axe(X, deg)
export const SOL: Accessoire = { t: 'sol', p: [0, 0, 0] }
export const banc = (z0: number, z1: number, h: number, l = 0.3): Accessoire => ({ t: 'banc', p: [0, h, (z0 + z1) / 2], d: [l, Math.abs(z1 - z0)] })
/** Coussin incliné : centre, angle (0 à plat, 90 dossier vertical), longueur. */
export const dossier = (p: V3, ang: number, long = 0.7, l = 0.3): Accessoire => ({ t: 'banc', p, q: rx(ang), d: [l, long, 1] })
export { borne, lisse, add, sub, mul, entre, axe }
export type { Cible, Cote, Objectifs, Pose, Squelette }
