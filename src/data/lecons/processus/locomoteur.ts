/** Leçons guidées de physiologie : muscles et os. Format décrit dans lire.ts. */
export default `
@synovie
I Vos genoux plient des millions de fois sans s’user, ou presque. Leur secret : un liquide et une éponge.
# D’abord, le problème
0 .14 | Deux os qui frottent | Dans une articulation, deux os bougent l’un contre l’autre. Leurs bouts sont couverts d’un tissu très lisse, et un film de liquide les sépare.
= Cartilage : tissu lisse et souple qui recouvre le bout des os.
= Liquide synovial : lubrifiant naturel des articulations.
# On bouge
.14 .42 | Le liquide s’étale | Quand le genou plie, il se répartit partout où ça touche.
.42 .7 | On appuie : l’éponge se vide | Le cartilage est comme une éponge. Sous le poids, il s’amincit et rejette du liquide.
> Ce liquide protège les surfaces, exactement là où il le faut.
.7 1 | On relâche : elle se remplit | Le cartilage reprend sa forme et aspire du liquide, avec ce qui le nourrit.
> Il n’a pas de vaisseaux : c’est son seul repas.
# Ce qu’il faut retenir
0 1 ~ | Bouger nourrit le cartilage | Une articulation immobile est mal nourrie. Un mouvement régulier l’entretient.
+ Le liquide contient de l’acide hyaluronique et de la lubricine. Il est fabriqué par la membrane synoviale.
R Un liquide sépare les os > On appuie : le cartilage se vide > Le liquide protège > On relâche : il se remplit > Il se nourrit ainsi > Le mouvement l’entretient
Q Comment le cartilage se nourrit-il ? | Par le liquide, quand on bouge | Par des vaisseaux | Il ne se nourrit pas | Il n’a pas de vaisseaux : il fonctionne comme une éponge.
Q Bouger use-t-il le genou ? | Non, un mouvement régulier l’entretient | Oui, toujours | Oui, même la marche | L’immobilité lui fait plus de mal.
@contraction
I Un muscle raccourcit, mais rien à l’intérieur ne rétrécit. Ce sont des filaments qui glissent les uns sur les autres.
# D’abord, où sommes-nous ?
muscle .62 .8 | Tout au fond du muscle | Une fibre contient des milliers de petits moteurs, mis bout à bout. On va regarder un seul moteur.
= Sarcomère : petit moteur du muscle. Des milliers sont alignés dans chaque fibre.
# Un moteur en action
contraction 0 .15 | Au repos | Des filaments fins et des filaments épais se chevauchent à peine. Les épais portent de petites têtes, qui ne peuvent rien attraper.
.15 .3 | Le signal | Le nerf donne l’ordre. Du calcium se répand et découvre les points d’accroche.
> Les têtes peuvent maintenant s’accrocher.
.3 .68 | Ça tire | Les têtes s’accrochent, pivotent, lâchent, et recommencent plus loin.
> Comme des rameurs, ou des mains qui tirent une corde. Le moteur se raccourcit.
.68 1 | Le relâchement | Le calcium est rangé. Les têtes lâchent, tout revient en place.
+ Les filaments fins sont faits d’actine, les épais de myosine. Chaque détachement coûte une molécule d’ATP : sans énergie, les têtes restent accrochées, d’où la rigidité après la mort.
# De petit à grand
muscle .8 1 | Tous ensemble | Un seul moteur tire très peu. Des milliers, au même moment, soulèvent une valise.
R Le nerf donne l’ordre > Du calcium se libère > Les têtes s’accrochent > Elles tirent les filaments > Le moteur raccourcit > Le calcium est rangé, tout se relâche
Q Les filaments raccourcissent-ils ? | Non, ils glissent | Oui | Oui, de moitié | Ils se chevauchent davantage.
Q Pourquoi faut-il de l’énergie pour se relâcher ? | Pour décrocher les têtes et ranger le calcium | Pour refroidir | Il n’en faut pas | Sans énergie, le muscle resterait raide.
@muscle
I Un muscle est construit comme un câble : des fils dans des fils, dans des fils. Entrons dedans.
# D’abord, vu de dehors
0 .2 | Une gaine solide | Une enveloppe entoure tout le muscle. Aux deux bouts, elle devient le tendon, attaché à l’os.
> La force passe donc de l’intérieur du muscle jusqu’à l’os.
= Tendon : corde solide qui attache un muscle à un os.
# On entre
.2 .42 | Des paquets | À l’intérieur, des faisceaux sont rangés côte à côte. Entre eux passent les vaisseaux et les nerfs.
> Ce sont les « fils » que l’on voit dans un morceau de viande.
.42 .62 | Des fibres | Chaque paquet contient des dizaines ou des centaines de fibres. Une fibre est une seule cellule, parfois longue de plusieurs centimètres.
= Fibre musculaire : cellule très longue, capable de se raccourcir.
.62 .8 | Des moteurs | Dans la fibre, des filaments rayés. Chaque rayure est un petit moteur.
= Sarcomère : petit moteur du muscle. Des milliers sont alignés dans chaque fibre.
# Ça se contracte
.8 1 | Tout raccourcit | Tous les moteurs se serrent ensemble. Le muscle devient plus court et plus épais.
> C’est la bosse du biceps.
+ Trois enveloppes s’emboîtent : épimysium, périmysium, endomysium.
R Le muscle contient des faisceaux > Un faisceau contient des fibres > Une fibre contient des moteurs > Les moteurs se serrent ensemble > Le muscle raccourcit et tire sur l’os
Q Une fibre musculaire, c’est… | Une seule cellule très longue | Un nerf | Un petit os | Elle peut mesurer plusieurs centimètres.
Q Pourquoi le biceps gonfle-t-il quand on plie le bras ? | Il raccourcit et s’épaissit | Il se remplit d’air | Il se remplit de sang d’un coup | Sa matière se tasse au milieu.
@energie-muscle
I Un sprint et un marathon n’utilisent pas la même énergie. Le muscle a trois réservoirs, plus ou moins rapides.
# D’abord, une seule monnaie
0 .05 | L’ATP | Pour se contracter, un muscle ne sait utiliser qu’une seule molécule. Il n’en a que pour quelques secondes.
> Il doit donc en refabriquer sans arrêt.
= ATP : petite molécule qui fournit l’énergie à la cellule.
# Trois façons d’en refaire
.05 .12 | 1. La recharge express | Une réserve toute prête la reconstitue aussitôt. Elle dure une dizaine de secondes : un sprint, une charge lourde.
+ C’est la phosphocréatine.
.12 .4 | 2. La rapide, sans oxygène | Le sucre est coupé en deux. C’est rapide, mais cela rapporte peu. Pour un 400 mètres, par exemple.
> Du lactate apparaît. Ce n’est pas un déchet : le cœur et le foie le réutilisent.
.4 .62 | Le souffle arrive | Le cœur et la respiration accélèrent. L’oxygène parvient enfin en quantité.
.62 1 | 3. L’endurante, avec oxygène | De petites centrales brûlent le sucre et les graisses. C’est plus lent, mais cela tient des heures.
= Mitochondrie : petite centrale de la cellule, qui produit l’énergie avec l’oxygène.
# Ensemble
0 1 ~ | Les trois à la fois | Elles travaillent toujours ensemble. Seule leur part change, selon l’effort.
R Le muscle a besoin d’ATP > Une réserve le recharge quelques secondes > Le sucre coupé sans oxygène prend le relais > L’oxygène arrive > Les mitochondries tiennent des heures
Q Quel système permet de courir une heure ? | Celui qui utilise l’oxygène | La réserve express | Aucun | Les mitochondries brûlent le sucre et les graisses.
Q Le lactate donne-t-il les courbatures ? | Non, il est vite réutilisé | Oui | Oui, le lendemain | Elles viennent de petites lésions des fibres.
@fracture
I Une fracture, c’est un os cassé. Bonne nouvelle : l’os est vivant, et il sait se reconstruire presque à l’identique.
# D’abord, qu’est-ce qu’un os ?
0 .005 | Un tube vivant | Un os long est un tube : une paroi dure autour, un canal au milieu. Il est plein de cellules et de vaisseaux sanguins.
> Vivant, donc capable de se réparer.
.01 .14 | L’os casse | Ses vaisseaux se déchirent avec lui, et du sang se répand entre les deux bouts.
# Le chantier de réparation
.14 .32 | 1. Le caillot | Le sang s’épaissit. Des cellules de nettoyage arrivent et appellent les cellules bâtisseuses.
.32 .54 | 2. Le cal mou | Des fibres et du cartilage forment un manchon souple.
> L’os tient, mais il pourrait encore plier : d’où le plâtre.
= Cal : bourrelet de tissu neuf qui soude les deux morceaux d’un os cassé.
.54 .76 | 3. Le cal dur | Du calcium s’y dépose. Le cartilage devient de l’os jeune.
> La fracture est solide.
.76 1 | 4. La finition | Pendant des mois, l’os en trop est enlevé. La forme d’origine revient.
+ Le remodelage suit les contraintes reçues : une charge progressive, décidée par l’équipe soignante, aide l’os. Le tabac ralentit la guérison.
R L’os casse et saigne > Un caillot remplit l’espace > Un cal mou relie les deux bouts > Il durcit et devient de l’os > L’os en trop est retiré > La forme d’origine revient
Q Pourquoi met-on un plâtre ? | Pour empêcher les deux bouts de bouger | Pour apporter du calcium | Pour réchauffer l’os | Le cal mou est fragile : s’il bouge trop, la soudure prend du retard.
Q Quel est le bon ordre ? | Caillot, cal mou, cal dur, remodelage | Cal dur, caillot, remodelage, cal mou | Remodelage, caillot, cal dur, cal mou | Boucher, relier, solidifier, redonner la forme.
@os-vivant
I On croit l’os mort et immobile. En fait, il se démolit et se reconstruit en permanence, morceau par morceau.
# D’abord, qui travaille là ?
0 .12 | Des gardiens dans l’os | Des cellules emmurées sentent les contraintes. Elles savent où l’os est usé.
= Ostéocyte : cellule prisonnière de l’os, qui surveille les contraintes.
# Un chantier
.12 .42 | 1. Démolir | Une grosse cellule arrive et creuse l’os ancien. Du calcium passe dans le sang.
= Ostéoclaste : cellule qui enlève l’os usé.
.42 .54 | 2. Passer le relais | Elle s’en va. Des cellules bâtisseuses tapissent le trou.
.54 .86 | 3. Reconstruire | Elles déposent des fibres, qui se chargent de calcium et durcissent.
> C’est comme du béton armé : des fibres pour la souplesse, du calcium pour la dureté.
= Ostéoblaste : cellule qui fabrique l’os neuf.
.86 1 | 4. De l’os neuf | Le trou est rempli. Quelques bâtisseuses restent dedans et deviennent des gardiens.
# Garder l’équilibre
osteoporose .34 .54 m | Quand on démolit trop | Avec l’âge, la construction ralentit : l’os s’amincit. C’est l’ostéoporose.
> Marcher, sauter et porter stimulent la construction.
+ Parathormone, vitamine D et œstrogènes règlent l’équilibre.
R Des gardiens repèrent l’os usé > Un ostéoclaste creuse > Des ostéoblastes remplissent > L’os neuf durcit > Bouger stimule la construction
Q Pourquoi l’activité physique renforce-t-elle les os ? | Les contraintes stimulent la construction | Elle apporte du calcium | Elle allonge les os | L’os se renforce là où il travaille.
Q Que se passe-t-il si l’on démolit plus que l’on ne construit ? | L’os s’amincit et devient fragile | L’os grandit | Rien | C’est l’ostéoporose.
@dopage
I Le dopage pousse le corps au-delà de ce qu’il peut supporter. Voyons ce que chaque produit fait vraiment.
# D’abord, sans dopage
0 .16 c | Le corps s’adapte | Avec l’entraînement, le cœur, les muscles et le sang progressent ensemble, à leur rythme.
# L’EPO
.16 .34 m | Plus de globules rouges | Cette hormone en fait fabriquer davantage. Plus d’oxygène arrive aux muscles.
= EPO : hormone des reins, qui commande la fabrication des globules rouges.
.34 .5 m | Un sang trop épais | Il circule mal, comme un sirop. Le cœur force.
> Un caillot peut boucher une artère.
# Les anabolisants
.5 .7 c | Des muscles, mais à quel prix | Ils copient la testostérone. Les muscles grossissent plus vite que les tendons, qui peuvent se rompre. Le cœur et le foie s’abîment.
> Le cerveau arrête de commander les testicules : ils rétrécissent.
# Les stimulants
.7 .86 c | Cacher la fatigue | La fatigue est une alarme. Si on la coupe, le corps chauffe et le cœur s’emballe, sans prévenir.
# Progresser sans danger
.86 1 c | S’entraîner, dormir, manger | C’est plus lent, mais cela dure.
+ Certains compléments alimentaires contiennent des produits interdits non déclarés.
R L’EPO épaissit le sang > Le cœur force, un caillot peut se former > Les anabolisants grossissent le muscle trop vite > Cœur, foie et tendons s’abîment > Les stimulants coupent l’alarme > L’entraînement suffit
Q Pourquoi l’EPO est-elle dangereuse ? | Elle épaissit le sang | Elle ralentit les muscles | Elle donne faim | Un sang trop épais circule mal et forme des caillots.
Q Pourquoi cacher la fatigue est-il risqué ? | C’est un signal d’alarme du corps | On dort trop | On mange trop | Sans elle, on dépasse ses limites sans le savoir.
@hypertrophie
I Soulever une charge ne fait pas grossir le muscle sur le moment. Cela lui donne l’ordre de se renforcer, plus tard.
# D’abord, l’ordre
0 .18 | La charge met les fibres sous tension | Quand c’est lourd ou difficile, chaque fibre est tirée fort.
= Fibre musculaire : cellule très longue, capable de se raccourcir.
.18 .36 | Elle le ressent | La fibre transforme cette tension en messages, envoyés à ses noyaux : « il faut se renforcer ».
# La construction
.36 .56 | On fabrique | Pendant un jour ou deux, la cellule assemble de nouvelles protéines, avec les briques apportées par les repas.
> Sans protéines dans l’assiette, pas de matériaux.
.56 .76 | On ajoute des moteurs | De nouveaux filaments se rangent à côté des anciens. Des cellules de réserve prêtent main-forte.
.76 1 | La fibre s’épaissit | Après des semaines, elle est plus grosse et plus forte.
> Il n’y a pas plus de fibres : chacune est plus épaisse.
# Ce qu’il faut savoir
0 1 ~ | Travail, repas, repos | Il faut les trois. Au début, on gagne surtout en force parce que les nerfs commandent mieux le muscle.
+ Les courbatures ne mesurent pas la qualité d’une séance.
R La charge met la fibre sous tension > Elle envoie un ordre > De nouvelles protéines sont fabriquées > Des filaments s’ajoutent > La fibre s’épaissit > Repas et repos sont indispensables
Q Quand le muscle se construit-il ? | Après la séance, pendant un jour ou deux | Pendant l’effort | Seulement le matin | La séance donne l’ordre, la récupération construit.
Q Faut-il avoir des courbatures pour progresser ? | Non | Oui | Oui, toujours fortes | Elles signalent surtout un effort inhabituel.
@disque
I Entre chaque vertèbre se trouve un coussin plein d’eau. Il s’écrase le jour et regonfle la nuit.
# D’abord, comment il est fait
0 .14 | Un gel dans un anneau | Au centre, un gel riche en eau. Autour, un anneau de fibres croisées, comme un pneu.
= Disque : coussin entre deux vertèbres. Son bord est fibreux, son centre est mou.
# Une journée
.14 .32 | Debout, il s’écrase | Le poids appuie et un peu d’eau s’échappe.
> Le soir, on mesure un peu moins que le matin.
.32 .48 | On se penche en avant | L’avant se pince, le gel tend à reculer.
.48 .6 | On se penche en arrière | C’est l’inverse : le gel tend à avancer.
> Ces mouvements sont normaux, et ils aident le disque.
.6 .74 | On s’allonge | La pression baisse. L’eau revient, avec ce qui le nourrit.
# Et la hernie ?
.74 1 | Le gel s’échappe | Si l’anneau se fend, un peu de gel sort et peut irriter un nerf.
> Beaucoup de hernies ne font pas mal, et la plupart fondent toutes seules.
+ Le disque adulte n’a presque pas de vaisseaux : il se nourrit par diffusion.
R Le disque est un coussin d’eau > Debout, il se vide un peu > Le mouvement déplace le gel > Allongé, il se remplit > Si l’anneau se fend, une hernie peut sortir
Q Pourquoi est-on plus grand le matin ? | Les disques se sont remplis d’eau la nuit | Les os ont grandi | On est plus reposé | Allongé, plus rien n’appuie dessus.
Q Plier le dos est-il dangereux ? | Non, c’est un mouvement normal | Oui, toujours | Oui, après 20 ans | Le disque a besoin de mouvement pour se nourrir.
`
