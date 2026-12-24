/** Accueil de l'apprentissage : visites, quiz par thème, fiches et révision. Reconstruction et associations à venir. */
import { Check } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { Page } from '@/App'
import { Choix, Segments, Titre } from '@/components/ui'
import type { Niveau, TypeQ } from '@/data/apprendre/questions'
import { THEMES } from '@/data/apprendre/themes'
import { VISITES } from '@/data/apprendre/visites'
import { useLocal } from '@/state/prefs'
const TYPES: [TypeQ, string][] = [['trouver', 'Trouver sur le modèle'], ['nommer', 'Nommer'], ['savoir', 'Comprendre'], ['action', 'Actions'], ['nerf', 'Nerfs'], ['mouvement', 'Animations']]
export default function Apprendre() {
  const { quiz, lecons, parties } = useLocal(), [types, setTypes] = useState<TypeQ[]>(['trouver', 'nommer', 'savoir']), [n, setN] = useState('10'), [niveau, setNiveau] = useState<Niveau>('essentiel'), revoir = Object.values(quiz).filter((x) => x.ko > 0 && x.ok < 2).length, vers = (t: string, y = types.join(',')) => `/apprendre/quiz?theme=${t}&n=${n}&niveau=${niveau}&types=${y}`
  const carte = 'flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-bord bg-carte px-4 py-3 transition hover:border-accent'
  return <Page large><Titre sous="Visites, quiz et fiches. Vos résultats restent sur cet appareil.">Apprendre</Titre>
    {(revoir > 0 || parties.length > 0) && <div className="mb-8 flex flex-wrap items-center gap-3 text-sm">{revoir > 0 && <Link to="/apprendre/quiz?erreurs=1" data-test="erreurs" className="inline-flex min-h-11 items-center rounded-xl bg-plein px-5 font-medium text-white">Revoir mes erreurs ({revoir})</Link>}{parties[0] && <span className="text-doux">Dernière séance : {parties[0].bon} sur {parties[0].total}</span>}</div>}
    <section><h2 className="mb-3 text-lg font-semibold">Visites guidées</h2><div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{VISITES.map((v) => <Link key={v.id} to={`/apprendre/visite/${v.id}`} data-test="carte-visite" className={carte}><span><span className="block font-medium">{v.nom}</span><span className="block text-[13px] text-doux">{v.desc}</span></span>{lecons.includes(v.id) ? <Check size={18} aria-label="Terminée" className="shrink-0 text-accent-texte" /> : <span className="shrink-0 text-[13px] text-doux">{v.minutes} min</span>}</Link>)}</div></section>
    <section className="mt-10"><h2 className="mb-3 text-lg font-semibold">Quiz</h2><div className="mb-3 flex flex-wrap gap-2">{TYPES.map(([id, nom]) => <Choix key={id} test={`type-${id}`} actif={types.includes(id)} onClick={() => setTypes((l) => (l.includes(id) ? (l.length > 1 ? l.filter((x) => x !== id) : l) : [...l, id]))}>{nom}</Choix>)}</div><div className="mb-4 grid max-w-xl gap-2 sm:grid-cols-2"><Segments nom="Nombre de questions" v={n} onChange={setN} options={['5', '10', '20'].map((id) => ({ id, nom: `${id} questions` }))} /><Segments nom="Niveau" v={niveau} onChange={setNiveau} options={[{ id: 'essentiel', nom: 'Essentiel' }, { id: 'complet', nom: 'Complet' }]} /></div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{[{ id: 'tout', nom: 'Tout le corps' }, ...THEMES].map((t) => <div key={t.id} className="rounded-2xl border border-bord bg-carte p-4"><h3 className="font-medium">{t.nom}</h3><p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-accent-texte"><Link to={vers(t.id)} data-test={`quiz-${t.id}`} className="py-1.5">Quiz</Link><Link to={vers(t.id, 'fiche')} className="py-1.5">Fiches</Link>{t.id !== 'tout' && <Link to={`/apprendre/visite/t-${t.id}`} className="py-1.5">Parcours</Link>}</p></div>)}</div></section></Page>
}
