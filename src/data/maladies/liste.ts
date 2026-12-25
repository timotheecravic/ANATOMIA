/** Blessures et maladies : liste légère pour les cartes, la recherche et la navigation. Les textes détaillés sont dans dossiers/. */
import type { NiveauFilm } from '../processus/liste'
export const FAMILLES = [['os', 'Os et fractures'], ['articulations', 'Articulations'], ['muscles', 'Muscles et tendons'], ['dos', 'Dos et nerfs coincés'], ['coeur', 'Cœur et vaisseaux'], ['cerveau', 'Cerveau et nerfs'], ['poumons', 'Poumons'], ['digestion', 'Digestion'], ['reins', 'Reins et vessie'], ['hormones', 'Hormones et sucre'], ['infections', 'Infections et immunité'], ['sang', 'Sang'], ['cancers', 'Cancers'], ['sens', 'Yeux et oreilles'], ['peau', 'Peau et dents'], ['femmes', 'Gynécologie'], ['genes', 'Maladies génétiques']] as const
export type Famille = (typeof FAMILLES)[number][0]
export interface Maladie { id: string; nom: string; fam: Famille; court: string; syn: string; /** b : blessure, m : maladie */ genre: 'b' | 'm'; niveau: NiveauFilm; /** animation déjà présente dans la physiologie */ film?: string }
const N = { c: 'college', l: 'lycee', s: 'sup' } as const
/** id | nom | famille | genre et niveau | phrase courte | mots de recherche */
export const MALADIES: Maladie[] = `
fracture-os|Fracture : comment l’os se répare|os|bc|Caillot, cal mou, cal osseux, puis remodelage.|os cassé plâtre consolidation cal fracture jambe bras|fracture
fracture-fatigue|Fracture de fatigue|os|bl|L’os se fissure à force d’impacts répétés.|stress fracture métatarsien tibia course marathon
osteoporose|Ostéoporose|os|ml|L’os devient poreux et casse pour un rien.|os fragile ménopause tassement vertébral densité calcium vitamine D
col-femur|Fracture du col du fémur|os|bl|Le haut du fémur casse après une simple chute.|hanche cassée prothèse chute personne âgée
poignet-casse|Fracture du poignet|os|bc|Le radius casse quand on se retient en tombant.|Pouteau Colles radius plâtre main chute
clavicule-cassee|Fracture de la clavicule|os|bc|Une chute sur l’épaule casse l’os en son milieu.|clavicule vélo épaule écharpe
scoliose|Scoliose|os|mc|La colonne se courbe et ses vertèbres tournent.|dos courbé adolescent corset Cobb gibbosité
entorse-cheville|Entorse de la cheville|articulations|bc|Les ligaments du côté externe s’étirent ou se déchirent.|foulure cheville tordue ligament malléole gonflée
ligament-croise|Rupture du ligament croisé antérieur|articulations|bl|Le ligament central du genou cède lors d’un pivot.|LCA croisés genou pivot football ski opération greffe
ligament-lateral-genou|Entorse du ligament interne du genou|articulations|bl|Le genou s’ouvre vers l’intérieur et étire le ligament.|LLI LCM ligament latéral interne collatéral tibial médial valgus
menisque|Lésion du ménisque|articulations|bl|Un coussin du genou se fissure et peut bloquer l’articulation.|ménisques fissure anse de seau blocage genou
luxation-epaule|Luxation de l’épaule|articulations|bc|La tête de l’humérus sort de sa cavité.|épaule déboîtée démise instabilité labrum bankart
arthrose|Arthrose|articulations|mc|Le cartilage s’amincit et toute l’articulation réagit.|usure cartilage gonarthrose coxarthrose genou hanche ostéophyte bec de perroquet
polyarthrite|Polyarthrite rhumatoïde|articulations|ml|Le système immunitaire attaque les articulations.|rhumatisme inflammatoire auto-immune mains raideur matin pannus
goutte|Goutte|articulations|ml|Des cristaux d’acide urique enflamment une articulation.|acide urique crise gros orteil cristaux hyperuricémie
hallux-valgus|Hallux valgus (oignon)|articulations|ml|Le gros orteil dévie et une bosse apparaît.|oignon pied gros orteil chaussures
capsulite|Capsulite de l’épaule (épaule gelée)|articulations|ml|La capsule se rétracte et bloque le bras.|épaule gelée frozen shoulder raideur capsule rétractile
dechirure-musculaire|Déchirure musculaire (claquage)|muscles|bc|Des fibres cassent, saignent, puis se régénèrent.|élongation claquage ischio-jambiers sprint muscle hématome
courbatures|Courbatures|muscles|bc|De minuscules lésions qui rendent le muscle plus solide.|DOMS douleurs musculaires lendemain sport acide lactique
crampe|Crampe|muscles|bc|Le muscle se contracte seul et refuse de se relâcher.|crampes mollet nuit spasme
adducteurs|Lésion des adducteurs (pubalgie)|muscles|bl|L’attache des adducteurs cède près du pubis.|aine pubalgie football pubis
periostite|Périostite tibiale|muscles|bl|Le bord du tibia s’irrite chez le coureur.|stress tibial médial shin splints course tibia
tendinopathie|Tendinopathie (tendinite)|muscles|bl|Un tendon surchargé se désorganise et fait mal.|tendinite tendinose Achille rotulien tendon course à pied
rupture-achille|Rupture du tendon d’Achille|muscles|bl|Le tendon du mollet lâche d’un coup.|tendon calcanéen achille coup de fouet mollet saut
coiffe|Lésion de la coiffe des rotateurs|muscles|bl|Un tendon de l’épaule s’use puis se perce.|épaule supra-épineux sus-épineux conflit sous-acromial tendon perforé
coude-tennis|Épicondylite (coude du tennis)|muscles|bl|Le tendon des extenseurs du poignet s’abîme au coude.|tennis elbow épicondyle coude golf épitrochléite avant-bras
aponevrosite|Aponévrosite plantaire|muscles|bl|La bande sous le pied fait mal près du talon.|fasciite plantaire épine calcanéenne talon voûte pied
bursite|Bursite du genou|muscles|bl|Un coussin glissant se remplit de liquide.|hygroma bourse séreuse genou coude rotule carreleur
syndrome-rotulien|Syndrome fémoro-patellaire|muscles|bl|La rotule appuie trop sur le fémur.|rotulien rotule douleur avant genou escaliers adolescent
essuie-glace|Syndrome de l’essuie-glace|muscles|bl|Une bande fibreuse irrite le côté du genou.|TFL bandelette ilio-tibiale course à pied tractus genou
`.trim().split('\n').filter(Boolean).map((l) => { const [id, nom, fam, g, court, syn, film] = l.split('|'); return { id, nom, fam: fam as Famille, genre: g[0] as 'b' | 'm', niveau: N[g[1] as 'c'], court, syn, ...(film && { film }) } })
export const maladieDe = (id: string) => MALADIES.find((m) => m.id === id)
export const familleDe = (f: Famille) => FAMILLES.find((x) => x[0] === f)![1]
export const filmDe = (m: Maladie) => m.film ?? m.id
export const imageMaladie = (m: Maladie) => (m.film ? `processus/${m.film}` : `maladies/${m.id}`)
export const MALADIES_RECHERCHE = MALADIES.map((m) => ({ type: 'maladie' as const, id: `/maladies/${m.id}`, nom: m.nom, categorie: `Blessures et maladies · ${familleDe(m.fam)}`, syn: [m.syn, ...m.syn.split(' ')] }))
