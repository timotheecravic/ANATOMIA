/** Relie un état de scène au moteur : visibilité, couleurs, vue éclatée, coupes, sélection, étiquettes. */
import * as THREE from 'three'
import type { Atlas, V3 } from '@/data/atlas'
import type { Scene } from '@/state/scene'
import { plansDe, retiree } from '../clipping/coupe'
import { appliquerIntensite, cibles } from '../explosion/eclate'
import { Etiquettes } from '../labels/etiquettes'
import { calculer, sidsRegion, transparents, type Visuel } from '../layers/visibilite'
import type { Moteur } from '../renderer/moteur'
export interface RigCourant { point(sid: number, p: V3): V3; inverse(sid: number, p: V3): V3 }
const tourne = (q: number[], v: V3): V3 => { const t = [2 * (q[1] * v[2] - q[2] * v[1]), 2 * (q[2] * v[0] - q[0] * v[2]), 2 * (q[0] * v[1] - q[1] * v[0])]; return [v[0] + q[3] * t[0] + q[1] * t[2] - q[2] * t[1], v[1] + q[3] * t[1] + q[2] * t[0] - q[0] * t[2], v[2] + q[3] * t[2] + q[0] * t[1] - q[1] * t[0]] }
export class Controleur {
  scene: Scene | null = null; visuel: Visuel | null = null; etiquettes: Etiquettes | null = null; rig: RigCourant | null = null; vie: { bits: Uint8Array; point(b: number, p: V3): V3; inverse(b: number, p: V3): V3 } | null = null
  /** Surcharges temporaires d'opacité et de couleur (exercices, physiologie, quiz). */
  teintes: Map<number, string> | null = null
  extraO: Map<number, number> | null = null; extraC: Map<number, string> | null = null
  private cible = new Map<number, V3>(); private cleCible = ''; private v = 0; private vers = 0; private deplaces = new Set<number>(); private plan: THREE.Mesh; private lignes: THREE.LineSegments; private coul = new Map<number, string>(); vitesseEclate = 1; survol: number | null = null; surChange: (() => void) | null = null; private off: () => void
  constructor(public m: Moteur, public atlas: Atlas, hoteEtq?: HTMLElement) {
    if (hoteEtq) { this.etiquettes = new Etiquettes(m, atlas, hoteEtq); this.etiquettes.courant = (s, p) => this.versCourant(s, p); this.etiquettes.inverse = (s, p) => this.versRepos(s, p) }
    this.plan = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0.035, side: THREE.DoubleSide, depthWrite: false })); this.plan.visible = false; this.plan.add(new THREE.LineSegments(new THREE.EdgesGeometry(this.plan.geometry), new THREE.LineBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0.65 }))); m.aides.add(this.plan)
    this.lignes = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x8b90a0, transparent: true, opacity: 0.5 })); this.lignes.visible = false; this.lignes.frustumCulled = false; m.aides.add(this.lignes)
    let dernier = ''; const av = (dt: number) => this.avancer(dt); m.surImage.add(av); const o1 = m.on('image', () => { const p = m.camera.pose, k = `${p.c.map((x) => x.toFixed(5))}${p.d.toFixed(5)}${p.t.toFixed(5)}${p.p.toFixed(5)}${this.v.toFixed(4)}`; this.etiquettes?.placer(); if (k !== dernier) { dernier = k; this.etiquettes?.planifier() } }); this.off = () => { m.surImage.delete(av); o1() }
  }
  /** Pièces qui définissent le cadrage par défaut (une articulation se cadre sans la longueur des os). */
  pieces: number[] | null = null; garder = false
  visibles(seuil = 0.05): number[] { const v = this.visuel; if (!v) return []; const out: number[] = []; for (let i = 0; i < v.dehors.length; i++) if (Math.max(v.dehors[i], v.capsule ? v.dedans[i] : 0) > seuil) out.push(i); return out }
  appliquer(sc: Scene, force = false): Promise<void> {
    const a = this.scene; if (a && this.pieces && (a.isole !== sc.isole || a.region !== sc.region || a.couches !== sc.couches)) this.pieces = this.garder ? this.pieces : null; this.garder = false; this.scene = sc; let p: Promise<void> = Promise.resolve(); const chg = (...k: (keyof Scene)[]) => force || !a || k.some((x) => a[x] !== sc[x])
    if (chg('rayonX')) this.m.u.uRayonX.value = sc.rayonX ? 1 : 0
    const visu = chg('couches', 'masquees', 'forcees', 'opacites', 'isole', 'reste', 'cote', 'region', 'plan', 'profondeur', 'rayonX') || (chg('selection') && (sc.profondeur.v > 0 || [...(a?.selection ?? []), ...sc.selection].some((k) => transparents(this.atlas).has(k))))
    if (visu) { this.visuel = calculer(this.atlas, sc, this.extraO); const c = this.visuel.capsule, A = this.m.u.uMasqueA.value as THREE.Vector4, B = this.m.u.uMasqueB.value as THREE.Vector4; if (c) { A.set(c.a[0], c.a[1], c.a[2], c.r); B.set(c.b[0], c.b[1], c.b[2], 0.14) } else A.set(0, 0, 0, 0); p = this.m.appliquer(this.visuel, !!c) }
    if (visu || chg('couleurs', 'couches', 'tissus')) this.couleurs(sc)
    if (sc.tissus && !this.teintes) { this.teintes = new Map(); void import('@/data/bases/composition').then((x) => { this.teintes = x.teintesDuCorps(this.atlas); if (this.scene?.tissus) { this.couleurs(this.scene); this.m.demander() } }) }
    if (visu || chg('eclate', 'places', 'verrous', 'selection')) this.eclater(sc)
    if (visu || chg('coupe', 'eclate')) this.couper(sc)
    if (chg('selection')) this.m.marquer(sc.selection, this.survol)
    if (this.etiquettes) { this.etiquettes.mode = sc.etiquettes; this.etiquettes.selection = sc.selection; if (visu || chg('etiquettes', 'selection', 'coupe', 'eclate')) this.etiquettes.planifier(visu ? 260 : 60) }
    this.m.demander(); this.surChange?.(); return p
  }
  rafraichir() { return this.scene ? this.appliquer(this.scene, true) : Promise.resolve() }
  survoler(s: number | null) { if (s === this.survol) return; this.survol = s; this.m.marquer(this.scene?.selection ?? [], s) }
  private couleurs(sc: Scene) {
    const n = new Map<number, string>(); for (const s of this.atlas.structures) { const c = sc.couches[this.atlas.systemes[s.sys].id].col; if (c) n.set(s.sid, c) }
    if (sc.tissus && this.teintes) for (const [k, c] of this.teintes) n.set(k, c)
    // pupille : derrière l'iris, l'intérieur de l'œil est sombre ; seul ou choisi, le cristallin garde sa couleur
    const S = this.atlas.parId, iris = S.get('iris')?.sids ?? []; for (const k of S.get('lens')?.sids ?? []) if (this.visuel && this.visuel.dehors[k] > 0 && !sc.selection.includes(k) && iris.some((i) => this.visuel!.dehors[i] > 0.5 && this.atlas.structures[i].cote === this.atlas.structures[k].cote)) n.set(k, '#15100E')
    for (const [k, c] of Object.entries(sc.couleurs)) n.set(+k, c); if (this.extraC) for (const [k, c] of this.extraC) n.set(k, c)
    for (const k of this.coul.keys()) if (!n.has(k)) this.m.etat.couleur(k, null); for (const [k, c] of n) if (this.coul.get(k) !== c) this.m.etat.couleur(k, c); this.coul = n
  }
  /** Structures concernées par l'éclatement selon la portée choisie. */
  portee(sc: Scene): number[] {
    const vis = this.visibles(), sel = new Set(sc.selection); if (sc.eclate.portee === 'selection' && sel.size > 1) return vis.filter((s) => sel.has(s))
    if (sc.eclate.portee === 'systeme' && sel.size) { const y = new Set(sc.selection.map((s) => this.atlas.structures[s].sys)); return vis.filter((s) => y.has(this.atlas.structures[s].sys)) }
    if (sc.eclate.portee === 'region' && sc.region) { const r = new Set(sidsRegion(this.atlas, sc.region)); return vis.filter((s) => r.has(s)) }
    return vis
  }
  private eclater(sc: Scene) {
    const e = sc.eclate, S = e.v > 0 || this.v > 0 ? this.portee(sc) : []
    if (e.v > 0) { const k = `${e.methode}${e.axe}${e.ampleur}${S.length}:${S.reduce((a, b) => (a * 31 + b) | 0, 7)}`; if (k !== this.cleCible) { this.cleCible = k; this.cible = cibles(this.atlas, S, e) } }
    this.vers = e.v; if (Math.abs(this.vers - this.v) < 1e-9) this.poser(sc)
    this.m.demander()
  }
  /** Le glissement du curseur est suivi en douceur ; la valeur finale est exacte. */
  private avancer(dt: number): boolean {
    if (this.v === this.vers) return false
    const pas = (this.m.camera.reduit ? 1e3 : 9 * this.vitesseEclate) * dt, d = this.vers - this.v; this.v = Math.abs(d) < 0.0015 ? this.vers : this.v + d * Math.min(1, pas); if (this.scene) this.poser(this.scene); return true
  }
  get intensite() { return this.v }
  private poser(sc: Scene) {
    const E = this.m.etat, nv = new Set<number>(), ver = new Set(sc.verrous), v = this.v
    if (v > 0) for (const [s, t] of this.cible) { if (ver.has(s)) continue; const d = appliquerIntensite(t, v); E.deplacer(s, d[0], d[1], d[2]); nv.add(s) }
    for (const [k, pl] of Object.entries(sc.places)) { const s = +k, b = nv.has(s) ? E.decalage(s) : [0, 0, 0]; E.deplacer(s, b[0] + pl.p[0], b[1] + pl.p[1], b[2] + pl.p[2]); E.tourner(s, pl.q); nv.add(s) }
    for (const s of this.deplaces) { if (!nv.has(s)) E.deplacer(s, 0, 0, 0); if (!sc.places[s]) E.tourner(s, [0, 0, 0, 1]) }
    this.deplaces = nv; E.sale(); this.relier(sc)
  }
  private relier(sc: Scene) {
    const aff = sc.eclate.lignes && this.deplaces.size > 0 && this.deplaces.size <= 90; this.lignes.visible = aff; if (!aff) return
    const p: number[] = []; for (const s of this.deplaces) { const d = this.m.etat.decalage(s), c = this.atlas.structures[s].ctr; if (Math.hypot(...d) < 0.012) continue; p.push(c[0], c[1], c[2], c[0] + d[0], c[1] + d[1], c[2] + d[2]) }
    this.lignes.geometry.dispose(); this.lignes.geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3))
  }
  /** Boîte englobante des structures visibles, éclatement compris. */
  boite(sids = this.visibles()): { min: V3; max: V3; vide: boolean } {
    const lo: V3 = [1e9, 1e9, 1e9], hi: V3 = [-1e9, -1e9, -1e9]; for (const s of sids) { const t = this.atlas.structures[s], d = this.deplaces.has(s) && this.vers === this.v ? this.m.etat.decalage(s) : this.vers > 0 && this.cible.has(s) ? appliquerIntensite(this.cible.get(s)!, this.vers) : ([0, 0, 0] as V3); const a = this.rig ? this.rig.point(s, t.min) : t.min, b = this.rig ? this.rig.point(s, t.max) : t.max; for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], a[i] + d[i], b[i] + d[i]); hi[i] = Math.max(hi[i], a[i] + d[i], b[i] + d[i]) } }
    return { min: lo, max: hi, vide: lo[0] > hi[0] }
  }
  plansActifs: [V3, number][] = []
  private couper(sc: Scene) {
    const b = this.boite(), P = b.vide ? null : plansDe(sc.coupe, b.min, b.max), u = this.m.u; this.plansActifs = P?.plans ?? []; u.uNbPlan.value = this.plansActifs.length; this.plansActifs.forEach(([n, d], i) => (u.uPlan.value[i] as THREE.Vector4).set(n[0], n[1], n[2], d))
    this.plan.visible = !!P && sc.coupe.plan; if (P) { this.plan.position.set(...P.centre); this.plan.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(...P.normale)); const c = b.max.map((v, i) => v - b.min[i]), e = c.map((_, i) => Math.sqrt(Math.max(0.0004, 1 - P.normale[i] ** 2)) * c[i]), t = Math.min(P.taille, Math.max(...e) * 1.08); this.plan.scale.setScalar(t) }
  }
  estRetiree(sid: number) { const s = this.atlas.structures[sid]; return retiree(s.min, s.max, this.plansActifs) }
  versCourant(sid: number, p: V3): V3 { if (this.vie) p = this.vie.point(this.vie.bits[sid], p); let q = this.rig ? this.rig.point(sid, p) : p; if (this.deplaces.has(sid)) { const s = this.atlas.structures[sid], r = this.scene?.places[sid]?.q, d = this.m.etat.decalage(sid); if (r) { const l = tourne(r, q.map((v, i) => v - s.ctr[i]) as V3); q = l.map((v, i) => v + s.ctr[i]) as V3 } q = q.map((v, i) => v + d[i]) as V3 } return q }
  versRepos(sid: number, p: V3): V3 { let q = p; if (this.deplaces.has(sid)) { const s = this.atlas.structures[sid], r = this.scene?.places[sid]?.q, d = this.m.etat.decalage(sid); q = q.map((v, i) => v - d[i]) as V3; if (r) { const l = tourne([-r[0], -r[1], -r[2], r[3]], q.map((v, i) => v - s.ctr[i]) as V3); q = l.map((v, i) => v + s.ctr[i]) as V3 } } const r = this.rig ? this.rig.inverse(sid, q) : q; return this.vie ? this.vie.inverse(this.vie.bits[sid], r) : r }
  cadrer(sids?: number[], o: { angle?: [number, number]; ms?: number; marge?: number } = {}) { const b = this.boite(sids?.length ? sids : (this.pieces ?? undefined)); if (!sids?.length && this.pieces && this.vers > 0) o = { marge: 1.4, ...o }; if (!b.vide) this.m.camera.cadrer(b.min, b.max, o) }
  dispose() { this.off(); this.etiquettes?.dispose(); this.lignes.geometry.dispose(); this.m.aides.remove(this.plan, this.lignes) }
}
