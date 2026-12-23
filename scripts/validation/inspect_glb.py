"""Résume un GLB : nœuds, maillages, triangles, dimensions."""
import json, struct, sys
for path in sys.argv[1:]:
    b = open(path, "rb").read()
    n = struct.unpack("<I", b[12:16])[0]
    g = json.loads(b[20:20 + n])
    acc = g["accessors"]
    print("==", path, len(b), g["asset"].get("generator"), g.get("extensionsUsed"))
    for nd in g["nodes"]:
        if "mesh" in nd:
            m = g["meshes"][nd["mesh"]]
            tri = sum(acc[p["indices"]]["count"] // 3 for p in m["primitives"] if "indices" in p)
            a = acc[m["primitives"][0]["attributes"]["POSITION"]]
            print("  ", nd.get("name"), tri, [round(x, 3) for x in a.get("min", [])], [round(x, 3) for x in a.get("max", [])])
