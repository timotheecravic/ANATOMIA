/** Liens entre structures et mouvements, remplis depuis la bibliothèque d'exercices. */
export interface LienMouvement { id: string; nom: string; role: string }
const table = new Map<string, LienMouvement[]>()
export const enregistrer = (concept: string, l: LienMouvement) => { const t = table.get(concept) ?? table.set(concept, []).get(concept)!; if (!t.some((x) => x.id === l.id)) t.push(l) }
export const mouvementsDe = (concept: string): LienMouvement[] => table.get(concept) ?? []
let pr: Promise<void> | null = null
/** Charge la bibliothèque à la demande, puis relie chaque muscle à ses mouvements. */
export const chargerLiens = () => (pr ??= import('./mouvements').then((m) => m.relierMouvements()).catch((e) => { pr = null; throw e }))
