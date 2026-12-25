/** Chapitres de SVT où l'on retrouve une animation ou une maladie. */
import { Link } from 'react-router'
import { Section } from '@/components/ui'
import { chapitresAvec, NIVEAUX } from '@/data/svt/liste'
export function EnSvt({ lien }: { lien: string }) {
  const l = chapitresAvec(lien); if (!l.length) return null
  return <Section titre="Au programme de SVT"><ul className="grid gap-1.5">{l.map((c) => <li key={c.id}><Link to={`/svt/${c.id}`} data-test="lien-chapitre" className="flex min-h-10 items-center justify-between gap-3 rounded-xl bg-creux px-3 py-2 text-[13px] font-medium hover:brightness-[.97]">{c.titre}<span className="shrink-0 font-normal text-doux">{NIVEAUX.find((n) => n.id === c.niveau)!.nom}</span></Link></li>)}</ul></Section>
}
