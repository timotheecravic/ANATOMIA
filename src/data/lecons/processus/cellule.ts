/** Leçons guidées de physiologie : cellule et énergie. Format décrit dans lire.ts. */
export default `
@division
I Une cellule en fait deux, exactement pareilles. C’est ainsi que l’on grandit et que l’on se répare.
# D’abord, pourquoi ?
0 .05 | Grandir et remplacer | Notre corps a commencé par une seule cellule. Aujourd’hui encore, la peau, l’intestin et le sang se renouvellent sans arrêt.
# Avant de partager, copier
.05 .14 | Tout est en double | Le noyau contient l’ADN, le mode d’emploi. La cellule vient de le copier en entier.
> Ainsi, chaque fille aura le sien.
= ADN : longue molécule qui contient le mode d’emploi de la cellule.
= Noyau : centre de la cellule, où l’ADN est rangé.
# Le partage
.14 .32 | 1. On emballe | L’ADN s’enroule en bâtonnets bien visibles. L’enveloppe du noyau disparaît.
> Il est plus facile de déménager des cartons que des fils emmêlés.
= Chromosome : fil d’ADN enroulé. Copié, il ressemble à un X.
.32 .48 | 2. On s’aligne | Les chromosomes se rangent au milieu, tenus par des câbles.
.48 .66 | 3. On sépare | Les câbles tirent. Chaque X se coupe en deux moitiés identiques, une de chaque côté.
.66 .84 | 4. On referme | Deux noyaux se forment et la cellule se pince au milieu.
.84 1 | Deux cellules | Elles ont exactement le même mode d’emploi.
+ Prophase, métaphase, anaphase, télophase : c’est la mitose. Une cellule humaine a 46 chromosomes ; quatre sont dessinés ici.
# Quand le contrôle lâche
cancer .26 .42 | La division sans fin | Des points de contrôle arrêtent une cellule abîmée. S’ils ne marchent plus, une tumeur peut apparaître.
R La cellule copie son ADN > Il s’enroule en chromosomes > Ils s’alignent au milieu > Les copies se séparent > La cellule se pince > Deux cellules identiques
Q Pourquoi copier l’ADN avant de se diviser ? | Pour que chaque cellule ait le sien, complet | Pour aller plus vite | Pour changer les gènes | Sinon, chacune n’aurait que la moitié du mode d’emploi.
Q Les deux cellules sont-elles différentes ? | Non, elles ont le même ADN | Oui, toujours | Oui, une sur deux | C’est la méiose qui donne des cellules différentes.
@proteine
I Un gène est une recette. La cellule la recopie, la lit, et fabrique une protéine.
# D’abord, l’idée
0 .12 | Un livre que l’on ne sort pas | L’ADN est un grand livre de recettes, gardé dans le noyau. Chaque gène est une recette.
> On ne sort jamais le livre : on en fait une photocopie.
= Gène : morceau d’ADN qui contient la recette d’une protéine.
= Protéine : longue molécule qui fait le travail dans la cellule.
# La photocopie
.12 .4 | 1. On recopie | Une enzyme ouvre l’ADN et recopie la recette. Cette copie s’appelle l’ARN messager.
= ARN messager : copie d’un gène, qui peut sortir du noyau.
= Enzyme : molécule qui en découpe ou en transforme une autre.
.4 .54 | 2. Elle sort | La copie passe par un petit trou du noyau et rejoint la cuisine de la cellule.
# La cuisine
.54 .88 | 3. On lit trois lettres à la fois | Une machine lit la copie. Trois lettres, un ingrédient : elle l’ajoute à la chaîne.
= Ribosome : machine qui lit l’ARN et assemble la protéine.
= Acide aminé : petite brique qui forme les protéines.
.88 1 | 4. Elle se plie | La chaîne terminée prend une forme précise. C’est cette forme qui lui donne son travail.
> Insuline, hémoglobine, collagène : tout naît ainsi.
+ Étape 1 : la transcription. Étape 3 : la traduction. Un groupe de trois lettres est un codon.
R Le gène est dans le noyau > Il est recopié en ARN messager > La copie sort du noyau > Le ribosome la lit trois par trois > Il assemble les briques > La protéine se plie et travaille
Q Pourquoi faire une copie ? | L’ADN ne quitte pas le noyau | L’ADN est trop petit | Pour le détruire | La copie, elle, peut sortir.
Q Combien de lettres pour une brique ? | Trois | Une | Quatre | Chaque groupe de trois désigne un acide aminé.
@enzymes
I Sans enzymes, digérer un repas prendrait des années. Elles rendent la vie assez rapide pour exister.
# D’abord, à quoi elles servent
0 .2 | Une forme, une tâche | Une enzyme est une protéine avec un creux. Une seule sorte de molécule s’y emboîte, comme une clé dans une serrure.
= Enzyme : protéine qui accélère une réaction.
= Site actif : creux de l’enzyme, où se fait la réaction.
# Au travail
.2 .34 | 1. Elle attrape | La molécule se glisse dans le creux. L’enzyme se resserre un peu autour d’elle.
= Substrat : molécule sur laquelle l’enzyme travaille.
.34 .5 | 2. Elle coupe | La molécule est coupée en deux. Les morceaux s’en vont.
> L’enzyme, elle, est intacte.
.5 .66 | 3. Elle recommence | La même enzyme fait ce travail des milliers de fois, sans s’user.
# Ce qui la dérange
.66 .76 | Il fait froid | Tout bouge moins vite : elle travaille lentement. Rien n’est abîmé.
> C’est pour cela que le réfrigérateur conserve les aliments.
.76 1 | Il fait trop chaud | Elle se déforme. Plus rien ne s’emboîte, et c’est souvent définitif.
> Comme un blanc d’œuf qui cuit : il ne redevient jamais liquide.
+ Double spécificité : de substrat et de réaction. L’acidité compte aussi : la pepsine travaille en milieu très acide, l’amylase en milieu presque neutre.
R L’enzyme a un creux > Une seule molécule s’y emboîte > La réaction se fait > L’enzyme est intacte et recommence > Le froid la ralentit > La chaleur la déforme
Q Une enzyme s’use-t-elle en travaillant ? | Non, elle recommence des milliers de fois | Oui, après une fois | Oui, elle est mangée | Elle ressort intacte de chaque réaction.
Q Que fait une forte chaleur ? | Elle déforme l’enzyme | Elle l’accélère sans fin | Rien | Sans la bonne forme, la molécule ne s’emboîte plus.
`
