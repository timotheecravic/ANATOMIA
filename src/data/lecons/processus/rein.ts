/** Leçons guidées de physiologie : reins et urine. Format décrit dans lire.ts. */
export default `
@urine
I L’urine, c’est du sang filtré, dont on a repris tout ce qui était utile. Suivons-la jusqu’à la sortie.
# D’abord, à quoi ça sert
0 .15 | Nettoyer le sang | Nos cellules rejettent des déchets dans le sang. Deux reins, dans le dos, le nettoient jour et nuit.
> Un cinquième du sang pompé par le cœur passe par eux.
# Fabriquer
.15 .32 | Filtrer beaucoup, garder l’utile | Ils filtrent environ 180 litres par jour. Presque tout est aussitôt repris.
> Il ne reste qu’un à deux litres d’urine.
# Transporter
.32 .45 | L’entonnoir | Au centre du rein, l’urine se rassemble dans une petite poche.
= Bassinet : poche du rein qui recueille l’urine.
.45 .65 | Le toboggan | Deux tuyaux descendent vers la vessie. Ils se contractent par vagues, et poussent l’urine même quand on est couché.
= Uretère : tuyau fin qui conduit l’urine du rein à la vessie.
.65 .85 | Le réservoir | La vessie se laisse remplir comme un ballon. En bas, des anneaux de muscle la gardent fermée.
> Quand elle s’étire assez, l’envie arrive.
# Évacuer
.85 1 | On décide | La vessie se serre, les anneaux s’ouvrent. L’urine sort par l’urètre.
= Urètre : canal par lequel l’urine sort de la vessie.
+ La vessie contient souvent 300 à 500 mL quand le besoin devient net.
R Le sang arrive aux reins > Il est filtré > L’utile est repris > L’urine descend par les uretères > Elle remplit la vessie > On l’évacue
Q Pourquoi n’urine-t-on pas 180 litres par jour ? | Presque tout est repris par le rein | On transpire le reste | La vessie est trop petite | Plus de 99 % de l’eau filtrée retourne dans le sang.
Q Qu’est-ce qui fait descendre l’urine ? | Des vagues de contraction | Seulement la pesanteur | Le cœur | Elle avance même quand on est allongé.
@nephron
I Le néphron est la petite usine du rein. Chacun en a environ un million par rein. Il fait un tri, en deux temps.
# D’abord, l’idée
0 1 ~ | Vider le tiroir, puis ranger | Pour trier un tiroir, on le vide entièrement, puis on remet ce que l’on garde. Le rein fait pareil avec le sang.
= Néphron : unité de travail du rein, faite d’un filtre et d’un long tube.
# Vider
0 .22 | Un filtre sous pression | Une pelote de vaisseaux laisse passer l’eau et tout ce qui est petit. Les cellules et les grosses protéines restent dans le sang.
> Du sang ou des protéines dans l’urine signalent donc un problème.
= Glomérule : petite pelote de vaisseaux qui filtre le sang dans le rein.
# Ranger
.22 .45 | On reprend l’utile | Le premier morceau de tube rend au sang tout le sucre. Il rend aussi la plus grande partie de l’eau et du sel.
.45 .65 | Un grand virage | Le tube plonge, puis remonte. Il rend le fond du rein très salé.
> Ce sel servira à attirer l’eau, plus loin.
.65 .8 | On ajoute des déchets | Le sang se débarrasse encore de quelques produits : acides, potassium, médicaments.
.8 1 | On règle l’eau | S’il fait chaud ou si l’on a peu bu, le dernier tube reprend beaucoup d’eau. L’urine est foncée. Sinon, elle est claire.
+ Une hormone, la vasopressine, commande ce réglage. Le virage est l’anse de Henle.
R Le sang est filtré sous pression > L’eau et les petites molécules passent > L’utile retourne au sang > Quelques déchets sont ajoutés > L’eau est réglée > Le reste devient l’urine
Q Du sucre dans l’urine, est-ce normal ? | Non, il est normalement repris en entier | Oui | Oui, après un dessert | Quand il y en a trop dans le sang, le tube n’arrive plus à tout reprendre.
Q Que veut dire une urine très foncée ? | Le corps économise l’eau | On a trop bu | Le rein est cassé | Il faut boire davantage.
`
