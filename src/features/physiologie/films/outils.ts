/** Formes réutilisées par les schémas : fils, cellule qui se divise, graphique, géométries assemblées. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Repere } from '@/engine/physiology/atelier'
import type { Schema } from '@/engine/physiology/schema'
import { mel } from './commun'
import { P } from './schemas'
export const TAU = Math.PI * 2
export const quat = (x: number, y: number, z: number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z))
const Y = new THREE.Vector3(0, 1, 0), D = new THREE.Vector3(), Q = new THREE.Quaternion()
/** Rotation qui amène l'axe y sur la direction a → b. */
export const vers = (a: V3, b: V3) => Q.setFromUnitVectors(Y, D.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize())
/** Segments droits très nombreux : fibres, filaments, queues. */
export class Fils {
  B; constructor(S: Schema, n: number, private r: number, col: string | ((i: number) => string)) { this.B = S.nuage(n, 1, new THREE.CylinderGeometry(1, 1, 1, 8, 1)); for (let i = 0; i < n; i++) this.B.teinter(i, typeof col === 'string' ? col : col(i)) }
  poser(i: number, a: V3, b: V3, e = 1) { const l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); this.B.poser(i, mel(a, b, 0.5), e > 0 && l > 1e-6 ? [this.r * e, l, this.r * e] : 0, vers(a, b)) }
  fini() { this.B.fini() }
}
/** Réunit plusieurs géométries simples en une seule. */
export function unir(...l: THREE.BufferGeometry[]) { const p: number[] = [], n: number[] = [], I: number[] = []; for (const g of l) { const b = p.length / 3, a = g.attributes.position, m = g.attributes.normal; for (let i = 0; i < a.count; i++) { p.push(a.getX(i), a.getY(i), a.getZ(i)); n.push(m.getX(i), m.getY(i), m.getZ(i)) } const x = g.index; if (x) for (let i = 0; i < x.count; i++) I.push(b + x.getX(i)); else for (let i = 0; i < a.count; i++) I.push(b + i); g.dispose() } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(I); return g }
/** Bâtonnet arrondi entre deux points. */
export const baton = (a: V3, b: V3, r: number) => { const g = new THREE.CapsuleGeometry(r, Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), 6, 12); g.applyQuaternion(vers(a, b)); g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); return g }
/** Anticorps en Y, pointe vers le bas. */
export const enY = () => unir(baton([0, -1, 0], [0, 0, 0], 0.2), baton([0, 0, 0], [0.62, 0.78, 0], 0.2), baton([0, 0, 0], [-0.62, 0.78, 0], 0.2))
/** Boule hérissée : virus, plaquette activée. */
export const herisse = (n = 18, l = 0.32, r = 0.09) => { const g: THREE.BufferGeometry[] = [new THREE.SphereGeometry(0.78, 18, 12)]; for (let i = 0; i < n; i++) { const y = 1 - (2 * (i + 0.5)) / n, k = Math.sqrt(1 - y * y), f = i * 2.39996, d: V3 = [k * Math.cos(f), y, k * Math.sin(f)]; g.push(baton([d[0] * 0.75, d[1] * 0.75, d[2] * 0.75], [d[0] * (0.78 + l), d[1] * (0.78 + l), d[2] * (0.78 + l)], r)) } return unir(...g) }
/** Goutte qui s'étire puis se sépare en deux (ovale de Cassini tourné autour de x). k : 0 une cellule, 1 deux cellules. */
export class Goutte {
  f; private g = new THREE.BufferGeometry(); private pont = 0; private N = 96; private K = 36; private p: Float32Array
  constructor(S: Schema, private r: number, col: string, o = 0.3) { const { N, K } = this, I: number[] = []; this.p = new Float32Array((N + 1) * (K + 1) * 3); for (let i = 0; i < N; i++) if (i !== N / 2 - 1 && i !== N / 2) for (let k = 0; k < K; k++) { const a = i * (K + 1) + k, b = a + K + 1; I.push(a, b, a + 1, b, b + 1, a + 1) } for (let k = 0; k < K; k++) { const a = (N / 2 - 1) * (K + 1) + k, b = (N / 2 + 1) * (K + 1) + k; I.push(a, b, a + 1, b, b + 1, a + 1) } this.pont = I.length - K * 6; this.g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); this.g.setIndex(I); this.image(0); this.f = S.forme(this.g, col, o); this.f.mat.side = THREE.FrontSide }
  image(k: number, ox = 0) { const { N, K, p } = this, b = this.r * (1 + 0.52 * k * k), c = b * 1.045 * k, X = Math.sqrt(b * b + c * c), xi = c > b ? Math.sqrt(c * c - b * b) : 0; for (let i = 0; i <= N; i++) { const t = i / N, s = t < 0.5 ? -1 : 1, w = t < 0.5 ? t * 2 : 2 - t * 2, x = s * (X - (X - xi) * (0.5 - 0.5 * Math.cos(Math.PI * w))), r = Math.sqrt(Math.max(0, -(x * x + c * c) + Math.sqrt(4 * c * c * x * x + b ** 4))); for (let j = 0; j <= K; j++) { const a = (j / K) * TAU, q = (i * (K + 1) + j) * 3; p[q] = x + ox; p[q + 1] = r * Math.cos(a); p[q + 2] = r * Math.sin(a) } } this.g.setDrawRange(0, c >= b * 0.999 ? this.pont : Infinity); this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals() }
  /** Écart du centre de chaque moitié. */
  centre(k: number) { return this.r * (1 + 0.52 * k * k) * 1.045 * k }
}
export interface Serie { nom: string; col: string; f: (u: number) => number; /** place de l'étiquette sur la courbe */ a?: number }
/** Graphique dessiné dans la scène : courbes en relief, curseur qui suit la lecture. */
export class Graphe {
  private c; private b; private pts
  constructor(S: Schema, private x: number, private y: number, private l: number, private h: number, private s: Serie[], fond = '#C9CED8', z = 0) {
    this.z = z; const n = 160; S.boite(P(x + l / 2, y - 0.0015, z), [l + 0.004, 0.0016, 0.0016], fond); S.boite(P(x - 0.0015, y + h / 2, z), [0.0016, h, 0.0016], fond)
    for (const e of s) S.tube(Array.from({ length: n + 1 }, (_, i) => this.p(e, i / n)), 0.0017, e.col, 1, false, 240)
    this.c = S.boite(P(x, y + h / 2, z), [0.0012, h * 1.04, 0.0012], '#6B7280'); this.pts = s.map((e) => S.sphere(this.p(e, 0), 0.0046, e.col)); this.b = P(x, y + h / 2, z)
  }
  private z: number
  p(e: Serie, u: number): V3 { return P(this.x + this.l * u, this.y + this.h * e.f(u), this.z) }
  image(u: number) { this.c.obj.position.set(this.b[0] + this.l * u, this.b[1], this.b[2]); this.s.forEach((e, i) => this.pts[i].obj.position.set(...this.p(e, u))) }
  reperes(): Repere[] { return this.s.map((e) => ({ t: e.nom, p: this.p(e, e.a ?? 0.96), fixe: true, doux: true })) }
}
/** Courbe lisse passant par des valeurs données : [position, valeur]. */
export const passe = (l: [number, number][]) => (u: number) => { let i = 0; while (i < l.length - 2 && u > l[i + 1][0]) i++; const [a, b] = [l[i], l[i + 1]], h = b[0] - a[0], t = Math.min(1, Math.max(0, (u - a[0]) / h)), m = (j: number) => (j <= 0 || j >= l.length - 1 ? 0 : (l[j][1] - l[j - 1][1]) * (l[j + 1][1] - l[j][1]) <= 0 ? 0 : (l[j + 1][1] - l[j - 1][1]) / (l[j + 1][0] - l[j - 1][0])), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a[1] + (t3 - 2 * t2 + t) * h * m(i) + (3 * t2 - 2 * t3) * b[1] + (t3 - t2) * h * m(i + 1) }
