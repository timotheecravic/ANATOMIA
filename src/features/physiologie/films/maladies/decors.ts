/** Décors des cancers, de la santé mentale et des maladies courantes : foyer dans un organe réel, glandes, épithélium en couches, synapse, réseau, cercle vicieux, courbes. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Atelier, Repere } from '@/engine/physiology/atelier'
import { hasard, Schema } from '@/engine/physiology/schema'
import { lis, melCol, type V } from '../commun'
import { Graphe, type Serie } from '../outils'
import { P } from '../schemas'
import type { Plan } from './base'
import { avecNuage, ligne } from './digestion'
import { rp, vueMicro } from './gabarits'
import { Venue } from './fibres'
export type Fu = (u: number) => number
/** Monte entre a et b, redescend entre c et d. */
export const entre = (a: number, b: number, c: number, d: number, u: number) => lis(a, b, u) * (1 - lis(c, d, u))
export const VIOLET = ['#9A5FB5', '#7D45A0', '#B47BCB'], tourneZ = (a: number) => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), a)
const euler = (x: number, y: number, z: number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z))
/** Amas de cellules dans l'organe réel, cellules qui voyagent, colonies au loin. */
export interface Foyer { /** centre de la tumeur, rayon en mètres et étirement */ c: V3; r: number; e?: V3; /** volume, 0 à 1 */ pousse: Fu; /** trajets suivis par les cellules échappées */ voies?: V3[][]; fuite?: Fu; /** colonies : centre, rayon */ colonies?: [V3, number][]; essaime?: Fu; cols?: string[]; n?: number; grain?: number }
export const avecFoyers = (corps: (a: Atelier) => Promise<Plan>, L: Foyer[]) => {
  const T: { f: Foyer; g: 't' | 'v' | 'm'; k: number; j: number }[] = []; for (const f of L) { const n = f.n ?? 110; for (let i = 0; i < n; i++) T.push({ f, g: 't', k: i / n, j: 0 }); (f.voies ?? []).forEach((_, j) => { for (let i = 0; i < 22; i++) T.push({ f, g: 'v', k: i / 22, j }) }); (f.colonies ?? []).forEach((_, j) => { for (let i = 0; i < 34; i++) T.push({ f, g: 'm', k: i / 34, j }) }) }
  return avecNuage(corps, T.length, 1, new THREE.SphereGeometry(1, 16, 12), (i, u, t, q) => {
    const { f, g, k, j } = T[i], col = (f.cols ?? VIOLET)[i % (f.cols ?? VIOLET).length], a = q[0] * 6.2832, b = Math.acos(2 * q[1] - 1), gr = f.grain ?? 0.2, d: V3 = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)]
    if (g === 'v') { const s = f.fuite?.(u) ?? 0; if (s < 0.02) return null; const w = (t * 0.07 + q[3] + k) % 1, p = ligne(f.voies![j], w); return { p: [p[0] + d[0] * f.r * 0.1, p[1] + d[1] * f.r * 0.1, p[2] + d[2] * f.r * 0.1], k: f.r * gr * 0.6 * s * Math.min(1, w * 9, (1 - w) * 9), col } }
    const [c, R, m] = g === 't' ? [f.c, f.r, f.pousse(u)] : [f.colonies![j][0], f.colonies![j][1], f.essaime?.(u) ?? 0]; if (m < 0.01) return null
    const r = R * Math.cbrt(m) * (0.3 + 0.7 * Math.cbrt(q[2])), e = g === 't' ? f.e ?? [1, 1, 1] : [1, 1, 1]; return { p: [c[0] + d[0] * r * e[0], c[1] + d[1] * r * e[1], c[2] + d[2] * r * e[2]], k: R * gr * (g === 't' ? 1 : 1.25) * (0.8 + 0.4 * q[3]) * lis(k * 0.75, k * 0.75 + 0.25, m), col }
  })
}
/** Schéma utilisé comme première vue, à la place du corps (organes absents du modèle masculin). */
export const enSchema = (f: (S: Schema) => Plan) => async (a: Atelier): Promise<Plan> => { const S = new Schema(a, new THREE.Group()); a.ajouter(S.g!); const p = f(S); return { ...p, montrer: () => a.montrer({ sys: {} }), voir: (v) => { S.g!.visible = v } } }

