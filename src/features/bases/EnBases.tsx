/** « Les bases à connaître » : leçons à lire avant une animation, une maladie ou un chapitre. */
import { Link } from 'react-router'
import { BASE } from '@/data/atlas'
import { imageBase, type Base } from '@/data/bases/liste'
import { basesDe } from '@/data/bases/liens'
import { cx, Section } from '@/components/ui'
export function ListeBases({ l, colonnes, retour }: { l: Base[]; colonnes?: boolean; retour?: string }) {
  return <ul className={cx('grid gap-1.5', colonnes && 'sm:grid-cols-2')}>{l.map((b) => <li key={b.id} className="min-w-0"><Link to={`/bases/${b.id}`} state={retour ? { retour } : undefined} data-test="lien-base" className="flex items-center gap-3 rounded-xl border border-bord bg-carte p-2 text-sm font-medium hover:border-accent"><img src={`${BASE}vignettes/${imageBase(b.id)}.webp`} alt="" width={64} height={40} loading="lazy" className="h-10 w-16 shrink-0 rounded-lg bg-creux object-cover" /><span className="min-w-0">{b.titre}<span className="line-clamp-2 text-[13px] font-normal text-doux">{b.question}</span></span></Link></li>)}</ul>
}
export function EnBases({ lien }: { lien: string }) { const l = basesDe(lien); return l.length ? <Section titre="Les bases à connaître"><ListeBases l={l} /></Section> : null }
