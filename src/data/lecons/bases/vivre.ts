/** Leçons « Les bases » : l’équilibre du corps, puis les sens. Format décrit dans ../lire.ts. */
export default `
@homeostasie
I Il fait froid, on court, on mange : tout change autour de nous. À l’intérieur du corps, presque rien ne change. C’est l’homéostasie.
# Rester stable
0 .24 | Une zone normale | La température, le sucre du sang ou la pression bougent un peu, sans arrêt, autour d’une valeur idéale.
= Homéostasie : maintien de l’équilibre à l’intérieur du corps.
> Nos cellules ne travaillent bien que dans cette zone.
.24 .4 | Un écart | Un effort, un repas ou le froid fait sortir la valeur de sa zone.
# La boucle qui corrige
.4 .66 | Mesurer, décider, agir | Un capteur mesure. Un centre compare avec la bonne valeur. Un organe corrige.
= Capteur : cellule ou organe qui mesure une valeur.
= Effecteur : organe qui agit pour corriger, comme un muscle ou une glande.
.66 1 | S’arrêter à temps | Quand la valeur revient dans sa zone, la correction s’éteint d’elle-même.
> Comme un chauffage qui se coupe quand la pièce est assez chaude.
= Rétrocontrôle négatif : correction qui va dans le sens contraire de l’écart, puis s’arrête.
# Quatre équilibres à connaître
temperature .18 .52 c | La température | Trop chaud ? La peau rougit et transpire. Trop froid ? On frissonne. Le corps reste près de 37 °C.
glycemie .2 .9 | Le sucre du sang | L’insuline range le sucre après un repas. Le glucagon le ressort entre les repas.
= Glycémie : quantité de glucose dans le sang.
tension .12 .78 @-.2,.14,0,.74 | La pression du sang | On se lève : le sang descend dans les jambes. Des capteurs le sentent, le cœur accélère, les vaisseaux se serrent.
effort 0 .62 | Le rythme du cœur | À l’effort, il accélère pour apporter plus d’oxygène. Au repos, il redescend.
# Quand la boucle ne suffit plus
glycemie 0 .36 | Un exemple | Dans le diabète, l’insuline manque ou agit mal. Le sucre reste trop haut dans le sang.
> Beaucoup de maladies sont des équilibres perdus.
R Une valeur sort de sa zone > Un capteur la mesure > Un centre compare > Un organe corrige > La valeur revient > La correction s’arrête
Q Que veut dire homéostasie ? | Garder l’équilibre à l’intérieur du corps | Grandir | Se reproduire | La température ou le sucre du sang restent dans une zone normale.
Q Dans quel ordre travaille la boucle ? | Mesurer, décider, agir | Agir, mesurer, décider | Décider, agir, mesurer | Le capteur mesure, le centre décide, l’organe agit.
Q Quand la valeur est revenue à la normale, la correction… | S’arrête | Continue | S’inverse pour toujours | C’est le rétrocontrôle négatif.
@milieu-interieur
I Nos cellules ne touchent presque jamais l’extérieur. Elles vivent dans un liquide, une petite mer intérieure que le corps entretient sans arrêt.
# Une mer intérieure
0 .2 | Un liquide autour des cellules | Chaque cellule baigne dans un liquide salé. Elle y prend ce dont elle a besoin et y rejette ses déchets.
= Milieu intérieur : liquides du corps situés hors des cellules, c’est-à-dire le plasma, la lymphe et le liquide entre les cellules.
= Liquide interstitiel : liquide qui baigne les cellules.
capillaires .2 1 | Le sang le renouvelle | Les capillaires passent tout près. L’eau, l’oxygène et les nutriments en sortent, les déchets y entrent.
> Sans cette circulation, les cellules s’étoufferaient dans leurs déchets.
# Ce qui entre
milieu-interieur .2 .4 | L’oxygène | Il entre par les poumons.
.4 .6 | L’eau et les nutriments | Ils entrent par l’intestin.
# Ce qui sort
.6 1 | Les déchets | Le dioxyde de carbone sort par les poumons. Les autres déchets sortent surtout par les reins, avec l’eau en trop.
lymphe 0 1 | Le trop-plein | Un peu de liquide reste entre les cellules. La lymphe le ramène au sang.
> S’il s’accumule, la zone gonfle : c’est un œdème.
= Œdème : gonflement dû à un excès de liquide entre les cellules.
# L’eau du corps
milieu-interieur 0 .2 | Dedans et dehors | Environ deux tiers de l’eau du corps sont dans les cellules. Le tiers restant forme le milieu intérieur.
> Tout le travail du cœur, des poumons, de l’intestin et des reins sert à garder ce milieu propre et stable.
+ L’idée de milieu intérieur vient du médecin Claude Bernard, au XIXᵉ siècle. Le mot homéostasie a été proposé plus tard par Walter Cannon.
R Le sang apporte oxygène et nutriments > Le liquide interstitiel les donne aux cellules > Les cellules rejettent leurs déchets > Le sang et la lymphe les emportent > Poumons et reins les éliminent
Q Dans quoi baignent nos cellules ? | Dans le liquide interstitiel | Dans l’air | Dans l’urine | Le sang le renouvelle à travers la paroi des capillaires.
Q Par où sort le dioxyde de carbone ? | Par les poumons | Par l’intestin | Par la peau seulement | Le sang l’apporte aux alvéoles, puis on l’expire.
Q Où se trouve la plus grande partie de l’eau du corps ? | Dans les cellules | Dans le sang | Dans la vessie | Environ les deux tiers.
@acide-base
I Le corps fabrique de l’acide toute la journée. Pourtant, l’acidité du sang ne change presque pas. Trois défenses y veillent.
# Une zone très étroite
0 .2 | Mesurer l’acidité | On la mesure avec le pH. Plus il est bas, plus c’est acide. Celui du sang reste entre 7,35 et 7,45.
= pH : mesure de l’acidité. 7 est neutre, en dessous c’est acide, au-dessus c’est basique.
> En dehors de cette zone, les protéines des cellules travaillent mal.
.2 .4 | D’où vient l’acide ? | Les cellules en produisent en utilisant les nutriments. Le dioxyde de carbone devient lui aussi un acide dans le sang.
# Trois défenses, de la plus rapide à la plus lente
.4 .58 | 1. Le tampon, en secondes | Dans le sang, le bicarbonate capte l’acide, comme une éponge.
= Tampon : substance qui absorbe un excès d’acide ou de base, et limite les variations du pH.
.58 .8 | 2. La respiration, en minutes | On respire plus fort. On rejette plus de dioxyde de carbone.
> Moins de dioxyde de carbone, donc moins d’acide.
.8 1 | 3. Les reins, en heures ou en jours | Ils rejettent l’acide dans l’urine et refont du bicarbonate.
> C’est la seule défense qui débarrasse le corps des acides que l’on ne peut pas expirer.
# Et pendant un sprint ?
effort .4 1 | Un essoufflement utile | L’effort intense produit beaucoup d’acide. On continue de souffler fort après l’arrivée.
> Cela aide à ramener le pH à la normale.
nephron .65 1 | Le rein finit le travail | Dans le petit tube, les cellules versent l’acide en trop dans l’urine.
# Quand l’équilibre se perd
acide-base .2 .4 | Trop acide ou trop basique | Si l’acide l’emporte, on parle d’acidose. Si c’est l’inverse, d’alcalose. Les deux demandent un avis médical.
= Acidose : excès d’acide dans le corps.
= Alcalose : excès de base, ou manque d’acide, dans le corps.
R Les cellules produisent de l’acide > Le bicarbonate le capte > Les poumons rejettent du dioxyde de carbone > Les reins éliminent le reste > Le pH reste stable
Q Quel est le pH normal du sang ? | Entre 7,35 et 7,45 | Entre 5 et 6 | Entre 8 et 9 | Il est donc très légèrement basique.
Q Quelle défense agit la première ? | Le tampon du sang | Les reins | La digestion | Le bicarbonate agit en quelques secondes.
Q Pourquoi respire-t-on plus fort quand le sang devient acide ? | Pour rejeter du dioxyde de carbone | Pour avaler de l’air | Pour refroidir le nez | Dans le sang, le dioxyde de carbone se transforme en acide.
@sens-generaux
I On parle de cinq sens, mais le corps en a bien plus. Certains sont partout dans le corps. D’autres ont leur propre organe.
# Comment on sent
voie-sensitive 0 .55 | D’abord, un capteur | Un capteur transforme une pression, une chaleur ou une lumière en signal nerveux.
= Récepteur sensoriel : cellule ou terminaison nerveuse qui transforme une stimulation en signal.
= Stimulus : ce qui déclenche une réponse, comme un son, une pression ou une odeur.
.55 1 | Ensuite, le cerveau | Le signal remonte jusqu’au cerveau. C’est là seulement que l’on sent vraiment.
> L’organe capte, le cerveau perçoit.
# Les sensations générales
* s:peau ; peau=1 ; .3 1.5 | Présentes presque partout | Leurs capteurs sont dans la peau, les muscles, les articulations et les organes.
peau .76 1 | Le toucher et la pression | Des capteurs en surface sentent un effleurement. D’autres, plus profonds, sentent une pression ou une vibration.
temperature .18 .68 c | Le chaud et le froid | Des terminaisons nerveuses différentes répondent à l’un et à l’autre.
douleur 0 .84 | La douleur | Elle prévient d’un danger pour le corps.
= Nocicepteur : capteur qui répond à ce qui abîme ou risque d’abîmer le corps.
> On retire la main avant même d’y penser.
reflexe 0 .42 | La position du corps | Des capteurs dans les muscles et les tendons disent où sont vos bras et vos jambes, même les yeux fermés.
= Proprioception : sens de la position et du mouvement du corps.
# Les sens qui ont leur organe
lumiere 0 1 | La vue | L’œil capte la lumière.
son 0 1 | L’ouïe | L’oreille capte les vibrations de l’air.
equilibre .12 .6 | L’équilibre | L’oreille interne sent aussi quand la tête tourne ou penche.
odorat 0 .64 | L’odorat | Le haut du nez capte les molécules de l’air.
gout 0 .82 | Le goût | La langue capte les molécules dissoutes dans la salive.
> Une forme d’énergie différente pour chaque sens, mais toujours le même langage à l’arrivée : le signal nerveux.
R Un stimulus arrive > Un capteur le transforme en signal > Un nerf le transporte > Le cerveau l’interprète > On perçoit
Q Laquelle est une sensation générale ? | La douleur | La vue | L’odorat | Elle peut venir de presque tout le corps, sans organe spécial.
Q Quel sens dit où sont vos jambes les yeux fermés ? | La proprioception | L’ouïe | Le goût | Ses capteurs sont dans les muscles, les tendons et les articulations.
Q Où perçoit-on vraiment une sensation ? | Dans le cerveau | Dans la peau | Dans le nerf | Le capteur ne fait qu’envoyer un signal.
@oeil-interieur
I L’œil est une boule de deux centimètres et demi environ. Trois enveloppes l’entourent, deux liquides le remplissent, et une lentille fait la mise au point.
# De l’avant vers l’arrière
oeil-coupe 0 .14 | L’œil ouvert en deux | La lumière entre par l’avant, traverse des parties transparentes et arrive au fond.
* cornea iris lens ; sens=.12 squelette=.1 ; .5 1.5 | Trois pièces à l’avant | La cornée, transparente. L’iris, coloré. Le cristallin, juste derrière.
= Pupille : trou au centre de l’iris. Il s’élargit dans le noir.
# Trois enveloppes
oeil-coupe .14 .32 | 1. Celle qui protège | La sclère, blanche et solide. À l’avant, elle devient la cornée, transparente et bombée.
= Sclère : blanc de l’œil.
.32 .54 | 2. Celle qui nourrit | La choroïde, pleine de vaisseaux. À l’avant, elle forme le corps ciliaire et l’iris.
= Choroïde : couche de vaisseaux qui nourrit la rétine.
= Corps ciliaire : anneau qui règle la forme du cristallin et fabrique le liquide de l’avant de l’œil.
.54 .72 | 3. Celle qui voit | La rétine, fine et fragile, tapisse le fond.
= Rétine : couche nerveuse qui transforme la lumière en signal.
# Les liquides
.72 1 | Deux chambres et un gel | L’humeur aqueuse remplit les deux petites chambres, devant et derrière l’iris. Le corps vitré, un gel, remplit tout l’arrière.
= Humeur aqueuse : liquide clair de l’avant de l’œil, sans cesse renouvelé.
= Corps vitré : gel transparent qui garde à l’œil sa forme.
humeur-aqueuse 0 1 | Un liquide qui circule | Le corps ciliaire le fabrique, il passe par la pupille, puis il s’évacue sur le bord.
> S’il s’évacue mal, la pression peut monter et abîmer le nerf optique.
# La mise au point
lumiere .2 .48 | Le cristallin se bombe | Pour voir de près, le corps ciliaire se contracte et le cristallin s’arrondit.
> L’image tombe juste sur la rétine.
# Le fond de l’œil, au microscope
retine 0 .32 | Trois étages de cellules | La lumière les traverse avant d’atteindre celles qui la captent, tout au fond.
.32 .66 | Le signal remonte | Les photorécepteurs préviennent des cellules relais, qui préviennent les neurones du nerf optique.
= Bâtonnet : cellule qui voit dans la pénombre, sans couleur.
= Cône : cellule qui voit les couleurs et les détails, quand il y a assez de lumière.
.66 1 | La macula et la fovéa | Au centre de la rétine, la macula sert à lire et à reconnaître un visage. En son creux, la fovéa n’a que des cônes.
= Macula : zone centrale de la rétine, celle de la vision précise.
= Fovéa : petit creux au centre de la macula, où l’on voit le plus net.
> Pour bien voir un détail, on tourne l’œil pour le placer sur la fovéa.
oeil-coupe .54 .72 | Le point aveugle | Là où le nerf optique quitte l’œil, il n’y a aucun photorécepteur. On n’y voit rien, mais le cerveau complète.
= Papille optique : endroit où le nerf optique sort de l’œil.
R La lumière traverse la cornée > Elle passe par la pupille > Le cristallin fait la mise au point > La rétine crée un signal > Le nerf optique le porte au cerveau
Q Quelle partie de l’œil est transparente et bombée, tout à l’avant ? | La cornée | La sclère | La choroïde | Elle prolonge la sclère et laisse entrer la lumière.
Q Quelle zone sert à lire ? | La macula | La papille optique | L’iris | Et son centre, la fovéa, est le point le plus précis.
Q Que nourrit la choroïde ? | La rétine | La cornée | Les paupières | C’est la couche riche en vaisseaux.
@oreille-interieur
I L’oreille n’est pas seulement ce que l’on voit. Elle a trois parties, et la plus importante est cachée dans l’os du crâne.
# Trois parties
oreille-coupe 0 .16 | Du dehors vers le dedans | L’oreille externe reçoit, la moyenne transmet, l’interne transforme.
.16 .32 | L’oreille externe | Le pavillon et le conduit guident le son jusqu’au tympan.
= Pavillon : partie visible de l’oreille, faite de cartilage et de peau.
= Tympan : fine membrane qui vibre avec le son.
# L’oreille moyenne : trois petits os
* malleus incus stapes ; squelette=.1 sens=.3 ; 1.4 1.5 | Le marteau, l’enclume et l’étrier | Les plus petits os du corps. Le marteau touche le tympan, l’étrier touche l’oreille interne.
= Osselets : les trois petits os de l’oreille moyenne.
oreille-coupe .32 .52 | Un levier et un piston | Le tympan vibre, les osselets bougent, et l’étrier pousse une petite fenêtre.
= Fenêtre ovale : ouverture fermée par l’étrier, à l’entrée de l’oreille interne.
> La force d’une grande membrane se concentre sur une toute petite : la pression augmente.
+ L’étrier a une tête, deux branches et une base. C’est la base qui ferme la fenêtre ovale.
.32 .52 | Une pièce pleine d’air | Un canal, la trompe d’Eustache, la relie à l’arrière du nez. Il s’ouvre quand on avale.
> En avion, avaler aide donc à déboucher les oreilles.
# L’oreille interne : du liquide et des cils
.52 .74 | Trois pièces | La cochlée sert à entendre. Le vestibule et les trois canaux servent à l’équilibre.
= Cochlée : tube enroulé comme un escargot, où le son devient un signal.
cochlee-coupe 0 .36 | Une onde dans le liquide | L’étrier pousse. Le liquide bouge et fait onduler une membrane.
.36 .62 | Des cils qui se penchent | Sur cette membrane, des cellules à cils montent et descendent. Leurs cils se plient.
= Cellule ciliée : cellule de l’oreille interne qui transforme un mouvement en signal.
> Un signal électrique naît. Ces cellules ne repoussent pas : un bruit trop fort les détruit pour toujours.
.62 1 | Grave ou aigu | L’entrée de la cochlée répond aux sons aigus, le bout aux sons graves.
oreille-coupe .74 1 | Vers le cerveau | Le nerf emporte les signaux.
# L’équilibre
equilibre .12 .6 | La tête tourne | Le liquide des canaux reste en retard et penche d’autres cils.
> Le cerveau sait que l’on tourne, même les yeux fermés.
R Le son entre dans le conduit > Le tympan vibre > Les osselets poussent la fenêtre ovale > Le liquide ondule > Les cils se plient > Le nerf prévient le cerveau
Q Où se trouvent le marteau, l’enclume et l’étrier ? | Dans l’oreille moyenne | Dans l’oreille interne | Dans le pavillon | Ils sont entre le tympan et la fenêtre ovale.
Q Que pousse l’étrier ? | La fenêtre ovale | Le tympan | Le pavillon | Derrière elle commence le liquide de l’oreille interne.
Q Quelles parties servent à l’équilibre ? | Le vestibule et les canaux | Le tympan et le conduit | Les osselets | La cochlée, elle, sert à entendre.
@nez-langue
I Le nez et la langue font le même travail : reconnaître des molécules. L’un les prend dans l’air, l’autre dans la salive.
# La langue
* tongue vallate-papillae fungiform-papillae ; digestif=1 squelette=.2 ; .4 1.1 | Un muscle couvert de reliefs | Ces petits reliefs s’appellent des papilles.
= Papille : petit relief à la surface de la langue.
langue-coupe 0 .25 | Celles qui râpent | Les papilles filiformes, en pointe, sont les plus nombreuses. Elles tiennent les aliments, mais ne sentent pas le goût.
.25 .5 | Celles qui goûtent | Les fongiformes, en champignon, et les caliciformes, plus grosses, au fond de la langue. Elles portent les bourgeons du goût.
= Bourgeon du goût : petit groupe de cellules qui reconnaît les saveurs.
+ Des papilles foliées, sur les bords, en portent aussi. On en trouve quelques-uns sur le palais, l’épiglotte et le pharynx.
.5 1 | Entrer par le pore | Le goût, dissous dans la salive, entre par une petite ouverture. Les cellules préviennent le nerf.
= Pore du goût : ouverture au sommet du bourgeon.
> Une langue bien sèche ne sent presque rien.
# Cinq saveurs
gout .28 .82 | Sucré, salé, acide, amer, umami | Toutes les zones qui portent des bourgeons reconnaissent les cinq saveurs.
= Umami : saveur des bouillons, des viandes et des fromages.
> La vieille carte de la langue, avec une zone par saveur, est donc fausse.
* palatine-tonsil epiglottis tongue ; lymphatique=.1 digestif=.15 respiratoire=.1 squelette=.2 ; 1 1.4 | Les voisines | Au fond, les amygdales surveillent les microbes. L’épiglotte ferme le passage de l’air quand on avale.
= Épiglotte : petit clapet de cartilage au-dessus du larynx.
# Le nez
odorat 0 .26 | L’air monte | Une partie de l’air inspiré passe tout en haut du nez, au-dessus du cornet supérieur.
= Cornet : repli osseux du nez, couvert de muqueuse, qui guide et réchauffe l’air.
.26 .46 | Capter dans le mucus | Les molécules se dissolvent dans le mucus et touchent les cils de neurones spécialisés.
= Chimiorécepteur : capteur qui reconnaît une molécule.
.46 .64 | Traverser l’os | Les fils de ces neurones passent par de petits trous de l’os et forment le nerf olfactif, le premier nerf crânien.
.64 1 | Arriver au cerveau | Le message rejoint vite des zones liées à la mémoire et aux émotions.
> Une odeur peut donc réveiller un souvenir ancien.
# Les deux ensemble
gout .55 1 | Ce que l’on appelle le goût | La langue donne la saveur, le nez donne l’arôme. Le cerveau réunit les deux.
> Nez bouché, les aliments paraissent fades.
R Une molécule se dissout > Elle touche un capteur > Un nerf prévient le cerveau > Le cerveau réunit saveur et odeur > On reconnaît l’aliment
Q Quelles papilles ne sentent pas le goût ? | Les filiformes | Les fongiformes | Les caliciformes | Elles râpent et tiennent les aliments.
Q La pointe de la langue ne sent-elle que le sucré ? | Non, elle sent toutes les saveurs | Oui, seulement le sucré | Elle ne sent rien | La carte des saveurs est une idée reçue.
Q Pourquoi les aliments semblent-ils fades quand on est enrhumé ? | L’odeur n’arrive plus en haut du nez | La langue est cassée | La salive disparaît | L’arôme vient surtout du nez.
`
