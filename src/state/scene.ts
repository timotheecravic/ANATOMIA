/** État complet et sérialisable d'une scène, avec annulation et rétablissement. */
import { create } from 'zustand'
import type { V3 } from '@/data/atlas'
import type { PoseCamera } from '@/engine/camera/camera'
import type { Outil } from '@/engine/selection/interactions'
export type Portee = 'corps' | 'systeme' | 'region' | 'selection'
export type MethodeEclate = 'anatomique' | 'radiale' | 'verticale' | 'horizontale' | 'couche' | 'groupe' | 'axe'
export type ModeCoupe = 'aucune' | 'sagittal' | 'frontal' | 'transversal' | 'oblique' | 'libre'
export type ModeEtiquettes = 'aucune' | 'selection' | 'principales' | 'toutes' | 'muscles' | 'os' | 'organes' | 'nerfs' | 'vaisseaux' | 'pointeur'
export interface Couche { v: boolean; o: number; verrou: boolean; col: string | null }
export interface Placement { p: V3; q: [number, number, number, number] }
export interface Coupe { mode: ModeCoupe; pos: number; a: number; b: number; inverse: boolean; plan: boolean; double: boolean; epaisseur: number }
export interface Scene {
  couches: Record<string, Couche>
  /** Structures masquées une à une. */
  masquees: number[]
  /** Structures affichées malgré leur couche éteinte (attaches d'un muscle, voisins…). */
  forcees: number[]
  opacites: Record<number, number>; couleurs: Record<number, string>
  isole: number[] | null; reste: number
  selection: number[]
  cote: 'tous' | 'r' | 'l'; region: string | null; plan: 'tous' | 'superficiel' | 'profond'
  profondeur: { v: number; portee: Portee; cible: string | null; sids: number[] }
  eclate: { v: number; methode: MethodeEclate; axe: 'x' | 'y' | 'z'; portee: Portee; ampleur: number; lignes: boolean }
  places: Record<number, Placement>; verrous: number[]
  coupe: Coupe; etiquettes: ModeEtiquettes; rayonX: boolean; /** chaque pièce prend la couleur de son tissu principal */ tissus: boolean
  /** Fil d'Ariane : comment l'utilisateur est arrivé ici. */
  titre: string | null
}
export const COUPE0: Coupe = { mode: 'aucune', pos: 0.5, a: 0, b: 0, inverse: false, plan: true, double: false, epaisseur: 0.12 }
export const SYSTEMES = ['peau', 'graisse', 'fascias', 'muscles', 'tendons', 'articulations', 'squelette', 'coeur', 'arteres', 'veines', 'snc', 'nerfs', 'sens', 'respiratoire', 'digestif', 'urinaire', 'genital', 'endocrinien', 'lymphatique', 'cavites', 'attaches'] as const
/** Les cavités entourent les organes : translucides d'office. */
const OP0: Record<string, number> = { cavites: 0.38 }
export const couches = (vis: string[], op: Record<string, number> = {}): Record<string, Couche> => Object.fromEntries(SYSTEMES.map((s) => [s, { v: vis.includes(s), o: op[s] ?? OP0[s] ?? 1, verrou: false, col: null }]))
export const scene0 = (): Scene => ({ couches: couches(['muscles', 'tendons', 'articulations', 'squelette', 'sens']), masquees: [], forcees: [], opacites: {}, couleurs: {}, isole: null, reste: 0, selection: [], cote: 'tous', region: null, plan: 'tous', profondeur: { v: 0, portee: 'corps', cible: null, sids: [] }, eclate: { v: 0, methode: 'anatomique', axe: 'y', portee: 'corps', ampleur: 1, lignes: true }, places: {}, verrous: [], coupe: { ...COUPE0 }, etiquettes: 'selection', rayonX: false, tissus: false, titre: null })
export interface Preset { id: string; nom: string; aide: string; scene: Partial<Scene> }
const ORG = ['coeur', 'respiratoire', 'digestif', 'urinaire', 'endocrinien', 'genital']
export const PRESETS: Preset[] = [
  { id: 'corps', nom: 'Corps complet', aide: 'La surface du corps', scene: { couches: couches(['peau', 'sens']) } },
  { id: 'muscles', nom: 'Anatomie musculaire', aide: 'Muscles, tendons et os', scene: { couches: couches(['muscles', 'tendons', 'articulations', 'squelette', 'sens']) } },
  { id: 'sous-peau', nom: 'Sous la peau', aide: 'Derme et graisse, la peau retirée', scene: { couches: couches(['graisse', 'sens', 'muscles', 'tendons', 'squelette']) } },
  { id: 'cavites', nom: 'Cavités du corps', aide: 'Thorax, abdomen, bassin, crâne et canal vertébral', scene: { couches: couches(['cavites', 'squelette'], { squelette: 0.22, cavites: 0.6 }) } },
  { id: 'squelette', nom: 'Squelette', aide: 'Os et cartilages', scene: { couches: couches(['squelette']) } },
  { id: 'organes', nom: 'Organes internes', aide: 'Viscères dans le squelette estompé', scene: { couches: couches([...ORG, 'squelette', 'snc'], { squelette: 0.16 }) } },
  { id: 'vaisseaux', nom: 'Vascularisation', aide: 'Cœur, artères et veines', scene: { couches: couches(['coeur', 'arteres', 'veines', 'squelette'], { squelette: 0.14 }) } },
  { id: 'nerfs', nom: 'Système nerveux', aide: 'Encéphale, moelle et nerfs', scene: { couches: couches(['snc', 'nerfs', 'squelette', 'sens'], { squelette: 0.14 }) } },
  { id: 'articulations', nom: 'Articulations', aide: 'Os, ligaments, ménisques et capsules', scene: { couches: couches(['squelette', 'articulations', 'tendons']) } },
  { id: 'muscles-os', nom: 'Muscles et os', aide: 'Muscles translucides sur le squelette', scene: { couches: couches(['muscles', 'squelette'], { muscles: 0.45 }) } },
  { id: 'muscles-tendons', nom: 'Muscles et tendons', aide: 'Sans les os', scene: { couches: couches(['muscles', 'tendons', 'fascias'], { fascias: 0.25 }) } },
  { id: 'organes-vaisseaux', nom: 'Organes et vaisseaux', aide: 'Viscères et leurs vaisseaux', scene: { couches: couches([...ORG, 'arteres', 'veines']) } },
  { id: 'lymphe', nom: 'Système lymphatique', aide: 'Nœuds, rate, thymus et tonsilles', scene: { couches: couches(['lymphatique', 'peau', 'squelette'], { peau: 0.1, squelette: 0.12 }) } },
  { id: 'tissus', nom: 'Les quatre tissus', aide: 'Chaque pièce prend la couleur de son tissu', scene: { couches: couches(['muscles', 'tendons', 'articulations', 'squelette', 'nerfs', 'snc', 'sens', 'coeur', 'respiratoire', 'digestif', 'urinaire', 'endocrinien', 'genital']), tissus: true } },
  { id: 'radio', nom: 'Vue radiographique', aide: 'Rendu pédagogique, pas une vraie radiographie', scene: { couches: couches(['squelette', 'peau', 'respiratoire', 'coeur'], {}), rayonX: true } },
]
interface EtatScene {
  scene: Scene; passe: Scene[]; futur: Scene[]; survol: number | null; outil: Outil; geste: Scene | null; vues: PoseCamera[]
  modifier(f: (s: Scene) => Partial<Scene>, o?: { geste?: boolean }): void
  finGeste(): void; annuler(): void; retablir(): void; charger(s: Partial<Scene>, o?: { garder?: boolean }): void; survoler(s: number | null): void; choisirOutil(o: Outil): void
}
const MAX = 80
export const useScene = create<EtatScene>((set, get) => ({
  scene: scene0(), passe: [], futur: [], survol: null, outil: 'selection', geste: null, vues: [],
  modifier(f, o) {
    const { scene, passe, geste } = get(), n = { ...scene, ...f(scene) }
    if (o?.geste) return set({ scene: n, geste: geste ?? scene, futur: [] })
    set({ scene: n, passe: [...passe, geste ?? scene].slice(-MAX), futur: [], geste: null })
  },
  finGeste() { const { geste, passe, scene } = get(); if (geste) set({ geste: null, passe: geste === scene ? passe : [...passe, geste].slice(-MAX) }) },
  annuler() { const { passe, futur, scene } = get(); if (passe.length) set({ scene: passe[passe.length - 1], passe: passe.slice(0, -1), futur: [scene, ...futur], geste: null }) },
  retablir() { const { passe, futur, scene } = get(); if (futur.length) set({ scene: futur[0], futur: futur.slice(1), passe: [...passe, scene], geste: null }) },
  charger(s, o) { const { scene, passe } = get(); set({ scene: { ...(o?.garder ? scene : scene0()), ...s }, passe: [...passe, scene].slice(-MAX), futur: [], geste: null }) },
  survoler(s) { if (get().survol !== s) set({ survol: s }) }, choisirOutil(outil) { set({ outil }) },
}))
// --- sérialisation (lien partageable et fichiers de configuration)
export interface SceneExport { app: 'anatomia'; v: 1; scene: Partial<Record<keyof Scene, unknown>>; camera?: PoseCamera; /** notes, mesures et reliefs joints */ reperes?: unknown }
type Ids = { id: (sid: number) => string; sid: (id: string) => number | undefined }
const rec = (o: Record<number, any>, f: (n: number) => string) => Object.fromEntries(Object.entries(o).map(([k, v]) => [f(+k), v]))
export function exporterScene(s: Scene, ids: Ids, camera?: PoseCamera): SceneExport {
  const base = scene0(), out: Record<string, unknown> = {}
  const conv: Record<string, unknown> = { ...s, masquees: s.masquees.map(ids.id), forcees: s.forcees.map(ids.id), isole: s.isole?.map(ids.id) ?? null, selection: s.selection.map(ids.id), verrous: s.verrous.map(ids.id), opacites: rec(s.opacites, ids.id), couleurs: rec(s.couleurs, ids.id), places: rec(s.places, ids.id), profondeur: { ...s.profondeur, sids: s.profondeur.sids.map(ids.id) } }
  for (const k of Object.keys(base) as (keyof Scene)[]) if (JSON.stringify(conv[k]) !== JSON.stringify(base[k])) out[k] = conv[k]
  return { app: 'anatomia', v: 1, scene: out, ...(camera ? { camera } : {}) }
}
const num = (x: unknown, d: number, lo = -1e4, hi = 1e4) => (typeof x === 'number' && isFinite(x) ? Math.min(hi, Math.max(lo, x)) : d)
export function importerScene(e: unknown, ids: Ids): { scene: Scene; camera?: PoseCamera } {
  const x = e as SceneExport; if (!x || x.app !== 'anatomia' || typeof x.scene !== 'object') throw new Error('Ce fichier n’est pas une scène Anatomia.')
  const s = scene0(), b = x.scene as any, l = (a: unknown): number[] => (Array.isArray(a) ? a.map((i) => ids.sid(String(i))).filter((i): i is number => i !== undefined) : [])
  const r = <T,>(o: unknown, f: (v: any) => T | null): Record<number, T> => { const out: Record<number, T> = {}; if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) { const i = ids.sid(k), y = f(v); if (i !== undefined && y !== null) out[i] = y } return out }
  const hex = (v: any) => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : null)
  if (b.couches) for (const k of SYSTEMES) { const c = b.couches[k]; if (c) s.couches[k] = { v: !!c.v, o: num(c.o, 1, 0, 1), verrou: !!c.verrou, col: hex(c.col) } }
  s.masquees = l(b.masquees); s.forcees = l(b.forcees); s.selection = l(b.selection); s.verrous = l(b.verrous); s.isole = b.isole ? l(b.isole) : null; if (s.isole && !s.isole.length) s.isole = null
  s.reste = num(b.reste, 0, 0, 1); s.opacites = r(b.opacites, (v) => num(v, 1, 0, 1)); s.couleurs = r(b.couleurs, hex)
  s.places = r(b.places, (v) => (Array.isArray(v?.p) && Array.isArray(v?.q) ? { p: [0, 1, 2].map((i) => num(v.p[i], 0, -5, 5)) as V3, q: [0, 1, 2, 3].map((i) => num(v.q[i], i === 3 ? 1 : 0, -1, 1)) as [number, number, number, number] } : null))
  if (['tous', 'r', 'l'].includes(b.cote)) s.cote = b.cote
  if (typeof b.region === 'string') s.region = b.region
  if (['tous', 'superficiel', 'profond'].includes(b.plan)) s.plan = b.plan
  if (b.profondeur) s.profondeur = { v: num(b.profondeur.v, 0, 0, 1), portee: ['corps', 'systeme', 'region', 'selection'].includes(b.profondeur.portee) ? b.profondeur.portee : 'corps', cible: typeof b.profondeur.cible === 'string' ? b.profondeur.cible : null, sids: l(b.profondeur.sids) }
  if (b.eclate) s.eclate = { ...s.eclate, ...Object.fromEntries(Object.entries(b.eclate).filter(([k, v]) => k in s.eclate && typeof v === typeof (s.eclate as any)[k])), v: num(b.eclate.v, 0, 0, 1), ampleur: num(b.eclate.ampleur, 1, 0.3, 2) }
  if (b.coupe) s.coupe = { ...s.coupe, ...Object.fromEntries(Object.entries(b.coupe).filter(([k, v]) => k in s.coupe && typeof v === typeof (s.coupe as any)[k])), pos: num(b.coupe.pos, 0.5, 0, 1) }
  if (['aucune', 'selection', 'principales', 'toutes', 'muscles', 'os', 'organes', 'nerfs', 'vaisseaux', 'pointeur'].includes(b.etiquettes)) s.etiquettes = b.etiquettes as ModeEtiquettes
  s.rayonX = !!b.rayonX; s.tissus = !!b.tissus; if (typeof b.titre === 'string') s.titre = b.titre.slice(0, 80)
  const c = x.camera as any, camera = c && Array.isArray(c.c) ? { c: [0, 1, 2].map((i) => num(c.c[i], 0, -3, 3)) as V3, d: num(c.d, 4, 0.018, 12), t: num(c.t, 0), p: num(c.p, 1.57, 0, Math.PI) } : undefined
  return { scene: s, camera }
}
