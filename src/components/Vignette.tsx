/** Miniatures rendues à partir des vrais modèles, regroupées en planches (aucune scène WebGL par carte). */
import { useEffect, useState } from 'react'
import { BASE } from '@/data/atlas'
import { cx } from './ui'
interface Index { t: number; col: number; lig: number; n: number; i: Record<string, number> }
let p: Promise<Index | null> | null = null, idx: Index | null = null
const charger = () => (p ??= fetch(`${BASE}vignettes/index.json`).then((r) => (r.ok ? r.json() : null)).then((x) => (idx = x)).catch(() => null))
export function Vignette({ id, taille = 44, className }: { id: string; taille?: number; className?: string }) {
  const [x, set] = useState(idx); useEffect(() => { if (!x) void charger().then(set) }, [x])
  const k = x?.i[id] ?? x?.i[id.replace(/-[rl]$/, '')]
  if (!x || k === undefined) return <span className={cx('block shrink-0 rounded-xl bg-creux', className)} style={{ width: taille, height: taille }} aria-hidden />
  const par = x.col * x.lig, f = Math.floor(k / par), r = k % par
  return <span aria-hidden className={cx('block shrink-0 rounded-xl bg-creux bg-no-repeat', className)} style={{ width: taille, height: taille, backgroundImage: `url(${BASE}vignettes/p${f}.webp)`, backgroundSize: `${x.col * taille}px ${x.lig * taille}px`, backgroundPosition: `-${(r % x.col) * taille}px -${Math.floor(r / x.col) * taille}px` }} />
}
