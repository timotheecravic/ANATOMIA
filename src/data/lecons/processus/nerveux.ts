/** Leçons guidées de physiologie : système nerveux. Format décrit dans lire.ts. */
export default `
@commande-motrice
I Vous décidez de plier le coude. En moins d’un dixième de seconde, l’ordre va du cerveau au biceps.
# D’abord, l’idée
0 1 ~ | Une ligne avec un seul relais | Le cerveau est loin du bras. Deux neurones se passent le message, l’un après l’autre.
= Neurone : cellule nerveuse, avec un très long fil pour transmettre les messages.
# Le trajet de l’ordre
0 .13 | 1. La décision | Une bande du cerveau commande les mouvements. Chaque partie du corps y a sa place.
.13 .33 | 2. La descente | Le signal traverse le cerveau, puis sa base.
.33 .43 | 3. Il change de côté | À la base du cerveau, presque tous les fils se croisent. Ils passent de l’autre côté.
> Voilà pourquoi le côté gauche du cerveau commande le côté droit du corps.
.43 .57 | 4. Le relais | Il descend dans la moelle, jusqu’au cou. Là, un second neurone prend le message.
= Moelle épinière : câble de nerfs, dans la colonne vertébrale.
.57 .76 | 5. Le nerf | Le second fil sort de la colonne et file le long du bras.
.76 1 | 6. Le mouvement | Le biceps se contracte, le coude plie. Au même moment, le muscle opposé se relâche.
> Sinon, les deux tireraient l’un contre l’autre.
+ Gyrus précentral, faisceau corticospinal, corne antérieure, nerf musculocutané. Le cervelet et les noyaux profonds préparent et ajustent le geste.
R Le cerveau décide > Le signal descend et change de côté > Un second neurone prend le relais dans la moelle > Il suit le nerf > Le muscle se contracte
Q Une lésion à gauche du cerveau gêne quel côté du corps ? | Le droit | Le gauche | Les deux | Les fils se croisent à la base du cerveau.
Q Que fait le muscle opposé pendant ce temps ? | Il se relâche | Il se contracte aussi fort | Il se déchire | Le système nerveux le met au repos pour laisser faire.
@voie-sensitive
I Quelque chose touche votre doigt. Le message remonte jusqu’au cerveau, qui seul vous le fait sentir.
# D’abord, l’idée
0 1 ~ | Le chemin inverse de l’ordre | Pour bouger, le message descend. Pour sentir, il monte. Trois neurones se relaient.
# Le trajet
0 .13 | 1. Le contact | Dans la peau, des capteurs minuscules se déforment et créent un signal électrique.
.13 .42 | 2. Le nerf | Il remonte la main, l’avant-bras, puis le bras.
.42 .55 | 3. L’entrée | Il entre dans la moelle par l’arrière.
> Les sensations entrent par derrière, les ordres sortent par devant.
.55 .72 | 4. Il change de côté | Il monte tout droit, puis croise à la base du cerveau.
.72 .85 | 5. Le tri | Une zone centrale trie les messages et les envoie au bon endroit.
= Thalamus : centre de tri des sensations, au milieu du cerveau.
.85 1 | 6. Enfin, on sent | Le cerveau reçoit le signal et sait que c’est l’index droit.
> Le doigt capte, mais c’est le cerveau qui ressent.
+ La douleur et la température prennent une autre route, qui croise dès la moelle.
R La peau est touchée > Un capteur crée un signal > Il remonte le nerf > Il entre dans la moelle et change de côté > Il est trié > Le cerveau ressent
Q Où la sensation naît-elle vraiment ? | Dans le cerveau | Dans le doigt | Dans la moelle | Si la route est coupée, le doigt capte, mais on ne sent rien.
Q Le contact à droite est ressenti par… | Le côté gauche du cerveau | Le côté droit du cerveau | Les deux yeux | Le message change de côté en chemin.
@reflexe
I Le médecin tape sous votre genou et la jambe se lève. Vous n’avez rien décidé : c’est un réflexe.
# D’abord, l’idée
0 1 ~ | Un raccourci | D’habitude, le cerveau décide. Ici, la moelle répond toute seule. C’est plus court, donc plus rapide.
= Réflexe : réponse automatique et rapide, sans décision du cerveau.
# Étape par étape
0 .2 | 1. Le choc | Le marteau tape sur le tendon. Le muscle de la cuisse est étiré d’un coup.
.2 .42 | 2. L’alerte | Dans le muscle, un capteur sent cet étirement. Le message part vers la moelle.
.42 .54 | 3. Un seul relais | Dans la moelle, il passe directement au neurone qui commande ce même muscle.
> Moins de relais, donc moins de temps perdu.
.54 .7 | 4. L’ordre | Il repart aussitôt par le même nerf, vers le muscle de la cuisse.
.7 1 | 5. La réponse | Le muscle se contracte, la jambe se lève. Les muscles de derrière sont mis au repos.
> Le cerveau, lui, l’apprend après.
# À quoi ça sert
0 1 ~ | Tenir debout | Toute la journée, dès qu’un muscle s’étire trop, ce réflexe le corrige. Sans lui, on tomberait.
+ Pour le médecin, il vérifie toute la boucle : capteur, nerf fémoral, moelle au niveau L3-L4, muscle.
R Le tendon est frappé > Le muscle s’étire > Un capteur prévient la moelle > Elle répond directement > Le muscle se contracte > La jambe se lève
Q Pourquoi ce réflexe est-il si rapide ? | Il passe par la moelle, sans attendre le cerveau | Le marteau est dur | Le muscle est petit | Il n’y a qu’un seul relais.
Q À quoi sert-il dans la vie courante ? | À garder l’équilibre sans y penser | À courir plus vite | À digérer | Il corrige la posture en permanence.
@influx
I Un nerf transmet un message électrique. Il parcourt le corps à plus de 100 mètres par seconde dans les fibres les plus rapides.
# D’abord, un neurone
.0 .12 | Un long fil au repos | Un neurone est une cellule avec un fil très long, l’axone. Au repos, l’intérieur est chargé en négatif, l’extérieur en positif.
> Comme une pile prête à servir.
= Axone : long fil par lequel un neurone envoie son message.
# Le message part
.12 .3 | Une porte s’ouvre | De petites portes laissent entrer des particules positives. À cet endroit, la charge s’inverse d’un coup.
= Ion : particule qui porte une charge électrique.
+ Le sodium entre, puis le potassium sort. Tout cela dure moins de deux millièmes de seconde.
.3 .85 | Il saute | Le fil est entouré d’une gaine isolante, avec de petits trous. Le signal saute d’un trou à l’autre.
> C’est ce qui le rend si rapide. Sans gaine, il serait cent fois plus lent.
= Myéline : gaine qui entoure les fibres nerveuses et accélère le message.
.85 1 | La pile se recharge | Des pompes remettent tout en place. Le fil est prêt pour le message suivant.
# Quand la gaine disparaît
sclerose-en-plaques .36 .56 m | La sclérose en plaques | Le message ralentit ou s’arrête. Vue trouble, jambe faible, fourmillements : tout dépend du fil touché.
R Au repos, le fil est chargé > Une porte s’ouvre : la charge s’inverse > Le signal passe au trou suivant > Il saute jusqu’au bout > Le fil se recharge
Q À quoi sert la gaine de myéline ? | À rendre le message beaucoup plus rapide | À nourrir le muscle | À le tenir au chaud | Le signal saute d’un trou à l’autre.
Q Le message s’affaiblit-il en route ? | Non, il est recréé à chaque étape | Oui | Oui, dans les jambes | Il arrive aussi fort qu’au départ.
@synapse
I Le nerf ne touche pas tout à fait le muscle. Pour franchir ce petit vide, le message électrique devient chimique.
# D’abord, le problème
0 .1 | Un vide minuscule | Entre le bout du nerf et le muscle, il y a un espace. L’électricité ne peut pas sauter par-dessus.
= Synapse : point de contact entre un neurone et une autre cellule.
# Le passage
.1 .2 | 1. Le signal arrive | Au bout du nerf attendent de petits sacs remplis d’un messager.
.2 .45 | 2. Les sacs s’ouvrent | Ils versent un messager chimique dans le petit espace entre le nerf et le muscle.
= Neurotransmetteur : messager chimique qui passe d’un neurone à la cellule suivante.
.45 .72 | 3. Le muscle le reçoit | Le messager se pose sur des serrures. Des portes s’ouvrent, et un nouveau signal électrique naît dans le muscle.
> Il va se contracter.
.72 1 | 4. On nettoie | Le message est passé. Une enzyme détruit aussitôt le messager.
> Sans cela, le muscle resterait contracté.
+ Ici, le messager est l’acétylcholine. Le curare bloque ses serrures : le muscle est paralysé.
= Enzyme : molécule qui en découpe ou en transforme une autre.
R Le signal arrive au bout du nerf > Des sacs libèrent un messager > Il traverse le vide > Le muscle le reçoit > Il se contracte > Le messager est détruit
Q Comment le message franchit-il le vide ? | Grâce à un messager chimique | En sautant | Par le sang | L’électricité devient chimie, puis de nouveau électricité.
Q Pourquoi détruire le messager ? | Pour que le muscle puisse se relâcher | Pour faire de la place | Il est dangereux | Sinon, l’ordre ne s’arrêterait jamais.
@douleur
I Vous marchez sur une punaise. Le pied se retire avant même que vous ayez mal. Voici pourquoi.
# D’abord, à quoi sert la douleur
0 .12 | Une alarme | Dans la peau, des capteurs réagissent à ce qui menace : piqûre, chaleur, écrasement.
= Nocicepteur : capteur qui signale un danger pour le corps.
# Deux chemins
.12 .32 | Le message monte vers la moelle | Il suit le nerf de la jambe jusqu’au bas du dos.
.32 .46 | Chemin court : retirer le pied | La moelle répond tout de suite. La jambe se plie, l’autre porte le poids.
> On n’a pas encore mal.
.46 .66 | Chemin long : prévenir le cerveau | Pendant ce temps, le message continue de monter.
.66 .84 | On a mal | Le cerveau reçoit l’alerte. Il la situe, et la rend désagréable pour que l’on s’en souvienne.
> La douleur est fabriquée par le cerveau.
# Baisser le volume
.84 1 | Le cerveau peut freiner | Il envoie un signal de frein vers la moelle. Frotter la zone aide aussi.
> Stress, sommeil et attention changent la douleur ressentie.
+ Quand elle dure des mois, le système nerveux devient plus sensible : la douleur est réelle, même si la blessure est guérie.
R La peau est piquée > Le signal va à la moelle > Le pied se retire > Le message monte au cerveau > On a mal > Le cerveau peut freiner la douleur
Q Pourquoi retire-t-on le pied avant d’avoir mal ? | La moelle répond avant que le cerveau soit prévenu | Le pied a son propre cerveau | On a vu la punaise | Le chemin par la moelle est plus court.
Q La force de la douleur mesure-t-elle la gravité ? | Non, pas exactement | Oui, toujours | Oui, chez l’enfant | C’est une protection, pas un appareil de mesure.
@recompense
I Manger, rire, réussir : le cerveau note ce qui est bon et donne envie de recommencer. Les drogues détournent ce circuit.
# D’abord, un circuit utile
0 .08 c | Le circuit de l’envie | Des neurones partent de la base du cerveau vers son centre et vers l’avant.
.08 .2 m | Un messager : la dopamine | Un bon moment en libère un peu. Le neurone la récupère vite.
> Le cerveau retient : « à refaire ».
= Dopamine : messager chimique qui signale ce qui vaut la peine d’être recherché.
# Le détournement
.2 .42 m | La drogue force le circuit | Certaines empêchent de récupérer la dopamine. Elle s’accumule, bien plus qu’avec un plaisir naturel.
.42 .6 m | Le cerveau se protège | C’est trop fort : il retire des serrures.
> Avec la même dose, l’effet diminue. Il en faut plus.
= Tolérance : besoin d’une dose plus forte pour le même effet.
.6 .78 m | Le manque | Sans le produit, il reste trop peu de serrures. Plus rien ne fait envie, sauf reprendre.
= Addiction : continuer malgré les conséquences, sans pouvoir s’arrêter.
# S’en sortir
.78 1 m | Les serrures reviennent | En semaines ou en mois, le circuit se rééquilibre. Se faire aider change tout.
> Tabac info service : 3989. Drogues info service : 0 800 23 13 13.
+ Avant 25 ans environ, l’avant du cerveau, qui freine les impulsions, n’est pas mûr : le risque est plus élevé.
R Un plaisir libère de la dopamine > Le cerveau veut recommencer > La drogue en libère trop > Il retire des serrures > Il en faut plus : c’est la dépendance > Avec le temps et de l’aide, l’équilibre revient
Q L’addiction est-elle un manque de volonté ? | Non, le circuit du cerveau est modifié | Oui | Oui, chez l’adulte | C’est une maladie, et elle se soigne.
Q Pourquoi faut-il des doses de plus en plus fortes ? | Le cerveau a retiré des récepteurs | Le produit devient plus faible | On grossit | Il se protège d’un signal trop fort.
@sommeil
I Dormir n’est pas s’éteindre. La nuit, le cerveau suit un programme précis, qui répare le corps et range la mémoire.
# D’abord, qu’est-ce qui nous endort ?
0 .16 c | Une horloge dans le cerveau | Au centre du cerveau, une horloge suit un rythme proche de 24 heures. La lumière du matin la remet à l’heure.
.16 .3 c | Le signal de la nuit | Quand il fait sombre, une petite glande libère la mélatonine : « il est l’heure ».
> La lumière des écrans la retarde.
= Mélatonine : hormone qui annonce la nuit au corps.
# Le programme de la nuit
.3 .42 m | Sommeil léger | Le cœur, le souffle et les ondes du cerveau ralentissent. Un bruit suffit à réveiller.
.42 .58 m | Sommeil profond | De grandes ondes lentes. Le corps récupère et l’hormone de croissance est libérée.
> Se réveiller à ce moment-là est très difficile.
.58 .7 m | Sommeil paradoxal | Le cerveau est presque aussi actif qu’éveillé : on rêve. Les muscles, eux, sont paralysés.
> Heureusement : sinon, on vivrait ses rêves pour de vrai.
.7 .9 m | On recommence | Quatre à six cycles se suivent, d’environ une heure et demie chacun. Plus de profond au début, plus de rêves vers le matin.
.9 1 c | Le réveil | La lumière coupe la mélatonine et remet l’horloge à l’heure.
+ À la puberté, l’horloge se décale vers le soir. Un adolescent a besoin de huit à dix heures.
R L’obscurité libère la mélatonine > Sommeil léger > Sommeil profond : le corps récupère > Sommeil paradoxal : on rêve > Les cycles se répètent > La lumière réveille
Q Pourquoi éviter les écrans avant de dormir ? | Leur lumière retarde le signal de la nuit | Ils font mal aux bras | Ils refroidissent | L’horloge croit qu’il fait encore jour.
Q Quand rêve-t-on le plus ? | En fin de nuit | Au moment de s’endormir | En début de nuit | Le sommeil paradoxal y dure plus longtemps.
@apprentissage
I Apprendre change vraiment le cerveau : des connexions se renforcent, d’autres disparaissent.
# D’abord, où se cache un souvenir ?
0 .06 c | Pas dans une case | Un souvenir n’est pas rangé dans un tiroir. C’est un chemin entre des milliers de neurones.
.06 .18 m | Un sentier dans les herbes | La première fois, le signal cherche sa route. C’est lent et fragile.
= Synapse : point de contact entre deux neurones.
# Le chemin se trace
.18 .4 m | Répéter | À chaque passage, les contacts du même chemin deviennent plus efficaces.
> Comme un sentier que l’on emprunte tous les jours.
.4 .6 m | Il devient une route | Les contacts grossissent et la gaine des fils s’épaissit. Le signal passe vite, sans effort.
.6 .78 m | Dormir | La nuit, le cerveau rejoue ce qu’il a appris et le range.
> Réviser tard en se privant de sommeil fait perdre une partie du travail.
.78 1 m | Oublier | Un chemin qui ne sert pas s’efface. C’est utile : le cerveau fait de la place.
# Mieux apprendre
.18 .6 m | Trois gestes qui marchent | Revoir plusieurs fois, à quelques jours d’écart. Se poser des questions plutôt que relire. Bien dormir.
+ Cette capacité s’appelle la plasticité. Elle dure toute la vie et explique la rééducation après un AVC.
R On découvre : le signal cherche son chemin > On répète : les contacts se renforcent > Le chemin devient rapide > Le sommeil le range > Ce qui ne sert pas s’efface
Q Quelle est la meilleure façon de réviser ? | Se tester, en plusieurs fois | Tout relire la veille | Écouter en dormant | Chercher la réponse renforce le chemin.
Q Pourquoi dormir après avoir appris ? | Le cerveau rejoue et range | Pour oublier | Pour grandir | Une bonne partie de la mémoire se fixe la nuit.
`
