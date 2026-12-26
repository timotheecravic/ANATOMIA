/** Les bases : les premières notions, dans l'ordre où l'on gagne à les lire. */
import { ArrowRight, Check, Search, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { Page } from '@/App'
import { Titre } from '@/components/ui'
import { BASE } from '@/data/atlas'
import { BASES, imageBase, PARTIES, type Base } from '@/data/bases/liste'
import { mots } from '@/services/search/recherche'
import { useLocal } from '@/state/prefs'
const INDEX = BASES.map((b) => ({ b, t: mots(`${b.titre} ${b.question} ${b.mots} ${PARTIES.find((p) => p.id === b.partie)!.nom}`) }))
function Carte({ b, n }: { b: Base; n: number }) {
  const fait = useLocal((s) => s.lecons.includes(`a-${b.id}`))
  return <Link to={`/bases/${b.id}`} data-test="carte-base" className="group flex flex-col overflow-hidden rounded-2xl border border-bord bg-carte transition hover:border-accent"><span className="relative block overflow-hidden bg-creux"><img src={`${BASE}vignettes/${imageBase(b.id)}.webp`} width={400} height={250} loading="lazy" alt="" className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.03]" />{fait && <span className="absolute top-2.5 right-2.5 grid size-7 place-items-center rounded-full bg-plein text-white"><Check size={16} aria-label="Leçon terminée" /></span>}</span><span className="flex flex-1 flex-col px-4 pt-3 pb-3.5"><span className="text-[16px] leading-snug font-semibold"><span className="mr-1.5 font-normal text-doux tabular-nums">{n}</span>{b.titre}</span><span className="mt-1 text-sm leading-snug text-doux">{b.question}</span></span></Link>
}
export default function Bases() {
  const [q, setQ] = useState(''), lecons = useLocal((s) => s.lecons), m = mots(q), trouves = m.length ? INDEX.filter((x) => m.every((k) => x.t.some((t) => t.startsWith(k) || (k.length > 3 && t.includes(k))))).map((x) => x.b) : null, grille = 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4', faits = BASES.filter((b) => lecons.includes(`a-${b.id}`)).length, suite = BASES.find((b) => !lecons.includes(`a-${b.id}`)), num = (b: Base) => BASES.indexOf(b) + 1
  return <Page large><Titre sous="Partez de zéro : les mots de l’anatomie, les quatre tissus, l’intérieur des organes et l’équilibre du corps. Une idée par écran, en 3D.">Les bases</Titre>
    <div className="flex flex-wrap items-center gap-3">{suite && <Link to={`/bases/${suite.id}`} data-test="suite-bases" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-plein px-5 text-sm font-medium text-white transition hover:brightness-110">{faits ? `Continuer : ${suite.titre}` : 'Commencer par le début'}<ArrowRight size={17} aria-hidden /></Link>}<label className="flex h-11 w-full items-center gap-3 rounded-xl border border-bord bg-carte px-4 focus-within:border-accent sm:w-80"><Search size={17} className="text-doux" aria-hidden /><input value={q} onChange={(e) => setQ(e.target.value)} data-test="recherche-bases" aria-label="Rechercher une notion" placeholder="Tissu, proximal, ostéon…" className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-doux" />{q && <button type="button" aria-label="Effacer" onClick={() => setQ('')}><X size={16} className="text-doux" /></button>}</label>{faits > 0 && <span className="text-sm text-doux tabular-nums">{faits} sur {BASES.length} terminées</span>}</div>
    {trouves ? <section className="mt-8"><h2 className="mb-3 text-lg font-semibold" aria-live="polite">{trouves.length ? `${trouves.length} leçon${trouves.length > 1 ? 's' : ''}` : 'Aucune leçon ne correspond'}</h2>{trouves.length ? <div className={grille}>{trouves.map((b) => <Carte key={b.id} b={b} n={num(b)} />)}</div> : <p className="text-doux">Essayez « tissu », « os » ou « neurone ».</p>}</section>
      : PARTIES.map((p) => <section key={p.id} id={p.id} data-test="partie-bases" className="mt-10"><h2 className="text-xl font-semibold tracking-tight">{p.nom}</h2><p className="mt-0.5 mb-3.5 text-sm text-doux">{p.texte}</p><div className={grille}>{BASES.filter((b) => b.partie === p.id).map((b) => <Carte key={b.id} b={b} n={num(b)} />)}</div></section>)}
    <p className="mt-12 max-w-3xl border-t border-bord pt-5 text-[13px] text-doux">Leçons écrites à partir de chapitres de référence d’histologie, d’anatomie et de physiologie, cités dans la fiche de chaque leçon. Contenu éducatif, sans valeur de diagnostic.</p></Page>
}
