"""Range les poids dans l'ordre des GLB et calcule la ligne d'action de chaque muscle.
-> sources/work/rig/<l|d>-<bloc>.raw, public/data/squelette.json"""
from squelette import *
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra, connected_components
import time
t0 = time.time(); Z = np.load(OUT / "poids.npz"); W = {int(k): Z[k] for k in Z.files}; ordre_ix = {k: i for i, k in enumerate(ordre)}
cle = lambda p: np.ascontiguousarray(p.astype(np.float32)).view([("", np.float32)] * 3).ravel()
blocs = {}
for sid, b in enumerate(PACK["b"]): blocs.setdefault(b, []).append(sid)
TRI = {}
for sid in range(len(A["s"])): k = cle(som(sid)); o = np.argsort(k); TRI[sid] = (k[o], o)
rate = 0
for b, sids in blocs.items():
    for L in "ld":
        P = np.fromfile(WORK / f"pack/{b}.{L}.pos.f32", np.float32).reshape(-1, 3); R = np.zeros((len(P), 8), np.uint8)
        for s in sids:
            _, _, a, n = PACK[L][str(s)]; k, o = TRI[s]; q = cle(P[a:a + n]); j = np.minimum(np.searchsorted(k, q), len(k) - 1); rate += int((k[j] != q).sum()); R[a:a + n] = W[s][o[j]]
        R.tofile(OUT / f"{L}-{b}.raw")
print("sommets non appariés :", rate)
# --- lignes d'action
M = {}; att = {}
for k, s in enumerate(A["s"]):
    if len(s) > 23 and s[23] and s[0] >= 0 and s[23][0] in "ot": att.setdefault((s[0], s[1]), {"o": [], "t": []})[s[23][0]].append(np.array(s[6:9]))
for sid, s in enumerate(A["s"]):
    if (len(s) > 23 and s[23]) or s[0] < 0 or SYS[CS[s[0]]] != "muscles": continue
    v = som(sid); t = tri(sid); e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); g = coo_matrix((np.linalg.norm(v[e[:, 0]] - v[e[:, 1]], axis=1) + 1e-6, (e[:, 0], e[:, 1])), shape=(len(v), len(v))).tocsr(); nc, lab = connected_components(g, directed=False); gros = np.argmax(np.bincount(lab[t[:, 0]], minlength=nc)); ok = np.nonzero(lab == gros)[0]
    a = att.get((s[0], s[1])); c = v[ok].mean(0); ax = np.linalg.svd(v[ok] - c, full_matrices=False)[2][0]; pr = (v[ok] - c) @ ax; e1, e2 = ok[np.argmin(pr)], ok[np.argmax(pr)]
    if a and a["t"]: fin = np.mean(a["t"], 0); dep = ok[np.argmin(np.linalg.norm(v[ok] - fin, axis=1))]; d = dijkstra(g, directed=False, indices=dep); d[~np.isfinite(d)] = -1; deb = int(np.argmax(d)); debut_v, fin_v = deb, dep
    elif a and a["o"]: o_ = np.mean(a["o"], 0); debut_v = ok[np.argmin(np.linalg.norm(v[ok] - o_, axis=1))]; d = dijkstra(g, directed=False, indices=debut_v); d[~np.isfinite(d)] = -1; fin_v = int(np.argmax(d))
    else:
        haut = v[e1][1] - .6 * abs(v[e1][0]) > v[e2][1] - .6 * abs(v[e2][0]); debut_v, fin_v = (e1, e2) if haut else (e2, e1)
    d1 = dijkstra(g, directed=False, indices=[debut_v, fin_v]); uu = d1[0] / (d1[0] + d1[1] + 1e-9); fini = np.isfinite(uu) & (lab == gros); K = 9; pts = []; long_ = 0
    for i in range(K):
        x = i / (K - 1); w = np.where(fini, np.exp(-((np.nan_to_num(uu) - x) / .05) ** 2), 0)
        if w.sum() < 1e-6: continue
        w /= w.sum(); p = w @ v; f = np.zeros(len(ordre)); k = W[sid].astype(int); k = np.c_[k[:, :7], 255 - k[:, 4:7].sum(1)]
        for j in range(4): np.add.at(f, k[:, j], w * k[:, 4 + j] / 255)
        q = np.argsort(-f)[:4]; q = q[f[q] > .03]; pts.append([round(float(x_), 4) for x_ in p] + [[int(z), round(float(f[z] / f[q].sum()), 2)] for z in q])
    P = np.array([p[:3] for p in pts]); lg = float(np.linalg.norm(np.diff(P, axis=0), axis=1).sum()); vol = max(1e-7, s[17] * 1e-6); r = float(np.sqrt(vol / (np.pi * max(.01, lg)))); M[sid] = [round(r, 4), pts]
ARR = {k: {a: (b if a in ("voie", "arc") else [round(x, 4) for x in b] if isinstance(b, list) else b) for a, b in J[k].items()} for k in ordre}
json.dump(dict(ordre=ordre, j=[ARR[k] for k in ordre], m=M), open(ROOT / "public/data/squelette.json", "w"), separators=(",", ":"))
import gzip; b = open(ROOT / "public/data/squelette.json", "rb").read(); print(len(M), "lignes d'action", len(b) // 1024, "Ko,", len(gzip.compress(b)) // 1024, "Ko compressé", round(time.time() - t0, 1), "s")
