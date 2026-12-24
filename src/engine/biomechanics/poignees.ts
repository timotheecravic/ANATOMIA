/** Poser le corps à la main : on tire une main, un pied, le bassin ou le haut du tronc, et les articulations suivent (cinématique inverse), dans leurs limites. Calcul pur, sans affichage. */
import type { V3 } from '@/data/atlas'
import { add, borne, cross, dot, entre, len, lisse, mul, perp, qi, qm, qr, RAD, sub, unit } from '../skeleton/quat'
import type { Cote, Pose, Squelette } from '../skeleton/squelette'
export type Partie = 'main.d' | 'main.g' | 'pied.d' | 'pied.g' | 'bassin' | 'tronc'
export const PARTIES: { id: Partie; nom: string }[] = [{ id: 'main.d', nom: 'Main droite' }, { id: 'main.g', nom: 'Main gauche' }, { id: 'pied.d', nom: 'Pied droit' }, { id: 'pied.g', nom: 'Pied gauche' }, { id: 'bassin', nom: 'Bassin' }, { id: 'tronc', nom: 'Haut du tronc' }]
/** Amplitudes usuelles de l'adulte, en degrés (repères d'enseignement ; elles varient d'une personne à l'autre). */
export const LIMITES: Record<string, [number, number, string]> = {
  'hanche.flex': [-20, 130, 'hanche'], 'hanche.abd': [-25, 45, 'hanche'], 'hanche.rot': [-40, 45, 'hanche'], genou: [0, 145, 'genou'], cheville: [-50, 38, 'cheville'],
  'epaule.elev': [0, 175, 'épaule'], 'epaule.rot': [-95, 95, 'épaule'], coude: [0, 146, 'coude'], 'lombaire.flex': [-25, 55, 'bas du dos'], 'dos.flex': [-18, 32, 'dos'], 'lombaire.incl': [-22, 22, 'bas du dos'], 'dos.incl': [-24, 24, 'dos'],
}
const ELEV: [number, number][] = [[-180, 30], [-90, 58], [-30, 150], [0, 175], [110, 175], [140, 95], [180, 45]]
/** Élévation possible du bras selon le plan : grande devant et sur le côté, faible derrière le dos. */
export function elevationMax(plan: number) { const p = borne(plan, -180, 180); for (let i = 1; i < ELEV.length; i++) if (p <= ELEV[i][0]) { const [a, x] = ELEV[i - 1], [b, y] = ELEV[i]; return x + ((y - x) * (p - a)) / (b - a) } return 45 }
const S = (s: Cote) => (s === 'd' ? 'r' : 'l'), miroir = (a: V3, s: Cote): V3 => (s === 'd' ? a : [a[0], -a[1], -a[2]])
/** Où se trouve chaque poignée dans la pose courante. */
export function lieu(sq: Squelette, p: Partie): V3 { const [k, s] = p.split('.') as [string, Cote]; return k === 'main' ? sq.point(`carpe-${S(s)}`, sq.prise(s).p) : k === 'pied' ? sq.point(`talus-${S(s)}`) : k === 'bassin' ? sq.point('bassin') : sq.point('t1') }
/** Direction du coude ou du genou, déduite de l'axe de la charnière : continue même membre tendu. */
function pole(sq: Squelette, haut: string, bas: string, bout: string, s: Cote): V3 { const a = sq.dir(`${haut}-${S(s)}`, miroir(sq.lien(`${bas}-r`).flex!, s)), u = unit(sub(sq.point(`${bout}-${S(s)}`), sq.point(`${haut}-${S(s)}`))); return perp(mul(cross(a, u), -1), u) }
/** Garde la main hors du tronc et de la tête, assimilés à des formes simples. */
function dehors(sq: Squelette, p: V3): V3 {
  for (const [seg, y0, y1, rx, rz, z] of [['l3', 0.86, 1.14, 0.19, 0.15, 0.005], ['t8', 1.14, 1.42, 0.185, 0.15, 0.0], ['tete', 1.5, 1.76, 0.105, 0.125, 0.015]] as [string, number, number, number, number, number][]) {
    const i = sq.ix.get(seg)!, q = qr(qi(sq.q[i]), sub(p, sq.t[i])); if (q[1] < y0 || q[1] > y1) continue
    const x = q[0] / rx, w = (q[2] - z) / rz, r = Math.hypot(x, w); if (r < 1) { const k = r < 0.05 ? 0 : 1 / r; p = add(qr(sq.q[i], k ? [q[0] * k, q[1], z + (q[2] - z) * k] : [0, q[1], z + rz]), sq.t[i]) }
  }
  return p
}
/** Bras trop loin en arrière : il revient au bord de la zone permise par le plus court chemin, en levant moins ou en tournant vers l'avant. */
function retenirBras(sq: Squelette, P: Pose, s: Cote): boolean {
  const e = P[`epaule.elev.${s}`], p = P[`epaule.plan.${s}`], r = P[`epaule.rot.${s}`] ?? 0; if (e === undefined || p === undefined || e <= Math.max(elevationMax(p), sq.bras0.e)) return false
  const dir = (x: number, y: number): V3 => { const a = y * RAD, b = x * RAD; return [Math.sin(a) * Math.cos(b) * (s === 'd' ? -1 : 1), -Math.cos(a), Math.sin(a) * Math.sin(b)] }, v = dir(p, e); let m = -2, w = v
  for (let x = -180; x < 180; x += 2) { const y = Math.min(e, elevationMax(x)), u = dir(x, y), c = dot(u, v); if (c > m) { m = c; w = u } } // le bras garde sa torsion : on ajoute la plus petite rotation qui l'amène au bord
  const q = qm(entre(v, w), sq.humerus(p, e, r, s)), [np, ne, nr] = sq.epauleDe(q, s); P[`epaule.plan.${s}`] = np; P[`epaule.elev.${s}`] = Math.min(ne, Math.max(elevationMax(np), sq.bras0.e)); P[`epaule.rot.${s}`] = nr; return m < 0.99996
}
/** Ramène les angles modifiés dans leurs limites ; une pose de départ déjà au-delà reste permise. */
function limiter(sq: Squelette, P: Pose, P0: Pose, cles: string[], touche: Set<string>) {
  for (const s of ['d', 'g'] as Cote[]) if (cles.includes(`epaule.elev.${s}`) && retenirBras(sq, P, s)) touche.add('épaule')
  for (const k of cles) {
    const base = k.replace(/\.[dg]$/, ''), l = LIMITES[base]; if (!l || P[k] === undefined) continue; let [lo, hi] = l; const s = /\.([dg])$/.exec(k)?.[1], v0 = P0[k] ?? P0[base]
    if (base === 'hanche.flex') { const m = 90 + 40 * lisse((P[`genou.${s}`] ?? 0) / 80); hi = Math.max(m, Math.min(v0 ?? m, m + 9)) } // genou tendu : les ischio-jambiers retiennent la cuisse
    else if (v0 !== undefined) { lo = Math.min(lo, v0); hi = Math.max(hi, v0) } const v = borne(P[k], lo, hi); if (Math.abs(v - P[k]) > 0.5) touche.add(l[2]); P[k] = v
  }
}
const CLES: Record<string, string[]> = { main: ['epaule.elev', 'epaule.rot', 'coude'], pied: ['genou', 'hanche.flex', 'hanche.abd', 'hanche.rot'] }
/** Nouvelle pose quand la partie est amenée vers la cible ; « limites » nomme les articulations qui ont arrêté le geste. */
export function tirer(sq: Squelette, P0: Pose, partie: Partie, cible: V3): { P: Pose; limites: string[] } {
  const [k, s] = partie.split('.') as [string, Cote], touche = new Set<string>(); sq.poser(P0); const fini = (P: Pose) => ({ P, limites: [...touche] })
  if (k === 'main') {
    const nat = unit(sq.dir('t6', [s === 'd' ? -0.42 : 0.42, -0.9, 0.05])), u = unit(sub(cible, sq.point(`humerus-${S(s)}`))), po = unit(add(mul(pole(sq, 'humerus', 'ulna', 'carpe', s), 0.6), mul(perp(nat, u), 0.4))), p = dehors(sq, cible)
    sq.poser(P0, { main: { [s]: { p, pole: po } } }); const P = { ...sq.P }; limiter(sq, P, P0, CLES.main.map((x) => `${x}.${s}`), touche); return fini(P)
  }
  if (k === 'pied') {
    const c = sq.c(`talus-${S(s)}`), sol = Math.min(c[1], sq.point(`talus-${S(s)}`)[1]), p: V3 = [cible[0], Math.max(sol, cible[1]), cible[2]], av = { ch: sq.val('cheville', s), st: sq.val('sousTalaire', s) }
    sq.poser(P0, { pied: { [s]: { p, pole: pole(sq, 'femur', 'tibia', 'talus', s) } } }); const P = { ...sq.P, [`cheville.${s}`]: av.ch, [`sousTalaire.${s}`]: av.st }; limiter(sq, P, P0, CLES.pied.map((x) => `${x}.${s}`), touche); return fini(P)
  }
  if (k === 'bassin') {
    // les pieds restent posés : on avance vers la cible tant que les jambes peuvent suivre
    const de = sq.point('bassin'), d = sub(cible, de), pied = Object.fromEntries((['d', 'g'] as Cote[]).map((x) => [x, { p: sq.point(`talus-${S(x)}`), q: sq.q[sq.ix.get(`pied-${S(x)}`)!], pole: pole(sq, 'femur', 'tibia', 'talus', x) }])), cles = (['d', 'g'] as Cote[]).flatMap((x) => [...CLES.pied, 'cheville'].map((y) => `${y}.${x}`))
    const essai = (f: number, note: Set<string>) => { const P1 = { ...P0 }; ['x', 'y', 'z'].forEach((n, i) => { P1[`racine.${n}`] = (P1[`racine.${n}`] ?? 0) + d[i] * f }); sq.poser(P1, { pied }); const P = { ...sq.P }, ecart = Math.max(...(['d', 'g'] as Cote[]).map((x) => len(sub(sq.point(`talus-${S(x)}`), pied[x].p)))); if (ecart > 0.004) { note.add(d[1] < 0 ? 'genou' : 'jambes tendues'); return null } limiter(sq, P, P0, cles, note); return note.size ? null : P }
    const n0 = new Set<string>(), direct = essai(1, n0); if (direct) return fini(direct); n0.forEach((x) => touche.add(x)); let a = 0, b = 1, bon: Pose = P0; for (let i = 0; i < 9; i++) { const m = (a + b) / 2, P = essai(m, new Set()); if (P) { a = m; bon = P } else b = m } return fini(bon)
  }
  // haut du tronc : flexion et inclinaison réparties entre le bas du dos et le dos (moindres carrés amortis)
  const cles = ['lombaire.flex', 'dos.flex', 'lombaire.incl', 'dos.incl'], P: Pose = { ...P0 }
  for (let n = 0; n < 10; n++) {
    sq.poser(P); const e = sub(cible, sq.point('t1')); if (len(e) < 0.001) break
    const J = cles.map((c) => { sq.poser({ ...P, [c]: (P[c] ?? 0) + 2 }); return sub(sq.point('t1'), sub(cible, e)).map((v) => v / 2) as V3 }), poids = [1, 0.6, 1, 0.8], A = J.map((x, i) => J.map((y, j) => dot(x, y) * poids[i] * poids[j] + (i === j ? 4e-6 : 0))), g = J.map((x, i) => dot(x, e) * poids[i]), dx = resoudre(A, g)
    cles.forEach((c, i) => { P[c] = (P[c] ?? 0) + borne(dx[i] * poids[i], -12, 12) }); touche.clear(); limiter(sq, P, P0, cles, touche)
  }
  return fini(P)
}
/** Petit système linéaire (élimination de Gauss avec pivot). */
function resoudre(A: number[][], b: number[]): number[] { const n = b.length, M = A.map((r, i) => [...r, b[i]]); for (let i = 0; i < n; i++) { let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k; [M[i], M[p]] = [M[p], M[i]]; if (Math.abs(M[i][i]) < 1e-14) return b.map(() => 0); for (let k = 0; k < n; k++) if (k !== i) { const f = M[k][i] / M[i][i]; for (let c = i; c <= n; c++) M[k][c] -= f * M[i][c] } } return M.map((r, i) => r[n] / r[i]) }
/** Suit la main ou la souris par petits pas : le coude et le genou gardent ainsi un chemin continu. */
export function glisser(sq: Squelette, P0: Pose, partie: Partie, cible: V3): { P: Pose; limites: string[] } { sq.poser(P0); const a = lieu(sq, partie), n = Math.min(30, Math.max(1, Math.ceil(len(sub(cible, a)) / 0.03))); let r: { P: Pose; limites: string[] } = { P: P0, limites: [] }; for (let i = 1; i <= n; i++) r = tirer(sq, r.P, partie, add(a, mul(sub(cible, a), i / n))); return r }
