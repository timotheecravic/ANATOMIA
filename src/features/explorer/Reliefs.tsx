/** Reliefs osseux et parties d'organes : points nommés du catalogue, posés sur la structure sélectionnée. */
import { MapPin } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Bouton, cx } from '@/components/ui'
import type { Atlas, V3 } from '@/data/atlas'
import { chargerReliefs, modelesDecrits, reliefsDe, type Relief, type Reliefs } from '@/data/reliefs'
import type { Contexte } from '@/engine/partage'
import { usePrefs } from '@/state/prefs'
import { useScene } from '@/state/scene'
import * as A from './actions'
import { useOutils } from './outils-etat'
function useBase() { const [b, setB] = useState<Reliefs | null>(null); useEffect(() => { let v = true; chargerReliefs().then((x) => v && setB(x)).catch(() => {}); return () => { v = false } }, []); return b }
const nomDe = (r: Relief, langue: string) => (langue === 'la' && r.la ? r.la : r.fr)
const taille = (atlas: Atlas, sid: number) => { const s = atlas.structures[sid]; return Math.hypot(...s.max.map((v, i) => v - s.min[i])) }
/** Tourne la caméra vers la face de l'os où se trouve le relief, en gardant l'os dans l'image. */
function viser(c: Contexte, sid: number, r: Relief, ms = 700) {
  const s = c.atlas.structures[sid], T = taille(c.atlas, sid), a = c.ctl.versCourant(sid, r.p), b = c.ctl.versCourant(sid, s.ctr as V3), k = T > 0.2 ? 0.75 : 0.5, cam = c.m.camera, { g, d, h, b: bas } = cam.margesVers ?? cam.marges, H = Math.max(120, cam.h - h - bas), L = Math.max(120, cam.w - g - d)
  cam.aller({ c: b.map((v, i) => v + (a[i] - v) * k) as V3, t: (r.t * Math.PI) / 180, p: Math.min(2.2, Math.max(0.9, (r.h * Math.PI) / 180)), d: ((T * (T > 0.2 ? 0.75 : 1.15)) / (2 * Math.tan((cam.cam.fov * Math.PI) / 360))) * Math.max(cam.h / H, (cam.h / L) * 0.8) }, ms)
}
/** Rubrique de la fiche. */
export function SectionReliefs({ c, sid }: { c: Contexte; sid: number }) {
  const b = useBase(), { reliefs: R, regler } = useOutils(), langue = usePrefs((s) => s.langue), l = useMemo(() => (b ? reliefsDe(c.atlas, b, sid) : []), [b, c, sid]), mod = useMemo(() => (b ? modelesDecrits(c.atlas, b, sid) : []), [b, c, sid]), os = c.atlas.systemes[c.atlas.structures[sid].sys].id === 'squelette', ici = R?.sid === sid ? R : null
  if (!l.length && !mod.length) return null
  return <section data-test="reliefs" className="mt-3 border-t border-bord pt-3"><div className="mb-2 flex items-center gap-2"><h3 className="flex-1 text-[13px] font-semibold">{os ? 'Reliefs osseux' : 'Parties et faces'}{l.length > 0 && <span className="ml-1.5 font-normal text-doux tabular-nums">{l.length}</span>}</h3>{l.length > 1 && <Bouton petit icone={MapPin} test="reliefs-tous" actif={!!ici?.tous} onClick={() => regler({ reliefs: ici?.tous ? null : { sid, choix: null, tous: true } })}>{ici?.tous ? 'Masquer les points' : 'Montrer en 3D'}</Bouton>}</div>
    {l.length > 0 && <div className="flex flex-wrap gap-1.5">{l.map((r) => <button key={r.id} type="button" data-test="relief" title={langue === 'la' ? r.fr : r.la || undefined} aria-pressed={ici?.choix === r.id} onClick={() => regler({ reliefs: { sid, choix: ici?.choix === r.id ? null : r.id, tous: ici?.tous ?? false } })} className={cx('min-h-8 rounded-lg border px-2.5 py-1 text-left text-[13px] leading-snug font-medium transition', ici?.choix === r.id ? 'border-accent bg-plein text-white' : 'border-bord bg-carte hover:border-accent')}>{nomDe(r, langue)}</button>)}</div>}
    {mod.length > 0 && <p className="mt-2 text-[13px] leading-relaxed text-doux">{l.length ? 'Autres reliefs communs' : 'Reliefs communs à ce type d’os'}, décrits sur : {mod.map((m, i) => <span key={m}>{i > 0 && ', '}<button type="button" className="font-medium text-accent hover:underline" onClick={() => A.selectionner([m], { montrer: true, centrer: true })}>{c.atlas.nom(m, langue)}</button></span>)}</p>}</section>
}
/** Points et noms au-dessus de la scène ; ils suivent la caméra, la vue éclatée et les mouvements. */
export function CalqueReliefs({ c }: { c: Contexte }) {
  const { reliefs: R, regler } = useOutils(), un = useScene((s) => s.scene.selection.at(-1)), langue = usePrefs((s) => s.langue), h = useRef<HTMLDivElement>(null), auto = useRef(-1), b = useBase(), sid = R?.sid ?? -1, choix = R?.choix ?? null, tous = !!R?.tous
  const L = useMemo(() => (b && sid >= 0 ? reliefsDe(c.atlas, b, sid).filter((r) => tous || r.id === choix) : []), [b, c, sid, tous, choix])
  useEffect(() => { if (sid >= 0 && un !== sid) regler({ reliefs: null }) }, [un, sid, regler])
  useEffect(() => { if (!b || !choix || sid < 0) return; const r = reliefsDe(c.atlas, b, sid).find((x) => x.id === choix); if (!r) return; let v = true; const t = setTimeout(() => viser(c, sid, r), 90)
    // une autre structure passe devant le relief : elle devient presque transparente
    const u = setTimeout(async () => { const S = useScene.getState().scene; if (S.isole?.length === 1 && S.isole[0] === sid) return; const p = c.ctl.versCourant(sid, r.p), [x, y] = c.m.camera.projeterPoint(p), q = await c.m.pointage.pointer(x, y), o = c.m.camera.cam.position, d = (a: V3) => Math.hypot(a[0] - o.x, a[1] - o.y, a[2] - o.z); if (v && q && q.sid !== sid && d(q.point) < d(p) - 0.004) { A.degager(sid); auto.current = sid } }, 950)
    return () => { v = false; clearTimeout(t); clearTimeout(u) } }, [b, choix, sid, c])
  useEffect(() => () => { const S = useScene.getState().scene; if (sid >= 0 && auto.current === sid && S.isole?.length === 1 && S.isole[0] === sid) A.quitterIsolation(); auto.current = -1 }, [sid])
  useEffect(() => {
    if (!L.length) return
    const E = [...h.current!.children] as HTMLElement[], W = E.map((e) => [(e.lastElementChild as HTMLElement).offsetWidth, (e.lastElementChild as HTMLElement).offsetHeight]), ordre = L.map((_, i) => i).sort((x, y) => +(L[y].id === choix) - +(L[x].id === choix))
    const maj = () => {
      const cam = c.m.camera, V = c.ctl.visuel, cache = !!V && Math.max(V.dehors[sid], V.dedans[sid]) < 0.02, oeil = cam.cam.position, places: number[][] = [], mil = cam.marges.g + (cam.w - cam.marges.g - cam.marges.d) / 2, P = L.map((r) => { const p = c.ctl.versCourant(sid, r.p), q = c.ctl.versCourant(sid, r.p.map((v, k) => v + r.n[k] * 0.01) as V3), [x, y, z] = cam.projeterPoint(p); return { x, y, ok: !cache && z < 1, face: q.reduce((s, v, k) => s + (v - p[k]) * ([oeil.x, oeil.y, oeil.z][k] - p[k]), 0) > 0 } })
      for (const { x, y, ok, face } of P) if (ok && face) places.push([x - 6, y - 6, x + 6, y + 6])
      for (const i of ordre) {
        const { x, y, ok, face } = P[i], e = E[i], moi = L[i].id === choix, [w, H] = W[i]; e.style.display = ok && (face || moi) ? '' : 'none'; if (!ok || !(face || moi)) continue; e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; let mis = false
        for (const g of x < mil ? [true, false] : [false, true]) { const x0 = g ? x - 11 - w : x + 11, r = [x0, y - H / 2, x0 + w, y + H / 2]; if (x0 < cam.marges.g + 4 || r[2] > cam.w - cam.marges.d - 4 || r[1] < 8 || (!moi && places.some((q) => q[0] < r[2] && q[2] > r[0] && q[1] < r[3] && q[3] > r[1] && !(q[0] === x - 6 && q[1] === y - 6)))) continue; places.push(r); e.dataset.g = g ? '1' : ''; mis = true; break }
        e.dataset.nom = mis || moi ? '1' : ''; if (!mis && moi) e.dataset.g = x > mil ? '1' : ''
      }
    }
    maj(); const off = c.m.on('image', maj); c.m.demander(); return off
  }, [c, L, sid, choix, langue])
  return <div ref={h} data-test="calque-reliefs" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">{L.map((r) => <button key={r.id} type="button" className="relief" data-test="point-relief" aria-label={nomDe(r, langue)} aria-pressed={r.id === choix} onClick={() => regler({ reliefs: { sid, choix: r.id === choix ? null : r.id, tous: true } })}><i /><span>{nomDe(r, langue)}</span></button>)}</div>
}
