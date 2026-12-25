/** Cinématique du squelette : angles articulaires -> position de chaque segment osseux rigide.
 *  Repère du modèle : x vers la gauche du sujet, y vers le haut, z vers l'avant ; mètres et degrés.
 *  Une pose est un simple dictionnaire d'angles : « genou » vaut pour les deux côtés, « genou.d » pour le droit. */
import type { V3 } from '@/data/atlas'
import { add, axe, borne, cross, dot, entre, ID, len, lisse, mul, perp, qi, qm, qn, qr, RAD, repere, sub, torsion, unit, type Q } from './quat'
export type Pose = Record<string, number>
export type Cote = 'd' | 'g'
interface Lien { p: string | null; c: V3; flex?: V3; axe?: V3; long?: V3; paume?: V3; apex?: V3; tuberosite?: V3; base?: V3; bout?: V3; r?: number; /** flexion du genou, rotation, déplacement */ voie?: number[][]; arc?: number[]; /** relais du quadriceps : hauteur au-dessus de la rotule, part de sa course */ h?: number; f?: number; /** relais tendu entre deux os : os de départ et d'arrivée, points de repos */ ra?: string; rb?: string; pa?: V3; pb?: V3 }
export interface Donnees { /** champs de distance des os (texture 3D) : dimensions, puis origine, taille et place de chaque bloc */ o?: { n: V3; s: Record<string, number[]> }; ordre: string[]; j: Lien[]; m: Record<string, [number, (number | [number, number])[][]]> }
/** Objectif d'une main ou d'un pied : point tenu, orientation globale, direction du coude ou du genou. */
type Vif<T> = T | (() => T)
const lu = <T,>(x: Vif<T>): T => (typeof x === 'function' ? (x as () => T)() : x)
export interface Cible { p: Vif<V3>; q?: Vif<Q>; pole: Vif<V3>; point?: V3 }
interface CibleLue { p: V3; q?: Q; pole: V3; point?: V3 }
const lire = (c: Cible): CibleLue => ({ p: lu(c.p), q: c.q ? lu(c.q) : undefined, pole: lu(c.pole), point: c.point })
export interface Objectifs { pied?: Partial<Record<Cote, Cible>>; main?: Partial<Record<Cote, Cible>>; ancre?: { seg: string; p: V3; monde: V3; axes?: string }; equilibre?: { z: number; charge?: { p: () => V3; m: number } } }
const X: V3 = [1, 0, 0], Y: V3 = [0, 1, 0], Z: V3 = [0, 0, 1], BAS: V3 = [0, -1, 0]
/** Part de chaque étage vertébral dans le mouvement total (valeurs de White et Panjabi, normalisées). */
const ETAGES = {
  lombaire: { seg: ['l5', 'l4', 'l3', 'l2', 'l1'], flex: [17, 16, 15, 14, 12], incl: [3, 6, 8, 6, 6], rot: [1, 2, 2, 2, 2] },
  dos: { seg: ['t12', 't11', 't10', 't9', 't8', 't7', 't6', 't5', 't4', 't3', 't2', 't1'], flex: [12, 12, 9, 6, 6, 6, 5, 4, 4, 4, 4, 4], incl: [8, 9, 7, 6, 6, 6, 6, 6, 6, 6, 6, 5], rot: [2, 2, 2, 4, 6, 7, 7, 8, 8, 8, 8, 9] },
  /** Moitiés du dos : courbures en S. */
  dosbas: { seg: ['t12', 't11', 't10', 't9', 't8', 't7', 't6', 't5'], flex: [12, 12, 9, 6, 6, 6, 5, 4], incl: [1, 1, 1, 1, 1, 1, 1, 1], rot: [1, 1, 1, 1, 1, 1, 1, 1] },
  doshaut: { seg: ['t4', 't3', 't2', 't1'], flex: [1, 1, 1, 1], incl: [1, 1, 1, 1], rot: [1, 1, 1, 1] },
  cou: { seg: ['c7', 'c6', 'c5', 'c4', 'c3', 'c2', 'c1', 'tete'], flex: [9, 17, 20, 20, 15, 10, 20, 25], incl: [4, 7, 8, 11, 11, 10, 5, 5], rot: [2, 6, 7, 7, 7, 3, 40, 5] },
} as const
/** Masses relatives des segments (de Leva 1996, homme) et points représentatifs. */
const MASSES: [string, number, V3][] = [['tete', 6.94, [0, 1.62, 0.0]], ['t6', 15.96, [0, 1.3, 0.0]], ['l2', 16.33, [0, 1.1, 0.03]], ['bassin', 11.17, [0, 0.92, 0.01]]]
const MEMBRES: [string, number, number, string][] = [['humerus', 2.71, 0.58, 'ulna'], ['ulna', 1.62, 0.46, 'carpe'], ['carpe', 0.61, 1, 'ph31'], ['femur', 14.16, 0.41, 'tibia'], ['tibia', 4.33, 0.45, 'talus'], ['pied', 1.37, 0.5, 'ort11']]
export const RYTHME = (e: number) => (e < 30 ? e * 0.1 : 3 + (e - 30) * 0.38)
export class Squelette {
  n: number; ix = new Map<string, number>(); par: Int16Array; centre: V3[]; q: Q[]; t: V3[]; P: Pose = {}; private L = new Map<string, Q>(); private dt = new Map<string, V3>()
  /** Position au repos du point p de l'espace, porté par le segment dont l'articulation est la plus proche. */
  versRepos(p: V3): V3 { let k = 0, m = 1e9; for (let i = 0; i < this.n; i++) { if (this.d.j[i].ra || this.d.j[i].h !== undefined) continue; const c = add(qr(this.q[i], this.d.j[i].c), this.t[i]), e = len(sub(p, c)); if (e < m) { m = e; k = i } } return qr(qi(this.q[k]), sub(p, this.t[k])) }
  private epaules: [number, number[]][] | null = null
  /** Ouverture de chaque segment (0 au repos, 1 articulation très pliée) : éclaire les plis et écarte les tissus des os. */
  ouverture(o = new Float32Array(this.n)): Float32Array {
    const { q, par } = this; o.fill(0); this.epaules ??= ['r', 'l'].map((s) => [this.ix.get(`humerus-${s}`)!, ['scapula', 'clavicule', ...[2, 3, 4, 5, 6, 7, 8].map((i) => `cote${i}`)].map((k) => this.ix.get(`${k}-${s}`)!)])
    for (let i = 1; i < this.n; i++) { const a = q[i], b = q[par[i]], x = lisse((Math.acos(Math.min(1, Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]))) * 2 - 0.15) / 1.1); if (x > o[i]) o[i] = x; if (x > o[par[i]]) o[par[i]] = x }
    for (const [h, l] of this.epaules) for (const k of l) o[k] = Math.max(o[k], o[h])
    return o
  }
  private cordes: { i: number; a: number; b: number; u: V3 }[] = []; private j: Record<string, Lien> = {}; bras0: { e: number; plan: number; s: Q }; coude0: number; rot: { seg: number; c: V3 }[] = []
  constructor(public d: Donnees) {
    this.n = d.ordre.length; d.ordre.forEach((k, i) => { this.ix.set(k, i); this.j[k] = d.j[i] }); this.par = new Int16Array(d.ordre.map((_, i) => (d.j[i].p ? this.ix.get(d.j[i].p!)! : -1))); this.centre = d.j.map((x) => x.c)
    this.cordes = d.j.flatMap((l, i) => (l.ra ? [{ i, a: this.ix.get(l.ra)!, b: this.ix.get(l.rb!)!, u: unit(sub(l.pb!, l.pa!)) }] : []))
    this.q = d.ordre.map(() => ID); this.t = d.ordre.map(() => [0, 0, 0] as V3)
    // les parts sont arrondies au centième dans le fichier : sans remise à 1, déplacer tout le corps allongerait les muscles
    for (const [, pts] of Object.values(d.m)) for (const x of pts) { const w = x.slice(3) as [number, number][], k = w.reduce((n, e) => n + e[1], 0); if (k > 0 && Math.abs(k - 1) > 1e-9) for (const e of w) e[1] /= k }
    const v = unit(sub(this.c('ulna-r'), this.c('humerus-r'))); this.bras0 = { e: Math.acos(-v[1]) / RAD, plan: Math.atan2(v[2], -v[0]) / RAD, s: entre(BAS, v) }; const w = unit(sub(this.c('carpe-r'), this.c('ulna-r'))); this.coude0 = Math.acos(dot(v, w)) / RAD
  }
  c(k: string): V3 { return this.centre[this.ix.get(k)!] }
  lien(k: string) { return this.j[k] }
  /** Axe exprimé côté droit, transposé au côté demandé. */
  private ax(k: string, champ: 'flex' | 'axe' | 'long' | 'paume', s: Cote): V3 { const a = this.j[`${k}-r`][champ] as V3; return s === 'd' ? a : [a[0], -a[1], -a[2]] }
  private cotee(a: V3, s: Cote): V3 { return s === 'd' ? a : [a[0], -a[1], -a[2]] }
  val(k: string, s?: Cote, def = 0) { return (s ? this.P[`${k}.${s}`] : undefined) ?? this.P[k] ?? def }
  private loc(k: string, q: Q) { this.L.set(k, q) }
  /** Angles -> rotations locales. */
  private locales(P: Pose) {
    this.P = P; this.L.clear(); this.dt.clear(); const v = (k: string) => P[k] ?? 0
    this.loc('bassin', qm(axe(Y, v('racine.lacet')), qm(axe(X, v('racine.tangage')), axe(Z, v('racine.roulis')))))
    for (const [nom, e] of Object.entries(ETAGES)) { const f = v(`${nom}.flex`), i = v(`${nom}.incl`), r = v(`${nom}.rot`); if (!f && !i && !r) continue; const sf = (e.flex as readonly number[]).reduce((a, b) => a + b), si = (e.incl as readonly number[]).reduce((a, b) => a + b), sr = (e.rot as readonly number[]).reduce((a, b) => a + b); e.seg.forEach((k, n) => this.loc(k, qm(axe(Y, (r * e.rot[n]) / sr), qm(axe(Z, (i * e.incl[n]) / si), axe(X, (f * e.flex[n]) / sf))))) }
    const hoche = v('tete.flex'); if (hoche) { this.loc('tete', qm(this.L.get('tete') ?? ID, axe(X, hoche * 0.65))); this.loc('c1', qm(this.L.get('c1') ?? ID, axe(X, hoche * 0.35))) }
    const m = v('machoire'); if (m) { this.loc('mandibule', axe(X, m)); this.dt.set('mandibule', [v('machoire.lat') * 0.001, -0.004 * lisse(m / 25), 0.011 * lisse(m / 32)]); this.dt.set('larynx', [0, -0.004 * lisse(m / 30), 0]) }
    for (const s of ['d', 'g'] as Cote[]) { this.bras(s); this.jambe(s) }
    const r = v('respiration'); if (r) this.respirer(r)
  }
  private bras(s: Cote) {
    const S = s === 'd' ? 'r' : 'l', E = this.val('epaule.elev', s, this.bras0.e), plan = this.val('epaule.plan', s, this.bras0.plan), rot = this.val('epaule.rot', s), U = Math.max(0, RYTHME(E) - RYTHME(this.bras0.e)) + this.val('scapula.sonnette', s), pro = this.val('scapula.pro', s) + (plan > 90 ? (plan - 90) * 0.12 : 0) * lisse(E / 60), el = this.val('scapula.elev', s)
    const ret = Math.max(0, -pro) // coefficients cherchés par scripts/rig/ajuster_epaule.py : la scapula glisse sur les côtes sans y entrer
    const cl = qm(axe(this.cotee(Y, s), pro * 0.665 - U * 0.189), qm(axe(this.cotee([0, 0, -1], s), el + U * 0.275 + ret * 0.127 + Math.max(0, pro) * 0.017), axe(this.cotee([-1, 0, 0], s), U * 0.336))), sc = qm(axe(this.cotee(Y, s), pro * 0.69 + U * 0.114), qm(axe(this.cotee([-0.5, 0, -0.866], s), U + el * 0.106 - ret * 0.021), axe(this.cotee([-0.866, 0, 0.5], s), U * 0.173 - pro * 0.014)))
    if (U || pro || el) { this.loc(`clavicule-${S}`, cl); this.loc(`scapula-${S}`, qm(qi(cl), sc)) }
    const h = this.humerus(plan, E, rot, s); this.loc(`humerus-${S}`, qm(qi(sc), h))
    const co = this.val('coude', s, this.coude0) - this.coude0, pr = this.val('prono', s); if (co) this.loc(`ulna-${S}`, axe(this.ax('ulna', 'flex', s), co)); if (pr) this.loc(`radius-${S}`, axe(this.ax('radius', 'axe', s), -pr))
    const pf = this.val('poignet.flex', s), pd = this.val('poignet.dev', s); if (pf || pd) this.poignet(qm(axe(this.ax('carpe', 'paume', s), -pd), axe(this.ax('carpe', 'flex', s), pf)), S)
    const f = this.val('doigts', s), ec = this.val('doigts.ecart', s), po = this.val('pouce', s), op = this.val('pouce.opp', s)
    for (let i = 2; i <= 5; i++) { const fi = this.val(`doigt${i}`, s, f) / 100, a = [0, 78, 95, 60]; if (fi || ec) for (let k = 1; k <= 3; k++) { let q = axe(this.ax(`ph${i}${k}`, 'flex', s), a[k] * fi); if (k === 1) q = qm(axe(this.ax('carpe', 'paume', s), (3 - i) * -8 * (ec / 100) * (1 - Math.max(0, fi))), q); this.loc(`ph${i}${k}-${S}`, q) } if (fi > 0.15 && i > 3) this.loc(`mc${i}-${S}`, axe(this.ax(`mc${i}`, 'flex', s), (i - 3) * 7 * fi)) }
    if (po || op) { const g = this.ax('carpe', 'long', s), pa = this.ax('carpe', 'paume', s), ab = unit(cross(pa, g)); void ab; this.loc(`mc1-${S}`, qm(axe(g, 38 * (op / 100) * -1), qm(axe(this.ax('carpe', 'flex', s), 22 * (op / 100)), axe(this.ax('mc1', 'flex', s), 12 * (po / 100))))); this.loc(`ph11-${S}`, axe(this.ax('ph11', 'flex', s), 38 * (Math.max(po, op * 0.6) / 100))); this.loc(`ph12-${S}`, axe(this.ax('ph12', 'flex', s), 55 * (Math.max(po, op * 0.35) / 100))) }
  }
  /** Orientation de l'humérus par rapport au thorax : plan d'élévation (0 frontal, 90 sagittal), élévation, rotation interne. */
  humerus(plan: number, e: number, rot: number, s: Cote): Q { const f = plan * RAD, a: V3 = [-Math.sin(f), 0, -Math.cos(f)], s0 = s === 'd' ? this.bras0.s : ([this.bras0.s[0], -this.bras0.s[1], -this.bras0.s[2], this.bras0.s[3]] as Q); return qm(axe(this.cotee(a, s), e), qm(axe(this.cotee(Y, s), rot), qi(s0))) }
  private jambe(s: Cote) {
    const S = s === 'd' ? 'r' : 'l', f = this.val('hanche.flex', s), a = this.val('hanche.abd', s), r = this.val('hanche.rot', s), g = this.val('genou', s)
    if (f || a || r) this.loc(`femur-${S}`, qm(axe(X, -f), qm(axe(this.cotee([0, 0, -1], s), a), axe(this.cotee(Y, s), r))))
    if (g) { this.loc(`tibia-${S}`, this.rotGenou(g, s, this.val('genou.rot', s))); this.rotule(g, s) }
    const c = this.val('cheville', s), i = this.val('sousTalaire', s), o = this.val('orteils', s); if (c || i) this.cheville(c, axe(this.ax('pied', 'axe', s), i), s)
    if (o) for (let n = 1; n <= 5; n++) { const p = o > 0 ? 0.55 : 1; this.loc(`ort${n}1-${S}`, axe(this.ax(`ort${n}1`, 'flex', s), o * p)); this.loc(`ort${n}2-${S}`, axe(this.ax(`ort${n}2`, 'flex', s), o > 0 ? o * 0.9 : o * 0.12)) }
  }
  /** Les deux rangées du carpe se partagent le mouvement du poignet (environ 60 % et 40 %). */
  private poignet(q: Q, S: string) { const k = 0.6, m = qn([q[0] * k, q[1] * k, q[2] * k, q[3] * k + (q[3] < 0 ? k - 1 : 1 - k)]); this.loc(`rangee-${S}`, m); this.loc(`carpe-${S}`, qm(qi(m), q)) }
  /** La cheville fait la flexion ; au-delà de 24° vers le haut, le milieu du pied en prend une part. */
  private cheville(c: number, reste: Q, s: Cote) { const S = s === 'd' ? 'r' : 'l', a = this.ax('talus', 'flex', s), t = c > 24 ? 24 + (c - 24) * 0.35 : c; this.loc(`talus-${S}`, axe(a, t)); this.loc(`pied-${S}`, t === c ? reste : qm(axe(a, c - t), reste)) }
  /** Flexion du genou accompagnée de la rotation interne du tibia (jusqu'à 14° environ dans les 40 premiers degrés). */
  private rotGenou(g: number, s: Cote, r = 0): Q { return qm(axe(this.ax('tibia', 'flex', s), g), axe(this.cotee(Y, s), r + 14 * lisse(g / 60))) }
  /** Rotule : trajectoire calculée d'avance (scripts/rig/ajuster_rotule.py), posée sur la trochlée, ligament patellaire de longueur constante. */
  private rotule(g: number, s: Cote) {
    const { voie: v, arc } = this.j['patella-r'], S = s === 'd' ? 'r' : 'l', flex = this.ax('tibia', 'flex', s), en = (x: number): [Q, V3] => { const i = Math.min(Math.floor(x), v!.length - 2), k = x - i, m = (n: number) => v![i][n] + (v![i + 1][n] - v![i][n]) * k; return [axe(flex, m(1)), [s === 'd' ? m(2) : -m(2), m(3), m(4)]] }
    const x = borne(g, 0, 155.9) / 6, [q, d] = en(x); this.loc(`patella-${S}`, g < 0 ? axe(flex, g * 0.6) : q); this.dt.set(`patella-${S}`, d); if (!arc) return
    // le tendon du quadriceps suit le même chemin que la rotule, en retard de sa hauteur au-dessus d'elle
    const n = Math.floor(x), L = arc[n] + (arc[n + 1] - arc[n]) * (x - n), e0 = this.j['quad1-r'].axe!, e: V3 = s === 'd' ? e0 : [-e0[0], e0[1], e0[2]]
    for (let r = 1; r <= 8; r++) { const { h, f } = this.j[`quad${r}-r`], c = f! * L; if (c <= h!) { this.loc(`quad${r}-${S}`, ID); this.dt.set(`quad${r}-${S}`, mul(e, -c)); continue } let i = 0; while (i < arc.length - 2 && arc[i + 1] < c - h!) i++; const [p, t] = en(i + (c - h! - arc[i]) / (arc[i + 1] - arc[i] || 1)); this.loc(`quad${r}-${S}`, p); this.dt.set(`quad${r}-${S}`, sub(t, mul(qr(p, e), h!))) }
  }
  /** Mouvement des côtes et du sternum ; r de 0 (expiration) à 100 (inspiration profonde). */
  private respirer(r: number) {
    const k = r / 100, st: V3 = [0, 0.012 * k, 0.014 * k]; this.dt.set('sternum', st)
    for (let i = 1; i <= 12; i++) for (const s of ['d', 'g'] as Cote[]) { const S = s === 'd' ? 'r' : 'l', a = this.ax(`cote${i}`, 'axe', s), amp = i <= 2 ? 3.2 : i <= 7 ? 5.2 : i <= 10 ? 6 : 3, seau = i >= 5 && i <= 10 ? 3.2 : i > 10 ? 1.5 : 1; const lon = qr(axe(a, 1), this.lien(`cote${i}-${S}`).bout!); void lon; const b = this.lien(`cote${i}-${S}`).bout!, c = this.c(`cote${i}-${S}`), monte = cross(a, sub(b, c))[1] > 0 ? 1 : -1; this.loc(`cote${i}-${S}`, qm(axe(this.cotee([0, 0, -1], s), seau * k), axe(a, monte * amp * k))) }
  }
  /** Rotations locales -> transformations globales (à appliquer aux positions de repos). */
  private global(depuis = 0) {
    for (let i = depuis; i < this.n; i++) { const k = this.d.ordre[i]; if (this.d.j[i].ra) continue; const p = this.par[i], l = this.L.get(k), c = this.centre[i], d = this.dt.get(k)
      if (p < 0) { this.q[i] = l ?? ID; const r = qr(this.q[i], c); this.t[i] = [c[0] - r[0] + (this.P['racine.x'] ?? 0), c[1] - r[1] + (this.P['racine.y'] ?? 0), c[2] - r[2] + (this.P['racine.z'] ?? 0)]; continue }
      const Q0 = this.q[p], T0 = this.t[p]; if (!l && !d) { this.q[i] = Q0; this.t[i] = T0; continue }
      const q = l ? qm(Q0, l) : Q0, w = add(qr(Q0, d ? add(c, d) : c), T0); this.q[i] = q; this.t[i] = sub(w, qr(q, c)) }
    for (const { i, a, b, u } of this.cordes) { // relais tendus : sur la droite joignant leurs deux os, orientés comme elle
      const l = this.d.j[i], A = this.q[a], B = this.q[b], pa = add(qr(A, l.pa!), this.t[a]), pb = add(qr(B, l.pb!), this.t[b]), v = unit(sub(pb, pa)), x = l.f!, qa = qm(entre(qr(A, u), v), A), qb = qm(entre(qr(B, u), v), B), s = qa[0] * qb[0] + qa[1] * qb[1] + qa[2] * qb[2] + qa[3] * qb[3] < 0 ? -x : x, q = qn([qa[0] * (1 - x) + qb[0] * s, qa[1] * (1 - x) + qb[1] * s, qa[2] * (1 - x) + qb[2] * s, qa[3] * (1 - x) + qb[3] * s]); this.q[i] = q; this.t[i] = sub(add(mul(pa, 1 - x), mul(pb, x)), qr(q, l.c)) }
  }
  /** Les objectifs (mains, pieds) se calculent une fois le corps placé : ils peuvent dépendre de la position du tronc. */
  poser(P: Pose, cible?: Objectifs | ((sq: Squelette) => Objectifs)) {
    this.locales({ ...P }); this.global(); const o = typeof cible === 'function' ? cible(this) : cible; if (!o) return
    const passe = () => { if (o.ancre) { const a = o.ancre, w = this.point(a.seg, a.p), ax = a.axes ?? 'xyz'; ['x', 'y', 'z'].forEach((n, i) => { if (ax.includes(n)) this.P[`racine.${n}`] = (this.P[`racine.${n}`] ?? 0) + a.monde[i] - w[i] }); this.global() } for (const s of ['d', 'g'] as Cote[]) { const c = o.pied?.[s]; if (c) this.ikJambe(s, c) } for (const s of ['d', 'g'] as Cote[]) { const c = o.main?.[s]; if (c) this.ikBras(s, c) } }
    passe(); if (o.equilibre) for (let i = 0; i < 5; i++) { const e = o.equilibre.z - this.gravite(o.equilibre.charge)[2]; if (Math.abs(e) < 0.0015) break; this.P['racine.z'] = (this.P['racine.z'] ?? 0) + e * 1.05; this.global(); passe() }
  }
  /** Position courante d'un point lié à un segment. */
  point(seg: string, p?: V3): V3 { const i = this.ix.get(seg)!; return add(qr(this.q[i], p ?? this.centre[i]), this.t[i]) }
  dir(seg: string, v: V3): V3 { return qr(this.q[this.ix.get(seg)!], v) }
  gravite(charge?: { p: () => V3; m: number }): V3 {
    let m = 0, g: V3 = [0, 0, 0]; const aj = (p: V3, k: number) => { g = add(g, mul(p, k)); m += k }; for (const [s, k, p] of MASSES) aj(this.point(s, p), k)
    for (const S of ['r', 'l']) for (const [a, k, f, b] of MEMBRES) { const x = this.point(`${a}-${S}`), y = this.point(`${b}-${S}`); aj(add(mul(x, 1 - f), mul(y, f)), k) } if (charge) aj(charge.p(), charge.m); return mul(g, 1 / m)
  }
  /** Flexion de la charnière pour atteindre la distance voulue, puis orientation vers la cible et la direction du genou ou du coude. */
  private deuxOs(A0: V3, B0: V3, C: (x: number) => V3, a: V3, min: number, max: number, A: V3, T: V3, pole: V3): [Q, number] {
    const D = len(sub(T, A)), d = (x: number) => len(sub(C(x), A0)); let x0 = min, x1 = max; if (D >= d(x0)) x1 = x0; else if (D <= d(x1)) x0 = x1; else for (let i = 0; i < 26; i++) { const m = (x0 + x1) / 2; if (d(m) > D) x0 = m; else x1 = m }
    const x = (x0 + x1) / 2; void B0; const e1 = unit(sub(C(x), A0)), e2 = perp(cross(e1, a), e1), f1 = unit(sub(T, A)), f2 = perp(pole, f1); return [repere(e1, e2, f1, f2), x]
  }
  private ikJambe(s: Cote, cible: Cible) {
    const o = lire(cible)
    const S = s === 'd' ? 'r' : 'l', H = this.c(`femur-${S}`), K = this.c(`tibia-${S}`), C = this.c(`talus-${S}`), i0 = this.ix.get(`femur-${S}`)!, bas = this.ix.get('bassin')!, qf = o.q ?? ID, pt = o.point ?? C; let T = add(o.p, qr(qf, sub(C, pt))), rt = 0 // rt : rotation du tibia sous le genou fléchi, pour que le pied suive
    for (let n = 0; n < 4; n++) {
      const A = this.point('bassin', H), a = this.ax('tibia', 'flex', s), [q, g] = this.deuxOs(H, K, (x) => add(K, qr(this.rotGenou(x, s, rt), sub(C, K))), a, 0, 150, A, T, o.pole), qt = qm(q, this.rotGenou(g, s, rt)), rel = qm(qi(qt), qf), [ch, reste] = torsion(rel, this.ax('talus', 'flex', s))
      const lo = qm(qi(this.q[bas]), q); this.P[`genou.${s}`] = g; this.P[`cheville.${s}`] = ch; const e = this.hancheDe(lo, s); this.P[`hanche.flex.${s}`] = e[0]; this.P[`hanche.abd.${s}`] = e[1]; this.P[`hanche.rot.${s}`] = e[2]; this.P[`sousTalaire.${s}`] = torsion(reste, this.ax('pied', 'axe', s))[0]
      this.loc(`femur-${S}`, lo); this.loc(`tibia-${S}`, this.rotGenou(g, s, rt)); this.rotule(g, s); this.cheville(ch, reste, s); this.global(i0)
      const r2 = torsion(reste, this.ax('pied', 'axe', s))[1], y = ((2 * Math.atan2(r2[1], r2[3])) / RAD) * (s === 'd' ? 1 : -1), rn = borne(rt + (y > 180 ? y - 360 : y < -180 ? y + 360 : y), -14, 14) * lisse(g / 35), err = sub(o.p, this.point(`pied-${S}`, pt)); if (len(err) < 0.0008 && Math.abs(rn - rt) < 0.7) break; T = add(T, err); rt = rn
    }
  }
  /** Rotation de hanche -> flexion, abduction, rotation interne. */
  hancheDe(q: Q, s: Cote): V3 { const v = qr(q, BAS), k = s === 'd' ? 1 : -1, ab = Math.asin(borne(-v[0] * k, -1, 1)) / RAD, fl = Math.atan2(v[2], -v[1]) / RAD, r = qm(qi(qm(axe(X, -fl), axe(this.cotee([0, 0, -1], s), ab))), q); return [fl, ab, torsion(r, this.cotee(Y, s))[0]] }
  /** Point de saisie au creux de la main, axe de la prise. */
  prise(s: Cote): { p: V3; axe: V3; paume: V3; long: V3 } { const S = s === 'd' ? 'r' : 'l', m = (v: V3): V3 => (s === 'd' ? v : [-v[0], v[1], v[2]]), l = this.j['carpe-r'], t = add(mul(add(this.c(`ph31-${S}`), this.c(`ph41-${S}`)), 0.5), add(mul(m(l.paume!), 0.026), mul(m(l.long!), -0.004))); return { p: t, axe: m(l.flex!), paume: m(l.paume!), long: m(l.long!) } }
  /** Orientation globale de la main : direction des doigts (métacarpiens) et de la paume. */
  main(s: Cote, long: V3, paume: V3): Q { const g = this.prise(s), f1 = unit(long); return repere(g.long, perp(g.paume, g.long), f1, perp(paume, f1)) }
  /** Orientation globale du pied : direction de la pointe et inclinaison (positif : talon levé). */
  pied(s: Cote, ouverture = 0, talon = 0): Q { const l = this.j['pied-r'].long!, a = Math.atan2(l[0], l[2]) / RAD; return qm(axe(this.cotee(Y, s), -ouverture - a), qm(axe(qr(axe(this.cotee(Y, s), a), X), talon), ID)) }
  private ikBras(s: Cote, cible: Cible) {
    const o = lire(cible)
    const S = s === 'd' ? 'r' : 'l', H = this.c(`humerus-${S}`), E = this.c(`ulna-${S}`), W = this.c(`carpe-${S}`), R = this.c(`radius-${S}`), th = this.ix.get('sternum')!, i0 = this.ix.get(`clavicule-${S}`)!, pt = o.point ?? this.prise(s).p, a = this.ax('ulna', 'flex', s), ra = mul(this.ax('radius', 'axe', s), -1)
    let pr = this.val('prono', s), T: V3 | null = null, corr: V3 = [0, 0, 0], qm1 = o.q; const qLibre = !o.q
    for (let n = 0; n < 9; n++) {
      const W1 = add(R, qr(axe(ra, pr), sub(W, R))), qh = o.q ?? this.q[this.ix.get(`carpe-${S}`)!]; T = add(add(o.p, qr(qm1 ?? qh, sub(W, pt))), corr)
      const A = this.point(`scapula-${S}`, H), [q, x] = this.deuxOs(H, E, (g) => add(E, qr(axe(a, g), sub(W1, E))), a, -this.coude0, 150 - this.coude0, A, T, o.pole), qu = qm(q, axe(a, x))
      if (!qLibre) { const [tw] = torsion(qm(qi(qu), qh), ra); pr = borne(tw < -60 ? tw + 360 : tw, -5, 165) }
      const e = this.epauleDe(qm(qi(this.q[th]), q), s); this.P[`epaule.plan.${s}`] = e[0]; this.P[`epaule.elev.${s}`] = e[1]; this.P[`epaule.rot.${s}`] = e[2]; this.P[`coude.${s}`] = x + this.coude0; this.P[`prono.${s}`] = pr; this.bras(s)
      if (!qLibre) { // le poignet reste dans son amplitude : au-delà, c'est l'orientation de la main qui cède
        const av = qm(qu, axe(ra, pr)), fx = this.ax('carpe', 'flex', s), pm = this.ax('carpe', 'paume', s), [f0, r2] = torsion(qm(qi(av), qh), fx), [d0, r3] = torsion(r2, pm), f = borne(f0, -88, 78), d = borne(d0, -31, 34), l = qm(axe(fx, f), qm(axe(pm, d), r3))
        this.poignet(l, S); qm1 = qm(av, l); this.P[`poignet.flex.${s}`] = f; this.P[`poignet.dev.${s}`] = -d }
      this.global(i0); const err = sub(o.p, this.point(`carpe-${S}`, pt)); if (n > 2 && len(err) < 0.0008) break; if (n > 1) corr = add(corr, mul(err, 0.7))
    }
  }
  /** Orientation de l'humérus par rapport au thorax -> plan, élévation, rotation interne. */
  epauleDe(q: Q, s: Cote): V3 { const s0 = s === 'd' ? this.bras0.s : ([this.bras0.s[0], -this.bras0.s[1], -this.bras0.s[2], this.bras0.s[3]] as Q), h = qm(q, s0), v = qr(h, BAS), k = s === 'd' ? -1 : 1, e = Math.acos(borne(-v[1], -1, 1)) / RAD, plan = e < 0.5 || e > 179.5 ? this.bras0.plan : Math.atan2(v[2], v[0] * k) / RAD, f = plan * RAD, sw = axe(this.cotee([-Math.sin(f), 0, -Math.cos(f)], s), e); return [plan, e, torsion(qm(qi(sw), h), this.cotee(Y, s))[0]] }
}