export interface EtatGlandes { /** 0 glandes rondes et régulières, 1 cellules en désordre */ desordre?: number; /** cellules qui sortent des glandes */ sortie?: number; fuite?: number; defense?: number; rouge?: number; /** cellules détruites */ soin?: number; /** contenu de la glande */ plein?: number; t?: number }
/** Glandes coupées en travers : prostate, estomac, thyroïde, testicule. */
export class Glandes {
  private C; private N; private L; private F; private V; private D; private X; private g: { x: number; y: number; r: number; s: number }[]; private c: { g: number; a: number; q: number[] }[] = []; private e: EtatGlandes = {}
  constructor(S: Schema, private o: { col?: string; fond?: string; contenu?: string; centre?: number; stroma?: string } = {}) {
    const h = hasard(o.centre ?? 61), G: [number, number, number][] = [[-0.17, 0.075, 0.062], [-0.045, 0.1, 0.056], [0.085, 0.085, 0.06], [0.2, 0.07, 0.054], [-0.115, -0.05, 0.058], [0.015, -0.035, 0.066], [0.145, -0.05, 0.058], [-0.215, -0.045, 0.036], [0.235, -0.055, 0.03]]
    this.g = G.map(([x, y, r]) => ({ x, y, r, s: h() })); this.g.forEach((q, g) => { const n = Math.round((q.r * 6.2832) / 0.0165); for (let i = 0; i < n; i++) this.c.push({ g, a: (i / n) * 6.2832, q: [h(), h(), h(), h()] }) })
    this.F = S.cables(70, 24, 5); for (let i = 0; i < 70; i++) { const y = -0.15 + 0.3 * h(), a = h() * 6, k = 0.5 + h(); this.F.poser(i, Array.from({ length: 25 }, (_, j) => P(-0.28 + (0.56 * j) / 24, y + 0.018 * Math.sin(j * 0.45 * k + a) + 0.01 * Math.sin(j * 0.9 + a), -0.028 - 0.012 * h())), 0.0026, i % 3 ? o.stroma ?? '#EBCFC4' : '#DDB6A8') } this.F.fini()
    this.L = S.nuage(this.g.length, 1, new THREE.CircleGeometry(1, 44)); this.V = S.cables(2, 60, 10); for (const [i, y] of [[0, -0.128], [1, 0.022]] as const) this.V.poser(i, Array.from({ length: 61 }, (_, j) => P(-0.28 + (0.56 * j) / 60, y + 0.012 * Math.sin(j * 0.17 + i * 2), -0.004 - 0.02 * i)), i ? 0.0055 : 0.0085, '#D8504A'); this.V.fini()
    this.C = S.nuage(this.c.length, 0.0098, new THREE.SphereGeometry(1, 18, 14)); this.N = S.nuage(this.c.length, 0.0046); this.X = S.nuage(26, 1); this.D = new Venue(S, 16, 0.0125, '#E8DDF2', '#7A4FB0', [0.16, 0.08, 0.02], [0.27, 0.2, 0.03], 9)
  }
  poser(x: EtatGlandes) {
    this.e = x; const e = { desordre: 0, sortie: 0, fuite: 0, defense: 0, rouge: 0, soin: 0, plein: 1, t: 0, ...x }, col = this.o.col ?? '#EFB7A2'
    this.g.forEach((q, i) => { const d = e.desordre * (Math.abs(q.x - 0.015) < 0.16 ? 1 : 0.15), k = (1 - 0.55 * d) * e.plein; this.L.teinter(i, melCol(this.o.contenu ?? '#FBEDE3', '#E9C9DD', 0.5 * d)); this.L.poser(i, P(q.x, q.y, -0.012), [Math.max(0.002, (q.r - 0.011) * k), Math.max(0.002, (q.r - 0.011) * k), 0.006]) }); this.L.fini()
    this.c.forEach((c, i) => { const g = this.g[c.g], pr = Math.abs(g.x - 0.015) < 0.16 ? 1 : 0.12, d = e.desordre * pr, mal = lis(c.q[0] * 0.7, c.q[0] * 0.7 + 0.3, d), mort = lis(c.q[1] * 0.6, c.q[1] * 0.6 + 0.4, e.soin) * mal, w = 0.03 * Math.sin(5 * c.a + g.s * 6), so = e.sortie * mal * (c.q[2] > 0.45 ? 1 : 0), r = g.r * (1 + w) - mal * g.r * 0.62 * c.q[1] * (1 - so) + so * 0.05 * c.q[3], a = c.a + mal * (c.q[3] - 0.5) * 0.9 + 0.01 * Math.sin(e.t + i)
      const p = P(g.x + r * Math.cos(a), g.y + r * Math.sin(a), 0.002 + 0.012 * mal * c.q[2]), k = (1 + 0.28 * mal * c.q[3]) * (1 - mort); this.C.teinter(i, melCol(melCol(col, '#D8504A', 0.35 * e.rouge), VIOLET[i % 3], mal)); this.C.poser(i, p, [k, k * (1 - 0.18 * (1 - mal)), k]); this.N.teinter(i, melCol('#8A5A9E', '#3F1F5C', mal)); this.N.poser(i, [p[0], p[1], p[2] + 0.0072 * k], k * (1 + 0.55 * mal)) }); this.C.fini(); this.N.fini()
    for (let i = 0; i < 26; i++) { const q = this.c[(i * 7) % this.c.length].q, w = (e.t * 0.06 + q[0] + i / 26) % 1, on = i / 26 < e.fuite, p = w < 0.4 ? P(0.02 + 0.08 * (q[1] - 0.5), -0.05 - 0.078 * (w / 0.4), 0.02) : P(0.02 + 0.08 * (q[1] - 0.5) + 0.27 * ((w - 0.4) / 0.6), -0.128, 0.012); this.X.teinter(i, VIOLET[i % 3]); this.X.poser(i, p, on ? 0.0098 * Math.min(1, w * 9, (1 - w) * 9) : 0) } this.X.fini(); this.D.poser(e.defense, e.t, [0.02, -0.01, 0.03])
  }
  reperes(noms = 'Glande'): Repere[] { const e = this.e; return [rp(noms, 0.2, 0.07, 0.02), ...((e.desordre ?? 0) > 0.5 && (e.soin ?? 0) < 0.6 ? [rp('Cellules en désordre', 0.015, -0.02, 0.03)] : []), rp('Vaisseau', -0.2, -0.13, 0.01, true), ...((e.fuite ?? 0) > 0.4 ? [rp('Cellules qui s’échappent', 0.14, -0.125, 0.02)] : []), ...((e.defense ?? 0) > 0.6 ? [rp('Globules blancs', -0.1, 0.02, 0.05)] : [])] }
}

