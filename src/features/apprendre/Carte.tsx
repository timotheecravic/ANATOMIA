/** Carte illustrée d'un cours. */
import { Check } from 'lucide-react'
import { Link } from 'react-router'
import type { Visite } from '@/data/apprendre/visites'
import { BASE } from '@/data/atlas'
/** Cours entièrement filmés : l'image vient de l'animation principale. */
const FILM: Record<string, string> = { cellule: 'division', defenses: 'anticorps', feminin: 'fecondation', peau: 'peau', oreille: 'son' }
export const imageCours = (id: string) => (FILM[id] ? `${BASE}vignettes/processus/${FILM[id]}.webp` : `${BASE}vignettes/cours/${id}.webp`)
export const CarteCours = ({ v, fini }: { v: Visite; fini: boolean }) => <Link to={`/apprendre/visite/${v.id}`} data-test="carte-visite" className="group flex flex-col overflow-hidden rounded-2xl border border-bord bg-carte transition hover:border-accent"><span className="relative block"><img src={imageCours(v.id)} width={320} height={300} loading="lazy" alt="" className="aspect-[16/15] w-full bg-creux object-contain transition duration-300 group-hover:scale-[1.03]" />{fini && <span className="absolute top-2.5 right-2.5 grid size-7 place-items-center rounded-full bg-plein text-white"><Check size={16} aria-label="Terminé" /></span>}</span><span className="flex flex-1 flex-col px-3.5 pt-2.5 pb-3"><span className="block text-[15px] leading-snug font-medium">{v.nom}</span><span className="mt-0.5 block text-[13px] leading-snug text-doux">{v.desc}</span><span className="mt-auto pt-1.5 text-xs text-doux">{v.minutes} min</span></span></Link>
