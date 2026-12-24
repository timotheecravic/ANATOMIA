/** Demi-largeur du corps vue par la caméra d'un mouvement, rapportée à sa distance de vue. */
import type { Mouvement } from '@/data/mouvements/types'
import { add, qr } from '@/engine/skeleton/quat'
import type { Squelette } from '@/engine/skeleton/squelette'
const TAN = Math.tan((13 * Math.PI) / 180)
export function largeur(sq: Squelette, m: Mouvement): number {
  const v = m.vue, c = v.c ?? [0, 0.88, 0], co = Math.cos(v.t), si = Math.sin(v.t); let k = 0
  for (let i = 0; i < 12; i++) { const im = m.image((i + 0.5) / 12); sq.poser(im.P, im.O); for (let s = 0; s < sq.n; s++) { const p = add(qr(sq.q[s], sq.centre[s]), sq.t[s]), x = (p[0] - c[0]) * co - (p[2] - c[2]) * si, z = (p[0] - c[0]) * si + (p[2] - c[2]) * co; k = Math.max(k, ((Math.abs(x) + 0.05) / TAN + z) / ((v.d ?? 4) * 0.9)) } }
  return k
}