export interface EtatCouches { /** virus déposés puis entrés dans la couche du bas */ virus?: number; /** hauteur des cellules anormales, 0 à 1 */ anormal?: number; /** cellules qui percent la membrane */ perce?: number; defense?: number; /** zone retirée par le soin */ retire?: number; /** bosse en surface */ bosse?: number; creux?: number; t?: number }
/** Épithélium en couches : cellules rondes en bas, plates en haut. Col de l'utérus, gorge, peau. */
export class Couches {
  private C; private N; private M; private Vi; private V; private D; private F; private L = 9; private K = 30; private j: number[][]; private e: EtatCouches = {}
  constructor(S: Schema, private o: { col?: string; haut?: string; virus?: boolean } = {}) {
    const h = hasard(37), n = this.L * this.K; this.j = Array.from({ length: n + 60 }, () => [h(), h(), h(), h()]); this.F = S.cables(46, 20, 5); for (let i = 0; i < 46; i++) { const y = -0.078 - 0.1 * h(), a = h() * 6; this.F.poser(i, Array.from({ length: 21 }, (_, k) => P(-0.28 + 0.028 * k, y + 0.007 * Math.sin(k * 0.8 + a), -0.018 + 0.01 * h())), 0.0024, i % 2 ? '#F0CFC2' : '#E2B4A5') } this.F.fini()
    this.V = S.cables(2, 60, 10); for (const i of [0, 1]) this.V.poser(i, Array.from({ length: 61 }, (_, k) => P(-0.28 + (0.56 * k) / 60, -0.125 - 0.032 * i + 0.009 * Math.sin(k * 0.2 + i * 2), 0.004)), 0.0082 - 0.002 * i, i ? '#7F8CCB' : '#D8504A'); this.V.fini(); this.M = S.cables(1, 120, 8)
    this.C = S.nuage(n + 60, 1, new THREE.SphereGeometry(1, 18, 14)); this.N = S.nuage(n + 60, 1); this.Vi = S.nuage(34, 0.0046, new THREE.IcosahedronGeometry(1, 0)); for (let i = 0; i < 34; i++) this.Vi.teinter(i, i % 2 ? '#E8743C' : '#D9562B'); this.D = new Venue(S, 16, 0.0125, '#E8DDF2', '#7A4FB0', [0.13, 0.08, 0.02], [0.27, 0.2, 0.02], 11)
  }
  private bas(X: number) { return -0.066 + 0.007 * Math.sin(X * 34) }
  poser(x: EtatCouches) {
    this.e = x; const e = { virus: 0, anormal: 0, perce: 0, defense: 0, retire: 0, bosse: 0, creux: 0, t: 0, ...x }, { L, K } = this, n = L * K, zone = (X: number) => Math.exp(-(((X - 0.01) / 0.115) ** 4)), H = 0.15; let nb = 0
    for (let l = 0; l < L; l++) for (let k = 0; k < K; k++, nb++) { const q = this.j[nb], s = l / (L - 1), X = -0.27 + (0.54 * (k + (l % 2) * 0.5 + 0.12 * (q[0] - 0.5))) / (K - 1), z = zone(X), mal = lis(s - 0.04, s + 0.12, e.anormal * 1.16 * z), pl = s ** 1.35 * (1 - 0.85 * mal), y = this.bas(X) + 0.008 + H * (0.13 * l - 0.0052 * l * l) * (1 + (0.55 * e.bosse) * z) + 0.003 * mal * (q[1] - 0.5) - 0.02 * e.creux * z * s, part = e.retire * z * (mal > 0.02 || s > 0.0 ? 1 : 0), k0 = Math.max(0, 1 - 1.2 * part), sx = (0.0093 + 0.0075 * pl) * (1 + 0.12 * mal * q[2]), sy = 0.0094 * (1 - 0.68 * pl) * (1 + 0.12 * mal * q[3])
      const col = melCol(melCol(this.o.col ?? '#E9A593', this.o.haut ?? '#F7DCD0', s), VIOLET[nb % 3], mal); this.C.teinter(nb, col); this.C.poser(nb, P(X, y + 0.07 * part, 0.004 * (q[2] - 0.5)), [sx * k0, sy * k0, 0.0095 * k0], tourneZ(0.12 * Math.sin(X * 34) * (1 - s) + mal * (q[0] - 0.5))); this.N.teinter(nb, melCol('#8A5A9E', '#3F1F5C', mal)); const kn = (0.0044 * (1 - 0.35 * pl) + 0.003 * mal) * k0; this.N.poser(nb, P(X, y + 0.07 * part, 0.0088), [kn, kn * (1 - 0.5 * pl), kn]) }
    for (let i = 0; i < 60; i++, nb++) { const q = this.j[nb], w = lis(q[0] * 0.7, q[0] * 0.7 + 0.3, e.perce) * (1 - e.retire), y = -0.072 - 0.075 * q[1] * w, X = 0.01 + (q[2] - 0.5) * (0.05 + 0.13 * q[1]); this.C.teinter(nb, VIOLET[nb % 3]); this.C.poser(nb, P(X, y, 0.012 + 0.012 * q[3]), 0.0098 * w); this.N.teinter(nb, '#3F1F5C'); this.N.poser(nb, P(X, y, 0.0205 + 0.012 * q[3]), 0.0054 * w) } void n; this.C.fini(); this.N.fini()
    this.M.poser(0, Array.from({ length: 121 }, (_, i) => { const X = -0.28 + (0.56 * i) / 120; return P(X, this.bas(X) - 0.003, 0.008) }), (s) => 0.0026 * (1 - 0.97 * e.perce * Math.exp(-((((s - 0.5) * 0.56 - 0.01) / 0.045) ** 2))), '#B9677E'); this.M.fini()
    for (let i = 0; i < 34; i++) { const q = this.j[i], s = lis(q[0] * 0.5, q[0] * 0.5 + 0.5, e.virus), X0 = 0.01 + (q[1] - 0.5) * 0.12, y1 = this.bas(X0) + 0.016 + 0.02 * q[2]; this.Vi.poser(i, P(X0 + 0.012 * Math.sin(e.t * 0.7 + i), 0.15 - (0.15 - y1) * s + 0.004 * Math.sin(e.t + i * 2), 0.022), e.virus > 0.01 && this.o.virus !== false ? Math.min(1, e.virus * 6) * (1 - e.retire) : 0, euler(i, e.t * 0.3 + i, 0)) } this.Vi.fini(); this.D.poser(e.defense, e.t, [0.01, -0.02, 0.03])
  }
  reperes(): Repere[] { const e = this.e, r = [rp('Surface', -0.2, 0.076, 0.01, true), rp('Couche du bas', -0.2, -0.052, 0.012, true), rp((e.perce ?? 0) > 0.4 ? 'Membrane percée' : 'Membrane', (e.perce ?? 0) > 0.4 ? 0.01 : 0.19, -0.07, 0.012, (e.perce ?? 0) < 0.4)]; if ((e.virus ?? 0) > 0.1 && (e.virus ?? 0) <= 1 && (e.anormal ?? 0) < 0.5 && this.o.virus !== false && !(e.retire ?? 0)) r.push(rp('Virus', 0.03, (e.virus ?? 0) > 0.8 ? -0.035 : 0.08, 0.03)); if ((e.anormal ?? 0) > 0.15 && (e.retire ?? 0) < 0.4) r.push(rp('Cellules anormales', 0.01, 0.01 + 0.03 * (e.anormal ?? 0), 0.02)); if ((e.defense ?? 0) > 0.6) r.push(rp('Globules blancs', 0.1, -0.09, 0.05)); return r }
}

