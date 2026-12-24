/** Relie le squelette articulé au moteur 3D : poids par sommet, transformations par segment, muscles à volume constant. */
import { couches, lireBinaire } from '@/services/assets/binaire'
import { panne } from '@/services/reseau'
import * as THREE from 'three'
import { MeshoptDecoder } from 'meshoptimizer/decoder'
import type { V3 } from '@/data/atlas'
import type { Bloc } from '../renderer/bloc'
import type { Moteur } from '../renderer/moteur'
import type { Controleur, RigCourant } from '../scene/controleur'
import { add, borne, dot, len, mul, qi, qr, sub, unit } from './quat'
import { Squelette, type Donnees, type Pose } from './squelette'
const BASE = import.meta.env.BASE_URL
let donnees: Promise<Donnees> | null = null
export const chargerSquelette = () => (donnees ??= fetch(`${BASE}data/squelette.json`).then((r) => { if (!r.ok) throw new Error(panne('le corps articulé')); return r.json() }).catch((e) => { donnees = null; throw e }))
export interface Ligne { sid: number; r: number; repos: number; l: number; pts: { p: V3; w: [number, number][] }[] }
type Cible = Parameters<Squelette['poser']>[1]
export class Rig implements RigCourant {
  tex: THREE.DataTexture; private dq: Float32Array; actif = false; lignes = new Map<number, Ligne>(); private cache = new Map<string, number[]>(); private fichiers = new Map<string, Promise<Uint8Array>>()
  constructor(public sq: Squelette, private m: Moteur, private ctl: Controleur) {
    this.dq = new Float32Array(sq.n * 24); this.obstacles(); this.ouv = new Float32Array(sq.n); this.tex = new THREE.DataTexture(this.dq, sq.n * 2, 3, THREE.RGBAFormat, THREE.FloatType); this.tex.internalFormat = 'RGBA32F'
    for (const [k, [r, pts]] of Object.entries(sq.d.m)) { const L: Ligne = { sid: +k, r, repos: 0, l: 0, pts: pts.map((x) => ({ p: x.slice(0, 3) as V3, w: x.slice(3) as [number, number][] })) }; L.repos = L.l = this.longueur(L); this.lignes.set(+k, L) }
    this.ecrire()
  }
  /** Lignes 2 et 3 de la texture des os : place du champ de distance de chaque os ; le côté gauche relit le droit en miroir. */
  /** Segments dont les tissus tournent autour de l'articulation au lieu de couper au plus court. */
  private ronds: number[] = []; private champs: (number[] | null)[] = []; private dist: Uint8Array | null = null
  private obstacles() {
    const { ordre, o } = this.sq.d, L = ordre.length * 8; this.champs = ordre.map((k) => { const c = o?.s[k.replace(/-l$/, '-r')]; return c ? [...c, +k.endsWith('-l')] : null })
    ordre.forEach((k, i) => { this.ronds[i] = +/^(ulna|radius|talus|pied)-/.test(k); this.dq[2 * L + i * 8 + 4] = this.ronds[i] })
    this.champs.forEach((c, i) => { if (c) { this.dq.set([c[0], c[1], c[2], c[9], c[6], c[7], c[8], 1], L + i * 8); this.dq.set([c[3], c[4], c[5]], 2 * L + i * 8) } })
  }
  private async chargerObstacles() {
    const o = this.sq.d.o; if (!o || this.dist) return; const d = couches(await lireBinaire(`${BASE}models/rig/obstacles.bin`, 'ce mouvement'), o.n[0] * o.n[1]); if (d.length !== o.n[0] * o.n[1] * o.n[2]) return
    const t = new THREE.Data3DTexture(d, ...o.n); t.format = THREE.RedFormat; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; this.dist = d; this.m.u.uDist.value = t; (this.m.u.uDistN.value as THREE.Vector3).set(1 / o.n[0], 1 / o.n[1], 1 / o.n[2]); this.m.u.uPousse.value = 1; this.m.demander()
  }
  private champ(c: number[], p: V3): number {
    const n = this.sq.d.o!.n, x = ((c[9] ? -p[0] : p[0]) - c[0]) / 0.003, y = (p[1] - c[1]) / 0.003, z = (p[2] - c[2]) / 0.003; if (x < 0 || y < 0 || z < 0 || x >= c[3] - 1 || y >= c[4] - 1 || z >= c[5] - 1) return 0.012
    const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), a = x - i, b = y - j, g = z - k, D = (u: number, v: number, w: number) => this.dist![((c[8] + j + v) * n[1] + c[7] + k + w) * n[0] + c[6] + i + u], m = (s: number, t: number, f: number) => s + (t - s) * f
    return (m(m(m(D(0, 0, 0), D(1, 0, 0), a), m(D(0, 1, 0), D(1, 1, 0), a), b), m(m(D(0, 0, 1), D(1, 0, 1), a), m(D(0, 1, 1), D(1, 1, 1), a), b), g) / 255) * 0.032 - 0.02
  }
  private pente(c: number[], p: V3): V3 { const e = 0.003, d = ([0, 1, 2] as const).map((i) => { const a: V3 = [...p], b: V3 = [...p]; a[i] += e; b[i] -= e; return this.champ(c, a) - this.champ(c, b) }) as V3; return len(d) > 1e-6 ? unit(d) : [0, 0, 0] }
  /** Même calcul que « repousser » du shader, pour les étiquettes et le pointage. */
  private repousser(w: number[], x0: V3, y: V3): V3 {
    if (!this.dist || w[8] > 0.0509) return y
    for (let t = 0; t < 4; t++) { let fini = true
      for (let i = 0; i < 4; i++) { const k = w[i], c = this.champs[k]; if ((i && k === w[0]) || !c) continue; const q = this.sq.q[k], l = qr(qi(q), sub(y, this.sq.t[k])), d = this.champ(c, l); if (d >= 0.005) continue; const d0 = this.champ(c, x0); let but = d0 > 0 ? Math.max(0.005 * (1 - Math.exp(-d0 / 0.005)), 0.0018 * this.ouv[k]) : d0; if (d >= but - 0.0001) continue; but = Math.max(but, Math.min(0.003, but - d)); fini = false
        const a = this.pente(c, l), b = this.pente(c, x0), f = dot(a, b) < 0 ? 0.3 : 1, g = borne((-d - 0.002) / 0.01, 0, 1), v = f < 1 ? add(mul(a, 0.3), b) : add(mul(a, 1 - g), mul(b, g)); if (len(v) > 1e-4) y = add(y, qr(q, mul(unit(v), but - d))) }
      if (fini) break }
    return y
  }
  private lire(b: Bloc): Promise<Uint8Array> {
    const k = `${b.niveau === 2 ? 'd' : 'l'}-${b.id}`, n = b.sommets; let p = this.fichiers.get(k)
    if (!p) { p = fetch(`${BASE}models/rig/${k}.bin`).then(async (r) => { if (!r.ok) throw new Error(panne('ce mouvement')); const s = new Uint8Array(await r.arrayBuffer()), out = new Uint8Array(n * 8); await MeshoptDecoder.ready; MeshoptDecoder.decodeVertexBuffer(out, n, 8, s); return out }); p.catch(() => this.fichiers.delete(k)); this.fichiers.set(k, p) }
    return p
  }
  private async armer(b: Bloc) { if (!b.niveau || b.rig) return; const n = b.niveau, w = await this.lire(b); if (b.niveau === n && w.length === b.sommets * 8) b.poserRig(w) }
  /** Active la déformation : les blocs visibles reçoivent leurs poids avant le premier mouvement. */
  async activer() {
    this.actif = true; this.m.animation = true; this.m.rigUrl = (b) => this.armer(b).catch(() => {}); this.m.versRepos = (p) => this.sq.versRepos(p); this.m.u.uOs.value = this.tex; this.ctl.rig = this
    await Promise.all(this.m.blocs.map((b) => this.armer(b).catch(() => {}))); this.m.recomposer(); this.m.demander()
    const suite = () => void (this.m.enPreparation ? setTimeout(suite, 100) : this.chargerObstacles().catch(() => {})); setTimeout(suite, 100) // après les modèles : les os écartent les tissus dès que ce fichier arrive
  }
  desactiver() { this.actif = false; this.m.animation = false; this.m.rigUrl = null; this.m.versRepos = null; this.ctl.rig = null; for (const b of this.m.blocs) b.poserRig(null); for (const L of this.lignes.values()) this.m.etat.gonfler(L.sid, 0); this.m.etat.sale(); this.cache.clear(); this.sq.poser({}); this.ecrire(); this.m.demander() }
  /** Longueurs relatives des muscles dans une pose, sans toucher à l'affichage. */
  sonder(P: Pose, o: Cible | undefined, sids: number[]): Map<number, number> { this.sq.poser(P, o); const r = new Map<number, number>(); for (const s of sids) { const L = this.lignes.get(s)!; r.set(s, L.repos ? this.longueur(L) / L.repos : 1) } return r }
  poser(P: Pose, o?: Cible) { this.sq.poser(P, o); this.ecrire(); this.muscles(); this.m.demander() }
  private ecrire() {
    const { q, t, n } = this.sq, D = this.dq
    for (let i = 0; i < n; i++) { const a = q[i], b = t[i], o = i * 8; D[o] = a[0]; D[o + 1] = a[1]; D[o + 2] = a[2]; D[o + 3] = a[3]; D[o + 4] = 0.5 * (b[0] * a[3] + b[1] * a[2] - b[2] * a[1]); D[o + 5] = 0.5 * (b[1] * a[3] + b[2] * a[0] - b[0] * a[2]); D[o + 6] = 0.5 * (b[2] * a[3] + b[0] * a[1] - b[1] * a[0]); D[o + 7] = -0.5 * (b[0] * a[0] + b[1] * a[1] + b[2] * a[2]) }
    // ouverture des plis : les creux sombres au repos (aisselle, aine, creux du genou) s'éclairent quand l'articulation s'ouvre
    const L = n * 16, ouv = this.sq.ouverture(this.ouv)
    for (let i = 0; i < n; i++) D[L + i * 8 + 3] = ouv[i]
    this.tex.needsUpdate = true
  }
  private ouv = new Float32Array(0)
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
    d = d.map((x) => x / l); const td: V3 = [2 * (q[3] * d[0] - d[3] * q[0] + q[1] * d[2] - q[2] * d[1]), 2 * (q[3] * d[1] - d[3] * q[1] + q[2] * d[0] - q[0] * d[2]), 2 * (q[3] * d[2] - d[3] * q[2] + q[0] * d[1] - q[1] * d[0])]
    if (w[8] > 0.0509) t = td
    else {
      const c: V3 = [w[9], w[10], w[11]], a = qr(q, c); t = [-a[0], -a[1], -a[2]]; let ro = 0
      for (let k = 0; k < 4; k++) { const x = w[4 + k]; if (!x) continue; const y = add(qr(this.sq.q[w[k]], c), this.sq.t[w[k]]); t = [t[0] + y[0] * x, t[1] + y[1] * x, t[2] + y[2] * x]; ro += x * this.ronds[w[k]] }
      ro = Math.min(1, 4 * Math.min(ro, 1 - ro)); if (ro > 0.001) t = [0, 1, 2].map((i) => t[i] + (td[i] - t[i]) * ro) as V3
    }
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
  point(sid: number, p: V3): V3 { const w = this.poidsEn(sid, p); return w ? this.repousser(w, p, this.appliquer(w, p)) : p }
  inverse(sid: number, p: V3): V3 {
    const S = this.sommets(sid); if (!S) return p; const { pos, decalage: d, echelle: e } = S.m, f = e / 65535, pas = Math.max(1, Math.floor(S.n / 3000)); let best = Infinity, bw: number[] | null = null
    for (let v = S.v0; v < S.v0 + S.n; v += pas) { const w = this.poids(S, v), q = this.appliquer(w, [pos[v * 4] * f + d[0], pos[v * 4 + 1] * f + d[1], pos[v * 4 + 2] * f + d[2]]), r = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 + (q[2] - p[2]) ** 2; if (r < best) { best = r; bw = w } }
    return bw ? this.appliquer(bw, p, true) : p
  }
}
const rigs = new WeakMap<Moteur, Promise<Rig>>()
export function obtenirRig(m: Moteur, ctl: Controleur): Promise<Rig> { let r = rigs.get(m); if (!r) { r = chargerSquelette().then((d) => new Rig(new Squelette(d), m, ctl)); r.catch(() => rigs.delete(m)); rigs.set(m, r) } return r }
