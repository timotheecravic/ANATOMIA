import { ArrowRight, ArrowUpRight, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Recherche } from '@/components/Recherche'
import { Vignette } from '@/components/Vignette'
import { CATEGORIES, type Categorie } from '@/data/categories'
import { BASE, chargerAtlas, type Atlas } from '@/data/atlas'
import { prechargerCatalogue } from '@/services/precharger'
import { useLocal } from '@/state/prefs'
import { Page } from '@/App'
import { cx } from '@/components/ui'
import { BandeauBases } from '@/features/bases/Bandeau'
export default function Accueil() {
  const { recents, favoris, derniere } = useLocal(), [a, setA] = useState<Atlas | null>(null); useEffect(() => { if (recents.length || favoris.length) void chargerAtlas().then(setA) }, [recents.length, favoris.length])
  useEffect(() => { const t = setTimeout(prechargerCatalogue, 1500); return () => clearTimeout(t) }, [])
  const noms = (l: string[]) => (a ? l.map((id) => ({ id, k: a.sidParId.get(id) })).filter((x) => x.k !== undefined).slice(0, 8).map((x) => ({ id: x.id, nom: a.nom(x.k!) })) : [])
  return <Page large><section className="relative mx-auto max-w-3xl pt-4 pb-10 text-center md:pt-10 md:pb-14"><h1 className="monte text-[clamp(2.1rem,6.5vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.035em]">Explorez le corps humain.</h1><p className="monte mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-balance text-doux" style={{ animationDelay: '40ms' }}>Découvrez chaque structure et comprenez son fonctionnement en trois dimensions.</p><div className="monte relative z-20 mt-8" style={{ animationDelay: '80ms' }}><Recherche grand /></div><div className="monte mt-5 flex flex-wrap justify-center gap-2" style={{ animationDelay: '120ms' }}><Link to="/explorer?p=muscles" data-test="entrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-plein px-5 text-sm font-medium text-white transition hover:brightness-110">Ouvrir le corps entier<ArrowRight size={17} aria-hidden /></Link>{derniere && <Link to="/explorer?reprendre=1" data-test="reprendre" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-bord bg-carte px-5 text-sm font-medium hover:border-accent"><Play size={15} aria-hidden />Reprendre : {derniere.titre}</Link>}</div></section>
    <BandeauBases classe="monte mb-3 md:mb-4" />
    <section aria-label="Catégories"><div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">{CATEGORIES.map((c, i) => <Carte key={c.id} c={c} i={i} />)}</div></section>
    {(['Consultés récemment', 'Favoris'] as const).map((t, i) => { const l = noms(i ? favoris : recents); return l.length > 0 && <section key={t} className="mt-12"><div className="mb-3 flex items-baseline justify-between"><h2 className="text-lg font-semibold">{t}</h2>{i === 1 && <Link to="/favoris" className="text-sm font-medium text-accent-texte">Tout voir</Link>}</div><div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">{l.map((x) => <Link key={x.id} to={`/explorer?s=${x.id}`} className="flex items-center gap-3 rounded-2xl border border-bord bg-carte p-2.5 transition hover:border-accent"><Vignette id={x.id} taille={48} /><span className="line-clamp-2 text-sm font-medium">{x.nom}</span></Link>)}</div></section> })}
    <footer className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-bord pt-6 text-[13px] text-doux"><p>Atlas libre et gratuit, sans compte. Contenu éducatif, sans valeur de diagnostic.</p><nav className="flex gap-5" aria-label="Pied de page"><Link to="/aide" className="hover:text-texte">Aide</Link><Link to="/aide/sources" className="hover:text-texte">Sources et licences</Link><a href="https://github.com/timotheecravic/ANATOMIA" className="hover:text-texte">Code source</a></nav></footer></Page>
}
/** Carte avec rendu réel du modèle ; l'image suit légèrement la souris. */
export function Carte({ c, i }: { c: Categorie; i: number }) {
  const r = useRef<HTMLAnchorElement>(null), im = useRef<HTMLImageElement>(null), [ko, setKo] = useState(false)
  const bouge = (e: React.PointerEvent) => { if (e.pointerType !== 'mouse' || !r.current || !im.current) return; const b = r.current.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5; im.current.style.transform = `translate(${x * -10}px,${y * -8}px) scale(1.045)` }
  return <Link ref={r} to={c.vers ?? `/parcourir/${c.id}`} data-test={`carte-${c.id}`} onPointerMove={bouge} onPointerLeave={() => { if (im.current) im.current.style.transform = '' }} style={{ animationDelay: `${Math.min(i, 8) * 30}ms` }} className={cx('monte group relative flex flex-col overflow-hidden rounded-3xl border border-bord bg-carte transition hover:border-accent/60 hover:shadow-flotte', c.grand ? 'aspect-[4/5] sm:aspect-square lg:aspect-[4/5]' : 'aspect-square lg:aspect-[5/4]')}>
    {!ko && <img ref={im} src={`${BASE}images/${c.img}.webp`} alt="" loading={i < 8 ? 'eager' : 'lazy'} decoding="async" onError={() => setKo(true)} className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out" />}
    <div className="relative mt-auto bg-gradient-to-t from-carte via-carte/90 to-transparent px-4 pt-10 pb-4 md:px-5"><h2 className="flex items-center justify-between gap-2 text-[15px] font-semibold md:text-base">{c.nom}<ArrowUpRight size={18} className="shrink-0 text-doux transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" aria-hidden /></h2><p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-doux">{c.desc}</p></div></Link>
}
