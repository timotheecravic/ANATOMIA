/** De quoi est faite chaque pièce du modèle : ses tissus, en commençant par celui qui fait son métier, et la leçon qui l'ouvre.
 *  Première ligne qui convient : système @ motif sur l'identifiant (* : tous) @ leçon des bases | tissus | précision.
 *  Tissus : E épithélial, M musculaire, N nerveux, C conjonctif, suivi de ce que l'on y trouve. Aucun pourcentage : les proportions changent d'une personne et d'un endroit à l'autre. */
import type { Atlas } from '../atlas'
import { baseDe, type Base } from './liste'
import { TEINTE, type Tissu } from './tissus'
const T: Record<string, Tissu> = { E: 'epithelial', M: 'musculaire', N: 'nerveux', C: 'conjonctif' }
export interface Composition { lecon: Base; tissus: [Tissu, string][]; note?: string }
const R = `
muscles @ tarsus @ conjonctif | C une plaque de collagène serré, qui raidit la paupière | E de petites glandes grasses, qui protègent les larmes
muscles @ anal-sphincter @ fait-muscle | M un anneau de fibres rayées, que l’on commande | C les enveloppes des fibres | N les nerfs qui le commandent | E la paroi des capillaires
muscles @ diaphragm @ fait-muscle | M les fibres, sur tout le pourtour | C le large tendon du centre et les enveloppes | N le nerf phrénique et des capteurs d’étirement | E la paroi des capillaires
muscles @ * @ fait-muscle | M les fibres, qui font presque tout le volume | C les enveloppes et le tendon, qui transmettent la force | N les nerfs qui commandent, et les capteurs d’étirement | E la paroi des capillaires, qui apportent l’oxygène
tendons @ sheath @ conjonctifs | C un manchon doublé d’une membrane, qui fabrique un liquide glissant | N quelques fibres sensibles | E la paroi de petits vaisseaux | Le tendon coulisse dedans sans frotter.
tendons @ ligamenta-flava @ conjonctifs | C des fibres élastiques, très nombreuses ici, et du collagène | N quelques fibres sensibles | E la paroi de rares petits vaisseaux | Leur élasticité aide le dos à se redresser.
tendons @ membrane|retinac|arch|raphe @ conjonctifs | C une lame de collagène serré | N quelques fibres sensibles | E la paroi de petits vaisseaux
tendons @ tendon|achill|calcaneal-tend @ conjonctifs | C des faisceaux de collagène, serrés dans le sens de la traction | N des capteurs de tension | E la paroi de rares petits vaisseaux | Peu de vaisseaux : il guérit lentement.
tendons @ * @ conjonctifs | C des faisceaux de collagène, serrés et presque parallèles | N des capteurs de position et de douleur | E la paroi de rares petits vaisseaux | Peu de vaisseaux : il guérit lentement.
articulations @ triradiate @ fait-os | C du cartilage de croissance, qui devient de l’os à la fin de l’adolescence
articulations @ endplate @ conjonctifs | C une fine plaque de cartilage | Sans vaisseau chez l’adulte : l’os voisin la nourrit, et elle nourrit le disque.
articulations @ articular-cartilage @ conjonctifs | C du cartilage lisse : des cellules isolées dans une matière ferme et pleine d’eau | Ni vaisseau ni nerf : le liquide de l’articulation le nourrit.
articulations @ nucleus-pulposus @ conjonctifs | C un gel très riche en eau, avec quelques cellules | Ni vaisseau ni nerf, normalement : il se nourrit à travers les plaques voisines.
articulations @ intervertebral @ conjonctifs | C des anneaux de collagène et de cartilage, autour d’un gel | N des fibres nerveuses, dans les anneaux du bord | E la paroi de petits vaisseaux, au bord seulement | Presque sans vaisseau : il cicatrise mal.
articulations @ menisc|labrum|articular-disc|interpubic|symphysis @ conjonctifs | C du cartilage renforcé par beaucoup de collagène | N des fibres nerveuses, surtout au bord | E la paroi de petits vaisseaux, surtout au bord | Le bord, mieux irrigué, cicatrise mieux que le centre.
articulations @ fat-pad @ conjonctifs | C un coussin de graisse | N de nombreuses fibres, sensibles à la douleur | E la paroi des capillaires
articulations @ bursa @ conjonctifs | C une petite poche à paroi fine, avec un film de liquide | N quelques fibres sensibles | E la paroi de petits vaisseaux | Elle évite qu’un tendon ou la peau frotte sur l’os.
articulations @ * @ conjonctifs | C une enveloppe de collagène, doublée d’une membrane qui fabrique le liquide | N des capteurs de position et de douleur | E la paroi des capillaires
squelette @ molar|canine|incisor @ quatre-tissus | C la dentine, dure, et la pulpe, molle et vivante | N le nerf de la pulpe, sensible au froid et à la douleur | E la paroi des vaisseaux de la pulpe | L’émail, fabriqué par des cellules épithéliales, ne contient plus aucune cellule : il ne repousse pas.
squelette @ cartilage @ conjonctifs | C du cartilage souple, dans une enveloppe qui le nourrit | N quelques fibres, dans l’enveloppe | Le cartilage lui-même n’a ni vaisseau ni nerf.
squelette @ sinus|cells-of @ fait-conduits | E une couche à cils, qui pousse le mucus vers le nez | C une fine couche collée à l’os | N des fibres sensibles | C’est un espace rempli d’air, creusé dans l’os.
squelette @ malleus|incus|stapes @ oreille-interieur | C de l’os très dense | E la fine muqueuse qui le recouvre | N quelques fibres, dans la muqueuse
squelette @ * @ fait-os | C l’os dur, la moelle et le périoste qui l’entoure | N des nerfs, surtout dans le périoste : un os peut faire mal | E la paroi des vaisseaux, qui entrent par de petits trous | Aucune fibre musculaire : les muscles s’accrochent dessus.
coeur @ leaflet @ fait-coeur | C une lame de collagène et de fibres élastiques | E l’endothélium, très lisse, sur les deux faces | Presque sans vaisseau : le sang qui passe la nourrit.
coeur @ papillary @ fait-coeur | M un petit pilier de muscle cardiaque | C les cordages, qui retiennent la valve | E l’endothélium qui le recouvre | N quelques fibres nerveuses
coeur @ * @ fait-coeur | M le myocarde, qui bat sans qu’on le commande | C l’armature des valves, l’épicarde et un peu de graisse | E l’endothélium, qui tapisse l’intérieur | N les nerfs qui accélèrent ou ralentissent le rythme
arteres @ aort|common-carotid|subclavian|brachiocephalic|pulmonary-trunk|common-iliac-artery @ fait-vaisseaux | C des lames élastiques très nombreuses, et l’enveloppe externe | M du muscle lisse, entre les lames | E l’endothélium, lisse, côté sang | N des nerfs dans la paroi | Très élastique : elle amortit chaque battement.
arteres @ * @ fait-vaisseaux | M une couche épaisse de muscle lisse, qui règle le diamètre | C des fibres élastiques et l’enveloppe externe | E l’endothélium, lisse, côté sang | N les nerfs qui serrent ou relâchent le muscle
veines @ ^(?!coronary|cardiac).*sinus(es)?$|basilar-venous @ fait-vaisseaux | C la dure-mère, épaisse, qui forme la paroi | E l’endothélium, lisse, côté sang | N des fibres sensibles, dans la dure-mère | Ni muscle ni valvule : ce canal reste ouvert.
veines @ * @ fait-vaisseaux | C l’enveloppe externe, la couche la plus épaisse | M une fine couche de muscle lisse | E l’endothélium, lisse, côté sang | N quelques nerfs dans la paroi
snc @ choroid-plexus @ glie | E une couche de cellules en cube, qui fabrique le liquide du cerveau | C un cœur fin, plein de capillaires | N quelques fibres nerveuses
snc @ dura|falx|tentorium @ conjonctif | C une lame de collagène très résistante | N des fibres de la douleur | E la paroi des vaisseaux | Le cerveau ne sent pas la douleur ; cette enveloppe, si.
snc @ ventricle|canal|aqueduct @ glie | N une couche de cellules gliales à cils, l’épendyme | C’est un espace, rempli de liquide cérébro-spinal.
snc @ ^(medulla-oblongata|midbrain|pons|interpeduncular-fossa)$ @ fait-cerveau | N des paquets d’axones et, entre eux, des noyaux de substance grise | E la paroi des capillaires, très étanche | C presque rien : le tour des vaisseaux et les méninges
snc @ ^(?!nucle).*(chiasm|tract|fasciculus|white-matter|callosum|commissure|peduncle|fornix|pyramid-of|stria|septum-pellucidum) @ fait-cerveau | N des axones, le plus souvent dans leur gaine de myéline, et des cellules gliales | E la paroi des capillaires, très étanche | C presque rien : le tour des vaisseaux et les méninges | C’est surtout de la substance blanche.
snc @ nucle|horn|substance|collicul|thalam|pallidus|putamen|amygd|habenula|body|^hippocamp|olive|reticular @ fait-cerveau | N des corps de neurones, leurs branches et des cellules gliales | E la paroi des capillaires, très étanche | C presque rien : le tour des vaisseaux | C’est de la substance grise.
snc @ * @ fait-cerveau | N un ruban de substance grise en surface, de la substance blanche dessous | E la paroi des capillaires, très étanche | C presque rien : le tour des vaisseaux et les méninges
nerfs @ ganglion|ganglia @ fait-nerf | N des corps de neurones, entourés de petites cellules de soutien | C une capsule et de fines cloisons | E la paroi des capillaires
nerfs @ * @ fait-nerf | N des axones et les cellules de Schwann qui les entourent | C trois emballages : autour du nerf, des paquets et de chaque fil | E la paroi des petits vaisseaux du nerf
sens @ cornea @ oeil-interieur | C des lames de collagène, si bien rangées que la lumière passe | E plusieurs couches de cellules devant, une seule derrière | N de très nombreuses fibres sensibles | Aucun vaisseau : l’air, les larmes et le liquide de l’œil la nourrissent.
sens @ sclera @ oeil-interieur | C du collagène serré, opaque et solide | N quelques fibres sensibles | E la paroi de rares vaisseaux
sens @ ^iris @ oeil-interieur | C une trame légère, avec les pigments de la couleur des yeux | M deux petits muscles lisses, qui ouvrent et ferment la pupille | E une couche très pigmentée, à l’arrière | N les nerfs automatiques de la pupille
sens @ ^lens @ oeil-interieur | E de longues cellules transparentes, dans une capsule | Ni vaisseau ni nerf : le liquide de l’œil le nourrit.
sens @ vitreous @ oeil-interieur | C un gel : surtout de l’eau, un peu de collagène, très peu de cellules | Transparent, sans vaisseau chez l’adulte.
sens @ anterior-chamber @ oeil-interieur | E une couche de cellules plates, derrière la cornée | C’est un espace, rempli d’un liquide clair.
sens @ anterior-segment @ oeil-interieur | C la cornée et l’avant de la sclère | M les petits muscles de la pupille et de la mise au point | E les surfaces de la cornée et le cristallin | N des fibres sensibles et automatiques
sens @ posterior-segment @ oeil-interieur | C la sclère, la choroïde pleine de vaisseaux et le corps vitré | N la rétine | E la couche pigmentée, derrière la rétine
sens @ retina @ oeil-interieur | N trois étages de neurones, dont les cônes et les bâtonnets | E une couche pigmentée, juste derrière
sens @ zonul|suspensory @ oeil-interieur | C de fines fibres, qui tiennent en place
sens @ gland @ glandes | E des cellules qui fabriquent les larmes, et leurs canaux | C des cloisons, avec des cellules de défense | N les nerfs qui commandent les larmes
sens @ lacrimal|nasolacrimal @ epithelium | E la couche qui tapisse le conduit | C la paroi qui le soutient | N quelques fibres sensibles
sens @ auditory-tube @ oreille-interieur | E une couche à cils, qui évacue le mucus vers la gorge | C du cartilage et de l’os | N des fibres sensibles
sens @ tympanic @ oreille-interieur | C au milieu, des fibres de collagène tendues | E une fine peau dehors, une muqueuse dedans | N des fibres très sensibles à la douleur
sens @ * @ oreille-interieur | E des cellules à cils, qui transforment un mouvement en signal | N les fibres qui partent vers le cerveau | C de fines membranes, dans un os très dur
respiratoire @ epiglottis @ fait-conduits | C une lame de cartilage élastique | E la couche qui la recouvre | N des fibres très sensibles, qui font tousser
respiratoire @ bronchiol @ fait-poumon | M un anneau de muscle lisse, qui règle le passage de l’air | E une couche à cils, de plus en plus basse | C des fibres élastiques, sans cartilage | N les nerfs qui serrent ou relâchent le muscle
respiratoire @ trachea @ fait-conduits | C des anneaux de cartilage et des fibres élastiques | E une couche à cils et à mucus, qui nettoie l’air | M du muscle lisse, à l’arrière des anneaux | N des nerfs, dont ceux de la toux
respiratoire @ bronch @ fait-conduits | C des plaques de cartilage et des fibres élastiques | E une couche à cils et à mucus, qui nettoie l’air | M du muscle lisse, qui règle le diamètre | N des nerfs, dont ceux de la toux
respiratoire @ pleura @ cavites | E une couche de cellules plates, toujours mouillée | C un support fin et élastique | N des fibres de la douleur, côté côtes seulement
respiratoire @ nasal @ nez-langue | E une couche à cils et à mucus | C un support plein de vaisseaux, qui réchauffe l’air | N tout en haut, les neurones de l’odorat
respiratoire @ * @ fait-poumon | E la paroi des alvéoles, très mince, où passe l’oxygène | C des fibres élastiques, qui ramènent le poumon à sa taille | M du muscle lisse, autour des bronches et des vaisseaux | N les nerfs des bronches
digestif @ liver @ fait-foie | E les hépatocytes, qui font presque tout le foie | C une capsule et de fines cloisons | N quelques nerfs | Les vaisseaux y sont si nombreux qu’il contient beaucoup de sang.
digestif @ ^pancreas$ @ glandes | E des cellules à enzymes et des îlots à hormones | C de fines cloisons | N les nerfs qui règlent la sécrétion
digestif @ (parotid|submandibular|sublingual)-gland @ glandes | E des cellules qui fabriquent la salive, et leurs canaux | C des cloisons et un peu de graisse | N les nerfs qui commandent la salive
digestif @ bile-duct|pancreatic-duct @ epithelium | E la couche qui tapisse le conduit | C la paroi qui le soutient | M un peu de muscle lisse, surtout près de la sortie | N quelques nerfs
digestif @ duct$ @ epithelium | E la couche qui tapisse le conduit | C la paroi qui le soutient | N quelques nerfs
digestif @ gallbladder @ fait-digestif | E une couche de cellules hautes, qui concentre la bile | M du muscle lisse, qui la chasse | C un support et une enveloppe | N les nerfs de la paroi
digestif @ oesophagus @ fait-digestif | M deux couches, rayées en haut et lisses en bas | E plusieurs couches de cellules plates, qui résistent au frottement | C un support souple, avec les vaisseaux | N un réseau de neurones, dans la paroi
digestif @ mucosa-of-stomach @ fait-digestif | E une couche creusée de glandes, qui fabrique acide, enzymes et mucus | C un support plein de capillaires | M une très fine couche de muscle lisse | N des fibres nerveuses
digestif @ stomach @ fait-digestif | M trois couches de muscle lisse, qui pétrissent | E une couche creusée de glandes, qui fabrique acide, enzymes et mucus | C un support avec les vaisseaux | N un réseau de neurones, dans la paroi
digestif @ duodenum|jejunum|ileum @ fait-digestif | E des villosités couvertes de cellules hautes, qui absorbent | M deux couches de muscle lisse | C un support plein de capillaires | N un réseau de neurones, dans la paroi
digestif @ free-taenia|omental-taenia|mesocolic-taenia @ trois-muscles | M une bande de muscle lisse, qui fronce le côlon | C de fines enveloppes | N le réseau de neurones de la paroi
digestif @ omentum|meso @ cavites | C de la graisse, des vaisseaux et des ganglions | E une couche de cellules plates et mouillées, sur chaque face | N les nerfs qui vont vers l’intestin
digestif @ appendix @ fait-digestif | C un support rempli de cellules de défense | E une couche riche en cellules à mucus | M deux fines couches de muscle lisse | N un réseau de neurones, dans la paroi
digestif @ colon$|caecum|rectum @ fait-digestif | M deux couches de muscle lisse, l’une en trois bandes sur le côlon | E une couche riche en cellules à mucus, qui récupère l’eau | C un support avec vaisseaux et cellules de défense | N un réseau de neurones, dans la paroi
digestif @ gingiva @ epithelium | E plusieurs couches, solides, qui résistent à la mastication | C du collagène serré, accroché à l’os et à la dent | N des fibres sensibles
digestif @ papillae @ nez-langue | E plusieurs couches, avec les bourgeons du goût | C un petit pilier plein de capillaires | N les fibres du goût et du toucher
digestif @ tongue @ nez-langue | M des fibres rayées croisées dans tous les sens | E une surface couverte de papilles | N les nerfs du goût, du toucher et du mouvement | C un support, avec de petites glandes
digestif @ palate @ fait-muscle | M de petits muscles rayés, qui se lèvent quand on avale | E plusieurs couches côté bouche, des cils côté nez | C un support, avec de nombreuses glandes | N des fibres très sensibles
digestif @ * @ fait-digestif | M des muscles rayés, qui serrent quand on avale | E la muqueuse qui le tapisse | C un support, avec des cellules de défense | N des fibres sensibles, au départ du réflexe d’avaler
urinaire @ kidney|renal-(columns|papillae|pyramids) @ fait-rein | E la paroi des petits tubes, qui filtre et qui trie | C une capsule et un support très fin | N les nerfs des vaisseaux | Un réseau de capillaires entoure chaque tube.
urinaire @ bladder @ fait-conduits | M un muscle lisse épais, qui se serre pour vider | E plusieurs couches de cellules, qui s’étirent sans fuir | C un support élastique | N les capteurs de remplissage et les nerfs qui commandent
urinaire @ urethra @ epithelium | E la couche qui tapisse le conduit | M du muscle lisse, et un anneau rayé que l’on commande | C un support, avec de petites glandes | N des fibres sensibles
urinaire @ * @ fait-conduits | M du muscle lisse, qui pousse l’urine | E plusieurs couches de cellules, qui s’étirent sans fuir | C un support élastique | N des fibres de la douleur
genital @ corpus|glans @ conjonctif | C une trame solide et élastique, creusée d’espaces | M du muscle lisse, qui se relâche pour laisser entrer le sang | E la paroi lisse de ces espaces | N de nombreuses fibres sensibles et automatiques
genital @ testis @ epithelium | E la paroi des petits tubes, où naissent les spermatozoïdes | C une capsule solide et les cellules à testostérone | N quelques nerfs
genital @ ductus|ejaculatory @ epithelium | M un muscle lisse épais, qui propulse | E la couche qui tapisse le conduit | C une enveloppe | N les nerfs qui commandent le muscle
genital @ epididymis @ epithelium | E la paroi d’un très long tube pelotonné | M une fine couche de muscle lisse | C un support | N quelques nerfs
genital @ * @ glandes | E des glandes, qui fabriquent une partie du sperme | M du muscle lisse, qui les vide | C une trame et une enveloppe | N les nerfs qui commandent le muscle
endocrinien @ neurohypophysis @ tissu-nerveux | N des axones venus de l’hypothalamus, et des cellules gliales | E la paroi des capillaires, où passent les hormones | C un support très fin
endocrinien @ pineal @ tissu-nerveux | N des cellules nerveuses particulières, qui fabriquent la mélatonine | C une enveloppe et de fines cloisons | E la paroi des capillaires
endocrinien @ suprarenal @ glandes | E l’écorce, qui fabrique le cortisol et d’autres hormones | N le centre, né des mêmes cellules que les nerfs, qui libère l’adrénaline | C une capsule
endocrinien @ * @ glandes | E les cellules qui fabriquent les hormones | C une capsule et de fines cloisons, pleines de capillaires | N les nerfs des vaisseaux
lymphatique @ thymus @ fait-ganglion | E un filet de cellules, qui trie les jeunes lymphocytes | C une capsule, puis de la graisse avec l’âge | N quelques nerfs | Rempli de lymphocytes pendant l’enfance.
lymphatique @ tonsil @ fait-ganglion | C un support rempli de lymphocytes | E plusieurs couches de cellules, creusées de petits trous | N des fibres sensibles
lymphatique @ spleen @ fait-ganglion | C un filet de fibres fines, rempli de sang et de cellules de défense | E la paroi de vaisseaux larges et percés | N les nerfs des vaisseaux
lymphatique @ * @ fait-ganglion | C une capsule et un filet de fibres fines, rempli de lymphocytes | E la paroi des vaisseaux | N quelques nerfs
cavites @ articular @ cavites | C la membrane qui fabrique le liquide, et le cartilage | C’est un espace très mince, avec un film de liquide.
cavites @ pericardium @ cavites | C un sac solide de collagène | E une couche de cellules plates, toujours mouillée | N des fibres de la douleur
cavites @ peritoneum @ cavites | E une couche de cellules plates, toujours mouillée | C un support de collagène | N des fibres de la douleur, côté paroi
cavites @ cranial|vertebral @ cavites | C l’os de la paroi et la dure-mère | N les fibres sensibles de la dure-mère | C’est un espace : il contient le cerveau ou la moelle épinière.
cavites @ * @ cavites | E une couche lisse et mouillée, sur la paroi et autour des organes | M les muscles de la paroi | C les os et les fascias de la paroi | C’est un espace : ce qui compte, c’est ce qu’il contient.
peau @ hair|eyelash @ fait-peau | E des cellules mortes, empilées et pleines de kératine | C l’enveloppe et la racine nourricière du poil, dans le derme | N des fibres qui sentent quand le poil bouge | M un très petit muscle, qui peut le dresser
peau @ nail @ fait-peau | E des cellules mortes, tassées et pleines de kératine | C dessous, un derme plein de capillaires | N dessous, des fibres très sensibles
peau @ lobule @ fait-peau | C du derme et de la graisse, sans cartilage | E l’épiderme, à plusieurs couches | N des fibres sensibles
peau @ helix|tragus|conch|antihel|auricle$|scapha|scaphae|triangular-fossa|eminentia-fossae|intertragic|auricular-tubercle @ fait-peau | C une lame de cartilage élastique et le derme | E l’épiderme, à plusieurs couches | N des fibres sensibles
peau @ * @ fait-peau | E l’épiderme, à plusieurs couches, les glandes et les poils | C le derme, solide et élastique | N les capteurs du toucher, de la chaleur et de la douleur | M les petits muscles des poils
graisse @ dermis @ fait-peau | C du collagène et des fibres élastiques | N les capteurs du toucher, de la chaleur et de la douleur | E la paroi des vaisseaux, les glandes et les racines des poils | M les petits muscles des poils
graisse @ * @ fait-peau | C des cellules pleines de graisse, entre de fines cloisons | N des capteurs de pression | E la paroi des capillaires
fascias @ aponeuro|tract @ conjonctif | C une lame très solide de collagène serré | N des capteurs de tension et de douleur | E la paroi de petits vaisseaux
fascias @ * @ conjonctif | C une enveloppe de collagène, solide et glissante | N des capteurs de tension et de douleur | E la paroi de petits vaisseaux
`.trim().split('\n').map((l) => { const [tete, ...p] = l.split(' | '), [sys, motif, lecon] = tete.split(' @ '), t = p.filter((x) => /^[EMNC] /.test(x)), n = p.find((x) => !/^[EMNC] /.test(x)); return { sys, motif: motif === '*' ? null : new RegExp(motif), lecon, tissus: t.map((x): [Tissu, string] => [T[x[0]], x.slice(2)]), note: n } })
export const REGLES = R
export function compositionDe(systeme: string, concept: string): Composition | null { const r = R.find((x) => x.sys === systeme && (!x.motif || x.motif.test(concept))), lecon = r && baseDe(r.lecon); return r && lecon ? { lecon, tissus: r.tissus, note: r.note } : null }
/** Premier tissu de chaque structure du modèle. */
export function tissusDuCorps(a: Atlas): Map<number, Tissu> { const m = new Map<number, Tissu>(); for (const c of a.concepts) for (const s of c.sids) { const sy = a.systemes[a.structures[s].sys].id, k = compositionDe(sy, c.id)?.tissus[0][0]; if (k) m.set(s, k) } return m }
export const teintesDuCorps = (a: Atlas) => new Map([...tissusDuCorps(a)].map(([s, t]) => [s, TEINTE[t]]))
