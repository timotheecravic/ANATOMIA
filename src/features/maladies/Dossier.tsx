/** Fiche écrite d'une blessure ou d'une maladie : signes, causes, évolution, soins, prévention, repères pour les professionnels, références. */
import { ChevronDown, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Section } from '@/components/ui'
import { MALADIES, type Maladie } from '@/data/maladies/liste'
import type { Dossier } from '@/data/maladies/dossiers/lire'
import type { Processus } from '@/engine/physiology/atelier'
import { Sources } from '@/features/physiologie/FicheProcessus'
import { EnBases } from '@/features/bases/EnBases'
import { EnSvt } from '@/features/svt/EnSvt'
const Liste = ({ l }: { l: string[] }) => <ul className="grid gap-1.5">{l.map((x) => <li key={x} className="flex gap-2.5"><span className="mt-[8px] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />{x}</li>)}</ul>
export function FicheMaladie({ m, p }: { m: Maladie; p: Processus }) {
  const [d, setD] = useState<Dossier | null>(null); useEffect(() => { let v = true; void import('@/data/maladies/dossiers').then((x) => v && setD(x.DOSSIERS[m.id] ?? null)); return () => { v = false } }, [m.id])
  const proches = MALADIES.filter((x) => x.fam === m.fam && x.id !== m.id).slice(0, 8)
  return <div data-test="dossier">{d?.urgence && <div role="note" className="mb-1 flex gap-3 rounded-2xl border border-[#D8403C]/35 bg-[#D8403C]/8 p-3.5 text-sm"><Phone size={18} className="mt-0.5 shrink-0 text-[#D8403C]" aria-hidden /><div><p className="font-semibold">{/\b15\b/.test(d.urgence) ? 'Urgence : 15 ou 112' : 'Quand c’est urgent'}</p><p className="mt-0.5">{d.urgence}</p></div></div>}
    <Section titre="Ce qui se passe"><p>{p.approfondi}</p></Section>
    {d && <><Section titre="Signes fréquents"><Liste l={d.signes} /></Section><Section titre="Causes et facteurs de risque"><Liste l={d.causes} /></Section><Section titre="Évolution"><p>{d.evolution}</p></Section><Section titre="Comment on le confirme"><p>{d.examens}</p></Section><Section titre="Prise en charge"><Liste l={d.soins} /><p className="mt-2 text-[13px] text-doux">Grands principes. Le traitement se décide avec un professionnel de santé.</p></Section>{d.prevention.length > 0 && <Section titre="Prévenir"><Liste l={d.prevention} /></Section>}<Section titre="Quand demander un avis"><p>{d.avis}</p></Section>
      {d.idee && <Section titre="Idée reçue"><div className="rounded-2xl bg-creux p-3.5 text-sm"><p className="font-medium">« {d.idee[0]} »</p><p className="mt-1 text-doux">{d.idee[1]}</p></div></Section>}
      {d.pro.length > 0 && <details data-test="pro" className="group border-t border-bord py-3"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-[15px] font-semibold">Pour les professionnels et les étudiants<ChevronDown size={18} className="shrink-0 text-doux transition group-open:rotate-180" aria-hidden /></summary><dl className="grid gap-2.5 pt-1 text-sm">{d.pro.map(([a, b]) => <div key={a}><dt className="font-medium">{a}</dt><dd className="text-doux">{b}</dd></div>)}</dl></details>}</>}
    <EnBases lien={`b:${m.id}`} /><EnSvt lien={`b:${m.id}`} />
    {proches.length > 0 && <Section titre="À voir aussi"><ul className="flex flex-wrap gap-2">{proches.map((x) => <li key={x.id}><Link to={`/maladies/${x.id}`} className="inline-flex min-h-9 items-center rounded-xl bg-creux px-3 text-[13px] font-medium hover:brightness-[.97]">{x.nom}</Link></li>)}</ul></Section>}
    <Sources p={p} /><p className="border-t border-bord pt-3 text-[13px] text-doux">Contenu éducatif. Il ne permet ni diagnostic, ni choix de traitement.</p></div>
}
