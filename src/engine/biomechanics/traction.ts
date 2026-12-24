/** Lignes d'action des muscles : origine, terminaison et sens dans lequel le muscle tire sur ses attaches. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Moteur } from '../renderer/moteur'
import { entre, len, mul, sub } from '../skeleton/quat'
import type { Rig } from '../skeleton/rig'
const MAX = 420
const rgb = (h: string) => new THREE.Color().setRGB(...([1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as V3))
export interface Trait { sid: number; col: string }
export class Traction {
  private tiges: THREE.InstancedMesh; private pointes: THREE.InstancedMesh; private debut: THREE.InstancedMesh; private fin: THREE.InstancedMesh; private liste: Trait[] = []; private M = new THREE.Matrix4(); lignes = true; attaches = true
  constructor(private m: Moteur, private rig: Rig) {
    const mk = (g: THREE.BufferGeometry, n: number, ordre: number, op = 0.96) => { const x = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ transparent: true, opacity: op, depthTest: false, depthWrite: false }), n); x.frustumCulled = false; x.renderOrder = ordre; x.count = 0; x.setColorAt(0, new THREE.Color(1, 1, 1)); m.aides.add(x); return x }
    this.tiges = mk(new THREE.CylinderGeometry(1, 1, 1, 8), MAX * 6, 401, 0.85); this.pointes = mk(new THREE.ConeGeometry(1, 1, 14), MAX * 2, 402); this.debut = mk(new THREE.SphereGeometry(1, 16, 12), MAX, 403); this.fin = mk(new THREE.BoxGeometry(1.7, 1.7, 1.7), MAX, 403)
  }
  definir(l: Trait[]) { this.liste = l.filter((x) => this.rig.lignes.has(x.sid)).slice(0, MAX); const c = this.liste.map((x) => rgb(x.col)); this.liste.forEach((_, i) => { this.debut.setColorAt(i, c[i]); this.fin.setColorAt(i, c[i]) }); for (const x of [this.debut, this.fin]) if (x.instanceColor) x.instanceColor.needsUpdate = true; this.placer() }
  private mettre(x: THREE.InstancedMesh, i: number, p: V3, q: [number, number, number, number], s: V3) { this.M.compose(new THREE.Vector3(...p), new THREE.Quaternion(...q), new THREE.Vector3(...s)); x.setMatrixAt(i, this.M) }
  placer() {
    let t = 0, f = 0, a = 0; const E = Math.min(1, Math.max(0.35, this.m.camera.pose.d / 3.4)), R = 0.0017 * E * 1.4
    for (const x of this.liste) {
      const p = this.rig.trajet(x.sid), c = rgb(x.col), lon = p.reduce((s, v, i) => (i ? s + len(sub(v, p[i - 1])) : 0), 0); if (p.length < 2 || lon < 0.004) continue
      if (this.attaches) { this.mettre(this.debut, a, p[0], [0, 0, 0, 1], [0.0062 * E, 0.0062 * E, 0.0062 * E]); this.mettre(this.fin, a, p[p.length - 1], [0, 0, 0, 1], [0.0055 * E, 0.0055 * E, 0.0055 * E]); this.debut.setColorAt(a, c); this.fin.setColorAt(a, c); a++ }
      if (!this.lignes) continue
      for (let i = 1; i < p.length && t < MAX * 6; i++) { const d = sub(p[i], p[i - 1]), l = len(d); if (l < 1e-5) continue; this.mettre(this.tiges, t, [(p[i][0] + p[i - 1][0]) / 2, (p[i][1] + p[i - 1][1]) / 2, (p[i][2] + p[i - 1][2]) / 2], entre([0, 1, 0], mul(d, 1 / l)), [R, l, R]); this.tiges.setColorAt(t++, c) }
      /* Une flèche près de chaque attache, tournée vers le ventre du muscle. */
      const h = Math.min(0.03 * E, lon * 0.3), en = (cible: number, inv: boolean) => { const q = inv ? [...p].reverse() : p; let r = cible; for (let i = 1; i < q.length; i++) { const d = sub(q[i], q[i - 1]), l = len(d); if (r <= l || i === q.length - 1) return { p: [q[i - 1][0] + (d[0] / l) * r, q[i - 1][1] + (d[1] / l) * r, q[i - 1][2] + (d[2] / l) * r] as V3, d: mul(d, 1 / l) }; r -= l } return { p: p[0], d: [0, 1, 0] as V3 } }
      for (const inv of [false, true]) { if (f >= MAX * 2) break; const e = en(lon * 0.24, inv); this.mettre(this.pointes, f, e.p, entre([0, 1, 0], e.d), [h * 0.3, h, h * 0.3]); this.pointes.setColorAt(f++, c) }
    }
    this.tiges.count = t; this.pointes.count = f; this.debut.count = this.fin.count = a; for (const x of [this.tiges, this.pointes, this.debut, this.fin]) { x.instanceMatrix.needsUpdate = true; if (x.instanceColor) x.instanceColor.needsUpdate = true }
  }
  dispose() { for (const x of [this.tiges, this.pointes, this.debut, this.fin]) { this.m.aides.remove(x); x.geometry.dispose(); (x.material as THREE.Material).dispose(); x.dispose() } }
}
