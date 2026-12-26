# Rapport de performances

Mesures du 24 décembre 2026 sur la version compilée, Chrome, Mac M4 (16 Go). Le réseau et le processeur lents sont simulés : le GPU reste celui du Mac.

## Fluidité

Caméra en rotation continue pendant 2,5 secondes, animation en lecture. Refaire : `node scripts/validation/fluidite.mjs`.

| Scène | Images par seconde | 95 % des images en moins de | Triangles |
|---|--:|--:|--:|
| Corps complet, peau | 60 | 16,8 ms | 131 000 |
| Muscles, corps entier | 60 | 16,7 ms | 1 038 000 |
| Organes | 60 | 16,7 ms | 614 000 |
| Vaisseaux | 60 | 16,7 ms | 363 000 |
| Squat | 60 | 16,7 ms | 241 000 |
| Marche | 60 | 16,8 ms | 241 000 |
| Battement du cœur | 60 | 16,7 ms | 18 000 |

Écran 1440 × 900 en double densité. 60 est le plafond de l'écran, pas celui du moteur.
Téléphone simulé (412 × 839, processeur 4 fois plus lent) : 60 images par seconde sur le corps complet, le squat et le cœur. **Aucun téléphone réel n'a été mesuré.**

## Chargement, cache vide

Refaire : `node scripts/validation/chargement.mjs`.

| Connexion | Page | Interface | Scène 3D visible | Tout chargé | Volume |
|---|---|--:|--:|--:|--:|
| Sans limite | Accueil | 0,08 s | – | 0,5 s | 1,6 Mo |
| Sans limite | Corps entier | 0,06 s | 0,8 s | 5,9 s | 10,2 Mo |
| Fibre (50 Mbit/s) | Corps entier | 0,12 s | 0,8 s | 6,6 s | 10,2 Mo |
| Fibre (50 Mbit/s) | Une structure | 0,12 s | 0,8 s | 5,4 s | 4,6 Mo |
| Fibre (50 Mbit/s) | Squat | 0,12 s | 1,0 s | 1,0 s | 3,0 Mo |
| 4G (9 Mbit/s), processeur 4× plus lent | Accueil | 0,5 s | – | 2,1 s | 1,6 Mo |
| 4G (9 Mbit/s), processeur 4× plus lent | Corps entier | 0,5 s | 2,6 s | 11,5 s | 10,2 Mo |
| 4G (9 Mbit/s), processeur 4× plus lent | Une structure | 0,5 s | 2,3 s | 7,4 s | 4,6 Mo |
| 4G (9 Mbit/s), processeur 4× plus lent | Squat | 0,5 s | 3,5 s | 4,0 s | 3,1 Mo |

Ces temps sont ceux d'une adresse ouverte directement. En passant par l'accueil, les fichiers communs sont déjà là : le corps apparaît 1,4 s après le clic en 4G simulée.

La scène est utilisable dès qu'elle est visible : le détail fin arrive ensuite, sans bloquer.

## Réactivité

| Action | Délai jusqu'à l'image |
|---|--:|
| Masquer, isoler, changer une couche, transparence, coupe | 12 à 13 ms |
| Identifier la structure sous le pointeur | 29 ms |
| Recherche (9 mots testés) | 0 à 18 ms, 9 ms en général |

## Mémoire

| Scénario | Début | Fin | Géométries |
|---|--:|--:|--:|
| Explorateur, 25 cycles (régions, coupes, éclatement, isolation) | 16,8 Mo | 18,0 Mo | 87, constant |
| Navigation, 12 allers-retours entre pages 3D | 20,0 Mo | 21,1 Mo | 60 à 61 |

## Tailles

| Élément | Taille |
|---|--:|
| Site complet (992 fichiers) | 49 Mo |
| Modèles légers, corps entier (21 fichiers) | 4,3 Mo |
| Modèles détaillés (76 fichiers) | 16 Mo |
| Corps articulé (153 fichiers) | 5,6 Mo |
| Code et textes, tous les écrans et toutes les leçons | 5,0 Mo, 1,8 Mo compressé |

## Choix qui comptent

Un état par pièce dans une texture au lieu d'un matériau par pièce (20 à 35 appels de rendu pour 3 269 pièces), deux niveaux de détail, compression meshopt décodée hors du fil principal, rendu seulement quand quelque chose bouge, densité d'écran adaptée automatiquement.
