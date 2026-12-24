#!/bin/zsh
# Mesure les collisions après une modification. controle.sh [0 tissus et os | 1 muscles entre eux aussi | 2 os seulement] [instants par mouvement]
set -e -o pipefail; cd "$(dirname "$0")/../.."; W=sources/work
[[ $W/bin/collisions -nt scripts/rig/collisions.cpp ]] || clang++ -O3 -std=c++17 -I scripts/optimization scripts/rig/collisions.cpp -o $W/bin/collisions
[[ $W/rig/poids.u8 -nt $W/rig/poids.npz && $W/rig/poids.u8 -nt scripts/rig/collisions.py ]] || .venv/bin/python -W ignore scripts/rig/collisions.py > /dev/null
node scripts/rig/poses.mjs ${2:-9} > /dev/null; $W/bin/collisions $W/lod $W/rig $W/rig/collisions.tsv ${1:-0}
