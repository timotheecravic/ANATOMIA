/** Reconstruction : les pièces d'un ensemble sont dispersées, on les remet à leur place en les faisant glisser. */
import { ArrowLeft, Check, Crosshair, RotateCcw, Shuffle } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router'
import { Attente, Bouton, BoutonIcone, cx, dire, Interrupteur, useMobile, usePaysage } from '@/components/ui'
import type { V3 } from '@/data/atlas'
import { disperser, seuil, type PieceP } from '@/data/apprendre/puzzle'
import { cibleDe, hasard } from '@/data/apprendre/questions'
import { PUZZLES, type Puzzle } from '@/data/apprendre/visites'
import { useScene3D, type Contexte } from '@/engine/partage'
import { brancher } from '@/engine/selection/interactions'
import { mouvementReduit, useLocal } from '@/state/prefs'
import { couches, scene0 } from '@/state/scene'
import { liberer, marges } from './scene'
export default function Reassemblage() {
  const hote = useRef<HTMLDivElement>(null), { c, erreur } = useScene3D(hote), [p] = useSearchParams(), pz = PUZZLES.find((x) => x.id === p.get('g'))
  if (!pz) return <Navigate to="/apprendre" replace />
  return <main className="fixed inset-0 overflow-hidden supports-[overflow:clip]:overflow-clip bg-fond"><div ref={hote} className="absolute inset-0" />{erreur ? <div className="absolute inset-0 grid place-items-center p-6 text-center"><div><p className="max-w-sm text-doux">{erreur}</p><Link to="/apprendre/associer" className="mt-4 inline-block font-medium text-accent-texte">Faire un exercice sans 3D</Link></div></div> : c ? <Table key={pz.id} c={c} pz={pz} /> : <div className="absolute inset-0 grid place-items-center"><Attente texte="Préparation des pièces…" /></div>}</main>
}
function Table({ c, pz }: { c: Contexte; pz: Puzzle }) {
  const { m, ctl, atlas, savoir } = c, nav = useNavigate(), couche = usePaysage(), mobile = useMobile() && !couche, [graine, setGraine] = useState(() => Math.floor(Math.random() * 1e9)), [aide, setAide] = useState(true), [placees, setPlacees] = useState<number[]>([]), [choisi, setChoisi] = useState<number | null>(null), [aidees, setAidees] = useState(0), [pret, setPret] = useState(false), repere = useRef<HTMLDivElement>(null), pos = useRef(new Map<number, V3>()), sel = useRef<number | null>(null), aideR = useRef(aide), vol = useRef(0), dispo = useRef<{ min: V3; max: V3 } | null>(null)
  const P = useMemo<PieceP[]>(() => pz.pieces.split(' ').flatMap((id) => cibleDe(atlas, savoir, id, pz.cote ?? null)?.sids ?? []).map((sid) => { const s = atlas.structures[sid]; return { sid, ctr: s.ctr, t: Math.hypot(...s.max.map((v, i) => v - s.min[i])) } }), [atlas, savoir, pz]), base = useMemo(() => { const sys = [...new Set(P.map((p) => atlas.systemes[atlas.structures[p.sid].sys].id))], s = scene0(); return { ...s, couches: couches(sys), isole: P.map((p) => p.sid), reste: 0, eclate: { ...s.eclate, lignes: false }, etiquettes: 'selection' as const } }, [P, atlas]), n = P.length - 1, fini = placees.length === n && n > 0
  const dessiner = useCallback(() => ctl.appliquer({ ...base, places: Object.fromEntries([...pos.current].map(([s, p]) => [s, { p, q: [0, 0, 0, 1] }])), selection: sel.current === null ? [] : [sel.current] }), [ctl, base])
  const choisir = useCallback((s: number | null) => { sel.current = s; setChoisi(s); void dessiner(); m.demander() }, [dessiner, m])
  const cadrer = useCallback((ms = 600) => { const d = dispo.current; if (d) m.camera.cadrer(d.min, d.max, { angle: pz.vue, ms, marge: mobile ? 1.12 : 1.06 }) }, [m, pz, mobile])
  useEffect(() => () => { cancelAnimationFrame(vol.current); liberer(c); void ctl.appliquer(scene0()) }, [c, ctl])
  useEffect(() => marges(c, mobile, fini ? 260 : 290, 400), [c, mobile, fini])
  // dispersion dans le plan de la vue
  useEffect(() => {
    let v = true; const [t, p] = pz.vue, x: V3 = [Math.cos(t), 0, -Math.sin(t)], y: V3 = [-Math.sin(t) * Math.cos(p), Math.sin(p), -Math.cos(t) * Math.cos(p)], w = innerWidth - (mobile ? 0 : 400), h = innerHeight - (mobile ? 350 : 86)
    const d = disperser(P, x, y, Math.min(2, Math.max(0.6, w / h)), hasard(graine), pz.ecart); pos.current = d.pos; dispo.current = d; sel.current = null; setPlacees([]); setChoisi(null); setAidees(0); ctl.scene = null; void dessiner().then(() => { if (!v) return; setPret(true); cadrer(500) }); return () => { v = false }
  }, [P, graine, pz, mobile, ctl, dessiner, cadrer])
  const poser = useCallback((s: number, parAide = false) => {
    const d0 = pos.current.get(s); if (!d0) return; const fin = () => { pos.current.delete(s); sel.current = null; setChoisi(null); setPlacees((l) => (l.includes(s) ? l : [...l, s])); void dessiner(); m.demander(); dire(`${atlas.nom(s)} : en place`) }; if (parAide) setAidees((k) => k + 1)
    if (mouvementReduit()) return fin(); const t0 = performance.now(), duree = parAide ? 620 : 170, pas = (t: number) => { const k = Math.min(1, (t - t0) / duree), e = 1 - (1 - k) ** 3; if (k < 1) { pos.current.set(s, d0.map((v) => v * (1 - e)) as V3); void dessiner(); m.demander(); vol.current = requestAnimationFrame(pas) } else fin() }; vol.current = requestAnimationFrame(pas)
  }, [atlas, dessiner, m])
  // gestes : une pièce saisie suit le pointeur, le vide fait tourner la vue
  useEffect(() => {
    let piece: number | null = null, sur = 0, bouge = false, cumul: [number, number] = [0, 0], tactile = false; const cam = m.camera, ecran = (s: number) => { const st = atlas.structures[s], d = pos.current.get(s) ?? [0, 0, 0]; return cam.projeterPoint(st.ctr.map((v, i) => v + d[i]) as V3) }
    const decaler = (s: number, dx: number, dy: number) => { const a = pos.current.get(s); if (!a) return; const k = cam.unitesParPixel(), { x, y } = cam.axes(); pos.current.set(s, a.map((v, i) => v + (x[i] * dx - y[i] * dy) * k) as V3) }
    const tact = (e: PointerEvent) => { tactile = e.pointerType !== 'mouse' }; c.racine.addEventListener('pointerdown', tact, true)
    const off = brancher(c.racine, cam, {
      async clic(x, y) { const t = await m.pointage.pointer(x, y); if (t && pos.current.has(t.sid)) choisir(t.sid); else if (t) dire(`${atlas.nom(t.sid)} : déjà en place`); else choisir(null) },
      double() { cadrer() }, contexte() {}, survol() {}, sortie() {},
      pieceDebut(x, y) {
        const k = cam.unitesParPixel(); let best = 1e9, s: number | null = null; for (const q of P) if (pos.current.has(q.sid)) { const [a, b] = ecran(q.sid), d = Math.hypot(a - x, b - y); if (d < Math.max(tactile ? 34 : 20, (q.t / k) * 0.55) && d < best) { best = d; s = q.sid } }
        if (s === null) return false; piece = s; bouge = false; cumul = [0, 0]; const jeton = ++sur; void m.pointage.pointer(x, y).then((t) => { if (jeton !== sur || !t || t.sid === piece || !pos.current.has(t.sid)) return; if (piece !== null) decaler(piece, -cumul[0], -cumul[1]); piece = t.sid; decaler(piece, ...cumul); if (bouge) choisir(piece) }); return true
      },
      pieceBouge(dx, dy) { if (piece === null) return; if (!bouge) { bouge = true; sel.current = piece; setChoisi(piece) } cumul[0] += dx; cumul[1] += dy; decaler(piece, dx, dy); void dessiner(); m.demander() },
      pieceFin() { const s = piece; piece = null; sur++; if (s === null) return; const [a, b] = ecran(s), [e, f] = cam.projeterPoint(atlas.structures[s].ctr), q = P.find((z) => z.sid === s)!; if (Math.hypot(a - e, b - f) < seuil(tactile, q.t / cam.unitesParPixel())) poser(s) },
    }, () => 'piece', (v) => { m.tenue = v }); return () => { off(); c.racine.removeEventListener('pointerdown', tact, true) }
  }, [c, m, atlas, P, choisir, dessiner, poser, cadrer])
  // repère de l'emplacement de la pièce choisie
  useEffect(() => { aideR.current = aide; m.demander() }, [aide, m])
  useEffect(() => { const maj = () => { const e = repere.current, s = sel.current; if (!e) return; const ok = aideR.current && s !== null && pos.current.has(s); e.style.opacity = ok ? '1' : '0'; if (!ok) return; const [x, y] = m.camera.projeterPoint(atlas.structures[s].ctr), t = Math.max(30, Math.min(120, (P.find((q) => q.sid === s)!.t / m.camera.unitesParPixel()) * 0.6)); e.style.width = e.style.height = `${t}px`; e.style.transform = `translate(${x - t / 2}px, ${y - t / 2}px)` }; const off = m.on('image', maj); maj(); return off }, [m, atlas, P])
  useEffect(() => { if (!fini) return; useLocal.getState().noter((l) => ({ lecons: l.lecons.includes(`r-${pz.id}`) ? l.lecons : [...l.lecons, `r-${pz.id}`] })); const F = P.filter((p) => p.t < 0.6), b = atlas.bornes((F.length ? F : P).map((p) => p.sid)); m.camera.cadrer(b.min, b.max, { angle: [pz.vue[0] + 0.5, pz.vue[1]], ms: 900, marge: 1.25 }) }, [fini, pz, P, atlas, m])
  useEffect(() => { const f = (e: KeyboardEvent) => { if ((e.target as HTMLElement).closest('input,select,textarea,dialog')) return; if (e.key === 'Escape') { if (sel.current !== null) choisir(null); else nav('/apprendre') } else if (e.target === m.canvas && e.key.startsWith('Arrow')) m.camera.rotation(e.key === 'ArrowLeft' ? -22 : e.key === 'ArrowRight' ? 22 : 0, e.key === 'ArrowUp' ? -18 : e.key === 'ArrowDown' ? 18 : 0); else return; e.preventDefault() }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [choisir, nav, m])
  const reste = P.slice(1).filter((p) => !placees.includes(p.sid)), nomP = (s: number) => atlas.nom(s)
  return <>{pret && <span hidden data-pret="1" />}<div ref={repere} aria-hidden data-test="emplacement" className="pointer-events-none absolute top-0 left-0 z-10 rounded-full border-2 border-dashed border-accent bg-accent/10 opacity-0" />
    <header className="pointer-events-none absolute inset-x-3 top-[max(12px,env(safe-area-inset-top))] z-30 flex items-center gap-2"><div className="verre pointer-events-auto flex min-w-0 items-center rounded-2xl p-1 shadow-flotte"><BoutonIcone i={ArrowLeft} nom="Quitter la reconstruction" test="retour" onClick={() => nav('/apprendre')} /><h1 className="truncate px-2 text-sm font-semibold">Reconstruire : {pz.nom.toLowerCase()}</h1></div><div className="flex-1" /><div className="verre pointer-events-auto flex items-center rounded-2xl p-1 shadow-flotte"><BoutonIcone i={Shuffle} nom="Mélanger à nouveau" test="melanger" onClick={() => setGraine(Math.floor(Math.random() * 1e9))} /><BoutonIcone i={RotateCcw} nom="Recentrer" onClick={() => cadrer()} /></div></header>
    <section aria-label="Pièces" data-test="reassemblage" data-reste={reste.length} className={cx('verre absolute z-20 flex flex-col rounded-3xl p-5 shadow-flotte', mobile ? 'inset-x-2 bottom-[max(8px,env(safe-area-inset-bottom))] max-h-[42dvh] !p-4' : 'top-[72px] right-3 max-h-[calc(100dvh-90px)] w-[min(372px,46vw)]')}>
      <div className="mb-3 flex items-center gap-3"><div className="h-1.5 flex-1 overflow-hidden rounded-full bg-creux" role="progressbar" aria-label="Pièces en place" aria-valuemin={0} aria-valuemax={n} aria-valuenow={placees.length}><div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${(placees.length / Math.max(1, n)) * 100}%` }} /></div><span className="text-[13px] font-medium text-doux tabular-nums">{placees.length} / {n}</span></div>
      {fini ? <div data-test="reussi" aria-live="polite"><h2 className="flex items-center gap-2 text-lg font-semibold"><span aria-hidden className="grid size-6 place-items-center rounded-full bg-[#0B7A6E] text-white"><Check size={15} /></span>Tout est en place</h2><p className="mt-1.5 text-sm text-doux">{aidees ? `${n - aidees} ${n - aidees > 1 ? 'pièces placées' : 'pièce placée'} par vous, ${aidees} avec l’aide.` : `Vous avez placé les ${n} pièces sans aide.`}</p><div className="mt-4 flex flex-wrap gap-2"><Bouton variante="plein" onClick={() => setGraine(Math.floor(Math.random() * 1e9))}>Recommencer</Bouton><Link to="/apprendre" className="inline-flex min-h-11 items-center rounded-xl bg-creux px-4 text-sm font-medium">Autres exercices</Link></div></div> : <>
        <div aria-live="polite"><h2 className="text-lg leading-snug font-semibold">{choisi === null ? 'Remettez chaque pièce à sa place' : nomP(choisi)}</h2><p className="mt-1 text-sm text-doux">{choisi === null ? `${nomP(P[0].sid)} : pièce de départ, déjà en place. Faites glisser les autres.` : (savoir.fiche(atlas.structures[choisi].c)?.s ?? 'Faites-la glisser jusqu’à son emplacement.')}</p></div>
        <ul className={cx('defile mt-3', mobile ? 'flex gap-1.5 overflow-x-auto pb-1' : 'max-h-[38dvh] space-y-0.5')}>{reste.map((p) => <li key={p.sid} className={mobile ? 'shrink-0' : ''}><button type="button" data-test="piece" aria-pressed={choisi === p.sid} onClick={() => choisir(choisi === p.sid ? null : p.sid)} className={cx('min-h-10 rounded-xl px-3 text-left text-sm font-medium transition', mobile ? 'whitespace-nowrap' : 'w-full', choisi === p.sid ? 'bg-accent-doux text-accent-texte' : mobile ? 'bg-creux' : 'hover:bg-creux')}>{nomP(p.sid)}</button></li>)}</ul>
        <div className="mt-3 border-t border-bord pt-2"><Interrupteur v={aide} onChange={setAide} nom="Montrer l’emplacement" test="aide" /><Bouton className="mt-1 w-full" icone={Crosshair} test="placer" disabled={choisi === null} onClick={() => choisi !== null && poser(choisi, true)}>Placer cette pièce pour moi</Bouton></div></>}
    </section></>
}
