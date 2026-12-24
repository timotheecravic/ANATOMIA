/** Reconstruction : disposition des pièces autour de l'ensemble et aimantation. Fonctions pures, testées seules. */
import type { V3 } from '@/data/atlas'
export interface PieceP { sid: number; ctr: V3; /** encombrement (diagonale de la boîte) */ t: number }
export interface Disposition { pos: Map<number, V3>; min: V3; max: V3 }
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const mediane = (l: number[]) => { const a = [...l].sort((x, y) => x - y); return a[Math.floor(a.length / 2)] ?? 0 }
/** Écarte les pièces sur une ellipse, dans le plan de l'écran. La première pièce reste en place ; une pièce très longue est seulement poussée de côté. */
export function disperser(P: PieceP[], x: V3, y: V3, allonge: number, r: () => number, ecart = 0): Disposition {
  const med = mediane(P.map((p) => p.t)), longue = (p: PieceP) => p.t > med * 3, petites = P.filter((p) => !longue(p)), F = petites.length ? petites : P
  const c = [0, 1, 2].map((i) => F.reduce((a, p) => a + p.ctr[i], 0) / F.length) as V3, uv = (p: V3): [number, number] => { const d = p.map((v, i) => v - c[i]) as V3; return [dot(d, x), dot(d, y)] }
  const libres = P.slice(1).filter((p) => !longue(p)), demi = F.reduce((a, p) => { const [u, v] = uv(p.ctr); return Math.max(a, Math.hypot(u, v) + p.t * 0.4) }, 0), grand = Math.max(0, ...libres.map((p) => p.t)), tour = libres.reduce((a, p) => a + p.t * 0.95 + med * 0.15, 0), R = Math.max(demi + grand * 0.5 + ecart * 0.3, tour / (2 * Math.PI)), kx = Math.sqrt(allonge), ky = 1 / kx
  const ordre = [...libres]; for (let i = ordre.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ordre[i], ordre[j]] = [ordre[j], ordre[i]] }
  const pos = new Map<number, V3>(), coins: V3[] = [], poser = (p: PieceP, u: number, v: number) => { const [a, b] = uv(p.ctr), d = x.map((k, i) => k * (u - a) + y[i] * (v - b)) as V3; pos.set(p.sid, d) }
  let ang = r() * Math.PI * 2; const total = ordre.reduce((a, p) => a + p.t + med * 0.15, 0) || 1
  for (const p of ordre) { const part = ((p.t + med * 0.15) / total) * Math.PI * 2; ang += part / 2; const u = Math.cos(ang) * R * kx, v = Math.sin(ang) * R * ky; poser(p, u, v); for (const s of [-0.5, 0.5]) coins.push(c.map((q, i) => q + x[i] * (u + s * p.t) + y[i] * (v + s * p.t)) as V3); ang += part / 2 }
  const lon = P.slice(1).filter(longue); lon.forEach((p, i) => { const s = (i % 2 ? -1 : 1) * R * kx * (1 + Math.floor(i / 2) * 0.5) * 1.35; pos.set(p.sid, x.map((k) => k * s) as V3); coins.push(c.map((q, k) => q + x[k] * s * 1.22) as V3) })
  for (const p of F) for (const s of [-0.4, 0.4]) coins.push(p.ctr.map((q, i) => q + (x[i] + y[i]) * s * p.t) as V3)
  const m = (f: (...l: number[]) => number) => [0, 1, 2].map((i) => f(...coins.map((k) => k[i]))) as V3; return { pos, min: m(Math.min), max: m(Math.max) }
}
/** Distance à l'écran sous laquelle une pièce se remet en place, selon le pointeur et la taille de la pièce. */
export const seuil = (tactile: boolean, taillePx: number) => Math.min(tactile ? 46 : 36, Math.max(tactile ? 26 : 18, taillePx * 0.22))