export interface EtatSynapse { /** messager libéré, 1 normal */ libere?: number; /** récepteurs présents, 1 normal */ recepteurs?: number; /** récepteurs occupés par un médicament */ bloque?: number; /** pompes de recapture bloquées */ recapture?: number; signal?: number; t?: number }
/** Synapse agrandie : un neurone libère un messager, l'autre le reçoit. */
export class Synapse {
  private H; private B; private V; private D; private R; private Po; private M; private Ax; private j: number[][]; e: EtatSynapse = {}
  constructor(S: Schema, private o: { col?: string; nom?: string } = {}) {
    const h = hasard(23); this.j = Array.from({ length: 150 }, () => [h(), h(), h(), h()]); this.H = S.nappe(70, 20, '#C9BCE8'); this.B = S.nappe(70, 20, '#F2C9B4'); this.Ax = S.cables(1, 30, 16); this.V = S.nuage(16, 0.0165, undefined, 0.55); for (let i = 0; i < 16; i++) this.V.teinter(i, '#F3EAFB'); this.D = S.nuage(150, 0.0052)
    const y = new THREE.TorusGeometry(0.62, 0.3, 10, 20, Math.PI); y.rotateZ(Math.PI); this.R = S.nuage(13, 0.0155, y); this.M = S.nuage(13, 0.0082, new THREE.OctahedronGeometry(1)); for (let i = 0; i < 13; i++) this.M.teinter(i, '#2F9E6E'); this.Po = S.nuage(4, 0.0135, new THREE.CapsuleGeometry(0.55, 1.1, 5, 12))
    this.H.poser((u, v) => { const a = (v - 0.5) * Math.PI, X = -0.21 + 0.42 * u, k = Math.sqrt(Math.max(0, 1 - ((X / 0.21) ** 2) ** 2)); return P(X, 0.036 + 0.1 * k * (0.5 + 0.5 * Math.sin(a)) - 0.004, -0.01 - 0.05 * Math.cos(a) * k) }, (_u, v) => melCol('#B7A6E0', '#D9CEF2', v)); this.B.poser((u, v) => { const X = -0.27 + 0.54 * u, a = (v - 0.5) * Math.PI; return P(X, -0.052 - 0.055 * (0.5 - 0.5 * Math.sin(a)) + 0.004 * Math.cos(X * 60) * (v > 0.9 ? 1 : 0), -0.01 - 0.05 * Math.cos(a)) }, (_u, v) => melCol('#E6A88E', '#F6D6C6', v)); this.Ax.poser(0, Array.from({ length: 31 }, (_, i) => P(0.02 * Math.sin(i * 0.2), 0.12 + 0.005 * i, -0.02)), (s) => 0.034 - 0.006 * s, '#C3B3E8'); this.Ax.fini()
  }
  poser(x: EtatSynapse) {
    this.e = x; const e = { libere: 1, recepteurs: 1, bloque: 0, recapture: 0, signal: 1, t: 0, ...x }, col = this.o.col ?? '#E8843C', nv = 0.3 + 0.35 * e.libere
    for (let i = 0; i < 16; i++) { const q = this.j[i], w = (e.t * 0.16 * nv + q[0]) % 1, X = -0.13 + 0.26 * q[1]; this.V.poser(i, P(X, 0.105 - 0.058 * w, 0.012 + 0.012 * q[2]), w > 0.93 ? (1 - w) / 0.07 : Math.min(1, w * 8)) } this.V.fini()
    for (let i = 0; i < 150; i++) { const q = this.j[i], v = (e.t * (0.2 + 0.1 * q[3]) + q[0]) % 1, on = i / 150 < 0.33 * e.libere + 0.34 * e.recapture, X = -0.15 + 0.3 * q[1], re = q[2] > 0.55 && e.recapture < 0.5, y = v < 0.6 ? 0.03 - 0.07 * (v / 0.6) : re ? -0.04 + 0.075 * ((v - 0.6) / 0.4) : -0.04 + 0.006 * Math.sin(e.t * 3 + i), X2 = v < 0.6 || !re ? X + 0.02 * Math.sin(e.t + i) * v : X + ((X > 0 ? 0.17 : -0.17) - X) * ((v - 0.6) / 0.4); this.D.teinter(i, col); this.D.poser(i, P(X2, y, 0.022 + 0.008 * q[3]), on ? Math.min(1, v * 10, (1 - v) * 10) : 0) } this.D.fini()
    for (let i = 0; i < 13; i++) { const s = ((i * 5) % 13) / 13, k = 1 - lis(e.recepteurs - 0.06, e.recepteurs + 0.02, s), X = -0.168 + 0.028 * i, b = s < e.bloque; this.R.teinter(i, k > 0.5 ? '#3D6FC9' : '#B9BFCC'); this.R.poser(i, P(X, -0.047 - 0.03 * (1 - k), 0.012), 0.35 + 0.65 * k); this.M.poser(i, P(X, -0.045, 0.02), b ? k : 0) } this.R.fini(); this.M.fini()
    for (let i = 0; i < 4; i++) { const X = [-0.176, -0.158, 0.158, 0.176][i]; this.Po.teinter(i, e.recapture > 0.5 ? '#2F9E6E' : '#8E9BB8'); this.Po.poser(i, P(X, 0.052, 0.014), 1) } this.Po.fini(); const f = e.signal * (0.5 + 0.5 * Math.sin(e.t * 6)); this.B.obj.visible = true; void f
  }
  reperes(): Repere[] { const e = this.e; return [rp(this.o.nom ?? 'Messager', 0.02, -0.004, 0.03), rp('Neurone qui envoie', -0.12, 0.12, 0.03, true), rp('Neurone qui reçoit', -0.17, -0.09, 0.03, true), rp((e.recepteurs ?? 1) < 0.7 ? 'Récepteurs moins nombreux' : 'Récepteur', 0.084, -0.052, 0.02), ...((e.bloque ?? 0) > 0.3 ? [rp('Médicament', -0.03, -0.045, 0.03)] : []), ...((e.recapture ?? 0) > 0.5 ? [rp('Recapture bloquée', 0.17, 0.055, 0.03)] : [])] }
}

