/** Mots savants des cours, définis simplement à leur première apparition. */
import type { GroupeVisite } from './visites'
/** mot | nom affiché | définition | groupes de cours concernés (tous par défaut) */
const T = `
articulations?|Articulation|endroit où deux os se rencontrent et bougent.
ligaments?|Ligament|bande solide qui relie deux os.
tendons?|Tendon|câble solide qui relie un muscle à un os.
cartilages?|Cartilage|couche lisse et souple qui couvre les os là où ils glissent.
condyles?|Condyle|bout arrondi d’un os, qui roule dans une articulation.
scapulas?|Scapula|l’omoplate, l’os plat en haut du dos.
humérus|Humérus|l’os du bras, entre l’épaule et le coude.
radius|Radius|os de l’avant-bras, du côté du pouce.
ulna|Ulna|os de l’avant-bras, du côté du petit doigt.
fibula|Fibula|os fin de la jambe, à côté du tibia.
patella|Patella|la rotule, le petit os devant le genou.
talus|Talus|os de la cheville, posé sur le talon.
carpe|Carpe|les huit petits os du poignet.
tarse|Tarse|les sept os de l’arrière du pied.
sacrum|Sacrum|os triangulaire, au bas de la colonne.
coxal|Os coxal|moitié du bassin, d’un seul côté.
acromion|Acromion|pointe de l’omoplate, au-dessus de l’épaule.
glène|Glène|petite cavité de l’omoplate, où se pose l’os du bras.
malléole|Malléole|bosse osseuse de la cheville.
trochanter|Trochanter|grosse bosse en haut du fémur.
hamulus|Hamulus|petit crochet d’un os.
rétinaculum|Rétinaculum|bande qui maintient les tendons en place.
aponévrose|Aponévrose|bande large et solide, comme un tendon étalé.
membrane|Membrane|feuille très mince.
moelle épinière|Moelle épinière|long cordon nerveux, dans la colonne, entre le cerveau et les nerfs.
racines?|Racine|début d’un nerf, à sa sortie de la moelle épinière.|nerfs articulations
plexus|Plexus|carrefour où des nerfs se mélangent.
neurones?|Neurone|cellule nerveuse, qui transmet les messages.
cortex|Cortex|fine couche à la surface du cerveau.|nerfs
hémisphères?|Hémisphère|moitié du cerveau.
coiffe|Coiffe|quatre petits muscles qui entourent l’épaule.
fléchisseurs?|Fléchisseur|muscle qui plie une articulation.
extenseurs?|Extenseur|muscle qui déplie une articulation.
faisceaux|Faisceau|paquet de fibres serrées.
fibres?|Fibre|cellule très longue et fine d’un muscle.|muscles
ATP|ATP|petite molécule qui donne de l’énergie à la cellule.
myosine|Myosine et actine|les deux filaments du muscle : le premier tire sur le second.
atriums?|Atrium|petite cavité du cœur, qui reçoit le sang.
ventricules?|Ventricule|grande cavité du cœur, qui pousse le sang.|organes
valves?|Valve|porte qui ne s’ouvre que dans un sens.
artères?|Artère|vaisseau qui part du cœur.
veines?|Veine|vaisseau qui ramène le sang au cœur.
irriguée?s?|Irrigué|nourri par des vaisseaux sanguins.
débit|Débit|quantité de sang qui passe en une minute.
alvéoles?|Alvéole|minuscule sac d’air, au bout des bronches.
enzymes?|Enzyme|molécule qui en découpe ou en transforme une autre.
bile|Bile|liquide jaune-vert qui aide à digérer les graisses.
nutriments?|Nutriment|petite molécule utile, tirée des aliments.
lymphe|Lymphe|liquide clair qui rejoint le sang par ses propres vaisseaux.
amidon|Amidon|gros sucre du pain, du riz et des pommes de terre.
glucose|Glucose|petit sucre, carburant des cellules.
glandes?|Glande|organe qui fabrique une substance utile.
insuline|Insuline|hormone qui fait baisser le sucre du sang.
hormones?|Hormone|message chimique qui voyage dans le sang.
calices|Calice|petit entonnoir du rein, qui recueille l’urine.
cholestérol|Cholestérol|graisse transportée par le sang.
ADN|ADN|longue molécule qui porte les plans du corps.
chromosomes?|Chromosome|paquet d’ADN enroulé sur lui-même.
protéines?|Protéine|grosse molécule qui construit la cellule ou la fait fonctionner.
acides aminés|Acide aminé|maillon d’une protéine.
macrophages?|Macrophage|grosse cellule qui avale les microbes.
neutrophiles?|Neutrophile|globule blanc qui avale les bactéries.
lymphocytes?|Lymphocyte|globule blanc qui reconnaît un microbe précis.
plaquettes?|Plaquette|petit fragment du sang, qui bouche les fuites.
fibrine|Fibrine|fils qui solidifient le caillot.
anticorps|Anticorps|molécule qui s’accroche à un microbe précis.
muqueuse|Muqueuse|couche humide qui tapisse un organe creux.
follicule|Follicule|petite poche de l’ovaire, où grandit un ovocyte.
ovocyte|Ovocyte|cellule reproductrice de la femme.
progestérone|Progestérone|hormone qui garde la muqueuse prête.|organes
blastocyste|Blastocyste|embryon de cinq jours environ, en forme de boule creuse.
matrice|Matrice|matière que les cellules fabriquent autour d’elles.
rétine|Rétine|fond de l’œil, sensible à la lumière.
pupille|Pupille|rond noir au centre de l’œil, par où entre la lumière.
cristallin|Cristallin|lentille de l’œil.
cochlée|Cochlée|partie de l’oreille qui capte les sons, en colimaçon.`
const L = T.trim().split('\n').map((l) => { const [m, nom, def, g] = l.split('|'), x = m.replace('?s?', '?s?'); return { re: new RegExp(`(?<!\\p{L})(?:${x})(?!\\p{L})`, m === 'ADN' || m === 'ATP' ? 'u' : 'iu'), nom, def, g: g?.split(' ') } })
/** À passer étape après étape : rend au plus deux définitions, chacune une seule fois par cours. */
export function lexique(groupe: GroupeVisite) { const vus = new Set<string>(); return (nom: string, texte: string, dits: string[] = []): [string, string][] => { const o: [string, string][] = []; for (const x of L) { if (vus.has(x.nom) || (x.g && !x.g.includes(groupe))) continue; if (x.re.test(nom) || dits.includes(x.nom)) { if (texte) vus.add(x.nom); continue } if (o.length < 2 && x.re.test(texte)) { vus.add(x.nom); o.push([x.nom, x.def]) } } return o } }
