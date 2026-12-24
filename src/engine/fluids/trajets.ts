/** Graphe orienté des trajets : vaisseaux, nerfs, bronches et organes creux du modèle, plus quelques trajets reconstruits. */
import { BASE, type V3 } from '@/data/atlas'
export type Cle = 'artere' | 'coronaire' | 'veine' | 'veineC' | 'porte' | 'pulA' | 'pulV' | 'nerf' | 'bronche' | 'digestif' | 'uretere' | 'uretre' | 'salive' | 'larme' | 'bile' | 'pancreas' | 'odSup' | 'odInf' | 'remplD' | 'ejecD' | 'og' | 'remplG' | 'ejecG' | 'lymphe' | 'lcs' | 'lcsEsp' | 'lcsMoelle' | 'calice' | 'tubule'
/** Trajets absents du modèle d'origine : reconstruits à partir des structures voisines, signalés comme schématiques. */
export const RECONSTRUITS = new Set<Cle>(['odSup', 'odInf', 'remplD', 'ejecD', 'og', 'remplG', 'ejecG', 'lymphe', 'lcs', 'lcsEsp', 'lcsMoelle', 'calice', 'tubule'])
/** Niveau d'oxygénation pédagogique de chaque réseau sanguin. */
export const OXYGENE: Partial<Record<Cle, 'riche' | 'pauvre'>> = { artere: 'riche', coronaire: 'riche', pulV: 'riche', og: 'riche', remplG: 'riche', ejecG: 'riche', veine: 'pauvre', veineC: 'pauvre', porte: 'pauvre', pulA: 'pauvre', odSup: 'pauvre', odInf: 'pauvre', remplD: 'pauvre', ejecD: 'pauvre' }
export interface Segment { i: number; cle: Cle; sid: number; o: number; n: number; sens: 1 | -1; d0: number; amont: [number, number] | null; saut: boolean; lon: number }
export class Trajets {
  seg: Segment[]; pts: Float32Array; total: number; poids: Uint8Array | null = null; private sid = new Map<number, Segment[]>()
  constructor(j: { q: number; s: [Cle, number, number, number, 1 | -1, number, [number, number] | 0, 0 | 1][] }, b: Int16Array) {
    this.total = b.length / 4; this.pts = new Float32Array(b.length); for (let i = 0; i < b.length; i += 4) { this.pts[i] = b[i] * j.q; this.pts[i + 1] = b[i + 1] * j.q; this.pts[i + 2] = b[i + 2] * j.q; this.pts[i + 3] = (b[i + 3] * j.q) / 4 }
    this.seg = j.s.map((s, i) => { let l = 0; for (let k = s[2] + 1; k < s[2] + s[3]; k++) l += this.dist(k - 1, k); return { i, cle: s[0], sid: s[1], o: s[2], n: s[3], sens: s[4], d0: s[5], amont: s[6] || null, saut: !!s[7], lon: l } })
    for (const s of this.seg) if (s.sid >= 0) { const l = this.sid.get(s.sid); if (l) l.push(s); else this.sid.set(s.sid, [s]) }
  }
  private dist(a: number, b: number) { const P = this.pts; a *= 4; b *= 4; return Math.hypot(P[a] - P[b], P[a + 1] - P[b + 1], P[a + 2] - P[b + 2]) }
  point(k: number): V3 { return [this.pts[k * 4], this.pts[k * 4 + 1], this.pts[k * 4 + 2]] }
  rayon(k: number) { return this.pts[k * 4 + 3] }
  de(cles: Cle[]) { const s = new Set(cles); return this.seg.filter((x) => s.has(x.cle)) }
  parSid(sid: number) { return this.sid.get(sid) ?? [] }
  /** Points d'un segment dans le sens de l'écoulement. */
  ligne(s: Segment): V3[] { const l = Array.from({ length: s.n }, (_, i) => this.point(s.o + i)); return s.sens > 0 ? l : l.reverse() }
  /** Trajet complet entre l'origine du réseau (cœur, moelle, trachée) et le bout d'un segment, dans le sens de l'écoulement. */
  chaine(s: Segment, bout = s.n - 1): { p: V3; r: number; sid: number }[] {
    const l: { p: V3; r: number; sid: number }[] = []; let x: Segment | null = s, k = bout, garde = 0
    while (x && garde++ < 200) { for (let i = k; i >= 0; i--) l.push({ p: this.point(x.o + i), r: this.rayon(x.o + i), sid: x.sid }); if (!x.amont) break; k = x.amont[1]; x = this.seg[x.amont[0]] }
    return s.sens > 0 ? l.reverse() : l
  }
  /** Segment dont l'extrémité périphérique est la plus proche d'un point. */
  proche(cles: Cle[], p: V3, filtre?: (s: Segment) => boolean): Segment | null { let b: Segment | null = null, d = Infinity; for (const s of this.de(cles)) { if (filtre && !filtre(s)) continue; const q = this.point(s.o + s.n - 1), e = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]); if (e < d) { d = e; b = s } } return b }
}
let p: Promise<Trajets> | null = null
export const chargerTrajets = () => (p ??= Promise.all([fetch(`${BASE}data/trajets.json`).then((r) => r.json()), fetch(`${BASE}data/trajets.bin`).then((r) => r.arrayBuffer())]).then(([j, b]) => new Trajets(j, new Int16Array(b))).catch(() => { p = null; throw new Error('Les trajets des fluides sont indisponibles.') }))
let w: Promise<Uint8Array> | null = null
/** Poids du squelette articulé en chaque point, chargés seulement pour combiner un flux et un mouvement. */
export const chargerPoids = (t: Trajets) => (w ??= fetch(`${BASE}data/trajets-poids.bin`).then((r) => { if (!r.ok) throw new Error(); return r.arrayBuffer() }).then((b) => (t.poids = new Uint8Array(b))).catch((e) => { w = null; throw e }))
