# Avancement

Mis à jour le 24 décembre 2026.

## Phase actuelle

Les phases du cahier des charges sont construites et contrôlées. Reste la mise en ligne, qui attend l'accord du propriétaire du projet.

## Réalisé

| Phase | Contenu |
|---|---|
| Ressources | Sources vérifiées, modèles convertis, compressés, renommés ; fiches ; miniatures |
| Exploration | Accueil, cartes successives, recherche, explorateur, couches, vue éclatée, coupes, étiquettes, reliefs, mesures, annotations, comparaison, export |
| Mouvements | Squelette articulé de 133 segments, 88 mouvements, rôles des muscles, vues combinées |
| Physiologie | 31 processus, du battement du cœur à la coupe de la peau |
| Apprentissage | Visites, quiz sur le modèle, fiches de révision, associations, reconstructions |
| Confort | Mobile, hors connexion, réglages, aide, tutoriel, accessibilité |
| Contrôle | Tests automatiques, mesures, audit du cahier exigence par exigence |

État détaillé des 1 438 exigences : [ROADMAP.md](ROADMAP.md).

## Fichiers importants

| Fichier | Rôle |
|---|---|
| `src/engine/renderer/moteur.ts` | Moteur 3D |
| `src/state/scene.ts` | Tout ce qui décrit une vue, donc ce qui s'annule, s'exporte et se partage |
| `src/engine/skeleton/squelette.ts` | Cinématique du corps |
| `scripts/tout-reconvertir.sh` | Des fichiers sources aux données publiées |
| `docs/roadmap-status.json` | État de chaque exigence |

## Problèmes rencontrés et solutions

| Problème | Solution |
|---|---|
| Des milliers de pièces, trop de matériaux | État de chaque pièce dans une texture, 69 blocs |
| Oreille interne et bassinet sous licence non commerciale | Formes créées ou modèle HuBMAP |
| Muscles qui s'écrasent pendant les mouvements | Poids calculés par contact avec les os, volume conservé |
| Reliefs décalés de l'os | Lecture des accroches du fichier Blender |
| Firefox de test incompatible avec macOS 27.2 | Non résolu, signalé |

## Prochaines étapes possibles

1. Mise en ligne.
2. Relecture par un professionnel de santé.
3. Textes propres pour les artères, veines et nerfs qui n'en ont pas.
4. Essais sur téléphones réels et avec un lecteur d'écran.
