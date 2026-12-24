/** Blessures et maladies : liste légère pour les cartes, la recherche et la navigation. Les textes détaillés sont dans dossiers/. */
import type { NiveauFilm } from '../processus/liste'
export const FAMILLES = [['os', 'Os et fractures'], ['articulations', 'Articulations'], ['muscles', 'Muscles et tendons'], ['dos', 'Dos et nerfs coincés'], ['coeur', 'Cœur et vaisseaux'], ['cerveau', 'Cerveau et nerfs'], ['poumons', 'Poumons'], ['digestion', 'Digestion'], ['reins', 'Reins et vessie'], ['hormones', 'Hormones et sucre'], ['infections', 'Infections et immunité'], ['sang', 'Sang'], ['cancers', 'Cancers'], ['sens', 'Yeux et oreilles'], ['peau', 'Peau et dents'], ['femmes', 'Gynécologie'], ['genes', 'Maladies génétiques']] as const
export type Famille = (typeof FAMILLES)[number][0]
export interface Maladie { id: string; nom: string; fam: Famille; court: string; syn: string; /** b : blessure, m : maladie */ genre: 'b' | 'm'; niveau: NiveauFilm; /** animation déjà présente dans la physiologie */ film?: string }
const N = { c: 'college', l: 'lycee', s: 'sup' } as const
/** id | nom | famille | genre et niveau | phrase courte | mots de recherche */
export const MALADIES: Maladie[] = `
entorse-cheville|Entorse de la cheville|articulations|bc|Les ligaments du côté externe s’étirent ou se déchirent.|foulure cheville tordue ligament malléole gonflée
ligament-croise|Rupture du ligament croisé antérieur|articulations|bl|Le ligament central du genou cède lors d’un pivot.|LCA croisés genou pivot football ski opération greffe
ligament-lateral-genou|Entorse du ligament interne du genou|articulations|bl|Le genou s’ouvre vers l’intérieur et étire le ligament.|LLI LCM ligament latéral interne collatéral tibial médial valgus
menisque|Lésion du ménisque|articulations|bl|Un coussin du genou se fissure et peut bloquer l’articulation.|ménisques fissure anse de seau blocage genou
luxation-epaule|Luxation de l’épaule|articulations|bc|La tête de l’humérus sort de sa cavité.|épaule déboîtée démise instabilité labrum bankart
`.trim().split('\n').filter(Boolean).map((l) => { const [id, nom, fam, g, court, syn, film] = l.split('|'); return { id, nom, fam: fam as Famille, genre: g[0] as 'b' | 'm', niveau: N[g[1] as 'c'], court, syn, ...(film && { film }) } })
export const maladieDe = (id: string) => MALADIES.find((m) => m.id === id)
export const familleDe = (f: Famille) => FAMILLES.find((x) => x[0] === f)![1]
export const filmDe = (m: Maladie) => m.film ?? m.id
export const imageMaladie = (m: Maladie) => (m.film ? `processus/${m.film}` : `maladies/${m.id}`)
export const MALADIES_RECHERCHE = MALADIES.map((m) => ({ type: 'maladie' as const, id: `/maladies/${m.id}`, nom: m.nom, categorie: `Blessures et maladies · ${familleDe(m.fam)}`, syn: [m.syn, ...m.syn.split(' ')] }))
