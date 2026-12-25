/** Leçons guidées de physiologie : hormones et équilibre. Format décrit dans lire.ts. */
export default `
@temperature
I Dehors, il peut faire 0 ou 40 °C. Dedans, il fait toujours environ 37 °C. Le corps a un thermostat.
# D’abord, le thermostat
0 .18 c | Au centre du cerveau | Une petite zone compare la température du corps à un réglage : 37 °C environ.
> Trop chaud ou trop froid, elle réagit aussitôt.
= Hypothalamus : zone du cerveau qui règle la température, la faim, la soif et les hormones.
# Trop chaud
.18 .34 m | Ouvrir les radiateurs | Les vaisseaux de la peau s’élargissent. Le sang y amène la chaleur, qui s’échappe. On rougit.
.34 .52 m | Transpirer | L’eau s’évapore et emporte la chaleur. C’est l’évaporation qui refroidit, pas la sueur elle-même.
> Il faut donc boire.
# Trop froid
.52 .68 m | Fermer les radiateurs | Les vaisseaux de la peau se serrent : la chaleur reste au centre. Les doigts deviennent blancs.
.68 .84 c | Frissonner | Les muscles tremblent. Un muscle qui travaille chauffe.
# Et la fièvre ?
.84 1 c | Le réglage monte | Pendant une infection, le thermostat passe à 39, par exemple. On a donc froid alors que l’on est brûlant.
> Ce n’est pas une panne : c’est une défense.
+ Ce maintien de l’équilibre s’appelle l’homéostasie : un capteur, un centre, une réponse, puis un retour.
R Le cerveau compare à 37 °C > Trop chaud : vaisseaux ouverts et sueur > Trop froid : vaisseaux fermés et frissons > La température revient > La fièvre, elle, monte le réglage
Q Pourquoi frissonne-t-on ? | Les muscles fabriquent de la chaleur | On a peur | Le sang gèle | Un muscle au travail chauffe.
Q Pourquoi a-t-on froid quand la fièvre monte ? | Le thermostat est réglé plus haut | La chambre est froide | On a perdu du sang | Le corps se croit trop froid par rapport au nouveau réglage.
@stress
I Un chien aboie, et votre cœur s’emballe. Le corps se prépare en quelques secondes, puis en quelques minutes.
# D’abord, l’alarme
0 .14 | Le cerveau repère un danger | Une petite zone sonne l’alerte avant même que vous ayez réfléchi.
= Amygdale : zone du cerveau qui repère le danger. Rien à voir avec celles de la gorge.
# La réponse rapide : quelques secondes
.14 .32 | Par les nerfs | Le message descend jusqu’à deux petites glandes, posées sur les reins.
= Glande surrénale : glande posée sur le rein, qui fabrique les hormones du stress.
.32 .48 | L’adrénaline | Elle passe dans le sang. Le cœur accélère, le souffle s’ouvre, le foie libère du sucre.
> Tout est prêt pour fuir ou se défendre.
# La réponse lente : quelques minutes
.48 .68 | Par le sang | Le cerveau envoie une première hormone, qui en déclenche une deuxième, qui va jusqu’aux mêmes glandes.
.68 .86 | Le cortisol | Il garde de l’énergie disponible, pour tenir plus longtemps.
= Cortisol : hormone qui maintient l’énergie pendant un stress.
# Le frein
.86 1 | Tout s’éteint | Quand il y a assez de cortisol, il dit au cerveau d’arrêter.
> Si le stress dure des semaines, ce frein ne suffit plus : sommeil, humeur et digestion en souffrent.
+ Cascade : hypothalamus (CRH), hypophyse (ACTH), surrénales (cortisol). Le frein est un rétrocontrôle négatif.
R Le cerveau repère un danger > Les nerfs préviennent les surrénales > L’adrénaline prépare le corps en secondes > Le cortisol prend le relais en minutes > Il freine le cerveau > Le calme revient
Q Pourquoi le cœur bat-il plus vite quand on a peur ? | L’adrénaline prépare le corps à agir | On respire mal | Le cœur est malade | Plus de sang arrive aux muscles.
Q Le stress est-il toujours mauvais ? | Non, il est utile s’il est court | Oui | Oui, même une seconde | C’est quand il dure qu’il abîme.
@glycemie
I Le cerveau a besoin de sucre à chaque instant. Le corps en garde donc une quantité presque fixe dans le sang.
# D’abord, l’idée
0 .2 | Ni trop, ni trop peu | Après un repas, le sucre passe dans le sang : son taux monte. Trop longtemps trop haut, il abîme les vaisseaux.
= Glycémie : quantité de sucre dans le sang.
# Quand il y en a trop
.2 .36 | L’insuline | Le pancréas le détecte et libère une hormone.
= Insuline : hormone qui fait entrer le sucre dans les cellules.
= Pancréas : organe situé derrière l’estomac.
.36 .58 | On range | Les muscles ouvrent leurs portes. Le foie met du sucre de côté.
> Le taux redescend.
# Quand il en manque
.58 .72 | Entre les repas | Le cerveau continue de consommer. Le taux baisse un peu.
.72 .9 | Le glucagon | Le pancréas libère l’hormone contraire. Le foie rend le sucre mis de côté.
> Le taux remonte.
= Glucagon : hormone qui fait sortir le sucre du foie.
.9 1 | L’équilibre | Deux hormones opposées, comme le frein et l’accélérateur. Le taux reste stable toute la journée.
+ Le sucre est stocké sous forme de glycogène. L’exercice fait aussi entrer le sucre dans le muscle, même sans insuline.
# Quand le réglage casse
diabete-2 .2 .4 m | Le diabète | L’insuline manque, ou agit mal. Le sucre reste dans le sang.
R On mange : le sucre monte > L’insuline le fait ranger > Il redescend > Entre les repas, il baisse > Le glucagon le fait sortir du foie > Le taux reste stable
Q Quelle hormone fait baisser le sucre du sang ? | L’insuline | Le glucagon | L’adrénaline | Elle fait entrer le sucre dans les cellules.
Q D’où vient le sucre la nuit, quand on ne mange pas ? | Du foie, qui rend ses réserves | Des os | De l’air | Le glucagon lui en donne l’ordre.
`
