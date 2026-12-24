/** Lecteur de processus : scène animée, étapes expliquées, réglages propres à chaque phénomène, sources. */
import { ArrowLeft, Camera, Info, Maximize, Minimize, PanelRight, RotateCcw, SlidersHorizontal } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Transport, useLecture } from '@/components/Transport'
import { Attente, Bouton, BoutonIcone, Curseur, dire, espaceLibre, Interrupteur, Liste, Panneau, Section, Segments, useMobile, usePaysage } from '@/components/ui'
import { ficheDe, PROCESSUS } from '@/data/processus/liste'
import { lienRef, REFS } from '@/data/processus/sources'
import { VUES } from '@/engine/camera/camera'
import { useScene3D, type Contexte } from '@/engine/partage'
import { Atelier, Projecteur, type Precision, type Processus, type Valeurs, vueDe } from '@/engine/physiology/atelier'
import { brancher } from '@/engine/selection/interactions'
import { capturer, telecharger } from '@/features/explorer/actions'
import { Repere3D } from '@/features/explorer/Repere3D'
import { panne as messagePanne } from '@/services/reseau'
import { useRetour } from '@/services/retour'
import { marquerVu, mouvementReduit } from '@/state/prefs'
import { sang } from './films/commun'
import { Reperes } from './Reperes'
import { processus } from './films'
const PREC: Record<Precision, [string, string]> = { modele: ['Trajets du modèle anatomique', 'Les structures et les trajets viennent du modèle. Les vitesses sont pédagogiques.'], reconstruit: ['En partie reconstruit', 'Les structures viennent du modèle ; certains trajets ou mouvements ont été reconstruits.'], schema: ['Schéma', 'Trop petit pour le modèle anatomique : dessin en 3D simplifié, hors échelle.'] }
export default function LecteurProcessus() {
  const { id = '' } = useParams(), p = processus(id), hote = useRef<HTMLDivElement>(null), { c, erreur } = useScene3D(hote)
  if (!p) return <main className="grid min-h-dvh place-items-center p-6 text-center"><div><h1 className="text-xl font-semibold">Ce processus n’existe pas</h1><Link to="/physiologie" className="mt-3 inline-block font-medium text-accent-texte">Voir tous les processus</Link></div></main>
  return <main className="fixed inset-0 overflow-hidden supports-[overflow:clip]:overflow-clip bg-fond"><h1 className="sr-only">{p.nom}</h1><div ref={hote} className="absolute inset-0" />{erreur ? <div className="absolute inset-0 grid place-items-center p-6 text-center"><div><p className="max-w-sm text-doux">{erreur}</p><Link to="/physiologie" className="mt-4 inline-block font-medium text-accent-texte">Revenir à la physiologie</Link></div></div> : c ? <Preparer key={p.id} c={c} p={p} /> : <Chargement />}</main>
}
const Chargement = () => <div className="absolute inset-0 grid place-items-center"><Attente texte="Préparation de l’animation…" /></div>
/** Un seul processus à la fois : le suivant attend que le précédent ait tout rendu, même s'il était encore en préparation. */
let file: Promise<void> = Promise.resolve(), attente = 0
/** Construit le processus, puis libère tout en quittant la page. */
function Preparer({ c, p }: { c: Contexte; p: Processus }) {
  const [j, setJ] = useState<Projecteur | null>(null), [panne, setP] = useState<string | null>(null)
  useEffect(() => {
    let v = true, x: Projecteur | null = null, a: Atelier | null = null, liberer = () => {}; const avant = file; file = new Promise((r) => (liberer = r)); attente++
    const pret = avant.then(async () => {
      if (!v) return; a = new Atelier(c); c.ctl.etiquettes!.mode = 'aucune'
      try { await a.preparer(); if (!v) return; const f = await p.creer(a); if (!v) return void f.fermer?.(); x = new Projecteur(a, p, f); x.montrer(); if (import.meta.env.DEV || location.search.includes('test')) (window as any).PROCESSUS = x; setJ(x); if (!mouvementReduit()) x.jouer() }
      catch (e) { if (v) { console.error(e); setP(messagePanne('cette animation')) } }
    })
    return () => { v = false; x?.fermer(); attente--
      const rendre = () => { a?.fermer(attente === 0); if (!attente) { c.ctl.extraC = c.ctl.extraO = null; c.ctl.scene = null; c.ctl.etiquettes!.mode = 'selection' } liberer() }
      if (x) rendre(); else void pret.finally(() => { const sc = c.ctl.scene; rendre(); if (sc && !attente && a) void c.ctl.appliquer(sc) }) }
  }, [c, p])
  if (panne) return <div className="absolute inset-0 grid place-items-center p-6 text-center"><div><p className="max-w-sm text-doux">{panne}</p><Link to="/physiologie" className="mt-4 inline-block font-medium text-accent-texte">Revenir à la physiologie</Link></div></div>
  return j ? <Scene c={c} j={j} p={p} /> : <Chargement />
}
function Scene({ c, j, p }: { c: Contexte; j: Projecteur; p: Processus }) {
  const mobile = useMobile(), couche = usePaysage() && mobile, nav = useNavigate(), retour = useRetour('/physiologie'), { m } = c, [droite, setD] = useState(!mobile), [gauche, setG] = useState(false), [onglet, setO] = useState<'etapes' | 'comprendre' | 'sources'>('etapes'), [val, setVal] = useState<Valeurs>(() => Object.fromEntries((p.options ?? []).map((o) => [o.id, o.v]))), [plein, setPlein] = useState(false), [choisi, setC] = useState<number | null>(null)
  const cadrer = useCallback((ms = 700, i = -1) => { m.camera.aller(vueDe(m.camera, p, i), ms) }, [m, p])
  const regler = (o: Partial<Valeurs>) => setVal((v) => ({ ...v, ...o }) as Valeurs), init = useRef(true)
  useEffect(() => { if (init.current) { init.current = false; return } void Promise.resolve(j.film.options?.(val)).then(() => { if (!j.lecture) j.montrer(); else m.demander() }) }, [val, j, m])
  useEffect(() => { const n = couche ? { g: 0, d: droite || gauche ? Math.min(340, innerWidth * 0.46) + 12 : 0, h: 54, b: 70 } : mobile ? { g: 0, d: 0, h: 60, b: droite || gauche ? Math.min(innerHeight * 0.46, 420) + 64 : 170 } : { g: gauche ? 330 : 0, d: droite ? 372 : 0, h: 62, b: 150 }; m.camera.margesVers = n; Object.assign(m.camera.marges, n); m.camera.projeter(); m.demander(); return () => { m.camera.margesVers = null; Object.assign(m.camera.marges, { g: 0, d: 0, h: 0, b: 0 }); m.camera.projeter() } }, [m, mobile, couche, droite, gauche])
  const [pret, setPret] = useState(false); useEffect(() => { let v = true; void m.preparer().then(() => { if (v) { j.montrer(); setPret(true) } }); return () => { v = false } }, [m, j])
  useEffect(() => { const t = setTimeout(() => marquerVu(`f-${p.id}`), 8000); return () => clearTimeout(t) }, [p.id])
  const deja = useRef(false); useEffect(() => { cadrer(deja.current ? 420 : 0); deja.current = true; return () => {} }, [cadrer, mobile, mobile && (droite || gauche)]) // eslint-disable-line
  // la caméra suit la particule en douceur
  useEffect(() => { if (!j.film.suivre) return; return j.on(() => { const q = j.film.suivre!(j.u); if (!q || m.tenue) return; const P = m.camera.pose, k = j.lecture ? 0.09 : 1; if (q.c) for (let i = 0; i < 3; i++) P.c[i] += (q.c[i] - P.c[i]) * k; if (q.d) P.d += (q.d - P.d) * k * 0.6 }) }, [j, m])
  useEffect(() => { const f = () => setPlein(!!document.fullscreenElement); document.addEventListener('fullscreenchange', f); return () => document.removeEventListener('fullscreenchange', f) }, [])
  const choisir = useCallback((s: number | null) => { setC(s); j.a.choisir(s === null ? [] : [s]) }, [j])
  useEffect(() => brancher(c.racine, m.camera, { async clic(x, y) { const t = await m.pointage.pointer(x, y); choisir(t ? t.sid : null) }, double() { cadrer() }, contexte() {}, survol() {}, sortie() {} }, () => 'selection', (v) => { m.tenue = v }), [c, m, choisir, cadrer])
  useEffect(() => { const f = (e: KeyboardEvent) => { const t = e.target as HTMLElement; if (t.closest('input:not([type=range]),textarea,select,dialog') || e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.toLowerCase(), scene = t === m.canvas || t === document.body, F: Record<string, () => void> = { ' ': () => j.basculer(), ',': () => j.image_(-1), '.': () => j.image_(1), home: () => j.aller(0), end: () => j.aller(1), r: () => cadrer(), escape: () => (choisi !== null ? choisir(null) : nav(retour)), '+': () => m.camera.zoomer(0.85), '=': () => m.camera.zoomer(0.85), '-': () => m.camera.zoomer(1.18) }; if (scene) Object.assign(F, { arrowleft: () => m.camera.rotation(-22, 0), arrowright: () => m.camera.rotation(22, 0), arrowup: () => m.camera.rotation(0, -22), arrowdown: () => m.camera.rotation(0, 22) }); if (k === ' ' && !espaceLibre(t)) return; if (F[k]) { e.preventDefault(); F[k]() } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [j, m, nav, retour, cadrer, choisi, choisir])
  const photo = async () => { try { telecharger(await capturer(c, 2), `anatomia-${p.id}.png`); dire('Image enregistrée dans vos téléchargements.') } catch { dire('La capture n’a pas pu être créée.') } }
  const visiter = (i: number) => { if (p.visite && p.etapes[i].cam && !val.suivre) cadrer(900, i) }
  return <>{pret && <span hidden data-pret="1" />}
    <header className="pointer-events-none absolute inset-x-3 top-[max(12px,env(safe-area-inset-top))] z-30 flex items-center gap-2"><div className="verre pointer-events-auto flex min-w-0 items-center rounded-2xl p-1 shadow-flotte"><BoutonIcone i={ArrowLeft} nom="Tous les processus" test="retour" onClick={() => nav(retour)} /><div className="flex min-w-0 items-center gap-1 px-2 text-sm">{!mobile && <><Link to="/physiologie" className="text-doux hover:text-texte">{p.cat}</Link><span className="text-doux">/</span></>}<span data-test="titre-processus" className="truncate font-semibold">{p.nom}</span></div></div><div className="flex-1" />
      <div className="verre pointer-events-auto flex items-center rounded-2xl p-1 shadow-flotte">{(p.options?.length ?? 0) > 0 && <BoutonIcone i={SlidersHorizontal} nom="Réglages" test="affichage" actif={gauche} onClick={() => { setG(!gauche); if (mobile) setD(false) }} />}{!mobile && <BoutonIcone i={RotateCcw} nom="Vue de départ" test="vue-depart" onClick={() => cadrer()} />}{!mobile && <BoutonIcone i={Camera} nom="Enregistrer une image" onClick={() => void photo()} />}{!mobile && document.fullscreenEnabled && <BoutonIcone i={plein ? Minimize : Maximize} nom={plein ? 'Quitter le plein écran' : 'Plein écran'} onClick={() => void (plein ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {})} />}<BoutonIcone i={mobile ? Info : PanelRight} nom={droite ? 'Masquer les explications' : 'Étapes et explications'} test="details" actif={droite} onClick={() => { setD(!droite); if (mobile) setG(false) }} /></div></header>
    {!mobile && <div className={`absolute top-[72px] z-20 transition-[right] duration-300 ${droite ? 'right-[388px]' : 'right-4'}`}><Repere3D m={m} onVue={(v) => m.camera.aller({ t: VUES[v][0], p: VUES[v][1] })} /></div>}
    <Reperes c={c} j={j} mobile={mobile} />
    {choisi !== null && <div data-test="structure-choisie" className="verre absolute top-[72px] left-3 z-20 flex max-w-[min(340px,calc(100vw-24px))] items-center gap-2 rounded-2xl py-1.5 pr-1.5 pl-3.5 text-sm font-medium shadow-flotte transition-[left]" style={!mobile && gauche ? { left: 342 } : undefined}><span className="min-w-0 truncate">{c.atlas.nom(choisi)}</span><Link to={`/explorer?s=${c.atlas.idDe(choisi)}`} className="rounded-xl bg-creux px-3 py-1.5 text-[13px] whitespace-nowrap">Voir la fiche</Link></div>}
    <Panneau mobile={mobile} cote="gauche" largeur={314} titre="Réglages" ouvert={gauche} onFermer={() => setG(false)}><Options p={p} v={val} regler={regler} /></Panneau>
    <Panneau mobile={mobile} cote="droite" largeur={356} titre={p.nom} ouvert={droite} onFermer={() => setD(false)} entete={<h2 className="pt-1.5 text-lg leading-snug font-semibold">{p.nom}</h2>}>
      <div className="sticky top-0 z-10 -mx-4 bg-carte/95 px-4 pt-1 pb-2"><Segments nom="Contenu" petit v={onglet} onChange={setO} options={[{ id: 'etapes', nom: 'Étapes' }, { id: 'comprendre', nom: 'Comprendre' }, { id: 'sources', nom: 'Sources' }]} /></div>
      {onglet === 'etapes' ? <><Etapes j={j} p={p} visiter={visiter} /><Mesures j={j} />{p.legende && <Legende p={p} />}</> : onglet === 'comprendre' ? <Comprendre p={p} /> : <Sources p={p} />}</Panneau>
    <Transport j={j} parties={p.etapes} quoi="processus" mobile={mobile} bas={mobile && (droite || gauche)} gauche={gauche && !mobile} droite={droite && !mobile} surPartie={visiter} />
  </>
}
function Etapes({ j, p, visiter }: { j: Projecteur; p: Processus; visiter: (i: number) => void }) {
  const k = useLecture(j, () => j.phase)
  return <><p className="pt-1 pb-2 text-sm text-doux">{p.resume}</p><ol className="-mx-2 grid gap-0.5 pb-2">{p.etapes.map((e, i) => <li key={e.nom}><button type="button" data-test="etape" aria-current={i === k ? 'step' : undefined} onClick={() => { j.pause(); j.aller(e.de + 1e-4); visiter(i) }} className={`flex w-full gap-3 rounded-xl px-2 py-2 text-left ${i === k ? 'bg-creux' : 'hover:bg-creux'}`}><span className={`mt-px grid size-6 shrink-0 place-items-center rounded-full text-xs font-semibold tabular-nums ${i === k ? 'bg-plein text-white' : 'bg-creux text-doux'}`}>{i + 1}</span><span className="min-w-0"><span className="block text-sm font-medium">{e.nom}</span>{i === k && <span data-test="etape-texte" className="mt-0.5 block text-sm text-doux">{e.texte}</span>}</span></button></li>)}</ol></>
}
function Mesures({ j }: { j: Projecteur }) { const s = useLecture(j, () => JSON.stringify(j.film.mesures?.(j.u) ?? [])), l = JSON.parse(s) as [string, string][]; return l.length ? <Section titre="En ce moment"><dl className="grid gap-1.5 text-sm">{l.map(([a, b]) => <div key={a} className="flex justify-between gap-3"><dt className="text-doux">{a}</dt><dd className="text-right font-medium tabular-nums">{b}</dd></div>)}</dl></Section> : null }
function Legende({ p }: { p: Processus }) { const s = sang(); return <Section titre="Couleurs"><ul className="grid gap-1.5 text-sm">{p.legende!.map((l) => <li key={l.nom} className="flex items-center gap-2.5"><span className="size-3.5 shrink-0 rounded-full" style={{ background: l.col === 'riche' ? s.riche : l.col === 'pauvre' ? s.pauvre : l.col }} />{l.nom}</li>)}</ul><p className="mt-2 text-[13px] text-doux">Ces couleurs sont une convention de dessin.</p></Section> }
function Comprendre({ p }: { p: Processus }) { return <><Section titre="En bref"><p className="text-sm">{p.resume}</p></Section><Section titre="Plus en détail"><p className="text-sm">{p.approfondi}</p></Section><Section titre="Étapes"><ol className="grid gap-2 text-sm">{p.etapes.map((e) => <li key={e.nom}><span className="font-medium">{e.nom}. </span><span className="text-doux">{e.texte}</span></li>)}</ol></Section><Section titre="À voir aussi"><ul className="flex flex-wrap gap-2">{PROCESSUS.filter((x) => x.id !== p.id && x.cat === ficheDe(p.id)!.cat).map((x) => <li key={x.id}><Link to={`/physiologie/${x.id}`} className="inline-flex min-h-9 items-center rounded-xl bg-creux px-3 text-[13px] font-medium hover:brightness-[.97]">{x.nom}</Link></li>)}</ul></Section></> }
function Sources({ p }: { p: Processus }) { return <><Section titre="Niveau de précision"><p className="text-sm font-medium">{PREC[p.precision][0]}</p><p className="mt-0.5 text-sm text-doux">{PREC[p.precision][1]}</p><p className="mt-2 text-sm">{p.limites}</p></Section><Section titre="Références"><ul className="grid gap-3">{p.sources.map((s) => <li key={s} className="text-sm"><p>{REFS[s].ref}.</p><a href={lienRef(s)} target="_blank" rel="noreferrer" className="text-[13px] font-medium text-accent-texte">{lienRef(s).includes('pubmed') ? 'Voir sur PubMed' : 'Voir la source'}</a></li>)}</ul></Section><p className="border-t border-bord pt-3 text-[13px] text-doux">Contenu éducatif. Il ne remplace pas l’avis d’un professionnel de santé.</p></> }
function Options({ p, v, regler }: { p: Processus; v: Valeurs; regler: (o: Partial<Valeurs>) => void }) {
  return <><Section titre="Afficher">{(p.options ?? []).map((o) => o.type === 'oui' ? <Interrupteur key={o.id} nom={o.nom} aide={o.aide} test={`opt-${o.id}`} v={!!v[o.id]} onChange={(x) => regler({ [o.id]: x })} /> : o.type === 'curseur' ? <Curseur key={o.id} nom={o.nom} test={`opt-${o.id}`} min={o.min} max={o.max} pas={o.pas} v={+v[o.id]} montre={o.unite ? `${v[o.id]} ${o.unite}` : `${Math.round(((+v[o.id] - o.min) / (o.max - o.min)) * 100)} %`} onChange={(x) => regler({ [o.id]: x })} /> : o.liste ? <div key={o.id} className="py-1.5"><Liste nom={o.nom} test={`opt-${o.id}`} v={String(v[o.id])} onChange={(x) => regler({ [o.id]: x })} groupes={[{ l: o.options }]} /></div> : <div key={o.id} className="py-1.5"><p className="mb-1.5 text-sm">{o.nom}</p><Segments nom={o.nom} petit v={String(v[o.id])} onChange={(x) => regler({ [o.id]: x })} options={o.options} /></div>)}</Section>
    {p.options!.length > 0 && <Bouton petit test="opt-defaut" onClick={() => regler(Object.fromEntries(p.options!.map((o) => [o.id, o.v])))}>Réglages de départ</Bouton>}</>
}
