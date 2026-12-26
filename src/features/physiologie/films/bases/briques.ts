/** Briques des tissus : cellule en pavé arrondi avec son noyau, vaisseau où passent les globules rouges, fond de tissu conjonctif. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Cadre, Processus, Repere } from '@/engine/physiology/atelier'
import { hasard, type Schema } from '@/engine/physiology/schema'
import { cadre, lis, melCol, type V } from '../commun'
import { maladie, pas, type Plan } from '../maladies/base'
import { Couche, marbre, rp } from '../maladies/gabarits'
import { disque, HORS, oui, P } from '../schemas'
/** Une couleur par tissu, la même dans les animations et dans les fiches. */
export { TEINTE } from '@/data/bases/tissus'
export const N = [oui('noms', 'Noms')]
/** Animation d'un sujet des bases : toujours un schéma, avec un cadrage possible par étape. */
export const film = (x: { id: string; duree: number; sources: string[]; etapes: string; cams?: Record<number, Cadre>; micro: (S: Schema) => Plan; vue?: Cadre; large?: number; limites?: string; legende?: Processus['legende'] }): Processus => maladie({ id: x.id, duree: x.duree, sources: x.sources, resume: '', approfondi: '', etapes: pas(x.etapes, x.cams), limites: x.limites ?? HORS, options: N, legende: x.legende, micro: x.micro, vueMicro: x.vue, largeMicro: x.large })
export const vue = (x: number, y: number, d: number, t = 0.35, p = 1.32) => cadre(P(x, y), d, t, p)
/** Plan animé : une fonction de dessin, une fonction de noms. */
export const plan = (dessin: (u: number, t: number, o: V) => void, noms: (u: number, t: number) => Repere[]): Plan => { let t = 0; return { image(u, dt, o) { t += dt; dessin(u, t, o) }, reperes: (u, o) => (o.noms === false ? [] : noms(u, t)) } }
/** Vrai entre deux instants : sert à ne nommer que ce que l'on regarde. */
export const dans = (u: number, a: number, b: number) => u >= a - 1e-6 && u < b
/** Pavé aux coins arrondis, de demi-côté 1. */
export const pave = (n = 0.42, a = 16, b = 12) => { const g = new THREE.SphereGeometry(1, a, b), p = g.attributes.position as THREE.BufferAttribute, f = (x: number) => Math.sign(x) * Math.abs(x) ** n; for (let i = 0; i < p.count; i++) { const x = f(p.getX(i)), y = f(p.getY(i)), z = f(p.getZ(i)); p.setXYZ(i, x, y, z) } g.computeVertexNormals(); return g }
/** Cellules serrées les unes contre les autres, chacune avec son noyau visible sur la face avant. */
export class Cellules {
  private C; private N; private q = new THREE.Quaternion(); private z = new THREE.Vector3(0, 0, 1)
  constructor(S: Schema, public n: number, noyau = '#7A4FB0', geo = pave()) { this.C = S.nuage(n, 1, geo); this.N = S.nuage(n, 1, new THREE.SphereGeometry(1, 14, 10)); for (let i = 0; i < n; i++) this.N.teinter(i, noyau) }
  /** c : centre ; d : demi-côtés ; noyau : décalage vertical (−1 bas, 1 haut), demi-tailles, ou null si caché. */
  poser(i: number, c: V3, d: V3, col: string, noyau: { y?: number; r: V3; z?: number } | null = null, a = 0) {
    this.q.setFromAxisAngle(this.z, a); this.C.teinter(i, col); this.C.poser(i, c, d, this.q); if (!noyau) { this.N.poser(i, c, 0); return }
    const y = (noyau.y ?? 0) * d[1]; this.N.poser(i, [c[0] - Math.sin(a) * y, c[1] + Math.cos(a) * y, c[2] + d[2] * (noyau.z ?? 0.86)], noyau.r, this.q)
  }
  teinterNoyau(i: number, h: string) { this.N.teinter(i, h) }
  cacher(i: number) { this.C.poser(i, P(0, 0), 0); this.N.poser(i, P(0, 0), 0) }
  fini() { this.C.fini(); this.N.fini() }
}
/** Point d'une suite de points, pour s entre 0 et 1. */
export const sur = (l: V3[], s: number): V3 => { const k = Math.min(0.99999, Math.max(0, s)) * (l.length - 1), i = Math.floor(k), f = k - i, a = l[i], b = l[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f] }
/** Petit vaisseau ouvert ou translucide, avec des globules rouges qui avancent. */
export class Vaisseau {
  private T; private G; private j: number[][]; private ph = 0; private t0 = -1; private q = new THREE.Quaternion(); private e = new THREE.Euler()
  constructor(S: Schema, public l: V3[], private r: number, col = '#E58C86', n = 12, o = 0.42, private sang = '#CF3A36') { this.T = S.tube(l, r, col, o, false, 90); this.T.mat.side = THREE.FrontSide; this.G = S.nuage(n, r * 0.62, disque()); const h = hasard(n + 5); this.j = Array.from({ length: n }, (_, i) => { this.G.teinter(i, sang); return [i / n + h() * 0.05, h() - 0.5, h() - 0.5, h() * 6] }) }
  poser(t: number, v = 0.07, voir = 1, bleu = 0) { const dt = this.t0 < 0 ? 0 : Math.min(0.2, Math.max(0, t - this.t0)); this.t0 = t; this.ph += dt * v; this.T.obj.visible = this.G.im.visible = voir > 0.02; if (voir <= 0.02) return; this.j.forEach((q, i) => { const s = (((q[0] + this.ph) % 1) + 1) % 1, p = sur(this.l, s); this.e.set(q[3] + t * 0.5, q[3] * 2, t * 0.3); this.q.setFromEuler(this.e); this.G.teinter(i, melCol(this.sang, '#5A3E7E', bleu * lis(0.35, 0.7, s))); this.G.poser(i, [p[0] + q[1] * this.r * 0.5, p[1] + q[2] * this.r * 0.5, p[2]], Math.min(1, s * 12, (1 - s) * 12) * voir, this.q) }); this.G.fini() }
  opacite(o: number) { this.T.opacite(o) }
}
/** Tissu conjonctif vu en coupe : fond clair, fibres ondulées, cellules allongées. */
export class Fond {
  private C; private F; private N
  constructor(S: Schema, haut: (x: number) => number, bas = -0.19, z = 0.05, L = 0.27, n = 40) {
    this.C = new Couche(S, 70, '#F8E9C8'); this.C.poser(() => bas, haut, { x0: -L, x1: L, d: z + 0.05, z: -0.05, col: (x, s) => melCol('#FBF0D6', '#EFD6A6', 0.5 * marbre(x, s * 0.2)) }); const h = hasard(n + 7); this.F = S.cables(n, 26, 5); this.N = S.nuage(12, 0.006, new THREE.SphereGeometry(1, 12, 8))
    for (let i = 0; i < n; i++) { const a = h() * 6, k = h(), dz = z + 0.001 - 0.002 * h(); this.F.poser(i, Array.from({ length: 27 }, (_, j) => { const x = -L + (2 * L * j) / 26, y1 = haut(x) - 0.008; return P(x, bas + (y1 - bas) * (0.04 + 0.92 * k) + 0.005 * Math.sin(j * 0.9 + a), dz) }), 0.0016 + 0.001 * h(), i % 3 ? '#E8C894' : '#DDB57C') } this.F.fini()
    for (let i = 0; i < 12; i++) { const x = -L * 0.9 + (1.8 * L * (i + 0.5 * h())) / 12, y = bas + (haut(x) - bas) * (0.15 + 0.65 * h()); this.N.teinter(i, '#A9743C'); this.N.poser(i, P(x, y, z + 0.002), [2.1, 0.62, 0.5]) } this.N.fini()
  }
}
/** Petites gouttes ou particules qui suivent chacune un chemin, en boucle. */
export class Grains {
  private G; private j: number[]; private n: number; private q = new THREE.Quaternion(); private e = new THREE.Euler()
  /** Vrai : chaque grain roule sur lui-même (globules rouges). */
  roule = false
  constructor(S: Schema, n: number, r: number, col: string, geo?: THREE.BufferGeometry) { this.G = S.nuage(n, r, geo ?? new THREE.SphereGeometry(1, 10, 8)); const h = hasard(n + 13); this.n = n; this.j = Array.from({ length: n }, (_, i) => { this.G.teinter(i, col); return h() }) }
  /** chemin(i, s) : place du grain i à l'instant s de son trajet ; k : part des grains visibles. */
  poser(t: number, v: number, k: number, chemin: (i: number, s: number) => V3, taille: (i: number, s: number) => number = () => 1) { this.G.im.visible = k > 0.01; if (k <= 0.01) return; for (let i = 0; i < this.n; i++) { const s = (((t * v + this.j[i] + i / this.n) % 1) + 1) % 1; this.G.poser(i, chemin(i, s), i / this.n < k ? Math.min(1, s * 10, (1 - s) * 10) * taille(i, s) : 0, this.roule ? this.q.setFromEuler(this.e.set(this.j[i] * 6 + t * 0.6, this.j[i] * 12, t * 0.35)) : undefined) } this.G.fini() }
  teinter(i: number, h: string) { this.G.teinter(i, h) }
}
export const nom = rp
export const marbreOs = marbre
export { cadre, disque, hasard, lis, melCol, P }
export type { Plan, Repere, Schema, V, V3 }
