# Avancement

Mis à jour le 26 décembre 2026.

## Phase actuelle

Les phases du cahier des charges sont construites et contrôlées, y compris le cap pédagogique (section 49) et la section 50, ajoutée le 24 décembre 2026 : un espace SVT pour le collège et le lycée, et les blessures et maladies courantes. Le propriétaire du projet met lui-même le site en ligne.

## Réalisé

| Phase | Contenu |
|---|---|
| Ressources | Sources vérifiées, modèles convertis, compressés, renommés ; fiches ; miniatures |
| Exploration | Accueil, cartes successives, recherche, explorateur, couches, vue éclatée, coupes, étiquettes, reliefs, mesures, annotations, comparaison, export |
| Mouvements | Squelette articulé de 165 segments, 160 mouvements, rôles des muscles, conseils et filtres, vues combinées, pose à la main |
| Les bases | 37 leçons en partant de zéro, en cinq parties : se repérer, les quatre tissus, de quoi c'est fait, l'équilibre du corps, les sens. Tissus de chaque pièce dans sa fiche, corps coloré par tissu, renvois depuis les maladies, la physiologie et la SVT |
| Physiologie | 78 processus, classés par thème et par niveau |
| Blessures et maladies | 172 sujets en 19 familles, dont les gestes d’urgence, 26 leçons sur les cancers et les tumeurs, et la santé mentale : film étape par étape, vue dans le corps et vue agrandie, comparaison avec le corps sain, fiche, sources |
| SVT | 43 chapitres (12 au collège, 7 en seconde, 15 en première, 9 en terminale) : essentiel, vocabulaire, idée reçue, quiz corrigé de 6 questions |
| Leçons guidées | 490 leçons en grand format, sans panneau : bases, maladies, processus, SVT et mouvements. L'animation avance à chaque étape. La vidéo et le lecteur complet restent accessibles par un bouton |
| Apprentissage | 47 cours grand format à trois niveaux, avec mots définis, conséquences et résumé, cinq parcours par public, quiz sur le modèle, fiches de révision, associations, reconstructions |
| Confort | Mobile, hors connexion, réglages, aide, tutoriel, accessibilité |
| Contrôle | Tests automatiques, mesures, audit du cahier exigence par exigence |

État détaillé de chaque exigence : [ROADMAP.md](ROADMAP.md).

## Fichiers importants

| Fichier | Rôle |
|---|---|
| `src/engine/renderer/moteur.ts` | Moteur 3D |
| `src/state/scene.ts` | Tout ce qui décrit une vue, donc ce qui s'annule, s'exporte et se partage |
| `src/engine/skeleton/squelette.ts` | Cinématique du corps |
| `scripts/tout-reconvertir.sh` | Des fichiers sources aux données publiées |
| `src/data/apprendre/` | Cours, parcours et quiz |
| `src/data/lecons/` | Textes des leçons guidées |
| `src/features/apprendre/Guide.tsx`, `metteur.ts` | Lecteur guidé commun, et mise en scène de la 3D |
| `src/features/physiologie/films/maladies/base.ts` | Socle commun des films de maladies et de SVT |
| `src/data/bases/` | Liste des leçons de base, tissus de chaque pièce (`composition.ts`), renvois (`liens.ts`) |
| `src/data/maladies/` | Liste et fiches des blessures et maladies |
| `src/data/svt/` | Chapitres, vocabulaire et quiz de SVT |
| `docs/roadmap-status.json` | État de chaque exigence |

## Problèmes rencontrés et solutions

| Problème | Solution |
|---|---|
| Des milliers de pièces, trop de matériaux | État de chaque pièce dans une texture, 76 blocs |
| Oreille interne et bassinet sous licence non commerciale | Formes créées ou modèle HuBMAP |
| Muscles qui s'écrasent pendant les mouvements | Poids calculés par contact avec les os, volume conservé |
| Reliefs décalés de l'os | Lecture des accroches du fichier Blender |
| Tissus et os qui se traversent en mouvement | Os repoussés par une carte de distances, attaches et fibres corrigées |
| Pièces absentes des modèles libres | Construites à partir de leurs voisines, signalées dans la fiche |
| Coutures entre les régions de la peau | Éclairage d'un seul tenant, bords verrouillés |
| Nouveaux exercices où des tissus traversaient les os | Poses réglées une par une : 125 couples de plus de 5 mm, puis 59 |
| Exercices allongés et films larges coupés sur téléphone | Largeur calculée pour chaque mouvement, contrôlée par un test |
| Premier affichage lent en 4G | Fichiers demandés dès le départ, catalogue compact |
| Des particules sortaient de leur trajet quand on revenait en arrière dans un film | Le temps des particules avance toujours, réglé dans le socle commun |
| Un mot-clé secondaire passait devant le sujet cherché (« infarctus » donnait l'AVC) | Mots-clés moins pesants que les noms ; un test vérifie les 172 sujets |
| Des étiquettes se posaient sur les courbes, sur le texte ou l'une sur l'autre | Axes nommés, étiquettes posées à côté des courbes, contrôle automatique de chaque étape de chaque leçon |
| Le même neurone illustrait des maladies du cerveau très différentes | Une vue propre à chacune : réseau, plaques, synapse, branches, nerf et vaisseau |
| Le modèle donnait un état faux pour certains muscles (mollet, ischio-jambiers) dans les leçons de mouvement | Travail de chaque muscle relu à la main, phase par phase ; rien d'affiché quand on ne peut pas conclure |
| Un double appui sur « Continuer » fermait la leçon à la dernière étape | « Terminer » ignore l'appui qui suit de trop près |
| Une animation absente hors connexion laissait une scène vide | Message clair et bouton « Réessayer », le texte reste lisible |
| Firefox de test incompatible avec macOS 27.2 | Non résolu, signalé |

## Prochaines étapes possibles

1. Corps féminin en 3D.
2. Fiches à imprimer.
3. Relecture par un professionnel de santé et par un professeur de SVT.
4. Essais sur téléphones réels et avec un lecteur d'écran.
