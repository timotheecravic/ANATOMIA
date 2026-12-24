/** Liste légère des processus : cartes, recherche et navigation, sans charger les animations. */
export const CATS = [['circulation', 'Cœur et circulation'], ['respiration', 'Respiration'], ['fluides', 'Flux et fluides'], ['digestion', 'Digestion'], ['rein', 'Reins et urine'], ['nerveux', 'Système nerveux'], ['sens', 'Sens'], ['locomoteur', 'Muscles et os'], ['cellule', 'Cellule et énergie'], ['hormones', 'Hormones et équilibre'], ['defense', 'Défenses et réparation'], ['reproduction', 'Reproduction']] as const
export type Cat = (typeof CATS)[number][0]
export interface Fiche { id: string; nom: string; cat: Cat; court: string; syn: string }
export const PROCESSUS: Fiche[] = ([
  ['circulation', 'Circulation du sang', 'circulation', 'Le trajet complet du sang, du cœur aux organes et retour', 'sang systémique pulmonaire artères veines grande petite circulation'],
  ['coeur', 'Battement du cœur', 'circulation', 'Remplissage, contraction, éjection et valves', 'cycle cardiaque systole diastole valves oreillettes atrium ventricules'],
  ['coronaires', 'Circulation coronaire', 'circulation', 'Le sang qui nourrit le muscle du cœur', 'coronaires sinus coronaire myocarde'],
  ['retour-veineux', 'Retour du sang des jambes', 'circulation', 'Comment le mollet aide le sang à remonter', 'retour veineux pompe musculaire valvules saphène mollet'],
  ['capillaires', 'Échanges dans un capillaire', 'circulation', 'Oxygène, nutriments et déchets entre le sang et les cellules', 'capillaire diffusion liquide interstitiel tissus globule rouge'],
  ['respiration', 'Respiration', 'respiration', 'Diaphragme, côtes, poumons et trajet de l’air', 'inspiration expiration diaphragme poumons air ventilation'],
  ['alveoles', 'Échanges dans une alvéole', 'respiration', 'L’oxygène entre dans le sang, le dioxyde de carbone en sort', 'alvéole hématose oxygène dioxyde de carbone gaz'],
  ['lymphe', 'Circulation de la lymphe', 'fluides', 'Le liquide des tissus filtré puis rendu au sang', 'lymphatique ganglions nœuds canal thoracique drainage'],
  ['lcs', 'Liquide cérébro-spinal', 'fluides', 'Le liquide qui entoure le cerveau et la moelle', 'liquide céphalo-rachidien lcr ventricules cérébraux moelle'],
  ['synovie', 'Liquide synovial', 'locomoteur', 'Comment l’articulation du genou se lubrifie', 'synovie lubrification cartilage genou articulation'],
  ['bile', 'Bile', 'fluides', 'Du foie à la vésicule, puis au duodénum', 'vésicule biliaire cholédoque foie graisses'],
  ['salive', 'Salive', 'fluides', 'Les glandes salivaires et leurs canaux', 'parotide submandibulaire sublinguale bouche glande'],
  ['sucs-digestifs', 'Sucs digestifs', 'fluides', 'Sécrétions de l’estomac, du pancréas et de l’intestin', 'suc gastrique pancréatique intestinal enzymes acide sécrétion'],
  ['humeur-aqueuse', 'Liquide de l’œil', 'fluides', 'L’humeur aqueuse nourrit l’avant de l’œil', 'humeur aqueuse pression œil iris corps vitré'],
  ['sereuses', 'Liquides pleural et péricardique', 'fluides', 'De fines pellicules qui laissent glisser les organes', 'plèvre péricarde glissement poumons cœur séreuse'],
  ['digestion', 'Trajet des aliments', 'digestion', 'De la bouche au rectum, étape par étape', 'digestion tube digestif estomac intestin côlon repas'],
  ['deglutition', 'Mâcher et avaler', 'digestion', 'Mastication, fermeture du larynx et passage dans l’œsophage', 'déglutition mastication épiglotte pharynx œsophage'],
  ['estomac', 'Brassage de l’estomac', 'digestion', 'Des ondes mélangent le repas et le vident peu à peu', 'estomac chyme antre pylore péristaltisme'],
  ['absorption', 'Absorption intestinale', 'digestion', 'Les nutriments traversent une villosité', 'villosité entérocyte intestin grêle nutriments chylifère'],
  ['urine', 'Formation et trajet de l’urine', 'rein', 'Du sang filtré dans le rein jusqu’à la vessie', 'rein uretère vessie miction calice bassinet'],
  ['nephron', 'Travail d’un néphron', 'rein', 'Filtrer, réabsorber, sécréter', 'néphron glomérule tubule anse de henle filtration réabsorption'],
  ['commande-motrice', 'Commander un mouvement', 'nerveux', 'Du cerveau au biceps', 'signal moteur cortex corticospinal volontaire nerf contraction'],
  ['voie-sensitive', 'Sentir un contact', 'nerveux', 'Du bout du doigt au cerveau', 'sensibilité toucher sensitif thalamus cortex'],
  ['reflexe', 'Réflexe rotulien', 'nerveux', 'Une réponse décidée par la moelle épinière', 'arc réflexe rotule quadriceps moelle étirement'],
  ['influx', 'Influx nerveux', 'nerveux', 'Le signal saute d’un nœud à l’autre de l’axone', 'potentiel d’action axone myéline nœud de Ranvier neurone'],
  ['synapse', 'Jonction nerf-muscle', 'nerveux', 'Le message chimique qui déclenche la contraction', 'synapse neuromusculaire acétylcholine plaque motrice'],
  ['contraction', 'Contraction d’un muscle', 'locomoteur', 'Actine et myosine glissent dans le sarcomère', 'sarcomère actine myosine calcium fibre musculaire'],
  ['muscle', 'Un muscle de l’intérieur', 'locomoteur', 'Enveloppes, faisceaux, fibres et myofibrilles', 'faisceau musculaire fascicule épimysium périmysium endomysium tissu conjonctif fibre myofibrille structure du muscle'],
  ['lumiere', 'Voir : lumière et mise au point', 'sens', 'Pupille, cristallin, rétine et nerf optique', 'vision œil accommodation pupille rétine cristallin'],
  ['son', 'Entendre un son', 'sens', 'Tympan, osselets et cochlée', 'audition oreille marteau enclume étrier cochlée'],
  ['gout', 'Le goût', 'sens', 'Papilles, bourgeons du goût et message nerveux', 'papille gustative bourgeon goût langue salive sucré salé acide amer umami'],
  ['peau', 'La peau en coupe', 'sens', 'Épiderme, derme, hypoderme : barrière, température et toucher', 'épiderme derme hypoderme tégument sueur transpiration poil toucher mélanine graisse sous-cutanée'],
  ['equilibre', 'Sens de l’équilibre', 'sens', 'Les canaux semi-circulaires détectent les rotations', 'vestibule canaux semi-circulaires vertige oreille interne'],
  ['energie-muscle', 'L’énergie du muscle', 'locomoteur', 'Trois systèmes fabriquent l’ATP, du sprint au marathon', 'atp phosphocréatine glycolyse aérobie anaérobie lactate mitochondrie filière énergétique endurance sprint métabolisme'],
  ['division', 'Division d’une cellule', 'cellule', 'La mitose, étape par étape', 'mitose chromosome chromatide prophase métaphase anaphase télophase cytocinèse adn cancer'],
  ['proteine', 'De l’ADN à la protéine', 'cellule', 'Transcription puis traduction d’un gène', 'adn arn messager gène ribosome transcription traduction codon acide aminé génétique noyau'],
  ['hemoglobine', 'Hémoglobine et oxygène', 'respiration', 'Comment le sang charge et libère l’oxygène', 'globule rouge hème fer saturation spo2 courbe de dissociation coopérativité'],
  ['immunite', 'Se défendre contre une infection', 'defense', 'Bactéries, macrophages et neutrophiles : l’inflammation', 'immunité innée inflammation phagocytose globules blancs leucocytes macrophage neutrophile cytokine plaie infection'],
  ['anticorps', 'Anticorps et mémoire', 'defense', 'Reconnaître un virus, le neutraliser, s’en souvenir', 'immunité adaptative lymphocyte vaccin vaccination virus antigène plasmocyte immunoglobuline mémoire'],
  ['coagulation', 'Arrêter un saignement', 'defense', 'Plaquettes, fibrine et réparation du vaisseau', 'coagulation hémostase plaquettes fibrine caillot thrombose cicatrisation plaie'],
  ['fracture', 'Réparation d’une fracture', 'locomoteur', 'Caillot, cal mou, cal dur, remodelage', 'fracture os cassé cal consolidation cicatrisation osseuse plâtre rééducation'],
  ['os-vivant', 'L’os se renouvelle', 'locomoteur', 'Des cellules creusent l’os, d’autres le reconstruisent', 'remodelage osseux ostéoclaste ostéoblaste ostéocyte calcium ostéoporose'],
  ['electricite-coeur', 'Électricité du cœur et ECG', 'circulation', 'Le signal qui commande le battement, et son tracé', 'électrocardiogramme ecg nœud sinusal his purkinje onde p qrs t rythme cardiaque pacemaker arythmie'],
  ['tension', 'Garder sa tension en se levant', 'circulation', 'Capteurs, bulbe et cœur : le baroréflexe', 'pression artérielle baroréflexe barorécepteur sinus carotidien hypotension orthostatique vertige système nerveux autonome sympathique vague'],
  ['effort', 'Le corps à l’effort', 'circulation', 'Cœur, souffle et répartition du sang pendant la course', 'exercice sport course débit cardiaque fréquence cardiaque endurance entraînement ventilation'],
  ['atherosclerose', 'Plaque dans une artère', 'circulation', 'Du cholestérol dans la paroi jusqu’au caillot', 'athérosclérose athérome cholestérol ldl plaque infarctus avc sténose prévention'],
  ['douleur', 'Du pied au cerveau : la douleur', 'nerveux', 'Réflexe de retrait, montée du signal, frein du cerveau', 'nociception nocicepteur mal piqûre réflexe de retrait spinothalamique thalamus douleur chronique kiné'],
  ['odorat', 'Sentir une odeur', 'sens', 'Des molécules dans le nez jusqu’au souvenir', 'olfaction nez bulbe olfactif nerf olfactif amygdale hippocampe parfum goût'],
  ['stress', 'La réaction au stress', 'hormones', 'Adrénaline en secondes, cortisol en minutes', 'cortisol adrénaline surrénale hypothalamus hypophyse acth crh sympathique peur anxiété axe hhs'],
  ['glycemie', 'Régler le sucre du sang', 'hormones', 'Insuline, glucagon, muscle et foie', 'glycémie glucose insuline glucagon diabète pancréas glycogène glut4 homéostasie'],
  ['hypertrophie', 'Comment un muscle grossit', 'locomoteur', 'De la charge à la fibre plus épaisse', 'hypertrophie musculation force entraînement protéines myofibrille cellule satellite récupération'],
  ['disque', 'Le disque entre deux vertèbres', 'locomoteur', 'Charge, flexion, repos et hernie', 'disque intervertébral hernie discale lombaire noyau pulpeux anneau fibreux sciatique mal de dos lombalgie'],
  ['spermatozoides', 'Le trajet des spermatozoïdes', 'reproduction', 'Du testicule à l’urètre', 'spermatogenèse testicule épididyme conduit déférent prostate vésicule séminale testostérone appareil reproducteur masculin puberté'],
  ['cycle-menstruel', 'Le cycle menstruel', 'reproduction', 'Ovaire, utérus et hormones, jour après jour', 'règles ovulation follicule corps jaune œstradiol progestérone lh fsh endomètre appareil reproducteur féminin puberté contraception'],
  ['fecondation', 'De la fécondation à la nidation', 'reproduction', 'La première semaine de l’embryon', 'ovocyte spermatozoïde embryon blastocyste morula trompe utérus grossesse hcg nidation'],
] as [string, string, Cat, string, string][]).map(([id, nom, cat, court, syn]) => ({ id, nom, cat, court, syn }))
export const ficheDe = (id: string) => PROCESSUS.find((p) => p.id === id)
export const PROCESSUS_RECHERCHE = PROCESSUS.map((p) => ({ type: 'processus' as const, id: `/physiologie/${p.id}`, nom: p.nom, categorie: `Physiologie · ${CATS.find((c) => c[0] === p.cat)![1]}`, syn: [p.syn, ...p.syn.split(' ')] }))
/** Repère indicatif : à partir de quelles études le sujet est abordé en général. Ce n'est pas un programme officiel. */
export type NiveauFilm = 'college' | 'lycee' | 'sup'
export const NIVEAUX_FILM: [NiveauFilm, string][] = [['college', 'Collège'], ['lycee', 'Lycée'], ['sup', 'Supérieur']]
const COLLEGE = 'circulation coeur respiration alveoles digestion salive deglutition absorption urine commande-motrice voie-sensitive lumiere son gout odorat peau muscle effort immunite coagulation fracture spermatozoides cycle-menstruel fecondation'.split(' '), SUP = 'nephron hemoglobine electricite-coeur lcs humeur-aqueuse sereuses os-vivant coronaires lymphe sucs-digestifs bile equilibre atherosclerose disque douleur'.split(' ')
export const niveauFilm = (id: string): NiveauFilm => (COLLEGE.includes(id) ? 'college' : SUP.includes(id) ? 'sup' : 'lycee')
