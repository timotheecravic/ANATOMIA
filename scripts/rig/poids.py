"""Poids de déformation de chaque sommet : jusqu'à 4 segments rigides.
Les tissus restent attachés aux os qu'ils touchent ; entre deux os, le passage est progressif et lissé sur le maillage.
-> public/models/rig/<l|d>-<bloc>.bin (4 indices u8 + 4 poids u8 par sommet, ordre des GLB) et public/data/squelette.json"""
from squelette import *
from concurrent.futures import ProcessPoolExecutor
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix, diags
from scipy.sparse.csgraph import dijkstra
ordre_ix = {k: i for i, k in enumerate(ordre)}; N = len(ordre); PAR = [ordre_ix[J[k]["p"]] if J[k]["p"] else -1 for k in ordre]
def chemin(a, b):
    """Segments entre a et b dans l'arbre articulaire."""
    ca = [a]; 
    while PAR[ca[-1]] >= 0: ca.append(PAR[ca[-1]])
    cb = [b]
    while PAR[cb[-1]] >= 0: cb.append(PAR[cb[-1]])
    s = set(ca) & set(cb); return {x for x in ca if x not in s} | {x for x in cb if x not in s} | {next(x for x in ca if x in s)}
ARB = {}
rng = np.random.default_rng(4)
for g, v in V.items():
    if g == "?cartilage": continue
    ARB[ordre_ix[g]] = cKDTree(v if len(v) < 9000 else v[rng.choice(len(v), 9000, replace=False)])
BOITE = {g: (t.data.min(0), t.data.max(0)) for g, t in ARB.items()}
ix = lambda *l: {ordre_ix[x] for x in l if x in ordre_ix}
def bras(s): return ix(f"clavicule-{s}", f"scapula-{s}", f"humerus-{s}", f"ulna-{s}", f"radius-{s}", f"carpe-{s}", "sternum", "t1", "t2", "t3", "c7", *(f"mc{i}-{s}" for i in range(1, 6)), *(f"ph{i}{k}-{s}" for i in range(1, 6) for k in (1, 2, 3)), *(f"cote{i}-{s}" for i in range(1, 6)))
def jambe(s): return ix("bassin", "l5", f"femur-{s}", f"tibia-{s}", f"patella-{s}", f"talus-{s}", f"pied-{s}", *(f"ort{i}{k}-{s}" for i in range(1, 6) for k in (1, 2)))
COTES = [f"cote{i}-{s}" for i in range(1, 13) for s in "rl"]; VT = [f"t{i}" for i in range(1, 13)]; VL = [f"l{i}" for i in range(1, 6)]; VC = [f"c{i}" for i in range(1, 8)]
TRONC = ix("bassin", "sternum", *VT, *VL, *COTES, "clavicule-r", "clavicule-l", "scapula-r", "scapula-l", "humerus-r", "humerus-l", "femur-r", "femur-l", "c7"); TETE = ix("tete", "mandibule", "larynx", *VC, "t1", "t2", "sternum", "clavicule-r", "clavicule-l", "scapula-r", "scapula-l", "cote1-r", "cote1-l"); AXIAL = [ordre_ix[x] for x in ["bassin", *VL, *VT, *VC, "tete"]]; AXC = np.array([corps[x][1] if x in corps else promontoire[1] - .03 if x == "bassin" else 1.62 for x in ["bassin", *VL, *VT, *VC, "tete"]])
def par_niveau(v):
    """Organes et moelle : suivent la colonne au même niveau."""
    d = np.abs(v[:, 1:2] - AXC[None]); d[:, -1] = np.maximum(0, 1.565 - v[:, 1]); d[:, 0] = np.maximum(0, v[:, 1] - AXC[0]); w = np.exp(-(d / .02) ** 2) + 1e-12; W = np.zeros((len(v), N), np.float32); W[:, AXIAL] = w; return W