/** Boucle qui s'entretient : des étapes en rond, une flèche qui tourne, et le maillon que le soin coupe. */
export const cercle = (noms: string[], f: (u: number) => { /** nombre d'étapes déjà apparues */ n: number; vitesse?: number; /** maillon coupé (indice) et ouverture 0 à 1 */ coupe?: [number, number]; fort?: number; calme?: number }, cols: string[] = ['#E8743C', '#D8403C', '#8B5CF6', '#3D6FC9', '#2F9E6E', '#D9A520']) => (S: Schema): Plan => vueMicro(S, (S) => {
  const N = noms.length, R = 0.122, an = (i: number) => Math.PI / 2 - (i / N) * 6.2832, pt = (a: number, r = R): V3 => P(0.012 + r * Math.cos(a), r * Math.sin(a) * 0.94, 0), B = S.nuage(N, 1, new THREE.SphereGeometry(1, 36, 24)), A = S.cables(N, 30, 9), T = S.nuage(N, 0.012, new THREE.ConeGeometry(0.85, 1.7, 20)), M = S.nuage(18, 1); for (let i = 0; i < 18; i++) M.teinter(i, '#4B49D6'); let ph = 0, t0 = -1
  return { poser(u, t) { const e = f(u), dt = t0 < 0 ? 0 : Math.min(0.1, Math.max(0, t - t0)); t0 = t; ph += dt * 0.16 * (e.vitesse ?? 1); const ca = e.calme ?? 0
    for (let i = 0; i < N; i++) { const k = lis(i, i + 0.8, e.n), p = pt(an(i)), act = Math.max(0, 1 - Math.abs((((ph * N - i) % N) + N * 1.5) % N - N / 2) * 1.6), r = (0.0225 + 0.005 * act * (e.fort ?? 1)) * k; B.teinter(i, melCol(cols[i % cols.length], '#B8C0CF', 0.75 * ca)); B.poser(i, p, r)
      const c = e.coupe && e.coupe[0] === i ? e.coupe[1] : 0, kl = lis(i + 0.5, i + 1, e.n), a0 = an(i) - 0.27, a1 = an(i + 1) + 0.33, L = Array.from({ length: 31 }, (_, j) => pt(a0 + (a1 - a0) * (j / 30) * kl)); if (kl < 0.02) A.cacher(i); else A.poser(i, L, (s) => 0.0042 * (1 - c * Math.max(0, 1 - Math.abs(s - 0.5) / 0.26) ** 0.3), c > 0.5 ? '#C9CED8' : '#9AA3B8'); const q = L[30]; T.teinter(i, c > 0.5 ? '#C9CED8' : '#9AA3B8'); T.poser(i, q, kl > 0.9 ? 1 - 0.4 * c : 0, tourneZ(a1 - Math.PI)) } B.fini(); A.fini(); T.fini()
    const cut = e.coupe && e.coupe[1] > 0.5 ? e.coupe[0] : -1; for (let i = 0; i < 18; i++) { const s = ((((ph - i * 0.0085) % 1) + 1) % 1), a = Math.PI / 2 - s * 6.2832, au = Math.floor(s * N), stop = cut >= 0 && au === cut && s * N - au > 0.35; M.poser(i, pt(a, R + 0.0), e.n < N - 0.5 || stop ? 0 : 0.0078 * (1 - i / 18) * (1 - 0.7 * ca)) } M.fini() },
  reperes: (u) => { const e = f(u), r: Repere[] = noms.flatMap((n, i) => { if (e.n < i + 0.6) return []; const a = an(i), x = Math.cos(a); return [{ t: n, p: pt(a, R + (Math.abs(x) < 0.4 ? 0.04 : 0.028)), fixe: true, pose: false }] }); if (e.coupe && e.coupe[1] > 0.6) r.push({ t: 'La boucle est coupée', p: pt((an(e.coupe[0]) + an(e.coupe[0] + 1)) / 2, R * 0.72), fixe: true }); return r } }
})

