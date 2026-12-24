#!/bin/zsh
# Relance toute la conversion, des fichiers sources aux données publiées (environ 1 minute).
# --blender : relit aussi le fichier Blender d'origine. Puis, serveur de développement lancé : npm run vignettes
set -e; cd "$(dirname "$0")/.."; P=(.venv/bin/python -W ignore)
[[ "$1" == --blender ]] && for k in atlas reperes; do scripts/blender/run.sh sources/zanatomy/atlas/Z-Anatomy/Startup.blend scripts/blender/export_$k.py sources/work/raw; done
$P scripts/conversion/prepare_geometry.py
node scripts/optimization/simplify.mjs
$P scripts/conversion/table.py
mkdir -p sources/work/bin; [[ sources/work/bin/champs -nt scripts/optimization/champs.cpp ]] || clang++ -O3 -std=c++17 scripts/optimization/champs.cpp -o sources/work/bin/champs
sources/work/bin/champs sources/work/lod sources/work/lod/table.txt
$P scripts/conversion/catalogue.py | tail -2
node scripts/optimization/pack.mjs
$P scripts/conversion/publier.py
$P scripts/conversion/fiches.py | tail -3
