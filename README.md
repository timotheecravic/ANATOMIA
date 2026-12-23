# Anatomia

Atlas 3D interactif, libre et gratuit du corps humain. Tout en français, sans compte, directement dans le navigateur.

![Accueil](docs/images/accueil.webp)

## Ce qu'on peut faire

- Explorer le corps couche par couche : peau, muscles, os, organes, vaisseaux, nerfs.
- Chercher une structure par son nom courant ou savant.
- Isoler, masquer, rendre transparent, couper, éclater, mesurer, annoter.
- Lire une fiche par structure, en version simple ou approfondie.

Le projet est en construction. L'avancement réel est suivi dans [docs/ROADMAP.md](docs/ROADMAP.md).

## Lancer en local

Il faut Node 22 ou plus récent.

```bash
npm install
npm run dev
```

L'application s'ouvre sur http://localhost:5173. Les modèles sont déjà dans le dépôt.

```bash
npm run build
```

Le site prêt à publier se trouve alors dans `dist/`.

## Organisation

| Dossier | Contenu |
|---|---|
| `src/engine` | Moteur 3D : rendu, caméra, sélection, coupes, vue éclatée |
| `src/features` | Pages : accueil, explorateur, mouvements, physiologie, apprentissage |
| `src/data`, `src/state` | Données et état |
| `scripts` | Conversion des modèles, contrôles, miniatures |
| `public` | Modèles, données et images publiés |
| `docs` | Cahier des charges, décisions, sources, licences, tests |

## Avertissement

Anatomia est un outil éducatif. Les textes n'ont pas été validés par un professionnel de santé et ne remplacent pas un avis médical.

## Licences

Code en MIT. Modèles, données et textes en CC BY-SA 4.0, d'après [Z-Anatomy](https://www.z-anatomy.com/), [BodyParts3D](https://lifesciencedb.jp/bp3d/) et [HuBMAP](https://humanatlas.io/). Crédits complets : [docs/LICENSES.md](docs/LICENSES.md).
