/** Question sur une animation : toucher un muscle moteur du mouvement montré. */
import type { Atlas } from '@/data/atlas'
import { mouvement, MUSCLES, sidsMuscle } from '@/data/mouvements'
import type { Question } from './questions'
import { avecArticle } from './questions'
import { theme } from './themes'
const IDS = 'curl-biceps extension-triceps squat leg-curl leg-extension extension-mollets crunch pompes developpe-couche tractions elevations-laterales genou-flexion genou-extension coude-flexion coude-extension cheville-dorsale cheville-plantaire hanche-abduction hanche-extension machoire-fermeture rowing'.split(' ')
export const IDS_MVT = IDS.filter((id) => mouvement(id))
export function questionMouvement(atlas: Atlas, r: () => number, voulu?: string): Question | null {
  const id = voulu ?? IDS_MVT[Math.floor(r() * IDS_MVT.length)], mv = mouvement(id); if (!mv) return null; const M = mv.muscles.filter((m) => m[1] === 'moteur'); if (!M.length) return null
  const sids = sidsMuscle(atlas, M[0][0]), ok = [...new Set(M.flatMap((m) => sidsMuscle(atlas, m[0])))], noms = M.map((m) => MUSCLES[m[0]][0]); return { cle: `mouvement|${id}|m|muscles`, type: 'mouvement', titre: `Touchez le muscle principal de ce mouvement : ${mv.nom[0].toLowerCase()}${mv.nom.slice(1)}`, consigne: 'Le mouvement continue pendant que vous cherchez.', cible: { id, nom: noms[0], cote: 'm', sids, ok, concept: atlas.structures[sids[0]]?.c ?? 0, fiche: null, texte: '' }, choix: [], bonne: -1, explication: noms.length > 1 ? `Moteurs : ${noms.map((n) => avecArticle(n)).join(', ')}.` : `C’est ${avecArticle(noms[0])} qui produit ce mouvement.`, theme: theme('muscles')!, toucher: true, mouvement: id }
}
