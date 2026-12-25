/** Pendant une étape d'un geste : ce que fait chaque muscle moteur, mesuré sur le modèle. */
import { Equal, FoldHorizontal, UnfoldHorizontal, type LucideIcon } from 'lucide-react'
import { cx } from '@/components/ui'
import type { Geste } from '@/data/apprendre/visites'
import { MUSCLES } from '@/data/mouvements'
import { LIEU } from '@/data/lecons/mouvement'
import type { Contraction, Joueur } from '@/engine/biomechanics/joueur'
import { usePrefs } from '@/state/prefs'
import { couleursRoles } from './scene'
const ICONE: Record<Contraction, LucideIcon> = { raccourcit: FoldHorizontal, allonge: UnfoldHorizontal, stable: Equal }
const DIT: Record<Contraction, [string, string]> = { raccourcit: ['se raccourcit', 'il tire'], allonge: ['s’allonge', 'il freine'], stable: ['garde sa longueur', 'il tient'] }
export function Travail({ j, g, petit }: { j: Joueur; g: Geste; petit?: boolean }) {
  const prefs = usePrefs(), mv = j.mv; if (!mv || mv.id !== g.id || g.de === undefined || g.a === undefined) return null
  // geste rapide où plusieurs articulations bougent à la fois : le texte de la phase dit ce que font les muscles, la longueur seule tromperait
  const rapide = mv.cat === 'fonctionnel' || mv.cat === 'sport', col = couleursRoles(prefs), R = j.roles((g.de + g.a) / 2), l = R.filter((x) => x[1] === 'moteur' || x[1] === 'etire').slice(0, petit ? 2 : 4).map((x) => ({ x, c: rapide ? null : j.bilanPhase(x[0], g.de!, g.a!) })); if (!l.length) return null
  // sans charge connue, un raccourcissement ne dit pas qui force : la conclusion est réservée aux exercices
  return <ul data-test="travail" className={cx('grid', petit ? 'mt-2 gap-1.5 text-[15px]' : 'cours-liste monte mt-[clamp(14px,2.4vh,28px)] gap-[clamp(8px,1.4vh,16px)] [animation-delay:120ms]')}>{l.map(({ x: [k, r], c }) => { const I = c && ICONE[c.etat]; return <li key={k} className="flex items-start gap-[0.7em]"><span className="mt-[0.36em] size-[0.72em] shrink-0 rounded-full" style={{ background: col[r] }} aria-hidden /><span><strong className="font-semibold">{MUSCLES[k][0]}</strong>{c && I && <span className="text-doux"> <I className="mx-[0.15em] inline size-[0.95em] align-[-0.12em]" aria-hidden />{DIT[c.etat][0]}{r === 'moteur' && c.actif && !mv.angle && ` : ${DIT[c.etat][1]}`}</span>}{!c && LIEU[k] && <span className="text-doux">, {LIEU[k]}</span>}</span></li> })}</ul>
}
