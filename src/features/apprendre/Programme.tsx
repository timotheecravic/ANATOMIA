/** Parcours d'un public : chapitres, éléments dans l'ordre, progression gardée sur l'appareil, lien à partager. */
import { Activity, ArrowLeft, ArrowRight, BookOpen, Check, CircleHelp, HeartPulse, Link2, Puzzle } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { Page } from '@/App'
import { Bouton, cx, dire, Titre } from '@/components/ui'
import { fait, liens, PROGRAMMES, type TypeLien } from '@/data/apprendre/parcours'
import { THEMES } from '@/data/apprendre/themes'
import { PUZZLES, visite } from '@/data/apprendre/visites'
import { BASE } from '@/data/atlas'
import { mouvement } from '@/data/mouvements'
import { ficheDe } from '@/data/processus/liste'
import { useLocal, usePrefs } from '@/state/prefs'
import { imageCours } from './Carte'
const GENRE = { v: ['Cours', BookOpen], f: ['Animation', HeartPulse], m: ['Mouvement', Activity], q: ['Quiz', CircleHelp], r: ['Reconstruction', Puzzle] } as const
/** Nom, adresse, image et durée d'un élément. */
export function element(lien: string): { t: TypeLien; nom: string; a: string; image?: string; duree?: string } | null {
  const [t, id] = lien.split(':') as [TypeLien, string]
  if (t === 'v') { const v = visite(id); return v ? { t, nom: v.nom, a: `/apprendre/visite/${id}`, image: imageCours(id), duree: `${v.minutes} min` } : null }
  if (t === 'f') { const f = ficheDe(id); return f ? { t, nom: f.nom, a: `/physiologie/${id}`, image: `${BASE}vignettes/processus/${id}.webp` } : null }
  if (t === 'm') { const m = mouvement(id); return m ? { t, nom: m.nom, a: `/mouvements/${id}`, image: `${BASE}vignettes/mouvements/${id}.webp` } : null }
  if (t === 'q') { const q = id === 'tout' ? { nom: 'Tout le corps' } : THEMES.find((x) => x.id === id); return q ? { t, nom: q.nom, a: `/apprendre/quiz?theme=${id}&n=10&niveau=essentiel&types=trouver,nommer,savoir` } : null }
  const r = PUZZLES.find((x) => x.id === id); return r ? { t, nom: r.nom, a: `/apprendre/reassemblage?g=${id}` } : null
}
export default function PageProgramme() {
  const { id } = useParams(), p = PROGRAMMES.find((x) => x.id === id), { lecons, parties } = useLocal(), regler = usePrefs((s) => s.regler)
  if (!p) return <Page><Titre>Ce parcours n’existe pas</Titre><Link to="/apprendre" className="font-medium text-accent-texte">Voir tous les parcours</Link></Page>
  const tous = liens(p), faits = tous.filter((l) => fait(l, lecons, parties)).length, suite = tous.find((l) => !fait(l, lecons, parties)), s = suite ? element(suite) : null, niveau = () => regler({ cours: p.niveau }), retour = `/apprendre/parcours/${p.id}`
  const copier = async () => { try { await navigator.clipboard.writeText(location.href); dire('Lien copié.') } catch { dire('Copiez l’adresse affichée par votre navigateur.') } }
  return <Page large><Link to="/apprendre" className="mb-4 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-doux hover:text-texte"><ArrowLeft size={17} aria-hidden />Apprendre</Link>
    <Titre sous={p.intro}>{p.nom}</Titre>
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">{s && <Link to={s.a} state={{ retour }} onClick={niveau} data-test="continuer" className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-plein px-6 font-semibold text-white transition hover:brightness-110">{faits ? 'Continuer' : 'Commencer'} : {s.nom}<ArrowRight size={18} aria-hidden /></Link>}<Bouton icone={Link2} test="copier-parcours" onClick={() => void copier()}>Copier le lien</Bouton>
      <div className="flex min-w-48 flex-1 items-center gap-3 sm:max-w-xs"><div className="h-1.5 flex-1 overflow-hidden rounded-full bg-bord" aria-hidden><div className="h-full rounded-full bg-accent" style={{ width: `${(faits / tous.length) * 100}%` }} /></div><span data-test="progression" className="text-sm text-doux tabular-nums">{faits} sur {tous.length}</span></div></div>
    {p.chapitres.map((c, k) => <section key={c.nom} data-test="chapitre-parcours" className="mt-9"><h2 className="mb-3 flex items-baseline gap-2.5 text-lg font-semibold"><span className="text-doux tabular-nums">{k + 1}</span>{c.nom}</h2><ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">{c.liens.split(' ').map((l) => { const e = element(l); if (!e) return null; const [g, I] = GENRE[e.t], ok = fait(l, lecons, parties); return <li key={l}><Link to={e.a} state={{ retour }} onClick={niveau} data-test="element-parcours" className="group flex h-full items-center gap-3.5 rounded-2xl border border-bord bg-carte p-2.5 pr-4 transition hover:border-accent">
      <span className="grid h-[68px] w-[72px] shrink-0 place-items-center overflow-hidden rounded-xl bg-creux text-accent-texte">{e.image ? <img src={e.image} width={72} height={68} loading="lazy" alt="" className="size-full object-contain transition duration-300 group-hover:scale-105" /> : <I size={26} strokeWidth={1.6} aria-hidden />}</span><span className="min-w-0 flex-1"><span className="block text-[15px] leading-snug font-medium">{e.nom}</span><span className="mt-0.5 flex items-center gap-1.5 text-[13px] text-doux">{e.image && <I size={14} aria-hidden />}{g}{e.duree && ` · ${e.duree}`}</span></span>{ok && <Check size={18} aria-label="Fait" className={cx('shrink-0 text-accent-texte')} />}</Link></li> })}</ul></section>)}
    <p className="mt-10 max-w-2xl text-[13px] text-doux">{p.id === 'college' || p.id === 'lycee' ? 'Ce parcours suit les grands thèmes abordés en SVT. Il ne remplace pas le programme officiel.' : 'Contenu éducatif. Il ne remplace ni une formation, ni l’avis d’un professionnel de santé.'}</p></Page>
}
