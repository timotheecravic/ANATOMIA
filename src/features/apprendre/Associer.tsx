/** Associations : relier cinq structures à leur rôle. Sans 3D, entièrement utilisable au clavier. */
import { ArrowLeft, Check } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Page } from '@/App'
import { Attente, Bouton, cx, Liste, Titre } from '@/components/ui'
import { chargerAtlas, type Atlas } from '@/data/atlas'
import { creerPaires, hasard, melanger } from '@/data/apprendre/questions'
import { THEMES } from '@/data/apprendre/themes'
import { chargerSavoir, type Savoir } from '@/data/fiches'
import { useLocal } from '@/state/prefs'
export default function Associer() {
  const [d, setD] = useState<[Atlas, Savoir] | null>(null), [err, setErr] = useState(false); useEffect(() => { Promise.all([chargerAtlas(), chargerSavoir()]).then(setD, () => setErr(true)) }, [])
  return <Page><Link to="/apprendre" className="mb-4 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-doux hover:text-texte"><ArrowLeft size={17} aria-hidden />Apprendre</Link><Titre sous="Choisissez une structure, puis la phrase qui la décrit.">Associer</Titre>{err ? <p className="text-doux">Les données n’ont pas pu être chargées. Vérifiez votre connexion, puis rechargez la page.</p> : d ? <Jeu atlas={d[0]} savoir={d[1]} /> : <Attente />}</Page>
}
function Jeu({ atlas, savoir }: { atlas: Atlas; savoir: Savoir }) {
  const [p, setP] = useSearchParams(), th = p.get('theme') ?? 'tout', [graine, setGraine] = useState(() => (p.get('graine') ? +p.get('graine')! : Math.floor(Math.random() * 1e9))), paires = useMemo(() => creerPaires(atlas, savoir, th, 5, graine), [atlas, savoir, th, graine]), droite = useMemo(() => melanger(paires, hasard(graine + 1)), [paires, graine])
  const [nom, setNom] = useState<string | null>(null), [fait, setFait] = useState<string | null>(null), [ok, setOk] = useState<string[]>([]), [faux, setFaux] = useState<[string, string] | null>(null), [fautes, setFautes] = useState<string[]>([]), fini = paires.length > 0 && ok.length === paires.length
  useEffect(() => { setNom(null); setFait(null); setOk([]); setFaux(null); setFautes([]) }, [paires])
  useEffect(() => { if (!nom || !fait) return; if (nom === fait) setOk((l) => [...l, nom]); else { setFaux([nom, fait]); setFautes((l) => (l.includes(nom) ? l : [...l, nom])) } setNom(null); setFait(null) }, [nom, fait])
  useEffect(() => { if (!faux) return; const t = setTimeout(() => setFaux(null), 1400); return () => clearTimeout(t) }, [faux])
  useEffect(() => { if (fini) useLocal.getState().noter((l) => ({ parties: [{ date: Date.now(), theme: `associer-${th}`, bon: paires.length - fautes.length, total: paires.length }, ...l.parties].slice(0, 60) })) }, [fini]) // eslint-disable-line
  const carte = (actif: boolean, bon: boolean, ko: boolean) => cx('flex min-h-14 w-full items-center gap-2.5 rounded-2xl border px-4 py-3 text-left text-sm transition', bon ? 'border-[#12A594] bg-[#12A594]/10 !opacity-100' : ko ? 'border-[#E5484D] bg-[#E5484D]/10' : actif ? 'border-accent bg-accent-doux' : 'border-bord bg-carte hover:border-accent'), num = (id: string) => ok.indexOf(id) + 1
  const pastille = (id: string) => <span className="ml-auto grid size-6 shrink-0 place-items-center rounded-full bg-[#0B7A6E] text-xs font-semibold text-white"><span className="sr-only">Associé, paire </span>{num(id)}</span>
  return <><div className="mb-5 max-w-xs"><Liste nom="Thème" v={th} test="theme" onChange={(v) => setP(v === 'tout' ? {} : { theme: v }, { replace: true })} groupes={[{ l: [{ id: 'tout', nom: 'Tout le corps' }] }, { nom: 'Par système', l: THEMES.filter((t) => t.type === 'systeme').map(({ id, nom }) => ({ id, nom })) }, { nom: 'Par région', l: THEMES.filter((t) => t.type === 'region').map(({ id, nom }) => ({ id, nom })) }]} /></div>
    <div className="grid gap-x-6 gap-y-2 md:grid-cols-[2fr_3fr]"><div role="group" aria-label="Structures" className="grid content-start gap-2">{paires.map((x) => <button key={x.id} type="button" data-test="nom" data-id={x.id} disabled={ok.includes(x.id)} aria-pressed={nom === x.id} onClick={() => setNom(nom === x.id ? null : x.id)} className={cx(carte(nom === x.id, ok.includes(x.id), faux?.[0] === x.id), 'font-medium')}>{x.nom}{ok.includes(x.id) && pastille(x.id)}</button>)}</div>
      <div role="group" aria-label="Descriptions" className="mt-4 grid content-start gap-2 md:mt-0">{droite.map((x) => <button key={x.id} type="button" data-test="fait" data-id={x.id} disabled={ok.includes(x.id)} aria-pressed={fait === x.id} onClick={() => setFait(fait === x.id ? null : x.id)} className={carte(fait === x.id, ok.includes(x.id), faux?.[1] === x.id)}>{x.fait}{ok.includes(x.id) && pastille(x.id)}</button>)}</div></div>
    <div aria-live="polite" className="mt-6 min-h-12">{faux ? <p className="text-sm font-medium">Ces deux cartes ne vont pas ensemble.</p> : fini ? <div data-test="fini"><p className="flex items-center gap-2 font-semibold"><Check size={18} aria-hidden className="text-accent-texte" />{fautes.length ? `Terminé. ${paires.length - fautes.length} sur ${paires.length} du premier coup.` : 'Terminé, sans erreur.'}</p><div className="mt-3 flex flex-wrap gap-2"><Bouton variante="plein" test="encore" onClick={() => setGraine(Math.floor(Math.random() * 1e9))}>Cinq autres</Bouton><Link to={`/apprendre/quiz?theme=${th}`} className="inline-flex min-h-11 items-center rounded-xl bg-creux px-4 text-sm font-medium">Quiz sur ce thème</Link></div></div> : null}</div></>
}
