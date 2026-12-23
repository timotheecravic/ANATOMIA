/** Vue éclatée : positions cibles stables, calculées depuis la position anatomique de référence.
 *  décalage(v) = v × cible ; à 0 le décalage vaut exactement 0, sans accumulation d'erreur. */
import type { Atlas, V3 } from '@/data/atlas'
import type { Scene } from '@/state/scene'
import { TRAJETS } from './trajectoires'
type Axes = { a: V3; b: V3; pousse: V3 }
const AXES: Record<string, Axes> = {
  t: { a: [0, 1.46, -0.01], b: [0, 1.75, 0], pousse: [0, 0.34, 0] }, c: { a: [0, 0.86, -0.02], b: [0, 1.46, -0.01], pousse: [0, 0, 0] },
  br: { a: [-0.2, 1.4, -0.03], b: [-0.3, 0.72, 0.03], pousse: [-0.42, 0, 0] }, bl: { a: [0.2, 1.4, -0.03], b: [0.3, 0.72, 0.03], pousse: [0.42, 0, 0] },
  jr: { a: [-0.1, 0.86, -0.01], b: [-0.11, 0.02, -0.02], pousse: [-0.16, -0.3, 0] }, jl: { a: [0.1, 0.86, -0.01], b: [0.11, 0.02, -0.02], pousse: [0.16, -0.3, 0] },
}
const zone = (c: V3): string => (c[1] > 1.46 ? 't' : Math.abs(c[0]) > (c[1] > 1.3 ? 0.15 : 0.17) && c[1] > 0.62 ? (c[0] < 0 ? 'br' : 'bl') : c[1] < 0.86 ? (c[0] < 0 ? 'jr' : 'jl') : 'c')
const surAxe = (c: V3, a: V3, b: V3): V3 => { const ab = b.map((v, i) => v - a[i]), t = Math.min(1, Math.max(0, ((c[0] - a[0]) * ab[0] + (c[1] - a[1]) * ab[1] + (c[2] - a[2]) * ab[2]) / (ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2))); return a.map((v, i) => v + ab[i] * t) as V3 }
const norme = (v: V3): V3 => { const n = Math.hypot(...v); return n > 1e-6 ? (v.map((x) => x / n) as V3) : [0, 0, 1] }
/** Décalages cibles (à 100 %) des structures données. */
export function cibles(atlas: Atlas, sids: number[], e: Scene['eclate']): Map<number, V3> {
  const out = new Map<number, V3>(); if (sids.length < 2) { return out }
  const S = sids.map((k) => atlas.structures[k]), courts = S.filter((s) => Math.max(...s.max.map((v, i) => v - s.min[i])) < 0.2).map((s) => s.sid), { min, max } = atlas.bornes(S.length < 150 && courts.length >= 3 && courts.length >= S.length * 0.5 ? courts : sids), ctr = min.map((v, i) => (v + max[i]) / 2) as V3, ext = max.map((v, i) => v - min[i]) as V3, taille = Math.max(...ext), grand = taille > 0.95 && sids.length > 150
  const amp = taille * 0.62 * e.ampleur, ligne = AXES[zone(ctr)]
  const axeMembre = (c: V3): V3 => (grand ? surAxe(c, AXES[zone(c)].a, AXES[zone(c)].b) : ligne === AXES.c || ligne === AXES.t ? ([ctr[0], c[1] * 0.6 + ctr[1] * 0.4, ctr[2]] as V3) : surAxe(c, ligne.a, ligne.b))
  const rang = new Map<number, number>(); if (e.methode === 'verticale' || e.methode === 'horizontale' || e.methode === 'axe') { const k = e.methode === 'verticale' ? 1 : e.methode === 'horizontale' ? 0 : 'xyz'.indexOf(e.axe); [...S].sort((a, b) => a.ctr[k] - b.ctr[k]).forEach((s, i) => rang.set(s.sid, (i / (S.length - 1)) * 2 - 1)) }
  const grp = new Map<number, V3>(); if (e.methode === 'groupe') { const m = new Map<string, number[]>(); for (const s of S) { const g = cleGroupe(atlas, s.sid); (m.get(g) ?? m.set(g, []).get(g)!).push(s.sid) } for (const l of m.values()) { const b = atlas.bornes(l), c = b.min.map((v, i) => (v + b.max[i]) / 2) as V3; for (const k of l) grp.set(k, c) } }
  for (const s of S) {
    let d: V3 = [0, 0, 0]; const c = s.ctr, rel = c.map((v, i) => v - ctr[i]) as V3
    if (e.methode === 'radiale') { const n = norme(rel), l = Math.hypot(...rel) / (taille / 2 || 1); d = n.map((v) => v * amp * (0.35 + 0.65 * l)) as V3 }
    else if (e.methode === 'verticale') d = [0, rang.get(s.sid)! * amp * 1.5 + (rel[1] / (ext[1] || 1)) * amp, 0]
    else if (e.methode === 'horizontale') d = [rang.get(s.sid)! * amp * 1.6 + (rel[0] / (ext[0] || 1)) * amp, 0, 0]
    else if (e.methode === 'axe') { const k = 'xyz'.indexOf(e.axe); d[k] = rang.get(s.sid)! * amp * 1.5 + (rel[k] / (ext[k] || 1)) * amp }
    else if (e.methode === 'groupe') { const g = grp.get(s.sid)!, r = g.map((v, i) => v - ctr[i]) as V3, n = norme(r); d = n.map((v) => v * amp * 1.15) as V3 }
    else {
      const o = axeMembre(c), hor = c.map((v, i) => v - o[i]) as V3; hor[1] *= 0.35; const l = Math.hypot(...hor), n: V3 = l < 0.004 ? [s.cote === 'r' ? -0.5 : s.cote === 'l' ? 0.5 : 0, 0, 1] : norme(hor), prof = 1 - Math.min(1, s.d)
      if (e.methode === 'couche') d = n.map((v) => v * amp * (0.1 + prof * 1.25)) as V3
      else { const z = AXES[zone(c)].pousse, k = grand ? 0.34 : 1; d = n.map((v, i) => v * amp * k * (0.18 + prof * 0.95) + (grand ? z[i] * 0.9 : i === 1 ? (rel[1] / (ext[1] || 1)) * amp * 0.95 : 0)) as V3 }
    }
    out.set(s.sid, d)
  }
  if (e.methode === 'anatomique' && !grand) for (const s of S) { const t = s.c >= 0 ? TRAJETS[atlas.concepts[s.c].id] : null; if (t) { const m = s.cote === 'l' ? -1 : 1; out.set(s.sid, [t[0] * m * e.ampleur, t[1] * e.ampleur, t[2] * e.ampleur]) } }
  if (S.length <= 420) detendre(atlas, S.map((s) => s.sid), out, e)
  return out
}
function cleGroupe(atlas: Atlas, sid: number): string { const s = atlas.structures[sid], c = atlas.concepts[s.c]; if (!c) return 'a' + s.sys; const p = atlas.groupes[c.grp]; return `${s.sys}-${p?.id ?? ''}-${s.cote}` }
/** Écarte les boîtes qui se recouvrent encore, le long de la trajectoire de la pièce la plus excentrée. */
function detendre(atlas: Atlas, sids: number[], out: Map<number, V3>, e: Scene['eclate']) {
  const B = sids.map((k) => { const s = atlas.structures[k], d = out.get(k)!; return { k, c: s.ctr.map((v, i) => v + d[i]) as V3, h: s.max.map((v, i) => ((v - s.min[i]) / 2) * 0.62 + 0.0015) as V3, l: Math.hypot(...d) || 1e-6, fixe: s.c >= 0 && !!TRAJETS[atlas.concepts[s.c].id] } })
  for (let it = 0; it < 26; it++) {
    let bouge = 0
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const a = B[i], b = B[j]; const ox = a.h[0] + b.h[0] - Math.abs(a.c[0] - b.c[0]); if (ox <= 0) continue; const oy = a.h[1] + b.h[1] - Math.abs(a.c[1] - b.c[1]); if (oy <= 0) continue; const oz = a.h[2] + b.h[2] - Math.abs(a.c[2] - b.c[2]); if (oz <= 0) continue
      const k = e.methode === 'axe' ? 'xyz'.indexOf(e.axe) : e.methode === 'verticale' ? 1 : e.methode === 'horizontale' ? 0 : ox <= oy && ox <= oz ? 0 : oz <= oy ? 2 : 1, o = [ox, oy, oz][k], sg = a.c[k] >= b.c[k] ? 1 : -1, wa = a.fixe && !b.fixe ? 0 : b.fixe && !a.fixe ? 1 : 0.5
      a.c[k] += sg * o * wa * 0.55; b.c[k] -= sg * o * (1 - wa) * 0.55; bouge++
    }
    if (!bouge) break
  }
  for (const b of B) { const s = atlas.structures[b.k]; out.set(b.k, b.c.map((v, i) => v - s.ctr[i]) as V3) }
}
export const appliquerIntensite = (cible: V3, v: number): V3 => (v === 0 ? [0, 0, 0] : [cible[0] * v, cible[1] * v, cible[2] * v])
export const quat = { mul: (a: number[], b: number[]): [number, number, number, number] => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], axe: (u: V3, t: number): [number, number, number, number] => { const s = Math.sin(t / 2); return [u[0] * s, u[1] * s, u[2] * s, Math.cos(t / 2)] } }
