# Rapport de tests

Derniers lancements : 24 décembre 2026, version compilée, Mac M4 (macOS 27.2), Node 22.

## Résultats

| Série | Commande | Résultat |
|---|---|---|
| Types et compilation | `npm run build` | Aucune erreur |
| Tests unitaires et d'intégration | `npx vitest run` | 156 réussis sur 156 |
| Chrome (ordinateur) | `npx playwright test --project=chrome` | 76 réussis sur 76 |
| WebKit (moteur de Safari) | `npx playwright test --project=webkit` | 27 réussis sur 27 |
| Android simulé (Pixel 7) | `npx playwright test --project=mobile` | 6 réussis sur 6 |
| iPhone 15 simulé | `npx playwright test --project=iphone` | 3 réussis, 3 ignorés (gestes à plusieurs doigts simulables dans Chrome seulement) |
| Stabilité | `npx playwright test --project=stabilite` | 2 réussis sur 2 |
| En-têtes de l'hébergeur | `node scripts/servir.mjs` puis `ANATOMIA_URL=http://localhost:4180` | 12 parcours Chrome et 8 parcours WebKit réussis, hors connexion compris |
| Firefox | `npx playwright test --project=firefox` | **Non testé** : la version fournie par Playwright ne démarre pas sur macOS 27.2 |

Dernière série complète, sur la version finale : Chrome a donné 75 réussites et 1 échec. Le test « modèle absent » simulait une panne que le service worker masquait ; le test a été corrigé, puis les six tests de panne ont été répétés quatre fois : 24 réussites sur 24. La stabilité a été mesurée juste avant la correction du double appui.

## Ce que couvrent les tests

- **Données** : chaque pièce a ses triangles, son nom, son système, sa fiche ; droite et gauche vont par deux et sont du bon côté ; les reliefs sont posés sur leur structure ; chaque identifiant cité dans les visites, quiz, mouvements et processus existe.
- **Logique** : recherche (accents, fautes, synonymes), couches, visibilité, opacité, isolation, vue éclatée et retour exact à la place d'origine, coupes, rotations, annuler et rétablir, export et import d'une scène, stockage local, ensembles hors connexion.
- **Parcours** : accueil, navigation, recherche, sélection, fiches, masquage, isolation, transparence, éclatement, coupe, étiquettes, mesures, annotations, comparaison, 88 mouvements, 31 processus, visites, quiz, reconstruction, favoris, réglages, mode sombre, plein écran, hors connexion.
- **Pannes** : modèle absent, catalogue absent, WebGL 2 indisponible, perte du contexte graphique, stockage refusé, adresse inconnue.
- **Formats** : 17 contrôles, dont les neuf tailles d'écran du cahier des charges et le paysage.
- **Accessibilité** : axe-core (WCAG 2.2 A et AA) sur 17 écrans, aucune anomalie.
- **À chaque parcours** : aucune erreur de console, aucune exception, aucune requête en échec.

## Défauts trouvés par les tests, puis corrigés

| Défaut | Correction |
|---|---|
| Au téléphone, le second appui touchait une autre structure, car la fiche décalait la vue | Le double appui garde la structure du premier |
| Le délai du double appui dépendait de la charge du téléphone | Heure réelle de l'événement |
| Reliefs osseux placés à côté de l'os, parfois de plusieurs centimètres | Points relus depuis les accroches du fichier d'origine |
| Bouton « Montrer en 3D » sans état annoncé aux lecteurs d'écran | État transmis |
| Écran vide si le navigateur interdit le stockage | L'application continue et prévient |
| Tutoriel posé sur la tête du modèle, barres sous les panneaux | Marges recalculées |

## Non testé

Téléphones et tablettes physiques, Safari et Edge eux-mêmes (leurs moteurs le sont), Firefox, lecteurs d'écran réels.
