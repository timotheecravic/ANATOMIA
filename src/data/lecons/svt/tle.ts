/** Cours guidés de SVT, terminale. Format décrit dans ../lire.ts. Les questions viennent du chapitre. */
export default `
@t-genotype
I Vos parents auraient pu avoir des milliers de milliards d’enfants différents. Vous êtes l’un d’eux. Comptons.
# D’abord, garder le même nombre
fecondation .2 .46 | Diviser, puis réunir | La méiose divise par deux le nombre de chromosomes. La fécondation le double. D’une génération à l’autre, il reste donc le même.
= Diploïde : qui a deux exemplaires de chaque chromosome. Haploïde : un seul.
= Génotype : ensemble des allèles d’un individu.
# Premier mélange : à l’intérieur des chromosomes
meiose .12 .38 | On échange des morceaux | En prophase de première division, les deux chromosomes d’une paire se collent et se croisent.
= Crossing-over : échange de segments entre deux chromosomes homologues.
> Les allèles d’un même chromosome sont redistribués : c’est le brassage intrachromosomique.
# Deuxième mélange : entre les chromosomes
.38 .62 | On tire au sort le côté | En anaphase de première division, chaque paire se sépare. Le côté où part chacun est dû au hasard.
> 23 paires, deux choix pour chacune : 2 puissance 23, plus de 8 millions de gamètes.
= Brassage interchromosomique : répartition au hasard des chromosomes de chaque paire.
= Gamète : cellule reproductrice, ovule ou spermatozoïde.
.86 1 | Des gamètes tous différents | En ajoutant les échanges, le nombre devient pratiquement infini.
# Troisième mélange : la rencontre
fecondation 0 .46 | Un parmi des millions | 8 millions de possibilités d’un côté, 8 millions de l’autre : plus de 70 000 milliards de combinaisons.
> Chaque individu est unique, sauf les vrais jumeaux.
# Suivre un gène
groupes-sanguins .26 .6 | Un croisement simple | Des parents AO et BO : quatre génotypes possibles, chacun avec une chance sur quatre.
= Phénotype : ce que l’on observe. Le génotype AO donne le groupe A.
# Les accidents
trisomie-21 .16 .84 m | Une paire qui ne se sépare pas | Un gamète a un chromosome en trop. Après la fécondation, il y en a trois.
> Presque toujours un accident, chez un parent au caryotype ordinaire.
# Les innovations
meiose .28 .38 | Un échange décalé | Si les morceaux échangés ne sont pas de la même taille, un gène peut se retrouver en double.
mutation .14 .74 | La copie devient libre | L’original fait son travail. La copie peut muter et prendre un nouveau rôle.
= Famille multigénique : gènes issus d’un même gène ancien, par duplications et mutations.
> Nos différentes hémoglobines sont nées ainsi.
R La méiose divise par deux > Les paires échangent des morceaux > Elles se séparent au hasard > La fécondation réunit deux gamètes au hasard > Chaque individu est unique > Des accidents créent aussi de la nouveauté
@t-reflexes
I Un petit coup sous le genou, et la jambe part. En trente millisecondes, tout un circuit a travaillé. Entrons dedans.
# D’abord, à quoi ça sert
reflexe 0 1 ~ | Garder la posture | Quand un muscle s’étire, il se contracte aussitôt pour résister. Toute la journée, cela nous empêche de tomber.
= Réflexe myotatique : contraction d’un muscle en réponse à son propre étirement.
# Le circuit
.0 .2 | 1. Le capteur | Le choc tire sur le tendon et étire le muscle. Un capteur, à l’intérieur, le détecte.
= Fuseau neuromusculaire : capteur d’étirement, caché dans le muscle.
.2 .42 | 2. L’aller | Un neurone sensoriel porte le message à la moelle. Son corps cellulaire est dans un ganglion, juste à côté.
.42 .54 | 3. Un seul relais | Dans la moelle, il touche directement le neurone moteur.
= Motoneurone : neurone qui commande des fibres musculaires.
> Une seule synapse : le réflexe est monosynaptique, donc rapide.
.54 1 | 4. Le retour | L’ordre repart, le muscle se contracte. Le muscle opposé est mis au repos par un petit neurone intermédiaire.
# Dans le fil : de l’électricité
influx 0 .3 | Le potentiel d’action | Au repos, l’intérieur du neurone est négatif. Le message est une brève inversion.
= Potentiel d’action : inversion brève de la tension électrique de la membrane.
.3 .85 | Toujours la même taille | Il avance sans faiblir. Un étirement plus fort n’en fait pas de plus grands : il en fait plus par seconde.
> L’intensité est codée par la fréquence.
# Entre deux cellules : de la chimie
synapse 0 .45 | Le message change de nature | Au bout du neurone, des vésicules libèrent un messager. Plus la fréquence est grande, plus il y en a.
= Neurotransmetteur : messager chimique qui franchit la synapse.
.45 1 | Vers le muscle | Ici, c’est l’acétylcholine. Elle fait naître un potentiel d’action dans la fibre.
contraction .15 .68 | La contraction | Ce signal libère du calcium. Les filaments glissent, le muscle raccourcit.
# Pourquoi les médecins le testent
sciatique .3 .64 m | Un réflexe absent | Un nerf comprimé par une hernie, et le message ne passe plus. Le réflexe indique donc à quel niveau chercher.
R Le muscle est étiré > Le fuseau crée des potentiels d’action > Le neurone sensoriel les porte à la moelle > Une seule synapse > Le motoneurone commande > Le muscle se contracte, l’opposé se relâche
@t-mouvement-volontaire
I Vous décidez de prendre un verre. Entre l’idée et le geste, il se passe un dixième de seconde, et beaucoup de choses.
# D’abord, une carte dans le cerveau
commande-motrice 0 .13 | Une bande qui commande | À l’arrière du lobe frontal, chaque zone dirige une partie du corps. La main et le visage y prennent une place immense.
= Aire motrice primaire : zone du cortex qui envoie les ordres aux muscles.
> Plus un geste est fin, plus la zone est grande.
parkinson 0 .2 c | Avant l’ordre, la préparation | D’autres régions choisissent le geste, le lancent et le corrigent : aires prémotrices, noyaux profonds, cervelet.
# La descente
commande-motrice .13 .43 | Croiser | Le message descend et change de côté dans le tronc cérébral.
> L’hémisphère gauche commande la main droite.
.43 .57 | Le dernier mot | Dans la moelle, le motoneurone reçoit des centaines d’avis à la fois : certains l’excitent, d’autres le freinent. Il en fait la somme.
= Intégration : addition des messages reçus, dans l’espace et dans le temps.
> Si le total dépasse un seuil, il envoie un message, un seul.
.57 1 | L’action | Le muscle se contracte, le muscle opposé se relâche.
# Quand la commande est coupée
avc-ischemique .12 .42 m | Un AVC | Une artère bouchée, et une zone du cerveau meurt en quelques minutes.
.42 .6 c | L’autre côté du corps | Les fils se croisent en descendant. Une lésion à gauche du cerveau paralyse donc à droite.
lesion-moelle .34 .52 m | Une moelle sectionnée | Les ordres ne passent plus sous la lésion. Les réflexes, eux, peuvent rester : ils n’ont pas besoin du cerveau.
# Le cerveau se remodèle
apprentissage .18 .6 m | Répéter renforce | Un pianiste a une zone des doigts plus étendue. Les connexions utiles se renforcent.
= Plasticité cérébrale : capacité du cerveau à modifier ses connexions.
avc-ischemique .88 1 m | C’est l’espoir après un AVC | D’autres zones prennent le relais. La rééducation les guide.
R Des régions préparent le geste > L’aire motrice envoie l’ordre > Il croise dans le tronc cérébral > Le motoneurone fait la somme des messages > Le muscle se contracte > La répétition remodèle le cerveau
@t-cerveau-fragile
I Votre cerveau ne se remplace pas. Qu’est-ce qui l’abîme, et que pouvez-vous faire pour lui ?
# D’abord, de quoi il est fait
influx 0 .85 | Des neurones et leurs aides | Les neurones transmettent. Autour, d’autres cellules les nourrissent, les protègent et isolent leurs fils.
= Cellule gliale : cellule qui nourrit, protège ou isole les neurones.
= Myéline : gaine isolante des fibres nerveuses, fabriquée par des cellules gliales.
# Trois maladies, trois cibles
parkinson .1 .6 m | Perdre un messager | Dans la maladie de Parkinson, les neurones à dopamine meurent. Les gestes deviennent lents et raides.
= Dopamine : messager chimique du cerveau, utile au mouvement et à la motivation.
alzheimer .16 .68 m | Perdre des contacts | Dans la maladie d’Alzheimer, des dépôts abîment les neurones. Les souvenirs récents s’effacent d’abord.
sclerose-en-plaques .18 .56 m | Perdre l’isolant | Dans la sclérose en plaques, les défenses attaquent la myéline. Le message ralentit.
> Dans les trois cas, les signes dépendent de l’endroit touché.
# Les substances qui dérèglent
recompense 0 .42 m | Un circuit détourné | Alcool, nicotine, cannabis, cocaïne : ces molécules agissent sur les synapses et font monter la dopamine.
= Molécule exogène : qui vient de l’extérieur du corps.
= Système de récompense : circuit du cerveau qui pousse à répéter une expérience.
.42 .78 m | L’addiction | Le cerveau retire des récepteurs. Il en faut plus pour le même effet, et le manque s’installe.
> Avant 25 ans environ, le cerveau n’a pas fini de mûrir : le risque est plus grand.
= Récepteur : molécule qui reçoit le messager chimique, comme une serrure reçoit sa clé.
.78 1 m | On peut s’en sortir | Les récepteurs reviennent. L’aide d’un professionnel compte beaucoup.
# Protéger
commotion .16 .72 m | Des chocs | Un coup à la tête étire les fils du cerveau. Casque, ceinture, et repos après un choc.
sommeil .42 .9 m | Dormir | La nuit, le cerveau récupère. Il trie aussi les souvenirs de la journée.
avc-hemorragique .18 .5 m | Surveiller sa tension | Une tension trop haute fragilise les petites artères du cerveau.
R Neurones et cellules gliales travaillent ensemble > Une maladie peut toucher le neurone, le contact ou la gaine > Des molécules exogènes détournent les synapses > L’addiction s’installe > Dormir, se protéger et éviter les toxiques préservent le cerveau
@t-contraction
I Du muscle entier à la molécule : on descend, on regarde comment ça tire, et on remonte.
# D’abord, descendre
muscle 0 .62 | Muscle, faisceau, fibre | Un muscle est un paquet de paquets. À la fin, on trouve la fibre : une seule cellule, très longue, avec de nombreux noyaux.
= Fibre musculaire : cellule géante à plusieurs noyaux, capable de se raccourcir.
.62 .8 | Des rayures | Elle est remplie de cordons rayés. Une rayure correspond à un moteur.
= Myofibrille : cordon contractile, fait de moteurs mis bout à bout.
= Sarcomère : unité contractile, entre deux disques Z.
# Le moteur
contraction 0 .15 | Deux filaments | Les fins sont en actine. Les épais, en myosine, portent des têtes.
> Au repos, les têtes ne peuvent pas s’accrocher : la place est cachée.
.15 .3 | Le calcium ouvre l’accès | Le potentiel d’action libère le calcium stocké dans la cellule. Il découvre les points d’accroche.
= Réticulum sarcoplasmique : réserve de calcium de la fibre musculaire.
# Un cycle, quatre temps
.3 .68 | S’accrocher, tirer, lâcher, se réarmer | La tête s’accroche à l’actine et pivote. Une molécule d’ATP la décroche, puis la réarme.
> Un ATP par tête et par cycle. Sans ATP, elle reste accrochée : c’est la rigidité après la mort.
.3 .5 | Ce qui raccourcit | Les filaments gardent leur longueur : ils glissent. C’est le sarcomère qui raccourcit.
.68 1 | Se relâcher | Le calcium est repompé, ce qui coûte aussi de l’énergie.
# Remonter
muscle .8 1 | De la molécule au geste | Des milliers de sarcomères en série, des millions de têtes : la fibre tire sur la matrice, qui tire sur le tendon.
# Quand un maillon manque
myopathie-duchenne .09 .78 m | La force déchire la cellule | Une protéine relie l’intérieur de la fibre à son enveloppe. Si elle manque, chaque contraction l’abîme.
crampe .18 .58 m | Trop de signaux | Dans une crampe, le nerf envoie des ordres en rafale. Le calcium ne redescend plus.
R Le potentiel d’action arrive > Le calcium est libéré > L’actine devient accessible > Les têtes de myosine tirent > L’ATP les décroche > Le sarcomère raccourcit
@t-atp
I Une fibre musculaire n’a d’énergie en réserve que pour quelques secondes. Et pourtant, on court des marathons.
# D’abord, à quoi sert l’ATP
contraction .3 .68 | Une dépense à chaque geste | Chaque tête de myosine consomme un ATP pour se décrocher.
= ATP : molécule qui transporte l’énergie dans la cellule. En se coupant, elle la libère.
> Le stock est minuscule. Il faut le refaire en permanence.
# Tout de suite
energie-muscle 0 .12 | La phosphocréatine | Elle rend aussitôt l’énergie à l’ATP. Elle s’épuise en une dizaine de secondes.
> C’est le sprint, ou la charge lourde.
# Rapide
.12 .4 | La glycolyse | Dans le cytoplasme, le glucose est coupé en deux pyruvates. Bilan : 2 ATP. Sans dioxygène.
= Glycolyse : première étape de la dégradation du glucose.
= Pyruvate : petite molécule à trois carbones, issue du glucose.
.2 .4 | La fermentation lactique | Pour que la glycolyse continue sans dioxygène, le pyruvate devient du lactate.
> Il ne donne pas les courbatures. Il est réutilisé en une heure environ.
# Durable
.4 .62 | Le dioxygène arrive | Cœur et respiration accélèrent. Le pyruvate peut entrer dans la mitochondrie.
.62 1 | La respiration cellulaire | Il y est dégradé jusqu’au dioxyde de carbone, puis une chaîne de protéines fabrique l’essentiel de l’ATP.
= Mitochondrie : organite où se déroulent le cycle de Krebs et la chaîne respiratoire.
> 30 à 36 ATP par glucose, contre 2 pour la fermentation.
+ Bilan : C₆H₁₂O₆ + 6 O₂ + 6 H₂O → 6 CO₂ + 12 H₂O.
# Deux types de fibres
effort .4 .88 | Endurance ou puissance | Les fibres lentes sont riches en mitochondries. Les rapides misent sur la glycolyse. L’entraînement développe l’une ou l’autre voie.
# Tricher
dopage .16 .5 m | L’EPO | Elle augmente les globules rouges, donc le dioxygène transporté. Mais le sang devient trop épais, et des caillots se forment.
= EPO : hormone des reins, qui commande la fabrication des globules rouges.
dopage .5 .7 c | Les anabolisants | Ils font grossir le muscle. Mais ils abîment le cœur et le foie, et dérèglent les hormones.
= Anabolisant : produit proche de la testostérone, qui pousse le corps à fabriquer du muscle.
courbatures .14 .5 m | Et les courbatures ? | Elles viennent de petites lésions des sarcomères, après un effort inhabituel.
R Le muscle consomme de l’ATP > La phosphocréatine le refait quelques secondes > La glycolyse prend le relais, avec peu de rendement > Le dioxygène arrive > La mitochondrie en produit beaucoup > L’effort peut durer
@t-glucose
I Entre deux repas, vos muscles et votre cerveau continuent de consommer. Pourtant, le taux de sucre du sang ne s’effondre pas.
# D’abord, une valeur surveillée
glycemie 0 .2 | Environ 1 gramme par litre | C’est la glycémie à jeun. Après un repas, elle monte.
= Glycémie : concentration de glucose dans le sang.
> Trop basse, le cerveau manque de carburant. Trop haute, longtemps, les vaisseaux s’abîment.
# Après le repas : ranger
.2 .36 | L’insuline | Dans le pancréas, des cellules bêta mesurent la glycémie et libèrent cette hormone.
= Îlots de Langerhans : petits groupes de cellules du pancréas qui fabriquent insuline et glucagon.
diabete-2 .1 .2 m | Elle ouvre des portes | Elle se fixe sur un récepteur. Des transporteurs montent à la surface de la cellule, et le glucose entre.
= GLUT4 : transporteur de glucose des muscles et de la graisse, commandé par l’insuline.
= Récepteur : molécule qui reconnaît une hormone précise, comme une serrure reconnaît sa clé.
glycemie .36 .58 | On stocke | Le muscle et le foie attachent les glucoses en longues chaînes.
= Glycogène : réserve de glucose, dans le foie et les muscles.
# Entre les repas : libérer
.58 .9 | Le glucagon | Les cellules alpha libèrent l’hormone opposée. Le foie défait ses réserves et rend du glucose au sang.
> Le muscle, lui, garde les siennes pour son propre usage.
.9 1 | Une régulation | Un écart déclenche une réponse, qui corrige l’écart.
= Rétrocontrôle négatif : réponse qui s’oppose à la variation de départ.
# À l’effort
effort .4 .88 | Le muscle ouvre seul | La contraction fait aussi monter les transporteurs, même avec peu d’insuline.
> Bouger fait donc baisser la glycémie.
# Quand le réglage casse
diabete-1 .18 .62 m | Type 1 : plus d’insuline | Les défenses détruisent les cellules bêta. Il faut en apporter chaque jour.
diabete-2 .2 .4 m | Type 2 : une porte qui répond mal | Le pancréas force pour compenser, puis s’épuise. Gènes, poids, âge et sédentarité s’additionnent.
R La glycémie monte > L’insuline est libérée > Les transporteurs font entrer le glucose > Il est stocké en glycogène > La glycémie baisse > Le glucagon fait libérer celui du foie
@t-stress
I Une voiture surgit. Vous avez sauté en arrière avant même d’avoir compris. Le stress vient de vous sauver.
# D’abord, repérer
stress 0 .14 | Le cerveau des émotions | L’amygdale reconnaît un danger et sonne l’alarme.
= Agent stresseur : ce qui déclenche la réaction de stress.
= Système limbique : ensemble de régions du cerveau liées aux émotions, dont l’amygdale.
# En quelques secondes : les nerfs
.14 .32 | Une ligne directe | Le message descend par la moelle et des nerfs, jusqu’au centre des glandes surrénales.
= Système nerveux sympathique : nerfs automatiques qui préparent le corps à l’action.
.32 .48 | L’adrénaline | Le cœur et le souffle accélèrent, le foie libère du glucose.
> Tout ce qu’il faut pour que les muscles agissent.
effort .2 .62 | Au même moment, dans le corps | Le sang part vers les muscles. La digestion attend.
# En quelques minutes : les hormones
stress .48 .68 | Une cascade | L’hypothalamus libère la CRH. L’hypophyse répond par l’ACTH, qui voyage dans le sang.
= Axe corticotrope : chaîne hypothalamus, hypophyse, surrénales.
.68 .86 | Le cortisol | Le bord des surrénales le produit. Il entretient la libération de glucose, et met en veille ce qui n’est pas urgent, comme l’immunité.
# S’arrêter
.86 1 | Il se freine lui-même | Le cortisol agit sur l’hypothalamus et l’hypophyse. La commande baisse.
= Rétrocontrôle négatif : le produit final freine sa propre commande.
> Le corps retrouve son équilibre : c’est la résilience.
# Donc, utile ou nuisible ?
.0 1 ~ | Utile, s’il est bref | Il aide à réagir, à se concentrer, à se dépasser. C’est la durée qui pose problème.
R L’amygdale repère le danger > Les nerfs déclenchent l’adrénaline en secondes > Le corps mobilise son énergie > La cascade CRH, ACTH, cortisol prend le relais > Le cortisol freine le cerveau > L’équilibre revient
@t-stress-chronique
I Une alarme est utile quand elle sonne une minute. Que se passe-t-il si elle sonne pendant des mois ?
# D’abord, la réaction normale
stress .48 1 | Le frein fonctionne | Le cortisol monte, puis freine le cerveau, et tout s’arrête.
= Cortisol : hormone qui maintient l’énergie disponible pendant un stress.
# L’alarme reste allumée
depression .2 .4 c | Trop fort ou trop long | Travail, conflits, isolement, maladie : le cerveau relance sans cesse la commande. Le frein s’use.
= Stress chronique : stress trop intense ou trop long, qui dépasse les capacités d’adaptation.
> Le cortisol reste élevé ou mal réglé.
# Ce que cela fait au cerveau
.1 .2 m | Avant | Les neurones sont reliés par une multitude de petites branches.
.4 .58 m | Après des mois | Dans la zone de la mémoire et dans celle des décisions, des branches disparaissent.
= Hippocampe : zone du cerveau essentielle à la mémoire.
= Cortex préfrontal : avant du cerveau, qui planifie et freine les impulsions.
> On retient moins bien, on se concentre mal, on réagit trop vite. L’alarme, elle, devient plus sensible.
# Ce que cela fait au corps
sommeil .3 .58 m | Le sommeil | On s’endort mal, on se réveille souvent. La fatigue aggrave le stress : un cercle.
hypertension .16 .56 m | Les artères | La tension monte. À la longue, le cœur et les vaisseaux souffrent.
depression .58 .78 c | L’humeur | Le risque d’anxiété et de dépression augmente.
> Ce n’est pas de la faiblesse : c’est une maladie, et elle se soigne.
# Revenir en arrière
.78 1 m | Les branches repoussent | C’est encore la plasticité. Sommeil, activité physique, proches et soutien psychologique y aident.
synapse .2 .72 | Des médicaments, avec prudence | Les benzodiazépines renforcent le GABA, un messager qui calme les neurones. Leur usage doit rester court.
= GABA : neurotransmetteur qui freine l’activité des neurones.
> Elles peuvent rendre dépendant. L’animation montre une synapse voisine : le principe est le même.
R Le stress dure > Le frein du cortisol s’use > Des connexions disparaissent dans le cerveau > Mémoire, sommeil et humeur se dégradent > La tension monte > Le soutien et le repos permettent de récupérer
`
