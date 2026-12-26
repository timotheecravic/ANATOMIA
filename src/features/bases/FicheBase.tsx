/** Fiche d'une leçon des bases : les mots à retenir, où aller ensuite et les références. */
import { Link } from 'react-router'
import { Section } from '@/components/ui'
import type { Base } from '@/data/bases/liste'
import type { Lecon } from '@/data/lecons/lire'
import { lienRef, REFS } from '@/data/processus/sources'
import { element } from '@/features/apprendre/element'
export function FicheBase({ b, l, sources }: { b: Base; l: Lecon; sources: string[] }) {
  const mots = [...new Map(l.etapes.flatMap((e) => e.mots ?? [])).entries()].sort((x, y) => x[0].localeCompare(y[0], 'fr')), liens = b.liens.flatMap((x) => { const e = element(x); return e ? [e] : [] })
  return <div data-test="fiche-base"><Section titre="L’essentiel"><p>{l.intro}</p><ol className="mt-3 grid gap-1.5">{l.chaine.map((x, i) => <li key={x} className="flex gap-2.5"><span className="w-4 shrink-0 text-doux tabular-nums">{i + 1}</span>{x}</li>)}</ol></Section>
    {mots.length > 0 && <Section titre="Les mots à retenir"><dl className="grid gap-2.5">{mots.map(([m, d]) => <div key={m}><dt className="font-medium">{m}</dt><dd className="text-doux">{d}</dd></div>)}</dl></Section>}
    {liens.length > 0 && <Section titre="Pour aller plus loin"><ul className="grid gap-2">{liens.map((e) => <li key={e.a}><Link to={e.a} className="flex min-h-11 items-center gap-3 rounded-xl bg-creux px-3 py-2 text-sm font-medium hover:brightness-[.97]"><span className="min-w-0 flex-1">{e.nom}</span><span className="text-[13px] font-normal text-doux">{e.genre}</span></Link></li>)}</ul></Section>}
    <Section titre="Niveau de précision"><p className="text-sm">Les os, les muscles et les organes viennent du modèle anatomique. Ce qui se voit au microscope est un dessin en 3D simplifié : tailles, couleurs et nombres de cellules sont adaptés pour être lisibles.</p></Section>
    <Section titre="Références"><ul className="grid gap-3" data-test="references">{sources.map((s) => <li key={s} className="text-sm"><p>{REFS[s].ref}.</p><a href={lienRef(s)} target="_blank" rel="noreferrer" className="text-[13px] font-medium text-accent-texte">{lienRef(s).includes('pubmed') ? 'Voir sur PubMed' : 'Voir la source'}</a></li>)}</ul></Section>
    <p className="border-t border-bord pt-3 text-[13px] text-doux">Contenu éducatif. Il ne remplace pas l’avis d’un professionnel de santé.</p></div>
}
