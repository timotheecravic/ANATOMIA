/** Plans de coupe : normale et position calculées dans la boîte visible. */
import type { V3 } from '@/data/atlas'
import type { Coupe } from '@/state/scene'
export interface Plans { plans: [V3, number][]; centre: V3; normale: V3; taille: number }
const rot = (v: V3, u: V3, t: number): V3 => { const c = Math.cos(t), s = Math.sin(t), d = u[0] * v[0] + u[1] * v[1] + u[2] * v[2], x: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; return v.map((k, i) => k * c + x[i] * s + u[i] * d * (1 - c)) as V3 }
export const BASES: Record<string, V3> = { sagittal: [1, 0, 0], frontal: [0, 0, 1], transversal: [0, 1, 0], oblique: [0, Math.SQRT1_2, Math.SQRT1_2], libre: [0, 0, 1] }
export function plansDe(c: Coupe, min: V3, max: V3): Plans | null {
  if (c.mode === 'aucune') return null
  const base = BASES[c.mode]; let n: V3 = [...base]; const u: V3 = c.mode === 'transversal' ? [1, 0, 0] : [0, 1, 0], w: V3 = c.mode === 'transversal' ? [0, 0, 1] : c.mode === 'sagittal' ? [0, 0, 1] : [1, 0, 0]
  n = rot(rot(n, u, c.a), w, c.b); const e = max.map((v, i) => (v - min[i]) / 2) as V3, m = min.map((v, i) => (v + max[i]) / 2) as V3
  const demi = Math.abs(n[0]) * e[0] + Math.abs(n[1]) * e[1] + Math.abs(n[2]) * e[2], pos = (c.pos * 2 - 1) * demi, centre = m.map((v, i) => v + n[i] * pos) as V3, d = n[0] * centre[0] + n[1] * centre[1] + n[2] * centre[2]
  const s = c.inverse ? -1 : 1, plans: [V3, number][] = [[n.map((v) => v * s) as V3, -d * s]]
  if (c.double) { const ep = Math.max(0.002, c.epaisseur * 2 * demi); plans.push([n.map((v) => -v * s) as V3, (d - s * ep) * s]) }
  return { plans, centre, normale: n, taille: Math.hypot(...e) * 2 }
}
/** Une structure est-elle entièrement retirée par la coupe ? */
export const retiree = (min: V3, max: V3, p: [V3, number][]) => p.some(([n, d]) => n[0] * (n[0] > 0 ? min[0] : max[0]) + n[1] * (n[1] > 0 ? min[1] : max[1]) + n[2] * (n[2] > 0 ? min[2] : max[2]) + d > 0)
