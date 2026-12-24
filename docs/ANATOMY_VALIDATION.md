# Validation anatomique

**Aucun professionnel de santé n'a relu ce projet.** Ce document décrit les contrôles réellement faits, et ce qu'ils ne prouvent pas.

## Contrôles automatiques

Relancés à chaque modification avec `npx vitest run`.

| Contrôle | Portée |
|---|---|
| Chaque pièce a des triangles, un nom français, un système, une fiche | 3 269 pièces, 1 876 structures |
| Droite et gauche vont par deux et sont du bon côté du corps | toutes les pièces paires |
| Dimensions du catalogue identiques à celles des modèles | 76 blocs |
| Aucun triangle orphelin, aucune pièce perdue par la simplification | deux niveaux de détail |
| Voisins et attaches renvoient à des structures réelles | 705 zones d'attache |
| Reliefs posés sur leur structure et du bon côté | 1 088 points |
| « Latéral » plus loin du milieu que « médial », « supérieur » au-dessus d'« inférieur » | reliefs nommés par paires |
| Structures citées par les visites, quiz, mouvements et processus | toutes |

## Contrôles croisés

| Sujet | Référence | Résultat |
|---|---|---|
| Noms français | Wikidata (CC0) | 909 comparés, 709 concordants, 200 relus, 6 corrigés |
| Nomenclature | Terminologia Anatomica 2 | numéro d'entrée affiché dans la fiche quand il existe |
| Amplitudes des articulations | études mesurées, citées dans chaque mouvement | valeurs et sources affichées |
| Couplages du genou | MyoSim (modèle biomécanique publié) | rotule, glissement et rotation du tibia |
| Physiologie | chapitres StatPearls, revues scientifiques, OpenStax | références affichées dans chaque processus |
| Dimensions du corps et des organes | 15 valeurs publiées (PubMed, StatPearls) | 14 dans la plage publiée, 1 au-dessus (œsophage), détail dans [MESURES.md](MESURES.md) |

## Collisions entre pièces

`./scripts/rig/controle.sh` pose le corps à 9 instants de chaque mouvement et mesure ce qui se traverse, sommet par sommet.

| Mesure | Avant | Maintenant |
|---|--:|--:|
| Mouvements mesurés | 88 (883 poses) | 160 (1 530 poses) |
| Tissus à l'intérieur des os, profondeur cumulée par pose | 2,70 m | 0,06 m |
| Os à l'intérieur d'autres os, profondeur cumulée par pose | 6,5 cm | 1,8 cm |
| Couples de pièces qui se traversent de plus de 5 mm | 394 | 59 |

Les 59 couples restants concernent quelques points de surface, surtout genou ou hanche très pliés et bras levés à la verticale. `SEULS=id,id ./scripts/rig/controle.sh` limite la mesure aux mouvements en cours de réglage.

## Contrôles visuels

Captures relues une à une pendant la construction : corps entier par système, 160 mouvements à plusieurs instants, 55 processus (ordinateur et téléphone), 47 cours étape par étape, vues éclatées et coupes. Ils ont fait corriger, entre autres :

- « rectum » et « côlon sigmoïde » inversés ;
- un fragment d'hypothalamus placé dans le thorax ;
- des pièces en double ou attribuées au mauvais côté ;
- des vaisseaux et un follicule mal placés dans le schéma de la peau ;
- le trapèze, dont les parties haute et basse étaient échangées dans la source ;
- 52 attaches musculaires du mauvais côté, 118 origines et terminaisons inversées, 23 copies symétriques manquantes ;
- les régions de la peau, séparées par des coutures visibles, et les lèvres retournées vers l'intérieur ;
- des faces internes de la peau prises pour la surface (cuisse gauche, fesses, chevilles, avant-bras, oreilles), qui formaient des marches de 3 mm ;
- la cornée opaque, qui cachait l'iris.

## Niveau de fiabilité affiché

Chaque fiche indique dans son onglet Sources l'un de ces niveaux :

| Niveau | Sens |
|---|---|
| Modèle identifié, texte rédigé | forme d'une source connue ; texte fondé sur les connaissances courantes, sans validation médicale |
| Forme construite ou découpée | illustration pédagogique, limites indicatives |

Les mouvements et les processus annoncent leur précision de la même façon : trajets du modèle, en partie reconstruits, ou schéma.

## Ce qui reste à faire par un spécialiste

1. Relire les fiches rédigées, en priorité les muscles et les nerfs.
2. Contrôler les trajets reconstruits (lymphe, liquide cérébro-spinal, voies nerveuses).
3. Vérifier les rôles des muscles dans les 34 exercices et 9 gestes du quotidien.
