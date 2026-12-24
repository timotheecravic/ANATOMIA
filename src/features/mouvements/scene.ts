/** Affichage d'un mouvement : couches, couleurs de rôle, muscles masqués ou estompés. */
import type { Atlas } from '@/data/atlas'
import { GRIS, PALETTE, PALETTE_DALTO } from '@/data/mouvements'
import type { Role } from '@/data/mouvements/types'
import type { Contexte } from '@/engine/partage'
import type { Prefs } from '@/state/prefs'
import { couches, scene0, type Scene } from '@/state/scene'
import { SANS, type Avec, type Corps } from './corps'
export type VueMvt = 'muscles' | 'combinee' | 'squelette'
export interface Affichage { vue: VueMvt; autres: number; opacite: number; ligaments: boolean; tendons: boolean; traction: boolean; attaches: boolean; angles: boolean; noms: boolean; couleurs: boolean; masques: number[]; avec: Avec }
export const AFF0: Affichage = { vue: 'muscles', autres: 1, opacite: 1, ligaments: true, tendons: true, traction: false, attaches: false, angles: true, noms: false, couleurs: true, masques: [], avec: SANS }
export const ORDRE: Role[] = ['moteur', 'synergiste', 'stabilisateur', 'antagoniste', 'etire']
export function couleursRoles(p: Pick<Prefs, 'roles' | 'daltonien'>): Record<Role, string> { const b = p.daltonien ? PALETTE_DALTO : PALETTE, r = p.roles; return Object.fromEntries(ORDRE.map((k, i) => [k, r && /^#[0-9a-f]{6}$/i.test(r[i] ?? '') ? r[i] : b[k]])) as Record<Role, string> }
export const sceneMvt = (a: Affichage, selection: number[]): Scene => ({ ...scene0(), couches: couches([...(a.vue === 'squelette' ? [] : ['muscles', 'sens']), ...(a.tendons && a.vue !== 'squelette' ? ['tendons'] : []), ...(a.ligaments ? ['articulations'] : []), 'squelette']), etiquettes: a.noms ? (a.vue === 'squelette' ? 'os' : 'muscles') : 'aucune', selection, masquees: a.masques })
let musc: { a: Atlas; l: number[] } | null = null
const muscles = (a: Atlas) => { if (musc?.a !== a) musc = { a, l: a.structures.filter((s) => s.sys === a.sys('muscles')).map((s) => s.sid) }; return musc!.l }
/** Applique rôles et opacités ; les muscles sans rôle deviennent gris. */
export function peindre(c: Contexte, a: Affichage, roles: Map<number, Role>, col: Record<Role, string>, selection: number[], corps: Corps | null = null) {
  const O = new Map<number, number>(), C = new Map<number, string>(), M = new Set(a.masques)
  for (const s of muscles(c.atlas)) { const r = roles.get(s); if (a.couleurs) C.set(s, r ? col[r] : GRIS); if (M.has(s)) O.set(s, 0); else if (a.vue !== 'squelette') O.set(s, r ? a.opacite : a.autres) }
  const sys = corps && Object.values(a.avec).some(Boolean) ? corps.couches(O, C) : {}, sc = sceneMvt(a, selection), l = Object.keys(sys)
  if (l.length) sc.couches = { ...sc.couches, ...Object.fromEntries(l.map((k) => [k, couches(l, sys)[k]])) }
  c.ctl.extraC = C; c.ctl.extraO = O; c.ctl.scene = null; return c.ctl.appliquer(sc)
}
