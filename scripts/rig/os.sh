#!/bin/zsh
# Après un changement d'articulation : refait le squelette, ajuste les axes et publie les liens (sans recalculer les poids).
set -e -o pipefail; cd "$(dirname "$0")/../.."; P=(.venv/bin/python -W ignore)
SANS_AJUSTEMENT=1 $P scripts/rig/squelette.py > /dev/null; [[ -f sources/work/bin/collisions ]] && $P scripts/rig/collisions.py > /dev/null; sources/work/bin/collisions sources/work/lod sources/work/rig sources/work/rig/sdf.bin 3 > /dev/null; $P scripts/rig/ajuster.py | grep -E "pire"; $P scripts/rig/ajuster_rotule.py | tail -1; $P scripts/rig/squelette.py > /dev/null
$P - <<'P'
import json
S = json.load(open("sources/work/rig/squelette.json")); p = "public/data/squelette.json"; d = json.load(open(p)); v = d["ordre"]; ix = {k: i for i, k in enumerate(S["ordre"])}
if v != S["ordre"]:
    for m in d["m"].values():
        for q in m[1]: q[3:] = [[ix[v[a]], w] for a, w in q[3:]]
d["ordre"] = S["ordre"]; d["j"] = [{a: (b if a in ("voie", "arc") else [round(x, 4) for x in b] if isinstance(b, list) else b) for a, b in S["j"][k].items()} for k in S["ordre"]]; json.dump(d, open(p, "w"), separators=(",", ":"))
P
