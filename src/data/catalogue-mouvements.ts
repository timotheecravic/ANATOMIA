/** Mouvements et pages proposés par la recherche (la bibliothèque complète est chargée à la demande). */
import type { TypeEntree } from '@/services/search/recherche'
export const MOUVEMENTS_RECHERCHE: { type: TypeEntree; id: string; nom: string; categorie: string; syn?: string[] }[] = []
