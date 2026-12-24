/** Caméra orbitale : rotation, déplacement, zoom vers le curseur, inertie et transitions interruptibles. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
export type Vue = 'face' | 'dos' | 'gauche' | 'droite' | 'dessus' | 'dessous' | 'perspective'
export interface PoseCamera { c: V3; d: number; t: number; p: number }
export const VUES: Record<Vue, [number, number]> = { face: [0, Math.PI / 2], dos: [Math.PI, Math.PI / 2], gauche: [Math.PI / 2, Math.PI / 2], droite: [-Math.PI / 2, Math.PI / 2], dessus: [0, 0.0005], dessous: [0, Math.PI - 0.0005], perspective: [-0.55, 1.36] }
const TAU = Math.PI * 2
export class Camera {
  cam = new THREE.PerspectiveCamera(26, 1, 0.005, 60); pose: PoseCamera = { c: [0, 0.87, 0], d: 4.4, t: 0, p: Math.PI / 2 }; marges = { g: 0, d: 0, h: 0, b: 0 }
  /** Marges en fin de transition des panneaux : le cadrage les anticipe. */
  margesVers: { g: number; d: number; h: number; b: number } | null = null
  sensRot = 1; sensZoom = 1; inverse = false; vitesse = 1; reduit = false; w = 1; h = 1
  private va = { t: 0, p: 0 }; private vers: { a: PoseCamera; b: PoseCamera; t0: number; ms: number; fin?: () => void } | null = null
  constructor(private demander: () => void) {}
  taille(w: number, h: number) { this.w = w; this.h = h; this.cam.aspect = w / h; this.projeter() }
  /** Écran partagé en deux moitiés, gauche et droite, ou haut et bas sur un écran étroit. */
  partage: { cote: -1 | 1; haut: boolean } | null = null
  projeter() { const m = this.marges, q = this.partage, L = q && !q.haut ? (q.cote * (this.w - m.g - m.d)) / 4 : 0, H = q?.haut ? (q.cote * (this.h - m.h - m.b)) / 4 : 0; this.cam.setViewOffset(this.w, this.h, (m.d - m.g) / 2 - L, (m.b - m.h) / 2 - H, this.w, this.h); this.cam.updateProjectionMatrix() }
  /** Rectangles des deux moitiés, en pixels, origine en bas à gauche. */
  moities(): [number, number, number, number][] { const m = this.marges; if (this.partage?.haut) { const y = this.h - (m.h + (this.h - m.h - m.b) / 2); return [[0, y, this.w, this.h - y], [0, 0, this.w, y]] } const x = m.g + (this.w - m.g - m.d) / 2; return [[0, 0, x, this.h], [x, 0, this.w - x, this.h]] }
  /** Marges de la zone où placer les noms : la moitié qui montre la scène lue. */
  zone() { const m = this.margesVers ?? this.marges, q = this.partage; return !q ? m : q.haut ? { ...m, h: m.h + (this.h - m.h - m.b) / 2 } : { ...m, g: m.g + (this.w - m.g - m.d) / 2 } }
  rotation(dx: number, dy: number) { this.vers = null; const s = (this.inverse ? -1 : 1) * this.sensRot * 0.0062; this.va = { t: -dx * s, p: -dy * s }; this.pose.t += this.va.t; this.pose.p += this.va.p; this.borner(); this.demander() }
  stopInertie() { this.va = { t: 0, p: 0 }; this.vers = null }
  deplacer(dx: number, dy: number) { this.vers = null; const k = this.unitesParPixel(), { x, y } = this.axes(); for (let i = 0; i < 3; i++) this.pose.c[i] += (-x[i] * dx + y[i] * dy) * k; this.demander() }
  unitesParPixel(d = this.pose.d) { return (2 * d * Math.tan((this.cam.fov * Math.PI) / 360)) / this.h }
  zoomer(f: number, px?: number, py?: number) {
    this.vers = null; const nd = Math.min(12, Math.max(0.018, this.pose.d * f)), s = nd / this.pose.d
    if (px !== undefined && py !== undefined) { const k = this.unitesParPixel(), { x, y } = this.axes(), cx = px - (this.w + this.marges.g - this.marges.d) / 2, cy = py - (this.h + this.marges.h - this.marges.b) / 2; for (let i = 0; i < 3; i++) this.pose.c[i] += (x[i] * cx - y[i] * cy) * k * (1 - s) }
    this.pose.d = nd; this.demander()
  }
  axes() { const { t, p } = this.pose, z: V3 = [Math.sin(p) * Math.sin(t), Math.cos(p), Math.sin(p) * Math.cos(t)], x: V3 = [Math.cos(t), 0, -Math.sin(t)], y: V3 = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]]; return { x, y, z } }
  private borner() { this.pose.p = Math.min(Math.PI - 0.0005, Math.max(0.0005, this.pose.p)); for (let i = 0; i < 3; i++) this.pose.c[i] = Math.min(2.6, Math.max(-2, this.pose.c[i])) }
  aller(b: Partial<PoseCamera>, ms = 750, fin?: () => void) {
    const a = this.copie(), c = { ...a, ...b, c: [...(b.c ?? a.c)] as V3 }; let dt = (c.t - a.t) % TAU; if (dt > Math.PI) dt -= TAU; if (dt < -Math.PI) dt += TAU; c.t = a.t + dt; this.va = { t: 0, p: 0 }
    const T = this.reduit ? 0 : ms / this.vitesse; if (T < 16) { this.pose = c; this.vers = null; fin?.() } else this.vers = { a, b: c, t0: performance.now(), ms: T, fin }
    this.demander()
  }
  /** Cadre une boîte dans la zone libre de l'écran. */
  cadrer(min: V3, max: V3, o: { angle?: [number, number]; ms?: number; marge?: number } = {}) {
    const [t, p] = o.angle ?? [this.pose.t, this.pose.p], sv = this.pose; this.pose = { ...sv, t, p }; const { x, y, z } = this.axes(); this.pose = sv
    const c = min.map((v, i) => (v + max[i]) / 2) as V3, e = max.map((v, i) => (v - min[i]) / 2) as V3, ext = (u: V3) => Math.abs(u[0]) * e[0] + Math.abs(u[1]) * e[1] + Math.abs(u[2]) * e[2]
    const M = this.margesVers ?? this.marges, L = Math.max(80, this.w - M.g - M.d), H = Math.max(80, this.h - M.h - M.b), th = Math.tan((this.cam.fov * Math.PI) / 360), mg = o.marge ?? 1.12
    const d = Math.max((ext(y) * mg * this.h) / H / th, (ext(x) * mg * this.h) / L / th) + ext(z) * 0.9; this.aller({ c, d: Math.max(0.03, d), t, p }, o.ms)
  }
  copie(): PoseCamera { return { ...this.pose, c: [...this.pose.c] as V3 } }
  get enMouvement() { return !!this.vers || Math.abs(this.va.t) + Math.abs(this.va.p) > 1e-4 }
  /** Avance d'une image ; renvoie vrai si la caméra bouge encore. */
  avancer(now: number, tenue: boolean): boolean {
    let bouge = false
    if (this.vers) { const v = this.vers, k = Math.min(1, (now - v.t0) / v.ms), e = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2; for (let i = 0; i < 3; i++) this.pose.c[i] = v.a.c[i] + (v.b.c[i] - v.a.c[i]) * e; this.pose.d = Math.exp(Math.log(v.a.d) + (Math.log(v.b.d) - Math.log(v.a.d)) * e); this.pose.t = v.a.t + (v.b.t - v.a.t) * e; this.pose.p = v.a.p + (v.b.p - v.a.p) * e; bouge = true; if (k >= 1) { this.vers = null; v.fin?.() } }
    else if (!tenue && !this.reduit && Math.abs(this.va.t) + Math.abs(this.va.p) > 1e-4) { this.pose.t += this.va.t; this.pose.p += this.va.p; this.va.t *= 0.9; this.va.p *= 0.9; this.borner(); bouge = true }
    const { x, y, z } = this.axes(), { c, d } = this.pose, m = this.cam.matrixWorld; this.cam.matrixAutoUpdate = false
    this.cam.matrix.set(x[0], y[0], z[0], c[0] + z[0] * d, x[1], y[1], z[1], c[1] + z[1] * d, x[2], y[2], z[2], c[2] + z[2] * d, 0, 0, 0, 1); m.copy(this.cam.matrix); this.cam.matrixWorldInverse.copy(m).invert(); this.cam.position.setFromMatrixPosition(m)
    const near = Math.max(0.002, d - 2.6), far = d + 4; if (Math.abs(this.cam.near - near) > near * 0.1 || Math.abs(this.cam.far - far) > 0.2) { this.cam.near = near; this.cam.far = far; this.cam.updateProjectionMatrix() }
    return bouge
  }
  /** Point sous le pointeur, dans le plan de l'écran passant par « p ». */
  dansPlan(x: number, y: number, p: V3): V3 { const z = new THREE.Vector3(...p).project(this.cam).z, v = new THREE.Vector3((x / this.w) * 2 - 1, 1 - (y / this.h) * 2, z).unproject(this.cam); return [v.x, v.y, v.z] }
  projeterPoint(p: V3): [number, number, number] { const v = new THREE.Vector3(...p).project(this.cam); return [((v.x + 1) / 2) * this.w, ((1 - v.y) / 2) * this.h, v.z] }
}
