/** De quoi une pièce est faite : ses tissus, sa leçon « de l'intérieur » et le corps entier coloré par tissu. */
import { ChevronRight, X } from 'lucide-react'
import { Link } from 'react-router'
import { Interrupteur, cx } from '@/components/ui'
import { BASE } from '@/data/atlas'
import { compositionDe } from '@/data/bases/composition'
import { imageBase } from '@/data/bases/liste'
import { TISSUS, type Tissu } from '@/data/bases/tissus'
import { useScene } from '@/state/scene'
const colorer = (tissus: boolean) => useScene.getState().modifier(() => ({ tissus }))
export function Composition({ systeme, concept }: { systeme: string; concept: string }) {
  const k = compositionDe(systeme, concept), actif = useScene((s) => s.scene.tissus); if (!k) return null
  return <section className="mt-5" data-test="composition"><h3 className="text-[13px] font-semibold text-doux">De quoi c’est fait</h3>
    <ul className="mt-2 grid gap-2.5">{k.tissus.map(([t, texte]) => <li key={t} className="border-l-[3px] pl-3" style={{ borderColor: TISSUS[t].col }}><Link to={`/bases/${TISSUS[t].lecon}`} data-test="lien-tissu" className="text-sm font-medium underline-offset-2 hover:underline">{TISSUS[t].nom}</Link><p className="text-[13px] leading-snug text-doux">{texte[0].toUpperCase() + texte.slice(1)}.</p></li>)}</ul>
    {k.note && <p className="mt-2.5 text-[13px] leading-snug">{k.note}</p>}
    <Link to={`/bases/${k.lecon.id}`} data-test="lien-interieur" className="mt-3 flex items-center gap-3 rounded-xl border border-bord bg-carte p-2 text-sm font-medium hover:border-accent"><img src={`${BASE}vignettes/${imageBase(k.lecon.id)}.webp`} alt="" width={72} height={45} loading="lazy" className="h-[45px] w-[72px] shrink-0 rounded-lg bg-creux object-cover" /><span className="min-w-0 flex-1">{k.lecon.titre}<span className="block truncate text-[13px] font-normal text-doux">{k.lecon.question}</span></span><ChevronRight size={16} className="shrink-0 text-doux" aria-hidden /></Link>
    <div className="mt-2"><Interrupteur nom="Colorer le corps par tissu" aide="Chaque pièce prend la couleur de son tissu principal" test="couleurs-tissus" v={actif} onChange={colorer} /></div></section>
}
const COURT: Record<Tissu, string> = { epithelial: 'Épithélial', musculaire: 'Musculaire', nerveux: 'Nerveux', conjonctif: 'Conjonctif' }
/** Légende posée sur la scène quand le corps est coloré par tissu. */
export function LegendeTissus({ mobile, gauche }: { mobile: boolean; gauche: number }) {
  return <div data-test="legende-tissus" role="group" aria-label="Couleurs des tissus" style={mobile ? undefined : { left: gauche }} className={cx('verre absolute z-20 rounded-2xl p-1.5 shadow-flotte', mobile ? 'top-[calc(72px+env(safe-area-inset-top))] left-3' : 'top-[72px] w-[212px] transition-[left] duration-300')}>
    <div className="flex items-center justify-between pl-2"><p className="text-[13px] font-semibold">Les quatre tissus</p><button type="button" data-test="fermer-tissus" aria-label="Revenir aux couleurs naturelles" title="Revenir aux couleurs naturelles" onClick={() => colorer(false)} className="grid size-8 place-items-center rounded-lg text-doux hover:bg-creux hover:text-texte"><X size={16} aria-hidden /></button></div>
    <ul className={cx(mobile && 'grid grid-cols-2')}>{(Object.keys(TISSUS) as Tissu[]).map((t) => <li key={t}><Link to={`/bases/${TISSUS[t].lecon}`} title={TISSUS[t].role} className="flex min-h-8 items-center gap-2 rounded-lg px-2 text-[13px] font-medium hover:bg-creux"><span className="size-3 shrink-0 rounded-full" style={{ background: TISSUS[t].col }} aria-hidden />{COURT[t]}{!mobile && <span className="sr-only"> : {TISSUS[t].role}</span>}</Link></li>)}</ul></div>
}
