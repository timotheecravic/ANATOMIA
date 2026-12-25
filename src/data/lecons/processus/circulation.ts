/** Leçons guidées de physiologie : cœur et circulation. Format décrit dans lire.ts. */
export default `
@circulation
I Le sang fait le tour du corps sans jamais s’arrêter. Suivons-le, étape par étape, à partir du cœur.
# D’abord, l’idée générale
0 1 ~ | Une pompe, deux circuits | Le cœur est une double pompe. À droite, il envoie le sang vers les poumons. À gauche, il l’envoie vers tout le corps.
> Le sang passe donc deux fois par le cœur à chaque tour.
= Artère : vaisseau qui part du cœur.
= Veine : vaisseau qui revient au cœur.
# Vers les poumons
0 .07 | Arrivée à droite | Le sang revient du corps, pauvre en oxygène. Il entre dans la petite cavité droite du haut.
= Oreillette : petite cavité du haut du cœur, qui reçoit le sang.
.07 .15 | Il descend | Une porte s’ouvre. Le sang remplit la grande cavité droite.
= Ventricule : grande cavité du bas du cœur, qui pousse le sang dehors.
.15 .28 | Première poussée | Le ventricule droit se contracte. Le sang part vers les poumons.
.28 .36 | Il fait le plein | Dans les poumons, il prend de l’oxygène et laisse un déchet, le dioxyde de carbone.
> Il devient rouge vif.
+ Attention au piège : l’artère pulmonaire transporte du sang pauvre en oxygène. Une artère se définit par son sens, pas par son oxygène.
# Vers tout le corps
.36 .47 | Retour à gauche | Le sang riche en oxygène revient au cœur, cette fois du côté gauche.
.47 .54 | Le ventricule le plus fort | Il remplit le ventricule gauche. Sa paroi est la plus épaisse.
> Normal : c’est lui qui doit pousser jusqu’aux orteils.
.54 .74 | La grande poussée | Le sang part dans l’aorte, la plus grosse artère, puis dans des artères de plus en plus petites.
.74 .8 | Il donne | Dans des vaisseaux plus fins qu’un cheveu, l’oxygène passe aux cellules, et les déchets passent dans le sang.
= Capillaire : le plus fin des vaisseaux, où se font les échanges.
.8 1 | Il rentre | Les veines ramènent le sang au cœur, à droite. Et tout recommence.
R Corps > Cœur droit > Poumons : le sang prend l’oxygène > Cœur gauche > Aorte et organes : il donne l’oxygène > Veines, puis retour au cœur
Q Où le sang prend-il l’oxygène ? | Dans les poumons | Dans le cœur | Dans le foie | Le cœur ne fait que pousser : ce sont les poumons qui rechargent le sang.
Q Pourquoi le ventricule gauche est-il plus épais ? | Il envoie le sang dans tout le corps | Il contient plus de sang | Il bat plus souvent | Le droit ne pousse que jusqu’aux poumons, tout proches.
@coeur
I Un battement dure moins d’une seconde. Pourtant, il se passe beaucoup de choses. On va le ralentir.
# D’abord, comment c’est fait
0 1 ~ | Quatre cavités | Deux petites en haut, les oreillettes, reçoivent le sang. Deux grandes en bas, les ventricules, le poussent dehors.
.6 .8 | Des portes à sens unique | Entre elles, des valves s’ouvrent dans un seul sens. Personne ne les commande : c’est la pression du sang qui les pousse.
= Valve : porte du cœur qui ne laisse passer le sang que dans un sens.
# Un battement au ralenti
.6 1 | 1. Il se remplit | Le cœur est détendu. Les portes du haut sont ouvertes et le sang descend dans les ventricules.
= Diastole : moment où le cœur est relâché et se remplit.
0 .125 | 2. Le petit coup de pouce | Les oreillettes se contractent et poussent les dernières gouttes.
> Les ventricules sont pleins, prêts à pousser.
.125 .19 | 3. Premier bruit : « boum » | Les ventricules se serrent. La pression monte et claque les portes du haut.
> Pendant un instant, toutes les portes sont fermées.
.19 .5 | 4. Le sang jaillit | La pression devient assez forte pour ouvrir les portes de sortie. Le sang part vers le corps et les poumons.
= Systole : moment où le cœur se contracte et éjecte le sang.
.5 .6 | 5. Deuxième bruit : « tac » | Les ventricules se relâchent. Le sang voudrait revenir : il claque les portes de sortie.
+ Premier bruit : valves mitrale et tricuspide. Deuxième bruit : valves aortique et pulmonaire. Quand le cœur accélère, c’est surtout la diastole qui raccourcit.
R Le cœur se remplit > Les oreillettes terminent le remplissage > Les ventricules se serrent : « boum » > Le sang est éjecté > Il se relâche : « tac » > Et il se remplit de nouveau
Q Qu’est-ce qui fait le bruit du cœur ? | Les valves qui se ferment | Le sang qui frotte | Le muscle qui grince | « Boum » pour les portes du haut, « tac » pour celles de sortie.
Q Qui ouvre et ferme les valves ? | La pression du sang | Le cerveau | De petits muscles qui les tirent | Une valve est poussée, comme une porte par le vent.
@coronaires
I Le cœur est rempli de sang, mais il ne s’en nourrit pas directement. Il a ses propres artères.
# D’abord, une question
coeur 0 1 ~ | Un muscle qui ne se repose jamais | Le cœur bat environ cent mille fois par jour. Il lui faut donc beaucoup d’oxygène, sans interruption.
> Or le sang de ses cavités ne fait que passer.
# Ses propres vaisseaux
coronaires 0 1 ~ | Une couronne autour du cœur | Deux artères naissent au tout début de l’aorte. Elles courent à la surface, puis plongent dans le muscle.
= Artères coronaires : artères qui apportent le sang au muscle du cœur.
0 .5 | Quand il se contracte | Le muscle serre ses propres vaisseaux. Le sang a du mal à y entrer.
> Comme un tuyau d’arrosage que l’on écrase.
.5 1 | Quand il se relâche | Les vaisseaux se rouvrent, le sang s’y engouffre.
> Le cœur se nourrit donc surtout entre deux battements.
+ Quand il accélère, ce temps de repos raccourcit alors que les besoins augmentent : les coronaires s’élargissent pour compenser.
# Si une artère se bouche
infarctus .44 .6 c | L’infarctus | Le muscle situé derrière ne reçoit plus d’oxygène. Aucun autre chemin ne suffit à le secourir.
> Voilà pourquoi ces petites artères sont si importantes.
R Le cœur travaille sans arrêt > Il a besoin de son propre sang > Les coronaires l’apportent > Quand il se serre, elles sont écrasées > Quand il se relâche, elles se remplissent
Q À quel moment le muscle du cœur est-il le mieux nourri ? | Quand il se relâche | Quand il se contracte | Quand on dort seulement | La contraction écrase ses propres vaisseaux.
Q D’où partent les artères coronaires ? | Du tout début de l’aorte | Du poumon | Des veines caves | Elles sont servies en premier.
@retour-veineux
I Le sang des pieds doit remonter plus d’un mètre pour rejoindre le cœur. Le cœur ne l’aspire pas : c’est le mollet qui aide.
# D’abord, le problème
circulation .8 1 | Remonter la pente | Dans les veines, le sang n’a presque plus de pression. Debout, son poids le tire vers le bas.
= Veine : vaisseau qui ramène le sang au cœur.
# La solution
retour-veineux 0 1 ~ | Une pompe dans la jambe | Les veines profondes passent entre les muscles du mollet. Et elles ont des portes à sens unique.
= Valvule : petite porte dans une veine, qui empêche le sang de redescendre.
0 .45 | Le mollet se serre | Il gonfle et presse les veines. Le sang ne peut aller que vers le haut : les portes du bas sont fermées.
.45 1 | Le mollet se relâche | Le sang voudrait redescendre, mais les portes du haut se ferment. La veine se remplit par le bas.
> À chaque pas, le sang monte d’un étage.
+ La respiration aide aussi : à l’inspiration, la pression baisse dans le thorax et attire le sang.
# À quoi ça sert de le savoir
varices .36 .56 m | Quand les portes ferment mal | Le sang redescend et la veine gonfle : ce sont les varices.
> D’où les jambes lourdes le soir.
retour-veineux 0 1 ~ | Bouger, tout simplement | Rester debout ou assis sans bouger arrête la pompe. Quelques pas suffisent à la relancer.
R Le sang des jambes doit remonter > Le mollet se contracte et presse les veines > Le sang monte > Les valvules se ferment derrière lui > Marcher recommence le cycle
Q Que se passe-t-il si l’on reste assis des heures ? | La pompe du mollet s’arrête et le sang stagne | Le sang circule mieux | Le cœur s’arrête | D’où l’intérêt de marcher pendant un long voyage.
Q À quoi servent les valvules ? | À empêcher le sang de redescendre | À filtrer le sang | À fabriquer du sang | Ce sont des portes à sens unique.
@capillaires
I C’est ici que le sang fait enfin son travail : donner aux cellules ce dont elles ont besoin, et reprendre leurs déchets.
# D’abord, où sommes-nous ?
circulation .54 .8 | Au bout des artères | Les artères se divisent jusqu’à devenir plus fines qu’un cheveu. Ce sont les capillaires.
> Presque toutes nos cellules en ont un tout près d’elles.
= Capillaire : le plus fin des vaisseaux, où se font les échanges.
# Les échanges
capillaires 0 .2 | Le sang ralentit | Les globules rouges passent un par un. La paroi est d’une finesse extrême : une seule couche de cellules.
> Ils ont le temps d’échanger.
.2 .5 | Il donne | L’oxygène et le sucre quittent le sang et vont vers les cellules. Ils vont là où il y en a le moins.
= Diffusion : déplacement naturel d’une substance, de là où il y en a beaucoup vers là où il y en a peu.
.5 .75 | Il reprend | Les cellules rejettent du dioxyde de carbone. Il fait le chemin inverse, pour la même raison.
.75 1 | Un peu d’eau s’échappe | La pression pousse de l’eau dehors. Une grande partie revient. Le reste est récupéré par d’autres vaisseaux.
+ Ce sont les vaisseaux lymphatiques. Les protéines du sang retiennent l’eau : c’est la pression oncotique.
R Le sang arrive et ralentit > L’oxygène et le sucre passent aux cellules > Les déchets passent dans le sang > Un peu d’eau s’échappe > La lymphe la récupère
Q Qu’est-ce qui pousse l’oxygène vers les cellules ? | Il va de là où il est abondant vers là où il manque | Une pompe | Le cerveau | C’est la diffusion : elle ne demande aucun effort.
Q Pourquoi la paroi des capillaires est-elle si fine ? | Pour que les échanges soient faciles | Pour être légère | Pour casser plus vite | Une seule couche de cellules sépare le sang des tissus.
@electricite-coeur
I Le cœur bat tout seul. Il fabrique son propre courant électrique, et l’électrocardiogramme le dessine.
# D’abord, qui donne l’ordre ?
electricite-coeur 0 1 ~ | Un cœur autonome | Le cerveau ne lance pas les battements. Il peut seulement les accélérer ou les ralentir.
> L’ordre vient d’un petit groupe de cellules, dans le cœur lui-même.
# Le trajet du signal
0 .13 | 1. L’étincelle | En haut à droite, le nœud sinusal lance le signal, tout seul, environ une fois par seconde.
= Nœud sinusal : zone du cœur qui lance chaque battement. C’est le stimulateur naturel.
.13 .27 | 2. Les oreillettes | Le signal s’étend dans les deux cavités du haut, qui se contractent. Sur le tracé, c’est la première petite vague.
> On l’appelle l’onde P.
.27 .42 | 3. Une pause volontaire | Le signal passe par un relais lent. Le tracé reste plat.
> Les ventricules ont le temps de finir de se remplir.
.42 .58 | 4. Les ventricules | Il descend très vite jusqu’à la pointe, puis remonte les parois. Le tracé fait un grand pic.
> C’est le QRS : les ventricules se contractent.
.58 .8 | 5. La recharge | Les cellules se préparent pour le prochain signal. C’est la dernière vague, l’onde T.
.8 1 | 6. Le repos | Rien ne se passe. Le cœur se remplit, jusqu’à l’étincelle suivante.
+ Le relais est le nœud atrio-ventriculaire ; les câbles rapides sont le faisceau de His et les fibres de Purkinje.
R Le nœud sinusal lance le signal > Les oreillettes se contractent (P) > Une courte pause > Les ventricules se contractent (QRS) > Les cellules se rechargent (T) > Repos
Q Que montre le grand pic du tracé ? | La contraction des ventricules | La respiration | La fermeture des yeux | Le ventricule est gros : son signal est le plus grand.
Q À quoi sert la petite pause du signal ? | À laisser les ventricules se remplir | À reposer le cerveau | À économiser du sang | Sans elle, tout se contracterait en même temps.
@tension
I Quand on se lève, le sang tombe dans les jambes. En deux secondes, le corps corrige tout, sans qu’on y pense.
# D’abord, qu’est-ce que la tension ?
hypertension 0 .16 m | La poussée du sang | La tension, c’est la force avec laquelle le sang appuie sur la paroi des artères.
> Trop faible, le sang n’atteint plus le cerveau. Trop forte, elle abîme les artères.
# On se lève
tension 0 .12 | Assis, tout est stable | Des capteurs dans le cou et près du cœur mesurent la tension à chaque battement.
= Barorécepteur : capteur qui mesure l’étirement de la paroi des artères.
.12 .28 | Debout, elle chute | Le poids du sang l’entraîne vers les jambes. Il en revient moins au cœur.
.28 .42 | Les capteurs le remarquent | La paroi des artères est moins tendue. Ils envoient moins de signaux.
.42 .54 | Le cerveau décide | À la base du cerveau, un centre compare : ce n’est pas assez. Il change ses ordres.
= Bulbe : base du cerveau, qui règle le cœur et la respiration.
.54 .78 | Le corps corrige | Le cœur accélère et les petits vaisseaux se resserrent. La pression remonte.
.78 1 | C’est réglé | La tension est revenue. Les capteurs se calment, et le cœur aussi.
+ C’est le baroréflexe. Le résultat freine la cause : on parle de rétrocontrôle négatif.
# Et si la tête tourne ?
tension .12 .54 | La correction est en retard | Manque d’eau, chaleur, médicament, âge : le réflexe est plus lent. Le cerveau manque de sang un instant.
> Se rasseoir, puis se lever en deux temps.
R On se lève > Le sang descend dans les jambes > La tension baisse > Des capteurs préviennent le cerveau > Le cœur accélère, les vaisseaux se serrent > La tension remonte
Q Pourquoi la tête tourne-t-elle parfois au lever ? | Le cerveau manque de sang un court instant | On a mal aux yeux | On respire trop | La correction arrive avec un peu de retard.
Q Où sont les capteurs de tension ? | Dans les grosses artères du cou et près du cœur | Dans les pieds | Dans l’estomac | Ils surveillent le sang qui part vers le cerveau.
@effort
I Dès que l’on court, le corps se réorganise : le cœur accélère et le sang change de destination.
# D’abord, au repos
0 .2 | Chacun reçoit sa part | Le cœur envoie environ cinq litres par minute. Les muscles n’en reçoivent qu’un cinquième.
= Débit cardiaque : quantité de sang que le cœur envoie en une minute.
# On se met à courir
.2 .4 | Départ | Le cœur bat plus vite, et chaque battement envoie plus de sang. Le souffle devient plus ample.
> Plus d’oxygène entre, plus d’oxygène circule.
.4 .62 | Le sang change de route | Les petites artères des muscles s’ouvrent. Celles de la digestion et des reins se resserrent.
> Comme si l’on ouvrait et fermait des robinets.
.62 .88 | À fond | Le débit triple, au moins. Les muscles reçoivent plus des deux tiers du sang. Le cerveau garde sa part.
> Voilà pourquoi courir juste après un gros repas est désagréable.
+ Débit = fréquence × volume éjecté à chaque battement. Les deux augmentent.
.88 1 | On s’arrête | Le cœur ralentit peu à peu. Il faut encore apporter de l’oxygène et évacuer la chaleur.
# Et l’entraînement ?
coeur 0 1 ~ | Un cœur plus efficace | Avec l’endurance, chaque battement envoie plus de sang. Pour le même effort, il bat donc moins vite.
> D’où un pouls souvent bas au repos chez les sportifs.
R On court > Les muscles réclament de l’oxygène > Le cœur bat plus vite et plus fort > Le sang part vers les muscles > La digestion attend > À l’arrêt, tout redescend
Q Pourquoi un sportif a-t-il souvent un pouls lent au repos ? | Chaque battement envoie plus de sang | Son cœur est fatigué | Il a moins de sang | Il lui faut donc moins de battements.
Q Quel organe garde toujours sa part de sang ? | Le cerveau | L’estomac | Les reins | Il ne supporte pas d’en manquer.
@atherosclerose
I Avec les années, du gras peut s’installer dans la paroi des artères. Il forme des plaques, sans bruit.
# D’abord, une artère en bonne santé
0 .14 | Un tuyau vivant | Une artère n’est pas un simple tuyau. Sa paroi est souple, et l’intérieur est tapissé de cellules bien lisses.
> Le sang glisse sans s’accrocher.
= Artère : vaisseau qui emmène le sang du cœur vers les organes.
# La plaque se construit
.14 .34 | Le cholestérol entre dans la paroi | Il voyage dans le sang, emballé dans de petites billes. Tabac, tension et sucre abîment la paroi, et les billes la traversent.
= LDL : petite bille qui transporte le cholestérol. En excès, elle se dépose dans les artères.
.34 .54 | Les nettoyeurs débordés | Des globules blancs viennent avaler ce gras. Ils en mangent tellement qu’ils gonflent et meurent sur place.
> Au lieu de nettoyer, ils s’ajoutent au tas.
.54 .76 | Une bosse et son couvercle | Le corps recouvre l’amas d’une couche fibreuse. La bosse grossit et le passage se rétrécit.
# Le moment dangereux
.76 1 | Le couvercle se déchire | Le sang touche le gras et forme un caillot.
> Dans une artère du cœur, c’est l’infarctus. Dans une artère du cerveau, c’est l’AVC.
+ Bouger, ne pas fumer, et traiter la tension ou le cholestérol quand il le faut ralentissent ce processus.
R La paroi de l’artère est abîmée > Le cholestérol y entre > Des globules blancs s’en gorgent > Une plaque se forme > Son couvercle se déchire > Un caillot bouche l’artère
Q Sent-on ses artères se boucher ? | Non, pas avant un stade avancé | Oui, dès le début | Oui, surtout le matin | Une artère peut être rétrécie de moitié sans aucun signe.
Q Pourquoi une plaque devient-elle soudain dangereuse ? | Elle se déchire et un caillot se forme dessus | Elle change de couleur | Elle devient plus lisse | C’est le caillot qui bouche brusquement l’artère.
`
