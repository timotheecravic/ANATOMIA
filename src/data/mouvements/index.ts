/** Bibliothèque complète des mouvements et liens vers les structures. */
import type { Atlas } from '@/data/atlas'
import { enregistrer } from '@/data/liens-mouvements'
import { ARTICULAIRES } from './articulaires'
import { BAS, TRONC } from './bas'
import { BAS2, TRONC2 } from './bas2'
import { ETIREMENTS } from './etirements'
import { FONCTIONNELS } from './fonctionnels'
import { HAUT } from './haut'
import { HAUT2 } from './haut2'
import { MUSCLES } from './muscles'
import { REEDUCATION } from './reeducation'
import { SPORT } from './sport'
import type { Categorie, Mouvement, Role, RoleMuscle } from './types'
export * from './types'
export { MUSCLES }
export const EXERCICES = [...HAUT, ...HAUT2, ...BAS, ...BAS2, ...TRONC, ...TRONC2]
export const MOUVEMENTS: Mouvement[] = [...ARTICULAIRES, ...EXERCICES, ...REEDUCATION, ...ETIREMENTS, ...SPORT, ...FONCTIONNELS]
export const CATEGORIES: [Categorie, string, 'articulaire' | 'exercice' | 'soin' | 'fonctionnel'][] = [['tete', 'Tête et cou', 'articulaire'], ['epaule', 'Épaule', 'articulaire'], ['coude', 'Coude et avant-bras', 'articulaire'], ['poignet', 'Poignet', 'articulaire'], ['main', 'Main', 'articulaire'], ['colonne', 'Colonne vertébrale', 'articulaire'], ['hanche', 'Hanche', 'articulaire'], ['genou', 'Genou', 'articulaire'], ['cheville', 'Cheville et pied', 'articulaire'], ['haut', 'Haut du corps', 'exercice'], ['bas', 'Bas du corps', 'exercice'], ['tronc', 'Tronc', 'exercice'], ['reeducation', 'Rééducation et prévention', 'soin'], ['etirement', 'Étirements et mobilité', 'soin'], ['sport', 'Gestes sportifs', 'fonctionnel'], ['fonctionnel', 'Gestes du quotidien', 'fonctionnel']]
export const mouvement = (id: string) => MOUVEMENTS.find((m) => m.id === id)
export const ROLES: Record<Role, { nom: string; pluriel: string; aide: string; lettre: string }> = { moteur: { nom: 'Moteur principal', pluriel: 'Moteurs principaux', aide: 'produisent ou freinent directement le mouvement', lettre: 'M' }, synergiste: { nom: 'Synergiste', pluriel: 'Synergistes', aide: 'aident les moteurs principaux', lettre: 'S' }, stabilisateur: { nom: 'Stabilisateur', pluriel: 'Stabilisateurs', aide: 'maintiennent les articulations en place', lettre: 'F' }, antagoniste: { nom: 'Antagoniste', pluriel: 'Antagonistes', aide: 'produisent le mouvement inverse', lettre: 'A' }, etire: { nom: 'Étiré', pluriel: 'Muscles étirés', aide: 'sont allongés et mis en tension', lettre: 'É' } }
/** Associe chaque muscle aux mouvements où il intervient. */
export function relierMouvements() { for (const m of MOUVEMENTS) for (const [k, r] of m.muscles) for (const c of MUSCLES[k][1]) enregistrer(c, { id: m.id, nom: m.nom, role: ROLES[r].nom }) }
/** Structures d'un muscle de la bibliothèque, éventuellement d'un seul côté. */
export const sidsMuscle = (atlas: Atlas, k: string, cote?: 'r' | 'l'): number[] => MUSCLES[k][1].flatMap((c) => atlas.concepts[atlas.parId.get(c)?.i ?? -1]?.sids ?? []).filter((s) => !cote || atlas.structures[s].cote === cote || atlas.structures[s].cote === 'm')
/** Mouvement d'un seul membre : les poses ne nomment que le côté droit. */
export const unilateral = (m: Mouvement): 'r' | undefined => { if (!m.angle) return undefined; const k = Object.keys(m.angle.pose((m.angle.min + m.angle.max) / 2)); return k.some((x) => x.endsWith('.d')) && !k.some((x) => x.endsWith('.g')) ? 'r' : undefined }
/** Côté servant de référence pour décrire le travail d'un muscle. */
export const coteDe = (m: Mouvement, e: RoleMuscle): 'r' | 'l' | undefined => e[3] ?? unilateral(m) ?? (m.alterne ? 'r' : undefined)
/** Couleurs des rôles : palette courante, ou palette distinguable en cas de daltonisme. */
export const PALETTE: Record<Role, string> = { moteur: '#D7263D', synergiste: '#F08A24', stabilisateur: '#F2C933', antagoniste: '#3A7BD5', etire: '#12A594' }
export const PALETTE_DALTO: Record<Role, string> = { moteur: '#B5305A', synergiste: '#E69F00', stabilisateur: '#F5E9A6', antagoniste: '#0A4F9E', etire: '#56B4E9' }
export const GRIS = '#C6C9D1'
