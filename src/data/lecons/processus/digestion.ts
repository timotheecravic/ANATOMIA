/** Leçons guidées de physiologie : digestion. Format décrit dans lire.ts. */
export default `
@digestion
I Que devient un repas ? Il traverse un tube de plusieurs mètres, est découpé, trié, puis ses morceaux utiles passent dans le sang.
# D’abord, l’idée
0 1 ~ | Un seul long tube | De la bouche à l’anus, c’est le même tuyau, avec des zones spécialisées. Des organes voisins y versent leurs sucs.
> Tant que l’aliment est dans le tube, il n’est pas encore vraiment dans le corps.
# Découper
0 .1 | 1. La bouche | Les dents broient. La salive mouille et commence à couper l’amidon du pain ou des pâtes.
= Amidon : gros sucre présent dans le pain, les pâtes et les pommes de terre.
.1 .22 | 2. L’œsophage | Une vague de contraction pousse la bouchée jusqu’à l’estomac.
> On pourrait avaler la tête en bas !
= Péristaltisme : vague de contraction qui fait avancer le contenu du tube.
.22 .4 | 3. L’estomac | Il malaxe tout avec un liquide très acide. Le repas devient une bouillie.
.4 .5 | 4. Le grand mélange | Le foie envoie la bile, le pancréas envoie ses sucs. Presque tout est coupé ici.
# Absorber
.5 .74 | 5. L’intestin grêle | Les morceaux sont assez petits pour traverser la paroi. Ils passent dans le sang.
> C’est ici que l’on se nourrit vraiment.
= Nutriment : petit morceau d’aliment que le corps peut utiliser.
.74 .92 | 6. Le gros intestin | Il récupère l’eau. Des bactéries utiles s’occupent des fibres.
.92 1 | 7. La sortie | Ce qui reste attend, puis est évacué quand on le décide.
+ La durée varie beaucoup selon le repas et la personne : souvent entre un et trois jours au total.
R La bouche broie > L’estomac malaxe dans l’acide > Bile et suc du pancréas découpent > L’intestin grêle absorbe > Le gros intestin récupère l’eau > Les restes sortent
Q Où les nutriments passent-ils dans le sang ? | Dans l’intestin grêle | Dans l’estomac | Dans la bouche | Sa paroi, pleine de replis, est faite pour cela.
Q Peut-on avaler la tête en bas ? | Oui, le tube pousse les aliments | Non, ils tomberaient | Seulement les liquides | Une vague de contraction les fait avancer.
@deglutition
I Avaler dure à peine une seconde. Pourtant, il faut fermer deux portes au bon moment, sinon on s’étouffe.
# D’abord, le problème
.42 .54 | Un carrefour dangereux | Au fond de la gorge, l’air et les aliments se croisent. L’un doit aller vers les poumons, l’autre vers l’estomac.
> Une bouchée du mauvais côté, et l’on tousse.
# Étape par étape
0 .42 | 1. Mâcher | Les dents broient, la langue replace, la salive colle le tout en une boule.
.42 .54 | 2. Pousser | La langue se plaque au palais et envoie la boule vers la gorge. Jusqu’ici, on décide.
> Après, tout devient automatique.
.54 .7 | 3. Fermer les portes | Le palais ferme le nez. Le larynx monte et un clapet couvre l’entrée des poumons.
> La respiration s’arrête un instant.
= Larynx : organe de la voix, à l’entrée des poumons.
= Épiglotte : clapet qui protège les poumons quand on avale.
.7 1 | 4. Descendre | Le tuyau de l’estomac s’ouvre, une vague pousse la boule. On respire de nouveau.
+ Le réflexe est commandé par le tronc cérébral. Après un AVC, il peut être abîmé : on adapte alors la texture des repas.
R On mâche > La langue pousse > Le nez se ferme > L’entrée des poumons se ferme > La bouchée descend > On respire de nouveau
Q Pourquoi ne pas parler la bouche pleine ? | L’entrée des poumons reste ouverte | On mâche moins bien | La salive sèche | Parler ouvre le passage de l’air : la bouchée peut s’y glisser.
Q Que fait l’épiglotte ? | Elle couvre l’entrée des poumons | Elle broie | Elle fabrique la salive | Elle bascule au moment d’avaler.
@estomac
I L’estomac ne fait pas que digérer : il garde le repas en réserve, le broie, puis le laisse partir par petites gorgées.
# D’abord, à quoi il sert
0 .2 | Un réservoir élastique | Le haut se détend pour faire de la place. On peut ainsi manger en vingt minutes ce que l’intestin traitera pendant des heures.
# Le malaxeur
.2 .55 | Une vague descend | Un anneau de muscle se serre et pousse le contenu vers la sortie.
.55 .8 | Mais la sortie est presque fermée | Les gros morceaux sont renvoyés en arrière. Ils frottent, se cassent et deviennent plus fins.
> C’est un va-et-vient, toutes les vingt secondes environ.
= Pylore : porte de sortie de l’estomac.
.8 1 | Une gorgée passe | Seule une bouillie très fine franchit la porte, un petit jet à la fois.
> L’intestin n’est jamais débordé.
+ Les graisses et l’acide qui arrivent dans l’intestin ralentissent la vidange : un repas gras reste plus longtemps.
R Le repas s’accumule > Une vague le pousse > La porte est presque fermée > Les morceaux sont broyés > Un petit jet passe dans l’intestin
Q Pourquoi un repas gras « pèse-t-il » sur l’estomac ? | Il en sort plus lentement | Il est plus lourd | Il gonfle | L’intestin demande à l’estomac de ralentir.
Q Que laisse passer la porte de sortie ? | Une bouillie très fine | Les gros morceaux | Seulement l’eau | Le reste repart se faire broyer.
@absorption
I C’est le moment où l’aliment devient vraiment une partie de nous : il traverse la paroi de l’intestin.
# D’abord, où sommes-nous ?
digestion .5 .74 | Dans l’intestin grêle | Le repas est devenu un liquide plein de morceaux minuscules. Il reste à les faire passer dans le sang.
# Une paroi immense
absorption 0 .25 | Des milliers de petits doigts | La paroi est couverte de replis. Étalée, elle aurait la surface d’un petit appartement.
> Plus de surface, plus de passage.
= Villosité : petit repli de l’intestin, en forme de doigt, qui absorbe les nutriments.
# Deux chemins
.25 .6 | Les sucres et les protéines | Ils traversent une seule couche de cellules et entrent dans les vaisseaux sanguins. Direction : le foie.
> Il trie et met en réserve.
.6 1 | Les graisses | Trop grosses pour ces vaisseaux, elles passent par un canal au centre du repli : la lymphe. Elles rejoindront le sang plus haut.
= Lymphe : liquide clair, transporté par un second réseau de vaisseaux.
+ Glucose et acides aminés passent grâce à des transporteurs. Les graisses voyagent en petites sphères, les chylomicrons.
R Les aliments sont découpés > Ils touchent un repli de l’intestin > Sucres et protéines passent dans le sang > Ils vont au foie > Les graisses passent par la lymphe
Q À quoi servent les replis ? | À augmenter la surface de passage | À broyer les aliments | À retenir les microbes | Plus la surface est grande, plus on absorbe.
Q Où vont d’abord les sucres absorbés ? | Au foie | Au cerveau | Aux reins | Le foie les reçoit en premier et les met en réserve.
@microbiote
I Dans notre intestin vivent autant de bactéries que nous avons de cellules. La plupart nous rendent service.
# D’abord, qui sont-elles ?
0 .1 c | Le gros intestin, leur maison | Chaud, sombre, plein de restes de repas : un endroit parfait pour elles.
.1 .2 m | Des centaines d’espèces | Chacun a son mélange, installé dans les premières années de la vie. Toutes ensemble, elles pèsent environ deux cents grammes.
= Microbiote : ensemble des microbes qui vivent sur nous et en nous.
# Ce qu’elles font pour nous
.2 .42 m | Elles digèrent les fibres | Nous ne savons pas les couper, elles si. En échange, elles fabriquent des vitamines et nourrissent la paroi.
> Manger des fibres, c’est nourrir ces alliées.
.42 .6 m | Elles montent la garde | Elles occupent la place et mangent tout. Un microbe dangereux a du mal à s’installer.
# Quand l’équilibre se rompt
.6 .78 m | Un antibiotique passe | Il tue le microbe visé, mais aussi des bactéries utiles.
> D’où parfois une diarrhée.
.78 1 m | Tout repousse, ou presque | En quelques semaines, l’équilibre revient en grande partie.
+ Un microbiote appauvri est associé à l’obésité, au diabète et à des maladies de l’intestin, sans que l’on sache toujours s’il en est la cause ou la conséquence.
R Des milliards de bactéries vivent dans l’intestin > Elles digèrent les fibres > Elles fabriquent des vitamines > Elles barrent la route aux microbes > Un antibiotique les dérange > Les fibres les aident à revenir
Q Que mange notre microbiote ? | Surtout les fibres que nous ne digérons pas | De la viande crue | De l’air | Fruits, légumes et céréales complètes l’entretiennent.
Q Pourquoi un antibiotique peut-il donner la diarrhée ? | Il tue aussi des bactéries utiles | Il est trop sucré | Il fait bouger l’estomac | L’équilibre de l’intestin est dérangé.
@digestion-chimique
I Mâcher ne suffit pas. Pour entrer dans le sang, un aliment doit être coupé en molécules minuscules. Des enzymes s’en chargent.
# D’abord, l’idée
0 .08 m | Des colliers de perles | L’amidon, les protéines et les graisses sont de longues molécules, comme des colliers. Seules les perles passent dans le sang.
> Il faut donc des ciseaux.
= Enzyme : protéine qui accélère une réaction, ici une paire de ciseaux moléculaire. Chacune ne coupe qu’un type de collier.
# La chaîne des ciseaux
.08 .24 m | 1. Dans la bouche | La salive commence à couper l’amidon en sucres.
> Un pain mâché longtemps devient sucré.
.24 .46 m | 2. Dans l’estomac | L’acide déplie les protéines. Une enzyme les coupe en morceaux.
.46 .7 m | 3. Bile et pancréas | La bile casse les graisses en gouttes fines. Les enzymes du pancréas coupent tout : sucres, protéines, graisses.
.7 .88 m | 4. Les derniers coups de ciseaux | Ils ont lieu à la surface de l’intestin.
.88 1 m | Il ne reste que les perles | Glucose, acides aminés, acides gras : ils sont assez petits pour passer.
= Glucose : petit sucre, carburant des cellules.
= Acide aminé : petite brique qui forme les protéines.
+ Enzymes : amylase pour l’amidon, pepsine et trypsine pour les protéines, lipase pour les graisses. L’eau, les sels et les vitamines passent sans être coupés.
R Les aliments sont de longues chaînes > La salive coupe l’amidon > L’estomac attaque les protéines > Le pancréas coupe presque tout > L’intestin termine > Les petits morceaux passent dans le sang
Q Pourquoi couper les aliments en molécules ? | Seules les petites traversent la paroi de l’intestin | Pour donner du goût | Pour les réchauffer | Une longue chaîne ne passe pas.
Q La bile est-elle une enzyme ? | Non, elle disperse les graisses sans les couper | Oui | Oui, pour les sucres | Elle prépare le travail des enzymes du pancréas.
`
