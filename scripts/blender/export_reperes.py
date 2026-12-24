"""Repères nommés (reliefs osseux, parties d'organes) : le trait de légende est accroché à l'os par un modificateur « crochet »,
qu'il faut évaluer pour obtenir le point exact sur la surface. Écrit sources/work/raw/reperes.json."""
import bpy, json, re, sys
out = sys.argv[sys.argv.index("--") + 1]
def chain(o):
    r = []
    while o: r.append(o.name); o = o.parent
    return r
J = [o for o in bpy.data.objects if o.type == "MESH" and re.search(r"\.[ij]$", o.name) and len(o.data.vertices) == 2 and o.parent and o.name in bpy.context.view_layer.objects]
for o in J: o.hide_viewport = False; o.hide_set(False)
bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); L = []
for o in J:
    h = next((m for m in o.modifiers if m.type == "HOOK" and m.object), None); e = o.evaluated_get(dg); me = e.to_mesh(); v = [e.matrix_world @ x.co for x in me.vertices]; e.to_mesh_clear()
    k = h.vertex_indices[0] if h and len(h.vertex_indices) else 1
    f = lambda p: [round(p.x, 5), round(p.z, 5), round(-p.y, 5)]
    L.append(dict(name=re.sub(r"\.[ij]$", "", o.name), chain=chain(o.parent), os=h.object.name if h else None, p=f(v[k]), label=f(v[1 - k])))
json.dump(L, open(out + "/reperes.json", "w")); print("EXPORT", len(L), "reperes, dont accroches", sum(1 for x in L if x["os"]))
