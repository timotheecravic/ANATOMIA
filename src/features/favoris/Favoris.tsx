import { Star, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Page } from '@/App'
import { Titre } from '@/components/ui'
import { Vignette } from '@/components/Vignette'
import { chargerAtlas, type Atlas } from '@/data/atlas'
import { useLocal } from '@/state/prefs'
export default function Favoris() {
  const { favoris, recents, configs, favori } = useLocal(), [a, setA] = useState<Atlas | null>(null); useEffect(() => { void chargerAtlas().then(setA) }, [])
  const L = ({ l, retirer }: { l: string[]; retirer?: boolean }) => <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{l.map((id) => { const k = a?.sidParId.get(id); if (!a || k === undefined) return null; return <li key={id} className="flex items-center rounded-2xl border border-bord bg-carte pr-1 transition hover:border-accent"><Link to={`/explorer?s=${id}`} className="flex min-w-0 flex-1 items-center gap-3 p-2.5"><Vignette id={id} taille={56} /><span className="min-w-0"><span className="line-clamp-2 text-sm font-medium">{a.nom(k)}</span><span className="text-[13px] text-doux">{a.systemes[a.structures[k].sys].fr}</span></span></Link>{retirer && <button type="button" aria-label={`Retirer ${a.nom(k)} des favoris`} onClick={() => favori(id)} className="grid size-10 place-items-center rounded-xl text-doux hover:bg-creux hover:text-alerte"><Trash2 size={17} /></button>}</li> })}</ul>
  return <Page><Titre sous="Enregistrés uniquement sur cet appareil.">Favoris</Titre>{favoris.length ? <L l={favoris} retirer /> : <div className="rounded-3xl border border-dashed border-bord p-10 text-center"><Star size={26} className="mx-auto text-doux" strokeWidth={1.5} aria-hidden /><p className="mt-3 font-medium">Pas encore de favori</p><p className="mx-auto mt-1 max-w-sm text-sm text-doux">Sélectionnez une structure dans l’explorateur, puis touchez l’étoile pour la retrouver ici.</p><Link to="/explorer?p=muscles" className="mt-4 inline-block font-medium text-accent-texte">Ouvrir l’explorateur</Link></div>}
    {configs.length > 0 && <section className="mt-10"><h2 className="mb-3 text-lg font-semibold">Vues enregistrées</h2><ul className="flex flex-wrap gap-2">{configs.map((k) => <li key={k.id}><Link to={`/explorer?config=${k.id}`} data-test="vue-enregistree" className="flex min-h-11 items-center rounded-xl border border-bord bg-carte px-4 text-sm font-medium transition hover:border-accent">{k.nom}</Link></li>)}</ul></section>}
    {recents.length > 0 && <section className="mt-10"><h2 className="mb-3 text-lg font-semibold">Consultés récemment</h2><L l={recents.slice(0, 12)} /></section>}</Page>
}
