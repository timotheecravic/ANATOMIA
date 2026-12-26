/** Bibliothèque des blessures et des maladies, rangées par partie du corps. */
import { Search, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Page } from '@/App'
import { Choix, Segments, Titre } from '@/components/ui'
import { BASE } from '@/data/atlas'
import { FAMILLES, familleDe, imageMaladie, MALADIES, type Maladie } from '@/data/maladies/liste'
import { mots } from '@/services/search/recherche'
const INDEX = MALADIES.map((f) => ({ f, t: mots(`${f.nom} ${f.court} ${f.syn} ${familleDe(f.fam)}`) }))
export const CarteMaladie = ({ f }: { f: Maladie }) => <Link to={`/maladies/${f.id}`} data-test="carte-maladie" className="group overflow-hidden rounded-2xl border border-bord bg-carte transition hover:border-accent"><img src={`${BASE}vignettes/${imageMaladie(f)}.webp`} width={320} height={300} loading="lazy" alt="" className="aspect-[16/15] w-full bg-creux object-contain transition duration-300 group-hover:scale-[1.03]" /><span className="block px-3.5 pt-2.5 pb-3"><span className="block text-[15px] leading-snug font-medium">{f.nom}</span><span className="mt-0.5 block text-[13px] leading-snug text-doux">{f.court}</span></span></Link>
export default function Maladies() {
  const [p, setP] = useSearchParams(), [q, setQ] = useState(''), cat = p.get('c'), genre = p.get('g') ?? 'tous', m = mots(q), liste = INDEX.filter((x) => (!cat || x.f.fam === cat) && (genre === 'tous' || x.f.genre === genre) && m.every((k) => x.t.some((t) => t.startsWith(k) || (k.length > 3 && t.includes(k))))).map((x) => x.f)
  const mettre = (k: string, v: string | null) => setP((x) => { const n = new URLSearchParams(x); if (v) n.set(k, v); else n.delete(k); return n }, { replace: true })
  return <Page large><Titre sous="Ce qui se passe vraiment dans le corps, étape par étape, comparé à un corps sain.">Blessures et maladies</Titre>
    <div className="flex flex-wrap items-center gap-3"><label className="flex h-11 w-full items-center gap-3 rounded-xl border border-bord bg-carte px-4 focus-within:border-accent sm:w-96"><Search size={17} className="text-doux" aria-hidden /><input value={q} onChange={(e) => setQ(e.target.value)} data-test="recherche-maladie" aria-label="Rechercher une blessure ou une maladie" placeholder="Entorse, arthrose, AVC…" className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-doux" />{q && <button type="button" aria-label="Effacer" onClick={() => setQ('')}><X size={16} className="text-doux" /></button>}</label><div className="w-full sm:w-[340px]"><Segments nom="Type" v={genre} onChange={(v) => mettre('g', v === 'tous' ? null : v)} options={[{ id: 'tous', nom: 'Tout' }, { id: 'b', nom: 'Blessures' }, { id: 'm', nom: 'Maladies' }]} /></div><span className="text-sm text-doux tabular-nums" data-test="nombre-maladies">{liste.length} sujet{liste.length > 1 ? 's' : ''}</span></div>
    <div className="sans-barre -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">{FAMILLES.map((c) => <Choix key={c[0]} actif={cat === c[0]} test={`fam-${c[0]}`} onClick={() => mettre('c', cat === c[0] ? null : c[0])}>{c[1]}</Choix>)}</div>
    {FAMILLES.map((c) => { const l = liste.filter((x) => x.fam === c[0]); return l.length ? <section key={c[0]} className="mt-8"><h2 className="mb-3 text-lg font-semibold">{c[1]}</h2><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">{l.map((x) => <CarteMaladie key={x.id} f={x} />)}</div></section> : null })}
    {!liste.length && <p className="mt-10 text-doux">Aucun sujet ne correspond. Essayez « genou », « tendon » ou « cœur ».</p>}
    <p className="mt-12 max-w-2xl border-t border-bord pt-5 text-[13px] text-doux">Contenu éducatif, sans valeur de diagnostic. En cas d’urgence, appelez le 15 (Samu) ou le 112, numéro d’urgence européen. Par SMS, le 114 est accessible aux personnes sourdes ou malentendantes.</p></Page>
}
