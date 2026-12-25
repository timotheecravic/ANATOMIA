/** Textes complets des chapitres, chargés seulement à l'ouverture d'un chapitre. */
import type { Niveau } from './liste'
import { lire, type Chapitre } from './lire'
const FICHIERS: Record<Niveau, () => Promise<{ default: string }>> = { c4: () => import('./cycle4'), '2de': () => import('./seconde'), '1re': () => import('./premiere'), tle: () => import('./terminale') }
export const chargerNiveau = async (n: Niveau): Promise<Record<string, Chapitre>> => lire((await FICHIERS[n]()).default)