/** Réseau de zones reliées : la force des liens change. */
export const reseau = (noms: [string, number, number][], liens: [number, number][], f: (u: number, t: number) => { force: number[]; actif: number[]; col?: string[] }, extra?: (u: number) => Repere[]) => (S: Schema): Plan => vueMicro(S, (S) => {
  const n = noms.length, B = S.nuage(n, 1, new THREE.SphereGeometry(1, 32, 22)), h = hasard(5), A = S.cables(liens.length * 3, 24, 7), G = S.nuage(liens.length * 7, 0.0055), sat = S.nuage(n * 14, 0.0052), js = Array.from({ length: n * 14 }, () => [h(), h(), h()]), arc = (l: [number, number], k: number, s: number): V3 => { const [, x0, y0] = noms[l[0]], [, x1, y1] = noms[l[1]], dx = x1 - x0, dy = y1 - y0, b = (0.12 + 0.05 * (k - 1)) * Math.sin(s * Math.PI); return P(x0 + dx * s - dy * b, y0 + dy * s + dx * b, 0.02 * Math.sin(s * Math.PI) * (k - 1)) }
  return { poser(u, t) { const e = f(u, t); for (let i = 0; i < n; i++) { const a = e.actif[i], c = e.col?.[i] ?? '#4B49D6'; B.teinter(i, melCol('#C6CCDA', c, Math.min(1, a))); B.poser(i, P(noms[i][1], noms[i][2], 0), 0.021 + 0.006 * a * (0.8 + 0.2 * Math.sin(t * 5 + i))); for (let k = 0; k < 14; k++) { const q = js[i * 14 + k], an = q[0] * 6.28 + t * 0.12, r = 0.028 + 0.017 * q[1]; sat.teinter(i * 14 + k, melCol('#D5DAE4', c, 0.75 * Math.min(1, a))); sat.poser(i * 14 + k, P(noms[i][1] + r * Math.cos(an), noms[i][2] + r * Math.sin(an), (q[2] - 0.5) * 0.03), 0.6 + 0.5 * a) } } B.fini(); sat.fini()
    liens.forEach((l, i) => { const w = e.force[i]; for (let k = 0; k < 3; k++) { const on = w * 3 - k; if (on < 0.05) { A.cacher(i * 3 + k); continue } A.poser(i * 3 + k, Array.from({ length: 25 }, (_, s) => arc(l, k, s / 24)), 0.0009 + 0.0022 * Math.min(1, on), melCol('#D5DAE4', '#8E9BC9', Math.min(1, w))) } for (let k = 0; k < 7; k++) { const s = (t * 0.35 + k / 7 + i * 0.13) % 1; G.teinter(i * 7 + k, '#E8843C'); G.poser(i * 7 + k, arc(l, 1, s), k / 7 < w ? Math.min(1, s * 8, (1 - s) * 8) : 0) } }); A.fini(); G.fini() },
  reperes: (u) => [...noms.map(([t, x, y]) => rp(t, x, y + (y < -0.02 ? -0.04 : 0.04), 0.01)), ...(extra?.(u) ?? [])] }
})

