/** Sélection par rendu d'identifiants : exacte même en vue éclatée, coupée ou animée. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Camera } from '../camera/camera'
import type { Bloc } from '../renderer/bloc'
export interface Touche { sid: number; point: V3 }
const F = new Float32Array(1), U = new Uint32Array(F.buffer), fl = (u: number) => { U[0] = u; return F[0] }
export class Pointage {
  private rt: THREE.WebGLRenderTarget; private carteRT: THREE.WebGLRenderTarget; private cam = new THREE.PerspectiveCamera(); private n = 5; occupe = false
  constructor(private r: THREE.WebGLRenderer, private scene: THREE.Scene, private camera: Camera, private blocs: Bloc[], private mat: THREE.RawShaderMaterial) {
    const mk = (w: number, h: number) => { const t = new THREE.WebGLRenderTarget(w, h, { format: THREE.RGBAIntegerFormat, type: THREE.UnsignedIntType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true, generateMipmaps: false }); t.texture.internalFormat = 'RGBA32UI'; return t }
    this.rt = mk(this.n, this.n); this.carteRT = mk(200, 125)
  }
  private rendre(rt: THREE.WebGLRenderTarget, seuil: number, exclus: number[]) {
    const u = this.mat.uniforms; u.uSeuil.value = seuil; u.uNbExclus.value = Math.min(12, exclus.length); for (let i = 0; i < 12; i++) u.uExclus.value[i] = exclus[i] ?? -1
    const vis: [THREE.Object3D, boolean][] = this.scene.children.map((o) => [o, o.visible]), mats: [THREE.Mesh, THREE.Material][] = []
    const corps = new Set<THREE.Object3D>(); for (const b of this.blocs) { corps.add(b.opaque); corps.add(b.trans) }
    for (const [o] of vis) if (!corps.has(o)) o.visible = false
    for (const o of corps) { const m = o as THREE.Mesh; if (m.visible) { mats.push([m, m.material as THREE.Material]); m.material = this.mat } }
    const avant = this.r.getRenderTarget(); this.r.setRenderTarget(rt); this.r.clear(true, true, false); this.r.render(this.scene, this.cam); this.r.setRenderTarget(avant)
    for (const [m, x] of mats) m.material = x
    for (const [o, v] of vis) o.visible = v
  }
  private viser(ox: number, oy: number, w: number, h: number) { const c = this.camera, m = c.marges; this.cam.copy(c.cam, false); this.cam.matrixAutoUpdate = false; this.cam.matrixWorldAutoUpdate = false; this.cam.matrixWorld.copy(c.cam.matrixWorld); this.cam.matrixWorldInverse.copy(c.cam.matrixWorldInverse); this.cam.position.copy(c.cam.position); this.cam.setViewOffset(c.w, c.h, (m.d - m.g) / 2 + ox, (m.b - m.h) / 2 + oy, w, h) }
  /** Structure visible sous le pixel (x, y) ; les structures presque transparentes laissent passer le clic. */
  async pointer(x: number, y: number, exclus: number[] = [], seuil = 0.24): Promise<Touche | null> {
    const n = this.n; this.viser(x - n / 2, y - n / 2, n, n); this.rendre(this.rt, seuil, exclus); const b = new Uint32Array(n * n * 4)
    await this.r.readRenderTargetPixelsAsync(this.rt, 0, 0, n, n, b); let best = -1, bd = 1e9
    for (let i = 0; i < n * n; i++) if (b[i * 4]) { const d = (i % n - 2) ** 2 + (((i / n) | 0) - 2) ** 2; if (d < bd) { bd = d; best = i } }
    if (best < 0) return seuil > 0.03 ? this.pointer(x, y, exclus, 0.02) : null
    return { sid: b[best * 4] - 1, point: [fl(b[best * 4 + 1]), fl(b[best * 4 + 2]), fl(b[best * 4 + 3])] }
  }
  /** Toutes les structures traversées sous le pointeur, de l'avant vers l'arrière. */
  async empilement(x: number, y: number, max = 10): Promise<Touche[]> { const r: Touche[] = []; while (r.length < max) { const t = await this.pointer(x, y, r.map((a) => a.sid), 0.004); if (!t) break; r.push(t) } return r }
  /** Carte basse résolution : quelles structures sont réellement visibles, et où. */
  async carte(): Promise<Map<number, { n: number; point: V3; x: number; y: number }>> {
    const { width: w, height: h } = this.carteRT; this.viser(0, 0, this.camera.w, this.camera.h); this.rendre(this.carteRT, 0.1, []); const b = new Uint32Array(w * h * 4); await this.r.readRenderTargetPixelsAsync(this.carteRT, 0, 0, w, h, b)
    const acc = new Map<number, [number, number, number]>()
    for (let i = 0; i < w * h; i++) { const s = b[i * 4]; if (!s) continue; const a = acc.get(s); if (a) { a[0]++; a[1] += i % w; a[2] += (i / w) | 0 } else acc.set(s, [1, i % w, (i / w) | 0]) }
    const best = new Map<number, [number, number]>(); for (let i = 0; i < w * h; i++) { const s = b[i * 4]; if (!s) continue; const a = acc.get(s)!, d = (i % w - a[1] / a[0]) ** 2 + (((i / w) | 0) - a[2] / a[0]) ** 2, m = best.get(s); if (!m || d < m[0]) best.set(s, [d, i]) }
    const out = new Map<number, { n: number; point: V3; x: number; y: number }>()
    for (const [s, [, i]] of best) out.set(s - 1, { n: acc.get(s)![0] / (w * h), point: [fl(b[i * 4 + 1]), fl(b[i * 4 + 2]), fl(b[i * 4 + 3])], x: ((i % w) + 0.5) / w, y: 1 - (((i / w) | 0) + 0.5) / h })
    return out
  }
  dispose() { this.rt.dispose(); this.carteRT.dispose() }
}
