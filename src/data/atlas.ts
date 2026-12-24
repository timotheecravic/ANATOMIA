/** Lecture du catalogue anatomique publié (public/data/atlas.json) et accès typé. */
import { deplier, type Compact } from './compact'
export type Cote = 'm' | 'r' | 'l'
export type V3 = [number, number, number]
export interface Concept { i: number; id: string; fr: string; la: string; en: string; ta2: string; syn: string[]; sys: number; aussi: number[]; reg: number[]; grp: number; par: number; inconstant: boolean; derive: boolean; src: number; sids: number[] }
export interface Structure { sid: number; c: number; cote: Cote; bloc: number; sys: number; col: string; col2: string | null; mat: number; ctr: V3; min: V3; max: V3; d: number; prof: 0 | 1 | 2 | 3; vol: number; l: Plage; h: Plage; ferme: boolean; vois: number[]; axe: V3 | null; attache: { bout: 'o' | 'e'; os: number; muscle: string } | null }
/** [début index, nb index, premier sommet, nb sommets] */
export type Plage = [number, number, number, number]
export interface Systeme { i: number; id: string; fr: string; col: string }
export interface Region { i: number; id: string; fr: string; par: number }
export interface Groupe { i: number; id: string; fr: string; par: number }
export interface BlocInfo { i: number; id: string; sys: number; octets: number }
type Brut = { v: number; sys: [string, string, string][]; reg: [string, string, number][]; g: [string, string, number][]; c: any[][]; b: [string, number, number][]; leger: Record<string, number>; s: any[][] | Compact }
const ACCORD = { r: { m: 'droit', f: 'droite', mp: 'droits', fp: 'droites' }, l: { m: 'gauche', f: 'gauche', mp: 'gauches', fp: 'gauches' } }
const FEM = new Set('Clavicule Scapula Fibula Ulna Patella Mandibule Enclume Vertèbre Artère Veine Branche Côte Phalange Capsule Bourse Gaine Membrane Région Partie Glande Racine Dent Canine Incisive Molaire Première Deuxième Troisième Quatrième Cinquième Sixième Septième Huitième Neuvième Dixième Onzième Douzième Corde Zone Symphyse Aponévrose Ligne Trochlée Trompe Rétine Sclère Cornée Cochlée Fosse Commissure Corne Base Olive Pyramide Tente Faux Substance Habenula Strie Division Muqueuse Bronche Tonsille Paume Plante Malléole Conque Cavité Cymba Scapha Incisure Tabatière Lame Arche Éminence Grande Petite Arcade Lingula Chambre Ampoule Couche Aile Insula Commissure Cochlée Cuisse Jambe Main Épaule Hanche Cheville Fesse Coiffe Trachée Aorte Rate Vessie Vésicule Langue Prostate Plèvre Moelle Dure-mère Uvule Épiglotte Gencive Valvule Cuspide Queue-de-cheval Adénohypophyse Neurohypophyse Citerne'.split(' '))
const FEM_PL = new Set('Plaques Bronchioles Capsules Artères Veines Branches Bourses Gaines Racines Fibres Cellules Régions Surfaces Colonnes Pyramides Papilles Parties Mains Phalanges Côtes'.split(' '))
const MASC_PL = new Set('Muscles Ligaments Nerfs Ganglions Nœuds Tendons Freins Cils Poils Courts Longs Grands Petits Gyri Noyaux Cheveux Sillons Conduits Ischio-jambiers Adducteurs Abdominaux Orteils Doigts'.split(' '))
export function genre(nom: string): 'm' | 'f' | 'mp' | 'fp' {
  if (/^(Première|Deuxième|Troisième|Quatrième|Cinquième) méta/.test(nom)) return 'm'
  const w = nom.split(/[ ,]/)[0]
  return FEM_PL.has(w) ? 'fp' : FEM.has(w) ? 'f' : MASC_PL.has(w) ? 'mp' : 'm'
}
export function avecCote(nom: string, cote: Cote): string {
  if (cote === 'm') return nom
  const a = ACCORD[cote][genre(nom)], k = nom.endsWith(')') ? nom.lastIndexOf(' (') : -1
  return k > 0 ? `${nom.slice(0, k)} ${a}${nom.slice(k)}` : `${nom} ${a}`
}
export type Langue = 'fr' | 'la' | 'en'
export class Atlas {
  version: number; systemes: Systeme[]; regions: Region[]; groupes: Groupe[]; concepts: Concept[]; structures: Structure[]; blocs: BlocInfo[]; leger: Record<string, number>
  parId = new Map<string, Concept>(); sysParId = new Map<string, Systeme>(); regParId = new Map<string, Region>(); sidParId = new Map<string, number>()
  /** Vrai quand les voisins de chaque pièce sont connus (fichier à part dans la version publiée). */
  complet: boolean
  constructor(b: Brut) {
    this.complet = Array.isArray(b.s); const lignes = Array.isArray(b.s) ? b.s : deplier(b.s)
    this.version = b.v; this.leger = b.leger
    this.systemes = b.sys.map(([id, fr, col], i) => ({ i, id, fr, col })); this.regions = b.reg.map(([id, fr, par], i) => ({ i, id, fr, par })); this.groupes = b.g.map(([id, fr, par], i) => ({ i, id, fr, par })); this.blocs = b.b.map(([id, sys, octets], i) => ({ i, id, sys, octets }))
    this.concepts = b.c.map((c, i) => ({ i, id: c[0], fr: c[1], la: c[2], en: c[3], ta2: c[4], syn: c[5], sys: c[6], aussi: c[7], reg: c[8], grp: c[9], par: c[10], inconstant: !!(c[11] & 1), derive: !!(c[11] & 2), src: c[12], sids: [] }))
    const att = this.systemes.findIndex((s) => s.id === 'attaches')
    this.structures = lignes.map((s, sid) => ({ sid, c: s[0], cote: 'mrl'[s[1]] as Cote, bloc: s[2], sys: this.blocs[s[2]].sys, col: '#' + s[3], col2: s[4] ? '#' + s[4] : null, mat: s[5], ctr: [s[6], s[7], s[8]], min: [s[9], s[10], s[11]], max: [s[12], s[13], s[14]], d: s[15], prof: s[16], vol: s[17], l: s[18], h: s[19], ferme: !!s[20], vois: s[21], axe: s[22] || null, attache: s[23] ? { bout: s[23][0], os: s[23][1], muscle: s[23][2] } : null }))
    for (const c of this.concepts) this.parId.set(c.id, c)
    for (const s of this.systemes) this.sysParId.set(s.id, s)
    for (const r of this.regions) this.regParId.set(r.id, r)
    for (const s of this.structures) if (s.sys !== att && s.c >= 0) { this.concepts[s.c].sids.push(s.sid); this.sidParId.set(this.idDe(s.sid), s.sid) }
  }
  poserVoisins(v: number[][]) { v.forEach((l, i) => { this.structures[i].vois = l }); this.complet = true }
  idDe(sid: number) { const s = this.structures[sid]; return this.concepts[s.c].id + (s.cote === 'm' ? '' : '-' + s.cote) }
  nomConcept(c: Concept, l: Langue = 'fr') { return (l === 'la' ? c.la : l === 'en' ? c.en : c.fr) || c.fr }
  nom(sid: number, l: Langue = 'fr') {
    const s = this.structures[sid]
    if (s.attache) { const o = s.attache.os >= 0 ? this.concepts[s.attache.os].fr : ''; return `${s.attache.bout === 'o' ? 'Origine' : 'Terminaison'} — ${s.c >= 0 ? this.concepts[s.c].fr : s.attache.muscle}${o ? ` (${o.toLowerCase()})` : ''}` }
    const c = this.concepts[s.c]
    return l === 'fr' ? avecCote(c.fr, s.cote) : this.nomConcept(c, l) + (s.cote === 'm' ? '' : l === 'la' ? (s.cote === 'r' ? ' (dexter)' : ' (sinister)') : s.cote === 'r' ? ' (right)' : ' (left)')
  }
  sys(id: string) { return this.sysParId.get(id)!.i }
  /** Région donnée ou l'une de ses sous-régions. */
  dansRegion(c: Concept, r: number): boolean { return c.reg.some((x) => x === r || this.regions[x].par === r) }
  enfantsRegion(r: number) { return this.regions.filter((x) => x.par === r) }
  bornes(sids: Iterable<number>) {
    const lo: V3 = [1e9, 1e9, 1e9], hi: V3 = [-1e9, -1e9, -1e9]
    for (const k of sids) { const s = this.structures[k]; for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], s.min[i]); hi[i] = Math.max(hi[i], s.max[i]) } }
    return { min: lo, max: hi, vide: lo[0] > hi[0] }
  }
}
let promesse: Promise<Atlas> | null = null
export const BASE = import.meta.env?.BASE_URL ?? '/'
export function chargerAtlas(): Promise<Atlas> {
  return (promesse ??= fetch(`${BASE}data/atlas.json`).then((r) => { if (!r.ok) throw new Error(`Catalogue indisponible (${r.status})`); return r.json() }).then((b) => new Atlas(b)).catch((e) => { promesse = null; throw e }))
}
let voisins: Promise<void> | null = null
/** Voisins de chaque pièce, demandés après le premier affichage. */
export const chargerVoisins = (a: Atlas): Promise<void> => a.complet ? Promise.resolve() : (voisins ??= fetch(`${BASE}data/voisins.json`).then((r) => { if (!r.ok) throw new Error(); return r.json() }).then((v) => a.poserVoisins(v)).catch((e) => { voisins = null; throw e }))
