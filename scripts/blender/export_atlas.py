"""Exporte l'atlas Z-Anatomy vers un format brut intermédiaire (sources/work/raw).
- structures : maillages évalués (modificateurs appliqués, subdivision plafonnée), en mètres, Y vers le haut, face vers +Z
- courbes : lignes centrales (points + rayon) des vaisseaux et des nerfs
- repères : relief nommé, point d'ancrage et os porteur
- insertions : surfaces d'origine (.o) et de terminaison (.e) avec leur os
Usage : run.sh atlas.blend export_atlas.py dossier_sortie"""
import bpy, json, os, re, sys, collections
import numpy as np
out = sys.argv[sys.argv.index("--") + 1]
os.makedirs(out, exist_ok=True)
AT = re.compile(r"^(.*)\.([oe])(\d{0,2})([lr])$")
main = set()
for c in bpy.data.collections:
    if re.match(r"^\d: ", c.name):
        for o in c.all_objects: main.add(o.name)
for o in bpy.data.objects:
    for m in o.modifiers:
        if m.type == "SUBSURF":
            m.levels = min(m.levels, 1); m.show_viewport = m.levels > 0
    o.hide_viewport = False
bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get()
def conv(a): return np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1).astype(np.float32)
pos, idx, mat = [], [], []
nv = ni = 0
def chain(o):
    r, p = [], o.parent
    while p and len(r) < 16:
        r.append(p.name); p = p.parent
    return r
def geom(o):
    global nv, ni
    e = o.evaluated_get(dg)
    try: me = e.to_mesh()
    except RuntimeError: return None
    if me is None or not len(me.polygons):
        e.to_mesh_clear(); return None
    me.calc_loop_triangles()
    v = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", v)
    t = np.empty(len(me.loop_triangles) * 3, np.int32); me.loop_triangles.foreach_get("vertices", t)
    k = np.empty(len(me.loop_triangles), np.int32); me.loop_triangles.foreach_get("material_index", k)
    M = np.array(o.matrix_world)
    v = v.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]
    t = t.reshape(-1, 3)
    if np.linalg.det(M[:3, :3]) < 0: t = t[:, ::-1]
    mats = [m.name if m else "" for m in me.materials]
    e.to_mesh_clear()
    v = conv(v)
    pos.append(v); idx.append(t.astype(np.uint32)); mat.append(k.astype(np.uint8))
    r = dict(v0=nv, vn=len(v), t0=ni, tn=len(t), mats=mats, min=v.min(0).tolist(), max=v.max(0).tolist())
    nv += len(v); ni += len(t)
    return r
def lines(o):
    c, M, res = o.data, np.array(o.matrix_world), []
    s = float(np.cbrt(abs(np.linalg.det(M[:3, :3]))))
    for sp in c.splines:
        P, R = [], []
        if sp.type == "BEZIER":
            b, n = sp.bezier_points, 6
            seg = len(b) if sp.use_cyclic_u else len(b) - 1
            for i in range(seg):
                a, d = b[i], b[(i + 1) % len(b)]
                for j in range(n):
                    t = j / n; u = 1 - t
                    P.append(u**3*np.array(a.co) + 3*u*u*t*np.array(a.handle_right) + 3*u*t*t*np.array(d.handle_left) + t**3*np.array(d.co))
                    R.append(a.radius * u + d.radius * t)
            if len(b): P.append(np.array(b[0 if sp.use_cyclic_u else -1].co)); R.append(b[-1].radius)
        else:
            for p in sp.points: P.append(np.array(p.co)[:3]); R.append(p.radius)
        if len(P) > 1:
            P = conv(np.array(P) @ M[:3, :3].T + M[:3, 3])
            res.append(dict(p=np.round(P, 5).tolist(), r=[round(x * s * (c.bevel_depth or 0), 6) for x in R], bezier=sp.type == "BEZIER"))
    return res
S, A, L, N = [], [], [], []
for name in sorted(main):
    o = bpy.data.objects[name]
    m = AT.match(name)
    if o.type == "MESH" and re.search(r"\.[ij]$", name):
        if len(o.data.vertices) == 2 and o.parent:
            W = np.array(o.matrix_world); v = conv(np.array([v.co for v in o.data.vertices]) @ W[:3, :3].T + W[:3, 3])
            L.append(dict(name=re.sub(r"\.[ij]$", "", name), label=o.parent.name, chain=chain(o.parent), p=np.round(v, 5).tolist()))
    elif o.type in ("MESH", "CURVE") and not name.endswith(".g"):
        g = geom(o)
        ls = lines(o) if o.type == "CURVE" else None
        if not g: N.append(name); continue
        cols = [c.name for c in o.users_collection]
        r = dict(name=name, chain=chain(o), cols=cols, **g)
        if ls: r["lines"] = ls
        if m: r.update(muscle=m[1], end=m[2], n=m[3], side=m[4], bone=o.parent.name if o.parent else None); A.append(r)
        else: S.append(r)
mats = {}
for m in bpy.data.materials:
    c = list(m.diffuse_color)
    if m.use_nodes and m.node_tree:
        for n in m.node_tree.nodes:
            if n.type == "BSDF_PRINCIPLED": c = list(n.inputs["Base Color"].default_value)
    mats[m.name] = [round(x, 4) for x in c]
np.concatenate(pos).tofile(out + "/pos.f32"); np.concatenate(idx).tofile(out + "/idx.u32"); np.concatenate(mat).tofile(out + "/mat.u8")
groups = {o.name: chain(o) for o in bpy.data.objects if o.name.endswith(".g")}
json.dump(dict(structures=S, attachments=A, landmarks=L, empty=N, materials=mats, groups=groups, nv=nv, nt=ni), open(out + "/raw.json", "w"))
print("EXPORT", len(S), "structures", len(A), "insertions", len(L), "reperes", nv, "sommets", ni, "triangles; vides", len(N), N[:20])
