/** Texture d'état : couleur, opacités, éclatement, rotation et drapeaux de chaque structure. */
import * as THREE from 'three'
import type { Atlas, V3 } from '@/data/atlas'
import { COLS, TEXELS } from '../materials/shaders'
const lin = (x: number) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
export const hexLin = (h: string): V3 => [1, 3, 5].map((i) => lin(parseInt(h.slice(i, i + 2), 16) / 255)) as V3
export class Etat {
  data: Float32Array; tex: THREE.DataTexture; private drap: Uint8Array; private mat: Uint8Array
  constructor(private atlas: Atlas) {
    const n = atlas.structures.length, h = Math.ceil(n / COLS)
    this.data = new Float32Array(COLS * TEXELS * h * 4); this.drap = new Uint8Array(n); this.mat = new Uint8Array(n)
    this.tex = new THREE.DataTexture(this.data, COLS * TEXELS, h, THREE.RGBAFormat, THREE.FloatType); this.tex.internalFormat = 'RGBA32F'
    for (const s of atlas.structures) { const o = this.o(s.sid); this.mat[s.sid] = s.mat; this.couleur(s.sid, null); this.data.set([0, 0, 0, 1], o + 12); this.data.set([...s.ctr, 1], o + 16); this.data.set([...(s.axe ?? [0, 1, 0]), 0], o + 20); this.data[o + 3] = 1; this.drapeaux(s.sid, false, false) }
    this.tex.needsUpdate = true
  }
  private o(s: number) { return s * TEXELS * 4 }
  couleur(s: number, hex: string | null) { const t = this.atlas.structures[s], o = this.o(s), a = hexLin(hex ?? t.col), b = hexLin(hex ? hex : (t.col2 ?? t.col)); this.data.set(a, o); this.data.set(b, o + 4); this.sale() }
  opacite(s: number, dehors: number, dedans: number) { const o = this.o(s); this.data[o + 3] = dehors; this.data[o + 19] = dedans }
  drapeaux(s: number, choisi: boolean, survol: boolean) { const f = (choisi ? 1 : 0) | (survol ? 2 : 0) | (this.atlas.structures[s].ferme ? 4 : 0) | (this.mat[s] << 3); this.drap[s] = f; this.data[this.o(s) + 7] = f; this.sale() }
  deplacer(s: number, x: number, y: number, z: number) { const o = this.o(s) + 8; this.data[o] = x; this.data[o + 1] = y; this.data[o + 2] = z }
  tourner(s: number, q: [number, number, number, number]) { this.data.set(q, this.o(s) + 12) }
  /** Gonflement d'un muscle le long de sa surface, en mètres. */
  gonfler(s: number, v: number) { this.data[this.o(s) + 23] = v }
  /** Effets du corps vivant sur une structure (voir physiology/vie.ts). */
  vivre(s: number, bits: number, x: number, y: number, z: number) { const o = this.o(s) + 24; this.data[o] = bits; this.data[o + 1] = x; this.data[o + 2] = y; this.data[o + 3] = z }
  decalage(s: number): V3 { const o = this.o(s) + 8; return [this.data[o], this.data[o + 1], this.data[o + 2]] }
  sale() { this.tex && (this.tex.needsUpdate = true) }
  dispose() { this.tex.dispose() }
}
