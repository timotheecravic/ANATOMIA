"""Contrôle de la peau : symétrie gauche/droite, face externe d'un seul tenant, bords communs, triangles retournés. Échoue si un défaut revient.
Usage : .venv/bin/python scripts/validation/peau.py (après scripts/conversion/prepare_geometry.py)"""
import json, pathlib, re, sys
import numpy as np
from scipy.spatial import cKDTree
W = pathlib.Path(__file__).resolve().parents[2] / "sources/work/geo"; M = json.load(open(W / "pieces.json"))["pieces"]
pos = np.fromfile(W / "pos.f32", np.float32).reshape(-1, 3).astype(float); idx = np.fromfile(W / "idx.u32", np.uint32).reshape(-1, 3).astype(int); mix = np.fromfile(W / "mix.f32", np.float32); V, T, R, noms, n = [], [], [], [], 0
for p in M:
    if p["kind"] != "s" or "Regions of human body.g" not in p["chain"] or p["sec"] != "Skin-in" or re.search("Nail|Hair|lashes|brow", p["name"], re.I): continue
    s = slice(p["v0"], p["v0"] + p["vn"]); t = idx[p["t0"]:p["t0"] + p["tn"]]; f = (mix[s][t] < .01).all(1); V.append(pos[s]); T.append(t[f] + n); R.append(np.full(f.sum(), len(noms))); noms.append(p["name"]); n += p["vn"]
V, T, R = np.vstack(V), np.vstack(T), np.concatenate(R); u = np.unique(T); fautes = []
def dire(nom, valeur, limite, unite=""): ok = valeur <= limite; print(("ok   " if ok else "FAUX ") + f"{nom} : {valeur:.4g}{unite} (limite {limite:g}{unite})"); fautes.extend([] if ok else [nom])
dire("écart entre un côté et l'image du côté opposé", cKDTree(V[u]).query(V[u] * [-1, 1, 1])[0].max() * 1e3, .01, " mm")
g = np.unique(np.round(V / 4e-5).astype(np.int64), axis=0, return_inverse=True)[1].ravel(); X = np.zeros((g.max() + 1, 3)); X[g] = V; q = g[T]; N = np.cross(X[q[:, 1]] - X[q[:, 0]], X[q[:, 2]] - X[q[:, 0]]); A = np.linalg.norm(N, axis=1); N /= A[:, None] + 1e-20
e = np.sort(np.concatenate([q[:, [0, 1]], q[:, [1, 2]], q[:, [2, 0]]]), 1); f = np.tile(np.arange(len(q)), 3); k = e[:, 0] * (len(X) + 1) + e[:, 1]; o = np.argsort(k, kind="stable"); lim = np.r_[np.nonzero(np.diff(k[o], prepend=-1))[0], len(o)]; nb = np.diff(lim)
j = lim[:-1][nb == 2]; a, b = f[o[j]], f[o[j + 1]]; autre = R[a] != R[b]; l = np.linalg.norm(X[e[o[j], 0]] - X[e[o[j], 1]], axis=1); d = (N[a] * N[b]).sum(1)
trop = {} # une tranche rangée avec la face externe met trois faces sur un même bord ; une région entière en retrait n'a plus de bord commun
for x in np.nonzero(nb > 2)[0]:
    h = f[o[lim[x]:lim[x + 1]]]; w = np.linalg.norm(X[e[o[lim[x]], 0]] - X[e[o[lim[x]], 1]])
    for z in set(R[h]):
        if (R[h] == z).sum() > 1: trop[z] = trop.get(z, 0) + w
commun = np.bincount(np.r_[R[a[autre]], R[b[autre]]], np.r_[l[autre], l[autre]], len(noms)); faux = [f"{noms[z]} {w * 1e3:.0f} mm" for z, w in trop.items() if w > .1 * commun[z] and w > .01]
dire("régions dont la face externe est mal étiquetée" + (f" ({', '.join(faux[:6])})" if faux else ""), len(faux), 0)
c = X[e[o[j]]].mean(1); tronc = (c[:, 1] > .13) & (c[:, 1] < 1.45) & (np.abs(c[:, 0]) < .2) & ~np.array([bool(re.search("Urogenital|Anal|arm|thorax", noms[R[x]] + noms[R[y]])) for x, y in zip(a, b)])
dire("triangles retournés (tronc et cuisses)", int(((d < -.5) & tronc & (np.minimum(A[a], A[b]) > 1e-8)).sum()), 0)
print(len(noms), "régions,", len(T), "triangles externes,", int((nb == 1).sum()), "arêtes sans vis-à-vis"); sys.exit(bool(fautes))
