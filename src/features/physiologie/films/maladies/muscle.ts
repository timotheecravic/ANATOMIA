/** Au microscope : fibres musculaires striées, leur rupture, leur inflammation et leur réparation. */
import type { V3 } from '@/data/atlas'
import type { Repere } from '@/engine/physiology/atelier'
import { hasard, type Schema } from '@/engine/physiology/schema'
import { lis, melCol } from '../commun'
import { Fils } from '../outils'
import { disque, P } from '../schemas'
import { Epanchement } from './base'
import { Venue } from './fibres'
export interface EtatMuscle { /** 0 relâché, 1 contracté */ contr?: number; rompu?: number; ecart?: number; /** stries désorganisées par endroits */ stries?: number; sang?: number; defense?: number; /** cellules satellites qui réparent */ satellites?: number; /** jeunes fibres qui comblent la brèche */ comble?: number; /** tissu cicatriciel */ cicatrice?: number; /** fibres grosses ou maigres */ taille?: number; /** membrane qui fuit */ fuite?: number; graisse?: number; t?: number }
const NF = 14, NS = 120, L = 0.2
export class FibresMuscle {
  private F; private N; private A: Epanchement; private D: Venue; private B: Venue; private C: Fils; private G; private f: { y: number; z: number; c: number; k: number; q: number; r: number }[]; private c: { p: V3; a: number; b: number; s: number }[]; private g: V3[]; e: EtatMuscle = {}
  constructor(S: Schema) {
    const h = hasard(21); this.F = S.cables(NF, NS, 12); this.f = Array.from({ length: NF }, (_, i) => { const r = i < 5 ? 0 : i < 9 ? 1 : 2, c = [i, i - 5, i - 9][r], n = [5, 4, 5][r]; return { y: (c - (n - 1) / 2) * 0.041 + (h() - 0.5) * 0.004, z: 0.035 - r * 0.036, c: (h() - 0.5) * 0.12, k: ((i * 5) % NF) / NF, q: h() * 6.28, r: 0.0192 * (0.93 + 0.14 * h()) } })
    this.N = S.nuage(NF * 5, 0.0055); for (let i = 0; i < NF * 5; i++) this.N.teinter(i, '#5B3C8C'); this.C = new Fils(S, 90, 0.0022, '#F0E2C8'); this.c = Array.from({ length: 90 }, () => ({ p: [h() * 2 - 1, h() * 2 - 1, h() * 2 - 1], a: (h() - 0.5) * 2.8, b: (h() - 0.5) * 2, s: h() })); this.G = S.nuage(60, 0.012); this.g = Array.from({ length: 60 }, (_, i) => { this.G.teinter(i, i % 3 ? '#F2D27A' : '#EBC566'); return [(h() * 2 - 1) * L * 0.95, (h() * 2 - 1) * 0.09, (h() * 2 - 1) * 0.05] })
    this.A = new Epanchement(S, 110, 0.0062, ['#D23B36', '#C22F2C', '#DE4B43'], 8, disque()); this.D = new Venue(S, 16, 0.0098, '#E8DDF2', '#7A4FB0', [0.08, 0.085, 0.016], [0.16, 0.14, 0.02]); this.B = new Venue(S, 12, 0.0082, '#F3C77A', '#A86512', [0.075, 0.075, 0.016], [0.19, 0.12, 0.02], 11)
  }
  poser(x: EtatMuscle) {
    const e = { contr: 0, rompu: 0, ecart: 0, stries: 0, sang: 0, defense: 0, satellites: 0, comble: 0, cicatrice: 0, taille: 1, fuite: 0, graisse: 0, t: 0, ...x }; this.e = e; const l = L * (1 - 0.24 * e.contr), gr = (1 + 0.16 * e.contr) * e.taille
    this.f.forEach((f, i) => {
      const casse = f.k < e.rompu && e.ecart > 1e-4, pts: V3[] = [], mal = lis(0, 0.5, e.stries - f.k * 0.5), maigre = e.taille < 1 ? 1 - (1 - e.taille) * (0.4 + f.k) : 1
      for (let j = 0; j <= NS; j++) { const t = j / NS; let s = t * 2 - 1, d = 0; if (casse) { const n = NS / 2, c = j <= n ? -1 : 1; s = c < 0 ? -1 + ((f.c + 1) * j) / n : f.c + ((1 - f.c) * (j - n)) / n; d = Math.max(0, 1 - Math.abs(s - f.c) / 0.3); pts.push(P(s * l + c * e.ecart * (0.6 + 0.4 * d) * (1 - e.comble), f.y + d * d * 0.008 * Math.sin(f.q) * (1 - e.comble), f.z)) } else pts.push(P(s * l, f.y + 0.0012 * Math.sin(s * 9 + f.q), f.z)) }
      const pas = 26, R = f.r * gr * maigre
      this.F.poser(i, pts, (t) => { const d = Math.abs(t - 0.5) * NS; if (!casse) return R * (1 + 0.012 * Math.cos(t * pas * 6.283)); return d < 0.6 ? 0.00001 : R * (0.35 + 0.65 * lis(0, 14, d)) * (1) }, (t) => { const n = 0.5 + 0.5 * Math.cos(t * pas * 6.283 + mal * 3.2 * Math.sin(t * 19 + f.q) * (0.5 + 0.5 * Math.sin(t * 7 + f.q * 2))), k = n > 0.72 ? 0.62 : n < 0.12 ? 0.85 : 0.12, z = casse ? lis(0.16, 0.03, Math.abs(t - 0.5)) : 0; return melCol(melCol('#C8635B', '#8E3038', k), z > 0.05 && e.comble > 0.05 ? '#E9A79B' : '#E3B1A4', z > 0.05 && e.comble > 0.05 ? z * (1 - e.cicatrice * 0.2) : 0.5 * mal * (0.5 + 0.5 * Math.sin(t * 7 + f.q * 2))) })
      for (let k = 0; k < 5; k++) { const s = -0.82 + k * 0.41 + 0.08 * Math.sin(f.q + k), c = casse && e.comble > 0.4 && k === 2, a = c ? 0 : 1; this.N.poser(i * 5 + k, P(s * l + (casse ? Math.sign(s - f.c) * e.ecart * 0.6 * (1 - e.comble) : 0), f.y + a * R * 0.72 * Math.cos(f.q + k), f.z + R * (c ? 1.0 : 0.72)), [1.7, 0.75, 0.5]) }
    }); this.F.fini(); this.N.fini()
    this.c.forEach((q, i) => { const k = lis(q.s * 0.6, q.s * 0.6 + 0.4, e.cicatrice), m = 0.02; const c = P(q.p[0] * (0.035 + e.ecart), q.p[1] * 0.088, 0.03 + q.p[2] * 0.03), d: V3 = [Math.cos(q.a) * Math.cos(q.b) * m * k, Math.sin(q.a) * m * k, Math.sin(q.b) * m * k]; this.C.poser(i, [c[0] - d[0], c[1] - d[1], c[2] - d[2]], [c[0] + d[0], c[1] + d[1], c[2] + d[2]], k) }); this.C.fini()
    this.G.im.visible = e.graisse > 0.01; this.g.forEach((p, i) => this.G.poser(i, P(...p), lis((i / 60) * 0.7, (i / 60) * 0.7 + 0.3, e.graisse) * (0.7 + 0.5 * ((i * 7) % 5) / 5))); this.G.fini()
    this.A.poser(P(0, 0, 0.03), e.sang, [0.045 + e.ecart * 1.4, 0.1, 0.045], e.t); this.D.poser(e.defense, e.t, [0, 0, 0.014]); this.B.poser(e.satellites, e.t, [0, 0, 0.014])
  }
  reperes(): Repere[] { const e = this.e, r: Repere[] = [{ t: 'Fibre musculaire', p: P(-0.15, 0.082, 0.05), fixe: true }]; if ((e.rompu ?? 0) > 0.05 && (e.ecart ?? 0) > 0.004 && (e.comble ?? 0) < 0.6) r.push({ t: 'Fibres rompues', p: P(0, 0.1, 0.05), fixe: true }); else if ((e.stries ?? 0) > 0.4) r.push({ t: 'Stries désorganisées', p: P(0.02, 0.0, 0.055), fixe: true }); if ((e.sang ?? 0) > 0.4) r.push({ t: 'Sang', p: P(0.02, -0.095, 0.05), fixe: true, doux: true }); if ((e.defense ?? 0) > 0.6) r.push({ t: 'Cellules de défense', p: P(0.065, 0.05, 0.065), fixe: true, doux: true }); if ((e.satellites ?? 0) > 0.6) r.push({ t: 'Cellules satellites', p: P(-0.06, -0.055, 0.065), fixe: true, doux: true }); if ((e.cicatrice ?? 0) > 0.5) r.push({ t: 'Tissu cicatriciel', p: P(0.02, 0.06, 0.06), fixe: true }); if ((e.graisse ?? 0) > 0.5) r.push({ t: 'Graisse', p: P(0.12, -0.06, 0.05), fixe: true, doux: true }); return r }
}
