/** Préchargement discret : le catalogue une fois l'accueil affiché, les modèles d'une vue dès que l'on s'apprête à l'ouvrir. */
import { BASE, chargerAtlas } from '@/data/atlas'
import { chargerSavoir } from '@/data/fiches'
import { demander } from './assets/avance'
import { MODELES, MUSCLES } from '@/data/modeles-vues'
/** Rien d'avance si la personne économise ses données ou si le réseau est lent. */
const econome = () => { const c = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection; return !!c?.saveData || /2g/.test(c?.effectiveType ?? '') }
const lus = new Set<string>()
export function precharger(lien: string) {
  if (econome()) return; const u = new URL(lien, location.href), l = u.pathname === '/explorer' ? (u.searchParams.size && !u.searchParams.has('p') ? ['squelette'] : MODELES[u.searchParams.get('p') ?? '']) : /^\/mouvements\/./.test(u.pathname) ? MUSCLES : null; if (!l) return
  void chargerAtlas().catch(() => {}); for (const s of l) if (!lus.has(s)) { lus.add(s); demander(`${BASE}models/leger/${s}.glb`) }
}
export const prechargerCatalogue = () => { if (!econome()) void Promise.all([import('@/features/explorer/Explorer'), chargerAtlas(), chargerSavoir()]).catch(() => {}) }
/** Survol, appui ou accès au clavier : la page sera sans doute ouverte. */
export function guetter() { const f = (e: Event) => { const a = (e.target as Element | null)?.closest?.('a[href]'); if (a) precharger(a.getAttribute('href')!) }, o = { passive: true, capture: true }; for (const t of ['pointerover', 'touchstart', 'focusin']) document.addEventListener(t, f, o); return () => { for (const t of ['pointerover', 'touchstart', 'focusin']) document.removeEventListener(t, f, o) } }
