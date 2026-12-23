/** Quaternions [x, y, z, w] et vecteurs, sans allocation inutile. */
import type { V3 } from '@/data/atlas'
export type Q = [number, number, number, number]
export const ID: Q = [0, 0, 0, 1]
export const RAD = Math.PI / 180
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
export const len = (a: V3) => Math.hypot(a[0], a[1], a[2])
export const unit = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
export const perp = (a: V3, n: V3): V3 => unit(sub(a, mul(n, dot(a, n))))
export const borne = (x: number, a: number, b: number) => (x < a ? a : x > b ? b : x)
export const qm = (a: Q, b: Q): Q => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]]
export const qi = (q: Q): Q => [-q[0], -q[1], -q[2], q[3]]
export const qr = (q: Q, v: V3): V3 => { const x = 2 * (q[1] * v[2] - q[2] * v[1]), y = 2 * (q[2] * v[0] - q[0] * v[2]), z = 2 * (q[0] * v[1] - q[1] * v[0]); return [v[0] + q[3] * x + q[1] * z - q[2] * y, v[1] + q[3] * y + q[2] * x - q[0] * z, v[2] + q[3] * z + q[0] * y - q[1] * x] }
/** Rotation d'un angle en degrés autour d'un axe unitaire. */
export const axe = (a: V3, deg: number): Q => { const h = (deg * RAD) / 2, s = Math.sin(h); return [a[0] * s, a[1] * s, a[2] * s, Math.cos(h)] }
export const qn = (q: Q): Q => { const l = Math.hypot(...q) || 1; return [q[0] / l, q[1] / l, q[2] / l, q[3] / l] }
/** Plus courte rotation amenant a sur b (vecteurs unitaires). */
export const entre = (a: V3, b: V3): Q => { const d = dot(a, b); if (d < -0.99999) { const p = perp(Math.abs(a[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], a); return [p[0], p[1], p[2], 0] } const c = cross(a, b); return qn([c[0], c[1], c[2], 1 + d]) }
/** Part de la rotation q effectuée autour de l'axe a ; q = torsion · reste. */
export function torsion(q: Q, a: V3): [number, Q] { const d = q[0] * a[0] + q[1] * a[1] + q[2] * a[2]; const t = qn([a[0] * d, a[1] * d, a[2] * d, q[3]]); let ang = (2 * Math.atan2(d, q[3])) / RAD; if (ang > 180) ang -= 360; if (ang < -180) ang += 360; return [ang, qm(qi(t), q)] }
/** Rotation envoyant le repère direct (e1, e2) sur (f1, f2). */
export function repere(e1: V3, e2: V3, f1: V3, f2: V3): Q { const q1 = entre(e1, f1), e = qr(q1, e2), c = dot(e, f2), s = dot(cross(e, f2), f1); return qm(axe(f1, Math.atan2(s, c) / RAD), q1) }
export const slerp = (a: Q, b: Q, t: number): Q => { const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], s = d < 0 ? -1 : 1, k = Math.abs(d); if (k > 0.9995) return qn([0, 1, 2, 3].map((i) => a[i] + (b[i] * s - a[i]) * t) as Q); const o = Math.acos(k), x = Math.sin((1 - t) * o) / Math.sin(o), y = (Math.sin(t * o) / Math.sin(o)) * s; return [a[0] * x + b[0] * y, a[1] * x + b[1] * y, a[2] * x + b[2] * y, a[3] * x + b[3] * y] }
export const lisse = (x: number) => { const t = borne(x, 0, 1); return t * t * (3 - 2 * t) }
