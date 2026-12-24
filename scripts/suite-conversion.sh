#!/bin/zsh
# Suite de la conversion quand seules la simplification, les noms ou les fiches changent (environ 45 s).
set -e; cd "$(dirname "$0")/.."; P=(.venv/bin/python -W ignore)
node scripts/optimization/simplify.mjs; $P scripts/conversion/table.py; sources/work/bin/champs sources/work/lod sources/work/lod/table.txt
$P scripts/conversion/catalogue.py | tail -2; node scripts/optimization/pack.mjs; $P scripts/conversion/publier.py; $P scripts/conversion/fiches.py | tail -3; scripts/rig/tout.sh
