/** Vidéo d'un phénomène du corps ou d'une maladie : l'animation en continu, avec ses réglages et la comparaison. Les explications pas à pas sont dans la leçon guidée. */
import { ArrowLeft, Camera, Columns2, ListOrdered, Maximize, Minimize, RotateCcw, SlidersHorizontal } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Transport, useLecture } from '@/components/Transport'
import { Attente, Bouton, BoutonIcone, Curseur, dire, espaceLibre, Interrupteur, Liste, Panneau, Section, Segments, useMobile, usePaysage } from '@/components/ui'
import { familleDe, filmDe, maladieDe, type Maladie } from '@/data/maladies/liste'
import { ficheDe } from '@/data/processus/liste'
import { VUES } from '@/engine/camera/camera'
import { useScene3D, type Contexte } from '@/engine/partage'
import { Atelier, Projecteur, type Processus, type Valeurs, vueDe } from '@/engine/physiology/atelier'
import { brancher } from '@/engine/selection/interactions'
import { capturer, telecharger } from '@/features/explorer/actions'
import { Repere3D } from '@/features/explorer/Repere3D'
import { signaler } from '@/services/depart'
import { panne as messagePanne } from '@/services/reseau'
import { marquerVu, mouvementReduit } from '@/state/prefs'
import { Cotes } from './Cotes'
import { Legende } from './FicheProcessus'
import { Reperes } from './Reperes'
import { charger } from './films'
/** Un sujet de physiologie, ou une blessure ou maladie : même lecteur, textes et adresses différents. */
export default function LecteurProcessus({ maladie }: { maladie?: boolean }) {
  const { id = '' } = useParams(), hote = useRef<HTMLDivElement>(null), { c, erreur } = useScene3D(hote), md = maladie ? maladieDe(id) : undefined, cle = maladie ? md && filmDe(md) : ficheDe(id) && id, [film, setF] = useState<{ cle: string; p?: Processus; panne?: string } | null>(null), base = maladie ? '/maladies' : '/physiologie'
  useEffect(() => { if (!cle) return; let v = true; charger(cle).then((p) => v && setF({ cle, p })).catch(() => v && setF({ cle, panne: messagePanne('cette animation') })); return () => { v = false } }, [cle])
  const f = film?.cle === cle ? film : null, p = useMemo(() => (f?.p && md ? { ...f.p, nom: md.nom, cat: familleDe(md.fam) } : f?.p), [f, md]), panne = erreur ?? f?.panne
  if (!cle || (f && !f.p && !f.panne)) return <main className="grid min-h-dvh place-items-center p-6 text-center"><div><h1 className="text-xl font-semibold">{maladie ? 'Cette fiche n’existe pas' : 'Ce processus n’existe pas'}</h1><Link to={base} className="mt-3 inline-block font-medium text-accent-texte">{maladie ? 'Voir toutes les blessures et maladies' : 'Voir tous les processus'}</Link></div></main>
  return <main className="fixed inset-0 overflow-hidden supports-[overflow:clip]:overflow-clip bg-fond"><h1 className="sr-only">{p?.nom ?? md?.nom ?? ficheDe(id)?.nom}</h1><div ref={hote} className="absolute inset-0" />{panne ? <div className="absolute inset-0 grid place-items-center p-6 text-center"><div><p className="max-w-sm text-doux">{panne}</p><Link to={base} className="mt-4 inline-block font-medium text-accent-texte">Revenir à la liste</Link></div></div> : c && p ? <Preparer key={id} c={c} p={p} md={md} base={base} /> : <Chargement />}</main>
}
const Chargement = () => <div className="absolute inset-0 grid place-items-center"><Attente texte="Préparation de l’animation…" /></div>
/** Un seul processus à la fois : le suivant attend que le précédent ait tout rendu, même s'il était encore en préparation. */
let file: Promise<void> = Promise.resolve(), attente = 0
/** Construit le processus, puis libère tout en quittant la page. */
interface Sujet { md?: Maladie; base: string }
function Preparer({ c, p, md, base }: { c: Contexte; p: Processus } & Sujet) {
  const [j, setJ] = useState<Projecteur | null>(null), [panne, setP] = useState<string | null>(null)
  useEffect(() => {
    let v = true, x: Projecteur | null = null, a: Atelier | null = null, liberer = () => {}; const avant = file; file = new Promise((r) => (liberer = r)); attente++
    const pret = avant.then(async () => {
      if (!v) return; a = new Atelier(c); c.ctl.etiquettes!.mode = 'aucune'
      try { await a.preparer(); if (!v) return; const f = await p.creer(a); if (!v) return void f.fermer?.(); x = new Projecteur(a, p, f); x.montrer(); if (import.meta.env.DEV || location.search.includes('test')) (window as any).PROCESSUS = x; setJ(x); if (!mouvementReduit()) x.jouer() }
      catch (e) { if (v) { signaler(e); setP(messagePanne('cette animation')) } }
    })
    return () => { v = false; x?.fermer(); attente--
      const rendre = () => { a?.fermer(attente === 0); if (!attente) { c.ctl.extraC = c.ctl.extraO = null; c.ctl.scene = null; c.ctl.etiquettes!.mode = 'selection' } liberer() }
      if (x) rendre(); else void pret.finally(() => { const sc = c.ctl.scene; rendre(); if (sc && !attente && a) void c.ctl.appliquer(sc) }) }
  }, [c, p])
  if (panne) return <div className="absolute inset-0 grid place-items-center p-6 text-center"><div><p className="max-w-sm text-doux">{panne}</p><Link to={base} className="mt-4 inline-block font-medium text-accent-texte">Revenir à la liste</Link></div></div>
  return j ? <Scene c={c} j={j} p={p} md={md} base={base} /> : <Chargement />
}
function Scene({ c, j, p, md, base }: { c: Contexte; j: Projecteur; p: Processus } & Sujet) {
  const mobile = useMobile(), couche = usePaysage() && mobile, nav = useNavigate(), lecon = `${base}/${md?.id ?? p.id}`, { m } = c, [gauche, setG] = useState(false), [val, setVal] = useState<Valeurs>(() => ({ ...(p.vues && { vue: p.vues[0].id }), ...Object.fromEntries((p.options ?? []).map((o) => [o.id, o.v])) })), [plein, setPlein] = useState(false), [choisi, setC] = useState<number | null>(null), [deux, setDeux] = useState(false), haut = mobile && !couche
  const pv = useMemo(() => { const v = p.vues?.find((x) => x.id === val.vue); return v ? { ...p, vue: v.vue, large: v.large ?? p.large, etapes: p.etapes.map((e, i) => ({ ...e, cam: v.cams?.[i] })) } : p }, [p, val.vue])
  const cadrer = useCallback((ms = 700, i = -1) => { m.camera.aller(vueDe(m.camera, pv, i), ms) }, [m, pv])
  const regler = (o: Partial<Valeurs>) => setVal((v) => ({ ...v, ...o }) as Valeurs), init = useRef(true)
  useEffect(() => { if (init.current) { init.current = false; return } void Promise.resolve(j.film.options?.(val)).then(() => { if (!j.lecture) j.montrer(); else m.demander() }) }, [val, j, m])
  useEffect(() => { const n = couche ? { g: 0, d: gauche ? Math.min(340, innerWidth * 0.46) + 12 : 0, h: 54, b: 70 } : mobile ? { g: 0, d: 0, h: 60, b: gauche ? Math.min(innerHeight * 0.46, 420) + 64 : 280 } : { g: gauche ? 330 : 0, d: 0, h: 62, b: 262 }; m.camera.margesVers = n; Object.assign(m.camera.marges, n); m.camera.projeter(); m.demander(); return () => { m.camera.margesVers = null; Object.assign(m.camera.marges, { g: 0, d: 0, h: 0, b: 0 }); m.camera.projeter() } }, [m, mobile, couche, gauche])
  // témoin sain à gauche (ou en haut), scène lue à droite (ou en bas)
  useEffect(() => { if (!deux || p.sain === undefined) return; m.camera.partage = { cote: 1, haut }; m.deux = (k) => j.film.image(k ? j.u : p.sain!, 0); m.camera.projeter(); m.demander(); return () => { m.deux = null; m.camera.partage = null; m.camera.projeter(); j.montrer() } }, [deux, haut, j, m, p])
  const [pret, setPret] = useState(false); useEffect(() => { let v = true; void m.preparer().then(() => { if (v) { j.montrer(); setPret(true) } }); return () => { v = false } }, [m, j])
  useEffect(() => { const t = setTimeout(() => marquerVu(md ? `b-${md.id}` : `f-${p.id}`), 8000); return () => clearTimeout(t) }, [p.id, md])
  const deja = useRef(false); useEffect(() => { cadrer(deja.current ? 420 : 0); deja.current = true; return () => {} }, [cadrer, mobile, mobile && gauche, deux]) // eslint-disable-line
  // la caméra suit la particule en douceur
  useEffect(() => { if (!j.film.suivre) return; return j.on(() => { const q = j.film.suivre!(j.u); if (!q || m.tenue) return; const P = m.camera.pose, k = j.lecture ? 0.09 : 1; if (q.c) for (let i = 0; i < 3; i++) P.c[i] += (q.c[i] - P.c[i]) * k; if (q.d) P.d += (q.d - P.d) * k * 0.6 }) }, [j, m])
  useEffect(() => { const f = () => setPlein(!!document.fullscreenElement); document.addEventListener('fullscreenchange', f); return () => document.removeEventListener('fullscreenchange', f) }, [])
  const choisir = useCallback((s: number | null) => { setC(s); j.a.choisir(s === null ? [] : [s]) }, [j])
  useEffect(() => brancher(c.racine, m.camera, { async clic(x, y) { if (m.deux) return; const t = await m.pointage.pointer(x, y); choisir(t ? t.sid : null) }, double() { cadrer() }, contexte() {}, survol() {}, sortie() {} }, () => 'selection', (v) => { m.tenue = v }), [c, m, choisir, cadrer])
  useEffect(() => { const f = (e: KeyboardEvent) => { const t = e.target as HTMLElement; if (t.closest('input:not([type=range]),textarea,select,dialog') || e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.toLowerCase(), scene = t === m.canvas || t === document.body, F: Record<string, () => void> = { ' ': () => j.basculer(), ',': () => j.image_(-1), '.': () => j.image_(1), home: () => j.aller(0), end: () => j.aller(1), r: () => cadrer(), escape: () => (choisi !== null ? choisir(null) : nav(lecon)), '+': () => m.camera.zoomer(0.85), '=': () => m.camera.zoomer(0.85), '-': () => m.camera.zoomer(1.18) }; if (scene) Object.assign(F, { arrowleft: () => m.camera.rotation(-22, 0), arrowright: () => m.camera.rotation(22, 0), arrowup: () => m.camera.rotation(0, -22), arrowdown: () => m.camera.rotation(0, 22) }); if (k === ' ' && !espaceLibre(t)) return; if (F[k]) { e.preventDefault(); F[k]() } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [j, m, nav, lecon, cadrer, choisi, choisir])
  const photo = async () => { try { telecharger(await capturer(c, 2), `anatomia-${md?.id ?? p.id}.png`); dire('Image enregistrée dans vos téléchargements.') } catch { dire('La capture n’a pas pu être créée.') } }
  const visiter = (i: number) => { if (p.visite && !val.suivre && (pv.etapes[i].cam || (p.vues && pv.etapes.some((e) => e.cam)))) cadrer(900, i) }
  return <>{pret && <span hidden data-pret="1" />}
    {deux && <Cotes c={c} haut={haut} sousVues={!!p.vues} />}
    {p.vues && <div className={`absolute z-20 ${mobile ? 'top-[calc(max(12px,env(safe-area-inset-top))+56px)] left-1/2 -translate-x-1/2' : 'top-[72px]'} transition-[left] duration-300`} style={!mobile ? { left: gauche ? 342 : 12 } : undefined}><div className="verre w-[272px] rounded-2xl p-1 shadow-flotte"><Segments nom="Vue" petit v={String(val.vue)} onChange={(x) => regler({ vue: x })} options={p.vues.map((v) => ({ id: v.id, nom: v.nom }))} /></div></div>}
    <header className="pointer-events-none absolute inset-x-3 top-[max(12px,env(safe-area-inset-top))] z-30 flex items-center gap-2"><div className="verre pointer-events-auto flex min-w-0 items-center rounded-2xl p-1 shadow-flotte"><BoutonIcone i={ArrowLeft} nom="Revenir à la leçon" test="retour" onClick={() => nav(lecon)} /><div className="flex min-w-0 items-center gap-1 px-2 text-sm">{!mobile && <><Link to={md ? `/maladies?c=${md.fam}` : '/physiologie'} className="text-doux hover:text-texte">{p.cat}</Link><span className="text-doux">/</span></>}<span data-test="titre-processus" className="truncate font-semibold">{p.nom}</span></div></div><div className="flex-1" />
      <div className="verre pointer-events-auto flex items-center rounded-2xl p-1 shadow-flotte">{p.sain !== undefined && <BoutonIcone i={Columns2} nom={deux ? 'Une seule vue' : 'Comparer avec le corps sain'} test="comparer-sain" actif={deux} onClick={() => setDeux(!deux)} />}{((p.options?.length ?? 0) > 0 || p.legende || j.film.mesures) && <BoutonIcone i={SlidersHorizontal} nom="Réglages et couleurs" test="affichage" actif={gauche} onClick={() => setG(!gauche)} />}{!mobile && <BoutonIcone i={RotateCcw} nom="Vue de départ" test="vue-depart" onClick={() => cadrer()} />}{!mobile && <BoutonIcone i={Camera} nom="Enregistrer une image" onClick={() => void photo()} />}{!mobile && document.fullscreenEnabled && <BoutonIcone i={plein ? Minimize : Maximize} nom={plein ? 'Quitter le plein écran' : 'Plein écran'} onClick={() => void (plein ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {})} />}<Link to={lecon} data-test="etapes" className="inline-flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-medium hover:bg-creux"><ListOrdered size={18} aria-hidden />{mobile ? 'Étapes' : 'Étape par étape'}</Link></div></header>
    {!mobile && <div className="absolute top-[72px] right-4 z-20"><Repere3D m={m} onVue={(v) => m.camera.aller({ t: VUES[v][0], p: VUES[v][1] })} /></div>}
    <Reperes c={c} j={j} mobile={mobile} grand={!mobile} />
    {choisi !== null && <div data-test="structure-choisie" className="verre absolute top-[122px] left-3 z-20 flex max-w-[min(340px,calc(100vw-24px))] items-center gap-2 rounded-2xl py-1.5 pr-1.5 pl-3.5 text-sm font-medium shadow-flotte transition-[left]" style={!mobile && gauche ? { left: 342 } : undefined}><span className="min-w-0 truncate">{c.atlas.nom(choisi)}</span><Link to={`/explorer?s=${c.atlas.idDe(choisi)}`} className="rounded-xl bg-creux px-3 py-1.5 text-[13px] whitespace-nowrap">Voir la fiche</Link></div>}
    <Panneau mobile={mobile} cote="gauche" largeur={314} titre="Réglages et couleurs" ouvert={gauche} onFermer={() => setG(false)}>{(p.options?.length ?? 0) > 0 && <Options p={p} v={val} regler={regler} />}<Mesures j={j} />{p.legende && <Legende p={p} />}</Panneau>
    {!couche && !(mobile && gauche) && <Titrage j={j} p={p} mobile={mobile} gauche={gauche && !mobile} />}
    <Transport j={j} parties={p.etapes} quoi="processus" mobile={mobile} bas={mobile && gauche} gauche={gauche && !mobile} droite={false} surPartie={visiter} />
  </>
}
/** Titre et phrase de l'instant joué, écrits en grand au-dessus de la barre de lecture. */
function Titrage({ j, p, mobile, gauche }: { j: Projecteur; p: Processus; mobile: boolean; gauche: boolean }) { const e = p.etapes[useLecture(j, () => j.phase)]; return <div data-test="titrage" className="pointer-events-none absolute z-10 flex justify-center text-center" style={mobile ? { left: 16, right: 16, bottom: 'calc(150px + env(safe-area-inset-bottom))' } : { left: gauche ? 338 : 24, right: 24, bottom: 142 }}><div key={e.nom} className="monte max-w-4xl rounded-2xl bg-fond/75 px-5 py-2 backdrop-blur-sm"><p className="cours-donc !text-[clamp(1.15rem,2vw,2rem)] !leading-tight font-semibold tracking-tight">{e.nom}</p><p className="cours-plus mt-1 !text-[clamp(0.95rem,1.25vw,1.3rem)] !leading-snug !text-texte text-balance">{e.texte}</p></div></div> }
function Mesures({ j }: { j: Projecteur }) { const s = useLecture(j, () => JSON.stringify(j.film.mesures?.(j.u) ?? [])), l = JSON.parse(s) as [string, string][]; return l.length ? <Section titre="En ce moment"><dl className="grid gap-1.5 text-sm">{l.map(([a, b]) => <div key={a} className="flex justify-between gap-3"><dt className="text-doux">{a}</dt><dd className="text-right font-medium tabular-nums">{b}</dd></div>)}</dl></Section> : null }
function Options({ p, v, regler }: { p: Processus; v: Valeurs; regler: (o: Partial<Valeurs>) => void }) {
  return <><Section titre="Afficher">{(p.options ?? []).map((o) => o.type === 'oui' ? <Interrupteur key={o.id} nom={o.nom} aide={o.aide} test={`opt-${o.id}`} v={!!v[o.id]} onChange={(x) => regler({ [o.id]: x })} /> : o.type === 'curseur' ? <Curseur key={o.id} nom={o.nom} test={`opt-${o.id}`} min={o.min} max={o.max} pas={o.pas} v={+v[o.id]} montre={o.unite ? `${v[o.id]} ${o.unite}` : `${Math.round(((+v[o.id] - o.min) / (o.max - o.min)) * 100)} %`} onChange={(x) => regler({ [o.id]: x })} /> : o.liste ? <div key={o.id} className="py-1.5"><Liste nom={o.nom} test={`opt-${o.id}`} v={String(v[o.id])} onChange={(x) => regler({ [o.id]: x })} groupes={[{ l: o.options }]} /></div> : <div key={o.id} className="py-1.5"><p className="mb-1.5 text-sm">{o.nom}</p><Segments nom={o.nom} petit v={String(v[o.id])} onChange={(x) => regler({ [o.id]: x })} options={o.options} /></div>)}</Section>
    {p.options!.length > 0 && <Bouton petit test="opt-defaut" onClick={() => regler(Object.fromEntries(p.options!.map((o) => [o.id, o.v])))}>Réglages de départ</Bouton>}</>
}
