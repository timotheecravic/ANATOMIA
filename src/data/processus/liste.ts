/** Liste légère des processus : cartes, recherche et navigation, sans charger les animations. */
export const CATS = [['circulation', 'Cœur et circulation'], ['respiration', 'Respiration'], ['fluides', 'Flux et fluides'], ['digestion', 'Digestion'], ['rein', 'Reins et urine'], ['nerveux', 'Système nerveux'], ['sens', 'Sens']] as const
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
  ['synovie', 'Liquide synovial', 'fluides', 'Comment l’articulation du genou se lubrifie', 'synovie lubrification cartilage genou articulation'],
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
  ['contraction', 'Contraction d’un muscle', 'nerveux', 'Actine et myosine glissent dans le sarcomère', 'sarcomère actine myosine calcium fibre musculaire'],
  ['muscle', 'Un muscle de l’intérieur', 'nerveux', 'Enveloppes, faisceaux, fibres et myofibrilles', 'faisceau musculaire fascicule épimysium périmysium endomysium tissu conjonctif fibre myofibrille structure du muscle'],
  ['lumiere', 'Voir : lumière et mise au point', 'sens', 'Pupille, cristallin, rétine et nerf optique', 'vision œil accommodation pupille rétine cristallin'],
  ['son', 'Entendre un son', 'sens', 'Tympan, osselets et cochlée', 'audition oreille marteau enclume étrier cochlée'],
  ['gout', 'Le goût', 'sens', 'Papilles, bourgeons du goût et message nerveux', 'papille gustative bourgeon goût langue salive sucré salé acide amer umami'],
  ['peau', 'La peau en coupe', 'sens', 'Épiderme, derme, hypoderme : barrière, température et toucher', 'épiderme derme hypoderme tégument sueur transpiration poil toucher mélanine graisse sous-cutanée'],
  ['equilibre', 'Sens de l’équilibre', 'sens', 'Les canaux semi-circulaires détectent les rotations', 'vestibule canaux semi-circulaires vertige oreille interne'],
] as [string, string, Cat, string, string][]).map(([id, nom, cat, court, syn]) => ({ id, nom, cat, court, syn }))
export const ficheDe = (id: string) => PROCESSUS.find((p) => p.id === id)
export const PROCESSUS_RECHERCHE = PROCESSUS.map((p) => ({ type: 'processus' as const, id: `/physiologie/${p.id}`, nom: p.nom, categorie: `Physiologie · ${CATS.find((c) => c[0] === p.cat)![1]}`, syn: [p.syn, ...p.syn.split(' ')] }))
