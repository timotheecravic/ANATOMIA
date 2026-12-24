/** Outils partagés par les processus : couleurs, chemins et marqueur suivi. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Atelier, Cadre, Processus } from '@/engine/physiology/atelier'
import { Schema, type Forme } from '@/engine/physiology/schema'
import { usePrefs } from '@/state/prefs'
export const COL = { rouge: '#D8403C', bleu: '#3D62C9', air: '#27A5B5', usé: '#8A93A3', lymphe: '#3E9E5B', lcs: '#3B9FE0', urine: '#D9A514', bile: '#7E9B1E', salive: '#4FB3D9', signal: '#F2A60C', sensitif: '#8B5CF6', aliment: '#B9793F' }
/** Oxygénation : couleurs d'usage, remplacées par une paire lisible en cas de daltonisme. */
export const sang = () => (usePrefs.getState().daltonien ? { riche: '#D55E00', pauvre: '#0072B2' } : { riche: COL.rouge, pauvre: COL.bleu })
export const mel = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
export const lis = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
export const melCol = (a: string, b: string, t: number) => { const f = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), x = f(a), y = f(b); return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}` }
export interface Noeud { p: V3; sid?: number; r?: number }
/** Chemin composé de tronçons ; chaque tronçon occupe une part choisie de la chronologie. */
export class Chemin {
  pts: Noeud[] = []; private s: number[] = []; parts: { de: number; a: number; i: number; j: number; col: string; col2: string }[] = []
  constructor(troncons: { l: Noeud[]; de: number; a: number; col: string; col2?: string }[]) { for (const t of troncons) { const i = this.pts.length ? this.pts.length - 1 : 0; for (const n of t.l) { const d = this.pts[this.pts.length - 1]; if (d && Math.hypot(d.p[0] - n.p[0], d.p[1] - n.p[1], d.p[2] - n.p[2]) < 5e-4) continue; this.s.push(d ? this.s[this.s.length - 1] + Math.hypot(d.p[0] - n.p[0], d.p[1] - n.p[1], d.p[2] - n.p[2]) : 0); this.pts.push(n) } this.parts.push({ de: t.de, a: t.a, i, j: this.pts.length - 1, col: t.col, col2: t.col2 ?? t.col }) } }
  en(u: number): { p: V3; sid: number; col: string; k: number } {
    const x = this.parts.find((q) => u <= q.a) ?? this.parts[this.parts.length - 1], f = Math.min(1, Math.max(0, (u - x.de) / (x.a - x.de))), S = this.s[x.i] + (this.s[x.j] - this.s[x.i]) * f; let i = x.i; while (i < x.j - 1 && this.s[i + 1] < S) i++
    const a = this.pts[i], b = this.pts[Math.min(i + 1, this.pts.length - 1)], t = Math.min(1, Math.max(0, (S - this.s[i]) / (this.s[i + 1] - this.s[i] || 1))); return { p: mel(a.p, b.p, t), sid: (t < 0.5 ? a : b).sid ?? -1, col: melCol(x.col, x.col2, f), k: i }
  }
}
/** Marqueur suivi le long d'un trajet : pastille de taille constante à l'écran, visible à travers le corps. */
export class Marqueur {
  g = new THREE.Group(); private c: THREE.MeshBasicMaterial; pos: V3 = [0, 0, 0]
  constructor(private a: Atelier, private taille = 0.0036) { this.c = new THREE.MeshBasicMaterial({ depthTest: false, transparent: true }); const mk = (r: number, m: THREE.Material, o: number) => { const x = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), m); x.renderOrder = o; this.g.add(x) }; mk(1.42, new THREE.MeshBasicMaterial({ color: 0xffffff, depthTest: false, transparent: true }), 900); mk(1, this.c, 901); a.ajouter(this.g) }
  placer(p: V3, col: string) { this.pos = p; this.g.position.set(...p); const m = this.a.m.camera; this.g.scale.setScalar(Math.max(4e-4, m.pose.d * this.taille)); this.c.color.setRGB(...([1, 3, 5].map((i) => parseInt(col.slice(i, i + 2), 16) / 255) as V3)) }
  voir(v: boolean) { this.g.visible = v }
}
/** Trait fin le long d'une suite de points. */
export function trait(a: Atelier, pts: V3[], col: string, r = 0.0009, opacite = 0.4, dessus = true) { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal'), Math.min(900, pts.length * 3), r, 7), new THREE.MeshBasicMaterial({ transparent: true, opacity: opacite, depthTest: !dessus, depthWrite: false })); (m.material as THREE.MeshBasicMaterial).color.setRGB(...([1, 3, 5].map((i) => parseInt(col.slice(i, i + 2), 16) / 255) as V3)); m.renderOrder = 800; return a.ajouter(m) }
export const cadre = (c: V3, d: number, t = 0, p = 1.5): Cadre => ({ c, d, t, p })
/** Processus sans nom ni catégorie : ils viennent de la liste commune. */
export const def = (p: Omit<Processus, 'nom' | 'cat'>): Processus => ({ nom: '', cat: '', ...p })
export type V = Record<string, any>
export const defauts = (p: { options?: Processus['options'] }): V => Object.fromEntries((p.options ?? []).map((x) => [x.id, x.v]))
/** Beaucoup de fins conduits réunis en un seul objet. */
export function reseau(a: Atelier, lignes: V3[][], r: number, col: string, o = 1): Forme {
  const P: number[] = [], N: number[] = [], I: number[] = [], K = 5; for (const l of lignes) { if (l.length < 2) continue; let e: V3 = [0, 0, 1]; l.forEach((p, i) => { const q = l[Math.max(0, i - 1)], s = l[Math.min(l.length - 1, i + 1)], t = unite([s[0] - q[0], s[1] - q[1], s[2] - q[2]]), d = e[0] * t[0] + e[1] * t[1] + e[2] * t[2]; e = unite([e[0] - t[0] * d, e[1] - t[1] * d, e[2] - t[2] * d], Math.abs(t[1]) < 0.9 ? [-t[2], 0, t[0]] : [0, t[2], -t[1]]); const f: V3 = [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]], b = P.length / 3; for (let k = 0; k < K; k++) { const x = Math.cos((k / K) * 6.2832), y = Math.sin((k / K) * 6.2832), n: V3 = [e[0] * x + f[0] * y, e[1] * x + f[1] * y, e[2] * x + f[2] * y]; P.push(p[0] + n[0] * r, p[1] + n[1] * r, p[2] + n[2] * r); N.push(...n); if (i) { const j = (k + 1) % K; I.push(b - K + k, b + k, b - K + j, b + k, b + j, b - K + j) } } }) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return new Schema(a).forme(g, col, o)
}
export function unite(v: V3, repli: V3 = [0, 0, 1]): V3 { const l = Math.hypot(...v); if (l > 1e-6) return [v[0] / l, v[1] / l, v[2] / l]; const m = Math.hypot(...repli) || 1; return [repli[0] / m, repli[1] / m, repli[2] / m] }
/** Courbe lisse passant par quelques points. */
export const courbe = (pts: V3[], n = 24): V3[] => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal').getSpacedPoints(n).map((p) => [p.x, p.y, p.z])
/** Rampe : 0 hors de l'intervalle, 1 au milieu. */
export const bosse = (a: number, b: number, x: number) => (x <= a || x >= b ? 0 : Math.sin((Math.PI * (x - a)) / (b - a)))
/** Signal nerveux : une tête lumineuse et sa traîne, visibles à travers le corps. */
export class Signal {
  g = new THREE.Group(); private d: THREE.Mesh[] = []; private m: THREE.MeshBasicMaterial[] = []; tete: Marqueur
  constructor(private a: Atelier, private ch: Chemin, private col?: string, private n = 14) { const s = new THREE.SphereGeometry(1, 12, 8); for (let i = 0; i < n; i++) { const m = new THREE.MeshBasicMaterial({ depthTest: false, transparent: true, opacity: 0.85 * (1 - i / n) ** 0.7 }), x = new THREE.Mesh(s, m); x.renderOrder = 890 - i; this.d.push(x); this.m.push(m); this.g.add(x) } a.ajouter(this.g); this.tete = new Marqueur(a, 0.0042) }
  private lieu(u: number) { const e = this.ch.en(u); return { ...e, p: e.sid >= 0 ? this.a.point(e.p, e.sid) : e.p } }
  private teinte(m: THREE.MeshBasicMaterial, c: string) { m.color.setRGB(...([1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255) as V3)) }
  /** Une seule impulsion. */
  placer(u: number, voir = true) { this.g.visible = voir; this.tete.voir(voir); if (!voir) return this.tete.pos; const t = this.lieu(u), r = Math.max(3e-4, this.a.m.camera.pose.d * 0.0036); this.tete.placer(t.p, this.col ?? t.col); this.d.forEach((x, i) => { const v = u - (i + 1) * 0.007; x.visible = v > 0; if (!x.visible) return; const e = this.lieu(v); x.position.set(...e.p); x.scale.setScalar(r * (1 - (0.7 * i) / this.n)); this.teinte(this.m[i], this.col ?? e.col) }); return t.p }
  /** Salve continue : les impulsions se suivent tant que l'ordre dure. */
  salve(t: number, de = 0, a = 1) { this.g.visible = true; this.tete.voir(false); const r = Math.max(3e-4, this.a.m.camera.pose.d * 0.003); this.d.forEach((x, i) => { const e = this.lieu(de + (a - de) * (((t + i / this.n) % 1 + 1) % 1)); x.visible = true; x.position.set(...e.p); x.scale.setScalar(r); this.teinte(this.m[i], this.col ?? e.col) }) }
}
/** Change la couleur d'une structure pendant l'animation, sans tout recalculer. */
export function teinteur(a: Atelier) { const v = new Map<number, string | null>(); return (sids: number[], c: string | null) => { for (const s of sids) if (v.get(s) !== c) { v.set(s, c); a.m.etat.couleur(s, c ?? a.C.get(s) ?? null) } } }
