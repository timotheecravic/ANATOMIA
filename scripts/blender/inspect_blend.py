"""Inventorie un .blend : objets, collections, armatures, modificateurs. Sortie JSON.
Usage : blender -b --factory-startup --disable-autoexec fichier.blend --python-exit-code 1 -P inspect_blend.py -- sortie.json"""
import bpy, json, sys
out = sys.argv[sys.argv.index("--") + 1]
parents = {}
def walk(c, path):
    for ch in c.children:
        p = path + [ch.name]
        parents.setdefault(ch.name, p)
        walk(ch, p)
for s in bpy.data.scenes:
    walk(s.collection, [])
objs = []
def corps(d):
    try: return d.body[:80]
    except UnicodeDecodeError: return None
for o in bpy.data.objects:
    d = o.data
    objs.append(dict(
        name=o.name, type=o.type,
        cols=[parents.get(c.name, [c.name]) for c in o.users_collection],
        parent=o.parent.name if o.parent else None, ptype=o.parent_type, pbone=o.parent_bone,
        verts=len(d.vertices) if o.type == "MESH" else None,
        polys=len(d.polygons) if o.type == "MESH" else None,
        mats=[m.name if m else None for m in d.materials] if hasattr(d, "materials") else [],
        mods=[(m.type, getattr(getattr(m, "object", None), "name", None)) for m in o.modifiers],
        vgs=[g.name for g in o.vertex_groups][:30] if o.type == "MESH" else None,
        cons=[(c.type, getattr(getattr(c, "target", None), "name", None), getattr(c, "subtarget", None)) for c in o.constraints],
        keys=len(d.shape_keys.key_blocks) if o.type == "MESH" and d.shape_keys else 0,
        body=corps(d) if o.type == "FONT" else None,
        dim=[round(v, 5) for v in o.dimensions], loc=[round(v, 5) for v in o.matrix_world.translation],
        bones=len(d.bones) if o.type == "ARMATURE" else None,
    ))
json.dump(dict(version=bpy.data.version[:], unit=bpy.context.scene.unit_settings.scale_length,
               scenes=[s.name for s in bpy.data.scenes], texts=len(bpy.data.texts),
               actions=[a.name for a in bpy.data.actions], objects=objs), open(out, "w"))
print("OBJETS", len(objs))
