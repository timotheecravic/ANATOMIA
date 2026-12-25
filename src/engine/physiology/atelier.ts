/** Atelier d'un processus : couches, trajets, corps vivant, schémas et repères, tous libérés à la fermeture. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Camera, PoseCamera } from '../camera/camera'
import { Flux } from '../fluids/flux'
import { chargerPoids, chargerTrajets, type Trajets } from '../fluids/trajets'
import type { Lecture, Partie } from '../lecture'
import type { Contexte } from '../partage'
import type { Rig } from '../skeleton/rig'
import { couches, scene0, type Scene } from '@/state/scene'
import { sidsRegion } from '../layers/visibilite'
import { Vie } from './vie'
export type Cadre = Partial<PoseCamera>
export interface Repere { t: string; p?: V3; sid?: number; /** étiquette secondaire, plus discrète */ doux?: boolean; /** point déjà placé à l'écran : aucune déformation du corps à lui appliquer */ fixe?: boolean; /** petit texte centré sur son point, sans trait ni fond : numéros, lettres */ pose?: boolean }
export type Valeurs = Record<string, number | string | boolean>
export type Option = { id: string; nom: string; aide?: string; type: 'oui'; v: boolean } | { id: string; nom: string; type: 'choix'; v: string; options: { id: string; nom: string }[]; liste?: boolean } | { id: string; nom: string; type: 'curseur'; v: number; min: number; max: number; pas: number; unite?: string }
export interface Etape extends Partie { texte: string; cam?: Cadre }
export type Precision = 'modele' | 'reconstruit' | 'schema'
export interface Legende { col: string; nom: string }
/** Ce que fait un processus une fois construit. */
export interface Film { image(u: number, dt: number): void; options?(v: Valeurs): void | Promise<void>; reperes?(u: number): Repere[]; mesures?(u: number): [string, string][]; suivre?(u: number): Cadre | null; choisir?(sid: number): void; fermer?(): void }
export interface Processus { id: string; nom: string; cat: string; syn?: string[]; resume: string; approfondi: string; duree: number; etapes: Etape[]; precision: Precision; limites: string; sources: string[]; vue: Cadre; /** largeur du sujet rapportée à sa hauteur : sert à reculer la caméra sur un écran étroit */ large?: number; options?: Option[]; legende?: Legende[]; /** l'étape choisie déplace la caméra */ visite?: boolean; /** vitesse de départ */ vitesse?: number; mouvement?: string; structures?: string[]; /** instant où tout est sain : active la comparaison côte à côte */ sain?: number; /** plusieurs façons de voir le même sujet : dans le corps, au microscope */ vues?: Vue[]; creer(a: Atelier): Film | Promise<Film> }
export interface Vue { id: string; nom: string; vue: Cadre; large?: number; /** cadrage de certaines étapes dans cette vue */ cams?: Record<number, Cadre> }
export interface Montre { sys?: Record<string, number>; ids?: [string[], number][]; col?: [string[], string][]; etiquettes?: Scene['etiquettes'] }
export class Atelier {
  vie: Vie; flux!: Flux; trajets!: Trajets; schema = new THREE.Group(); m; ctl; atlas; private rig: Rig | null = null; private plan: [V3, number] | null = null; private jeter = new Set<{ dispose(): void }>(); sombre = false; selection: number[] = []; O = new Map<number, number>(); C = new Map<number, string>(); private scene: Scene = scene0()
  constructor(public c: Contexte) { this.m = c.m; this.ctl = c.ctl; this.atlas = c.atlas; this.vie = new Vie(c.m); this.ctl.vie = this.vie; this.m.aides.add(this.schema); this.sombre = document.documentElement.dataset.theme === 'sombre' }
  async preparer() { this.trajets = await chargerTrajets(); this.flux = new Flux(this.m, this.trajets) }
  /** Identifiants de structures : concept seul (les deux côtés) ou avec -r / -l. */
  sids(...ids: string[]): number[] { const o: number[] = []; for (const i of ids) { const s = this.atlas.sidParId.get(i); if (s !== undefined) o.push(s); else { const c = this.atlas.parId.get(i); if (c) o.push(...this.atlas.structures.filter((x) => x.c === c.i && this.atlas.systemes[x.sys].id !== 'attaches').map((x) => x.sid)); else if (import.meta.env.DEV) console.warn('structure inconnue', i) } } return o }
  systeme(...ids: string[]) { const s = new Set(ids.map((x) => this.atlas.sys(x))); return this.atlas.structures.filter((x) => s.has(x.sys)).map((x) => x.sid) }
  centre(...ids: string[]): V3 { const l = this.sids(...ids), c: V3 = [0, 0, 0]; for (const s of l) for (let i = 0; i < 3; i++) c[i] += this.atlas.structures[s].ctr[i] / l.length; return c }
  /** Affiche des systèmes et des structures avec leur opacité. */
  montrer(x: Montre) {
    const sys = x.sys ?? {}; this.O = new Map(); this.C = new Map(); for (const [ids, o] of x.ids ?? []) for (const s of this.sids(...ids)) this.O.set(s, o); for (const [ids, c] of x.col ?? []) for (const s of this.sids(...ids)) this.C.set(s, c)
    this.scene = { ...scene0(), couches: couches(Object.keys(sys).filter((k) => sys[k] > 0), sys), etiquettes: x.etiquettes ?? 'aucune', selection: this.selection }; return this.appliquer()
  }
  /** Limite l'affichage à une région : tout le reste devient très discret. */
  isoler(region: string | null, systemes: string[]) { this.scene = { ...this.scene, region: null }; if (region) { const s = new Set(sidsRegion(this.atlas, region)); for (const k of this.systeme(...systemes)) if (!s.has(k) && !this.O.has(k)) this.O.set(k, 0) } return this.appliquer() }
  appliquer() { this.ctl.extraO = this.O; this.ctl.extraC = this.C; this.ctl.scene = null; this.scene = { ...this.scene, selection: this.selection }; const p = this.ctl.appliquer(this.scene); this.couper(this.plan); return p }
  choisir(sids: number[]) { this.selection = sids; this.scene = { ...this.scene, selection: sids }; this.ctl.appliquer(this.scene); this.couper(this.plan) }
  /** Coupe libre : tout ce qui est du côté de la normale est retiré. */
  couper(p: [V3, number] | null) { this.plan = p; const u = this.m.u; this.ctl.plansActifs = p ? [p] : []; u.uNbPlan.value = p ? 1 : 0; if (p) (u.uPlan.value[0] as THREE.Vector4).set(...p[0], p[1]); this.m.demander() }
  /** Active le squelette articulé (respiration, réflexes, commande motrice). */
  async articuler(): Promise<Rig> { if (!this.rig) { const { obtenirRig } = await import('../skeleton/rig'); this.rig = await obtenirRig(this.m, this.ctl); await this.rig.activer(); await chargerPoids(this.trajets).catch(() => {}); this.flux.suivreRig(true) } return this.rig }
  /** Position affichée d'un point du corps au repos, déformations comprises. */
  point(p: V3, sid = -1, bits = 3): V3 { return sid >= 0 ? this.ctl.versCourant(sid, p) : this.vie.point(bits, p) }
  garder<T extends { dispose(): void }>(x: T): T { this.jeter.add(x); return x }
  /** Objet de schéma, retiré et libéré avec le processus. */
  ajouter<T extends THREE.Object3D>(o: T): T { this.schema.add(o); return o }
  fermer(repos: boolean) {
    this.flux?.fermer(); this.vie.fermer(); if (this.ctl.vie === this.vie) this.ctl.vie = null; this.couper(null); this.m.aides.remove(this.schema); this.schema.traverse((o) => { const x = o as THREE.Mesh; x.geometry?.dispose(); const mt = x.material as THREE.Material | THREE.Material[] | undefined; if (Array.isArray(mt)) mt.forEach((y) => y.dispose()); else mt?.dispose() }); for (const x of this.jeter) x.dispose(); this.m.arcs = null
    for (const s of this.atlas.structures) { this.m.etat.tourner(s.sid, [0, 0, 0, 1]); this.m.etat.deplacer(s.sid, 0, 0, 0) } this.m.etat.sale(); if (this.rig && repos) this.rig.desactiver()
  }
}
/** Cadrage d'un processus dans la zone laissée libre par les panneaux. */
export function vueDe(cam: Camera, p: Processus, etape = -1): Cadre { const v = { ...p.vue, ...(etape >= 0 ? p.etapes[etape].cam : {}) }, L = cam.margesVers ?? cam.marges, q = cam.partage, H = Math.max(140, cam.h - L.h - L.b) / (q?.haut ? 2 : 1), W = Math.max(140, cam.w - L.g - L.d) / (q && !q.haut ? 2 : 1); return { ...v, d: (v.d ?? 1) * Math.max(cam.h / H, (cam.h / W) * (p.large ?? 0.78)) * 0.86 } }
/** Cadrage d'un instant du processus, dans la vue demandée (dans le corps, au microscope). */
export function vueInstant(cam: Camera, p: Processus, vue: string | undefined, u: number): Cadre {
  const v = p.vues?.find((x) => x.id === vue), q = v ? { ...p, vue: v.vue, large: v.large ?? p.large, etapes: p.etapes.map((e, i) => ({ ...e, cam: v.cams?.[i] })) } : p; let i = -1; if (p.visite) q.etapes.forEach((e, k) => { if (u >= e.de - 1e-6 && e.cam) i = k; else if (u >= e.de - 1e-6) i = -1 }); return vueDe(cam, q, i)
}
/** Recule la caméra, juste assez, pour que les noms et les graphiques montrés entre deux instants tiennent dans la zone libre. Un point très éloigné du cadre est hors sujet : on l'ignore. */
export function tenir(j: Projecteur, v: Cadre, U: number[]): Cadre {
  const { a, film } = j, k = a.m.camera, L = k.margesVers ?? k.marges, W = Math.max(140, k.w - L.g - L.d) / 2, H = Math.max(140, k.h - L.h - L.b) / 2, garde = k.pose, foc = k.h / 2 / Math.tan((k.cam.fov * Math.PI) / 360), P: V3[] = [], u0 = j.u
  for (const u of U) { film.image(u, 0); for (const r of film.reperes?.(u) ?? []) P.push(r.p ? (r.fixe ? r.p : r.sid !== undefined ? a.ctl.versCourant(r.sid, r.p) : a.point(r.p)) : a.ctl.versCourant(r.sid!, a.atlas.structures[r.sid!].ctr)) } film.image(u0, 0)
  a.schema.updateWorldMatrix(true, true); a.schema.traverse((o) => { if (!o.userData.cadre || !o.visible) return; const b = new THREE.Box3().setFromObject(o); P.push([b.min.x, b.min.y, b.min.z], [b.max.x, b.max.y, b.max.z]) })
  k.pose = { ...garde, ...v }; const { x, y, z } = k.axes(), c = k.pose.c, d = k.pose.d; k.pose = garde; let f = 1
  for (const p of P) { const q = p.map((n, i) => n - c[i]) as V3, s = (e: V3) => e[0] * q[0] + e[1] * q[1] + e[2] * q[2], prof = d - s(z); if (prof <= 0) continue; const h = (Math.abs(s(x)) * foc) / prof / (W - 14), t = (Math.abs(s(y)) * foc) / prof / (H - 10); if (h < 1.45 && t < 1.45) f = Math.max(f, h, t) }
  return { ...v, d: d * Math.min(1.35, f) }
}
/** Extrait lu par une leçon. `une` : joué une fois, puis tenu sur sa dernière image pendant que les flux continuent ; sinon en boucle. */
export interface Borne { de: number; a: number; une?: boolean }
/** Horloge d'un processus. */
export class Projecteur implements Lecture {
  u = 0; vitesse = 1; sens: 1 | -1 = 1; boucle = true; lecture = false; borne: Borne | null = null; private tenu = 0; private ecoute = new Set<() => void>()
  constructor(public a: Atelier, public p: Processus, public film: Film) { this.vitesse = p.vitesse ?? 1; a.m.surImage.add(this.avancer) }
  on(f: () => void) { this.ecoute.add(f); return () => { this.ecoute.delete(f) } }
  dire() { this.ecoute.forEach((f) => f()) }
  private temps = 0
  /** Les particules suivent un temps qui s'additionne d'image en image. Un retour en arrière ne doit pas le rendre négatif : elles sortiraient de leur trajet. On avance alors d'une minute entière. */
  private image(dt: number) { const t = this.temps + dt, d = t < 0 ? dt + Math.ceil(-t / 60) * 60 : dt; this.temps += d; this.film.image(this.u, d) }
  montrer(dt = 0) { this.image(dt); this.a.m.demander(); this.a.ctl.etiquettes?.placer(); this.dire() }
  aller(u: number) { const v = Math.min(1, Math.max(0, u)), d = v - this.u; this.u = v; this.image(d * this.p.duree); this.a.m.demander(); this.dire() }
  image_(pas: 1 | -1) { this.lecture = false; const n = Math.max(12, Math.round(this.p.duree * 30)); let u = Math.round(this.u * n + pas) / n; if (u > 1) u = this.boucle ? 0 : 1; if (u < 0) u = this.boucle ? 1 : 0; const d = pas / 30; this.u = u; this.montrer(d) }
  /** Se place au début d'un extrait et le joue. */
  extraire(b: Borne, jouer: boolean) { this.borne = b; this.tenu = 0; this.aller(jouer || !b.une ? b.de : Math.max(b.de, b.a - 1e-3)); if (jouer) this.jouer(); else this.pause() }
  jouer() { this.tenu = 0; if (!this.boucle && ((this.sens > 0 && this.u >= 1) || (this.sens < 0 && this.u <= 0))) this.u = this.sens > 0 ? 0 : 1; this.lecture = true; this.a.m.demander(); this.dire() }
  pause() { this.lecture = false; this.dire() }
  arreter() { this.lecture = false; this.u = 0; this.montrer() }
  basculer() { if (this.lecture) this.pause(); else this.jouer() }
  get phase() { const e = this.p.etapes; for (let i = e.length - 1; i >= 0; i--) if (this.u >= e[i].de - 1e-6) return i; return 0 }
  private avancer = (dt: number) => { if (!this.lecture) return false; const d = dt * this.vitesse * this.sens; let u = this.u + d / this.p.duree; const b = this.borne; if (b) { if (b.une) { const fin = Math.max(b.de, b.a - 1e-3); if (u >= fin) { u = fin; this.tenu += dt; if (this.tenu > 45) { this.lecture = false; this.dire() } } } else if (u >= b.a - 1e-4 || u < b.de - 1e-3) u = b.de; this.u = u; this.montrer(d); return true } if (u > 1 || u < 0) { if (this.boucle) u = ((u % 1) + 1) % 1; else { u = u > 1 ? 1 : 0; this.lecture = false } } this.u = u; this.montrer(d); return true }
  fermer() { this.lecture = false; this.a.m.surImage.delete(this.avancer); this.ecoute.clear(); this.film.fermer?.() }
}
