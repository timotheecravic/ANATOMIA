# Sources

## Fichiers utilisés

| Fichier | Origine | Rôle |
|---|---|---|
| `Z-Anatomy.zip` (fichier Blender) | github.com/Z-Anatomy | Géométrie, hiérarchie, attaches |
| `Z-Biomechanics.7z` | github.com/Z-Anatomy | Étude des articulations |
| `TA2.csv` | Z-Anatomy, d'après la Terminologia Anatomica 2 | Noms français, latins, anglais |
| `isa_BP3D_4.0_obj_99.zip` | dbarchive.biosciencedbc.jp | Contrôle des formes, preuve de licence |
| `VH_M_*.glb` | HuBMAP, Human Reference Atlas | Intérieur des reins |
| `myo_sim` | github.com/MyoHub | Couplages du genou |

Ces fichiers (environ 2 Go) ne sont pas dans le dépôt. `scripts/tout-reconvertir.sh` reconstruit toutes les données publiées à partir d'eux.

## Corrections apportées à la source

- Les étiquettes « Rectum » et « Côlon sigmoïde » étaient inversées ou incomplètes : elles ont été réattribuées et l'intestin grêle a été découpé en jéjunum et iléon.
- Un fragment égaré de l'hypothalamus, situé dans le thorax, a été retiré.
- Des noms illisibles (`?x`, `????????`) ont reçu un nom prudent.
- L'oreille interne, les osselets et le tympan sont des formes simplifiées originales.

## Limites connues de la source

- 28 dents : les dents de sagesse ne sont pas modélisées.
- Un seul sujet, un homme adulte de 1,74 m. Les variations entre personnes ne sont pas représentées.
