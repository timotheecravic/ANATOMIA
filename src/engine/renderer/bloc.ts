/** Un bloc = un système dans une zone : géométrie fusionnée, index recomposés selon la visibilité. */
import * as THREE from 'three'
import type { Plage } from '@/data/atlas'
import type { MailleBloc } from '@/services/assets/glb'
export type Niveau = 0 | 1 | 2
/** Poids de déformation : 4 segments puis 4 poids par sommet. */
export type Rig = Uint8Array
interface Jeu { m: MailleBloc; attrs: Record<string, THREE.BufferAttribute>; base: THREE.BufferAttribute }
export interface Materiaux { opaque: THREE.RawShaderMaterial; pre: THREE.RawShaderMaterial; trans: THREE.RawShaderMaterial; pick: THREE.RawShaderMaterial; masque: THREE.RawShaderMaterial }
export class Bloc {
  niveau: Niveau = 0; opaque: THREE.Mesh; pre: THREE.Mesh; trans: THREE.Mesh; triangles = 0; rig = false; sphere = new THREE.Sphere()
  private jeu: Jeu | null = null; private dyn: [THREE.BufferAttribute | null, THREE.BufferAttribute | null] = [null, null]; private signature = ''
  constructor(public i: number, public id: string, public sys: number, public sids: number[], private plages: (sid: number, n: Niveau) => Plage, mats: Materiaux, public rang: number) {
    const mk = (mat: THREE.Material, ordre: number) => { const m = new THREE.Mesh(new THREE.BufferGeometry(), mat); m.matrixAutoUpdate = false; m.renderOrder = ordre; m.visible = false; m.userData.bloc = this; m.frustumCulled = false; m.onBeforeRender = (_r, _s, _c, _g, material) => { const u = (material as THREE.RawShaderMaterial).uniforms; if (this.jeu) { const { decalage: d, echelle: e } = this.jeu.m; u.uQ.value.set(d[0], d[1], d[2], e) } if (u.uRig) u.uRig.value = this.rig ? 1 : 0; (material as THREE.RawShaderMaterial).uniformsNeedUpdate = true }; return m }
    this.opaque = mk(mats.opaque, 0); this.pre = mk(mats.pre, 100 + rang * 2); this.trans = mk(mats.trans, 101 + rang * 2)
  }
  get meshes() { return [this.opaque, this.pre, this.trans] }
  charger(m: MailleBloc, niveau: Niveau) {
    this.liberer(); const attrs = { aPos: new THREE.BufferAttribute(m.pos, 4, true), aNor: new THREE.BufferAttribute(m.nor, 4, true), aEtat: new THREE.BufferAttribute(m.etat, 2, false) }
    this.jeu = { m, attrs, base: new THREE.BufferAttribute(m.index, 1) }; this.niveau = niveau; this.signature = ''
    for (const x of this.meshes) { const g = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(attrs)) g.setAttribute(k, a); x.geometry = g }
  }
  donneesRig: Rig | null = null
  poserRig(r: Rig | null) {
    this.rig = !!r; this.donneesRig = r; if (!this.jeu || !r) return
    const b = new THREE.InterleavedBuffer(r, 8), bi = new THREE.InterleavedBufferAttribute(b, 4, 0, false), bw = new THREE.InterleavedBufferAttribute(b, 4, 4, true)
    for (const x of this.meshes) { x.geometry.setAttribute('aBi', bi); x.geometry.setAttribute('aBw', bw) }
  }
  /** Position de chaque sommet le long d'un organe creux (ondes de contraction). */
  arc = false
  poserArc(a: Float32Array | null) { this.arc = true; if (!this.jeu || !a) return; const b = new THREE.BufferAttribute(a, 1); for (const x of this.meshes) x.geometry.setAttribute('aArc', b) }
  get sommets() { return this.jeu ? this.jeu.m.pos.length / 4 : 0 }
  get maille() { return this.jeu?.m ?? null }
  /** classe[sid] : 0 masquée, 1 opaque, 2 transparente */
  composer(classe: Uint8Array): boolean {
    if (!this.jeu) return false
    let sig = '' + this.niveau; let no = 0, nt = 0
    for (const s of this.sids) { const c = classe[s]; sig += c; if (c === 1) no++; else if (c === 2) nt++ }
    if (sig === this.signature) return false
    this.signature = sig; this.triangles = 0
    const faire = (k: 0 | 1, val: number, nb: number, cibles: THREE.Mesh[]) => {
      if (!nb) { for (const m of cibles) m.visible = false; return }
      let attr: THREE.BufferAttribute, count: number
      if (nb === this.sids.length) { attr = this.jeu!.base; count = attr.count } else {
        const B = this.jeu!.base.array as Uint16Array | Uint32Array; let d = this.dyn[k]
        if (!d || d.array.constructor !== B.constructor || d.array.length !== B.length) { d = new THREE.BufferAttribute(new (B.constructor as any)(B.length), 1); d.setUsage(THREE.DynamicDrawUsage); this.dyn[k] = d }
        const D = d.array as Uint32Array; let o = 0
        for (const s of this.sids) if (classe[s] === val) { const p = this.plages(s, this.niveau); D.set(B.subarray(p[0], p[0] + p[1]), o); o += p[1] }
        d.clearUpdateRanges(); d.addUpdateRange(0, o); d.needsUpdate = true; attr = d; count = o
      }
      for (const m of cibles) { m.geometry.setIndex(attr); m.geometry.setDrawRange(0, count); m.visible = true }
      this.triangles += count / 3
    }
    faire(0, 1, no, [this.opaque]); faire(1, 2, nt, [this.pre, this.trans]); return true
  }
  get actif() { return this.opaque.visible || this.trans.visible }
  liberer() { for (const x of this.meshes) x.geometry.dispose(); this.jeu = null; this.dyn = [null, null]; this.niveau = 0; this.signature = ''; this.rig = false; this.arc = false; this.donneesRig = null }
}
