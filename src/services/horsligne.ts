/** Usage hors connexion : téléchargements choisis, reprise, suppression, espace et mises à jour. */
import { onPart } from './depart'
import { create } from 'zustand'
import { aRetirer, cle, etatPaquet, paquet, placeSuffisante, poids, taille, type Fichier } from '@/data/paquets'
const BASE = import.meta.env.BASE_URL, CACHE = 'anatomia-ressources', CH = 'anatomia.horsligne.v1'
export interface EtatHL { pris: boolean; enLigne: boolean; version: string | null; app: number; liste: Fichier[]; presents: Set<string>; choisis: string[]; cours: { id: string; fait: number; total: number } | null; erreur: string | null; espace: { usage?: number; quota?: number }; maj: boolean; installer: (() => Promise<void>) | null }
const lireChoix = (): string[] => { try { const x = JSON.parse(localStorage.getItem(CH) ?? '[]'); return Array.isArray(x) ? x.filter((i) => typeof i === 'string' && paquet(i)) : [] } catch { return [] } }
export const useHorsLigne = create<EtatHL>(() => ({ pris: import.meta.env.PROD && 'serviceWorker' in navigator && 'caches' in globalThis, enLigne: navigator.onLine, version: null, app: 0, liste: [], presents: new Set(), choisis: lireChoix(), cours: null, erreur: null, espace: {}, maj: false, installer: null }))
const S = useHorsLigne.setState, G = useHorsLigne.getState, choisir = (l: string[]) => { S({ choisis: l }); try { localStorage.setItem(CH, JSON.stringify(l)) } catch { /* stockage bloqué */ } }
let stop: AbortController | null = null, enreg: ServiceWorkerRegistration | null = null
/** Relit ce qui est réellement présent sur l'appareil. */
export async function relire() {
  try {
    if (!G().liste.length) { const r = await fetch(`${BASE}ressources.json`); if (r.ok) { const x = await r.json(); S({ liste: x.l, app: x.app, version: x.v }) } }
    if ('caches' in globalThis) { const c = await caches.open(CACHE), n = new URL(BASE, location.href).pathname.length; S({ presents: new Set((await c.keys()).map((r) => { const u = new URL(r.url); return u.pathname.slice(n) + u.search })) }) }
    S({ espace: (await navigator.storage?.estimate?.()) ?? {} })
  } catch { /* liste indisponible : la page l'indique */ }
}
export async function telecharger(id: string) {
  if (G().cours) return; await relire(); const e = etatPaquet(id, G().liste, G().presents), total = poids(e.reste); if (!G().choisis.includes(id)) choisir([...G().choisis, id]); if (!e.reste.length) return
  if (!placeSuffisante(total, G().espace)) return S({ erreur: `Il manque de la place sur l’appareil : ${taille(total)} nécessaires.` })
  void navigator.storage?.persist?.().catch(() => false); const ab = (stop = new AbortController()), c = await caches.open(CACHE), file = [...e.reste].sort((a, b) => a[1] - b[1]); let fait = 0, vu = 0; S({ cours: { id, fait: 0, total }, erreur: null }); const avance = (n: number, force = false) => { fait += n; const t = performance.now(); if (force || t - vu > 80) { vu = t; S({ cours: { id, fait: Math.min(fait, total), total } }) } }
  const ouvrier = async () => {
    for (let f = file.shift(); f; f = file.shift()) {
      let recu = 0; try {
        const r = await fetch(`${BASE}${cle(f)}`, { signal: ab.signal }); if (!r.ok || !r.body) throw new Error(`${r.status}`); const l = r.body.getReader(), m: BlobPart[] = []; for (;;) { const { done, value } = await l.read(); if (done) break; m.push(value as BlobPart); recu += value.length; avance(value.length) }
        await c.put(`${BASE}${cle(f)}`, new Response(new Blob(m), { headers: { 'content-type': r.headers.get('content-type') ?? 'application/octet-stream' } }))
      } catch (x) { avance(-recu); ab.abort(); throw x }
    }
  }
  try { await Promise.all([1, 2, 3, 4].map(ouvrier)) } catch (x) { const q = x as Error; if (q.name === 'QuotaExceededError') S({ erreur: 'L’espace de stockage est plein. Supprimez un ensemble, puis reprenez.' }); else if (q.name !== 'AbortError') S({ erreur: navigator.onLine ? 'Le téléchargement a été interrompu. Reprenez-le quand vous voulez : rien n’est perdu.' : 'La connexion est coupée. Reprenez le téléchargement plus tard : rien n’est perdu.' }) }
  stop = null; S({ cours: null }); await relire()
}
export const annulerTelechargement = () => stop?.abort()
export async function supprimer(id: string) { const l = aRetirer(id, G().liste, G().choisis), c = await caches.open(CACHE); await Promise.all(l.map((f) => c.delete(`${BASE}${cle(f)}`))); choisir(G().choisis.filter((x) => x !== id)); S({ erreur: null }); await relire() }
export async function toutSupprimer() { stop?.abort(); if ('caches' in globalThis) await caches.delete(CACHE); choisir([]); S({ erreur: null }); await relire() }
export const chercherMaj = async () => { await enreg?.update(); return G().maj }
const pause = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
let touche = false, dernier = 0
/** Attend que la page ait fini ses téléchargements : l'ancienne version ne cède sa place qu'au repos. */
async function calme(max: number) { const fin = performance.now() + max; while (performance.now() < fin && (document.readyState !== 'complete' || performance.now() - dernier < 400)) await pause(80) }
/** Passe à la version téléchargée puis recharge. `seule` : à l'ouverture, sans action de l'utilisateur ; on renonce s'il a commencé quelque chose. */
export async function appliquerMaj(seule = false): Promise<void> {
  if (!enreg?.waiting) return location.reload(); await calme(seule ? 6000 : 2500); if (seule && touche) return S({ maj: true })
  const w = enreg.waiting; if (!w) return location.reload(); let fait = false; navigator.serviceWorker.addEventListener('controllerchange', () => { fait = true; if (seule && touche) S({ maj: true }); else location.reload() }, { once: true }); w.postMessage('passer'); await pause(4000); if (fait) return
  // le navigateur garde l'ancienne version : on la retire, la page suivante vient du réseau ; hors connexion, on ne risque rien
  if (seule && touche) return S({ maj: true }); const ok = navigator.onLine && (await fetch(BASE, { cache: 'no-store', method: 'HEAD' }).then((r) => r.ok, () => false)); if (ok) await enreg.unregister(); location.reload()
}
/** Vrai au plus une fois par minute et par onglet : évite toute boucle de rechargement. */
function uneFois(cle: string) { try { const t = +(sessionStorage.getItem(cle) ?? 0); if (Date.now() - t < 60_000) return false; sessionStorage.setItem(cle, String(Date.now())); return true } catch { return false } }
export async function demarrerHorsLigne() {
  for (const e of ['pointerdown', 'keydown', 'wheel']) addEventListener(e, () => { touche = true }, { once: true, capture: true, passive: true })
  try { new PerformanceObserver(() => { dernier = performance.now() }).observe({ type: 'resource', buffered: true }) } catch { /* mesure facultative */ }
  // un autre onglet est passé à une version plus récente : le morceau demandé n'existe plus, on recharge
  addEventListener('vite:preloadError', (e) => { if (onPart()) return; if (navigator.onLine && uneFois('anatomia.morceau')) { e.preventDefault(); location.reload() } })
  addEventListener('online', () => S({ enLigne: true })); addEventListener('offline', () => S({ enLigne: false }))
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); const p = e as Event & { prompt(): Promise<void>; userChoice: Promise<unknown> }; S({ installer: async () => { await p.prompt(); await p.userChoice; S({ installer: null }) } }) }); addEventListener('appinstalled', () => S({ installer: null }))
  if (!G().pris) return
  try {
    const r = (enreg = await navigator.serviceWorker.register(`${BASE}sw.js`, { scope: BASE, updateViaCache: 'none' }))
    // version déjà téléchargée lors d'une visite précédente : elle s'applique dès l'ouverture, tant que rien n'est commencé
    if (r.waiting && navigator.serviceWorker.controller) { if (!touche && uneFois('anatomia.maj')) void appliquerMaj(true); else S({ maj: true }) }
    r.addEventListener('updatefound', () => { const w = r.installing; w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) S({ maj: true }) }) }); setInterval(() => void r.update().catch(() => {}), 60 * 60 * 1000)
  } catch { S({ pris: false }) }
}
