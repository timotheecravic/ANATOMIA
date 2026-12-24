# Rapport de performances

Mesures du 24 décembre 2026 sur la version compilée, Chrome, Mac M4 (16 Go). Le réseau et le processeur lents sont simulés : le GPU reste celui du Mac.

## Fluidité

Caméra en rotation continue pendant 2,5 secondes, animation en lecture. Refaire : `node scripts/validation/fluidite.mjs`.

| Scène | Images par seconde | 95 % des images en moins de | Triangles |
|---|--:|--:|--:|
| Muscles, corps entier | 60 | 16,7 ms | 1 024 000 |
| Muscles et os translucides | 60 | 16,8 ms | 1 013 000 |
| Organes | 60 | 16,8 ms | 560 000 |
| Vaisseaux | 60 | 16,7 ms | 364 000 |
| Squat | 60 | 16,8 ms | 233 000 |
| Marche | 60 | 16,7 ms | 233 000 |
| Battement du cœur | 60 | 16,8 ms | 18 000 |

Écran 1440 × 900 en double densité. 60 est le plafond de l'écran, pas celui du moteur.
Téléphone simulé (412 × 839, processeur 4 fois plus lent) : 60 images par seconde sur les muscles, le squat et le cœur. **Aucun téléphone réel n'a été mesuré.**

## Chargement, cache vide

Refaire : `node scripts/validation/chargement.mjs`.

| Connexion | Page | Interface | Scène 3D visible | Tout chargé | Volume |
|---|---|--:|--:|--:|--:|
| Sans limite | Accueil | 0,07 s | – | 0,5 s | 1,5 Mo |
| Sans limite | Corps entier | 0,05 s | 0,8 s | 5,9 s | 9,9 Mo |
| Fibre (50 Mbit/s) | Corps entier | 0,12 s | 0,8 s | 6,6 s | 9,9 Mo |
| Fibre (50 Mbit/s) | Une structure | 0,11 s | 0,8 s | 5,5 s | 4,3 Mo |
| Fibre (50 Mbit/s) | Squat | 0,11 s | 1,0 s | 0,9 s | 2,6 Mo |
| 4G (9 Mbit/s), processeur 4× plus lent | Accueil | 0,5 s | – | 2,2 s | 1,5 Mo |
| 4G (9 Mbit/s), processeur 4× plus lent | Corps entier | 0,4 s | 3,0 s | 11,2 s | 9,9 Mo |
| 4G (9 Mbit/s), processeur 4× plus lent | Squat | 0,4 s | 4,1 s | 4,1 s | 3,5 Mo |

La scène est utilisable dès qu'elle est visible : le détail fin arrive ensuite, sans bloquer.

## Réactivité

| Action | Délai jusqu'à l'image |
|---|--:|
| Masquer, isoler, changer une couche, transparence, coupe | 12 à 13 ms |
| Identifier la structure sous le pointeur | 28 ms |
| Recherche (9 mots testés) | 0 à 18 ms, 9 ms en général |

## Mémoire

| Scénario | Début | Fin | Géométries |
|---|--:|--:|--:|
| Explorateur, 25 cycles (régions, coupes, éclatement, isolation) | 16,0 Mo | 17,0 Mo | 86, constant |
| Navigation, 12 allers-retours entre pages 3D | 18,8 Mo | 19,8 Mo | 58 à 59 |

## Tailles

| Élément | Taille |
|---|--:|
| Site complet (450 fichiers) | 32,2 Mo |
| Modèles légers, corps entier (19 fichiers) | 3,8 Mo |
| Modèles détaillés (69 fichiers) | 14,6 Mo |
| Corps articulé (138 fichiers) | 4,1 Mo |
| Code de l'interface, tous les écrans | 1,8 Mo, 0,55 Mo compressé |

## Choix qui comptent

Un état par pièce dans une texture au lieu d'un matériau par pièce (20 à 35 appels de rendu pour 3 196 pièces), deux niveaux de détail, compression meshopt décodée hors du fil principal, rendu seulement quand quelque chose bouge, densité d'écran adaptée automatiquement.
