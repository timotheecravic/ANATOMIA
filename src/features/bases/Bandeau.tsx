/** Porte d'entrée vers « Les bases », sur l'accueil et dans Apprendre. */
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { BASE } from '@/data/atlas'
import { BASES } from '@/data/bases/liste'
import { cx } from '@/components/ui'
import { useLocal } from '@/state/prefs'
const VUES = ['epithelium', 'conjonctif', 'trois-muscles', 'tissu-nerveux']
export function BandeauBases({ classe }: { classe?: string }) {
  const lecons = useLocal((s) => s.lecons), n = BASES.filter((b) => lecons.includes(`a-${b.id}`)).length
  return <Link to="/bases" data-test="bandeau-bases" className={cx('group flex flex-col overflow-hidden rounded-3xl border border-bord bg-carte transition hover:border-accent/60 hover:shadow-flotte md:flex-row md:items-center', classe)}>
    <span className="min-w-0 px-5 pt-4 pb-3 md:flex-1 md:py-5 md:pl-7"><span className="flex items-center gap-2 text-lg font-semibold md:text-xl">Les bases<ArrowRight size={19} aria-hidden className="text-doux transition group-hover:translate-x-0.5 group-hover:text-accent" /></span><span className="mt-1 block text-[14px] leading-snug text-balance text-doux">Vous débutez ? Les mots de l’anatomie, les quatre tissus et l’intérieur de chaque organe, en partant de zéro.</span><span className="mt-2 block text-[13px] font-medium text-accent-texte">{n ? `${n} leçon${n > 1 ? 's' : ''} sur ${BASES.length} terminée${n > 1 ? 's' : ''}` : `${BASES.length} leçons courtes en 3D`}</span></span>
    <span className="flex shrink-0 gap-2 px-4 pb-4 md:w-[58%] md:p-4" aria-hidden>{VUES.map((v) => <span key={v} className="flex-1 overflow-hidden rounded-2xl bg-creux last:max-sm:hidden"><img src={`${BASE}vignettes/bases/${v}.webp`} width={560} height={350} alt="" decoding="async" className="aspect-square w-full object-cover transition duration-300 group-hover:scale-[1.04] sm:aspect-[16/11]" /></span>)}</span></Link>
}
