/** Bibliothèque des mouvements : articulations, exercices et gestes du quotidien. */
import { Search, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Page } from '@/App'
import { Choix, Segments, Titre } from '@/components/ui'
import { BASE, chargerAtlas, type Atlas } from '@/data/atlas'
import { CATEGORIES, MOUVEMENTS, MUSCLES } from '@/data/mouvements'
import type { Mouvement } from '@/data/mouvements/types'
import { mots } from '@/services/search/recherche'
type Genre = 'tous' | 'exercice' | 'fonctionnel' | 'articulaire'
const INDEX = MOUVEMENTS.map((m) => ({ m, t: mots([m.nom, ...(m.syn ?? []), m.zone ?? '', CATEGORIES.find((c) => c[0] === m.cat)![1], ...m.muscles.filter((x) => x[1] === 'moteur').map((x) => MUSCLES[x[0]][0])].join(' ')) }))
const Carte = ({ m }: { m: Mouvement }) => <Link to={`/mouvements/${m.id}`} data-test="carte-mouvement" className="group overflow-hidden rounded-2xl border border-bord bg-carte transition hover:border-accent"><img src={`${BASE}vignettes/mouvements/${m.id}.webp`} width={320} height={300} loading="lazy" alt="" className="aspect-[16/15] w-full bg-creux object-contain transition duration-300 group-hover:scale-[1.03]" /><span className="block px-3.5 pt-2.5 pb-3"><span className="block text-[15px] leading-snug font-medium">{m.nom}</span><span className="mt-0.5 line-clamp-2 text-[13px] text-doux">{m.muscles.filter((x) => x[1] === 'moteur').slice(0, 3).map((x) => MUSCLES[x[0]][0]).join(', ')}</span></span></Link>
export default function Mouvements() {
  const [p, setP] = useSearchParams(), [q, setQ] = useState(''), genre = (p.get('g') as Genre) ?? 'tous', cat = p.get('c'), s = p.get('s'), [a, setA] = useState<Atlas | null>(null); useEffect(() => { if (s) void chargerAtlas().then(setA) }, [s])
  const mettre = (o: Record<string, string | null>) => setP((x) => { const n = new URLSearchParams(x); for (const [k, v] of Object.entries(o)) if (v) n.set(k, v); else n.delete(k); return n }, { replace: true })
  const cible = useMemo(() => { if (!s || !a) return null; const sid = a.sidParId.get(s) ?? a.sidParId.get(`${s}-r`); if (sid === undefined) return null; const c = a.concepts[a.structures[sid].c]; return { nom: a.nom(sid).replace(/ (droite?|gauche)$/, ''), id: c.id, al: Object.entries(MUSCLES).filter(([, m]) => m[1].includes(c.id)).map(([k]) => k) } }, [s, a])
  const m = mots(q), liste = INDEX.filter((x) => (genre === 'tous' || CATEGORIES.find((c) => c[0] === x.m.cat)![2] === genre) && (!cat || x.m.cat === cat) && (!cible || x.m.muscles.some((e) => cible.al.includes(e[0]))) && m.every((k) => x.t.some((t) => t.startsWith(k) || (k.length > 3 && t.includes(k))))).map((x) => x.m)
  const cats = CATEGORIES.filter((c) => genre === 'tous' || c[2] === genre)
  return <Page large><Titre sous="Voyez quels os bougent, quels muscles tirent et dans quel sens.">Mouvements</Titre>
    <div className="flex flex-wrap items-center gap-3"><label className="flex h-11 w-full items-center gap-3 rounded-xl border border-bord bg-carte px-4 focus-within:border-accent sm:w-80"><Search size={17} className="text-doux" aria-hidden /><input value={q} onChange={(e) => setQ(e.target.value)} data-test="recherche-mouvement" aria-label="Rechercher un mouvement" placeholder="Squat, biceps, épaule…" className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-doux" />{q && <button type="button" aria-label="Effacer" onClick={() => setQ('')}><X size={16} className="text-doux" /></button>}</label><div className="w-full sm:w-auto sm:min-w-[430px]"><Segments nom="Type de mouvement" v={genre} onChange={(v) => mettre({ g: v === 'tous' ? null : v, c: null })} options={[{ id: 'tous', nom: 'Tous' }, { id: 'exercice', nom: 'Exercices' }, { id: 'fonctionnel', nom: 'Quotidien' }, { id: 'articulaire', nom: 'Articulations' }]} /></div></div>
    <div className="sans-barre -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">{cats.length > 1 && cats.map((c) => <Choix key={c[0]} actif={cat === c[0]} test={`cat-${c[0]}`} onClick={() => mettre({ c: cat === c[0] ? null : c[0] })}>{c[1]}</Choix>)}</div>
    {s && a && <p className="mt-5 text-sm">{cible?.al.length ? <>Mouvements où intervient : <strong>{cible.nom}</strong>.</> : 'Cette structure n’a pas de rôle moteur dans la bibliothèque. Voici tous les mouvements.'} <button type="button" className="font-medium text-accent-texte" onClick={() => mettre({ s: null })}>Voir tout</button></p>}
    {cats.map((c) => { const l = liste.filter((x) => x.cat === c[0]); return l.length ? <section key={c[0]} className="mt-8"><h2 className="mb-3 text-lg font-semibold">{c[1]}</h2><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">{l.map((x) => <Carte key={x.id} m={x} />)}</div></section> : null })}
    {!liste.length && <p className="mt-10 text-doux">Aucun mouvement ne correspond. Essayez un muscle, une articulation ou un exercice.</p>}</Page>
}
