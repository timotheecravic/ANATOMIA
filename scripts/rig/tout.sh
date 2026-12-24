#!/bin/zsh
# Squelette articulé, poids et lignes d'action (après scripts/tout-reconvertir.sh).
set -e; cd "$(dirname "$0")/../.."
.venv/bin/python -W ignore scripts/rig/squelette.py; .venv/bin/python -W ignore scripts/rig/poids.py | tail -1; .venv/bin/python -W ignore scripts/rig/publier_rig.py | tail -2; node scripts/rig/compresser.mjs
# Trajets des flux : ils dépendent des identifiants et des poids ci-dessus.
.venv/bin/python -W ignore scripts/fluides/trajets.py | tail -2
