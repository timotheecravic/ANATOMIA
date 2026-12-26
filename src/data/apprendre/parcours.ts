/** Parcours par public : des cours, animations, mouvements et exercices rangés dans un ordre conseillé.
 *  Les niveaux scolaires sont des repères, pas une copie des programmes officiels.
 *  Lien : « v » cours, « f » animation de physiologie, « m » mouvement, « q » quiz par thème, « r » reconstruction, « b » blessure ou maladie, « a » leçon des bases. */
export type TypeLien = 'v' | 'f' | 'm' | 'q' | 'r' | 'b' | 'a'
export interface Programme { id: string; nom: string; desc: string; intro: string; niveau: 'essentiel' | 'lycee' | 'sup'; chapitres: { nom: string; liens: string }[] }
export const PROGRAMMES: Programme[] = [
  { id: 'college', nom: 'Collège', desc: 'Les grandes fonctions du corps, simplement', niveau: 'essentiel', intro: 'Bouger, respirer, manger, sentir, se défendre et transmettre la vie. Une idée par étape, avec des mots simples.', chapitres: [
    { nom: 'Les bases', liens: 'a:anatomie-physiologie a:niveaux a:systemes a:quatre-tissus' },
    { nom: 'Bouger', liens: 'v:squelette v:muscles f:commande-motrice m:coude-flexion f:effort' },
    { nom: 'Respirer et faire circuler le sang', liens: 'v:respirer f:alveoles v:coeur f:circulation' },
    { nom: 'Se nourrir et éliminer', liens: 'v:digerer f:digestion-chimique f:absorption f:microbiote v:uriner' },
    { nom: 'Percevoir et se préserver', liens: 'v:oeil v:oreille v:gout-odorat f:voie-sensitive f:sommeil b:surdite-bruit' },
    { nom: 'Se défendre', liens: 'f:microbes f:coagulation f:immunite f:vaccination f:antibiotiques' },
    { nom: 'Transmettre la vie', liens: 'f:puberte f:cycle-menstruel f:fecondation f:grossesse f:accouchement f:contraception' },
    { nom: 'Les gènes', liens: 'f:sexe-chromosomes f:groupes-sanguins f:meiose' },
    { nom: 'Vérifier', liens: 'q:squelette q:organes r:crane r:coeur' },
  ] },
  { id: 'lycee', nom: 'Lycée', desc: 'Effort, nerfs, hormones, cellules et immunité', niveau: 'lycee', intro: 'Du mouvement réflexe à la fabrication des protéines. Le texte des cours passe au niveau lycée : plus de mécanismes, plus de vocabulaire.', chapitres: [
    { nom: 'Les bases', liens: 'a:quatre-tissus a:tissu-nerveux a:fait-muscle a:homeostasie' },
    { nom: 'Le cœur et l’effort', liens: 'v:coeur f:coeur f:tension f:effort' },
    { nom: 'Le mouvement et ses commandes', liens: 'f:reflexe f:influx f:synapse f:commande-motrice v:cerveau' },
    { nom: 'Le muscle et son énergie', liens: 'v:biceps-interieur f:contraction f:energie-muscle f:glycemie' },
    { nom: 'Le cerveau et le stress', liens: 'f:stress f:recompense f:apprentissage f:sommeil v:hormones' },
    { nom: 'La cellule et les gènes', liens: 'v:cellule f:replication f:division f:meiose f:proteine f:mutation f:enzymes' },
    { nom: 'L’immunité', liens: 'v:defenses f:immunite f:anticorps f:vaccination f:epidemie f:antibiotiques' },
    { nom: 'Hormones et reproduction', liens: 'v:reproduction v:feminin f:sexe-chromosomes f:cycle-menstruel f:fecondation f:contraception' },
    { nom: 'Gènes, mode de vie et santé', liens: 'b:diabete-2 b:infarctus b:cancer b:mucoviscidose b:drepanocytose' },
    { nom: 'Vérifier', liens: 'q:muscles q:nerfs q:organes' },
  ] },
  { id: 'sante', nom: 'Études de santé', desc: 'Toute l’anatomie, région par région', niveau: 'sup', intro: 'Os, articulations, muscles, nerfs, viscères, puis physiologie. Au niveau supérieur, chaque structure donne ses attaches, ses nerfs et ses vaisseaux.', chapitres: [
    { nom: 'Les mots et les repères', liens: 'a:anatomie-physiologie a:se-reperer a:plans-coupe a:cavites a:niveaux a:systemes' },
    { nom: 'Les tissus', liens: 'a:quatre-tissus a:epithelium a:glandes a:conjonctif a:conjonctifs a:trois-muscles a:tissu-nerveux a:glie' },
    { nom: 'Les os', liens: 'a:os-formes a:fait-os a:fait-os-micro v:tete-os v:colonne v:thorax-os v:bras-os v:main v:bassin v:jambe-os v:pied' },
    { nom: 'Les articulations', liens: 'v:epaule v:coude v:hanche v:genou v:cheville v:disque v:machoire' },
    { nom: 'Les muscles', liens: 'a:fait-muscle v:visage-muscles v:poitrine-epaule v:dos-muscles v:abdos v:bras-muscles v:avant-bras v:fessiers v:quadriceps v:ischios v:mollet' },
    { nom: 'Nerfs et sens', liens: 'a:systeme-nerveux a:fait-nerf a:fait-cerveau v:cerveau v:nerfs-bras v:nerfs-jambe v:oeil v:oreille v:gout-odorat' },
    { nom: 'Viscères et vaisseaux', liens: 'v:coeur v:vaisseaux v:respirer v:digerer v:uriner v:reproduction v:feminin v:hormones' },
    { nom: 'L’intérieur des organes', liens: 'a:fait-coeur a:fait-vaisseaux a:fait-poumon a:fait-digestif a:fait-foie a:fait-rein a:fait-ganglion a:fait-peau' },
    { nom: 'Physiologie', liens: 'a:homeostasie a:milieu-interieur a:acide-base f:electricite-coeur f:tension f:hemoglobine f:nephron f:glycemie f:coagulation f:anticorps f:atherosclerose f:os-vivant f:lcs' },
    { nom: 'Comprendre les maladies', liens: 'b:infarctus b:insuffisance-cardiaque b:avc-ischemique b:bpco b:asthme b:diabete-1 b:diabete-2 b:insuffisance-renale b:cirrhose b:sclerose-en-plaques b:parkinson b:cancer' },
    { nom: 'S’entraîner', liens: 'q:tout q:nerfs q:articulations r:poignet r:pied r:genou' },
  ] },
  { id: 'kine', nom: 'Kinés et rééducation', desc: 'Articulations, douleur et exercices à expliquer', niveau: 'sup', intro: 'Pour montrer à un patient ce qui bouge et ce qui travaille. Les exercices sont des exemples à comprendre, pas des prescriptions.', chapitres: [
    { nom: 'Les bases', liens: 'a:se-reperer a:plans-coupe a:os-formes a:conjonctifs a:fait-muscle a:fait-nerf' },
    { nom: 'L’épaule', liens: 'v:epaule v:poitrine-epaule b:coiffe b:capsulite b:luxation-epaule m:scapula-mouvements m:pendule m:glisse-mur m:rotation-externe-elastique m:scaption' },
    { nom: 'Le coude et la main', liens: 'v:coude v:main b:coude-tennis b:canal-carpien b:poignet-casse m:pronation m:main-fermeture m:excentrique-poignet' },
    { nom: 'Le cou et le dos', liens: 'v:colonne v:disque v:dos-muscles f:disque b:lombalgie b:sciatique b:nevralgie-cervicale m:rentre-menton m:chat-vache m:bird-dog m:dead-bug' },
    { nom: 'La hanche et le genou', liens: 'v:hanche v:genou v:fessiers b:ligament-croise b:menisque b:arthrose b:syndrome-rotulien m:pont-fessier m:coquillage m:extension-terminale m:squat' },
    { nom: 'La cheville et le pied', liens: 'v:cheville v:pied v:mollet b:entorse-cheville b:tendinopathie b:rupture-achille b:aponevrosite m:excentrique-mollet m:equilibre-une-jambe m:marche' },
    { nom: 'Comprendre', liens: 'f:douleur f:reflexe f:synovie f:fracture v:os-interieur f:retour-veineux' },
    { nom: 'Vérifier', liens: 'q:articulations q:muscles r:genou' },
  ] },
  { id: 'sport', nom: 'Sport et coaching', desc: 'Les muscles de chaque exercice, et l’effort', niveau: 'lycee', intro: 'Quels muscles travaillent, lesquels stabilisent, et ce qui se passe dans le corps pendant et après l’effort.', chapitres: [
    { nom: 'Les bases', liens: 'a:se-reperer a:trois-muscles a:fait-muscle a:conjonctifs' },
    { nom: 'Pousser', liens: 'v:poitrine-epaule m:pompes m:developpe-couche m:developpe-militaire m:dips' },
    { nom: 'Tirer', liens: 'v:dos-muscles v:bras-muscles m:tractions m:rowing m:face-pull m:curl-biceps' },
    { nom: 'Les jambes', liens: 'v:quadriceps v:ischios v:fessiers m:squat m:souleve-de-terre m:hip-thrust m:nordic m:extension-mollets' },
    { nom: 'Le tronc', liens: 'v:abdos m:gainage m:gainage-lateral m:dead-bug m:rotation-russe' },
    { nom: 'Comprendre l’effort', liens: 'v:biceps-interieur f:effort f:energie-muscle f:hypertrophie f:glycemie f:tension' },
    { nom: 'Sauter, courir, lancer', liens: 'm:course m:saut m:reception-saut m:lancer m:frappe-ballon m:rameur' },
    { nom: 'Comprendre les blessures', liens: 'b:courbatures b:crampe b:dechirure-musculaire b:tendinopathie b:entorse-cheville b:periostite b:fracture-fatigue b:essuie-glace f:dopage' },
    { nom: 'S’étirer', liens: 'm:etirement-ischios m:etirement-quadriceps m:etirement-psoas m:etirement-pectoraux m:etirement-mollet' },
    { nom: 'Vérifier', liens: 'q:muscles' },
  ] },
]
export const liens = (p: Programme) => p.chapitres.flatMap((c) => c.liens.split(' '))
/** Nom de la marque gardée sur l'appareil quand un élément est terminé ou vu. */
export const marque = (lien: string) => { const [t, id] = lien.split(':') as [TypeLien, string]; return t === 'v' ? id : `${t}-${id}` }
export const fait = (lien: string, lecons: string[], parties: { theme: string }[]) => (lien.startsWith('q:') ? parties.some((x) => x.theme === lien.slice(2)) : lecons.includes(marque(lien)))
