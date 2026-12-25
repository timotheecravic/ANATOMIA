/** Socle des blessures et des maladies : une vue « dans le corps », une vue « au microscope », une même chronologie. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Atelier, Cadre, Etape, Montre, Option, Processus, Repere } from '@/engine/physiology/atelier'
import { Halo, Piece, suivre, type OptionsPiece } from '@/engine/physiology/piece'
import { hasard, Schema } from '@/engine/physiology/schema'
import type { Rig } from '@/engine/skeleton/rig'
import { bosse, cadre, lis, melCol, type V } from '../commun'
import { P } from '../schemas'
/** Étapes en clair : « début | nom | texte », une par ligne. */
export const pas = (t: string, cams: Record<number, Cadre> = {}): Etape[] => { const l = t.trim().split('\n').map((x) => x.split('|').map((y) => y.trim())); return l.map(([d, nom, texte], i) => ({ nom, de: +d, a: i < l.length - 1 ? +l[i + 1][0] : 1, texte, ...(cams[i] && { cam: cams[i] }) })) }
export interface Plan { /** remontre les couches de cette vue ; absent : rien à remontrer */ montrer?(o: V): unknown; image(u: number, dt: number, o: V): void; reperes?(u: number, o: V): Repere[]; mesures?(u: number, o: V): [string, string][]; voir?(v: boolean): void }
type Texte = Pick<Processus, 'id' | 'duree' | 'resume' | 'approfondi' | 'etapes' | 'limites' | 'sources'> & Partial<Pick<Processus, 'precision' | 'large' | 'options' | 'legende' | 'structures' | 'vitesse' | 'sain'>>
interface Vues { /** cadrage dans le corps */ vue?: Cadre; corps?(a: Atelier): Promise<Plan> | Plan; micro?(S: Schema, a: Atelier): Plan; vueMicro?: Cadre; largeMicro?: number; camsMicro?: Record<number, Cadre>; nomMicro?: string; nomCorps?: string }
export const VUE_MICRO = cadre(P(0, 0), 0.92, 0.35, 1.32)
/** Rien du modèle n'est montré : place au schéma. */
const vide = (a: Atelier) => a.montrer({ sys: {} })
export function maladie(x: Texte & Vues): Processus {
  const { corps, micro, vueMicro = VUE_MICRO, largeMicro = 1.25, camsMicro, nomMicro = 'Au microscope', nomCorps = 'Dans le corps', vue = vueMicro, ...t } = x, deux = !!corps && !!micro, opts: Option[] = t.options ?? []
  return { nom: '', cat: '', precision: corps ? 'reconstruit' : 'schema', sain: 0, visite: true, ...t, vue, large: corps ? t.large : largeMicro, ...(deux && { vues: [{ id: 'corps', nom: nomCorps, vue, large: t.large, cams: Object.fromEntries(t.etapes.flatMap((e, i) => (e.cam ? [[i, e.cam]] : []))) }, { id: 'micro', nom: nomMicro, vue: vueMicro, large: largeMicro, cams: camsMicro }] }),
    async creer(a) {
      let o: V = { vue: corps ? 'corps' : 'micro', ...Object.fromEntries(opts.map((k) => [k.id, k.v])) }, M: Plan | null = null; const g = new THREE.Group(); a.ajouter(g); const C = corps ? await corps(a) : null
      const actif = () => (o.vue === 'micro' ? M! : C!), poser = async () => { const m = o.vue === 'micro'; if (m) M ??= micro!(new Schema(a, g), a); C?.voir?.(!m); g.visible = m; await (m ? vide(a) : C!.montrer?.(o)) }
      await poser()
      /* revenir en arrière dans le film ne remonte pas le temps des particules : une durée négative les ferait sortir de leur trajet */
      return { image(u, dt) { actif().image(u, Math.abs(dt), o) }, async options(v) { o = { ...o, ...v }; await poser() }, reperes: (u) => actif().reperes?.(u, o) ?? [], mesures: (u) => (C?.mesures ?? M?.mesures)?.(u, o) ?? [] }
    } }
}
/** Corps articulé avec quelques pièces vivantes : elles remplacent la pièce du modèle, au même endroit. */
export class Corps {
  piece: Record<string, Piece> = {}; halos: Halo[] = []; g = new THREE.Group(); S: Schema; t = 0
  private constructor(public a: Atelier, public rig: Rig | null, private montre: (o: V) => Montre, private apres?: (o: V) => void) { this.S = new Schema(a, this.g); a.ajouter(this.g) }
  static async faire(a: Atelier, x: { fixe?: boolean; montre: Montre | ((o: V) => Montre); apres?(o: V): void; vivantes?: Record<string, OptionsPiece>; o?: V }) {
    const rig = x.fixe ? null : await a.articuler(), m = x.montre, c = new Corps(a, rig, typeof m === 'function' ? m : () => m, x.apres), ids = Object.keys(x.vivantes ?? {}); await c.montrer(x.o ?? {}, ids)
    if (ids.length) { await a.m.detailler(ids.map((i) => a.sids(i)[0])); for (const i of ids) { c.piece[i] = new Piece(a, a.sids(i)[0], x.vivantes![i]).relier() } await c.montrer(x.o ?? {}) }
    return c
  }
  /** Les pièces vivantes sont dessinées à part : celles du modèle s'effacent. */
  montrer(o: V, d: string[] = []) { const p = this.a.montrer(this.montre(o)); for (const i of Object.keys(this.piece)) this.a.O.set(this.a.sids(i)[0], 0); for (const i of d) this.a.O.set(this.a.sids(i)[0], 1); this.apres?.(o); void p; return this.a.appliquer() }
  voir(v: boolean) { this.g.visible = v; for (const p of Object.values(this.piece)) p.mesh.visible = v; for (const h of this.halos) h.mesh.visible = v }
  halo(col?: string, dessus?: boolean) { const h = new Halo(this.a, col, dessus); this.halos.push(h); return h }
  sid(i: string) { return this.a.sids(i)[0] }
  /** Os et cartilages dont le centre remplit une condition. */
  os(f: (c: V3) => boolean, ...sauf: string[]) { const n = new Set(this.a.sids(...sauf)); return this.a.systeme('squelette', 'articulations', 'tendons').filter((s) => !n.has(s) && f(this.a.atlas.structures[s].ctr)) }
  ctr(i: string): V3 { return this.a.atlas.structures[this.sid(i)].ctr }
  private bouge = new Map<number, THREE.Matrix4>()
  /** Déplace des pièces entières, en plus du squelette articulé (luxation, fragment d'os, articulation qui bâille). */
  deplacer(ids: (string | number)[], M: THREE.Matrix4 | null) { const l = ids.map((i) => (typeof i === 'number' ? i : this.sid(i))); suivre(this.a, l, M); for (const s of l) if (M) this.bouge.set(s, M); else this.bouge.delete(s) }
  /** Point d'une pièce du modèle, après les mouvements du squelette. */
  pt(i: string, p?: V3): V3 { return this.point(p ?? this.a.atlas.structures[this.sid(i)].ctr, this.sid(i)) }
  point(p: V3, s: number): V3 { const q = this.a.point(p, s), M = this.bouge.get(s); if (!M) return q; const v = new THREE.Vector3(...q).applyMatrix4(M); return [v.x, v.y, v.z] }
  rep(t: string, i: string, doux = false, p?: V3): Repere { return { t, p: this.pt(i, p), fixe: true, doux } }
}
/** Chronologie habituelle d'une lésion qui guérit : geste, rupture, inflammation, comblement, renforcement. */
export const guerison = (u: number) => ({ geste: lis(0.13, 0.3, u) * (1 - lis(0.36, 0.46, u)), choc: bosse(0.24, 0.42, u), rupt: lis(0.27, 0.35, u), infl: lis(0.3, 0.45, u) * (1 - lis(0.62, 0.86, u)), sang: lis(0.3, 0.5, u) * (1 - lis(0.56, 0.76, u)), comble: lis(0.6, 0.76, u), renfort: lis(0.8, 0.98, u) })
/** Ligament ou tendon dessiné fibre à fibre entre deux os : il suit les mouvements, s'effiloche, se rompt et cicatrise. */
export class Ruban {
  private K; private f: { a: V3; b: V3; k: number; w: number; c: number; q: number }[]; private S0 = 18; milieu: V3 = [0, 0, 0]
  constructor(private c: Corps, piece: string, private osA: string, private osB: string, o: { n?: number; r?: number; /** décalage du ruban vers l'extérieur, pour qu'il ne se perde pas dans l'os */ sort?: V3; large?: number; couches?: number; /** l'extrémité A est celle qui touche ce point */ versA?: V3; croise?: number; /** extrémités données à la main : centre et demi-largeur, pour chaque os */ bouts?: [V3, V3, V3, V3] } = {}) {
    const { a } = c, s = a.sids(piece)[0], st = a.atlas.structures[s], b = a.m.blocs[st.bloc], M = b.maille!, pl = b.niveau === 2 ? st.h : st.l, f = M.echelle / 65535, d = M.decalage, Q: V3[] = []; for (let v = pl[2]; v < pl[2] + pl[3]; v++) Q.push([M.pos[v * 4] * f + d[0], M.pos[v * 4 + 1] * f + d[1], M.pos[v * 4 + 2] * f + d[2]])
    const m = moy(Q); let X: V3 = axeDe(Q, m); if (o.versA ? dot(sub(o.versA, m), X) > 0 : false) X = [-X[0], -X[1], -X[2]]; const S = Q.map((p) => dot(sub(p, m), X)), s0 = Math.min(...S), s1 = Math.max(...S), bout = (k: number) => { const q = Q.filter((_, i) => (k ? S[i] > s1 - (s1 - s0) * 0.2 : S[i] < s0 + (s1 - s0) * 0.2)), c0 = moy(q), plat = q.map((p) => { const r = sub(p, c0), t = dot(r, X); return [r[0] - X[0] * t, r[1] - X[1] * t, r[2] - X[2] * t] as V3 }), L = axeDe(plat, [0, 0, 0]), l = Math.max(...plat.map((r) => Math.abs(dot(r, L)))); return { c: c0, L, l } }, [A, B] = o.bouts ? [0, 2].map((k) => ({ c: o.bouts![k], L: uni(o.bouts![k + 1]), l: Math.hypot(...o.bouts![k + 1]) })) : [bout(0), bout(1)]; if (o.bouts) X = uni(sub(B.c, A.c)); if (dot(A.L, B.L) < 0) B.L = [-B.L[0], -B.L[1], -B.L[2]]
    const n = o.n ?? 26, co = o.couches ?? 2, h = hasard(n + 3), e = o.sort ?? [0, 0, 0], g = (o.large ?? 1) * 0.86, r = o.r ?? 0.0007, cr = o.croise ?? 0; this.K = c.S.cables(n, this.S0, 7); this.r = r
    this.f = Array.from({ length: n }, (_, i) => { const w = ((Math.floor(i / co) + 0.5) / Math.ceil(n / co)) * 2 - 1, k = (i % co) - (co - 1) / 2, wb = w * Math.cos(cr) + k * 0.8 * Math.sin(cr), kb = k * Math.cos(cr) - w * Math.sin(cr) * 0.8, W = vec(X, A.L), pt = (E: typeof A, u: number, v: number): V3 => [0, 1, 2].map((j) => E.c[j] + E.L[j] * E.l * g * u + W[j] * v * r * 2.1 + e[j]) as V3; return { a: pt(A, w, k), b: pt(B, wb, kb), k: ((i * 7) % n) / n, w, c: 0.5 + (h() - 0.5) * 0.26, q: h() * 6.28 } })
  }
  private r: number
  /** rompu : part des fibres coupées, à partir d'un bord ; ecart : distance entre les bouts (m) ; cicat : tissu neuf ; rouge : inflammation. */
  poser(x: { rompu?: number; ecart?: number; cicat?: number; rouge?: number; mou?: number; col?: string; opacite?: number; mince?: number }) {
    const { rompu = 0, ecart = 0, cicat = 0, rouge = 0, mou = 0, col = '#FFFAEC', mince = 0 } = x, { a } = this.c, sa = a.sids(this.osA)[0], sb = a.sids(this.osB)[0], N = this.S0, mi: V3 = [0, 0, 0]; if (x.opacite !== undefined) this.K.opacite(x.opacite)
    this.f.forEach((f, i) => { const A = this.c.point(f.a, sa), B = this.c.point(f.b, sb), D = sub(B, A), l = Math.hypot(...D) || 1, u: V3 = [D[0] / l, D[1] / l, D[2] / l], no = vec(u, [0.3, 0.2, 0.9]), casse = (f.w + 1) / 2 < rompu && ecart > 1e-5, pts: V3[] = [], g = casse ? Math.min(0.42, ecart / l / 2) : 0; for (let j = 0; j < 3; j++) mi[j] += (A[j] + B[j]) / 2 / this.f.length
      for (let j = 0; j <= N; j++) { const t = j / N, cote = j <= N / 2 ? -1 : 1, d = casse ? Math.max(0, 1 - Math.abs(t - 0.5) / 0.5) : 0; let s = t; if (casse) s = cote < 0 ? (t / 0.5) * (f.c - g) : 1 - ((1 - t) / 0.5) * (1 - f.c - g); const v = d * d * ecart * 0.45, y = mou * l * 0.12 * Math.sin(Math.PI * t); pts.push([A[0] + D[0] * s + no[0] * v * Math.sin(f.q) , A[1] + D[1] * s + no[1] * v * Math.sin(f.q) - y - v * 0.4, A[2] + D[2] * s + no[2] * v * Math.cos(f.q)]) }
      const base = melCol(melCol(col, '#D8C7A4', ((i * 5) % 7) / 16), '#D4584F', rouge * 0.75), jeune = melCol('#E79C90', base, Math.max(0, cicat * 2 - 1)), touche = (f.w + 1) / 2 < rompu
      this.K.poser(i, pts, (t) => { const b = Math.abs(t - 0.5); return this.r * (1 - mince * (1 - Math.min(1, b * 3))) * (casse && b < 0.06 ? (cicat > 0.5 ? 1 : 0.001) : casse ? 0.55 + 0.45 * Math.min(1, b * 4) : 1) }, (t) => (touche && cicat > 0.02 && Math.abs(t - 0.5) < 0.2 ? jeune : base)) })
    this.K.fini(); this.milieu = mi; return this
  }
}
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], uni = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }, vec = (a: V3, b: V3): V3 => uni([a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]), moy = (Q: V3[]): V3 => { const c: V3 = [0, 0, 0]; for (const p of Q) for (let i = 0; i < 3; i++) c[i] += p[i] / Q.length; return c }
/** Direction principale d'un nuage de points. */
function axeDe(Q: V3[], m: V3): V3 { const e = [0, 0, 0, 0, 0, 0]; for (const p of Q) { const q = sub(p, m); e[0] += q[0] * q[0]; e[1] += q[1] * q[1]; e[2] += q[2] * q[2]; e[3] += q[0] * q[1]; e[4] += q[0] * q[2]; e[5] += q[1] * q[2] } let x: V3 = [0.3, 0.8, 0.5]; for (let k = 0; k < 50; k++) x = uni([e[0] * x[0] + e[3] * x[1] + e[4] * x[2], e[3] * x[0] + e[1] * x[1] + e[5] * x[2], e[4] * x[0] + e[5] * x[1] + e[2] * x[2]]); return x }
/** Sang ou cellules qui se répandent autour d'un point, puis se résorbent. */
export class Epanchement {
  private N; private d: { v: V3; r: number; s: number }[]
  constructor(S: Schema, private n: number, taille: number, cols: string[], g = 3, geo?: THREE.BufferGeometry) { this.N = S.nuage(n, taille, geo ?? new THREE.SphereGeometry(1, 10, 8)); const h = hasard(g); this.d = Array.from({ length: n }, (_, i) => { const y = h() * 2 - 1, f = h() * 6.283, k = Math.sqrt(1 - y * y); this.N.teinter(i, cols[Math.floor(h() * cols.length)]); return { v: [k * Math.cos(f), y, k * Math.sin(f)] as V3, r: Math.cbrt(h()), s: 0.55 + 0.9 * h() } }) }
  /** k : quantité de 0 à 1 ; e : étalement en mètres sur chaque axe. */
  poser(p: V3, k: number, e: V3 | number, t = 0) { const E = typeof e === 'number' ? [e, e, e] : e; this.N.im.visible = k > 0.002; for (let i = 0; i < this.n; i++) { const q = this.d[i], f = Math.min(1, Math.max(0, k * 1.35 - (i / this.n) * 0.35)), w = 0.03 * Math.sin(t * 1.3 + i); this.N.poser(i, [p[0] + q.v[0] * E[0] * (q.r * f + w * f), p[1] + q.v[1] * E[1] * (q.r * f - w * f), p[2] + q.v[2] * E[2] * (q.r * f + w * f)], q.s * Math.min(1, f * 3)) } this.N.fini() }
}