/** Courbes qui racontent une évolution, avec le nom des axes et des repères horizontaux. */
export const courbes = (series: (Serie & { /** apparition */ des?: number })[], o: { x: string; y: string; seuils?: [number, string, string][]; zones?: [number, number, string][]; notes?: (u: number) => [string, number, number][]; pos?: Fu; l?: number; h?: number }) => (S: Schema): Plan => vueMicro(S, (S) => {
  const x0 = -0.2, y0 = -0.11, l = o.l ?? 0.44, h = o.h ?? 0.215, z = S; for (const [a, b, c] of o.zones ?? []) z.boite(P(x0 + (l * (a + b)) / 2, y0 + h / 2, -0.006), [l * (b - a), h, 0.001], c, 0.42); for (const [v, , c] of o.seuils ?? []) z.boite(P(x0 + l / 2, y0 + h * v, -0.002), [l, 0.0013, 0.0013], c)
  const g = new Graphe(S, x0, y0, l, h, series), pos = o.pos ?? ((u: number) => u); let v = 0
  return { poser(u) { v = pos(u); g.image(v); g.devoiler(series.map((s) => (u >= (s.des ?? 0) ? Math.max(0.004, v) : 0))) }, reperes: (u) => [{ t: o.y, p: P(x0 - 0.004, y0 + h + 0.024, 0), fixe: true, pose: true }, { t: o.x, p: P(x0 + l * 0.93, y0 - 0.02, 0), fixe: true, pose: true }, ...(o.seuils ?? []).map(([s, t]) => ({ t, p: P(x0 + l * 0.985, y0 + h * s, 0), fixe: true, doux: true })), ...series.filter((s) => s.nom && u >= (s.des ?? 0) && v >= Math.min(0.98, s.a ?? 0.9) - 0.02).map((s) => ({ t: s.nom, p: g.p(s, s.a ?? 0.9), fixe: true })), ...(o.notes?.(u) ?? []).map(([t, x, y]) => ({ t, p: P(x0 + l * x, y0 + h * y, 0), fixe: true }))] }
})
/** Courbe douce passant par des points donnés. */
export const par = (L: [number, number][]) => (x: number) => { let i = 0; while (i < L.length - 2 && x > L[i + 1][0]) i++; const [a, b] = [L[i], L[i + 1]], s = Math.min(1, Math.max(0, (x - a[0]) / (b[0] - a[0] || 1))), k = s * s * (3 - 2 * s); return a[1] + (b[1] - a[1]) * k }
export type { V }
