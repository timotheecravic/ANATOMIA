/** Cours guidés de SVT, cycle 4. Format décrit dans ../lire.ts. Les questions viennent du chapitre. */
export default `
@c4-effort
I Montez un escalier en courant : votre cœur cogne, vous soufflez, vous avez chaud. Voyons pourquoi, un changement après l’autre.
# D’abord, de quoi un muscle a besoin
effort 0 .2 | Au repos, tout est calme | Un muscle est un moteur. Son carburant est le glucose, un sucre. Pour l’utiliser, il lui faut aussi du dioxygène, le gaz que l’on prend dans l’air.
= Glucose : petit sucre, carburant des cellules.
= Dioxygène : gaz de l’air dont nos cellules ont besoin. Il s’écrit O₂.
# On se met à courir
.2 .4 | Le muscle en réclame davantage | Il travaille plus, donc il consomme plus de glucose et de dioxygène.
> Il faut en apporter davantage, et plus vite.
alveoles 0 .6 | On respire plus vite | Chaque inspiration remplit de minuscules sacs d’air. Le dioxygène traverse leur paroi et entre dans le sang.
= Alvéole : petit sac d’air au bout des bronches, où se font les échanges avec le sang.
> Plus on respire, plus le sang en reçoit.
circulation .47 .74 | Le cœur accélère | C’est la pompe qui envoie le sang. Il bat plus vite et plus fort, donc le sang arrive plus vite aux muscles.
= Fréquence cardiaque : nombre de battements du cœur par minute.
capillaires .2 .75 | L’échange, au bout du voyage | Autour du muscle, les vaisseaux sont si fins que tout passe. Le muscle prend le dioxygène et le glucose. Il rend un déchet, le dioxyde de carbone.
= Capillaire : vaisseau très fin où le sang échange avec les organes.
effort .4 .88 | Le sang change de route | Les muscles en reçoivent beaucoup plus. L’estomac et les reins, un peu moins.
> Voilà pourquoi courir juste après un repas est désagréable.
# Les limites
.62 .88 | Un maximum | Le cœur ne peut pas accélérer sans fin. Ce maximum baisse avec l’âge.
+ Une estimation courante est 220 moins l’âge, avec de grandes différences entre personnes.
.88 1 | S’entraîner | Un cœur entraîné envoie plus de sang à chaque battement. Il n’a plus besoin de battre aussi vite.
> Le tabac, la fatigue et la pollution font l’inverse.
R Le muscle travaille plus > Il lui faut plus de glucose et de dioxygène > On respire plus vite > Le cœur bat plus vite > Le sang apporte tout aux muscles > Il remporte les déchets
@c4-nerveux
I Vous voyez un ballon arriver et vous l’attrapez. Entre les deux, un message a traversé tout votre corps. Suivons-le.
# D’abord, capter
lumiere 0 .64 | L’œil reçoit la lumière | Le ballon renvoie de la lumière. Elle entre dans l’œil et tombe sur un écran : la rétine.
= Rétine : tapis de cellules sensibles à la lumière, au fond de l’œil.
.64 .82 | La lumière devient un message | La rétine la transforme en signal électrique, qui part dans un nerf.
> Oreille, nez, langue et peau font pareil avec les sons, les odeurs, les goûts et les contacts.
= Message nerveux : signal électrique qui circule dans les nerfs.
voie-sensitive .13 .72 | Un nerf sensitif | Il conduit le message de l’organe des sens vers le centre. Ici, d’un doigt vers le cerveau.
= Nerf sensitif : nerf qui apporte les informations.
# Décider
lumiere .82 1 | Le cerveau comprend | Il analyse le message, reconnaît le ballon et décide de tendre la main.
= Centre nerveux : organe qui reçoit et envoie les messages. Il y en a deux : le cerveau et la moelle épinière.
# Agir
commande-motrice 0 .57 | L’ordre descend | Le cerveau envoie un nouveau message. Il descend dans la moelle épinière, au milieu du dos.
.57 .76 | Un nerf moteur | Il sort de la moelle et suit un nerf jusqu’au bras.
= Nerf moteur : nerf qui apporte les ordres aux muscles.
synapse .1 .72 | Le nerf parle au muscle | Entre les deux, il y a un vide minuscule. Le nerf y verse une substance chimique, et le muscle la reconnaît.
= Synapse : zone de contact entre deux cellules nerveuses, ou entre un nerf et un muscle.
commande-motrice .76 1 | Le muscle tire | Il se raccourcit et tire sur l’os, par une corde solide. Le bras bouge.
= Tendon : corde solide qui attache un muscle à un os.
> Un muscle ne sait que tirer. Pour déplier le bras, un autre muscle tire de l’autre côté.
# Si la route est coupée
lesion-moelle .16 .34 c | Une moelle blessée | Les ordres ne passent plus sous la blessure. Les muscles sont intacts, mais ils n’entendent plus rien.
> D’où l’importance du casque et de la ceinture.
R L’organe des sens capte > Le nerf sensitif apporte le message > Le cerveau décide > La moelle fait descendre l’ordre > Le nerf moteur le transmet > Le muscle tire sur l’os
@c4-equilibre
I Sommeil, bruit, écrans, drogues : tout cela agit sur le cerveau. En comprenant comment, on sait mieux se protéger.
# D’abord, le cerveau communique
recompense 0 .2 m | Des cellules qui se parlent | Le cerveau est fait de neurones. Pour passer un message, ils libèrent une substance que le voisin reconnaît.
= Neurone : cellule nerveuse, spécialisée dans la transmission des messages.
> Tout ce qui dérange cet échange change nos pensées, nos gestes et nos émotions.
# Dormir
sommeil .16 .3 c | Un signal pour la nuit | Quand il fait sombre, le cerveau fabrique une hormone : « il est l’heure de dormir ». La lumière d’un écran le trompe.
= Mélatonine : hormone produite le soir, qui signale au corps qu’il fait nuit.
.42 .7 m | Ce que fait la nuit | Le corps récupère, et le cerveau range ce qu’il a appris.
> À l’adolescence, il faut 8 à 10 heures par nuit.
# Les produits qui trompent le cerveau
recompense .2 .42 m | Un faux signal, très fort | Alcool, tabac, cannabis et autres drogues dérèglent l’échange entre les neurones. Les réflexes ralentissent, les émotions changent.
.42 .78 m | Le piège | Le cerveau s’habitue. Il en faut plus pour le même effet, et sans le produit, on se sent mal.
= Dépendance : besoin irrésistible de consommer un produit ou de recommencer un comportement.
> Plus on commence jeune, plus le risque est grand.
# Le bruit
surdite-bruit .1 .42 m | De petits cils dans l’oreille | Ils se penchent à chaque son et préviennent le cerveau. Un bruit trop fort les secoue comme une tempête.
.42 .8 m | Ils ne repoussent pas | Une fois cassés, ces cils ne sont jamais remplacés. L’audition perdue ne revient pas.
> Baissez le casque, éloignez-vous des enceintes, faites des pauses.
= Décibel : unité de mesure du niveau sonore. Le risque commence vers 80 décibels si l’on y reste longtemps.
# Le dopage
dopage .5 .86 c | Forcer la machine | Certains produits font grossir les muscles ou cachent la fatigue. Mais le cœur, le foie et les hormones s’abîment.
# Bouger
effort .2 .62 | Une heure par jour | Marcher, jouer, danser : cela entretient le cœur, les os et la bonne humeur.
R Les neurones échangent des messages > Le sommeil les répare > Les drogues les dérèglent > Le cerveau peut devenir dépendant > Un bruit fort détruit l’oreille > Dormir et bouger protègent
@c4-digestion
I Un sandwich ne peut pas entrer dans le sang. Il faut d’abord le découper en morceaux invisibles. C’est la digestion.
# D’abord, le problème
digestion 0 1 ~ | Un long tube | De la bouche à l’anus, c’est un seul tuyau. Pour nourrir les muscles et le cerveau, les aliments doivent en sortir et passer dans le sang.
> Mais la paroi ne laisse passer que de très petites molécules.
= Nutriment : petite molécule que le sang peut transporter et que les cellules utilisent.
# Broyer
deglutition 0 .42 | Mâcher | Les dents écrasent les aliments. La salive les mouille.
estomac .2 .8 | Malaxer | L’estomac est un muscle creux. Il pétrit tout jusqu’à obtenir une bouillie.
> Ce sont des actions mécaniques : on fait de plus petits morceaux, sans changer la matière.
# Découper
digestion-chimique 0 .24 m | Des ciseaux chimiques | La salive contient une enzyme. Elle coupe l’amidon du pain en petits sucres.
= Enzyme : protéine qui accélère une transformation chimique, ici une paire de ciseaux.
= Amidon : gros sucre présent dans le pain, les pâtes et les pommes de terre.
.24 .7 m | Chaque aliment a les siens | D’autres enzymes, dans l’estomac puis l’intestin, coupent les protéines et les graisses.
= Suc digestif : liquide qui contient des enzymes : salive, suc de l’estomac, suc du pancréas.
bile .5 1 | Le foie et le pancréas aident | Les aliments n’y passent jamais. Ces organes envoient leurs sucs dans l’intestin.
digestion-chimique .7 1 m | Il ne reste que des nutriments | L’amidon a donné du glucose. Les protéines, des acides aminés. Les graisses, des acides gras.
# Passer dans le sang
absorption 0 1 | Une paroi pleine de replis | L’intestin grêle est couvert de petits doigts. Cela fait une immense surface, très fine.
> Les nutriments la traversent et partent dans le sang : c’est l’absorption.
= Villosité : petit repli de l’intestin qui augmente la surface de passage.
digestion .74 1 | Les restes | Le gros intestin récupère l’eau. Ce qui n’a pas été digéré forme les selles.
R Les dents et l’estomac broient > Les enzymes découpent > Les aliments deviennent des nutriments > Ils traversent l’intestin grêle > Le sang les distribue > Les restes sortent
@c4-alimentation
I Pourquoi mange-t-on ? Pour bouger, grandir et se réparer. Encore faut-il apporter les bonnes choses, dans les bonnes quantités.
# D’abord, à quoi sert un repas
glycemie 0 .58 | De l’énergie | Le pain, les pâtes ou les fruits donnent du glucose. Il passe dans le sang, et les cellules l’utilisent pour travailler.
= Glucide : famille des sucres et de l’amidon, principale source d’énergie.
hypertrophie .36 .56 | Des matériaux | Les protéines sont faites de petites briques. Le corps les réassemble pour construire ses muscles et ses cellules.
= Protéine : longue molécule qui sert à construire et à réparer le corps.
> Quand on grandit, il en faut plus.
# Et le reste ?
anemie .1 .4 m | De petites quantités indispensables | Le fer, par exemple, accroche le dioxygène dans le sang. S’il en manque, on est pâle et fatigué.
= Carence : manque durable d’un élément indispensable, comme le fer ou une vitamine.
microbiote .2 .42 m | Les fibres | On ne sait pas les digérer. Mais des milliards de bactéries utiles, dans notre intestin, s’en nourrissent et nous protègent.
= Microbiote : ensemble des microbes qui vivent dans ou sur une partie du corps.
# L’équilibre
obesite .0 .1 c | Ce qui entre, ce qui sort | Les besoins dépendent de l’âge, de la taille et surtout de l’activité. Un sportif dépense plus que quelqu’un d’assis.
.2 .58 m | Trop, longtemps | L’énergie en trop est rangée dans des cellules de graisse. Trop pleines, elles souffrent et dérèglent le corps.
> Le risque de diabète et de maladies du cœur augmente.
+ Les gènes, le sommeil, le stress et l’environnement jouent aussi un rôle : ce n’est pas une question de volonté.
carie .14 .42 m | Et les dents ? | Les bactéries de la bouche transforment le sucre en acide, qui creuse l’émail.
> Grignoter sucré toute la journée ne leur laisse aucun répit.
# En pratique
obesite .78 1 c | Varier et bouger | Un peu de tout, beaucoup de légumes, de l’eau, et une heure d’activité par jour. Aucun aliment n’est interdit.
R On mange > Les sucres donnent de l’énergie > Les protéines construisent > Fer, vitamines et fibres font marcher le tout > Trop longtemps en excès, le corps stocke > Bouger rééquilibre
@c4-microbes
I Il y a des microbes partout : sur vos mains, dans l’air, dans votre intestin. Presque tous sont inoffensifs. Voyons ce que font les autres.
# D’abord, qui sont-ils ?
microbes 0 .18 | Bien trop petits pour l’œil | Une bactérie est dix fois plus petite qu’une de nos cellules. Un virus est plus petit encore.
= Microbe : être vivant ou virus visible seulement au microscope.
microbiote .1 .42 m | La plupart sont utiles | Dans notre intestin, des milliards de bactéries nous aident à digérer.
= Pathogène : qui peut rendre malade.
# Entrer : la contamination
immunite 0 .16 | Une brèche | La peau est un mur. Une coupure ouvre un passage.
= Contamination : entrée d’un microbe dans le corps.
grippe 0 .14 c | Ou une porte naturelle | Le nez, la bouche, les yeux et les organes génitaux sont tapissés d’une peau fine et humide.
= Muqueuse : peau fine et humide, à l’intérieur du nez, de la bouche ou de l’intestin.
> D’où le lavage des mains : on se touche le visage sans y penser.
# Se multiplier : l’infection
microbes .18 .42 | La bactérie se coupe en deux | Elle se débrouille seule. En une nuit, une seule peut en donner des millions.
= Infection : multiplication d’un microbe dans le corps.
.42 1 | Le virus a besoin de nous | Il entre dans une cellule et la force à le copier. Les copies sortent et recommencent à côté.
> Un antibiotique tue les bactéries. Contre un virus, il ne fait rien.
# Passer au suivant
epidemie 0 .62 | De proche en proche | Un malade contamine quelques personnes, qui en contaminent d’autres. C’est l’épidémie.
.62 1 | Couper la route | Se laver les mains, aérer, désinfecter une plaie, mettre un préservatif, se vacciner.
> Chaque geste ferme une porte.
R Un microbe entre : c’est la contamination > Il se multiplie : c’est l’infection > La bactérie se divise, le virus pirate nos cellules > Il passe à quelqu’un d’autre > L’hygiène et les vaccins coupent la route
@c4-immunite
I Une armée veille dans votre corps. Elle a des soldats rapides, des spécialistes, et même une mémoire.
# D’abord, l’attaque
immunite 0 .16 | Des microbes entrent | Une écharde perce la peau. Des bactéries en profitent.
# Les rapides : quelques heures
.16 .54 | L’alerte | Des cellules sur place les repèrent et appellent à l’aide. Le sang afflue.
> C’est pour cela que la zone devient rouge, chaude et gonflée.
= Globule blanc : cellule de défense, transportée par le sang.
.54 .88 | Les mangeurs | Des globules blancs arrivent, entourent les bactéries et les avalent.
= Phagocytose : action d’avaler un microbe et de le digérer.
> Le plus souvent, cela suffit.
# Les spécialistes : quelques jours
anticorps 0 .36 | Trouver le bon | Si le microbe résiste, on cherche parmi des millions de cellules celle qui le reconnaît.
= Lymphocyte : globule blanc capable de reconnaître un microbe précis.
.36 .54 | Elle se multiplie | La cellule choisie se copie encore et encore. Une seule devient une armée.
> Cela prend quelques jours. Pendant ce temps, on est malade.
.54 .88 | Des anticorps sur mesure | Ils se collent au microbe et l’empêchent d’agir.
= Anticorps : petite protéine qui se fixe sur un microbe précis pour le neutraliser.
+ D’autres lymphocytes, les T, détruisent les cellules déjà infectées.
# La mémoire
.88 1 | Des anciens restent | Si le même microbe revient, ils réagissent tout de suite. Souvent, on ne tombe même pas malade.
vaccination 0 .32 m | Le vaccin s’en sert | On montre au corps un microbe inoffensif, ou un morceau. Il fabrique sa mémoire, sans la maladie.
.62 1 m | Le jour où le vrai arrive | Les cellules mémoire le reconnaissent. La réponse est rapide et forte.
> Quand beaucoup de gens sont vaccinés, même les plus fragiles sont protégés.
# Et les antibiotiques ?
antibiotiques .34 .54 | Une aide contre les bactéries | Ils les tuent. Contre les virus, comme ceux de la grippe ou du rhume, ils ne servent à rien.
R Un microbe entre > Des globules blancs le mangent > S’il résiste, on cherche le bon lymphocyte > Il se multiplie et fait des anticorps > Le microbe est vaincu > Une mémoire reste : c’est elle que crée le vaccin
@c4-puberte
I La voix qui change, les poils, les seins, les règles, les boutons : tout part d’un signal du cerveau.
# D’abord, l’enfance
puberte 0 .14 c | Tout est prêt, mais endormi | On naît avec des ovaires ou des testicules. Pendant l’enfance, ils sont au repos.
= Ovaire : organe qui contient les ovules et fabrique des hormones.
= Testicule : glande qui fabrique les spermatozoïdes et une hormone.
# Le signal
.14 .32 c | Le cerveau donne l’ordre | Une petite glande, sous le cerveau, envoie un message dans le sang.
= Hormone : message chimique transporté par le sang.
.32 .52 c | Les testicules se réveillent | Ils grandissent et fabriquent leur hormone, la testostérone.
.32 .52 m | Les ovaires se réveillent | Ils fabriquent leurs propres hormones, les œstrogènes.
# Le corps se transforme
.52 .74 m | Chez les filles | Les seins poussent, les hanches s’élargissent, les poils apparaissent, on grandit d’un coup.
> Les hormones circulent dans tout le corps : c’est pourquoi tout change en même temps.
.52 .74 c | Chez les garçons | La voix devient grave, les muscles se développent, les poils apparaissent, on grandit d’un coup.
acne .18 .54 m | Et les boutons ? | Les hormones font travailler les glandes de la peau. Trop de gras, un pore bouché, et voilà un bouton.
> Ce n’est pas un manque de propreté.
# Devenir capable d’avoir un enfant
spermatozoides 0 .38 | Des spermatozoïdes | Les testicules en fabriquent en continu, toute la vie.
cycle-menstruel .17 .54 | Un ovule par cycle | Chaque mois environ, un ovaire en libère un. L’utérus prépare un nid, au cas où.
= Utérus : organe creux où se développe le bébé pendant la grossesse.
.82 1 | S’il n’y a pas de grossesse | Le nid ne sert pas. Il se détache et s’écoule : ce sont les règles.
> Une gêne est fréquente. Une douleur qui empêche d’aller en cours ne l’est pas : parles-en.
# À chacun son rythme
puberte .9 1 c | Tôt ou tard, c’est normal | Elle commence entre 8 et 13 ans chez les filles, entre 9 et 14 ans chez les garçons.
R Le cerveau envoie un signal > Ovaires ou testicules se réveillent > Ils fabriquent des hormones > Elles voyagent dans le sang > Le corps se transforme > On devient capable d’avoir un enfant
@c4-grossesse
I Une cellule plus petite qu’un grain de sable devient, en neuf mois, un bébé de trois kilos. Suivons le chemin.
# D’abord, la rencontre
fecondation 0 .2 | Un long voyage | Lors d’un rapport sexuel, des millions de spermatozoïdes sont déposés dans le vagin. Quelques centaines seulement atteignent l’ovule, dans une trompe.
= Trompe : fin tube entre l’ovaire et l’utérus.
.2 .46 | Un seul entre | Son noyau rejoint celui de l’ovule. Ils n’en font plus qu’un.
= Fécondation : rencontre d’un spermatozoïde et d’un ovule.
= Cellule-œuf : première cellule du futur bébé.
# Le voyage
.46 .83 | 2, 4, 8 cellules… | La cellule se divise en avançant vers l’utérus.
.83 1 | Elle s’installe | Environ une semaine après, elle se fixe dans la paroi de l’utérus.
> La grossesse commence vraiment.
= Embryon : nom du futur bébé pendant les deux premiers mois.
# Grandir
grossesse .06 .34 | Deux mois pour tout mettre en place | Le cœur bat, les bras et les jambes poussent, tous les organes apparaissent.
.34 .86 | Puis il grandit | On l’appelle maintenant un fœtus. Il bouge, entend, ouvre les yeux.
= Fœtus : nom du futur bébé à partir de deux mois.
# Se nourrir sans manger
placenta 0 .62 | Le placenta | Le sang de la mère et celui du bébé se frôlent, sans se mélanger. Dioxygène et nourriture passent d’un côté, les déchets de l’autre.
= Placenta : organe qui fait les échanges entre la mère et le bébé.
.8 1 | Attention | L’alcool et les produits du tabac passent aussi de la mère au bébé.
> Quand la mère boit, le bébé boit.
# Naître
accouchement .14 .54 | La porte s’ouvre | L’utérus est un muscle. Il se serre, encore et encore, et son entrée s’élargit.
.54 .86 | Bonjour | Le bébé sort, la tête la première le plus souvent. Il respire, on coupe le cordon.
R Un spermatozoïde rejoint l’ovule > La cellule-œuf se divise > L’embryon s’installe dans l’utérus > Le placenta le nourrit > Le fœtus grandit > L’utérus se contracte et le bébé naît
@c4-contraception
I On peut avoir des rapports sexuels sans vouloir d’enfant. Et on doit toujours pouvoir se protéger. Voici comment ça marche.
# D’abord, une règle avant toutes les autres
contraception 0 .02 | L’accord de chacun | Un rapport demande un oui libre et clair, des deux côtés. On peut changer d’avis à tout moment.
= Consentement : accord donné librement, que l’on peut retirer.
# Comment arrive une grossesse
.02 .18 | Une rencontre | Un ovule est libéré, des spermatozoïdes arrivent jusqu’à lui.
> Pour l’éviter, il suffit d’empêcher une de ces étapes.
# Trois façons de bloquer
.18 .36 | Arrêter les spermatozoïdes | Le préservatif les retient. L’ovule n’est jamais rencontré.
> C’est le seul moyen qui protège aussi des infections.
.36 .54 | Empêcher l’ovulation | La pilule et l’implant contiennent des hormones. Le cerveau ne demande plus à l’ovaire de libérer un ovule.
= Ovulation : moment où l’ovule sort de l’ovaire.
.54 .72 | Barrer la route dans l’utérus | Le stérilet, ou DIU, est posé par un professionnel, pour plusieurs années.
.72 .88 | En urgence | Un oubli, un préservatif déchiré ? Un comprimé retarde l’ovulation. Il se prend le plus tôt possible.
# Les infections
ist 0 .36 | Souvent, on ne sent rien | Certains microbes passent pendant un rapport. On peut les avoir, et les transmettre, sans le savoir.
= IST : infection sexuellement transmissible.
.36 .7 | Sans soin, cela peut s’aggraver | L’infection monte et peut empêcher, plus tard, d’avoir un enfant.
.7 1 | Se protéger | Préservatif, dépistage, et deux vaccins : contre les papillomavirus et l’hépatite B.
# En parler
contraception .88 1 | On n’est pas seul | Infirmière scolaire, médecin, sage-femme, centre de santé sexuelle : c’est confidentiel.
R Une grossesse demande un ovule et des spermatozoïdes > Le préservatif arrête les spermatozoïdes > La pilule empêche l’ovulation > Le stérilet barre la route > Seul le préservatif protège aussi des infections
@c4-genes
I Vous avez deux yeux, comme tout le monde. Mais leur couleur est la vôtre. Où cette information est-elle écrite ?
# D’abord, plongeons dans une cellule
division 0 .14 | Au centre, un noyau | Votre corps est fait de milliers de milliards de cellules. Presque toutes ont un noyau, comme un coffre.
= Cellule : plus petite unité vivante du corps.
= Noyau : centre de la cellule, où l’information est rangée.
.14 .48 | Dans le coffre, des bâtonnets | Quand la cellule va se diviser, on voit apparaître 46 chromosomes. Quatre sont dessinés ici.
= Chromosome : fil d’ADN très long, enroulé sur lui-même.
# De quoi sont-ils faits ?
replication 0 .12 | De l’ADN | Déroule un chromosome : c’est une longue échelle torsadée. Ses barreaux forment un message.
= ADN : longue molécule qui porte l’information héréditaire.
groupes-sanguins 0 .26 | Un gène, un passage du message | Un petit morceau d’ADN détermine un caractère. Ici, le groupe sanguin.
= Gène : morceau d’ADN qui détermine un caractère.
> Un gène existe souvent en plusieurs versions : A, B ou O, par exemple.
= Allèle : une des versions d’un gène.
# Par paires
sexe-chromosomes 0 .18 | 23 paires | Dans chaque paire, un chromosome vient de la mère, l’autre du père. La dernière est en général XX chez les femmes, XY chez les hommes.
trisomie-21 .68 1 m | Un de plus change tout | Avec trois chromosomes 21 au lieu de deux, le développement est différent. C’est la trisomie 21.
> Le nombre de chromosomes compte.
# Tout est-il dans les gènes ?
hypertrophie .56 1 | Non | S’entraîner fait grossir les muscles, le soleil fait bronzer. Les gènes, eux, n’ont pas changé.
> Ces changements ne se transmettent pas aux enfants.
R Le corps est fait de cellules > Chaque noyau contient 46 chromosomes > Un chromosome est un fil d’ADN > Un gène en est un morceau > Il existe en plusieurs versions > Ces versions nous rendent uniques
@c4-heredite
I Deux frères ont les mêmes parents, et pourtant ils sont différents. C’est une affaire de tirage au sort.
# D’abord, un petit calcul
meiose 0 .12 | 46, c’est trop | Vos cellules ont 46 chromosomes, par paires. Si l’ovule et le spermatozoïde en avaient 46 chacun, vous en auriez 92.
> Il faut donc en donner la moitié seulement.
= Cellule reproductrice : ovule ou spermatozoïde. On dit aussi gamète.
# Le premier tirage au sort
.38 .62 | On sépare les paires | De chaque paire, un seul chromosome est gardé. Lequel ? Le hasard décide.
= Méiose : division spéciale qui fabrique les cellules reproductrices.
.86 1 | Toutes différentes | Chaque cellule reproductrice a 23 chromosomes, dans une combinaison qui lui est propre.
> Une seule personne peut en fabriquer des millions de sortes.
# Le second tirage au sort
fecondation .2 .46 | 23 + 23 = 46 | Un spermatozoïde parmi des millions rencontre un ovule. Les paires se reforment.
> Chaque enfant est donc une combinaison jamais vue.
+ Seuls les vrais jumeaux ont le même ADN, car ils viennent de la même cellule-œuf.
# Un exemple
groupes-sanguins .26 .6 | Quatre enfants possibles | Une mère est du groupe A, un père du groupe B. Si chacun porte un O caché, leur enfant peut être A, B, AB ou O.
> Un caractère peut sauter une génération.
# D’où viennent les nouveautés ?
mutation .14 .74 | Une lettre change | Parfois, une erreur se glisse dans l’ADN. Le plus souvent, elle est réparée ou sans effet.
= Mutation : changement de l’ADN. Il peut créer un nouvel allèle.
mucoviscidose .1 .54 m | Quelquefois, elle rend malade | Dans la mucoviscidose, un gène abîmé rend le mucus trop collant. L’enfant est malade s’il reçoit la version abîmée de ses deux parents.
R Chaque parent a 46 chromosomes > Il n’en donne que 23, tirés au sort > La fécondation les réunit > L’enfant est une combinaison unique > Des mutations ajoutent de nouvelles versions
`
