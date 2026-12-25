/** Leçons guidées, famille « urgences et gestes qui sauvent ». Format décrit dans lire.ts. */
export default `
@arret-cardiaque
I Le cœur s’arrête d’un coup de pomper. Le cerveau n’a plus d’oxygène. Trois gestes simples peuvent sauver la personne : appeler, masser, défibriller.
# D’abord, un cœur en bonne santé
0 .13 c | Une pompe qui ne s’arrête jamais | Le cœur envoie du sang vers le cerveau, 60 à 100 fois par minute. Ce sang apporte l’oxygène.
> Le cerveau n’a aucune réserve : sans sang, il s’éteint en quelques secondes.
0 .13 m | Un ordre électrique, un battement | Une petite décharge parcourt le cœur, puis tout le muscle se serre en même temps. Sur l’écran, chaque battement fait un pic.
= ECG : tracé de l’activité électrique du cœur.
# L’arrêt
.13 .29 m | L’électricité se dérègle | Les pics disparaissent. À la place, un tracé en désordre : chaque fibre se contracte de son côté.
= Fibrillation ventriculaire : tremblement désordonné du muscle du cœur, qui ne pompe plus.
.13 .29 c | Le cœur tremble, le sang s’arrête | Le muscle frémit, mais ne se serre plus. Plus rien ne pousse le sang.
> La personne s’effondre et perd connaissance en quelques secondes.
+ La cause la plus fréquente chez l’adulte est un infarctus. L’arrêt peut en être le tout premier signe.
# Que faire ?
.29 .42 c | Reconnaître et appeler | Parlez-lui, secouez doucement ses épaules : pas de réponse. Regardez sa poitrine : pas de respiration normale. Appelez le 15 ou le 112, en haut-parleur.
> Une respiration rare et bruyante, comme des hoquets, est aussi un signe d’arrêt.
.42 .68 c | Masser fort et vite | Talon d’une main au milieu de la poitrine, l’autre par-dessus, bras tendus. Enfoncez de 5 à 6 cm, deux fois par seconde, puis laissez remonter.
> Vos bras remplacent le cœur : à chaque appui, un peu de sang repart vers le cerveau.
+ Personne formée : 30 compressions, puis 2 insufflations. Sinon, massez sans vous arrêter : c’est déjà très efficace.
.68 .84 c | Défibriller | Allumez l’appareil et suivez sa voix. Une électrode sous la clavicule droite, l’autre sur le côté gauche, sur la peau nue. Ne touchez plus la personne pendant l’analyse.
= Défibrillateur : appareil qui analyse le cœur et envoie un choc électrique si c’est utile.
.68 .84 m | Ce que fait le choc | Pendant un instant, il arrête tout le désordre électrique. Le chef d’orchestre naturel du cœur peut alors reprendre la main.
> Reprenez le massage aussitôt après le choc.
.84 1 c | Continuer jusqu’aux secours | Parfois, le cœur repart. Sinon, on continue à masser en se relayant toutes les deux minutes.
S .16 .29 c | Sans sang, le cerveau s’éteint : la personne ne répond plus. La commande de la respiration s’arrête aussi, parfois après quelques hoquets.
R Le cœur se dérègle > Il tremble et ne pompe plus > Le cerveau manque d’oxygène > La personne s’effondre > Le massage fait circuler un peu de sang > Le choc arrête le désordre > Le cœur peut repartir
Q Quels sont les deux signes d’un arrêt cardiaque ? | Pas de réponse et pas de respiration normale | Une douleur au ventre et de la fièvre | Une peau rouge et chaude | Inutile de chercher le pouls : ces deux signes suffisent pour masser.
Q Peut-on se tromper avec un défibrillateur ? | Non, il ne donne un choc que s’il est utile | Oui, il choque toujours | Oui, il faut un diplôme | L’appareil analyse lui-même le cœur et vous guide à voix haute.
@etouffement
I Un morceau d’aliment bouche le passage de l’air. En une minute, on peut le faire sortir avec deux gestes : des claques dans le dos, puis des pressions sur le ventre.
# D’abord, comment ça marche
0 .14 | Un carrefour dans la gorge | L’air et les aliments passent par la gorge, puis se séparent. L’air va devant, dans la trachée. Les aliments vont derrière, dans l’œsophage.
= Trachée : tuyau qui amène l’air aux poumons.
0 .14 | Une porte qui se ferme | Quand on avale, un petit clapet, l’épiglotte, recouvre l’entrée de la trachée.
> On ne peut pas respirer et avaler au même moment.
= Épiglotte : clapet qui protège la trachée quand on avale.
# Le morceau se coince
.14 .28 | La mauvaise route | On rit, on parle la bouche pleine : la porte s’ouvre au mauvais moment. Le morceau tombe vers la trachée.
.28 .42 | Il reste un passage | Si la personne tousse ou parle, l’air passe encore. Encouragez-la à tousser. Ne la frappez pas.
> La toux est une explosion d’air : c’est le meilleur moyen de chasser le morceau.
# Tout est bouché : agir
.42 .6 | Cinq claques dans le dos | Elle ne peut plus parler ni tousser. Penchez-la en avant, soutenez sa poitrine, et frappez fort entre les omoplates.
> Chaque choc secoue l’air et peut décoller le morceau.
.6 .8 | Cinq pressions sur le ventre | Placez-vous derrière elle. Un poing entre le nombril et le sternum, l’autre main dessus. Tirez vers vous et vers le haut.
> Le diaphragme remonte, l’air des poumons est chassé et pousse le morceau dehors.
= Diaphragme : grand muscle en forme de coupole, sous les poumons.
+ On ne presse jamais le ventre d’un bébé de moins d’un an, ni celui d’une femme enceinte : on appuie sur la poitrine.
.8 1 | L’air revient | On alterne 5 claques et 5 pressions jusqu’à la sortie du morceau. Faites appeler le 15 ou le 112.
> Si elle perd connaissance, allongez-la et commencez le massage cardiaque.
S .44 .6 | Pour parler ou tousser, il faut de l’air qui bouge. S’il n’y a plus un son, c’est que le passage est complètement bouché. Sans oxygène, les lèvres deviennent bleues.
R Le morceau entre dans la trachée > L’air ne passe plus > La personne ne peut plus parler > Cinq claques dans le dos > Cinq pressions sur le ventre > L’air chasse le morceau
Q Une personne tousse très fort en mangeant. Que faire ? | L’encourager à tousser | La frapper dans le dos | Lui donner de l’eau | Tant qu’elle tousse, l’air passe. Une claque pourrait déplacer le morceau et tout boucher.
Q Pourquoi la pression sur le ventre fait-elle sortir le morceau ? | Elle chasse l’air des poumons d’un coup | Elle fait vomir | Elle ouvre l’œsophage | Le diaphragme remonte et comprime les poumons, comme un soufflet.
@hemorragie
I Une artère coupée peut vider le corps de son sang en quelques minutes. Le premier geste est le plus efficace : appuyer fort sur la plaie.
# D’abord, comment le sang circule
0 .14 c | Des tuyaux sous pression | Le cœur pousse le sang dans les artères. Celle de la cuisse est aussi large qu’un petit doigt.
> À chaque battement, le sang avance d’un coup : c’est le pouls.
= Artère : vaisseau qui emmène le sang du cœur vers les organes.
# L’artère est ouverte
.14 .3 c | Le sang sort par saccades | La paroi est coupée. Le sang, poussé par le cœur, jaillit au rythme des battements.
> Un adulte a environ cinq litres de sang. En perdre plus d’un litre rapidement met la vie en danger.
.14 .3 m | Vu dans l’artère | Les globules rouges s’échappent par la brèche. Il en reste moins pour nourrir le reste du corps.
+ Une veine coupée saigne aussi, mais de façon continue, avec un sang plus sombre.
# Arrêter le sang
.3 .5 c | Appuyer, fort, tout de suite | Posez la paume sur la plaie, avec un tissu si vous en avez un. Tendez le bras et ne relâchez pas. Appelez le 15 ou le 112.
.3 .5 m | Pourquoi ça marche | La main écrase l’artère et rapproche les bords de la plaie. Le sang ralentit.
> Les plaquettes ont le temps de s’accrocher et de former un bouchon.
= Plaquettes : petits morceaux de cellules du sang qui bouchent les brèches.
.5 .68 c | Libérer ses mains | Un tissu plié, une bande bien serrée : la pression continue sans vous. Si le sang traverse, appuyez par-dessus, sans rien enlever.
.68 .86 c | Le garrot, si rien ne marche | Seulement sur un bras ou une jambe. Un lien large, 5 à 7 cm au-dessus de la plaie, serré jusqu’à l’arrêt du sang.
> Notez l’heure et ne le desserrez pas : seuls les soignants le retirent.
.86 1 m | Le caillot ferme la brèche | Le bouchon devient solide. À l’hôpital, le chirurgien recoud l’artère.
S .16 .3 c | Le corps essaie de garder le sang pour le cœur et le cerveau : il ferme les vaisseaux de la peau. D’où la pâleur, le froid et les sueurs. Le cœur, lui, s’accélère.
R Une artère est coupée > Le sang jaillit à chaque battement > Le corps se vide > Une main appuie fort > Le sang ralentit > Un caillot bouche la brèche
Q Quel est le tout premier geste devant une plaie qui saigne fort ? | Appuyer directement dessus | Poser un garrot | Laver la plaie | La pression directe arrête la plupart des saignements.
Q Un couteau est resté planté. Que faire ? | Le laisser et appuyer autour | Le retirer vite | Le bouger pour voir | L’objet bouche le trou : l’enlever peut faire jaillir le sang.
@choc-allergique
I Une allergie touche d’habitude le nez ou la peau. Ici, tout le corps réagit en même temps. C’est rare, brutal, et l’adrénaline sauve la vie.
# D’abord, comment naît une allergie
0 .13 c | Une erreur de cible | Le corps se défend contre les microbes. Parfois, il prend une cacahuète ou un venin de guêpe pour un ennemi.
> Au premier contact, il ne se passe rien. Mais le corps s’en souvient.
= Anticorps : protéine de défense qui reconnaît une cible précise.
# L’alarme générale
.13 .3 c | Tout part en même temps | Au contact suivant, des cellules de défense s’ouvrent partout à la fois. Elles libèrent de l’histamine.
> La peau rougit, gonfle et démange.
= Histamine : messager qui ouvre les vaisseaux et provoque des démangeaisons.
.3 .46 m | Les vaisseaux s’élargissent | Leur paroi se relâche et laisse passer l’eau. Il y a trop de place pour trop peu de sang.
> La pression s’effondre.
.3 .46 c | La tension chute | Le cœur s’accélère pour compenser, mais le cerveau reçoit moins de sang. Vertiges, malaise.
.46 .64 c | L’air passe mal | La langue et la gorge gonflent. Plus bas, les bronches se serrent.
> La voix devient rauque, la respiration siffle.
# Agir en une minute
.64 .82 c | L’adrénaline d’abord | Appelez le 15 ou le 112. Allongez la personne. Injectez le stylo dans le côté de la cuisse, même à travers le pantalon.
= Adrénaline : hormone d’urgence du corps. Elle resserre les vaisseaux et ouvre les bronches.
.82 1 m | Pourquoi ça marche | L’adrénaline fait exactement l’inverse de l’histamine : la paroi se resserre, la fuite s’arrête.
> La tension remonte en quelques minutes.
.82 1 c | Ne pas crier victoire | Les signes peuvent revenir quelques heures plus tard. On reste allongé, puis on est surveillé à l’hôpital.
+ Une seconde injection est possible après 5 minutes si les signes persistent.
S .46 .64 c | Chaque signe a sa cause : la peau rougit car ses vaisseaux s’ouvrent, la gorge se serre car elle gonfle d’eau, le malaise vient de la chute de tension.
R Le corps rencontre l’allergène > L’histamine est libérée partout > Les vaisseaux s’ouvrent et fuient > La tension chute, la gorge gonfle > L’adrénaline resserre les vaisseaux > La respiration revient
Q Quel est le seul médicament qui sauve ? | L’adrénaline | Un comprimé contre l’allergie | Le paracétamol | Elle agit à la fois sur la tension, la gorge et les bronches.
Q Où injecter le stylo ? | Dans le côté de la cuisse | Dans le bras | Dans le ventre | Le muscle y est gros et bien irrigué : l’adrénaline passe vite dans le sang.
@malaise
I La vue se voile, les jambes lâchent, et l’on tombe. Le cerveau a manqué de sang quelques secondes. Allongé, tout revient.
# D’abord, un défi permanent
0 .15 | Le sang doit monter | Debout, le cerveau est plus haut que le cœur. À chaque battement, il faut lutter contre la pesanteur.
> Les vaisseaux des jambes se serrent pour que le sang ne reste pas en bas.
# Le réflexe s’emballe
.15 .3 | Le cœur ralentit | Une émotion, une douleur, la chaleur ou une longue attente debout déclenche un réflexe. Le cœur ralentit et les vaisseaux des jambes s’ouvrent.
> Le sang s’attarde dans les jambes.
= Nerf vague : nerf qui ralentit le cœur. Trop actif, il provoque le malaise dit vagal.
.3 .44 | Les signes qui préviennent | Le cerveau reçoit moins de sang. La vue se trouble, les oreilles bourdonnent, on transpire, on a la nausée.
> C’est le moment de s’allonger, jambes relevées.
.44 .58 | La chute | Le cerveau s’éteint quelques secondes. Les muscles se relâchent et la personne tombe.
= Syncope : perte de connaissance brève, par manque de sang au cerveau.
# Allongé, tout s’arrange
.58 .76 | Le sang revient | À plat, il n’a plus à monter. Le cerveau est de nouveau nourri.
> La personne rouvre les yeux en moins d’une ou deux minutes.
+ Relevez-la par étapes : assise d’abord, debout ensuite. Sinon, le malaise peut recommencer.
.76 1 | Elle respire, mais ne se réveille pas | Tournez-la sur le côté, jambe du dessus pliée, tête en arrière, bouche vers le sol. Appelez le 15 ou le 112.
> La langue ne bouche plus la gorge, et un vomissement peut s’écouler.
= PLS : position latérale de sécurité, sur le côté.
.76 1 | Et si elle ne respire pas ? | Pas de respiration normale : ce n’est pas un malaise, c’est un arrêt cardiaque. Remettez-la sur le dos et massez.
S .3 .44 | L’œil et l’oreille réagissent les premiers au manque de sang : voile noir et bourdonnements. La pâleur et la sueur viennent du même réflexe.
R Un réflexe ralentit le cœur > Le sang reste dans les jambes > Le cerveau en manque > La personne tombe > Allongée, le sang revient > Elle se réveille
Q Que faire dès que la vue se voile ? | S’allonger, jambes relevées | Marcher vite | Boire un café debout | Allongé, le sang atteint le cerveau sans effort.
Q Pourquoi mettre une personne inconsciente sur le côté ? | Pour garder sa gorge dégagée | Pour réchauffer son cœur | Pour la réveiller | Sur le dos, la langue et les vomissements peuvent boucher le passage de l’air.
@coup-chaleur
I Le corps doit rester autour de 37 °C. Quand il dépasse 40 °C et que le cerveau se dérègle, c’est le coup de chaleur. Il faut refroidir sans attendre.
# D’abord, le thermostat du corps
0 .14 c | Toujours autour de 37 °C | Le foie, le cerveau et surtout les muscles fabriquent de la chaleur. Une petite zone du cerveau surveille la température.
= Hypothalamus : zone du cerveau qui règle la température, la faim et la soif.
.14 .32 c | Deux moyens de se refroidir | Le sang chaud vient à la surface : on devient rouge. Et l’on transpire.
> En s’évaporant, la sueur emporte la chaleur.
# Le système est dépassé
.32 .5 c | La sueur ne suffit plus | S’il fait très chaud ou humide, la sueur coule mais ne s’évapore plus. L’effort ajoute encore de la chaleur.
> Le corps chauffe plus vite qu’il ne se refroidit.
.32 .5 m | La courbe s’envole | La température quitte les 37 °C. Au-delà de 40 °C, les cellules commencent à s’abîmer.
.5 .66 c | Le cerveau est touché | La personne devient confuse, dit des choses étranges, titube, parfois convulse.
> C’est le signe qui fait la différence avec un simple coup de fatigue.
+ Avant ce stade, l’épuisement dû à la chaleur donne crampes, maux de tête et nausées, avec un esprit clair.
# Refroidir d’abord
.66 .86 c | Dans l’eau froide, jusqu’au cou | Appelez le 15 ou le 112. Un bain d’eau froide est le moyen le plus rapide. Sinon, mouillez tout le corps et ventilez.
> L’eau froide emporte la chaleur beaucoup plus vite que l’air.
.66 1 m | Chaque minute compte | Sans refroidir, la température reste en zone dangereuse. Dans l’eau froide, elle redescend vite.
> Moins de temps au-dessus de 40 °C, c’est moins de dégâts.
.86 1 c | Puis l’hôpital | On y surveille le cerveau, le foie, les reins et les muscles pendant plusieurs jours.
S .5 .66 c | Les neurones supportent très mal la chaleur : confusion et convulsions apparaissent vite. La peau est brûlante, car le corps tente encore d’évacuer sa chaleur.
R Il fait trop chaud > La sueur ne s’évapore plus > La température dépasse 40 °C > Le cerveau se dérègle > On refroidit dans l’eau froide > La température redescend
Q Quel signe distingue le coup de chaleur d’une simple fatigue ? | La confusion | La soif | La peau rouge | Le cerveau est atteint : c’est une urgence vitale.
Q Que faire en premier, avec l’appel au 15 ? | Refroidir la personne | La conduire à l’hôpital en voiture | Lui donner du paracétamol | On refroidit d’abord, on transporte ensuite.
`
