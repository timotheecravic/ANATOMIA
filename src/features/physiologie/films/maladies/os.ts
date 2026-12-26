/** Os : fracture de fatigue, ostéoporose, col du fémur, poignet, clavicule, scoliose, hallux valgus. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Atelier, Processus, Repere } from '@/engine/physiology/atelier'
import { rigide } from '@/engine/physiology/piece'
import { hasard, type Schema } from '@/engine/physiology/schema'
import { cadre, lis, melCol } from '../commun'
import { disque, oui, P } from '../schemas'
import { Corps, Epanchement, maladie, pas, type Plan } from './base'
import { Venue } from './fibres'
import { SANG } from './ligaments'
const NX = 8, NY = 5, NZ = 3
export interface EtatOs { /** os perdu, 0 à 1 */ perte?: number; /** fissure qui traverse, 0 à 1 */ fissure?: number; ecart?: number; cal?: number; dur?: number; demol?: number; constr?: number; sang?: number; defense?: number; t?: number }
/** Structures du squelette dont le centre remplit une condition, avant la création du corps. */
const c0 = (a: Atelier, f: (c: V3) => boolean) => a.systeme('squelette', 'articulations').filter((s) => f(a.atlas.structures[s].ctr)).map((s) => a.atlas.idDe(s))
/** Os spongieux : réseau de travées, cellules qui démolissent et cellules qui construisent. */
export class Spongieux {
  private K; private N; private pt: V3[] = []; private E: { a: number; b: number; r: number; s: number; x: number }[] = []; private C; private D; private Bl; private cal; private cals: { p: V3; q: V3; s: number }[]; private A: Epanchement; private V: Venue; private plaq; e: EtatOs = {}
  constructor(S: Schema) {
    const h = hasard(13); for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) for (let k = 0; k < NZ; k++) this.pt.push([(i - (NX - 1) / 2) * 0.056 + (h() - 0.5) * 0.026, (j - (NY - 1) / 2) * 0.048 + (j > 0 && j < NY - 1 ? (h() - 0.5) * 0.02 : 0), (k - (NZ - 1) / 2) * 0.046 + (h() - 0.5) * 0.018])
    const ix = (i: number, j: number, k: number) => (i * NY + j) * NZ + k, arete = (a: number, b: number) => this.E.push({ a, b, r: 0.0062 + 0.0045 * h(), s: h(), x: (this.pt[a][0] + this.pt[b][0]) / 2 }); for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) for (let k = 0; k < NZ; k++) { if (i < NX - 1) arete(ix(i, j, k), ix(i + 1, j, k)); if (j < NY - 1) arete(ix(i, j, k), ix(i, j + 1, k)); if (k < NZ - 1) arete(ix(i, j, k), ix(i, j, k + 1)); if (i < NX - 1 && j < NY - 1 && h() < 0.3) arete(ix(i, j, k), ix(i + 1, j + 1, k)) }
    this.K = S.cables(this.E.length, 8, 9); this.N = S.nuage(this.pt.length, 1); for (let i = 0; i < this.pt.length; i++) this.N.teinter(i, '#EADDBC'); this.plaq = [1, -1].map(() => S.nappe(40, 10, '#EFE4C8'))
    this.C = S.nuage(9, 0.0165); this.D = S.nuage(27, 0.0045); this.Bl = S.nuage(34, 0.0075, new THREE.SphereGeometry(1, 12, 8)); for (let i = 0; i < 9; i++) this.C.teinter(i, '#E7894A'); for (let i = 0; i < 27; i++) this.D.teinter(i, '#8A3E17'); for (let i = 0; i < 34; i++) this.Bl.teinter(i, '#6F9FD8')
    this.cal = S.cables(70, 6, 7); this.cals = Array.from({ length: 70 }, () => { const p: V3 = [(h() - 0.5) * 0.075, (h() - 0.5) * 0.27, (h() - 0.5) * 0.12], a = h() * 6.28, b = (h() - 0.5) * 2.4; return { p, q: [p[0] + 0.036 * Math.cos(a) * Math.cos(b), p[1] + 0.036 * Math.sin(a) * Math.cos(b), p[2] + 0.036 * Math.sin(b)], s: h() } })
    this.A = new Epanchement(S, 110, 0.0062, ['#D23B36', '#C22F2C', '#DE4B43'], 8, disque()); this.V = new Venue(S, 14, 0.0098, '#E8DDF2', '#7A4FB0', [0.06, 0.09, 0.02], [0.16, 0.16, 0.02])
  }
  poser(x: EtatOs) {
    const e = { perte: 0, fissure: 0, ecart: 0, cal: 0, dur: 0, demol: 0, constr: 0, sang: 0, defense: 0, t: 0, ...x }; this.e = e; const dx = (p: V3) => Math.sign(p[0] - 0.004) * e.ecart, ou = (p: V3) => P(p[0] + dx(p), p[1], p[2]), rr = 1 - 0.42 * e.perte
    this.E.forEach((q, i) => { const A = this.pt[q.a], B = this.pt[q.b], a = ou(A), b = ou(B), pts: V3[] = [], tr = (A[0] - 0.004) * (B[0] - 0.004) < 0 && 1 - (0.13 + (A[1] + B[1]) / 2) / 0.26 < e.fissure * 1.05, mal = lis(q.s * 0.75, q.s * 0.75 + 0.3, e.perte * 0.74), soude = tr ? e.cal : 0; for (let j = 0; j <= 8; j++) { const t = j / 8; pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 0.004 * Math.sin(t * 3.14) * (q.s - 0.5), a[2] + (b[2] - a[2]) * t]) } const R = q.r * rr * (1 - 0.5 * mal); this.K.poser(i, pts, (t) => { const m = 1 - Math.abs(t - 0.5) * 2; let r = R * (1 + 0.45 * (1 - m)); if (mal > 0.8 && m > 1 - (mal - 0.8) * 4.4) r = 1e-5; if (tr) r *= m > 0.8 ? 0.0001 + soude : 1; return Math.max(1e-5, r) }, (t) => (tr && Math.abs(t - 0.5) < 0.3 && e.cal < 0.8 ? '#B9604C' : melCol('#EADDBC', '#D9C49A', e.perte * 0.6))) }); this.K.fini()
    this.pt.forEach((p, i) => { const q = ou(p); this.N.poser(i, q, 0.0112 * rr * (1 - 0.25 * e.perte)) }); this.N.fini(); this.plaq.forEach((n, k) => n.poser((u, v) => { const x = (u - 0.5) * 0.42, s = k ? -1 : 1; return P(x + Math.sign(x - 0.004) * e.ecart, s * (0.104 + 0.004 * Math.sin(x * 30)), (v - 0.5) * 0.13) }, (u) => (e.fissure > (k ? 0.95 : 0.05) && Math.abs(u - 0.51) < 0.016 + e.ecart && e.cal < 0.9 ? '#A5523F' : '#EFE4C8')))
    for (const n of this.plaq) n.opacite(0.42)
    for (let i = 0; i < 9; i++) { const q = this.E[(i * 29 + 7) % this.E.length], A = ou(this.pt[q.a]), B = ou(this.pt[q.b]), s = 0.5 + 0.3 * Math.sin(e.t * 0.5 + i), k = lis((i / 9) * 0.6, (i / 9) * 0.6 + 0.4, e.demol), p: V3 = [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s + 0.012, A[2] + (B[2] - A[2]) * s + 0.012]; this.C.poser(i, p, [1.15 * k, 0.72 * k, 0.9 * k]); for (let j = 0; j < 3; j++) this.D.poser(i * 3 + j, [p[0] + (j - 1) * 0.0085, p[1] + 0.003, p[2] + 0.0135], k) } this.C.fini(); this.D.fini()
    for (let i = 0; i < 34; i++) { const q = this.E[(Math.floor(i / 5) * 37 + 11) % this.E.length], A = ou(this.pt[q.a]), B = ou(this.pt[q.b]), s = 0.14 + 0.18 * (i % 5), k = lis((i / 34) * 0.6, (i / 34) * 0.6 + 0.4, e.constr); this.Bl.poser(i, [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s + 0.0125, A[2] + (B[2] - A[2]) * s + 0.006], k) } this.Bl.fini()
    this.cals.forEach((q, i) => { const k = lis(q.s * 0.6, q.s * 0.6 + 0.4, e.cal) * (1 - 0.55 * lis(q.s * 0.5, q.s * 0.5 + 0.5, e.dur)), a = P(...q.p), b = P(...q.q); this.cal.poser(i, Array.from({ length: 7 }, (_, j) => [a[0] + ((b[0] - a[0]) * j) / 6, a[1] + ((b[1] - a[1]) * j) / 6, a[2] + ((b[2] - a[2]) * j) / 6] as V3), 0.0058 * k + 1e-5, melCol('#9CC4DB', '#EADDBC', e.dur)) }); this.cal.fini()
    this.A.poser(P(0, 0.02, 0.03), e.sang, [0.05, 0.12, 0.05], e.t); this.V.poser(e.defense, e.t, [0, 0, 0.016])
  }
  reperes(): Repere[] { const e = this.e, r: Repere[] = [{ t: 'Travée osseuse', p: P(-0.17, 0.05, 0.05), fixe: true }]; if ((e.demol ?? 0) > 0.5) r.push({ t: 'Ostéoclaste : démolit', p: P(...this.lieu(7)), fixe: true, doux: true }); if ((e.constr ?? 0) > 0.5) r.push({ t: 'Ostéoblastes : construisent', p: P(...this.lieu(11)), fixe: true, doux: true }); if ((e.fissure ?? 0) > 0.2 && (e.cal ?? 0) < 0.5) r.push({ t: 'Fissure', p: P(0.004, 0.1, 0.05), fixe: true }); if ((e.cal ?? 0) > 0.5) r.push({ t: (e.dur ?? 0) > 0.6 ? 'Os reconstruit' : 'Cal', p: P(0.01, 0.06, 0.06), fixe: true }); return r }
  private lieu(i: number): V3 { const q = this.E[i % this.E.length], A = this.pt[q.a], B = this.pt[q.b]; return [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 0.012, (A[2] + B[2]) / 2 + 0.015] }
}
export const spong = (S: Schema, f: (u: number, t: number) => EtatOs): Plan => { const O = new Spongieux(S); let t = 0; return { image(u, dt) { t += dt; O.poser({ t, ...f(u, t) }) }, reperes: () => O.reperes() } }
/** Réparation d'une fracture nette : caillot, cal mou, cal dur, remodelage. */
export const repare = (S: Schema) => spong(S, (u) => { const r = lis(0.25, 0.29, u); return { fissure: r * 1.1, ecart: 0.016 * r * (1 - lis(0.56, 0.7, u)), sang: lis(0.27, 0.4, u) * (1 - lis(0.55, 0.66, u)), defense: lis(0.38, 0.5, u) * (1 - lis(0.58, 0.7, u)), cal: lis(0.55, 0.72, u), dur: lis(0.72, 0.92, u), constr: lis(0.66, 0.78, u) * (1 - 0.6 * lis(0.94, 1, u)), demol: 0.6 * lis(0.82, 0.92, u) } })
export const LEGOS = [{ col: '#EADDBC', nom: 'Os' }, { col: '#9CC4DB', nom: 'Cal mou, cartilage' }, { col: '#E7894A', nom: 'Ostéoclaste : démolit l’os' }, { col: '#6F9FD8', nom: 'Ostéoblaste : construit l’os' }]
export const LIEN_REP = 'La réparation suit partout le même ordre : caillot, cal mou fait de cartilage, cal osseux, puis remodelage.'
export const FILMS: Processus[] = [
  maladie({
    id: 'fracture-fatigue', duree: 22, sources: ['fractureFatigue', 'fracture'], vue: cadre([-0.088, 0.04, 0.03], 0.34, -0.35, 1.05), large: 1.1,
    resume: 'Aucune chute : l’os se fissure à force d’efforts répétés. Il se démolit plus vite qu’il ne se reconstruit, jusqu’à casser en surface.',
    approfondi: 'À chaque séance, l’os subit des microfissures ; c’est normal, elles déclenchent sa rénovation. Mais les cellules qui enlèvent l’os abîmé travaillent en quelques semaines, celles qui le reconstruisent en quelques mois. Si l’on augmente les kilomètres pendant ce décalage, la fissure progresse. Les métatarsiens et le tibia sont les plus touchés chez les coureurs, danseurs et militaires. Un manque d’énergie, de vitamine D ou l’arrêt des règles fragilise l’os. La radiographie est souvent normale au début ; l’IRM montre la lésion plus tôt.',
    etapes: pas(`0|Os sain|Le deuxième métatarsien supporte une grande part de la poussée à chaque pas.
.14|Des milliers d’impacts|L’os fléchit à chaque appui. Des microfissures apparaissent et déclenchent un chantier de rénovation.
.32|La rénovation déborde|Les cellules qui démolissent vont plus vite que celles qui bâtissent. L’os devient temporairement poreux.
.5|La fissure|L’entraînement continue : une fente traverse la surface. La douleur est précise, sous un doigt.
.68|Le cal|Au repos relatif, un manchon d’os neuf se forme autour de la fissure et la consolide.
.86|Un os remodelé|En six à huit semaines environ, l’os se consolide. La reprise se fait par paliers.`, { 3: cadre([-0.09, 0.043, 0.042], 0.2, -0.35, 1.0), 4: cadre([-0.09, 0.043, 0.042], 0.2, -0.35, 1.0) }),
    limites: 'Les os du pied viennent du modèle. La fissure et le cal sont grossis. Le délai de guérison dépend de l’os : certains, comme le col du fémur, demandent beaucoup plus de prudence.',
    options: [oui('noms', 'Noms')], legende: LEGOS, structures: ['second-metatarsal-bone', 'tibia'],
    async corps(a) {
      const T = 'second-metatarsal-bone-r', X: V3 = [-0.0905, 0.043, 0.048], c = await Corps.faire(a, { montre: { sys: { squelette: 1 } }, vivantes: { [T]: { axe: [-0.05, -0.45, 0.89], tache: X } } }), h = c.halo(), p = c.piece[T], I = new THREE.Matrix4()
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt) { c.t += dt; const act = u > 0.14 && u < 0.62 ? 1 : 0, k = act * (0.5 - 0.5 * Math.cos(c.t * 5.5)), f = lis(0.5, 0.58, u) * (1 - lis(0.72, 0.86, u)), m = lis(0.32, 0.5, u) * (1 - lis(0.76, 0.94, u)), cal = lis(0.68, 0.8, u) * (1 - 0.55 * lis(0.88, 1, u)); c.rig!.poser({ 'cheville.d': 6 - 22 * k, 'orteils.d': 24 * k }); if (f > 0.02) p.casser(0.47, I, 0.018 * f, 0.09); else p.entier(); p.tacher('#CF4A3C', 0.75 * m, 0.02).gonfler(0.0026 * cal, 0.47, 0.13).cicatrice('#D9E3E4', 0.6 * cal); h.battre(c.t, c.pt(T, X), 0.024, 0.5 * Math.max(0.4 * m, f)) },
        reperes: (u, o) => (o.noms ? [c.rep('Deuxième métatarsien', T, false, [-0.09, 0.055, 0.03]), ...(u > 0.52 && u < 0.72 ? [c.rep('Fissure', T, false, X)] : u >= 0.72 ? [c.rep('Cal osseux', T, false, X)] : [])] : []), mesures: (u) => [['Os', u < 0.14 ? 'solide' : u < 0.32 ? 'microfissures' : u < 0.5 ? 'poreux' : u < 0.68 ? 'fissuré' : u < 0.86 ? 'entouré d’un cal' : 'consolidé']] }
    },
    micro: (S) => spong(S, (u) => ({ demol: lis(0.2, 0.34, u) * (1 - lis(0.62, 0.76, u)), perte: 0.45 * lis(0.26, 0.5, u) * (1 - lis(0.76, 0.96, u)), fissure: lis(0.46, 0.64, u), ecart: 0.004 * lis(0.5, 0.6, u) * (1 - lis(0.7, 0.8, u)), constr: lis(0.64, 0.78, u), cal: lis(0.68, 0.82, u), dur: lis(0.8, 0.94, u) })),
  }),
  maladie({
    id: 'osteoporose', duree: 22, sources: ['osteoporose', 'osteoporoseGen', 'os'], vue: cadre([0, 1.13, -0.03], 0.46, 1.15, 1.42), large: 0.85,
    resume: 'L’os est rénové en permanence. Avec l’âge, et surtout après la ménopause, on en détruit plus qu’on n’en refait : il devient poreux et casse pour un rien.',
    approfondi: 'Le squelette atteint sa masse maximale vers 20 à 30 ans, puis la perd lentement. Les œstrogènes freinent les cellules qui démolissent l’os ; leur chute à la ménopause accélère la perte pendant plusieurs années. Les travées s’amincissent, puis se rompent : le réseau perd ses étais. L’ostéoporose ne fait pas mal en elle-même ; ce sont les fractures du poignet, des vertèbres et du col du fémur qui la révèlent. L’ostéodensitométrie mesure la densité de l’os. Marche, renforcement, équilibre, calcium, vitamine D, arrêt du tabac et, si besoin, médicaments réduisent le risque de fracture.',
    etapes: pas(`0|Os dense|L’intérieur d’une vertèbre est un réseau de fines poutres, les travées, orientées pour porter la charge.
.16|Un os qui se rénove|Des ostéoclastes creusent l’os ancien, des ostéoblastes le remplacent. Chez l’adulte jeune, le bilan est équilibré.
.34|Le bilan devient négatif|Avec l’âge et la baisse des œstrogènes, la démolition l’emporte. Les travées s’amincissent.
.54|Le réseau se rompt|Des travées disparaissent et ne repousseront pas. L’os garde sa forme mais perd sa solidité.
.7|Le tassement|Se pencher ou porter un sac suffit : une vertèbre s’écrase vers l’avant. Le dos se voûte et la taille diminue.
.88|Freiner la perte|Activité en charge, apports suffisants, prévention des chutes et traitements ralentissent la perte d’os.`, { 4: cadre([0, 1.135, -0.03], 0.28, 1.25, 1.45) }),
    limites: 'Les vertèbres viennent du modèle ; le tassement est reconstruit. Le réseau de travées est un schéma simplifié. Le modèle est masculin : la maladie touche aussi les hommes, moins souvent.',
    options: [oui('noms', 'Noms')], legende: LEGOS, structures: ['vertebra-t12', 'vertebra-l1', 'femur', 'radius'],
    async corps(a) {
      const T = 'vertebra-t12', BRAS = c0(a, (q) => Math.abs(q[0]) > 0.045 && q[1] > 0.98), c = await Corps.faire(a, { montre: { sys: { squelette: 1 }, ids: [[BRAS, 0]] }, vivantes: { [T]: { axe: [0, 1, 0] } } }), h = c.halo(), p = c.piece[T], tous = c.a.systeme('squelette'); let v = ''
      return { montrer: (o) => { v = ''; return c.montrer(o) }, voir: (x) => c.voir(x), image(u, dt) { c.t += dt; const m = lis(0.34, 0.68, u), k = lis(0.7, 0.8, u), n = melCol('#E3D5B8', '#CDB68F', Math.round(m * 16) / 16); if (n !== v) { v = n; for (const s of tous) a.m.etat.couleur(s, m < 0.01 ? null as any : n); a.m.etat.sale() } p.teindre('#CDB68F', 0.7 * m).tasser(1.117, 0.52 * k, -0.034, 0.03).tacher('#C8463E', 0, 0.02); c.rig!.poser({ 'dos.flex': 16 * k + 6 * lis(0.8, 0.9, u) }); h.battre(c.t, [0, 1.138, -0.01], 0.05, 0.5 * k * (1 - lis(0.86, 0.96, u))) },
        reperes: (u, o) => (o.noms ? [c.rep(u > 0.74 ? 'Vertèbre tassée' : 'Douzième vertèbre thoracique', T, false, [0.012, 1.14, 0.0]), c.rep('Première vertèbre lombaire', 'vertebra-l1', true, [0.012, 1.105, 0.008])] : []), mesures: (u) => [['Démolition / construction', u < 0.34 ? 'à l’équilibre' : u < 0.88 ? 'démolition plus rapide' : 'perte ralentie'], ['Vertèbre', u < 0.72 ? 'hauteur normale' : 'écrasée vers l’avant']] }
    },
    micro: (S) => spong(S, (u) => ({ perte: lis(0.32, 0.72, u), demol: 0.45 * lis(0.14, 0.22, u) + 0.55 * lis(0.34, 0.5, u) * (1 - 0.6 * lis(0.88, 1, u)), constr: 0.8 * lis(0.16, 0.26, u) * (1 - 0.6 * lis(0.36, 0.5, u) * (1 - lis(0.88, 1, u))) })),
  }),
  maladie({
    id: 'col-femur', duree: 20, sources: ['colFemur', 'hanche', 'fracture'], vue: cadre([-0.09, 0.84, 0.0], 0.42, -0.25, 1.45), large: 0.95, nomMicro: 'La réparation',
    resume: 'Une simple chute de sa hauteur peut casser le col du fémur quand l’os est fragile. La jambe se raccourcit, tourne vers l’extérieur et ne porte plus.',
    approfondi: 'Le col relie la tête du fémur au reste de l’os. La tête est nourrie par de petites artères qui longent ce col : quand la fracture se déplace, elles peuvent être rompues et la tête risque de mourir, c’est la nécrose. Voilà pourquoi on opère le plus souvent dans les 24 à 48 heures : on fixe l’os par des vis, ou on remplace la tête, voire toute l’articulation, par une prothèse. Se lever tôt après l’opération évite les complications de l’alitement. Prévenir les chutes et traiter l’ostéoporose sont aussi importants que l’opération.',
    etapes: pas(`0|Hanche saine|La tête du fémur, portée par le col, roule dans la cavité du bassin. De fines artères la nourrissent.
.14|La chute|Le côté de la hanche heurte le sol. Sur un os fragilisé par l’ostéoporose, le choc suffit.
.27|La fracture|Le col casse. Les muscles tirent la cuisse vers le haut : la jambe est plus courte et tourne vers l’extérieur.
.46|La tête menacée|Les artères qui longent le col sont étirées ou rompues. Sans sang, la tête du fémur peut mourir.
.62|L’opération|Selon la fracture et la personne, on fixe le col avec des vis ou on pose une prothèse.
.8|Se relever vite|Lever précoce, kinésithérapie, prévention des chutes et traitement de l’os fragile.`, { 2: cadre([-0.09, 0.85, 0.0], 0.26, -0.25, 1.45), 3: cadre([-0.09, 0.86, 0.0], 0.22, -0.25, 1.45) }),
    limites: 'Les os viennent du modèle ; la fracture, les artères du col et les vis sont reconstruites. Les gestes chirurgicaux sont montrés dans leur principe seulement.',
    options: [{ id: 'op', nom: 'Traitement', type: 'choix', v: 'vis', options: [{ id: 'vis', nom: 'Vis' }, { id: 'prothese', nom: 'Prothèse' }] }, oui('noms', 'Noms')], legende: LEGOS, structures: ['femur', 'hip-bone', 'medial-circumflex-femoral-artery'],
    async corps(a) {
      const T = 'femur-r', H: V3 = [-0.082, 0.863, -0.005], D: V3 = [-0.8, -0.57, -0.17], c = await Corps.faire(a, { fixe: true, montre: { sys: { squelette: 1 } }, vivantes: { [T]: { long: (p) => (p[0] - H[0]) * D[0] + (p[1] - H[1]) * D[1] + (p[2] - H[2]) * D[2] } } }), h = c.halo(), f = c.halo('#F2A60C'), p = c.piece[T], bas = c.os((q) => q[0] < -0.02 && q[1] < 0.62, T), sg = new Epanchement(c.S, 90, 0.00075, SANG), ar = c.S.cables(6, 24, 7)
      const vis = [0, 1, 2].map((i) => c.S.tube([[-0.142, 0.812 + i * 0.011, -0.012 + (i % 2) * 0.012], [-0.08, 0.86 + (i - 1) * 0.008, -0.006 + (i % 2) * 0.008]], 0.0027, '#8E99A8')), pt = c.S.sphere([-0.082, 0.863, -0.005], 0.0245, '#C9D0DA'), tg = c.S.tube([[-0.086, 0.86, -0.005], [-0.106, 0.842, -0.008], [-0.118, 0.8, -0.006], [-0.117, 0.72, 0]], (t) => 0.0085 - 0.004 * t, '#AEB7C4'); void tg
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt, o) { c.t += dt; const r = lis(0.27, 0.33, u), rem = lis(0.6, 0.7, u), k = r * (1 - rem), pr = o.op === 'prothese', M = rigide([-0.112, 0.84, -0.01], [0, 1, 0], 0, [-0.006 * k, 0.019 * k, -0.004 * k]).multiply(rigide([-0.112, 0.84, -0.01], [0, 1, 0], -24 * k)), op = lis(0.66, 0.76, u); if (r > 0.01) p.casser(0.195, M, 0.004 * r * (1 - lis(0.78, 0.95, u)), 0.03); else p.entier(); c.deplacer(bas, k > 0.002 ? M : null)
        f.poser([-0.158, 0.82, -0.01], 0.05, 0.6 * lis(0.12, 0.2, u) * (1 - lis(0.28, 0.36, u))); h.battre(c.t, [-0.1, 0.852, -0.005], 0.045, 0.45 * lis(0.26, 0.32, u) * (1 - lis(0.62, 0.76, u))); sg.poser([-0.1, 0.848, 0.008], lis(0.3, 0.44, u) * (1 - lis(0.6, 0.72, u)), [0.014, 0.012, 0.01], c.t); vis.forEach((v, i) => { v.opacite(pr ? 0 : op); v.obj.visible = !pr && op > 0.01; v.obj.position.set(-0.05 * (1 - lis(0.66 + i * 0.02, 0.76 + i * 0.02, u)), -0.035 * (1 - lis(0.66 + i * 0.02, 0.76 + i * 0.02, u)), 0) }); pt.obj.visible = tg.obj.visible = pr && op > 0.01; pt.opacite(op); tg.opacite(op); p.opacite(1 - 0.5 * op)
        const m = lis(0.33, 0.46, u); for (let i = 0; i < 6; i++) { ar.poser(i, Array.from({ length: 25 }, (_, j) => { const s = j / 24; let d: number, an: number; if (i === 5) { d = 0.05 + 0.003 * Math.sin(s * 9); an = -1.5 + 3 * s } else { const q = -1.1 + i * 0.55; d = 0.05 - 0.036 * s; an = q + 0.16 * Math.sin(s * 7 + i * 2) } const R = 0.0165 + 0.0035 * Math.abs(d - 0.03) / 0.02 + (i === 5 ? 0.0015 : 0), n1: V3 = [0.58, -0.81, 0], bas = i === 5 || s < 0.45 ? k : 0; return [H[0] + D[0] * d + R * Math.sin(an) * n1[0] - 0.006 * bas, H[1] + D[1] * d - R * Math.sin(an) * n1[1] * -1 + 0.017 * bas, H[2] + D[2] * d + R * Math.cos(an) + 0.0008] as V3 }), (t) => (i < 5 && r > 0.05 && t > 0.4 && t < 0.54 ? 1e-5 : (i === 5 ? 0.0009 : 0.00065) * (1 - 0.3 * t)), (t) => (i < 5 && t > 0.5 && m > 0.3 ? melCol('#D8403C', '#8A8A92', lis(0.44, 0.56, u)) : '#D8403C')) } ar.fini(); ar.opacite(pr ? 1 - op : 1) },
        reperes: (u, o) => (o.noms ? [{ t: 'Tête du fémur', p: [-0.076, 0.872, 0.016], fixe: true }, { t: u > 0.3 && u < 0.62 ? 'Col cassé' : 'Col du fémur', p: [-0.1, 0.846, 0.008], fixe: true }, ...(u > 0.42 && u < 0.64 ? [{ t: 'Artères rompues', p: [-0.092, 0.862, 0.014] as V3, fixe: true, doux: true }] : []), ...(u > 0.74 ? [{ t: o.op === 'vis' ? 'Vis' : 'Prothèse', p: (o.op === 'vis' ? [-0.128, 0.825, 0.0] : [-0.108, 0.838, 0.005]) as V3, fixe: true }] : [])] : []), mesures: (u) => [['Longueur de la jambe', u < 0.28 || u > 0.72 ? 'normale' : 'raccourcie'], ['Appui', u < 0.27 ? 'possible' : u < 0.8 ? 'impossible' : 'repris avec de l’aide']] }
    },
    micro: repare,
  }),
  maladie({
    id: 'poignet-casse', duree: 20, sources: ['poignet', 'fracture'], vue: cadre([-0.258, 0.88, 0.0], 0.4, -1.45, 1.42), large: 0.9, nomMicro: 'La réparation',
    resume: 'En tombant, on tend la main pour se retenir. Le choc remonte dans le radius, qui casse juste au-dessus du poignet et bascule vers l’arrière.',
    approfondi: 'C’est l’une des fractures les plus fréquentes. Dans la forme classique, dite de Pouteau-Colles, le fragment bascule vers le dos de la main et donne un aspect en « dos de fourchette ». On vérifie toujours la sensibilité des doigts, car le nerf médian passe juste devant. Un plâtre suffit si l’os est bien aligné ou peut être remis en place ; sinon, une plaque le fixe. Chez l’enfant, l’os plie parfois sans se rompre complètement : c’est la fracture en « bois vert ». Après 50 ans, une fracture du poignet pour une simple chute doit faire chercher une ostéoporose. ' + LIEN_REP,
    etapes: pas(`0|Poignet sain|Le radius porte l’essentiel de l’appui de la main. Son extrémité large est faite d’os spongieux.
.14|La chute|La main se tend, paume vers le sol. Tout le poids du corps arrive sur le poignet plié vers l’arrière.
.27|La fracture|Le radius casse à deux ou trois centimètres de l’articulation. Le fragment recule et se redresse.
.42|Le gonflement|Un hématome se forme et le poignet se déforme. On contrôle la circulation et la sensibilité des doigts.
.58|Remettre l’os en place|L’os est réaligné puis maintenu, par un plâtre ou une plaque, environ six semaines.
.78|Consolider et bouger|Le cal se durcit. Les doigts bougent dès le premier jour, puis le poignet retrouve sa mobilité.`, { 2: cadre([-0.258, 0.865, 0.0], 0.26, -1.45, 1.42) }),
    limites: 'Les os viennent du modèle ; le déplacement du fragment est reconstruit et un peu accentué.',
    options: [oui('noms', 'Noms')], legende: LEGOS, structures: ['radius', 'ulna', 'median-nerve'],
    async corps(a) {
      const T = 'radius-r', c = await Corps.faire(a, { fixe: true, montre: { sys: { squelette: 1 }, ids: [[c0(a, (q) => q[0] > -0.2), 0]] }, vivantes: { [T]: { axe: [-0.12, -1, 0.08] } } }), h = c.halo(), f = c.halo('#F2A60C'), p = c.piece[T], main = c.os((q) => q[0] < -0.2 && q[1] < 0.862, T, 'ulna-r'), sg = new Epanchement(c.S, 90, 0.0007, SANG), X: V3 = [-0.262, 0.882, 0.012], pl = c.S.nappe(40, 40, '#F4F6FA', 0.42)
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt) { c.t += dt; const r = lis(0.27, 0.32, u), k = r * (1 - lis(0.58, 0.66, u)), M = rigide(X, [1, 0, 0], 24 * k, [0, 0.005 * k, -0.0085 * k]), cal = lis(0.78, 0.9, u), pla = lis(0.64, 0.7, u) * (1 - lis(0.84, 0.9, u)); if (r > 0.01) p.casser(0.878, M, 0.006 * r * (1 - cal), 0.05); else p.entier(); p.gonfler(0.0018 * cal * (1 - 0.5 * lis(0.92, 1, u)), 0.878, 0.05); c.deplacer(main, k > 0.002 ? M : null)
        f.poser([-0.262, 0.79, 0.02], 0.06, 0.55 * lis(0.12, 0.2, u) * (1 - lis(0.28, 0.36, u))); h.battre(c.t, X, 0.04, 0.5 * lis(0.26, 0.32, u) * (1 - lis(0.62, 0.76, u))); sg.poser(X, lis(0.3, 0.46, u) * (1 - lis(0.58, 0.7, u)), [0.016, 0.02, 0.013], c.t); pl.poser((s, v) => { const y = 0.83 + 0.17 * s, w = v * Math.PI * 2, L = 0.032 + 0.006 * s; return [-0.254 + 0.03 * (s - 0.3) * 0.4 + L * Math.cos(w), y, 0.012 - 0.014 * s + (0.023 + 0.005 * s) * Math.sin(w)] }); pl.opacite(0.3 * pla) },
        reperes: (u, o) => (o.noms ? [{ t: 'Radius', p: [-0.262, 0.93, 0.008], fixe: true }, ...(u > 0.29 ? [{ t: u < 0.58 ? 'Fracture' : u < 0.8 ? 'Os réaligné' : 'Cal osseux', p: X, fixe: true }] : []), ...(u > 0.65 && u < 0.88 ? [{ t: 'Plâtre', p: [-0.275, 0.96, 0.02] as V3, fixe: true, doux: true }] : []), c.rep('Ulna', 'ulna-r', true, [-0.236, 0.9, -0.012])] : []), mesures: (u) => [['Radius', u < 0.27 ? 'intact' : u < 0.58 ? 'cassé, fragment basculé' : u < 0.78 ? 'réaligné et maintenu' : 'consolidé']] }
    },
    micro: repare,
  }),
  maladie({
    id: 'clavicule-cassee', duree: 18, sources: ['clavicule', 'fracture'], vue: cadre([-0.09, 1.39, 0.02], 0.5, -0.1, 1.38), large: 1.15, nomMicro: 'La réparation',
    resume: 'Une chute sur l’épaule, à vélo ou au ski, casse souvent la clavicule en son milieu. Un muscle du cou soulève un bout, le poids du bras abaisse l’autre.',
    approfondi: 'La clavicule est le seul os qui relie le bras au tronc. Son tiers moyen, mince et sans muscle pour le protéger, est le point faible. Le muscle sterno-cléido-mastoïdien tire le fragment interne vers le haut, tandis que l’épaule descend et se rapproche du thorax. La plupart de ces fractures guérissent avec une simple écharpe. Une opération se discute si les bouts sont très écartés, si la peau est menacée ou s’il existe plusieurs fragments. Une bosse peut rester visible sans gêner. ' + LIEN_REP,
    etapes: pas(`0|Clavicule saine|En forme de S, elle maintient l’épaule écartée du thorax.
.14|Le choc sur l’épaule|La force passe dans l’os et le plie. Il cède en son point le plus mince.
.27|La fracture|Le bout interne est tiré vers le haut par un muscle du cou, le bout externe descend avec le bras.
.45|Au repos|Une écharpe soulage le poids du bras. Un cal mou se forme en deux à trois semaines.
.68|Le cal osseux|Le cartilage du cal devient de l’os. Les deux bouts sont soudés en six à douze semaines environ.
.86|Le remodelage|L’os s’affine pendant des mois. Une petite bosse peut rester, sans conséquence.`),
    limites: 'Les os et le muscle viennent du modèle ; le déplacement des fragments est reconstruit.',
    options: [oui('noms', 'Noms')], legende: LEGOS, structures: ['clavicle', 'sternocleidomastoid-muscle', 'scapula'],
    async corps(a) {
      const T = 'clavicle-r', c = await Corps.faire(a, { fixe: true, montre: { sys: { squelette: 1 }, ids: [[['sternocleidomastoid-muscle-r'], 0.92]] }, vivantes: { [T]: { axe: [-1, 0, -0.3] } } }), h = c.halo(), f = c.halo('#F2A60C'), p = c.piece[T], ep = c.os((q) => q[0] < -0.1 && ((q[1] < 1.42 && q[0] < -0.19) || q[0] < -0.16), T), sc = a.sids('scapula-r', 'humerus-r', 'articular-cartilage-of-head-of-humerus-r', 'articular-cartilage-of-glenoid-cavity-r', 'glenoid-labrum-r'), tout = [...new Set([...ep, ...sc])], sg = new Epanchement(c.S, 60, 0.0007, SANG), X: V3 = [-0.08, 1.411, 0.012]
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt) { c.t += dt; const r = lis(0.27, 0.33, u), k = r * (1 - 0.72 * lis(0.42, 0.6, u)), cal = lis(0.46, 0.7, u), M = rigide([-0.15, 1.4, -0.035], [0, 0, 1], -5 * k, [0.013 * k, -0.011 * k, 0.002 * k]); if (r > 0.01) p.casser(0.46, M, 0.012 * r * (1 - lis(0.64, 0.8, u)), 0.09); else p.entier(); p.gonfler(0.0052 * cal * (1 - 0.6 * lis(0.84, 1, u)), 0.46, 0.09).cicatrice(melCol('#9CC4DB', '#E4D7B6', lis(0.66, 0.8, u)), 0.8 * cal * (1 - lis(0.9, 1, u))); c.deplacer(tout, k > 0.002 ? rigide([0, 0, 0], [0, 1, 0], 0, [0.013 * k, -0.012 * k, 0]) : null)
        f.poser([-0.205, 1.39, -0.02], 0.06, 0.6 * lis(0.12, 0.2, u) * (1 - lis(0.28, 0.36, u))); h.battre(c.t, X, 0.04, 0.5 * lis(0.26, 0.32, u) * (1 - lis(0.56, 0.74, u))); sg.poser(X, lis(0.3, 0.42, u) * (1 - lis(0.52, 0.66, u)), [0.016, 0.012, 0.012], c.t) },
        reperes: (u, o) => (o.noms ? [{ t: 'Clavicule', p: [-0.04, 1.402, 0.03], fixe: true }, c.rep('Sterno-cléido-mastoïdien', 'sternocleidomastoid-muscle-r', true, [-0.035, 1.46, 0.025]), ...(u > 0.3 ? [{ t: u < 0.46 ? 'Fracture' : u < 0.68 ? 'Cal mou' : 'Cal osseux', p: X, fixe: true }] : [])] : []), mesures: (u) => [['Clavicule', u < 0.27 ? 'intacte' : u < 0.45 ? 'cassée' : u < 0.68 ? 'cal mou' : u < 0.86 ? 'cal osseux' : 'remodelée']] }
    },
    micro: repare,
  }),
  maladie({
    id: 'scoliose', duree: 16, sources: ['scoliose'], vue: cadre([0, 1.18, -0.05], 1.15, 3.14, 1.48), large: 0.75,
    resume: 'La colonne se courbe sur le côté et ses vertèbres tournent sur elles-mêmes. C’est une déformation en trois dimensions, qui progresse surtout à la puberté.',
    approfondi: 'On parle de scoliose à partir d’une courbure latérale de 10 degrés, mesurée sur une radiographie par l’angle de Cobb. Dans la plupart des cas, elle apparaît à l’adolescence sans cause connue : elle est dite idiopathique, avec une part héréditaire. La rotation des vertèbres entraîne les côtes : en se penchant en avant, une bosse apparaît d’un côté, la gibbosité. Ni le cartable ni une mauvaise posture ne créent une scoliose. Selon l’angle et la croissance restante, on surveille, on porte un corset, ou on opère les formes les plus marquées. Le sport est encouragé.',
    etapes: pas(`0|Colonne droite|De dos, les vertèbres s’alignent de la tête au bassin.
.16|Une courbure apparaît|Le plus souvent à l’adolescence, sans douleur et sans cause retrouvée.
.36|Les vertèbres tournent|En s’inclinant, elles pivotent. Les côtes suivent et forment une bosse visible quand on se penche en avant.
.58|La croissance l’aggrave|Pendant la poussée de croissance, l’angle peut augmenter vite : c’est le moment où l’on surveille de près.
.8|Surveiller et freiner|Un corset peut éviter que la courbe augmente. Les formes importantes sont parfois opérées.`),
    limites: 'La colonne vient du modèle ; la courbure est reconstruite et sert d’exemple. Chaque scoliose a sa forme.',
    options: [{ id: 'angle', nom: 'Courbure', type: 'curseur', v: 35, min: 10, max: 60, pas: 5, unite: '°' }, oui('noms', 'Noms')], structures: ['vertebra-t8', 'vertebra-l1'],
    async corps(a) {
      const c = await Corps.faire(a, { montre: { sys: { squelette: 1 } } }), V = a.systeme('squelette', 'articulations').filter((s) => /^(vertebra|intervertebral-disc)-(t|l)/.test(a.atlas.idDe(s))), h = c.halo('#F2A60C'); let v = -1
      return { montrer: (o) => { v = -1; return c.montrer(o) }, voir: (x) => c.voir(x), image(u, dt, o) { c.t += dt; const k = (0.32 * lis(0.16, 0.34, u) + 0.68 * lis(0.56, 0.8, u)) * (+o.angle / 35), r = lis(0.34, 0.54, u) * (0.45 + 0.55 * lis(0.56, 0.8, u)) * (+o.angle / 35); c.rig!.poser({ 'lombaire.incl': 19 * k, 'dosbas.incl': -36 * k, 'doshaut.incl': 17 * k, 'dosbas.rot': 17 * r, 'doshaut.rot': -14 * r }); const n = Math.round(lis(0.16, 0.3, u) * 12) / 12; if (n !== v) { v = n; for (const s of V) a.m.etat.couleur(s, n < 0.05 ? null as any : melCol('#DCCFB2', '#8E86E8', n * 0.8)); a.m.etat.sale() } h.poser(c.pt('eighth-rib-r', [-0.09, 1.24, -0.11]), 0.07, 0.4 * lis(0.38, 0.48, u) * (1 - lis(0.56, 0.62, u))) },
        reperes: (u, o) => (o.noms ? [c.rep('Vertèbre thoracique', 'vertebra-t8', false, [0, 1.26, -0.1]), c.rep('Vertèbre lombaire', 'vertebra-l3', true), ...(u > 0.38 && u < 0.62 ? [c.rep('Côtes soulevées', 'eighth-rib-r', false, [-0.09, 1.24, -0.11])] : [])] : []), mesures: (u, o) => [['Courbure', `${Math.round((0.32 * lis(0.16, 0.34, u) + 0.68 * lis(0.56, 0.8, u)) * +o.angle)}° environ`], ['Prise en charge habituelle', +o.angle < 20 ? 'surveillance' : +o.angle < 45 ? 'surveillance ou corset' : 'avis chirurgical']] }
    },
  }),
  maladie({
    id: 'hallux-valgus', duree: 16, sources: ['halluxValgus'], vue: cadre([-0.085, 0.03, 0.07], 0.32, 0.0, 0.42), large: 0.95,
    resume: 'Le premier métatarsien part vers l’intérieur du pied et le gros orteil dévie vers les autres. Une bosse apparaît à la base de l’orteil et frotte dans la chaussure.',
    approfondi: 'Le nom courant est « oignon ». L’hérédité, la forme du pied et la souplesse des ligaments comptent beaucoup ; les chaussures étroites à talon aggravent la déformation. La bosse n’est pas un os qui pousse : c’est surtout la tête du métatarsien qui dépasse, recouverte d’une bourse irritée. Une fois déviés, les tendons tirent de travers et entretiennent le mouvement. Une chaussure large et des orthèses soulagent sans redresser l’orteil ; l’opération réaligne les os quand la douleur gêne la vie quotidienne.',
    etapes: pas(`0|Pied sain|Le gros orteil prolonge son métatarsien. Il porte une grande part de la poussée à chaque pas.
.18|Le métatarsien s’écarte|Peu à peu, le premier métatarsien glisse vers l’intérieur du pied et l’avant-pied s’élargit.
.4|L’orteil dévie|Le gros orteil bascule vers les autres. Les tendons, décalés, tirent dans le mauvais sens.
.6|La bosse s’irrite|La tête du métatarsien frotte dans la chaussure. La peau rougit et une bourse gonfle.
.8|Soulager ou corriger|Chaussures larges, orthèses et exercices calment la douleur. L’opération réaligne les os si besoin.`),
    limites: 'Les os viennent du modèle ; la déviation est reconstruite. L’évolution réelle prend des années.',
    options: [oui('noms', 'Noms')], structures: ['first-metatarsal-bone', 'proximal-phalanx-of-first-finger-of-foot'],
    async corps(a) {
      const M1 = 'first-metatarsal-bone-r', PH = ['proximal-phalanx-of-first-finger-of-foot-r', 'distal-phalanx-of-first-finger-of-foot-r'], c = await Corps.faire(a, { fixe: true, montre: { sys: { squelette: 1 }, ids: [[['articular-cartilages-of-foot-r'], 0]] } }), h = c.halo(), B: V3 = [-0.069, 0.05, 0.022], J: V3 = [-0.0735, 0.0215, 0.083], b = c.S.sphere([-0.06, 0.026, 0.082], 0.0075, '#E3655A', 0.55, [0.8, 1, 1.3])
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt) { c.t += dt; const op = lis(0.88, 0.97, u) * 0.85, m = lis(0.18, 0.44, u) * (1 - op), d = lis(0.38, 0.62, u) * (1 - op), A = rigide(B, [0, 1, 0], 11 * m), v = new THREE.Vector3(...J).applyMatrix4(A), Q = rigide([v.x, v.y, v.z], [0, 1, 0], -(32 * d)).multiply(A); c.deplacer([M1], m > 0.002 ? A : null); c.deplacer(PH, m > 0.002 ? Q : null); const q: V3 = [v.x + 0.013, v.y + 0.003, v.z - 0.001], i = lis(0.6, 0.7, u) * (1 - lis(0.82, 0.92, u)); b.obj.position.set(...q); b.opacite(0.6 * i); h.battre(c.t, q, 0.022, 0.5 * i) },
        reperes: (u, o) => (o.noms ? [c.rep('Premier métatarsien', M1, false, [-0.071, 0.042, 0.045]), c.rep('Gros orteil', PH[0], true, [-0.0755, 0.024, 0.1]), ...(u > 0.46 && u < 0.86 ? [{ t: 'Os sésamoïde resté en place', p: [-0.079, 0.016, 0.08] as V3, fixe: true, doux: true }] : []), ...(u > 0.62 && u < 0.86 ? [c.rep('Bosse irritée', M1, false, [-0.062, 0.025, 0.082])] : [])] : []), mesures: (u) => [['Gros orteil', u < 0.38 ? 'aligné' : u < 0.88 ? 'dévié vers les autres' : 'réaligné']] }
    },
  }),
]

