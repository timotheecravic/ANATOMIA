/** Leçons guidées de physiologie : flux et fluides. Format décrit dans lire.ts. */
export default `
@lymphe
I Chaque jour, du liquide s’échappe du sang. Un second réseau le récupère, le contrôle et le rend : la lymphe.
# D’abord, d’où vient-elle ?
capillaires .75 1 | Une fuite normale | Dans les plus petits vaisseaux, de l’eau passe entre les cellules. Tout ne revient pas.
> Sans récupération, on gonflerait.
# Le trajet
lymphe 0 .25 | 1. On ramasse | De fins vaisseaux, fermés au bout, aspirent ce surplus. À partir de là, on l’appelle la lymphe.
= Lymphe : liquide clair récupéré entre les cellules.
.25 .5 | 2. On contrôle | Elle traverse les ganglions. Des cellules de défense y cherchent des microbes.
> Quand elles en trouvent, le ganglion gonfle : c’est la boule que l’on sent dans le cou.
= Ganglion : petit filtre sur le trajet de la lymphe.
.5 .75 | 3. On remonte | De plus gros vaisseaux montent devant la colonne. Il n’y a pas de cœur pour la lymphe : ce sont les muscles et la respiration qui la poussent.
.75 1 | 4. On rend au sang | Elle rejoint de grosses veines, derrière les clavicules.
> La boucle est bouclée.
+ Les jambes, l’abdomen et la moitié gauche du haut du corps passent par le conduit thoracique. La lymphe de l’intestin transporte aussi les graisses absorbées.
R Du liquide s’échappe du sang > Des vaisseaux le ramassent > Les ganglions le contrôlent > Il remonte grâce aux muscles > Il retourne dans le sang
Q Pourquoi un ganglion gonfle-t-il pendant une angine ? | Les défenses y travaillent | Il se remplit d’air | Il manque de sang | Ses cellules se multiplient pour combattre.
Q Qu’est-ce qui fait avancer la lymphe ? | Les muscles, la respiration et ses propres vaisseaux | Le cœur | La pesanteur | Elle n’a pas de pompe centrale.
@lcs
I Le cerveau ne repose pas sur l’os : il flotte. Le liquide qui l’entoure le protège et le nettoie.
# D’abord, à quoi sert-il ?
lcs .45 .65 | Un coussin d’eau | Le cerveau est mou. Dans son liquide, il ne pèse presque plus rien, et les petits chocs sont amortis.
= Liquide cérébro-spinal : liquide clair qui entoure le cerveau et la moelle épinière.
# Son trajet
0 .2 | Il naît au centre | Au milieu du cerveau se trouvent des cavités. Leur paroi le fabrique à partir du sang.
= Ventricule cérébral : cavité au centre du cerveau, remplie de liquide.
.2 .45 | De cavité en cavité | Il passe des deux grandes cavités à une troisième, puis à une quatrième, par un canal très étroit.
> Si ce canal se bouche, le liquide s’accumule.
.45 .65 | Il sort | Par de petites ouvertures, il gagne la surface et enveloppe le cerveau.
.65 .85 | Il descend | Une partie va autour de la moelle, jusqu’en bas du dos.
> C’est là que l’on en prélève un peu, lors d’une ponction lombaire.
.85 1 | Il retourne au sang | Il est repris dans de grosses veines du crâne. Il est ainsi renouvelé plusieurs fois par jour.
+ Son volume est d’environ 150 mL. Il ne coule pas comme une rivière : il oscille à chaque battement, avec un déplacement lent.
R Le liquide est fabriqué au centre du cerveau > Il passe de cavité en cavité > Il entoure le cerveau > Il descend autour de la moelle > Il retourne dans le sang
Q Pourquoi le cerveau ne s’écrase-t-il pas sous son poids ? | Il flotte dans un liquide | Il est très dur | Il est vide | Dans ce liquide, il ne pèse presque plus rien.
Q D’où vient ce liquide ? | Du sang, dans les cavités du cerveau | De l’eau que l’on boit directement | Des os | Des tissus spéciaux le fabriquent à partir du sang.
@bile
I La bile est un liquide vert-jaune. Elle fait avec les graisses ce que le savon fait avec une poêle.
# D’abord, le problème
bile .8 1 | L’eau et la graisse ne se mélangent pas | Dans l’intestin, le gras forme de grosses gouttes. Les outils qui le découpent n’y ont pas accès.
> Il faut les casser en gouttes minuscules. C’est le travail de la bile.
= Bile : liquide fabriqué par le foie, qui aide à digérer les graisses.
# Son trajet
0 .22 | Le foie la fabrique | Il en produit toute la journée. De petits canaux la rassemblent.
.22 .5 | La vésicule la garde | Entre les repas, la porte vers l’intestin est fermée. La bile est mise en réserve et se concentre.
= Vésicule biliaire : petit sac sous le foie, qui stocke la bile.
.5 .8 | Le repas arrive | L’intestin détecte le gras et envoie un message par le sang. La vésicule se serre, la porte s’ouvre.
+ Ce message est une hormone, la cholécystokinine.
.8 1 | Au travail | La bile disperse le gras en gouttes très fines.
> Les outils de la digestion peuvent enfin les attaquer.
R Le foie fabrique la bile > La vésicule la stocke > Un repas gras arrive > La vésicule se vide > La bile casse les graisses en petites gouttes > Elles sont digérées
Q Quel organe fabrique la bile ? | Le foie | La vésicule | Le pancréas | La vésicule ne fait que la stocker.
Q À quoi sert-elle ? | À disperser les graisses en gouttes fines | À digérer le sucre | À tuer les virus | Elle agit comme du savon sur une poêle grasse.
@salive
I On en produit de l’ordre d’un litre par jour. La salive protège la bouche et commence déjà la digestion.
# D’abord, d’où vient-elle ?
salive 0 .25 | Trois paires de glandes | Une devant chaque oreille, une sous la mâchoire, une sous la langue. Un petit débit garde la bouche humide.
= Glande : organe qui fabrique un liquide utile.
# L’eau à la bouche
.25 .45 | Rien que d’y penser | L’odeur, le goût, le fait de mâcher : des nerfs préviennent les glandes.
> C’est un réflexe : on ne décide pas de saliver.
.45 .75 | Elle s’écoule | De petits tuyaux la conduisent dans la joue et sous la langue.
# Trois métiers
.75 1 | Mouiller, protéger, couper | Elle colle les aliments en boule pour pouvoir avaler. Elle nettoie les dents. Et elle commence à découper l’amidon.
> Mâchez longtemps du pain : il devient un peu sucré.
= Amidon : gros sucre présent dans le pain, les pâtes et les pommes de terre.
+ L’enzyme qui coupe l’amidon est l’amylase.
R On voit, on sent, on mâche > Des nerfs activent les glandes > La salive coule > Elle mouille les aliments > Elle commence à couper l’amidon
Q Pourquoi le pain devient-il sucré quand on le mâche longtemps ? | La salive coupe l’amidon en sucres | La langue se fatigue | Le pain contient du miel | L’amidon est fait de sucres attachés les uns aux autres.
Q Décide-t-on de saliver ? | Non, c’est un réflexe | Oui | Oui, avec la langue | L’odeur ou le goût suffisent.
@sucs-digestifs
I Pour passer dans le sang, un repas doit être découpé en morceaux minuscules. Des liquides s’en chargent, l’un après l’autre.
# D’abord, l’idée
sucs-digestifs 0 .28 | Des ciseaux dans un liquide | Chaque organe verse un suc. Dedans, des enzymes coupent un type d’aliment précis.
= Enzyme : protéine qui accélère une réaction, ici une paire de ciseaux moléculaire.
# La chaîne
0 .28 | 1. L’estomac | Il verse un acide très fort et une première enzyme, qui attaque les protéines : viande, œufs, lentilles.
> Un mucus épais protège sa propre paroi.
.28 .55 | 2. Le pancréas | Son suc neutralise l’acide, puis coupe les sucres, les graisses et les protéines.
> C’est lui qui fait le plus gros du travail.
= Pancréas : organe situé derrière l’estomac.
.55 .78 | 3. L’intestin | Les dernières coupures se font à la surface de sa paroi.
.78 1 | 4. Le passage | Les morceaux sont assez petits : ils traversent la paroi et rejoignent le sang. L’eau aussi est reprise.
+ Plusieurs litres de sucs sont versés chaque jour, puis réabsorbés en grande partie par l’intestin grêle.
R L’estomac acidifie et attaque les protéines > Le pancréas neutralise et coupe presque tout > L’intestin termine > Les petits morceaux passent dans le sang
Q Pourquoi faut-il découper les aliments ? | Pour qu’ils traversent la paroi de l’intestin | Pour qu’ils aient du goût | Pour les refroidir | Seules de très petites molécules passent dans le sang.
Q Quel organe apporte le plus d’enzymes ? | Le pancréas | L’estomac | Le cœur | Ses enzymes coupent sucres, graisses et protéines.
@humeur-aqueuse
I L’avant de l’œil est transparent : aucun vaisseau n’y passe. C’est un liquide clair qui le nourrit.
# D’abord, le problème
humeur-aqueuse 0 .28 | Nourrir sans boucher la vue | Du sang devant l’image, et l’on ne verrait plus rien. L’œil a trouvé autre chose : un liquide transparent, toujours renouvelé.
= Humeur aqueuse : liquide clair qui nourrit et gonfle l’avant de l’œil.
# Son trajet
0 .28 | Il naît derrière l’iris | L’iris est le rond coloré de l’œil. Juste derrière, un anneau fabrique le liquide à partir du sang.
.28 .5 | Il passe par la pupille | C’est le trou noir au centre de l’iris. Il arrive ainsi à l’avant.
> Il apporte de quoi nourrir la cornée, qui n’a pas de vaisseaux.
.5 .76 | Il tourne lentement | Il monte près de l’iris, plus chaud, et redescend près de la surface, plus fraîche.
.76 1 | Il sort par un filtre | Dans l’angle, un fin filtre le laisse partir vers les veines.
> Autant entre, autant sort : la pression de l’œil reste stable.
# Et si le filtre se bouche ?
glaucome .2 .4 m | La pression monte | Le liquide s’accumule et appuie sur le nerf de la vue. C’est le glaucome.
R Un liquide naît derrière l’iris > Il passe par la pupille > Il nourrit l’avant de l’œil > Il sort par un filtre > La pression reste stable
Q Pourquoi l’avant de l’œil n’a-t-il pas de vaisseaux ? | Ils gêneraient le passage de la lumière | Il n’a pas besoin de manger | Il est trop petit | Un liquide clair les remplace.
Q Que se passe-t-il si le filtre se bouche ? | La pression monte dans l’œil | L’œil se dessèche | On voit mieux | C’est un des mécanismes du glaucome.
@sereuses
I Le cœur bat, les poumons se gonflent : ils bougent sans arrêt contre leurs voisins. Un film de liquide évite qu’ils frottent.
# D’abord, l’idée
sereuses 0 1 ~ | Deux feuilles et un film d’eau | Autour du poumon, deux enveloppes très fines se touchent. Entre elles, à peine quelques gouttes.
> Comme deux vitres mouillées : elles glissent, mais on ne peut pas les décoller.
= Plèvre : double enveloppe fine qui entoure le poumon.
= Péricarde : double enveloppe fine qui entoure le cœur.
# À chaque respiration
0 .4 | On inspire | Le poumon glisse vers le bas contre la paroi. Et comme il y est collé, il s’étire avec elle.
> C’est ce qui le fait se remplir d’air.
.4 .86 | On expire | Il glisse dans l’autre sens. Les deux feuilles restent toujours collées.
.86 1 | Un liquide renouvelé | Un peu est fabriqué, autant est repris par la lymphe.
# Quand l’équilibre se rompt
pneumothorax .18 .56 | De l’air entre les deux | La ventouse ne tient plus. Le poumon se décolle et se dégonfle.
+ S’il y a trop de liquide, on parle d’épanchement : le poumon n’a plus la place de s’ouvrir.
R Deux enveloppes entourent l’organe > Un film de liquide les sépare > Elles glissent sans frotter > Elles restent collées > Le poumon suit la paroi
Q À quoi sert ce liquide ? | À glisser et à garder le poumon collé | À nourrir le poumon | À le refroidir | Un film très mince suffit pour les deux.
Q Que se passe-t-il si de l’air entre dans la plèvre ? | Le poumon se décolle | Le poumon gonfle | Rien | C’est le pneumothorax.
`
