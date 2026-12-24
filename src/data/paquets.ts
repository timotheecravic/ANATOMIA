/** Ensembles téléchargeables pour l'usage hors connexion. Un fichier partagé entre plusieurs ensembles n'est gardé qu'une fois. */
export type Fichier = [chemin: string, taille: number, empreinte: string]
export interface Paquet { id: string; nom: string; aide: string; prend: (p: string) => boolean }
const COMMUN = /^(images\/|vignettes\/[^/]+$|data\/reliefs\.json$)/
/** Modèles légers et détaillés des systèmes donnés, éventuellement dans certaines zones (c tronc, t tête, bd/bg bras, jd/jg jambes). */
const blocs = (sys: string, zones?: string) => { const l = new RegExp(`^models/leger/(${sys})\\.glb$`), d = new RegExp(`^models/detail/(${sys})${zones ? `-(${zones})` : '(-[a-z]+)?'}\\.glb$`); return (p: string) => l.test(p) || d.test(p) }
const LOCO = 'squelette|articulations|muscles|tendons|fascias|attaches|arteres|veines|nerfs|graisse|peau'
const P = (id: string, nom: string, aide: string, f: (p: string) => boolean): Paquet => ({ id, nom, aide, prend: (p) => COMMUN.test(p) || f(p) })
export const PAQUETS: Paquet[] = [
  P('corps', 'Corps complet, qualité standard', 'Tous les systèmes, sans les détails les plus fins', (p) => /^models\/leger\//.test(p)),
  P('squelette', 'Squelette', 'Os, cartilages et ligaments en détail', blocs('squelette|articulations|tendons')),
  P('muscles', 'Muscles', 'Muscles, tendons et fascias en détail', blocs('muscles|tendons|fascias|attaches|squelette')),
  P('organes', 'Organes', 'Cœur, poumons, digestion, reins, cerveau, œil', blocs('coeur|respiratoire|digestif|urinaire|endocrinien|genital|lymphatique|sens|snc|squelette')),
  P('vaisseaux', 'Vaisseaux et nerfs', 'Artères, veines et nerfs en détail', blocs('coeur|arteres|veines|nerfs|snc|squelette')),
  P('peau', 'Peau et cavités', 'Peau, derme, tissu graisseux et cavités du corps en détail', blocs('peau|graisse|cavites|sens|muscles|squelette')),
  P('bras', 'Membres supérieurs', 'Du haut du bras aux doigts, tous les tissus', blocs(LOCO, 'bd|bg')),
  P('jambes', 'Membres inférieurs', 'De la cuisse aux orteils, tous les tissus', blocs(LOCO, 'jd|jg')),
  P('animations', 'Mouvements et physiologie', 'Corps articulé, trajets du sang et de l’air', (p) => /^(models\/(leger|rig)\/|data\/|vignettes\/)/.test(p)),
  { id: 'tout', nom: 'Tout Anatomia', aide: 'L’ensemble des ressources disponibles', prend: () => true },
]
export const paquet = (id: string) => PAQUETS.find((p) => p.id === id)
export const contenu = (id: string, l: Fichier[]) => { const p = paquet(id); return p ? l.filter((f) => p.prend(f[0])) : [] }
export const poids = (l: Fichier[]) => l.reduce((a, f) => a + f[1], 0)
export interface EtatPaquet { total: number; fait: number; reste: Fichier[]; complet: boolean }
export function etatPaquet(id: string, l: Fichier[], presents: Set<string>): EtatPaquet { const c = contenu(id, l), reste = c.filter((f) => !presents.has(cle(f))); const total = poids(c); return { total, fait: total - poids(reste), reste, complet: c.length > 0 && !reste.length } }
export const cle = (f: Fichier) => `${f[0]}?v=${f[2]}`
/** Fichiers qu'on peut retirer sans abîmer les autres ensembles choisis. */
export const aRetirer = (id: string, l: Fichier[], choisis: string[]) => { const gardes = new Set(choisis.filter((x) => x !== id).flatMap((x) => contenu(x, l).map((f) => f[0]))); return contenu(id, l).filter((f) => !gardes.has(f[0])) }
/** Vrai si l'espace libre suffit, avec une marge de 10 %. */
export const placeSuffisante = (besoin: number, e: { usage?: number; quota?: number }) => e.quota === undefined || (e.quota - (e.usage ?? 0)) > besoin * 1.1
export const taille = (o: number) => (o >= 1e6 ? `${(o / 1e6).toLocaleString('fr-FR', { maximumFractionDigits: o < 1e7 ? 1 : 0 })} Mo` : o > 0 ? `${Math.max(1, Math.round(o / 1e3))} Ko` : '0 Mo')
