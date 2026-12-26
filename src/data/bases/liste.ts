/** Les bases : les premières notions d'anatomie et de physiologie, rangées dans l'ordre où l'on gagne à les lire. */
import type { TypeLien } from '@/data/apprendre/parcours'
export type Partie = 'corps' | 'tissus' | 'organes' | 'equilibre' | 'sens'
export interface Base { id: string; partie: Partie; titre: string; question: string; /** pour aller plus loin */ liens: `${TypeLien}:${string}`[]; /** mots que l'on peut chercher */ mots: string; /** références propres à la leçon, en plus de celles de ses animations */ sources: string[]; /** étape qui sert d'image */ image: number }
export const PARTIES: { id: Partie; nom: string; texte: string }[] = [
  { id: 'corps', nom: 'Se repérer dans le corps', texte: 'Les mots, les directions et les grands étages du corps.' },
  { id: 'tissus', nom: 'Les quatre tissus', texte: 'Tout le corps est fait avec quatre matériaux seulement.' },
  { id: 'organes', nom: 'De quoi c’est fait', texte: 'On ouvre un muscle, un os, la peau et chaque grand organe.' },
  { id: 'equilibre', nom: 'Garder l’équilibre', texte: 'Comment le corps reste stable quand tout change autour.' },
  { id: 'sens', nom: 'Sentir le monde', texte: 'L’œil, l’oreille, le nez, la langue et la peau, de l’intérieur.' },
]
const P: Record<string, Partie> = { c: 'corps', t: 'tissus', o: 'organes', q: 'equilibre', s: 'sens' }
/** identifiant | partie | titre | question | liens | mots | sources | étape de l'image */
export const BASES: Base[] = `
anatomie-physiologie|c|Anatomie et physiologie|Comment c’est fait, comment ça marche ?|v:squelette f:coeur|définition histologie pathologie structure fonction macroscopique microscopique|cellule homeostasie|1
se-reperer|c|Position et directions|Comment dire où se trouve une chose dans le corps ?|v:squelette q:squelette|position anatomique de référence crânial caudal ventral dorsal antérieur postérieur proximal distal latéral médial médian supérieur inférieur superficiel profond droite gauche|nomenclature|2
plans-coupe|c|Les plans de coupe|Comment regarder à l’intérieur du corps ?|v:cerveau|plan sagittal frontal coronal transversal axial médian scanner irm imagerie coupe|nomenclature|1
cavites|c|Les cavités du corps|Où sont rangés les organes ?|v:organes f:sereuses f:respiration|cavité thoracique abdominale pelvienne crânienne canal vertébral diaphragme plèvre péritoine péricarde séreuse|peritoine nomenclature|3
niveaux|c|De la cellule au corps entier|De quoi un organe est-il fait ?|v:cellule f:division|niveaux organisation molécule atome cellule tissu organe système appareil organisme|cellule|5
systemes|c|Les onze systèmes|Qui fait quoi dans le corps ?|v:squelette v:muscles v:organes f:effort|appareil système musculaire osseux nerveux endocrinien circulatoire respiratoire digestif urinaire lymphatique tégumentaire reproducteur|osAnatomie histoMuscle snc hormones lymphe peau2|5
os-formes|c|Les os et leurs formes|Comment ranger 206 os ?|v:squelette v:colonne v:main v:pied r:crane|os long court plat irrégulier sésamoïde squelette axial appendiculaire vertèbres cervicales dorsales thoraciques lombaires atlas axis trou de conjugaison foramen|osAnatomie colonne|1
quatre-tissus|t|Les quatre tissus|Avec quoi tout le corps est-il fait ?||tissu épithélial conjonctif musculaire nerveux histologie|epitheliale conjonctif histoMuscle neurone|4
epithelium|t|Le tissu épithélial|Qu’est-ce qui couvre et tapisse le corps ?|f:peau f:absorption|épithélium revêtement pavimenteux cubique cylindrique prismatique simple stratifié pseudostratifié transition urothélium membrane basale|epitheliale|8
glandes|t|Les glandes|D’où viennent la sueur et les hormones ?|v:hormones f:salive f:glycemie|épithélium glandulaire exocrine endocrine gobelet caliciforme sécrétion hormone sueur salive|exocrine hormones|2
trois-muscles|t|Le tissu musculaire|Pourquoi y a-t-il trois sortes de muscles ?|v:biceps-interieur f:contraction f:hypertrophie|muscle strié squelettique cardiaque lisse myocarde fibre volontaire involontaire disque intercalaire|histoMuscle|10
tissu-nerveux|t|Les neurones|Comment une cellule porte-t-elle un message ?|v:cerveau f:influx f:synapse|neurone dendrite axone synapse myéline noeud de ranvier bouton synaptique multipolaire bipolaire ganglion spinal sensitif moteur|neurone axone azevedo|1
glie|t|Les cellules gliales|Qui prend soin des neurones ?|b:sclerose-en-plaques f:lcs|astrocyte oligodendrocyte microglie macroglie schwann épendyme névroglie glie myéline|glie azevedo|1
systeme-nerveux|t|Central et périphérique|Comment le système nerveux est-il organisé ?|v:cerveau v:nerfs-bras f:commande-motrice f:voie-sensitive f:reflexe|snc snp système nerveux central périphérique autonome végétatif sympathique parasympathique moelle encéphale nerf crânien spinal ganglion méninges afférent efférent|snc vegetatif|1
conjonctif|t|Le tissu conjonctif|Qu’est-ce qui relie et soutient tout le reste ?|f:immunite b:entorse-cheville|collagène élastine fibroblaste macrophage mastocyte substance fondamentale matrice extracellulaire soutien remplissage nutrition défense|conjonctif|2
conjonctifs|t|Graisse, tendon, cartilage, os, sang|Pourquoi sont-ils de la même famille ?|f:os-vivant f:synovie f:coagulation|tissu adipeux adipocyte lâche dense tendon ligament cartilage hyalin élastique fibreux chondrocyte plasma sang|conjonctif chondrocyte plasma|1
fait-muscle|o|Un muscle de l’intérieur|Du muscle entier au petit moteur|v:biceps-interieur f:muscle f:contraction b:dechirure-musculaire|épimysium périmysium endomysium faisceau fibre myofibrille sarcomère tendon|histoMuscle fascia|3
fait-os|o|Un os de l’intérieur|Pourquoi est-il solide et léger ?|v:os-interieur f:os-vivant b:osteoporose|épiphyse diaphyse métaphyse périoste endoste os compact spongieux trabéculaire moelle rouge jaune canal médullaire ligne épiphysaire artère nourricière cartilage articulaire|osAnatomie os|1
fait-os-micro|o|L’os au microscope|Que voit-on dans l’os compact ?|v:os-interieur f:os-vivant f:fracture|ostéon système de havers canal volkmann lamelle ostéocyte ostéoblaste ostéoclaste fibres de sharpey|osAnatomie osteoblaste|2
fait-peau|o|La peau de l’intérieur|Que cache sa surface ?|v:peau f:peau b:brulure|épiderme derme hypoderme kératine mélanocyte glande sébacée sudoripare tégument|peau peau2 derme|2
fait-digestif|o|Œsophage, estomac, intestin|Pourquoi leur paroi est-elle différente ?|v:digerer f:digestion f:absorption b:ulcere|muqueuse sous-muqueuse musculeuse séreuse villosité microvillosité péristaltisme paroi tube digestif|estomac grele|9
fait-conduits|o|La trachée et la vessie|Rester ouvert, ou savoir gonfler ?|v:respirer v:uriner f:urine|trachée bronche cartilage cil mucus vessie urothélium détrusor paroi|miction|2
fait-coeur|o|La paroi du cœur|De quoi un cœur est-il fait ?|v:coeur f:electricite-coeur f:coronaires b:infarctus|endocarde myocarde épicarde péricarde endothélium coronaire|histoCoeur coronaire|2
fait-vaisseaux|o|Artère, veine, capillaire|Pourquoi trois sortes de tuyaux ?|v:vaisseaux f:capillaires f:retour-veineux b:varices|intima média adventice endothélium valvule paroi vaisseau|histoVaisseau arteres|3
fait-nerf|o|Un nerf de l’intérieur|Que contient ce câble ?|v:nerfs-bras f:influx b:canal-carpien|épinèvre périnèvre endonèvre axone schwann myéline sciatique|axone schwann|2
fait-cerveau|o|Le cerveau de l’intérieur|Gris dehors, blanc dedans : pourquoi ?|v:cerveau f:lcs b:avc-ischemique|substance grise blanche corps calleux gyrus sillon noyaux gris liquide cérébro-spinal encéphale thalamus moelle papillon|cortex substanceGrise moelleCoupe azevedo lcs|3
fait-foie|o|Le foie de l’intérieur|Comment travaille cette usine ?|f:bile f:glycemie b:cirrhose|lobule hépatocyte sinusoïde bile veine porte|foie foieAnat|2
fait-poumon|o|Le poumon de l’intérieur|Pourquoi l’oxygène passe-t-il si vite ?|v:respirer f:alveoles f:respiration b:asthme|alvéole bronche bronchiole plèvre surfactant lobe|poumon alveole|4
fait-rein|o|Le rein de l’intérieur|Comment un petit tube nettoie-t-il le sang ?|v:uriner f:nephron f:urine b:calcul-renal|néphron glomérule cortex pyramide bassinet tubule|rein|3
fait-ganglion|o|Un ganglion lymphatique|Que se passe-t-il quand il gonfle ?|v:defenses f:lymphe f:anticorps b:angine|noeud lymphatique lymphocyte anticorps rate thymus lymphe|ganglionLymphe lymphe|3
homeostasie|q|L’homéostasie|Comment le corps reste-t-il stable ?|f:temperature f:glycemie f:tension b:diabete-2|homéostasie équilibre rétrocontrôle température glycémie pression rythme cardiaque capteur effecteur|homeostasie|3
milieu-interieur|q|Le milieu intérieur|Dans quoi vivent nos cellules ?|f:capillaires f:lymphe|liquide interstitiel plasma lymphe claude bernard eau du corps œdème|liquides homeostasie|1
acide-base|q|L’équilibre acido-basique|Pourquoi le sang ne devient-il pas acide ?|f:nephron f:effort f:alveoles|ph acide base bicarbonate tampon acidose alcalose rein respiration|acideBase|3
sens-generaux|s|Sentir : partout et avec un organe|Combien avons-nous de sens ?|f:peau f:douleur f:voie-sensitive v:gout-odorat|sensation générale spécifique toucher pression chaud froid douleur proprioception nocicepteur mécanorécepteur stimulus récepteur|systemeSensitif mecanorecepteurs|4
oeil-interieur|s|L’œil de l’intérieur|Que traverse la lumière ?|v:oeil f:lumiere f:humeur-aqueuse b:myopie b:dmla|macula fovéa choroïde corps ciliaire sclère cornée iris cristallin rétine papille optique humeur aqueuse vitré chambre antérieure postérieure cône bâtonnet|oeilHisto retineHisto|1
oreille-interieur|s|L’oreille de l’intérieur|Comment un son devient-il un message ?|v:oreille f:son f:equilibre b:surdite-bruit b:otite|pavillon tympan marteau enclume étrier fenêtre ovale cochlée vestibule cellules ciliées trompe d’eustache oreille externe moyenne interne|osselets oreilleInterne|1
nez-langue|s|Le nez et la langue|Comment reconnaît-on un goût ?|v:gout-odorat f:gout f:odorat|papille filiforme fongiforme caliciforme foliée bourgeon pore du goût umami saveur cornet nerf olfactif chimiorécepteur épiglotte amygdale|langue odorat|3
`.trim().split('\n').map((l) => { const [id, p, titre, question, liens, mots, sources, image] = l.split('|'); return { id, partie: P[p], titre, question, liens: liens.split(' ').filter(Boolean) as Base['liens'], mots, sources: sources.split(' ').filter(Boolean), image: +image } })
export const baseDe = (id: string) => BASES.find((b) => b.id === id)
export const imageBase = (id: string) => `bases/${id}`
export const BASES_RECHERCHE = BASES.map((b) => ({ type: 'base' as const, id: `/bases/${b.id}`, nom: b.titre, categorie: 'Les bases', image: imageBase(b.id), syn: [b.question, ...b.mots.split(' '), b.mots] }))

