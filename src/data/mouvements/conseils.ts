/** Conseils pratiques : matériel, difficulté, repères de placement, erreurs fréquentes, variantes. « @id » renvoie vers un autre mouvement.
 *  Repères d'enseignement usuels, sans charge, série ni durée : ce n'est pas un programme. */
export type Materiel = 'aucun' | 'halteres' | 'barre' | 'machine' | 'elastique' | 'autre'
export type Niveau = 1 | 2 | 3
export interface Conseil { mat: Materiel; niv: Niveau; cles: string[]; erreurs: string[]; facile: string; difficile: string }
export const MATERIELS: Record<Materiel, string> = { aucun: 'Sans matériel', halteres: 'Haltères, kettlebell', barre: 'Barre', machine: 'Machine, poulie', elastique: 'Élastique', autre: 'Autre matériel' }
export const NIVEAUX: Record<Niveau, string> = { 1: 'Facile', 2: 'Intermédiaire', 3: 'Difficile' }
/** id | matériel | niveau | repères ; … | erreurs ; … | plus facile | plus difficile */
const T = `
curl-biceps|halteres|1|Coudes le long du corps ; Paume vers le haut ; Descente freinée|Balancer le buste ; Avancer les coudes ; Casser les poignets|Un bras à la fois, assis|@curl-incline
curl-marteau|halteres|1|Pouce vers le haut du début à la fin ; Coudes fixes ; Descente freinée|Balancer le buste ; Lâcher la charge en bas|Un bras à la fois, assis|@curl-biceps
curl-incline|halteres|2|Dos collé au banc ; Bras à la verticale, derrière le corps ; Bras presque tendus en bas|Avancer les coudes en montant ; Décoller les épaules|@curl-biceps|Descente plus lente
curl-pupitre|barre|2|Aisselles calées sur le pupitre ; Bras à plat ; Bas du geste contrôlé|Tendre brusquement les coudes en bas ; Décoller les bras du support|@curl-marteau|Descente plus lente
extension-triceps|machine|1|Coudes serrés contre le corps ; Buste légèrement penché ; Extension complète|Écarter les coudes ; Pousser avec les épaules|Charge plus légère|@extension-nuque
extension-nuque|halteres|2|Bras près des oreilles ; Côtes basses, ventre tenu ; Coudes vers l’avant|Creuser le bas du dos ; Laisser les coudes s’ouvrir|@extension-triceps|Un bras à la fois
kickback|halteres|1|Buste penché, dos plat ; Bras parallèle au buste ; Seul l’avant-bras bouge|Balancer l’haltère ; Laisser tomber le coude|@extension-triceps|Pause en extension
curl-poignet|halteres|1|Avant-bras entièrement posé ; Amplitude complète ; Geste lent|Décoller l’avant-bras ; Prendre trop lourd|Sans charge|Descente plus lente
developpe-couche|barre|2|Omoplates serrées et basses ; Pieds au sol ; Barre au bas de la poitrine|Écarter les coudes à angle droit ; Faire rebondir la barre ; Décoller les fesses|@pompes|Pause barre sur la poitrine
developpe-incline|barre|2|Banc peu incliné ; Omoplates serrées ; Barre vers le haut de la poitrine|Incliner trop le banc ; Cambrer fortement|@developpe-halteres|Pause en bas
developpe-halteres|halteres|2|Omoplates serrées ; Poignets au-dessus des coudes ; Trajet légèrement convergent|Descendre plus bas que la mobilité ne le permet ; Cogner les haltères en haut|@pompes|Un bras à la fois
developpe-militaire|barre|2|Ventre et fessiers contractés ; Avant-bras verticaux ; Tête qui passe sous la barre en haut|Cambrer pour pousser ; Pousser la barre vers l’avant|Haltères, assis avec dossier|Haltères, debout
ecarte-couche|halteres|2|Coudes légèrement fléchis et fixes ; Omoplates serrées ; Ouverture sans douleur|Transformer le geste en développé ; Descendre trop bas|@pec-deck|Descente plus lente
pec-deck|machine|1|Dos contre le dossier ; Coudes à hauteur des épaules ; Fermeture lente|Avancer les épaules ; Laisser les poids retomber|Amplitude réduite|@ecarte-couche
pull-over|halteres|2|Côtes basses ; Coudes peu fléchis et fixes ; Amplitude guidée par les épaules|Creuser le dos en arrière ; Plier les coudes|Charge légère, petite amplitude|Descente plus lente
elevations-laterales|halteres|1|Bras un peu en avant du corps ; Coudes souples ; Montée jusqu’à l’horizontale|Hausser les épaules ; Donner un élan|@scaption|Un bras à la fois, corps penché
elevations-frontales|halteres|1|Bras tendus sans bloquer ; Montée jusqu’à l’horizontale ; Buste immobile|Balancer le buste ; Hausser les épaules|Un bras à la fois|Descente plus lente
oiseau|halteres|2|Buste penché, dos plat ; Coudes souples ; Ouvrir les bras sur les côtés|Tirer avec les trapèzes ; Relever le buste|Buste posé sur un banc incliné|@y-ventre
haussement-epaules|halteres|1|Monter droit vers les oreilles ; Bras légèrement écartés ; Pause en haut|Rouler les épaules ; Avancer la tête|Charge plus légère|Pause plus longue en haut
tractions|autre|3|Départ bras presque tendus ; Baisser les omoplates avant de tirer ; Amener la poitrine vers la barre|Se balancer ; Hausser les épaules ; Raccourcir le bas du geste|@rowing-inverse|Charge ajoutée ou descente lente
tirage-vertical|machine|1|Cuisses bien calées ; Omoplates vers le bas ; Barre vers le haut de la poitrine|Se pencher loin en arrière ; Tirer derrière la nuque|Charge plus légère|@tractions
rowing|barre|2|Dos plat, hanches en arrière ; Barre près des cuisses ; Coudes vers l’arrière|Arrondir le dos ; Se redresser à chaque répétition|@tirage-horizontal|Pause barre contre le ventre
rowing-haltere|halteres|1|Main et genou en appui ; Dos plat ; Coude tiré vers la hanche|Tourner le buste ; Tirer avec le bras seul|@tirage-horizontal|@rowing
tirage-horizontal|machine|1|Dos droit ; Serrer les omoplates en fin de geste ; Retour lent|Se balancer d’avant en arrière ; Hausser les épaules|Charge plus légère|@rowing
rowing-inverse|autre|2|Corps aligné, fessiers contractés ; Poitrine vers la barre ; Omoplates serrées|Laisser tomber le bassin ; Avancer la tête|Corps plus redressé|Pieds surélevés
face-pull|machine|1|Corde vers le visage ; Coudes hauts et écartés ; Finir en tournant les mains vers l’arrière|Prendre trop lourd ; Cambrer pour tirer|@rotation-externe-elastique|Pause en fin de tirage
pompes|aucun|2|Corps aligné de la tête aux talons ; Coudes à mi-hauteur du buste ; Poitrine près du sol|Creuser le bas du dos ; Avancer la tête ; Écarter trop les coudes|@pompes-mur|Pieds surélevés
dips|autre|3|Épaules basses ; Descente contrôlée ; Buste légèrement penché|Descendre trop bas ; Laisser monter les épaules|Pieds en appui ou élastique d’aide|Charge ajoutée
squat|barre|2|Pieds à plat ; Genoux dans l’axe des pieds ; Dos solide|Décoller les talons ; Laisser rentrer les genoux ; Arrondir le bas du dos|@squat-gobelet|@squat-avant
squat-avant|barre|3|Coudes hauts ; Barre sur l’avant des épaules ; Buste presque vertical|Laisser tomber les coudes ; Décoller les talons|@squat-gobelet|Pause en bas
squat-gobelet|halteres|1|Charge contre la poitrine ; Coudes entre les genoux en bas ; Pieds à plat|Se pencher vers l’avant ; Laisser rentrer les genoux|@accroupissement|@squat
squat-sumo|halteres|1|Pieds larges, ouverts ; Genoux vers les orteils ; Buste droit|Laisser rentrer les genoux ; Pencher le buste|Amplitude réduite|Pause en bas
squat-une-jambe|aucun|3|Descente lente ; Genou dans l’axe du pied ; Bras tendus devant pour l’équilibre|Laisser le genou rentrer ; Tomber en fin de descente|@montee-banc|Charge tenue devant soi
presse-cuisses|machine|1|Bas du dos collé au dossier ; Pieds à plat ; Genoux dans l’axe|Laisser le bassin s’enrouler ; Bloquer brusquement les genoux|Amplitude réduite|Une jambe à la fois
fentes|halteres|2|Grand pas ; Buste droit ; Genou arrière près du sol|Pas trop court ; Genou qui part vers l’intérieur|@fente-arriere|@fentes-bulgares
fente-arriere|halteres|1|Pas vers l’arrière ; Appui sur tout le pied avant ; Bassin de face|Pousser surtout avec la jambe arrière ; Pencher le buste sur le côté|Sans charge, main en appui|@fentes-bulgares
fente-laterale|halteres|2|Fesses vers l’arrière ; Pied d’appui à plat ; Autre jambe tendue|Décoller le talon ; Laisser rentrer le genou|Amplitude réduite, sans charge|Charge plus lourde
fentes-bulgares|halteres|3|Pied arrière posé sur le banc ; Poids sur le pied avant ; Descente verticale|Pied avant trop près du banc ; Basculer le bassin|@fente-arriere|Pause en bas
montee-banc|halteres|2|Tout le pied sur le banc ; Monter avec la jambe du haut ; Redescendre lentement|Pousser avec le pied du sol ; Choisir un banc trop haut|Marche plus basse|@squat-une-jambe
chaise-mur|aucun|1|Dos contre le mur ; Genoux au-dessus des chevilles ; Respiration continue|Bloquer la respiration ; Poser les mains sur les cuisses|Descendre moins bas|Tenir une charge
souleve-de-terre|barre|3|Barre contre les tibias ; Dos plat, ventre tenu ; Pousser le sol avec les pieds|Arrondir le dos ; Tirer avec les bras ; Monter les fesses avant la barre|@souleve-roumain|Pause barre sous les genoux
souleve-roumain|barre|2|Genoux souples ; Hanches vers l’arrière ; Barre près des jambes|Arrondir le dos ; Plier les genoux comme au squat|Haltères légers|@souleve-une-jambe
souleve-une-jambe|halteres|3|Bassin de face ; Jambe arrière dans l’axe du buste ; Genou d’appui souple|Ouvrir la hanche ; Arrondir le dos|@souleve-roumain|Charge plus lourde
good-morning|barre|3|Barre stable sur le haut du dos ; Hanches vers l’arrière ; Dos plat|Arrondir le dos ; Charger trop lourd|@souleve-roumain|Pause buste penché
hip-thrust|barre|2|Haut du dos sur le banc ; Menton légèrement rentré ; Tibias verticaux en haut|Creuser le bas du dos en haut ; Pousser sur les orteils|@pont-fessier|Pause en haut
kettlebell-swing|halteres|3|Charnière de hanche ; Bras relâchés ; Extension rapide des hanches|Faire un squat ; Tirer avec les bras ; Se pencher en arrière en haut|@souleve-roumain|Charge plus lourde
nordic|aucun|3|Chevilles bien tenues ; Corps aligné des genoux à la tête ; Descente la plus lente possible|Plier les hanches ; Se laisser tomber|Amplitude réduite avec élastique d’aide|Descente complète
leg-extension|machine|1|Axe de la machine face au genou ; Extension complète ; Retour lent|Décoller les fesses ; Lancer la charge|Amplitude réduite|Une jambe à la fois
leg-curl|machine|1|Hanches collées au banc ; Axe de la machine face au genou ; Retour lent|Soulever le bassin ; Raccourcir le geste|Charge plus légère|@nordic
abduction-hanche|machine|1|Bassin immobile ; Geste lent ; Pied vers l’avant|Pencher le buste ; Tourner le pied vers le haut|@coquillage|@pas-lateraux
adduction-hanche|machine|1|Bassin immobile ; Geste lent ; Retour freiné|Pencher le buste ; Donner un élan|Charge plus légère|@fente-laterale
extension-mollets|aucun|1|Montée complète sur la pointe ; Descente lente ; Appui sur le gros orteil|Rouler vers l’extérieur du pied ; Rebondir en bas|Deux mains en appui|@excentrique-mollet
mollets-assis|machine|1|Genoux à angle droit ; Amplitude complète ; Pause en haut|Rebondir en bas ; Raccourcir le geste|Charge plus légère|Pause plus longue en haut
crunch|aucun|1|Enrouler le haut du dos ; Bas du dos au sol ; Souffler en montant|Tirer sur la nuque ; Monter avec un élan|@dead-bug|@releve-buste
releve-buste|aucun|2|Enrouler vertèbre par vertèbre ; Pieds au sol ; Redescendre lentement|Tirer sur la nuque ; Se lancer|@crunch|@roue-abdominale
gainage|aucun|1|Coudes sous les épaules ; Corps aligné ; Fessiers et ventre contractés|Creuser le bas du dos ; Monter les fesses ; Bloquer la respiration|Genoux au sol|@grimpeur
gainage-lateral|aucun|2|Coude sous l’épaule ; Bassin haut ; Corps aligné|Laisser tomber le bassin ; Tourner le buste vers le sol|Genoux au sol|Jambe du dessus levée
releve-jambes|aucun|2|Bas du dos au sol ; Descente lente ; S’arrêter avant de cambrer|Creuser le bas du dos ; Donner un élan|@dead-bug|@genoux-suspendu
genoux-suspendu|autre|3|Épaules basses ; Enrouler le bassin en haut ; Descente freinée|Se balancer ; Lever les cuisses sans enrouler le bassin|@releve-jambes|Jambes tendues
rotation-russe|autre|2|Dos long ; Tourner tout le buste ; Bassin stable|Bouger seulement les bras ; Arrondir le dos|Pieds au sol, sans charge|Charge plus lourde
dead-bug|aucun|1|Bas du dos au sol ; Bras et jambe opposés ; Expirer en allongeant|Laisser le dos se creuser ; Aller trop vite|Une jambe à la fois, bras immobiles|@bird-dog
grimpeur|aucun|2|Mains sous les épaules ; Bassin stable ; Genou vers la poitrine|Monter les fesses ; Rebondir du bassin|@gainage|Rythme plus rapide
superman|aucun|1|Regard vers le sol ; S’allonger plutôt que monter haut ; Fessiers contractés|Casser la nuque en arrière ; Donner un élan|Bras le long du corps|Pause en haut
extension-lombaire|machine|2|Hanches sur le coussin ; Remonter jusqu’à l’alignement ; Mouvement lent|Aller loin en arrière ; Donner un élan|@superman|Charge contre la poitrine
roue-abdominale|autre|3|Bassin rentré ; Ventre tenu ; Avancer seulement tant que le dos reste plat|Creuser le bas du dos ; Revenir en tirant avec les bras|@gainage|Départ debout
pont-fessier|aucun|1|Talons près des fesses ; Serrer les fessiers en haut ; Côtes basses|Creuser le bas du dos ; Pousser sur les orteils|Amplitude réduite|@pont-une-jambe
pont-une-jambe|aucun|2|Bassin horizontal ; Pousser dans le talon ; Pause en haut|Laisser tomber un côté du bassin ; Creuser le dos|@pont-fessier|@hip-thrust
bird-dog|aucun|1|Dos plat ; Bras et jambe opposés ; Bassin de face|Creuser le bas du dos ; Ouvrir la hanche|Une jambe seule|Pause bras et jambe tendus
chat-vache|aucun|1|Suivre sa respiration ; Bouger toute la colonne ; Amplitude confortable|Forcer en fin de mouvement ; Bouger seulement la tête|Assis sur une chaise|Mouvement plus lent, zone par zone
coquillage|elastique|1|Hanches superposées ; Talons joints ; Mouvement lent|Rouler le bassin en arrière ; Séparer les talons|Sans élastique|@abduction-couche
abduction-couche|aucun|1|Corps aligné ; Jambe un peu en arrière ; Pied vers l’avant|Tourner le pied vers le plafond ; Avancer la jambe|@coquillage|@pas-lateraux
pas-lateraux|elastique|2|Genoux souples ; Petits pas contrôlés ; Élastique toujours tendu|Laisser rentrer les genoux ; Se dandiner|@abduction-couche|Élastique autour de l’avant-pied
extension-terminale|elastique|1|Pied à plat ; Finir l’extension sans choc ; Contracter la cuisse|Bloquer brusquement le genou ; Pencher le buste|Sans élastique|@montee-banc
equilibre-une-jambe|aucun|1|Genou souple ; Regard sur un point fixe ; Appui sur tout le pied|Bloquer le genou ; Laisser tomber le bassin|Un doigt en appui|Yeux fermés ou support instable
rotation-externe-elastique|elastique|1|Coude au corps ; Avant-bras horizontal ; Retour lent|Décoller le coude ; Tourner le buste|Élastique plus léger|@face-pull
rotation-interne-elastique|elastique|1|Coude au corps ; Avant-bras horizontal ; Retour lent|Avancer l’épaule ; Tourner le buste|Élastique plus léger|Élastique plus ferme
scaption|halteres|1|Bras à mi-chemin entre l’avant et le côté ; Pouce vers le haut ; Montée lente|Hausser les épaules ; Creuser le dos|Sans charge|@elevations-laterales
y-ventre|aucun|2|Pouces vers le plafond ; Omoplates vers le bas et l’arrière ; Front au repos|Hausser les épaules ; Creuser le bas du dos|Un bras à la fois|Haltères très légers
glisse-mur|aucun|1|Avant-bras contre le mur ; Côtes basses ; Monter sans douleur|Hausser les épaules ; Creuser le dos|Amplitude réduite|Élastique autour des poignets
pompes-mur|aucun|1|Corps aligné ; Mains à hauteur de poitrine ; Coudes contrôlés|Casser les hanches ; Avancer la tête|Pieds plus près du mur|@pompes
pendule|aucun|1|Main libre en appui ; Bras totalement relâché ; Élan donné par le corps|Balancer avec les muscles de l’épaule ; Chercher une grande amplitude|Amplitude très petite|@glisse-mur
rentre-menton|aucun|1|Regard horizontal ; Allonger l’arrière du cou ; Petite amplitude|Baisser la tête ; Serrer les mâchoires|Allongé sur le dos|Pause en fin de mouvement
excentrique-mollet|aucun|2|Monter sur deux pieds ; Descendre lentement sur un seul ; Talon sous la marche|Descendre vite ; Remonter sur une seule jambe trop tôt|@extension-mollets|Charge ajoutée
excentrique-poignet|halteres|1|Avant-bras posé ; L’autre main aide à monter ; Descente lente|Descendre vite ; Serrer trop fort la charge|Sans charge|Charge plus lourde
etirement-ischios|autre|1|Dos long ; Pencher depuis les hanches ; Genou souple|Arrondir le dos ; Donner des à-coups|Support plus bas|Pied d’appui un peu plus loin
etirement-quadriceps|aucun|1|Genoux proches ; Bassin rentré ; Main libre en appui|Creuser le bas du dos ; Écarter le genou|Couché sur le côté|Bassin rentré plus franchement
etirement-psoas|autre|1|Rentrer le bassin d’abord ; Buste droit ; Avancer très peu|Creuser le bas du dos ; Avancer trop loin|Pas plus court|Bras du même côté levé
etirement-mollet|aucun|1|Talon arrière au sol ; Pied vers l’avant ; Genou arrière tendu|Décoller le talon ; Tourner le pied vers l’extérieur|Pas plus court|Avant-pied sur une petite cale
etirement-piriforme|aucun|1|Cheville sur la cuisse opposée ; Tirer la cuisse vers soi ; Tête posée|Décoller la tête ; Forcer sur le genou|Sans tirer sur la cuisse|Rapprocher davantage la cuisse
etirement-adducteurs|aucun|1|Dos long ; Plantes de pied jointes ; Laisser descendre les genoux|Appuyer fort sur les genoux ; Arrondir le dos|Assis sur un coussin|Buste penché, dos long
posture-enfant|aucun|1|Fesses vers les talons ; Bras allongés ; Respiration lente|Forcer sur les genoux ; Hausser les épaules|Coussin sous les fesses|Mains décalées d’un côté
cobra|aucun|1|Bassin au sol ; Épaules basses ; Monter sans douleur|Hausser les épaules ; Casser la nuque|Appui sur les avant-bras|Bras plus tendus
etirement-pectoraux|autre|1|Avant-bras contre l’appui ; Coude à hauteur de l’épaule ; Tourner le buste doucement|Avancer l’épaule ; Creuser le dos|Coude plus bas|Coude un peu plus haut
etirement-epaule-post|aucun|1|Bras à hauteur de poitrine ; Épaule basse ; Tirer au-dessus du coude|Hausser l’épaule ; Tourner le buste|Tirer moins loin|Omoplate calée contre un mur
etirement-trapeze|aucun|1|Épaule opposée basse ; Incliner sans tourner ; Main posée, sans tirer fort|Tirer sur la tête ; Hausser l’épaule|Sans la main|Menton légèrement tourné vers l’aisselle
ramasser-charge|autre|1|Charge près du corps ; Pieds de part et d’autre ; Pousser avec les jambes|Tourner le dos sous charge ; Tenir la charge loin de soi|Charge plus légère ou posée plus haut|@souleve-de-terre
porter-charge|halteres|1|Grandir le corps ; Épaules basses ; Pas courts et réguliers|Se pencher d’un côté ; Hausser les épaules|Charges plus légères|Charge d’un seul côté
lancer|autre|2|Partir du sol : jambes, bassin, buste, bras ; Coude à hauteur d’épaule ; Accompagner le geste|Lancer avec le bras seul ; Freiner brusquement après le lâcher|Lancer court et lent|Distance plus grande
service-tennis|autre|3|Lancer de balle régulier ; Pousser avec les jambes ; Frapper haut devant soi|Servir avec le bras seul ; Laisser tomber le coude|Départ raquette déjà armée|Vitesse plus grande
frappe-ballon|autre|2|Pied d’appui à côté du ballon ; Cheville ferme ; Accompagner la balle|Se pencher en arrière ; Frapper cheville molle|Ballon arrêté, sans élan|Ballon en mouvement
tir-basket|autre|2|Coude sous le ballon ; Pousser avec les jambes ; Finir poignet cassé|Écarter le coude ; Lâcher en redescendant|Près du panier, sans saut|Distance plus grande
lancer-rotation|autre|2|Tourner les hanches avant le buste ; Bras relâchés ; Pivoter sur le pied arrière|Tourner seulement le dos ; Garder les pieds figés|Ballon plus léger|Ballon plus lourd ou plus vite
pedalage|autre|1|Genou presque tendu en bas ; Genoux dans l’axe ; Bassin stable|Selle trop basse ou trop haute ; Se déhancher|Résistance plus faible|Résistance plus forte
rameur|autre|2|Pousser avec les jambes d’abord ; Buste, puis bras ; Ordre inverse au retour|Tirer avec les bras trop tôt ; Arrondir le dos|Jambes seules|Cadence plus rapide
crawl|autre|2|Corps long et à plat ; Tourner autour de l’axe du corps ; Coude haut sous l’eau|Lever la tête pour respirer ; Croiser les mains devant|Avec planche ou pull-buoy|Respiration tous les trois mouvements
corde-a-sauter|autre|2|Petits sauts ; Corde tournée par les poignets ; Réception souple sur l’avant du pied|Sauter trop haut ; Tourner avec les épaules|Sans corde|Une jambe à la fois`
export const CONSEILS: Record<string, Conseil> = Object.fromEntries(T.trim().split('\n').map((l) => { const [id, mat, niv, cles, erreurs, facile, difficile] = l.split('|'), liste = (t: string) => t.split(' ; '); return [id, { mat: mat as Materiel, niv: Number(niv) as Niveau, cles: liste(cles), erreurs: liste(erreurs), facile, difficile }] }))
/** Groupes musculaires pour filtrer la bibliothèque : identifiant, nom, clés de MUSCLES. */
export const GROUPES: [string, string, string[]][] = [
  ['pectoraux', 'Pectoraux', ['pecClav', 'pecStern', 'grandPec', 'petitPec']], ['dos', 'Dos', ['grandDorsal', 'grandRond', 'rhomboides', 'trapMoy', 'trapInf']], ['trapezes', 'Trapèzes et cou', ['trapSup', 'trapeze', 'elevScapula', 'scm', 'scalenes', 'longsCou', 'splenius', 'semiEpTete', 'sousOccip', 'longissimusTete', 'semiEpineux']],
  ['epaules', 'Deltoïdes', ['deltAnt', 'deltMoy', 'deltPost']], ['coiffe', 'Coiffe et omoplate', ['supraEp', 'infraEp', 'petitRond', 'subscap', 'coiffe', 'dentele']], ['biceps', 'Biceps et brachial', ['biceps', 'brachial', 'brachioradial', 'coraco']], ['triceps', 'Triceps', ['triceps', 'tricepsLong', 'ancone']],
  ['avantbras', 'Avant-bras et main', ['flechPoignet', 'extPoignet', 'fcr', 'fcu', 'ecr', 'ecu', 'flechDoigts', 'extDoigts', 'supinateur', 'rondPron', 'carrePron', 'lombricaux', 'interosseux', 'thenar', 'opposant', 'courtAbdPouce', 'courtFlechPouce', 'longFlechPouce', 'addPouce', 'extPouce']],
  ['abdominaux', 'Abdominaux', ['droitAbdo', 'obliqueExt', 'obliqueInt', 'obliques', 'transverse']], ['lombaires', 'Bas du dos', ['erecteurs', 'multifides', 'rotateursRachis', 'carreLombes']], ['fessiers', 'Fessiers', ['grandFessier', 'moyenFessier', 'petitFessier', 'tfl', 'rotateursHanche']], ['flechisseurs', 'Fléchisseurs de hanche', ['iliopsoas', 'droitFemoral', 'sartorius']],
  ['quadriceps', 'Quadriceps', ['quadriceps', 'vastes', 'droitFemoral']], ['ischios', 'Ischio-jambiers', ['ischios', 'bicepsFemoral', 'bicepsFemoralCourt', 'poplite']], ['adducteurs', 'Adducteurs', ['adducteurs', 'grandAdducteur', 'pectine', 'gracile']], ['mollets', 'Mollets et pied', ['gastro', 'soleaire', 'tibialAnt', 'tibialPost', 'fibulaires', 'extOrteils', 'flechOrteils']]]
