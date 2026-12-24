/** Relie le squelette articulé au moteur 3D : poids par sommet, transformations par segment, muscles à volume constant. */
import { panne } from '@/services/reseau'
import * as THREE from 'three'
import { MeshoptDecoder } from 'meshoptimizer/decoder'
import type { V3 } from '@/data/atlas'
import type { Bloc } from '../renderer/bloc'
import type { Moteur } from '../renderer/moteur'
import type { Controleur, RigCourant } from '../scene/controleur'
import { add, qr } from './quat'
import { Squelette, type Donnees, type Objectifs, type Pose } from './squelette'
const BASE = import.meta.env.BASE_URL
let donnees: Promise<Donnees> | null = null
export const chargerSquelette = () => (donnees ??= fetch(`${BASE}data/squelette.json`).then((r) => { if (!r.ok) throw new Error(panne('le corps articulé')); return r.json() }).catch((e) => { donnees = null; throw e }))
export interface Ligne { sid: number; r: number; repos: number; l: number; pts: { p: V3; w: [number, number][] }[] }
export class Rig implements RigCourant {
  tex: THREE.DataTexture; private dq: Float32Array; actif = false; lignes = new Map<number, Ligne>(); private cache = new Map<string, number[]>(); private fichiers = new Map<string, Promise<Uint8Array>>()
  constructor(public sq: Squelette, private m: Moteur, private ctl: Controleur) {
    this.dq = new Float32Array(sq.n * 8); this.tex = new THREE.DataTexture(this.dq, sq.n * 2, 1, THREE.RGBAFormat, THREE.FloatType); this.tex.internalFormat = 'RGBA32F'
    for (const [k, [r, pts]] of Object.entries(sq.d.m)) { const L: Ligne = { sid: +k, r, repos: 0, l: 0, pts: pts.map((x) => ({ p: x.slice(0, 3) as V3, w: x.slice(3) as [number, number][] })) }; L.repos = L.l = this.longueur(L); this.lignes.set(+k, L) }
    this.ecrire()
  }
  private lire(b: Bloc): Promise<Uint8Array> {
    const k = `${b.niveau === 2 ? 'd' : 'l'}-${b.id}`, n = b.sommets; let p = this.fichiers.get(k)
    if (!p) { p = fetch(`${BASE}models/rig/${k}.bin`).then(async (r) => { if (!r.ok) throw new Error(panne('ce mouvement')); const s = new Uint8Array(await r.arrayBuffer()), out = new Uint8Array(n * 8); await MeshoptDecoder.ready; MeshoptDecoder.decodeVertexBuffer(out, n, 8, s); return out }); p.catch(() => this.fichiers.delete(k)); this.fichiers.set(k, p) }
    return p
  }
  private async armer(b: Bloc) { if (!b.niveau || b.rig) return; const n = b.niveau, w = await this.lire(b); if (b.niveau === n && w.length === b.sommets * 8) b.poserRig(w) }
  /** Active la déformation : les blocs visibles reçoivent leurs poids avant le premier mouvement. */
  async activer() {
    this.actif = true; this.m.animation = true; this.m.rigUrl = (b) => this.armer(b).catch(() => {}); this.m.u.uOs.value = this.tex; this.ctl.rig = this
    await Promise.all(this.m.blocs.map((b) => this.armer(b).catch(() => {}))); this.m.recomposer(); this.m.demander()
  }
  desactiver() { this.actif = false; this.m.animation = false; this.m.rigUrl = null; this.ctl.rig = null; for (const b of this.m.blocs) b.poserRig(null); for (const L of this.lignes.values()) this.m.etat.gonfler(L.sid, 0); this.m.etat.sale(); this.cache.clear(); this.sq.poser({}); this.ecrire(); this.m.demander() }
  /** Longueurs relatives des muscles dans une pose, sans toucher à l'affichage. */
  sonder(P: Pose, o: Objectifs | undefined, sids: number[]): Map<number, number> { this.sq.poser(P, o); const r = new Map<number, number>(); for (const s of sids) { const L = this.lignes.get(s)!; r.set(s, L.repos ? this.longueur(L) / L.repos : 1) } return r }
  poser(P: Pose, o?: Objectifs) { this.sq.poser(P, o); this.ecrire(); this.muscles(); this.m.demander() }
  private ecrire() {
    const { q, t, n } = this.sq, D = this.dq
    for (let i = 0; i < n; i++) { const a = q[i], b = t[i], o = i * 8; D[o] = a[0]; D[o + 1] = a[1]; D[o + 2] = a[2]; D[o + 3] = a[3]; D[o + 4] = 0.5 * (b[0] * a[3] + b[1] * a[2] - b[2] * a[1]); D[o + 5] = 0.5 * (b[1] * a[3] + b[2] * a[0] - b[0] * a[2]); D[o + 6] = 0.5 * (b[2] * a[3] + b[0] * a[1] - b[1] * a[0]); D[o + 7] = -0.5 * (b[0] * a[0] + b[1] * a[1] + b[2] * a[2]) }
    this.tex.needsUpdate = true
  }
  private trait(x: { p: V3; w: [number, number][] }): V3 { let s: V3 = [0, 0, 0]; for (const [i, w] of x.w) { const r = add(qr(this.sq.q[i], x.p), this.sq.t[i]); s = [s[0] + r[0] * w, s[1] + r[1] * w, s[2] + r[2] * w] } return s }
  /** Points courants de la ligne d'action d'un muscle, de l'origine à la terminaison. */
  trajet(sid: number): V3[] { return this.lignes.get(sid)?.pts.map((x) => this.trait(x)) ?? [] }
  private longueur(L: Ligne) { let l = 0, a: V3 | null = null; for (const x of L.pts) { const b = this.trait(x); if (a) l += Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); a = b } return l }
  /** Longueur relative au repos (1 = longueur de repos du modèle). */
  etirement(sid: number) { const L = this.lignes.get(sid); return L && L.repos ? L.l / L.repos : 1 }
  /** Un muscle raccourci s'épaissit et un muscle étiré s'affine : volume conservé. */
  private muscles() { for (const L of this.lignes.values()) { L.l = this.longueur(L); const k = L.repos ? L.l / L.repos : 1; this.m.etat.gonfler(L.sid, Math.abs(k - 1) < 0.004 ? 0 : 1 / Math.sqrt(Math.min(1.7, Math.max(0.5, k))) - 1) } this.m.etat.sale() }
  private appliquer(w: number[], p: V3, inverse = false): V3 {
    const D = this.dq; let r = [0, 0, 0, 0], d = [0, 0, 0, 0]; const o0 = w[0] * 8
    for (let k = 0; k < 4; k++) { const x = w[4 + k]; if (!x) continue; const o = w[k] * 8, s = D[o] * D[o0] + D[o + 1] * D[o0 + 1] + D[o + 2] * D[o0 + 2] + D[o + 3] * D[o0 + 3] < 0 ? -x : x; for (let i = 0; i < 4; i++) { r[i] += D[o + i] * s; d[i] += D[o + 4 + i] * s } }
    const l = Math.hypot(...r), q = r.map((x) => x / l) as [number, number, number, number]; let t: V3
    if (w[8] > 0.0509) { d = d.map((x) => x / l); t = [2 * (q[3] * d[0] - d[3] * q[0] + q[1] * d[2] - q[2] * d[1]), 2 * (q[3] * d[1] - d[3] * q[1] + q[2] * d[0] - q[0] * d[2]), 2 * (q[3] * d[2] - d[3] * q[2] + q[0] * d[1] - q[1] * d[0])] }
    else { const c: V3 = [w[9], w[10], w[11]], a = qr(q, c); t = [-a[0], -a[1], -a[2]]; for (let k = 0; k < 4; k++) { const x = w[4 + k]; if (!x) continue; const y = add(qr(this.sq.q[w[k]], c), this.sq.t[w[k]]); t = [t[0] + y[0] * x, t[1] + y[1] * x, t[2] + y[2] * x] } }
    return inverse ? qr([-q[0], -q[1], -q[2], q[3]], [p[0] - t[0], p[1] - t[1], p[2] - t[2]]) : add(qr(q, p), t)
  }
  private sommets(sid: number) { const s = this.m.atlas.structures[sid], b = this.m.blocs[s.bloc]; if (!b.maille || !b.donneesRig) return null; const p = b.niveau === 2 ? s.h : s.l; return { m: b.maille, w: b.donneesRig, v0: p[2], n: p[3], niveau: b.niveau } }
  /** Indices, poids, demi-épaisseur et centre local d'un sommet. */
  private poids(S: { m: { pos: Uint16Array; nor: Int8Array; decalage: number[]; echelle: number }; w: Uint8Array }, v: number) { const { w, m } = S, o = v * 8, f = m.echelle / 65535, h = w[o + 7] * 0.0002, k = h > 0.0509 ? 0 : h / 127, a = w[o + 4] / 255, b = w[o + 5] / 255, c = w[o + 6] / 255; return [w[o], w[o + 1], w[o + 2], w[o + 3], a, b, c, Math.max(0, 1 - a - b - c), h, m.pos[v * 4] * f + m.decalage[0] - m.nor[v * 4] * k, m.pos[v * 4 + 1] * f + m.decalage[1] - m.nor[v * 4 + 1] * k, m.pos[v * 4 + 2] * f + m.decalage[2] - m.nor[v * 4 + 2] * k] }
  private poidsEn(sid: number, p: V3): number[] | null {
    const k = `${sid}:${p[0].toFixed(4)},${p[1].toFixed(4)},${p[2].toFixed(4)}`, c = this.cache.get(k); if (c) return c; const S = this.sommets(sid); if (!S) return null
    const { pos, decalage: d, echelle: e } = S.m, f = e / 65535; let best = Infinity, bv = S.v0; for (let v = S.v0; v < S.v0 + S.n; v++) { const x = pos[v * 4] * f + d[0] - p[0], y = pos[v * 4 + 1] * f + d[1] - p[1], z = pos[v * 4 + 2] * f + d[2] - p[2], q = x * x + y * y + z * z; if (q < best) { best = q; bv = v } }
    const w = this.poids(S, bv); if (this.cache.size > 4000) this.cache.clear(); this.cache.set(k, w); return w
  }
  point(sid: number, p: V3): V3 { const w = this.poidsEn(sid, p); return w ? this.appliquer(w, p) : p }
  inverse(sid: number, p: V3): V3 {
    const S = this.sommets(sid); if (!S) return p; const { pos, decalage: d, echelle: e } = S.m, f = e / 65535, pas = Math.max(1, Math.floor(S.n / 3000)); let best = Infinity, bw: number[] | null = null
    for (let v = S.v0; v < S.v0 + S.n; v += pas) { const w = this.poids(S, v), q = this.appliquer(w, [pos[v * 4] * f + d[0], pos[v * 4 + 1] * f + d[1], pos[v * 4 + 2] * f + d[2]]), r = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 + (q[2] - p[2]) ** 2; if (r < best) { best = r; bw = w } }
    return bw ? this.appliquer(bw, p, true) : p
  }
}
const rigs = new WeakMap<Moteur, Promise<Rig>>()
export function obtenirRig(m: Moteur, ctl: Controleur): Promise<Rig> { let r = rigs.get(m); if (!r) { r = chargerSquelette().then((d) => new Rig(new Squelette(d), m, ctl)); r.catch(() => rigs.delete(m)); rigs.set(m, r) } return r }
