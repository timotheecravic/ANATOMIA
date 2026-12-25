/** Visite guidée d'« Apprendre » : ouvre la scène, puis la lecture en grand format. */
import { useMemo, useRef } from 'react'
import { Link, useParams } from 'react-router'
import { Attente } from '@/components/ui'
import { depuisTheme, vues } from '@/data/apprendre/cours'
import { visite } from '@/data/apprendre/visites'
import { useScene3D, type Contexte } from '@/engine/partage'
import { Guide, type Sujet } from './Guide'
export default function Visite() {
  const hote = useRef<HTMLDivElement>(null), { c, erreur } = useScene3D(hote), { id = '' } = useParams()
  return <main className="fixed inset-0 overflow-hidden supports-[overflow:clip]:overflow-clip bg-fond"><div ref={hote} className="absolute inset-0" />{erreur ? <div className="absolute inset-0 grid place-items-center p-6 text-center"><div><p className="max-w-sm text-doux">{erreur}</p><Link to="/apprendre" className="mt-4 inline-block font-medium text-accent-texte">Retour à Apprendre</Link></div></div> : c ? <Cours key={id} c={c} id={id} /> : <div className="absolute inset-0 grid place-items-center"><Attente texte="Préparation de la visite…" /></div>}</main>
}
function Cours({ c, id }: { c: Contexte; id: string }) {
  const v = useMemo(() => visite(id) ?? depuisTheme(c.atlas, c.savoir, id), [c, id]), sujet = useMemo((): Sujet => { const s = v?.suite ? visite(v.suite) : undefined; return { cle: id, retour: '/apprendre', quitter: 'Quitter la visite', niveaux: true, quiz: `/apprendre/quiz?${id.startsWith('t-') ? `theme=${id.slice(2)}` : v && vues(v).length >= 4 ? `cours=${id}` : 'theme=tout'}`, suite: s && { nom: s.nom, a: `/apprendre/visite/${s.id}` } } }, [v, id])
  return v ? <Guide c={c} v={v} sujet={sujet} /> : <div className="absolute inset-0 grid place-items-center p-6 text-center"><div><h1 className="text-xl font-semibold">Cette visite n’existe pas</h1><Link to="/apprendre" className="mt-3 inline-block font-medium text-accent-texte">Voir toutes les visites</Link></div></div>
}
