/** Formes réutilisées par les schémas : fils, cellule qui se divise, graphique, géométries assemblées. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Repere } from '@/engine/physiology/atelier'
import type { Schema } from '@/engine/physiology/schema'
import { mel } from './commun'
import { P } from './schemas'
export const TAU = Math.PI * 2
/** Axe de la moelle du modèle : profondeur (z) selon la hauteur. */
const AXE: [number, number][] = [[1.54, -0.029], [1.443, -0.037], [1.349, -0.0695], [1.254, -0.0695], [1.157, -0.047], [1.06, -0.0255]]
export const zc = (y: number) => { for (let i = 1; i < AXE.length; i++) if (y >= AXE[i][0]) { const [a, p] = AXE[i - 1], [b, q] = AXE[i], t = Math.min(1, (y - b) / (a - b)); return q + (p - q) * t * t * (3 - 2 * t) } return -0.0255 }
export const quat = (x: number, y: number, z: number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z))
const Y = new THREE.Vector3(0, 1, 0), D = new THREE.Vector3(), Q = new THREE.Quaternion()
/** Rotation qui amène l'axe y sur la direction a → b. */
export const vers = (a: V3, b: V3) => Q.setFromUnitVectors(Y, D.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize())
/** Segments droits très nombreux : fibres, filaments, queues. */
export class Fils {
  B; constructor(S: Schema, n: number, private r: number, col: string | ((i: number) => string), /** sans capuchon : segments bout à bout d’une même ligne */ ouvert = false) { this.B = S.nuage(n, 1, new THREE.CylinderGeometry(1, 1, ouvert ? 1.12 : 1, 8, 1, ouvert)); for (let i = 0; i < n; i++) this.B.teinter(i, typeof col === 'string' ? col : col(i)) }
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
export interface Serie { nom: string; col: string; f: (u: number) => number; /** place de l'étiquette sur la courbe */ a?: number; /** étiquette écrite à côté du point, sans trait : décalage */ pose?: [number, number] }
/** Graphique dessiné dans la scène : courbes en relief, curseur qui suit la lecture. */
export class Graphe {
  private c; private b; private pts; private tubes; private arc: number[][]
  constructor(S: Schema, private x: number, private y: number, private l: number, private h: number, private s: Serie[], fond = '#C9CED8', z = 0, private e = 1, n = 160) {
    this.z = z; for (const b of [S.boite(P(x + l / 2, y - 0.0015 * e, z), [l + 0.004 * e, 0.0016 * e, 0.0016 * e], fond), S.boite(P(x - 0.0015 * e, y + h / 2, z), [0.0016 * e, h, 0.0016 * e], fond)]) b.obj.userData.cadre = true
    this.tubes = s.map((q) => S.tube(Array.from({ length: n + 1 }, (_, i) => this.p(q, i / n)), 0.0017 * e, q.col, 1, false, Math.round(n * 1.5)))
    this.arc = s.map((q) => { const L = [0]; for (let i = 1; i <= 100; i++) L.push(L[i - 1] + Math.hypot(l / 100, h * (q.f(i / 100) - q.f((i - 1) / 100)))); return L.map((v) => v / L[100]) })
    this.c = S.boite(P(x, y + h / 2, z), [0.0012 * e, h * 1.04, 0.0012 * e], '#6B7280'); this.pts = s.map((q) => S.sphere(this.p(q, 0), 0.0046 * e, q.col)); this.b = P(x, y + h / 2, z)
  }
  private z: number
  p(e: Serie, u: number): V3 { return P(this.x + this.l * u, this.y + this.h * e.f(u), this.z) }
  image(u: number) { this.c.obj.position.set(this.b[0] + this.l * u, this.b[1], this.b[2]); this.s.forEach((e, i) => this.pts[i].obj.position.set(...this.p(e, u))) }
  /** Dessine la courbe jusqu’au curseur seulement ; 0 cache la série. */
  devoiler(k: number[]) { this.tubes.forEach((q, i) => { const g = q.obj.geometry, n = g.index?.count ?? 0, w = Math.min(1, Math.max(0, k[i])) * 100, j = Math.min(99, Math.floor(w)), A = this.arc[i], m = Math.floor((n * (A[j] + (A[j + 1] - A[j]) * (w - j))) / 6) * 6; g.setDrawRange(0, m); q.obj.visible = m > 0; this.pts[i].obj.visible = k[i] > 0 }) }
  /** Noms des axes : ce qui passe (en bas à droite) et ce que l’on mesure (en haut à gauche). */
  nomme(x: string, y = '', dx = 0.93, dy = 0, bas = 0.017) { this.axes = [x, y, dx, dy, bas]; return this }
  private axes?: [string, string, number, number, number]
  reperes(): Repere[] {
    const [nx, ny, dx, dy, bas] = this.axes ?? ['', '', 0, 0, 0], k = this.e, axe = (t: string, x: number, y: number): Repere => ({ t, p: P(x, y, this.z), fixe: true, pose: true, doux: true })
    return [...this.s.filter((e) => e.nom).map((e): Repere => { const p = this.p(e, e.a ?? 0.96); return e.pose ? { t: e.nom, p: [p[0] + e.pose[0], p[1] + e.pose[1], p[2]], fixe: true, pose: true } : { t: e.nom, p, fixe: true, doux: true } }), ...(ny ? [axe(ny, this.x + dy, this.y + this.h + (this.s.some((e) => e.pose) ? 0.032 : 0.02) * k)] : []), ...(nx ? [axe(nx, this.x + this.l * dx, this.y - bas * k)] : [])]
  }
}
/** Courbe lisse et sans dépassement passant par des valeurs données : [position, valeur]. */
export const passe = (l: [number, number][]) => (u: number) => { let i = 0; while (i < l.length - 2 && u > l[i + 1][0]) i++; const [a, b] = [l[i], l[i + 1]], h = b[0] - a[0], t = Math.min(1, Math.max(0, (u - a[0]) / h)), m = (j: number) => (j <= 0 || j >= l.length - 1 ? 0 : (l[j][1] - l[j - 1][1]) * (l[j + 1][1] - l[j][1]) <= 0 ? 0 : (() => { const p = (l[j][1] - l[j - 1][1]) / (l[j][0] - l[j - 1][0]), q = (l[j + 1][1] - l[j][1]) / (l[j + 1][0] - l[j][0]), s = (l[j + 1][1] - l[j - 1][1]) / (l[j + 1][0] - l[j - 1][0]); return Math.sign(s) * Math.min(Math.abs(s), 3 * Math.abs(p), 3 * Math.abs(q)) })()), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a[1] + (t3 - 2 * t2 + t) * h * m(i) + (3 * t2 - 2 * t3) * b[1] + (t3 - t2) * h * m(i + 1) }
