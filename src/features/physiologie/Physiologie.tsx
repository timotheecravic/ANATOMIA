/** Bibliothèque des processus du corps : circulation, respiration, fluides, digestion, reins, nerfs et sens. */
import { Search, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Page } from '@/App'
import { Choix, Segments, Titre } from '@/components/ui'
import { BASE } from '@/data/atlas'
import { CATS, NIVEAUX_FILM, niveauFilm, PROCESSUS, type Fiche } from '@/data/processus/liste'
import { mots } from '@/services/search/recherche'
const INDEX = PROCESSUS.map((f) => ({ f, t: mots(`${f.nom} ${f.court} ${f.syn} ${CATS.find((c) => c[0] === f.cat)![1]}`) }))
const INTRO: Partial<Record<string, string>> = { fluides: 'Tous les liquides ne circulent pas. Le sang tourne en boucle ; la salive et la bile sont sécrétées ; le liquide synovial et ceux des plèvres ne font que lubrifier.', circulation: 'Rouge pour le sang riche en oxygène, bleu pour le sang pauvre en oxygène : c’est une convention de dessin.' }
const Carte = ({ f }: { f: Fiche }) => <Link to={`/physiologie/${f.id}`} data-test="carte-processus" className="group overflow-hidden rounded-2xl border border-bord bg-carte transition hover:border-accent"><img src={`${BASE}vignettes/processus/${f.id}.webp`} width={320} height={300} loading="lazy" alt="" className="aspect-[16/15] w-full bg-creux object-contain transition duration-300 group-hover:scale-[1.03]" /><span className="block px-3.5 pt-2.5 pb-3"><span className="block text-[15px] leading-snug font-medium">{f.nom}</span><span className="mt-0.5 block text-[13px] leading-snug text-doux">{f.court}</span><span className="mt-1.5 block text-xs text-doux">{NIVEAUX_FILM.find((n) => n[0] === niveauFilm(f.id))![1]}</span></span></Link>
export default function Physiologie() {
  const [p, setP] = useSearchParams(), [q, setQ] = useState(''), cat = p.get('c'), niv = p.get('n') ?? 'tous', m = mots(q), liste = INDEX.filter((x) => (!cat || x.f.cat === cat) && (niv === 'tous' || niveauFilm(x.f.id) === niv) && m.every((k) => x.t.some((t) => t.startsWith(k) || (k.length > 3 && t.includes(k))))).map((x) => x.f)
  const mettre = (k: string, v: string | null) => setP((x) => { const n = new URLSearchParams(x); if (v) n.set(k, v); else n.delete(k); return n }, { replace: true }), choisir = (c: string | null) => mettre('c', c)
  return <Page large><Titre sous="Regardez le corps fonctionner, étape par étape.">Physiologie</Titre>
    <div className="flex flex-wrap items-center gap-3"><label className="flex h-11 w-full items-center gap-3 rounded-xl border border-bord bg-carte px-4 focus-within:border-accent sm:w-96"><Search size={17} className="text-doux" aria-hidden /><input value={q} onChange={(e) => setQ(e.target.value)} data-test="recherche-processus" aria-label="Rechercher un processus" placeholder="Cœur, digestion, réflexe…" className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-doux" />{q && <button type="button" aria-label="Effacer" onClick={() => setQ('')}><X size={16} className="text-doux" /></button>}</label><div className="w-full sm:w-[400px]"><Segments nom="Niveau" v={niv} onChange={(v) => mettre('n', v === 'tous' ? null : v)} options={[{ id: 'tous', nom: 'Tous' }, ...NIVEAUX_FILM.map(([id, nom]) => ({ id, nom }))]} /></div></div>
    <div className="sans-barre -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">{CATS.map((c) => <Choix key={c[0]} actif={cat === c[0]} test={`cat-${c[0]}`} onClick={() => choisir(cat === c[0] ? null : c[0])}>{c[1]}</Choix>)}</div>
    {CATS.map((c) => { const l = liste.filter((x) => x.cat === c[0]); return l.length ? <section key={c[0]} className="mt-8"><h2 className="text-lg font-semibold">{c[1]}</h2>{INTRO[c[0]] && !q && <p className="mt-1 max-w-2xl text-sm text-doux">{INTRO[c[0]]}</p>}<div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">{l.map((x) => <Carte key={x.id} f={x} />)}</div></section> : null })}
    {!liste.length && <p className="mt-10 text-doux">Aucun processus ne correspond. Essayez « sang », « rein » ou « oreille ».</p>}</Page>
}
