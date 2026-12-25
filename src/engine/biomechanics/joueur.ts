/** Lecteur de mouvements : temps, vitesse, sens, phases, état de contraction calculé depuis la longueur des muscles. */
import { LARGEURS } from '@/data/mouvements/largeurs'
import { coteDe, MUSCLES, sidsMuscle } from '@/data/mouvements'
import { relu } from '@/data/mouvements/travail'
import type { Image, Mouvement, Role, RoleMuscle } from '@/data/mouvements/types'
import type { V3 } from '@/data/atlas'
import type { Camera, PoseCamera } from '../camera/camera'
import type { Contexte } from '../partage'
import { obtenirRig, type Rig } from '../skeleton/rig'
import type { Pose } from '../skeleton/squelette'
import { Decor } from './decor'
import { glisser, type Partie } from './poignees'
export type Contraction = 'raccourcit' | 'allonge' | 'stable'
export interface CourbeMuscle { cle: string; sids: number[]; l: Float32Array; min: number; max: number }
export const N = 60
export interface Etirement { cle: string; nom: string; cote: 'droit' | 'gauche' | null; sids: number[]; /** longueur rapportée au corps debout */ x: number }
export interface Bilan { longs: Etirement[]; courts: Etirement[] }
export const CONTRACTION: Record<Contraction, { nom: string; court: string; actif: string }> = { raccourcit: { nom: 'se raccourcit', court: 'se raccourcit', actif: 'contraction concentrique' }, allonge: { nom: 's’allonge', court: 's’allonge', actif: 'contraction excentrique : il freine' }, stable: { nom: 'garde sa longueur', court: 'stable', actif: 'contraction isométrique' } }
export class Joueur {
  mv: Mouvement | null = null; u = 0; vitesse = 1; sens: 1 | -1 = 1; boucle = true; lecture = false; courbes = new Map<string, CourbeMuscle>(); mesures = new Map<string, Float32Array>(); decor: Decor; ajout: Pose | null = null; /** Le dernier instant rejoint le premier ; sinon la boucle marque un temps d'arrêt avant de recommencer. */ private cyclique = true; private repos = 0; private libre: Pose | null = null; private ecoute = new Set<() => void>();
  constructor(public c: Contexte, public rig: Rig) { this.decor = new Decor(c.m); c.m.surImage.add(this.avancer) }
  on(f: () => void) { this.ecoute.add(f); return () => { this.ecoute.delete(f) } }
  private dire() { this.ecoute.forEach((f) => f()) }
  charger(mv: Mouvement) { this.mv = mv; this.u = 0; this.libre = null; this.ajout = null; this.decor.vider(); this.repos = 0; const a = mv.image(0).P, b = mv.image(0.99999).P; this.cyclique = [...new Set([...Object.keys(a), ...Object.keys(b)])].every((k) => Math.abs((a[k] ?? 0) - (b[k] ?? 0)) < (k.startsWith('racine') ? 0.05 : 6)); this.analyser(); this.appliquer() }
  /** Parcourt un cycle complet pour connaître à l'avance longueurs musculaires et angles. */
  private analyser() {
    const mv = this.mv!, { rig, c } = this, tous0 = [...mv.muscles, ...mv.phases.flatMap((p) => p.roles ?? [])]; this.courbes.clear(); this.mesures.clear()
    for (const e of tous0) { const k = e[0]; if (this.courbes.has(k)) continue; const sids = sidsMuscle(c.atlas, k, coteDe(mv, e)).filter((s) => rig.lignes.has(s)); if (sids.length) this.courbes.set(k, { cle: k, sids, l: new Float32Array(N + 1), min: 9, max: 0 }) }
    const mes = this.clesMesure(); for (const k of mes) this.mesures.set(k, new Float32Array(N + 1)); const v = [...this.courbes.values()], tous = [...new Set(v.flatMap((x) => x.sids))]
    for (let i = 0; i <= N; i++) { const im = mv.image(i === N ? 0.99999 : i / N), lon = rig.sonder(im.P, im.O, tous); for (const x of v) { const y = x.sids.reduce((a, s) => a + lon.get(s)!, 0) / x.sids.length; x.l[i] = y; x.min = Math.min(x.min, y); x.max = Math.max(x.max, y) } for (const k of mes) this.mesures.get(k)![i] = this.angle(k) }
  }
  clesMesure(): string[] { return this.mv?.mesures?.map((x) => x[1]) ?? [] }
  /** Valeur courante d'un angle de la pose. */
  angle(k: string): number { const P = this.rig.sq.P, m = /^(.*)\.([dg])$/.exec(k); return P[k] ?? (m ? P[m[1]] : P[`${k}.d`]) ?? 0 }
  private image(): Image { const mv = this.mv!; if (this.libre) return { P: this.libre, acc: () => [] }; return mv.image(Math.min(0.99999, this.u)) }
  appliquer() { if (!this.mv) return; const im = this.image(), P = this.ajout ? { ...im.P, ...this.ajout } : im.P; this.rig.poser(P, im.O); this.decor.poser(im.acc?.(this.rig.sq) ?? [], this.rig.sq); this.c.ctl.etiquettes?.placer(); this.dire() }
  aller(u: number) { this.libre = null; this.u = u < 0 ? 0 : u > 1 ? 1 : u; this.appliquer() }
  /** Curseur d'angle d'un mouvement articulaire : pose exacte, hors du déroulé. */
  angleLibre(x: number) { const a = this.mv?.angle; if (!a) return; this.lecture = false; this.libre = a.pose(x); this.appliquer() }
  /** Pose tenue à la main : départ de la pose affichée, puis chaque poignée tirée la modifie. */
  poserLibre(P: Pose = { ...this.rig.sq.P }) { this.lecture = false; this.libre = P; this.appliquer() }
  tirer(partie: Partie, cible: V3): string[] { if (!this.libre) this.poserLibre(); const r = glisser(this.rig.sq, this.libre!, partie, cible); this.libre = r.P; this.appliquer(); return r.limites }
  reprendre() { this.libre = null; this.appliquer() }
  /** Muscles que la pose étire et raccourcit le plus, par rapport au corps debout ; les deux côtés sont réunis quand ils se valent. */
  bilan(n = 6): Bilan {
    const tous: Etirement[] = [], at = this.c.atlas, cles = Object.keys(MUSCLES).map((k) => ({ k, l: (['r', 'l'] as const).map((s) => sidsMuscle(at, k, s).filter((x) => this.rig.lignes.has(x) && at.structures[x].cote === s)) })), L = this.rig.sonder({ ...this.rig.sq.P }, undefined, [...new Set(cles.flatMap((x) => x.l.flat()))]); this.appliquer()
    for (const { k, l } of cles) { const [r, g] = l.map((s) => (s.length ? s.reduce((a, x) => a + L.get(x)!, 0) / s.length : null)), nom = MUSCLES[k][0]; if (r !== null && g !== null && Math.abs(r - g) < 0.03) tous.push({ cle: k, nom, cote: null, sids: l.flat(), x: (r + g) / 2 }); else { if (r !== null) tous.push({ cle: k, nom, cote: 'droit', sids: l[0], x: r }); if (g !== null) tous.push({ cle: k, nom, cote: 'gauche', sids: l[1], x: g }) } }
    const garder = (l: Etirement[]) => { const vus = new Set<number>(), o: Etirement[] = []; for (const e of l) { if (o.length === n) break; if (e.sids.some((s) => vus.has(s))) continue; e.sids.forEach((s) => vus.add(s)); o.push(e) } return o }
    return { longs: garder(tous.filter((e) => e.x > 1.05).sort((a, b) => b.x - a.x)), courts: garder(tous.filter((e) => e.x < 0.95).sort((a, b) => a.x - b.x)) }
  }
  get enLibre() { return !!this.libre }
  /** Instant du cycle où l'angle mesuré est le plus proche de la valeur voulue, près de l'instant courant. */
  allerAngle(k: string, x: number) { const t = this.mesures.get(k); if (!t) return; let b = 0, s = 1e9; for (let i = 0; i < N; i++) { const a = t[i], z = t[i + 1], f = z !== a ? Math.min(1, Math.max(0, (x - a) / (z - a))) : 0, e = Math.abs(a + (z - a) * f - x), p = (i + f) / N, c = e + Math.abs(p - this.u) * 0.8; if (c < s) { s = c; b = p } } this.lecture = false; this.aller(b) }
  /** Dernier instant d'un extrait : la lecture s'y arrête et la pose est tenue. */ private borne: number | null = null
  /** Joue le geste de « de » à « a », une seule fois, assez lentement pour être suivi. Sans bornes, le geste entier tourne en boucle. */
  extraire(de?: number, a?: number, jouer = true) {
    if (!this.mv) return; if (de === undefined || a === undefined) { this.borne = null; this.vitesse = 1; if (jouer) this.jouer(); else this.aller(this.u); return }
    this.borne = a; this.vitesse = Math.min(1, ((a - de) * this.mv.duree) / 1.5); if (!jouer || a <= de) { this.lecture = false; this.aller(a); return } if (Math.abs(this.u - de) > 0.012) this.aller(de); this.libre = null; this.lecture = true; this.c.m.demander(); this.dire()
  }
  /** Ce que fait un muscle entre deux instants : changement net de longueur, ou pente au milieu s'il est faible. */
  bilanPhase(k: string, de: number, a: number): { etat: Contraction; actif: boolean } | null {
    const c = this.courbes.get(k), v = this.mv && relu(this.mv.id, k, this.phaseA((de + a) / 2)); if (v !== undefined) return v; if (!c) return null
    const x = this.longueur(k, a) - this.longueur(k, de), s = Math.max(0.006, (c.max - c.min) * 0.12); return { etat: Math.abs(x) < s ? 'stable' : x < 0 ? 'raccourcit' : 'allonge', actif: true }
  }
  jouer() { if (!this.mv) return; if (!this.boucle && ((this.sens > 0 && this.u >= 1) || (this.sens < 0 && this.u <= 0))) this.u = this.sens > 0 ? 0 : 1; this.libre = null; this.lecture = true; this.c.m.demander(); this.dire() }
  pause() { this.lecture = false; this.dire() }
  arreter() { this.lecture = false; this.aller(0) }
  basculer() { if (this.lecture) this.pause(); else this.jouer() }
  image_(pas: 1 | -1) { this.lecture = false; const n = Math.max(12, Math.round((this.mv?.duree ?? 3) * 30)); let u = Math.round(this.u * n + pas) / n; if (u > 1) u = this.boucle ? 0 : 1; if (u < 0) u = this.boucle ? 1 : 0; this.aller(u) }
  private avancer = (dt: number) => {
    if (!this.lecture || !this.mv) return false
    let u = this.u + (this.sens * dt * this.vitesse) / this.mv.duree; if (this.borne !== null && u >= this.borne) { this.u = this.borne; this.lecture = false; this.appliquer(); return true } if (u > 1 || u < 0) { if (this.boucle && !this.cyclique && this.repos < 0.8) { this.repos += dt; this.c.m.demander(); return true } this.repos = 0; if (this.boucle) u = ((u % 1) + 1) % 1; else { u = u > 1 ? 1 : 0; this.lecture = false } } this.u = u; this.appliquer(); return true
  }
  phaseA(u: number) { const p = this.mv?.phases ?? []; for (let i = p.length - 1; i >= 0; i--) if (u >= p[i].de - 1e-6) return i; return 0 }
  get phase() { return this.phaseA(this.u) }
  /** Rôles valables à un instant du cycle. */
  roles(u = this.u): RoleMuscle[] { const mv = this.mv; if (!mv) return []; return mv.phases[this.phaseA(u)]?.roles ?? mv.muscles }
  /** Rôle de chaque structure à l'instant courant ; en marche, la jambe gauche est décalée d'un demi-cycle. */
  carte(): Map<number, Role> {
    const mv = this.mv!, m = new Map<number, Role>(), at = this.c.atlas; const poser = (l: RoleMuscle[], cote?: 'r' | 'l') => { for (const e of [...l].reverse()) for (const s of sidsMuscle(at, e[0], cote ?? coteDe(mv, e))) m.set(s, e[1]) }
    if (mv.alterne) { poser(this.roles((this.u + 0.5) % 1), 'l'); poser(this.roles(), 'r') } else poser(this.roles()); return m
  }
  /** Le muscle se raccourcit, s'allonge ou reste stable : pente de sa longueur, rapportée au sens de lecture. */
  contraction(k: string, u = this.u): Contraction {
    const c = this.courbes.get(k); if (!c || !this.mv) return 'stable'; const lu = relu(this.mv.id, k, this.phaseA(u)); if (lu) return lu.etat === 'stable' || this.sens > 0 ? lu.etat : lu.etat === 'raccourcit' ? 'allonge' : 'raccourcit'; const x = Math.min(N - 1e-3, Math.max(0, u * N)), i = Math.floor(x), a = Math.max(0, i - 1), b = Math.min(N, i + 2), v = ((c.l[b] - c.l[a]) / ((b - a) / N)) / this.mv.duree
    const s = Math.max(0.012, ((c.max - c.min) * 0.22) / this.mv.duree); return Math.abs(v) < s ? 'stable' : v * this.sens < 0 ? 'raccourcit' : 'allonge'
  }
  longueur(k: string, u = this.u) { const c = this.courbes.get(k); if (!c) return 1; const x = Math.min(N - 1e-3, Math.max(0, u * N)), i = Math.floor(x); return c.l[i] + (c.l[i + 1] - c.l[i]) * (x - i) }
  /** Libère le lecteur ; le corps reprend sa position de repos si plus aucun lecteur n'est ouvert. */
  fermer(repos = true) { this.lecture = false; this.c.m.surImage.delete(this.avancer); this.decor.dispose(); this.ecoute.clear(); if (repos) this.rig.desactiver() }
}
/** Vue d'ensemble d'un mouvement dans la place laissée libre par l'interface. */
export function vueMouvement(cam: Camera, mv: Pick<Mouvement, 'id' | 'vue'>, v = mv.vue): PoseCamera { const L = cam.margesVers ?? cam.marges, H = Math.max(140, cam.h - L.h - L.b), W = Math.max(140, cam.w - L.g - L.d); return { t: v.t, p: v.p ?? 1.5, c: v.c ?? ([0, 0.88, 0] as V3), d: (v.d ?? 4) * Math.max(cam.h / H, (cam.h / W) * (v === mv.vue ? (LARGEURS[mv.id] ?? 0.72) : 0.72)) * 0.9 } }
export async function creerJoueur(c: Contexte): Promise<Joueur> { const rig = await obtenirRig(c.m, c.ctl); await rig.activer(); return new Joueur(c, rig) }
