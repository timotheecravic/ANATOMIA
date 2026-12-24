#!/bin/zsh
# Squelette articulé, poids, os à éviter et lignes d'action (après scripts/tout-reconvertir.sh). Environ 40 s.
set -e -o pipefail; cd "$(dirname "$0")/../.."; P=(.venv/bin/python -W ignore); W=sources/work; C=$W/bin/collisions
[[ $C -nt scripts/rig/collisions.cpp ]] || clang++ -O3 -std=c++17 -I scripts/optimization scripts/rig/collisions.cpp -o $C
$P scripts/rig/squelette.py > /dev/null; $P scripts/rig/poids.py | tail -1; $P scripts/rig/publier_rig.py | tail -1
# Os que chaque sommet doit éviter pendant les mouvements : poses rejouées hors navigateur.
node scripts/rig/poses.mjs; $P scripts/rig/collisions.py > /dev/null; $C $W/lod $W/rig $W/rig/obst.brut 5 > /dev/null; $P scripts/rig/obstacles.py > /dev/null; $C $W/lod $W/rig $W/rig/eviter.u8 6 > /dev/null; $P scripts/rig/obstacles.py --sommets | tail -2
$P scripts/rig/publier_rig.py > /dev/null; $P scripts/rig/obstacles.py > /dev/null; $P scripts/rig/collisions.py > /dev/null; node scripts/rig/compresser.mjs
# Trajets des flux : ils dépendent des identifiants et des poids ci-dessus.
$P scripts/fluides/trajets.py | tail -1 | cut -c1-120
