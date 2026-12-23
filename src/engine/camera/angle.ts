/** Meilleur angle pour montrer une structure : face, dos, dehors ou dessus selon sa forme et sa place. */
import type { Atlas, V3 } from '@/data/atlas'
export function meilleurAngle(atlas: Atlas, sids: number[]): [number, number] {
  const { min, max } = atlas.bornes(sids), c = min.map((v, i) => (v + max[i]) / 2) as V3, e = max.map((v, i) => v - min[i]) as V3, s = atlas.structures[sids[0]], sys = atlas.systemes[s.sys].id
  const face = e[0] * e[1], cote = e[2] * e[1], haut = e[0] * e[2], tete = c[1] > 1.5
  if (haut > 2.2 * Math.max(face, cote)) return [c[0] * 1.5, 0.75]
  if (tete && (sys === 'snc' || sys === 'squelette' || sys === 'sens' || sys === 'muscles' || sys === 'fascias')) { const x = c[0], z = c[2] + 0.02; if (Math.abs(x) > 0.022 || z < -0.02) return [Math.atan2(x * 1.4, Math.abs(x) > 0.022 && Math.abs(z) < 0.03 ? 0.02 : z), 1.42]; return cote > 1.8 * face ? [-1.25, 1.45] : [-0.35, 1.45] }
  if (cote > 2.2 * face) return [c[0] >= 0 ? 1.25 : -1.25, 1.48]
  const dos = c[2] < -0.045 && sys !== 'snc'; return [dos ? Math.PI - c[0] * 1.6 : c[0] * 2.2, Math.PI / 2 - 0.06]
}
