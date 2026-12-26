/** Fiche écrite d'un phénomène du corps : résumé, détails, étapes, couleurs, précision et références. */
import { Link } from 'react-router'
import { Section } from '@/components/ui'
import { ficheDe, PROCESSUS } from '@/data/processus/liste'
import { lienRef, REFS } from '@/data/processus/sources'
import type { Precision, Processus } from '@/engine/physiology/atelier'
import { EnBases } from '@/features/bases/EnBases'
import { EnSvt } from '@/features/svt/EnSvt'
import { sang } from './films/commun'
const PREC: Record<Precision, [string, string]> = { modele: ['Trajets du modèle anatomique', 'Les structures et les trajets viennent du modèle. Les vitesses sont pédagogiques.'], reconstruit: ['En partie reconstruit', 'Les structures viennent du modèle ; certains trajets ou mouvements ont été reconstruits.'], schema: ['Schéma', 'Trop petit pour le modèle anatomique : dessin en 3D simplifié, hors échelle.'] }
export const couleur = (col: string) => (col === 'riche' ? sang().riche : col === 'pauvre' ? sang().pauvre : col)
export function Legende({ p }: { p: Processus }) { return <Section titre="Couleurs"><ul className="grid gap-1.5 text-sm">{p.legende!.map((l) => <li key={l.nom} className="flex items-center gap-2.5"><span className="size-3.5 shrink-0 rounded-full" style={{ background: couleur(l.col) }} />{l.nom}</li>)}</ul><p className="mt-2 text-[13px] text-doux">Ces couleurs sont une convention de dessin.</p></Section> }
export function Sources({ p }: { p: Processus }) { return <><Section titre="Niveau de précision"><p className="text-sm font-medium">{PREC[p.precision][0]}</p><p className="mt-0.5 text-sm text-doux">{PREC[p.precision][1]}</p><p className="mt-2 text-sm">{p.limites}</p></Section><Section titre="Références"><ul className="grid gap-3" data-test="references">{p.sources.map((s) => <li key={s} className="text-sm"><p>{REFS[s].ref}.</p><a href={lienRef(s)} target="_blank" rel="noreferrer" className="text-[13px] font-medium text-accent-texte">{lienRef(s).includes('pubmed') ? 'Voir sur PubMed' : 'Voir la source'}</a></li>)}</ul></Section></> }
export function FicheProcessus({ p }: { p: Processus }) {
  return <div data-test="fiche-processus"><Section titre="En bref"><p>{p.resume}</p></Section><Section titre="Plus en détail"><p>{p.approfondi}</p></Section><Section titre="Étapes"><ol className="grid gap-2">{p.etapes.map((e) => <li key={e.nom}><span className="font-medium">{e.nom}. </span><span className="text-doux">{e.texte}</span></li>)}</ol></Section>{p.legende && <Legende p={p} />}<EnBases lien={`f:${p.id}`} /><EnSvt lien={`f:${p.id}`} /><Section titre="À voir aussi"><ul className="flex flex-wrap gap-2">{PROCESSUS.filter((x) => x.id !== p.id && x.cat === ficheDe(p.id)?.cat).map((x) => <li key={x.id}><Link to={`/physiologie/${x.id}`} className="inline-flex min-h-9 items-center rounded-xl bg-creux px-3 text-[13px] font-medium hover:brightness-[.97]">{x.nom}</Link></li>)}</ul></Section><Sources p={p} /><p className="border-t border-bord pt-3 text-[13px] text-doux">Contenu éducatif. Il ne remplace pas l’avis d’un professionnel de santé.</p></div>
}
