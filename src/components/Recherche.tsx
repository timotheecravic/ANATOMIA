/** Champ de recherche avec résultats instantanés, utilisable au clavier. */
import { Search, X } from 'lucide-react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { BASE, chargerAtlas } from '@/data/atlas'
import { chargerSavoir } from '@/data/fiches'
import { chargerReliefs } from '@/data/reliefs'
import { construire, type Entree, type Moteur, type Resultat } from '@/services/search/recherche'
import { MOUVEMENTS_RECHERCHE } from '@/data/catalogue-mouvements'
import { imageMaladie, maladieDe, MALADIES_RECHERCHE } from '@/data/maladies/liste'
import { PROCESSUS_RECHERCHE } from '@/data/processus/liste'
import { BASES_RECHERCHE } from '@/data/bases/liste'
import { SVT_RECHERCHE } from '@/data/svt/liste'
import { cx, Icone } from './ui'
import { Vignette } from './Vignette'
let pr: Promise<Moteur> | null = null
export const moteurRecherche = () => (pr ??= Promise.all([chargerAtlas(), chargerSavoir(), chargerReliefs().catch(() => ({}))]).then(([a, s, r]) => construire(a, s, [...MOUVEMENTS_RECHERCHE, ...PROCESSUS_RECHERCHE, ...MALADIES_RECHERCHE, ...SVT_RECHERCHE, ...BASES_RECHERCHE], r)).catch((e) => { pr = null; throw e }))
export function adresse(e: Entree): string { return e.type === 'relief' ? `/explorer?s=${e.id}&relief=${e.relief}` : e.type === 'structure' ? `/explorer?s=${e.id}` : e.type === 'groupe' ? `/explorer?g=${e.id}` : e.type === 'region' ? `/explorer?r=${e.id}` : e.type === 'systeme' ? `/explorer?sys=${e.id}` : e.id }
/** Image des entrées qui ne sont pas des structures. */
const imageDe = (e: Entree) => (e.type === 'chapitre' ? SVT_RECHERCHE.find((x) => x.id === e.id)!.image : e.type === 'base' ? e.id.slice(1) : e.type === 'maladie' ? imageMaladie(maladieDe(e.id.slice(10))!) : e.id.replace('/physiologie/', '/processus/').slice(1))
const AVEC_IMAGE = new Set(['mouvement', 'processus', 'maladie', 'chapitre', 'base'])
export function Recherche({ grand, onChoix, autoFocus, placeholder = 'Rechercher un muscle, un organe, une maladie…', filtre }: { grand?: boolean; onChoix?: (e: Entree) => void; autoFocus?: boolean; placeholder?: string; filtre?: (e: Entree) => boolean }) {
  const [q, setQ] = useState(''), [m, setM] = useState<Moteur | null>(null), [k, setK] = useState(0), [ouvert, setO] = useState(false), nav = useNavigate(), id = useId(), boite = useRef<HTMLDivElement>(null), champ = useRef<HTMLInputElement>(null)
  useEffect(() => { let v = true; const go = () => void moteurRecherche().then((x) => v && setM(x)).catch(() => {}); if (grand) { const t = setTimeout(go, 400); return () => { v = false; clearTimeout(t) } } go(); return () => { v = false } }, [grand])
  useEffect(() => { const f = (e: PointerEvent) => { if (!boite.current?.contains(e.target as Node)) setO(false) }; addEventListener('pointerdown', f); return () => removeEventListener('pointerdown', f) }, [])
  const res: Resultat[] = useMemo(() => (m && q.trim() ? m.chercher(q, 12, filtre) : []), [m, q, filtre])
  const choisir = (r: Resultat) => { setQ(''); setO(false); champ.current?.blur(); if (onChoix) onChoix(r.e); else void nav(adresse(r.e)) }
  const liste = ouvert && !!q.trim()
  return <div ref={boite} className="relative w-full"><div className={cx('flex items-center gap-3 border border-bord bg-carte transition focus-within:border-accent', grand ? 'h-14 rounded-2xl px-5 shadow-flotte' : 'h-10 rounded-xl px-3')}><span className="text-doux"><Icone i={Search} t={grand ? 20 : 17} /></span>
    <input ref={champ} data-test="recherche" role="combobox" aria-expanded={liste} aria-controls={id} aria-activedescendant={liste && res[k] ? `${id}-${k}` : undefined} aria-label="Rechercher une structure anatomique" autoFocus={autoFocus} autoComplete="off" spellCheck={false} value={q} placeholder={placeholder} className={cx('min-w-0 flex-1 bg-transparent outline-none placeholder:text-doux', grand ? 'text-base' : 'text-[15px] md:text-sm')} onFocus={() => setO(true)} onChange={(e) => { setQ(e.target.value); setK(0); setO(true) }}
      onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setK((x) => Math.min(res.length - 1, x + 1)) } else if (e.key === 'ArrowUp') { e.preventDefault(); setK((x) => Math.max(0, x - 1)) } else if (e.key === 'Enter' && res[k]) choisir(res[k]); else if (e.key === 'Escape') { e.stopPropagation(); if (q) setQ(''); else champ.current?.blur() } }} />
    {q && <button type="button" aria-label="Effacer la recherche" onClick={() => { setQ(''); champ.current?.focus() }} className="text-doux hover:text-texte"><Icone i={X} t={17} /></button>}</div>
    {liste && <ul id={id} role="listbox" aria-label="Résultats" className="defile absolute inset-x-0 top-full z-50 mt-2 max-h-[min(60dvh,440px)] rounded-2xl border border-bord bg-carte p-1.5 text-left shadow-flotte">{res.map((r, i) => <li key={r.e.type + r.e.id + (r.e.relief ?? '')} id={`${id}-${i}`} role="option" aria-selected={i === k} data-test="resultat" onPointerEnter={() => setK(i)} onClick={() => choisir(r)} className={cx('flex cursor-pointer items-center gap-3 rounded-xl p-2', i === k && 'bg-creux')}>{AVEC_IMAGE.has(r.e.type) ? <img src={`${BASE}vignettes/${imageDe(r.e)}.webp`} alt="" width={44} height={44} loading="lazy" className="size-11 shrink-0 rounded-xl bg-creux object-cover" /> : <Vignette id={(r.e.type === 'groupe' ? 'g:' : r.e.type === 'region' ? 'r:' : r.e.type === 'systeme' ? 'y:' : '') + r.e.id} />}<span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{r.e.nom}</span><span className="block truncate text-[13px] text-doux">{[r.via && !AVEC_IMAGE.has(r.e.type) && `« ${r.via} »`, r.e.categorie, r.e.region].filter(Boolean).join(' · ')}</span></span>{r.e.pair && <span className="shrink-0 rounded-md bg-creux px-1.5 py-0.5 text-[11px] font-medium text-doux">{/-l$/.test(r.e.id) ? 'Gauche' : 'Droite et gauche'}</span>}</li>)}{!res.length && <li className="px-3 py-6 text-center text-sm text-doux">{m ? `Aucun résultat pour « ${q} ». Essayez un terme plus court.` : 'Préparation de la recherche…'}</li>}</ul>}</div>
}
