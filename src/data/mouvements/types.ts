/** Description d'un mouvement : une fonction donne la pose à chaque instant, tout le reste est du texte sourcé. */
import type { V3 } from '@/data/atlas'
import type { Q } from '@/engine/skeleton/quat'
import type { Objectifs, Pose, Squelette } from '@/engine/skeleton/squelette'
/** « etire » : muscle mis en tension par un étirement. */
export type Role = 'moteur' | 'synergiste' | 'stabilisateur' | 'antagoniste' | 'etire'
export type Categorie = 'tete' | 'epaule' | 'coude' | 'poignet' | 'main' | 'colonne' | 'hanche' | 'genou' | 'cheville' | 'haut' | 'bas' | 'tronc' | 'reeducation' | 'etirement' | 'sport' | 'fonctionnel'
export interface Accessoire { t: 'haltere' | 'barre' | 'barreFixe' | 'banc' | 'chaise' | 'sol' | 'marche' | 'appui' | 'coussin' | 'cable' | 'plateau' | 'poignee' | 'montant' | 'mur' | 'elastique' | 'ballon' | 'kettlebell' | 'roue' | 'caisse' | 'raquette'; p: V3; q?: Q; a?: V3; d?: number[] }
export interface Image { P: Pose; O?: (sq: Squelette) => Objectifs; acc?: (sq: Squelette) => Accessoire[] }
/** Muscle, rôle, précision, côté concerné si le mouvement est asymétrique. */
export type RoleMuscle = [string, Role, string?, ('r' | 'l')?]
export interface Phase { nom: string; de: number; a: number; texte: string; /** rôles propres à cette phase */ roles?: RoleMuscle[] }
export interface Mouvement {
  id: string; nom: string; cat: Categorie; syn?: string[]; resume: string; approfondi: string; duree: number; phases: Phase[]; muscles: RoleMuscle[]; articulations: [string, string][]
  image: (u: number) => Image; sources: string[]; conditions: string; vue: { t: number; p?: number; c?: V3; d?: number }
  /** Mouvement articulaire : curseur d'angle. */
  angle?: { nom: string; min: number; max: number; ref: string; src: 'soucie' | 'usuel' | 'chen' | 'mapelli'; unite?: string; pose: (x: number) => Pose; repos?: number }
  /** Les deux jambes font la même chose avec un demi-cycle d'écart. */ alterne?: boolean; zone?: string; mesures?: [string, string][]; cadre?: string[]
}
