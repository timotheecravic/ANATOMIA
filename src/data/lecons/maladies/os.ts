/** Leçons guidées, famille « os ». Format décrit dans lire.ts. */
export default `
@fracture-os
I Une fracture, c’est un os cassé. Bonne nouvelle : l’os est vivant, et il sait se reconstruire presque à l’identique.
# D’abord, qu’est-ce qu’un os ?
0 .005 | Un tube vivant | Un os long est un tube : une paroi dure autour, un canal au milieu. Il est plein de cellules et de vaisseaux sanguins.
> Vivant, donc capable de se réparer.
= Canal médullaire : espace creux au centre de l’os, rempli de moelle.
# L’accident
.01 .14 | L’os casse | Le choc est plus fort que ce que l’os peut supporter. Il se rompt, et ses vaisseaux se déchirent avec lui.
> Du sang se répand entre les deux bouts.
# Le chantier de réparation
.14 .32 | 1. Le caillot | Le sang s’épaissit et remplit l’espace. Des cellules de nettoyage arrivent, enlèvent les débris et appellent les cellules bâtisseuses.
> C’est le point de départ de toute la réparation.
= Caillot : bouchon de sang coagulé. C’est le premier pansement du corps.
.32 .54 | 2. Le cal mou | Les cellules bâtisseuses tissent des fibres et du cartilage. Une sorte de manchon souple relie les deux bouts.
> L’os tient, mais il pourrait encore plier : d’où le plâtre.
= Cal : bourrelet de tissu neuf qui soude les deux morceaux d’un os cassé.
.54 .76 | 3. Le cal dur | Du calcium se dépose dans le manchon. Le cartilage est remplacé petit à petit par de l’os jeune.
> La fracture devient solide. À la radio, le cal se voit.
.76 1 | 4. La finition | Le cal est trop gros et mal rangé. Pendant des mois, des cellules enlèvent l’os en trop et renforcent les endroits qui portent.
> L’os retrouve sa forme, presque sans trace.
+ Ce remodelage suit les contraintes : une charge progressive, décidée par l’équipe soignante, aide l’os à se reformer. Quand une plaque fixe l’os très solidement, il peut se réparer directement, presque sans cal.
S 0 .14 | L’os lui-même est entouré d’une membrane pleine de nerfs : c’est elle qui fait si mal. Le gonflement vient du sang qui s’échappe des vaisseaux cassés.
R L’os casse et saigne > Un caillot remplit l’espace > Un cal mou relie les deux bouts > Il durcit et devient de l’os > L’os en trop est retiré > La forme d’origine revient
Q Pourquoi met-on un plâtre ? | Pour empêcher les deux bouts de bouger pendant que le cal durcit | Pour apporter du calcium à l’os | Pour réchauffer l’os | Le cal mou est fragile. S’il bouge trop, la soudure prend du retard.
Q Quel est l’ordre de la réparation ? | Caillot, cal mou, cal dur, remodelage | Cal dur, caillot, remodelage, cal mou | Remodelage, caillot, cal dur, cal mou | Le corps bouche, relie, solidifie, puis redonne la forme.
@fracture-fatigue
I Une fracture de fatigue n’a pas besoin de choc. L’os se fissure à force de petits impacts trop nombreux, répétés trop vite.
# D’abord, un os en bonne santé
0 .14 c | Un os qui encaisse | À chaque pas, l’avant-pied pousse le sol. De petits os longs, les métatarsiens, portent cette poussée.
= Métatarsien : un des cinq os longs situés entre le milieu du pied et les orteils.
0 .14 m | L’os se rénove sans arrêt | L’os n’est pas figé. Des cellules enlèvent l’os usé, d’autres le remplacent par de l’os neuf, un peu plus solide.
> Démolir prend quelques semaines. Reconstruire prend plusieurs mois.
= Ostéoclaste : cellule qui enlève l’os usé.
= Ostéoblaste : cellule qui fabrique l’os neuf.
# Trop, trop vite
.14 .32 c | Des milliers d’impacts | À chaque foulée, l’os plie un tout petit peu. De minuscules fissures apparaissent : c’est normal, elles lancent la rénovation.
.32 .5 m | Le chantier prend du retard | Si l’on court davantage chaque semaine, on démolit plus vite qu’on ne reconstruit. L’os se remplit de petits trous.
> Il est plus fragile au moment même où on lui en demande plus.
+ Un manque d’énergie, de vitamine D ou l’arrêt des règles fragilise aussi l’os.
.5 .68 c | La fissure | L’entraînement continue et une fente traverse la surface. La douleur est précise : on peut la montrer d’un seul doigt.
# Laisser l’os rattraper son retard
.68 .86 c | Un manchon d’os neuf | On arrête les impacts. L’os a enfin le temps de travailler : un manchon se forme autour de la fissure.
.86 1 m | L’os se renforce | En six à huit semaines environ, la fissure est comblée. On reprend par petites étapes, jamais d’un coup.
S .5 .68 c | L’os fissuré plie un peu trop à chaque appui et tire sur sa membrane, pleine de nerfs. Au repos, plus de traction : la douleur se calme.
R L’os reçoit beaucoup d’impacts > La démolition va plus vite que la reconstruction > L’os devient poreux > Une fissure apparaît > Le repos laisse le temps de réparer > La reprise se fait par étapes
Q Qu’est-ce qui cause une fracture de fatigue ? | Des impacts trop nombreux, sans assez de repos | Une seule grosse chute | Un os trop dur | L’os n’a plus le temps de se reconstruire entre deux efforts.
Q Que faire si une douleur précise revient à chaque course ? | Arrêter les impacts et demander un avis | Continuer pour renforcer l’os | Changer de jambe d’appui | Continuer peut transformer la fissure en vraie fracture.
@osteoporose
I Dans l’ostéoporose, l’os garde sa forme, mais il se vide de l’intérieur. Il casse alors pour un petit choc.
# D’abord, un os en bonne santé
0 .08 c | Une vertèbre porte le corps | La colonne est un empilement de vertèbres. Chacune supporte le poids de tout ce qui se trouve au-dessus.
0 .16 m | Une charpente à l’intérieur | Un os n’est pas plein. À l’intérieur, de fines poutres se croisent, comme dans une charpente : léger et très solide.
= Travée : petite poutre d’os. Des milliers de travées forment l’intérieur des vertèbres.
.16 .34 m | On démolit, on reconstruit | Des cellules enlèvent l’os ancien, d’autres posent de l’os neuf. Chez un adulte jeune, elles vont à la même vitesse.
> L’os se renouvelle sans perdre de matière.
= Ostéoclaste : cellule qui enlève l’os usé.
= Ostéoblaste : cellule qui fabrique l’os neuf.
# L’équilibre se rompt
.34 .54 m | On démolit plus qu’on ne construit | Avec l’âge, la reconstruction ralentit. Chez les femmes, la baisse des hormones à la ménopause accélère encore la démolition.
> Les poutres deviennent de plus en plus fines.
+ Les œstrogènes freinent les ostéoclastes. Leur chute accélère la perte osseuse pendant plusieurs années.
.54 .7 m | Des poutres disparaissent | Certaines se rompent et ne repoussent pas. La charpente perd ses appuis.
> De l’extérieur, l’os a l’air normal. On ne sent rien.
.7 .88 c | La vertèbre s’écrase | Un jour, se pencher ou porter un sac suffit. La vertèbre se tasse vers l’avant, comme une boîte en carton.
> Le dos se voûte et la taille diminue.
# Garder ses os solides
.88 1 c | Freiner la perte | Marcher, se muscler, manger assez de calcium, avoir de la vitamine D : l’os se renforce quand il travaille. Des médicaments ralentissent aussi la démolition.
> Éviter les chutes compte tout autant.
S .7 .88 c | L’ostéoporose ne fait pas mal : c’est pour cela qu’on la découvre tard. La douleur arrive avec la fracture.
R L’os se renouvelle toute la vie > Avec l’âge, on démolit plus qu’on ne construit > Les poutres s’amincissent > La charpente se fragilise > Un petit choc suffit > L’os casse
Q Pourquoi un os ostéoporotique est-il fragile ? | Sa charpente intérieure s’est amincie | Il est devenu plus petit | Il a perdu tout son sang | La forme ne change pas, mais les poutres qui portent la charge ont fondu.
Q Qu’est-ce qui aide un os à rester solide ? | Le faire travailler : marcher, se muscler | Rester allongé | Éviter tout effort | L’os se renforce là où il porte. L’immobilité l’affaiblit.
@col-femur
I Le col du fémur est la partie étroite qui porte la hanche. Quand l’os est fragile, une simple chute de sa hauteur peut le casser.
# D’abord, une hanche en bonne santé
0 .07 c | Une boule dans une coupe | Le haut du fémur, l’os de la cuisse, se termine par une boule. Elle tourne dans une coupe creusée dans le bassin.
.07 .14 c | Un pont étroit | Cette boule est reliée au reste de l’os par un pont oblique : le col. Tout le poids du corps y passe.
> De petites artères longent ce col pour nourrir la boule. Retenez-les : elles expliquent la suite.
# La chute
.14 .27 c | Tomber sur le côté | La hanche heurte le sol. Chez une personne jeune, l’os résiste. S’il est vidé par l’ostéoporose, le choc suffit.
= Ostéoporose : maladie qui vide l’os de l’intérieur et le rend cassant.
.27 .46 c | Le col casse | La boule est séparée du reste. Les muscles tirent la cuisse vers le haut.
> La jambe paraît plus courte et tourne vers l’extérieur.
.46 .62 c | La boule est privée de sang | Les petites artères sont étirées ou déchirées. Sans sang, l’os de la boule peut mourir.
> Voilà pourquoi on opère vite.
= Nécrose : mort d’un tissu qui ne reçoit plus de sang.
# Réparer et se relever
.62 .8 c | Visser ou remplacer | Si la boule est bien nourrie, on la refixe avec des vis. Sinon, on la remplace par une prothèse.
+ L’opération a lieu le plus souvent dans les 24 à 48 heures. Le choix dépend du déplacement de la fracture, de l’âge et de l’autonomie.
= Prothèse : pièce artificielle qui remplace une partie du corps.
.8 1 c | Se lever tôt | Rester au lit fait fondre les muscles et favorise les caillots, les escarres et les infections.
> On marche dès les premiers jours, avec de l’aide.
S .27 .46 c | Le poids ne peut plus passer du bassin à la jambe : on ne tient plus debout. La jambe est plus courte, car les muscles ont fait glisser les deux morceaux.
R L’os est fragilisé > Une chute sur la hanche > Le col casse > La boule n’est plus nourrie > On la fixe ou on la remplace > On se relève tôt
Q Pourquoi opère-t-on rapidement ? | La boule du fémur risque de manquer de sang | Pour éviter la cicatrice | Parce que l’os grandit | Les artères qui la nourrissent longent le col cassé.
Q Pourquoi se lever tôt après l’opération ? | Rester couché fait fondre les muscles et provoque des complications | Pour refroidir la prothèse | Pour que l’os s’allonge | L’alitement favorise caillots, escarres et infections des poumons.
@poignet-casse
I En tombant, on tend la main pour se retenir. Tout le poids du corps arrive alors sur le poignet, et le radius peut casser.
# D’abord, un poignet en bonne santé
0 .14 c | Le radius porte la main | L’avant-bras contient deux os. Le plus large au poignet est le radius, du côté du pouce : c’est lui qui porte la main.
> Quand on s’appuie sur la main, c’est lui qui travaille.
# L’accident
.14 .27 c | On se retient | La paume touche le sol, le poignet plie vers l’arrière. Le poids du corps écrase le bout du radius.
.27 .42 c | Le radius casse | L’os cède à deux ou trois centimètres de l’articulation. Le morceau du bout bascule vers le dos de la main.
> Vu de côté, le poignet prend la forme d’une fourchette posée à l’envers.
+ C’est la fracture de Pouteau-Colles. Chez l’enfant, l’os plie parfois sans se rompre complètement : fracture « en bois vert ».
.42 .58 c | Ça gonfle | L’os saigne et les tissus se gorgent de liquide. Un nerf et des vaisseaux passent tout près.
> Le soignant vérifie toujours que les doigts sentent et restent bien colorés.
# La réparation
.58 .78 c | Remettre en place | Les deux morceaux sont réalignés, puis tenus par un plâtre ou une plaque pendant environ six semaines.
.58 .78 m | L’os se soude | Pendant ce temps, un manchon de tissu neuf, le cal, relie les deux bouts. Il est d’abord souple, puis il durcit.
= Cal : bourrelet de tissu neuf qui soude les deux morceaux d’un os cassé.
.78 1 c | Bouger pour ne pas s’enraidir | Les doigts bougent dès le premier jour. Après le plâtre, le poignet retrouve peu à peu ses mouvements.
S .27 .58 c | La membrane de l’os, pleine de nerfs, est déchirée : la douleur est vive. La déformation montre que le bout de l’os a basculé.
R On tombe sur la main > Le poids arrive sur le radius > L’os casse et bascule > On le remet droit > Le cal le soude > On bouge pour retrouver la souplesse
Q Quel os casse le plus souvent au poignet ? | Le radius | L’humérus | Le fémur | Il porte la main, du côté du pouce : c’est lui qui reçoit le poids en cas de chute.
Q Pourquoi bouger les doigts même avec un plâtre ? | Pour éviter la raideur et le gonflement | Pour casser le plâtre | Pour que l’os s’allonge | Des doigts immobiles se raidissent vite. Les bouger ne gêne pas la soudure de l’os.
@clavicule-cassee
I La clavicule est la baguette d’os qui tient l’épaule écartée du corps. Une chute sur l’épaule peut la casser en son milieu.
# D’abord, une clavicule en bonne santé
0 .14 c | Une baguette en forme de S | La clavicule relie le sternum, au milieu de la poitrine, à l’épaule. C’est le seul os qui attache le bras au tronc.
> Elle garde l’épaule à bonne distance.
# L’accident
.14 .27 c | Tomber sur l’épaule | À vélo ou au rugby, l’épaule touche le sol. La force traverse la clavicule et la plie.
> Elle cède à l’endroit le plus fin : le milieu.
.27 .45 c | Deux morceaux tirés chacun de leur côté | Un muscle du cou tire le bout interne vers le haut. Le poids du bras fait descendre l’autre.
> Une bosse apparaît sous la peau.
+ Ce muscle est le sterno-cléido-mastoïdien. On opère surtout si les bouts sont très écartés, si la peau est menacée ou s’il y a plusieurs fragments.
# La réparation
.45 .68 c | Une simple écharpe | Elle porte le poids du bras à la place de l’os. Le plus souvent, cela suffit.
.45 .68 m | Un manchon souple | Entre les deux bouts, un cal de fibres et de cartilage se forme en deux à trois semaines.
= Cal : bourrelet de tissu neuf qui soude les deux morceaux d’un os cassé.
.68 .86 m | Le manchon durcit | Le cartilage devient de l’os. Les deux bouts sont soudés.
.86 1 c | L’os s’affine | Pendant des mois, l’os en trop est retiré. Une petite bosse peut rester, sans gêner.
S .27 .45 c | On tient son bras contre soi, car chaque mouvement de l’épaule fait frotter les deux morceaux. La bosse, c’est le bout de l’os qui remonte.
R Chute sur l’épaule > La clavicule plie et casse > Les deux bouts s’écartent > L’écharpe porte le bras > Le cal soude l’os > Il s’affine avec le temps
Q À quoi sert la clavicule ? | À tenir l’épaule écartée du tronc | À plier le coude | À protéger le cœur | Elle est le seul os qui relie le bras au tronc.
Q Comment guérit la plupart des clavicules cassées ? | Avec une écharpe et du temps | Avec une opération obligatoire | Elles ne guérissent pas | L’écharpe soulage le poids du bras pendant que le cal se forme.
@scoliose
I Dans une scoliose, la colonne ne fait pas que pencher sur le côté : ses vertèbres tournent aussi sur elles-mêmes.
# D’abord, une colonne en bonne santé
0 .16 | Un empilement bien droit | Vue de dos, la colonne est une pile de vertèbres alignées, de la tête au bassin. Vue de côté, elle a des courbes naturelles.
= Vertèbre : un des os empilés qui forment la colonne et protègent la moelle épinière.
# Une courbe qui s’installe
.16 .36 | La colonne se courbe | Souvent à l’adolescence, une courbe apparaît sur le côté. En général, elle ne fait pas mal et on n’en trouve pas la cause.
+ On parle de scoliose à partir de 10 degrés, mesurés sur une radio : c’est l’angle de Cobb. Il existe une part héréditaire.
.36 .58 | Les vertèbres tournent | En s’inclinant, chaque vertèbre pivote un peu, comme les marches d’un escalier en colimaçon. Les côtes, accrochées dessus, suivent.
> D’un côté du dos, une bosse apparaît quand on se penche en avant.
= Gibbosité : bosse formée par les côtes, visible dos penché.
.58 .8 | La croissance l’accentue | Quand on grandit vite, la courbe peut augmenter en quelques mois.
> C’est la période où l’on surveille de près.
# Surveiller et freiner
.8 1 | Un corset, parfois une opération | Si la courbe est petite, on surveille. Si elle augmente, un corset la freine pendant la croissance. Les plus grandes sont parfois opérées.
> Le sport reste conseillé.
S .36 .58 | La courbe déplace les épaules, la taille ou le bassin. C’est souvent la vue qui alerte, pas la douleur.
R La colonne se courbe > Les vertèbres tournent > Les côtes suivent > Une bosse apparaît > La croissance augmente la courbe > On surveille, on freine si besoin
Q Le cartable provoque-t-il une scoliose ? | Non | Oui, s’il est lourd | Oui, s’il est porté d’un côté | Ni le cartable ni une mauvaise position ne créent une scoliose.
Q Pourquoi surveille-t-on surtout les adolescents ? | La courbe peut augmenter vite pendant la croissance | Leurs os sont plus lourds | La scoliose ne touche qu’eux | Pendant la poussée de croissance, l’angle peut changer en quelques mois.
@cote-cassee
I Pas de plâtre, pas d’attelle, pas de bandage. Une côte cassée guérit toute seule. Le vrai travail, c’est de continuer à respirer.
# D’abord, une cage qui bouge
0 .14 c | Des arcs qui se soulèvent | Douze paires de côtes protègent le cœur et les poumons. Elles montent à chaque inspiration, vingt mille fois par jour.
= Côte : os long et courbé, attaché à la colonne dans le dos.
# Le choc
.14 .28 c | L’arc plie | Une chute, un coup de coude, une forte toux. La force appuie sur l’arc, qui cède là où il est le plus courbé.
.28 .46 c | Deux bouts qui frottent | Les muscles tiennent la côte en place : elle se déplace peu. Mais chaque souffle fait bouger la cassure.
> C’est pour cela qu’on a mal en respirant, en riant et en toussant.
# Le vrai piège
.46 .66 c | Ne pas oser respirer | On respire à petits coups pour avoir moins mal. Le fond du poumon se ventile mal.
> Le mucus stagne et une infection peut s’installer. Calmer la douleur protège donc le poumon.
+ Un bout d’os peut aussi percer l’enveloppe du poumon. L’air passe autour et le décolle : c’est un pneumothorax. L’essoufflement est le signal d’alarme.
= Pneumothorax : air entré entre le poumon et le thorax, qui décolle le poumon.
# L’os se soude
.28 .66 m | Un pont se construit | Un caillot, puis un cartilage souple relient les deux bouts.
= Cal : pont que le corps fabrique entre deux morceaux d’os cassé.
.66 1 m | Du souple au solide | Le cartilage devient de l’os. En six semaines environ, la côte est solide.
S .3 .66 c | Une côte est entourée de nerfs, et elle ne se repose jamais. Voilà pourquoi la douleur est si vive pour un os si petit.
R Un choc écrase l’arc > La côte se casse > Chaque souffle fait bouger la cassure > On respire moins, le poumon risque une infection > On calme la douleur et l’os se soude
Q Pourquoi donne-t-on des antidouleurs réguliers ? | Pour pouvoir respirer et tousser à fond | Pour souder l’os plus vite | Pour dormir seulement | Bien respirer évite l’infection du poumon, principal risque.
Q Quel signe doit faire appeler le 15 ? | Un essoufflement | Une douleur en riant | Un bleu | Il peut révéler un poumon décollé.
@scaphoide
I « Ce n’est qu’une entorse. » On le dit souvent, à tort. Un os de la taille d’une noix de cajou peut être cassé, sans que cela se voie.
# D’abord, un petit os clé
0 .16 c | Entre l’avant-bras et le pouce | Huit petits os forment le poignet. Le scaphoïde relie leurs deux rangées. Il transmet la force de la main.
= Scaphoïde : petit os du poignet, du côté du pouce.
0 .16 c | Un seul chemin pour le sang | Son artère entre par le bout proche du pouce, puis remonte vers l’autre extrémité.
> Retenez ce détail : tout le reste en dépend.
# La chute
.16 .3 c | La main en avant | On se rattrape main ouverte. Le poids du corps écrase le poignet et l’os plie en son milieu.
.3 .46 c | Une cassure discrète | Peu de gonflement, peu de bleu. On bouge encore. Mais appuyer dans le creux, à la base du pouce, fait très mal.
> La première radio peut être normale. Dans le doute, on immobilise et l’on recommence.
# Le problème du sang
.46 .64 c | La route est coupée | La cassure coupe l’artère au milieu de l’os. Le bout du haut ne reçoit presque plus rien.
> Sans sang, pas de réparation. C’est pour cela que cet os guérit si lentement.
+ On parle de vascularisation à contre-courant. Plus la cassure est proche de l’avant-bras, plus le morceau privé de sang est grand. Il peut mourir : c’est la nécrose.
# Tenir, longtemps
.64 .86 m | Un pont très lent | Les vaisseaux repoussent, un cal se forme. Le moindre mouvement casse ce pont fragile.
> Un plâtre ou une vis tient les deux morceaux immobiles.
.86 1 c | Soudé | Après deux à trois mois, une image vérifie que l’os est solide.
> Oublié, il ne se soude pas, et le poignet s’use en quelques années.
S .3 .64 c | La douleur est modérée car l’os bouge peu. Elle siège dans un creux précis, entre deux tendons, à la base du pouce : c’est le signe à retenir.
R On tombe sur la main > Le scaphoïde se casse au milieu > Son artère est coupée > Il guérit très lentement > On immobilise deux à trois mois
Q La radio est normale, mais la base du pouce fait toujours mal. Que faire ? | Immobiliser et refaire une image | Reprendre le sport | Masser | La cassure peut n’apparaître qu’après dix à quatorze jours, ou à l’IRM.
Q Pourquoi cet os guérit-il lentement ? | Son sang n’arrive que par un bout | Il est trop dur | Il est trop grand | La cassure coupe la seule route du sang.
@tassement-vertebral
I Soulever un sac de courses. Se pencher pour lacer ses chaussures. Et soudain, une douleur en barre dans le dos. Une vertèbre vient de s’écraser.
# D’abord, une pile de cubes
0 .15 c | Chaque étage porte le dessus | Les vertèbres s’empilent. Plus on descend, plus elles portent lourd.
= Vertèbre : os de la colonne, en forme de petit cylindre à l’avant.
0 .15 m | Un réseau de poutres | L’intérieur n’est pas plein. De fines poutres se croisent : c’est léger et très solide.
# L’os s’affine
.15 .34 m | Des poutres en moins | Avec l’âge, l’ostéoporose ou la cortisone, elles s’amincissent et disparaissent.
> Cela ne fait pas mal. On ne le sait donc pas.
= Ostéoporose : maladie qui rend les os poreux et fragiles.
# L’écrasement
.34 .5 c | L’avant cède | Se pencher charge surtout l’avant de la vertèbre. Elle s’écrase et prend la forme d’un coin.
> Chez une personne jeune, il faut une vraie chute. Chez une personne aux os fragiles, une toux peut suffire.
.34 .5 m | Le réseau s’effondre | Les poutres cassent les unes après les autres, comme un échafaudage.
.5 .68 c | Le dos se voûte | La douleur barre le dos, plus forte debout, calmée allongé.
+ L’arrière de la vertèbre protège la moelle épinière. Tant qu’il est intact, le tassement est dit stable. S’il recule, les nerfs sont menacés : c’est une urgence.
# Réparer et protéger
.68 .86 m | Un cal dans la vertèbre | L’os se consolide en six à douze semaines.
.68 .86 c | Se remettre debout | On marche dès que possible : rester au lit fait perdre de l’os et du muscle. La forme de coin, elle, reste.
.86 1 c | Éviter le suivant | Renforcer le dos, marcher, soigner l’ostéoporose. C’est l’étape la plus importante, et la plus oubliée.
S .5 .68 c | La douleur est plus forte debout car la vertèbre porte à nouveau le poids. On perd de la taille car la pile est plus courte à l’avant.
R L’os s’affine sans bruit > Un petit effort suffit > L’avant de la vertèbre s’écrase > Le dos se voûte et fait mal > On soigne l’os pour éviter la suivante
Q Pourquoi soigner l’ostéoporose après un tassement ? | Les autres vertèbres risquent de céder aussi | Pour redresser la vertèbre | Pour maigrir | L’os est fragile partout. Le traitement réduit le risque d’un nouveau tassement.
Q Quel signe impose d’appeler les secours ? | Des jambes faibles ou insensibles | Une douleur en se levant | Un dos un peu voûté | La moelle ou les nerfs peuvent être comprimés.
`
