#!/bin/sh
# Lance un script dans Blender sans interface et sans exécuter le code embarqué dans le fichier .blend.
# Usage : scripts/blender/run.sh fichier.blend script.py [arguments]
D="$(cd "$(dirname "$0")/../.." && pwd)"; B="$1"; S="$2"; shift 2
exec "$D/tools/Blender.app/Contents/MacOS/Blender" -b --factory-startup --disable-autoexec "$B" --python-exit-code 1 -P "$S" -- "$@"
