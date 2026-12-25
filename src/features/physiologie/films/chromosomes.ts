/** Chromosomes dessinés à l'échelle les uns des autres : caryotype, méiose, anomalies de nombre. */
import type { V3 } from '@/data/atlas'
import type { Schema } from '@/engine/physiology/schema'
import { melCol } from './commun'
import { P } from './schemas'
/** Taille en millions de paires de bases et place du centromère, du chromosome 1 au 22, puis X et Y. */
const TAILLE = [248, 242, 198, 190, 182, 171, 159, 145, 138, 134, 135, 133, 114, 107, 102, 90, 83, 80, 59, 64, 47, 51, 156, 57], CENTRE = [0.5, 0.39, 0.46, 0.26, 0.27, 0.36, 0.38, 0.31, 0.35, 0.3, 0.4, 0.27, 0.15, 0.16, 0.19, 0.41, 0.3, 0.21, 0.45, 0.44, 0.28, 0.29, 0.39, 0.18]
export const MERE = '#D8574F', PERE = '#3D6FC9', X = 22, Y = 23
export interface EtatChromosome { p: V3; /** taille d'ensemble */ k?: number; col?: string; /** deux chromatides (X) ou une seule */ double?: boolean; /** écart entre les chromatides, 0 à 1 */ ecart?: number; angle?: number; /** condensation : 0 déroulé, 1 compact */ gene?: [number, string, number?]; col2?: [number, string]; fin?: number }
const N = 26
export class Chromosomes {
  private C
  constructor(S: Schema, public n: number) { this.C = S.cables(n * 2, N, 10) }
  /** i : place dans le dessin ; c : numéro du chromosome, de 0 (chromosome 1) à 23 (Y). */
  poser(i: number, c: number, e: EtatChromosome) {
    const k = e.k ?? 1, L = 0.0002 * TAILLE[c] * k, ce = CENTRE[c], a = e.angle ?? 0, co = Math.cos(a), si = Math.sin(a), r = 0.0036 * Math.sqrt(k) * (e.fin ?? 1); if (k < 0.02) { this.C.cacher(i * 2); this.C.cacher(i * 2 + 1); return }
    for (const s of [0, 1]) { if (s && e.double === false) { this.C.cacher(i * 2 + 1); continue } const m = e.double === false ? 0 : s ? 1 : -1, col = e.col ?? MERE, pt = (t: number): V3 => { const y = (ce - t) * L, d = Math.abs(t - ce), x = m * (r * 0.86 + 0.16 * L * d * d * 2.2 + 0.012 * k * (e.ecart ?? 0)); return [e.p[0] + x * co - y * si, e.p[1] + x * si + y * co, e.p[2]] }
      this.C.poser(i * 2 + s, Array.from({ length: N + 1 }, (_, n) => pt(n / N)), (t) => r * Math.sqrt(Math.max(0.03, 1 - (2 * t - 1) ** 10)) * (1 - 0.3 * Math.exp(-(((t - ce) / 0.05) ** 2))), (t) => { if (e.gene && Math.abs(t - e.gene[0]) < (e.gene[2] ?? 0.045)) return e.gene[1]; const b = 0.5 + 0.5 * Math.sin(t * (18 + c * 1.7) + c * 2), q = e.col2 && t > e.col2[0] ? e.col2[1] : col; return melCol(q, '#FFFFFF', b > 0.62 ? 0.42 : 0) }) }
  }
  fini() { this.C.fini() }
}
/** Places d'un caryotype classé : 22 paires puis les chromosomes sexuels. */
export const CARYOTYPE = (() => { const R = [[0, 1, 2, 3, 4], [5, 6, 7, 8, 9, 10, 11], [12, 13, 14, 15, 16, 17], [18, 19, 20, 21, 22]], T: { c: number; p: V3; /** où écrire son numéro */ b: V3 }[] = []; R.forEach((r, j) => r.forEach((c, i) => { const x = (i - (r.length - 1) / 2) * [0.078, 0.058, 0.064, 0.072][j], y = [0.113, 0.034, -0.038, -0.1][j]; T.push({ c, p: P(x, y, 0), b: P(x, y - 0.0106 - 0.0002 * (1 - CENTRE[c]) * TAILLE[c], 0) }) })); return T })()
export const nomChromosome = (c: number) => (c === X ? 'X' : c === Y ? 'Y' : String(c + 1))
