/** Leçons guidées de physiologie : gènes et ADN. Format décrit dans lire.ts. */
export default `
@meiose
I Pour faire un ovule ou un spermatozoïde, il faut n’en garder que la moitié. Et au passage, on mélange tout.
# D’abord, le problème
0 .12 | 46, c’est trop | Nos cellules ont 46 chromosomes, par paires : un du père, un de la mère. Si l’ovule et le spermatozoïde en avaient 46 chacun, le bébé en aurait 92.
> Il faut donc diviser par deux.
= Chromosome : long fil d’ADN qui porte les gènes.
= Gamète : cellule reproductrice, ovule ou spermatozoïde.
# On mélange
.12 .28 | Les paires se retrouvent | Chaque chromosome a été copié. Celui du père et celui de la mère se collent l’un à l’autre.
.28 .38 | Ils échangent des morceaux | Un bout passe de l’un à l’autre, comme deux joueurs qui s’échangent des cartes.
> Des chromosomes entièrement nouveaux apparaissent.
+ C’est le crossing-over, ou brassage intrachromosomique.
# On partage
.38 .62 | Première division | Les paires se séparent. À gauche ou à droite ? C’est tiré au sort.
> Avec 23 paires, cela donne plus de 8 millions de possibilités.
+ C’est le brassage interchromosomique.
.62 .86 | Deuxième division | Cette fois, ce sont les deux copies qui se séparent.
.86 1 | Quatre cellules | Chacune a 23 chromosomes, et aucune ne ressemble aux autres.
> Voilà pourquoi deux frères et sœurs sont toujours différents.
R Une cellule à 46 chromosomes > Les paires se collent > Elles échangent des morceaux > Elles se séparent au hasard > Les copies se séparent > Quatre cellules à 23 chromosomes, toutes différentes
Q Combien de chromosomes dans un ovule ? | 23 | 46 | 92 | La fécondation rétablira 46.
Q Pourquoi deux sœurs ne se ressemblent-elles pas exactement ? | Chaque ovule et chaque spermatozoïde est un mélange unique | Elles mangent différemment | Leurs parents ont changé | Échanges et tirage au sort recommencent à chaque fois.
@sexe-chromosomes
I Fille ou garçon ? Tout part d’un seul chromosome, et même d’un seul gène.
# D’abord, une paire à part
0 .18 | La vingt-troisième paire | Nous avons 23 paires de chromosomes. Les 22 premières se ressemblent chez tous. La dernière est XX ou XY.
= Chromosome : long fil d’ADN qui porte les gènes.
# Le tirage au sort
.18 .44 | Une chance sur deux | L’ovule apporte toujours un X. Le spermatozoïde apporte un X ou un Y.
> C’est donc lui qui fait la différence.
# L’interrupteur
.44 .62 | Un gène sur le Y | Pendant six semaines, tous les embryons sont pareils. Puis, s’il y a un Y, un de ses gènes s’allume.
= Gène : morceau d’ADN qui contient une instruction.
+ Ce gène est SRY. Sans lui, d’autres gènes, comme WNT4 et RSPO1, dirigent la formation d’un ovaire.
.62 .82 | La glande choisit sa voie | Au départ, elle est identique chez tous. Gène allumé : elle devient un testicule. Sinon : un ovaire.
.82 1 | Les hormones prennent le relais | La glande fabrique ses hormones. Elles forment les organes, puis transforment le corps à la puberté.
> Ce n’est pas toujours aussi simple : il existe des variations naturelles.
R L’ovule apporte un X > Le spermatozoïde apporte X ou Y > Le Y porte un interrupteur > Il transforme la glande en testicule > Sinon, elle devient un ovaire > Ses hormones forment le corps
Q Qu’est-ce qui rend un embryon différent, au départ ? | Un gène du chromosome Y | La taille | La température | Avant qu’il s’allume, tous les embryons sont pareils.
Q Quelle est la chance d’avoir une fille ? | Environ une sur deux | Une sur quatre | Cela dépend de la mère | Le spermatozoïde porte X ou Y, à peu près autant de fois.
@replication
I Avant de se diviser, une cellule doit copier tout son mode d’emploi : plus de 6 milliards de lettres, en quelques heures.
# D’abord, qu’est-ce que l’ADN ?
0 .12 | Une échelle torsadée | Deux longs brins sont reliés par des barreaux. Chaque barreau est une paire de lettres : A avec T, C avec G.
> Si l’on connaît un côté, on devine l’autre. Tout est là.
= ADN : longue molécule qui contient le mode d’emploi de la cellule.
# La copie
.12 .3 | 1. On ouvre | Une enzyme écarte les deux brins, comme une fermeture éclair.
= Enzyme : protéine qui accélère une réaction.
.3 .62 | 2. On complète | Une autre lit chaque brin et pose la bonne lettre en face : un T devant un A, un G devant un C.
.62 .86 | 3. On se relit | Elle vérifie son travail et corrige presque toutes ses fautes.
> Il en reste environ une pour un milliard de lettres.
.86 1 | 4. Deux échelles identiques | Chacune a gardé un brin ancien, et gagné un brin neuf.
+ On dit que la réplication est semi-conservative. Les enzymes sont l’hélicase et l’ADN polymérase.
R L’ADN a deux brins complémentaires > Une enzyme les sépare > Une autre pose les lettres en face > Elle se relit > On obtient deux ADN identiques > La cellule peut se diviser
Q Face à un A, quelle lettre pose-t-on ? | T | C | G | A va toujours avec T, et C avec G.
Q Que contient chaque nouvelle molécule d’ADN ? | Un brin ancien et un brin neuf | Deux brins neufs | Deux brins anciens | C’est ce qui garantit une copie fidèle.
@mutation
I Une seule lettre change dans l’ADN. Parfois rien ne se passe. Parfois, tout change.
# D’abord, comment se lit l’ADN
0 .14 | Des mots de trois lettres | L’ADN est une longue phrase, écrite avec quatre lettres. On la lit trois par trois. Chaque mot désigne une brique de la protéine.
= Protéine : longue molécule qui fait le travail dans la cellule.
= Codon : mot de trois lettres.
# Une faute apparaît
.14 .36 | Une lettre change | Une erreur de copie, un rayon de soleil, la fumée du tabac : une lettre est remplacée.
> Le mot n’est plus le même : la brique risque de changer.
= Mutation : changement dans le texte de l’ADN.
.36 .56 | Le plus souvent, on corrige | Des enzymes surveillent l’ADN. Elles réparent des milliers de défauts par jour dans chaque cellule.
= Enzyme : molécule qui en découpe ou en transforme une autre.
.56 .74 | Parfois, elle reste | Si la cellule se divise avant la réparation, la faute est copiée. Elle est installée.
# Et après ?
.74 1 | Trois possibilités | Rien ne change : deux mots peuvent vouloir dire la même brique. Une brique est différente. Ou toute la suite est décalée.
> Une seule brique changée suffit à donner la drépanocytose.
+ Mutation silencieuse, faux-sens, non-sens ou décalage du cadre de lecture.
drepanocytose .32 .5 m | Un exemple réel | Un A remplacé par un T, et le globule rouge prend la forme d’une faucille.
# Pas toujours une mauvaise nouvelle
mutation .74 1 | La source de la diversité | Dans un ovule ou un spermatozoïde, une mutation se transmet. Sans mutations, aucune espèce n’aurait évolué.
R L’ADN se lit par mots de trois lettres > Une lettre change > Elle est presque toujours réparée > Sinon, elle est copiée > La protéine peut changer > Parfois sans effet, parfois grave
Q Toute mutation est-elle grave ? | Non, beaucoup sont sans effet | Oui | Oui, chez l’adulte | Plusieurs mots désignent la même brique.
Q Quelle mutation se transmet aux enfants ? | Celle d’un ovule ou d’un spermatozoïde | Celle de la peau | Celle d’un muscle | Les autres disparaissent avec la personne.
@groupes-sanguins
I A, B, AB ou O : votre groupe est écrit dans un seul gène, reçu de vos deux parents.
# D’abord, un gène en plusieurs versions
0 .26 | Deux exemplaires chacun | On reçoit chaque gène en double : un de sa mère, un de son père. Celui du groupe sanguin existe en trois versions : A, B et O.
= Allèle : une des versions possibles d’un gène.
> Ici, la mère porte A et O, le père B et O.
# Quatre enfants possibles
.26 .44 | On tire au sort | Chaque parent donne une seule de ses deux versions. Quatre combinaisons : AB, AO, BO, OO.
.44 .6 | Qui se voit ? | A et B se voient toujours. O ne se voit que s’il est seul.
> AO est donc du groupe A. Pour être O, il faut deux O.
= Dominant : version qui se voit toujours.
= Récessif : version cachée, sauf si elle est en double.
# Ce que cela change
.6 .78 | Un drapeau sur les globules | A pose un drapeau sur les globules rouges, B un autre, O aucun. Et le sang se méfie des drapeaux qu’il ne connaît pas.
.78 1 | Donner son sang | Avec un mauvais drapeau, les globules se collent entre eux et sont détruits.
> On vérifie donc toujours le groupe avant.
+ Génotype : la liste des allèles. Phénotype : ce que l’on observe. O négatif peut être donné à tous en urgence.
R On reçoit deux versions du gène > A et B dominent, O est récessif > La combinaison donne le groupe > Elle pose des drapeaux sur les globules > Un drapeau inconnu est attaqué
Q Deux parents du groupe A peuvent-ils avoir un enfant O ? | Oui, s’ils portent tous deux un O caché | Non | Non, jamais | Chacun peut transmettre son O : l’enfant est alors OO.
Q Que se passe-t-il avec un sang incompatible ? | Les globules se collent et sont détruits | Le groupe change | Rien | Des anticorps s’attaquent aux drapeaux inconnus.
`