def par_contact(v, t, D, seuil, muscle):
    """Influence d'un os = proximité, mesurée le long de la surface, de la zone où la pièce le touche réellement."""
    _, rep_, inv = np.unique(np.round(v, 5), axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); n, B = len(rep_), D.shape[1]; e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); a, b = inv[e[:, 0]], inv[e[:, 1]]; ok = a != b; a, b = a[ok], b[ok]; p = v[rep_]; lg = np.linalg.norm(p[a] - p[b], axis=1) + 1e-6; d = D[rep_]; plus = d.argmin(1); part = np.bincount(plus, minlength=B) / n; I, K, C = [], [], []
    for i in range(B):
        c = d[:, i] < seuil; libre = c.sum() < 3 or part[i] > .22; src = np.nonzero(c | ((plus == i) if libre else False))[0]
        if not len(src): src = np.argsort(d[:, i])[:max(2, n // 60)]
        I.append(np.full(len(src), n + i)); K.append(src); C.append(np.maximum(0, d[src, i] - seuil) * (.35 if part[i] > .22 else 3) + 1e-6)
    I, K, C = map(np.concatenate, (I, K, C)); g = coo_matrix((np.r_[lg, lg, C], (np.r_[a, b, I], np.r_[b, a, K])), shape=(n + B, n + B)); g = g.tocsr() if False else _mini(g, n + B); E = dijkstra(g, directed=True, indices=np.arange(n, n + B))[:, :n].T; E = np.where(np.isfinite(E), E, d * 3 + .02); w = 1 / (E + .003) ** 2.6; w /= w.sum(1, keepdims=True); return w[inv]
def _mini(g, m):
    """Matrice creuse gardant la plus petite valeur des doublons."""
    k = g.row.astype(np.int64) * m + g.col; o = np.lexsort((g.data, k)); k = k[o]; pre = np.r_[True, k[1:] != k[:-1]]; q = o[pre]; return coo_matrix((g.data[q], (g.row[q], g.col[q])), shape=(m, m)).tocsr()
def une(sid):
    s = A["s"][sid]; sys_, cote, zone = SYS[CS[s[0]]] if s[0] >= 0 else "attaches", "mrl"[s[1]], PACK["b"][sid].split("-")[-1]; v = som(sid); n = len(v); cid = C[s[0]] if s[0] >= 0 else ""
    if sid in OS and OS[sid] != "?cartilage": W = np.zeros((n, N), np.float32); W[:, ordre_ix[OS[sid]]] = 1; return sid, W
    if len(s) > 23 and s[23]:
        o = s[23][1]; g = next((ordre_ix[x] for k, x in OS.items() if x in ordre_ix and A["s"][k][0] == o and (A["s"][k][1] in (0, s[1]))), None) if o >= 0 else None
        if g is None: g = min(ARB, key=lambda k: np.median(ARB[k].query(v[::max(1, n // 20)])[0]))
        W = np.zeros((n, N), np.float32); W[:, g] = 1; return sid, W
    if sys_ in ("snc",) or sys_ in ("sens",) or (zone == "t" and sys_ in ("endocrinien",)): return sid, par_niveau(v)
    if sys_ in ("coeur", "respiratoire", "digestif", "urinaire", "genital", "endocrinien") and v[:, 1].max() < 1.50: return sid, par_niveau(v)
    lo, hi = v.min(0) - .15, v.max(0) + .15; proches = [g for g in ARB if (BOITE[g][0] < hi).all() and (BOITE[g][1] > lo).all()]
    if zone in ("bd", "bg"): ok = bras("r" if zone == "bd" else "l")
    elif zone in ("jd", "jg"): ok = jambe("r" if zone == "jd" else "l") | ix("l4", "l3")
    elif zone == "t" or v[:, 1].min() > 1.44: ok = TETE | (bras(cote) if cote != "m" and v[:, 0].__abs__().max() > .12 else set())
    else: ok = TRONC | (bras(cote) if cote != "m" and np.abs(v[:, 0]).max() > .2 and v[:, 1].max() > 1.2 else set()) | (TETE if v[:, 1].max() > 1.44 else set()) | (jambe(cote) if cote != "m" and v[:, 1].min() < .8 else set())
    if sys_ in ("muscles", "tendons", "articulations", "squelette", "fascias"): ok = ok | (set(proches) if sys_ == "tendons" and zone not in ("c",) else set())
    G = [g for g in proches if g in ok]
    if not G: return sid, par_niveau(v)
    D = np.stack([ARB[g].query(v, workers=1)[0] for g in G], 1)
    if sys_ in ("muscles", "tendons", "articulations", "squelette"):
        seuil = .0045 if sys_ != "muscles" else .004; touche = [i for i in range(len(G)) if (D[:, i] < seuil).sum() >= max(4, .004 * n)]
        if not touche: touche = [int(np.argmin(np.median(D, 0)))]
        # un muscle profondément recouvert ne touche pas toujours l'os qu'il longe : on ajoute les segments les plus proches d'une part notable de la pièce
        pp = np.bincount(D.argmin(1), minlength=len(G)) / n; touche = sorted(set(touche) | {i for i in range(len(G)) if pp[i] > .12})
        garde = set()
        for i in touche:
            for j in touche: garde |= chemin(G[i], G[j])
        # dans le tronc, le chemin passe par la colonne : les segments sans contact mais intermédiaires sont conservés
        k = [i for i, g in enumerate(G) if g in garde]; 
        if k: G = [G[i] for i in k]; D = D[:, k]
    dm = D.min(1, keepdims=True)
    if sys_ in ("muscles", "tendons", "articulations", "fascias") and len(G) > 1 and len(tri(sid)): w = par_contact(v, tri(sid), D, .0045 if sys_ != "muscles" else .004, sys_ == "muscles")
    else: larg = .010 + .42 * dm if sys_ not in ("squelette",) else .02 + .3 * dm; w = np.clip(1 - (D - dm) / larg, 0, 1) ** 2; w /= w.sum(1, keepdims=True)
    t = tri(sid)
    if len(t):
        e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); lon = float(np.median(np.linalg.norm(v[e[:, 0]] - v[e[:, 1]], axis=1))) or .003; M = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n)).tocsr(); M = M + M.T; M.data[:] = 1; deg = np.maximum(np.asarray(M.sum(1)).ravel(), 1); P = diags(1 / deg) @ M; isole = np.asarray(M.sum(1)).ravel() == 0
        lissage = .016 if sys_ in ("muscles", "fascias", "peau") else .010; it = int(min(70, max(3, (lissage / lon) ** 2))); w0 = w.copy(); fixe = np.exp(-(dm / .0025) ** 2) * (.85 if sys_ in ("muscles", "tendons", "articulations", "squelette") else 0)
        for _ in range(it): x = .5 * w + .5 * (P @ w); x[isole] = w[isole]; w = x * (1 - fixe * .5) + w0 * fixe * .5
    W = np.zeros((n, N), np.float32); W[:, G] = w; return sid, W
NOR = np.fromfile(WORK / "lod/nor.f32", np.float32).reshape(-1, 3).astype(float)
def epaisseur(sid):
    """Demi-épaisseur locale : rayon de la plus grande boule intérieure tangente en chaque sommet (0,2 mm par unité ; 255 = sans objet)."""
    l = LOD[CAT["structures"][sid]["i"]]; v = som(sid); n = NOR[l["v0"]:l["v0"] + l["vn"]]; s = A["s"][sid]; sys_ = SYS[CS[s[0]]] if s[0] >= 0 else "attaches"
    if sys_ in ("peau", "squelette", "attaches") or len(v) < 12: return np.full(len(v), 255, np.uint8)
    T = cKDTree(v); r = np.full(len(v), min(.05, float(np.ptp(v, axis=0).max()) / 2 + .001))
    for _ in range(9):
        c = v - n * r[:, None]; d, k = T.query(c); q = v[k]; pq = v - q; den = 2 * (n * pq).sum(1); r2 = np.where((d < r - 1e-4) & (den > 1e-7), (pq ** 2).sum(1) / np.maximum(den, 1e-7), r); fini = np.abs(r2 - r).max() < 1e-5; r = np.minimum(r, np.maximum(r2, .0002))
        if fini: break
    return np.clip(np.round(r / .0002), 1, 254).astype(np.uint8)
def quatre(W):
    k = np.argpartition(-W, 4, axis=1)[:, :4]; w = np.take_along_axis(W, k, 1); o = np.argsort(-w, 1); k = np.take_along_axis(k, o, 1); w = np.take_along_axis(w, o, 1); w[w < .012] = 0; w /= w.sum(1, keepdims=True); q = np.floor(w * 255 + .5).astype(int); q[:, 0] += 255 - q.sum(1); k = np.where(q > 0, k, k[:, :1]); return k.astype(np.uint8), q.astype(np.uint8)
def travail(sids):
    out = []
    for s in sids: sid, W = une(s); k, q = quatre(W); q[:, 3] = epaisseur(s); out.append((sid, k, q))
    return out
if __name__ == "__main__":
    import time; t0 = time.time(); S = list(range(len(A["s"]))); S.sort(key=lambda s: -LOD[CAT["structures"][s]["i"]]["vn"]); lots = [S[i::48] for i in range(48)]; R = {}
    with ProcessPoolExecutor(9) as ex:
        for r in ex.map(travail, lots):
            for sid, k, q in r: R[sid] = (k, q)
    print("poids", round(time.time() - t0, 1), "s"); np.savez(OUT / "poids.npz", **{str(s): np.concatenate(R[s], 1) for s in R})
