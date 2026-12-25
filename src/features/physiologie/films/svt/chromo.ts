/** SVT, chromosomes : méiose et brassage, sexe génétique, allèles et groupes sanguins. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Processus, Repere } from '@/engine/physiology/atelier'
import type { Schema } from '@/engine/physiology/schema'
import { cadre, lis, mel } from '../commun'
import { CARYOTYPE, Chromosomes, MERE, nomChromosome, PERE, X, Y } from '../chromosomes'
import { maladie, pas, type Plan } from '../maladies/base'
import { rp, vueMicro } from '../maladies/gabarits'
import { geoY } from '../maladies/tissus'
import { quat, TAU } from '../outils'
import { disque, HORS, oui, P } from '../schemas'
const N = [oui('noms', 'Noms')], LC = [{ col: MERE, nom: 'Venus de la mère' }, { col: PERE, nom: 'Venus du père' }]
/** Bulles translucides : cellules que l'on déplace et redimensionne. */
export class Bulles {
  private b; constructor(S: Schema, n: number, col = '#E9C4B4', o = 0.2) { this.b = Array.from({ length: n }, () => { const s = S.sphere(P(0, 0), 1, col, o); s.mat.side = THREE.FrontSide; return s }) }
  poser(i: number, p: V3, r: number, e: V3 = [1, 1, 0.8]) { const o = this.b[i].obj; o.visible = r > 0.003; o.position.set(p[0], p[1], p[2] - 0.004); o.scale.set(Math.max(1e-4, r * e[0]), Math.max(1e-4, r * e[1]), Math.max(1e-4, r * e[2])) }
  couleur(i: number, c: string) { this.b[i].couleur(c) }
  fini(n = 0) { for (let i = n; i < this.b.length; i++) this.b[i].obj.visible = false }
}
/** Méiose : trois paires, échange de morceaux, deux divisions, quatre gamètes. */
class Meiose {
  private K; private B; private C = [0, 8, 20]; constructor(S: Schema) { this.K = new Chromosomes(S, 12); this.B = new Bulles(S, 4) }
  /** autre : seconde façon de placer les paires */
  poser(u: number, autre: boolean) {
    const co = lis(0.1, 0.2, u), ap = lis(0.18, 0.26, u), ech = lis(0.29, 0.35, u), s1 = lis(0.47, 0.6, u), s2 = lis(0.7, 0.82, u), ro = lis(0.6, 0.68, u) * (1 - lis(0.82, 0.9, u)), ra = lis(0.5, 0.62, u), cx = 0.125 * s1, cy = 0.084 * s2
    if (s1 < 0.45) { this.B.poser(0, P(0, 0), 0.148, [1 + 0.35 * s1, 1, 0.8]); this.B.fini(1) } else if (s2 < 0.45) { for (const i of [0, 1]) this.B.poser(i, P((i ? 1 : -1) * cx, 0), 0.118 - 0.014 * lis(0.45, 1, s1), [1, 1 + 0.3 * s2, 0.8]); this.B.fini(2) } else for (let i = 0; i < 4; i++) this.B.poser(i, P((i % 2 ? 1 : -1) * (cx + 0.006), (i < 2 ? 1 : -1) * cy), 0.079)
    let n = 0; this.C.forEach((c, j) => { const y = [0.058, -0.022, -0.082][j], inv = (autre && j === 1 ? -1 : 1) * (j === 2 ? -1 : 1), ga: V3 = [P(-0.07, 0.05, 0), P(0.05, 0.055, 0), P(-0.03, -0.07, 0)][j], gb: V3 = [P(0.06, -0.035, 0), P(-0.075, -0.015, 0), P(0.055, -0.075, 0)][j]
      for (const m of [0, 1]) { const col = m ? PERE : MERE, aut = m ? MERE : PERE, cote = (m ? 1 : -1) * inv, ecart = 0.0185, xj = [-0.043, 0.014, 0.05][j], w = mel(m ? gb : ga, P(cote * ecart, y), ap), p1 = mel(w, P(cote * cx + xj * ra, y * (1 - ra)), s1), an = (1 - ap) * (m ? 0.9 : -0.6) * (j + 1)
        // deux chromatides, dessinées à part pour l'échange et la seconde division
        for (const h of [0, 1]) { const interne = (h ? 1 : -1) === -cote, bout = [0.72, 0.7, 0.62][j], k = 1.85 * (0.5 + 0.5 * co) * (1 - 0.26 * s1), dx = (h ? 1 : -1) * 0.0044 * k * (1 - s2), ha = h ? 1 : -1, aa = an + (Math.PI / 2) * ro, pf = P(cote * (cx + 0.006) + xj, ha * cy), p = mel([p1[0] + dx * Math.cos(aa), p1[1] + dx * Math.sin(aa), p1[2] + 0.002], pf, s2); this.K.poser(n++, c, { p, k, col, double: false, angle: aa, fin: 0.85 + 0.15 * co, ...(interne && ech > 0.02 && { col2: [1 - (1 - bout) * ech, aut] as [number, string] }) }) } } })
    this.K.fini()
  }
}
/** Un spermatozoïde X, un Y, un ovule. */
class Sexe {
  private K; private B; private F; private G; private H; private St
  constructor(S: Schema) { this.K = new Chromosomes(S, 48); this.B = new Bulles(S, 6); this.F = S.cables(2, 40, 7); this.G = S.nappe(60, 24); this.H = S.nuage(46, 0.0042); this.St = S.cables(9, 30, 8) }
  private rien(n: number) { for (; n < 48; n++) this.K.poser(n, 0, { p: P(0, 0), k: 0 }) }
  poser(u: number, garcon: boolean, t: number) { this.dessiner(u, garcon, t); this.K.fini() }
  private dessiner(u: number, garcon: boolean, t: number) {
    const a = u < 0.18, b = u >= 0.18 && u < 0.44, c = u >= 0.44 && u < 0.62; this.G.obj.visible = u >= 0.62; this.St.obj.visible = u >= 0.62; this.F.obj.visible = b; this.H.im.visible = u >= 0.62
    if (a) { let n = 0; for (const { c: ch, p } of CARYOTYPE) for (const s of [-1, 1]) this.K.poser(n++, ch === X && s > 0 ? (garcon ? Y : X) : ch, { p: [p[0] + s * 0.0085, p[1], p[2]], k: ch === X ? 1.15 : 1, col: s < 0 ? MERE : PERE }); this.rien(n); this.B.fini() }
    if (b) { const f = lis(0.3, 0.42, u), qx = garcon ? 1 : 0; this.B.poser(0, P(-0.13, 0), 0.094, [1, 1, 0.9]); for (const i of [0, 1]) { const el = i === qx ? f : 0, x = 0.15 - 0.21 * el, y = (i ? -0.062 : 0.062) * (1 - 0.9 * el), k = i === qx ? 1 : 1 - 0.75 * f; this.B.poser(1 + i, P(x, y), 0.034 * k, [1.15, 0.85, 0.8]); this.K.poser(1 + i, i ? Y : X, { p: P(x, y - 0.002), k: 1.25 * k, col: PERE }); if (el > 0.9 || k < 0.4) this.F.cacher(i); else this.F.poser(i, Array.from({ length: 41 }, (_, j) => { const s = j / 40; return P(x + 0.036 + 0.12 * s * (1 - el), y + 0.012 * s * Math.sin(s * 11 - t * 9), 0) }), (s) => 0.0034 * (1 - 0.75 * s), '#D9A08C') } this.F.fini(); this.B.fini(3); this.K.poser(0, X, { p: P(-0.13, 0.002), k: 1.5, col: MERE }); this.rien(3) }
    if (c) { const z = lis(0.44, 0.5, u); this.B.poser(0, P(0, 0), 0.094 + 0.036 * z, [1, 1, 0.9]); this.B.fini(1); const k = 1.5 + 1.0 * z, br = 0.6 + 0.4 * Math.sin(t * 3); this.K.poser(0, X, { p: P(-0.032, 0.006), k, col: MERE }); this.K.poser(1, garcon ? Y : X, { p: P(0.034, 0.006), k, col: PERE, ...(garcon && u > 0.5 && { gene: [0.07, br > 0.5 ? '#F2C933' : '#E3A008'] as [number, string] }) }); this.rien(2) }
    if (u >= 0.62) { this.rien(0); this.B.fini(); const g = lis(0.68, 0.84, u), r = garcon ? 1 : 0, fo = (w: number) => 1 + 0.03 * Math.sin(3 * w) , L = 0.108 + 0.012 * g, l = 0.066 + 0.016 * r * g; this.G.poser((x, y) => { const w = x * TAU, e = (y * Math.PI) / 2; return P(L * Math.cos(e) * Math.cos(w) * fo(w), l * Math.cos(e) * Math.sin(w) * fo(w), 0.012 - 0.06 * Math.sin(e)) }, (_x, y) => (y < 0.04 ? '#C98A7C' : g > 0.02 ? (r ? '#F0D9C6' : '#F6D8CC') : '#F1DACD'))
      for (let i = 0; i < 9; i++) { if (g < 0.03) { this.St.cacher(i); continue } if (r) { const x = -0.078 + i * 0.0195, h = l * 0.78 * Math.sqrt(Math.max(0.1, 1 - (x / L) ** 2)); this.St.poser(i, Array.from({ length: 31 }, (_, j) => { const s = j / 30; return P(x + 0.0055 * Math.sin(s * 22 + i), h * (1 - 2 * s) * g, 0.017) }), 0.0062 * g, '#D9A77F') } else { const w = i * 2.4, q = 0.02 + 0.075 * Math.sqrt(i / 9), cx = q * Math.cos(w), cy = q * 0.52 * Math.sin(w), rr = (0.0125 + 0.004 * (i % 3)) * g; this.St.poser(i, Array.from({ length: 31 }, (_, j) => P(cx + rr * Math.cos((j / 30) * TAU), cy + rr * Math.sin((j / 30) * TAU), 0.017)), 0.0042 * g, '#E9A79A') } } this.St.fini()
      for (let i = 0; i < 46; i++) { const e = lis(0.82, 0.9, u), s = (t * 0.12 + i / 46) % 1, w = i * 2.4, d = 0.04 + 0.16 * s; this.H.teinter(i, r ? '#3D8FD1' : '#C05FA0'); this.H.poser(i, P(d * 1.25 * Math.cos(w), d * 0.85 * Math.sin(w), 0.02), e * (1 - s ** 3)) } this.H.fini() }
  }
  reperes(u: number, garcon: boolean): Repere[] { if (u < 0.18) return CARYOTYPE.map(({ c, b }) => ({ t: c === X ? (garcon ? 'X Y' : 'X X') : nomChromosome(c), p: b, fixe: true, pose: true, doux: c !== X }) as Repere); if (u < 0.44) return [rp('Ovule : toujours un X', -0.17, 0.06, 0.03), rp('Spermatozoïde X', 0.13, 0.085, 0.02), rp('Spermatozoïde Y', 0.13, -0.045, 0.02)].slice(0, u < 0.31 ? 3 : 1); if (u < 0.62) return [rp('X de la mère', -0.05, 0.05, 0.02), rp(garcon ? 'Y du père' : 'X du père', 0.045, 0.03, 0.02), ...(garcon && u > 0.5 ? [rp('Gène SRY', 0.045, 0.012, 0.02)] : [])]; return [rp(u < 0.72 ? 'Glande encore neutre' : garcon ? 'Testicule' : 'Ovaire', -0.075, 0.055, 0.02), ...(u > 0.76 ? [rp(garcon ? 'Tubes' : 'Follicules', 0.02, -0.03, 0.02)] : []), ...(u > 0.88 ? [rp(garcon ? 'Testostérone' : 'Œstrogènes', 0.13, 0.08, 0.02)] : [])] }
}
/** Groupes sanguins : le gène ABO sur la paire 9, quatre enfants possibles, puis le mélange de sangs. */
const AL = { A: '#E3A008', B: '#2F9E6E', O: '#B9BFCA' }
class Abo {
  private K; private B; private G; private An; private Ac; private j
  constructor(S: Schema) { this.K = new Chromosomes(S, 16); this.B = new Bulles(S, 7, '#EDD3C8', 0.24); this.G = S.nuage(42, 0.026, disque()); this.An = S.nuage(42 * 7, 0.0052); this.Ac = S.nuage(40, 0.0085, geoY()); let x = 7; const h = () => (x = (x * 16807) % 2147483647) / 2147483647; this.j = Array.from({ length: 42 }, () => [h(), h(), h(), h()]) }
  poser(u: number, t: number) {
    const parents = u < 0.26, enfants = u >= 0.26 && u < 0.6, paire = (n: number, p: V3, a: keyof typeof AL, b: keyof typeof AL, k: number, c1 = MERE, c2 = PERE) => { this.K.poser(n, 8, { p: [p[0] - 0.012 * k, p[1], p[2]], k, col: c1, double: false, gene: [0.89, AL[a], 0.075] }); this.K.poser(n + 1, 8, { p: [p[0] + 0.012 * k, p[1], p[2]], k, col: c2, double: false, gene: [0.89, AL[b], 0.075] }) }; for (let i = 0; i < 16; i++) this.K.poser(i, 0, { p: P(0, 0), k: 0 })
    if (parents) { this.B.poser(0, P(-0.12, 0), 0.095); this.B.poser(1, P(0.12, 0), 0.095); this.B.fini(2); paire(0, P(-0.12, 0), 'A', 'O', 3.4, MERE, MERE); paire(2, P(0.12, 0), 'B', 'O', 3.4, PERE, PERE) }
    else if (enfants) { const q = lis(0.27, 0.34, u); this.B.poser(0, P(-0.075, 0.115), 0.034); this.B.poser(1, P(0.075, 0.115), 0.034); paire(0, P(-0.075, 0.115), 'A', 'O', 0.95, MERE, MERE); paire(2, P(0.075, 0.115), 'B', 'O', 0.95, PERE, PERE); const E: [keyof typeof AL, keyof typeof AL][] = [['A', 'B'], ['A', 'O'], ['O', 'B'], ['O', 'O']]; E.forEach(([a, b], i) => { const e = lis(0.28 + 0.05 * i, 0.36 + 0.05 * i, u) * q, p = P(-0.195 + 0.13 * i, -0.04); this.B.poser(2 + i, p, 0.058 * e); if (e > 0.05) paire(4 + i * 2, p, a, b, 1.55 * e) }); this.B.fini(6) } else this.B.fini()
    this.K.fini(); const sg = u >= 0.6, mau = lis(0.8, 0.92, u); this.G.im.visible = this.An.im.visible = this.Ac.im.visible = sg; if (!sg) return
    for (let i = 0; i < 42; i++) { const q = this.j[i], gr = i < 21, x0 = gr ? -0.235 + 0.19 * q[0] : 0.045 + 0.19 * q[0], y0 = -0.105 + 0.19 * q[1], ama = !gr ? mau : 0, cx = [0.09, 0.2, 0.15][i % 3], cy = [0.05, 0.03, -0.055][i % 3], w = i * 2.4, rr = 0.011 * Math.sqrt(i % 14) + 0.004, p = mel(P(x0 + 0.006 * Math.sin(t * 0.7 + i), y0 + 0.006 * Math.cos(t * 0.6 + i), 0.05 * (q[2] - 0.5)), P(cx + rr * Math.cos(w), cy + rr * Math.sin(w), 0.03 * (q[2] - 0.5)), ama), T = quat(1.1 + q[2], q[3] * 3, 0.2 * t * (1 - ama) + i); this.G.teinter(i, gr ? '#D8403C' : '#C9413D'); this.G.poser(i, p, 1, T); const col = gr ? AL.A : i % 2 ? AL.A : AL.B, v = new THREE.Vector3(); for (let k = 0; k < 7; k++) { const a = (k / 7) * TAU; v.set(Math.cos(a) * 0.026, 0, Math.sin(a) * 0.026).applyQuaternion(T); this.An.teinter(i * 7 + k, col); this.An.poser(i * 7 + k, [p[0] + v.x, p[1] + v.y, p[2] + v.z]) } } this.G.fini(); this.An.fini()
    for (let i = 0; i < 40; i++) { const q = this.j[i], gr = i < 14, m = lis(0.7, 0.8, u), w = i * 2.4, cx = [0.09, 0.2, 0.15][i % 3], cy = [0.05, 0.03, -0.055][i % 3], rr = 0.012 * Math.sqrt(i % 14) + 0.006, lib = P(gr ? -0.24 + 0.2 * q[1] : 0.04 + 0.2 * q[1], -0.11 + 0.2 * q[2], 0.045), p = gr ? lib : mel(lib, P(cx + rr * Math.cos(w), cy + rr * Math.sin(w), 0.04), mau); this.Ac.teinter(i, '#7A4FB0'); this.Ac.poser(i, p, m, quat(0, 0, i + 0.3 * Math.sin(t + i))) } this.Ac.fini()
  }
  reperes(u: number): Repere[] { const e = (t: string, x: number, y: number): Repere => ({ t, p: P(x, y, 0.01), fixe: true, pose: true }); if (u < 0.26) return [e('Mère : groupe A', -0.12, -0.115), e('Père : groupe B', 0.12, -0.115), rp('Allèle A', -0.161, -0.052, 0.02), rp('Allèle O', -0.079, -0.052, 0.02), rp('Allèle B', 0.079, -0.052, 0.02)]; if (u < 0.6) return [e('Mère', -0.075, 0.066), e('Père', 0.075, 0.066), ...(['Groupe AB', 'Groupe A', 'Groupe B', 'Groupe O'].map((g, i) => [g, i] as const).filter(([, i]) => u > 0.36 + 0.05 * i).map(([g, i]) => e(g, -0.195 + 0.13 * i, -0.112)))]; return [e(u < 0.8 ? 'Sang A avec sang A' : 'Compatible', -0.15, -0.15), e(u < 0.8 ? 'Sang A avec sang B' : 'Incompatible : les globules s’agglutinent', 0.15, -0.15), rp('Marqueur A', -0.2, 0.1, 0.03), ...(u > 0.76 ? [rp('Anticorps anti-B', 0.1, 0.115, 0.04)] : [])] }
}
export const FILMS: Processus[] = [
  maladie({
    id: 'meiose', duree: 30, sain: undefined, sources: ['meiose', 'masculin'], vueMicro: cadre(P(0, 0), 1.02, 0, 1.5), largeMicro: 1.25,
    resume: 'Pour former un ovule ou un spermatozoïde, une cellule se divise deux fois de suite. Le nombre de chromosomes est divisé par deux, et les gènes sont mélangés : chaque gamète est unique.',
    approfondi: 'La cellule de départ a 23 paires de chromosomes, déjà copiés. À la première division, les deux chromosomes d’une même paire se collent et échangent des morceaux : c’est le brassage intrachromosomique, ou crossing-over. Ils se séparent ensuite, chacun d’un côté, au hasard : c’est le brassage interchromosomique. Avec 23 paires, cela fait déjà plus de 8 millions de combinaisons par parent, sans compter les échanges. La seconde division sépare les deux copies de chaque chromosome, comme une mitose. On obtient quatre cellules à 23 chromosomes. Chez l’homme, les quatre donnent des spermatozoïdes. Chez la femme, une seule devient un ovule ; les autres, minuscules, disparaissent. La fécondation réunit deux gamètes et rétablit 46 chromosomes. C’est pour cela que deux frères et sœurs, hors vrais jumeaux, sont toujours différents.',
    etapes: pas(`0|Une cellule de départ|Elle a des paires : un chromosome de la mère, un du père. Trois paires sur 23 sont dessinées.
.12|Les paires se rapprochent|L’ADN est déjà copié. Les deux chromosomes de chaque paire viennent se coller.
.28|Échange de morceaux|Ils se croisent et s’échangent un bout : c’est le crossing-over. Des combinaisons nouvelles apparaissent.
.38|Première division|Chaque paire se sépare. Le côté où part chaque chromosome est tiré au hasard.
.62|Seconde division|Dans chaque cellule, les deux copies d’un même chromosome se séparent à leur tour.
.86|Quatre gamètes|Chacun a un seul chromosome de chaque paire. Tous sont différents.`),
    limites: `${HORS} Trois paires sur 23, un seul échange par paire. Chez la femme, la seconde division ne se termine qu’à la fécondation.`, options: [...N, oui('autre', 'Autre tirage', false)], legende: LC,
    micro: (S): Plan => vueMicro(S, (S) => { const M = new Meiose(S); return { poser: (u, _t, o) => M.poser(u, !!o.autre), reperes: (u) => (u < 0.28 ? [rp('Chromosome', 0.05, 0.075, 0.02), rp('Cellule', -0.12, 0.09, 0.01, true)] : u < 0.38 ? [rp('Échange', 0.014, 0.018, 0.02)] : u < 0.62 ? [{ t: 'Première division', p: P(0, -0.172), fixe: true, pose: true }] : u < 0.86 ? [{ t: 'Seconde division', p: P(0, -0.182), fixe: true, pose: true }] : [rp('Gamète', -0.17, 0.12, 0.01), rp('Morceau échangé', 0.09, 0.05, 0.02)]), mesures: (u) => [['Chromosomes par cellule', u < 0.52 ? '46, chacun en double' : u < 0.78 ? '23, chacun en double' : '23'], ['Cellules', u < 0.52 ? '1' : u < 0.76 ? '2' : '4']] } }),
  }),
  maladie({
    id: 'sexe-chromosomes', duree: 30, sain: undefined, sources: ['developpementSexuel', 'meiose'], vueMicro: cadre(P(0, 0.008), 1.02, 0, 1.52), largeMicro: 1.2,
    resume: 'Le sexe d’un embryon dépend de la 23ᵉ paire de chromosomes : XX ou XY le plus souvent. Un gène du chromosome Y, SRY, oriente la glande vers un testicule. Sans lui, elle devient un ovaire.',
    approfondi: 'Jusqu’à la sixième semaine de développement environ, les glandes sexuelles sont identiques chez tous les embryons. Si le chromosome Y est présent, son gène SRY s’active et lance une cascade d’autres gènes : la glande devient un testicule. Il produit de la testostérone et une hormone qui fait disparaître l’ébauche de l’utérus. En l’absence de SRY, d’autres gènes, comme WNT4 et RSPO1, dirigent la formation d’un ovaire. Les organes internes et externes se forment ensuite sous l’effet de ces hormones. À la puberté, elles reviennent et le corps change. Environ une naissance sur quelques milliers présente une variation du développement sexuel, par exemple un SRY absent d’un Y ou présent sur un X : le lien entre chromosomes et corps n’est donc pas toujours direct. Le sexe biologique, l’identité de genre et l’orientation sexuelle sont trois choses distinctes.',
    etapes: pas(`0|La 23ᵉ paire|Les 22 premières paires sont semblables chez tous. La dernière est XX ou XY.
.18|Un tirage au sort|L’ovule apporte toujours un X. Le spermatozoïde apporte un X ou un Y, une chance sur deux.
.44|Le gène SRY|Le chromosome Y porte le gène SRY. Il agit comme un interrupteur, quelques semaines après la fécondation.
.62|La glande choisit sa voie|D’abord identique chez tous, elle devient un testicule si SRY s’active, sinon un ovaire.
.82|Les hormones|La glande produit ses hormones. Elles forment les organes, puis transforment le corps à la puberté.`),
    limites: `${HORS} Les chromosomes sont à l’échelle entre eux. Le film montre les deux cas les plus fréquents ; il existe d’autres combinaisons.`, options: [...N, { id: 'cas', nom: 'Chromosomes', type: 'choix' as const, v: 'xy', options: [{ id: 'xy', nom: 'XY' }, { id: 'xx', nom: 'XX' }] }], legende: [...LC, { col: '#E3A008', nom: 'Gène SRY' }, { col: '#3D8FD1', nom: 'Testostérone' }, { col: '#C05FA0', nom: 'Œstrogènes' }],
    micro: (S): Plan => vueMicro(S, (S) => { const M = new Sexe(S); return { poser: (u, t, o) => M.poser(u, o.cas !== 'xx', t), reperes: (u, o) => M.reperes(u, o.cas !== 'xx'), mesures: (_u, o) => [['Paire 23', o.cas !== 'xx' ? 'X et Y' : 'X et X'], ['Gène SRY', o.cas !== 'xx' ? 'présent' : 'absent']] } }),
  }),
  maladie({
    id: 'groupes-sanguins', duree: 28, sain: undefined, sources: ['groupes', 'meiose'], vueMicro: cadre(P(0, -0.012), 1.04, 0, 1.5), largeMicro: 1.25,
    resume: 'Un même gène peut exister en plusieurs versions : les allèles. Le groupe sanguin en est un bon exemple. On en reçoit un de chaque parent, et leur rencontre décide du groupe.',
    approfondi: 'Le gène ABO se trouve sur le chromosome 9. Il existe en trois grandes versions : A, B et O. A et B commandent chacune une enzyme qui pose un sucre particulier sur les globules rouges ; O ne donne pas d’enzyme active. A et B s’expriment toujours : ils sont dominants sur O, et codominants entre eux. Une personne AO est donc du groupe A, une personne AB porte les deux marqueurs, et il faut deux allèles O pour être du groupe O. Le génotype est la liste des allèles, le phénotype ce que l’on observe. Le plasma contient naturellement des anticorps contre les marqueurs que l’on n’a pas : une transfusion incompatible agglutine et détruit les globules. Le Rhésus dépend d’un autre gène, sur le chromosome 1. O négatif peut être donné à tous en urgence ; AB positif peut tout recevoir.',
    etapes: pas(`0|Un gène, plusieurs versions|Le gène du groupe sanguin est sur la paire 9. Ici, la mère porte A et O, le père B et O.
.26|Quatre enfants possibles|Chaque parent donne un seul de ses deux allèles, au hasard. Quatre combinaisons sont possibles.
.44|Dominant ou récessif|A et B s’expriment toujours. O ne se voit que s’il est en double.
.6|Des marqueurs sur les globules|L’allèle A pose un marqueur, B un autre, O aucun. Le plasma contient des anticorps contre les marqueurs absents.
.78|Donner son sang|Si les groupes sont incompatibles, les anticorps collent les globules entre eux. D’où les vérifications.`),
    limites: `${HORS} Un seul caractère, réglé par un seul gène : la plupart de nos traits dépendent de nombreux gènes et du milieu de vie.`, options: N, legende: [{ col: AL.A, nom: 'Allèle et marqueur A' }, { col: AL.B, nom: 'Allèle et marqueur B' }, { col: AL.O, nom: 'Allèle O' }, { col: '#7A4FB0', nom: 'Anticorps' }],
    micro: (S): Plan => vueMicro(S, (S) => { const M = new Abo(S); return { poser: (u, t) => M.poser(u, t), reperes: (u) => M.reperes(u), mesures: (u) => (u < 0.26 ? [['Génotype de la mère', 'A//O'], ['Génotype du père', 'B//O']] : u < 0.6 ? [['Chance pour chaque groupe', '1 sur 4 à chaque naissance']] : [['Receveur', 'groupe A'], ['Ses anticorps', 'anti-B']]) } }),
  }),
]
