"""Poids de déformation de chaque sommet : jusqu'à 4 segments rigides.
Les tissus restent attachés aux os qu'ils touchent ; entre deux os, le passage est progressif et lissé sur le maillage.
-> public/models/rig/<l|d>-<bloc>.bin (4 indices u8 + 4 poids u8 par sommet, ordre des GLB) et public/data/squelette.json"""
import sys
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
def bras(s): return ix(f"clavicule-{s}", f"scapula-{s}", f"humerus-{s}", f"ulna-{s}", f"radius-{s}", f"rangee-{s}", f"carpe-{s}", "sternum", "t1", "t2", "t3", "c7", *(f"mc{i}-{s}" for i in range(1, 6)), *(f"ph{i}{k}-{s}" for i in range(1, 6) for k in (1, 2, 3)), *(f"cote{i}-{s}" for i in range(1, 6)))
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
# Petites pièces collées à un os : elles le suivent sans se déformer (bourrelets, ménisques, bourses, coulisses).
SOLID = {"bassin": "acetabular-labrum transverse-acetabular-ligament triradiate-cartilage iliopectineal-bursa", "scapula": "glenoid-labrum subacromial-bursa coracobrachial-bursa", "clavicule": "articular-disc-of-acromioclavicular-joint", "humerus": "subdeltoid-bursa intertubercular-tendon-sheath", "ulna": "annular-ligament-of-radius subtendinous-bursa-of-triceps-brachii-muscle", "radius": "extensor-retinaculum-of-wrist articular-disc-of-distal-radio-ulnar-joint", "carpe": "flexor-retinaculum-of-wrist",
    "tibia": "medial-meniscus lateral-meniscus transverse-ligament-of-knee anterior-meniscotibial-ligament-medial-meniscus deep-infrapatellar-bursa", "pied": "subtendinous-calcaneal-bursa"}
SOLID = {x: k for k, l in SOLID.items() for x in l.split()}
# Appareil extenseur du genou : quadriceps, capsule et ailerons suivent les relais « quad » (squelette.py) au lieu de couper à travers le fémur.
QUAD = {"quadriceps-tendon": 1, "rectus-femoris-muscle": 1, "vastus-lateralis-muscle": 1, "vastus-medialis-muscle": 1, "vastus-intermedius-muscle": 1, "medial-patellar-retinaculum": 1, "lateral-patellar-retinaculum": 1, "articular-capsule-of-knee-joint": 1, "suprapatellar-bursa": .5}
def glisser(cid, cote, v, W):
    s = "-r" if cote == "r" else "-l"; x = v * [1 if cote == "r" else -1, 1, 1]; h = (x - np.array(J["patella-r"]["base"])) @ QE; F = V["femur-r"]; nv = np.linspace(.425, .84, 22); zc = np.interp(x[:, 1], nv, [F[np.abs(F[:, 1] - y) < .012][:, 2].mean() for y in nv]); li = lambda t: (lambda t: t * t * (3 - 2 * t))(np.clip(t, 0, 1))
    part = li((h + .010) / .012) * (1 - li((h - .200) / .110)) * li((x[:, 2] - zc + .010) / .022) * QUAD[cid]; K = np.r_[0, QH]; noms = ["patella" + s] + [f"quad{i + 1}{s}" for i in range(len(QH))]; Wq = np.zeros_like(W); y = np.clip(h, 0, K[-1]); i = np.clip(np.searchsorted(K, y, side="right") - 1, 0, len(K) - 2); t = (y - K[i]) / (K[i + 1] - K[i]); lig = np.arange(len(v)); ids = np.array([ordre_ix[n] for n in noms]); Wq[lig, ids[i]] += 1 - t; Wq[lig, ids[i + 1]] += t
    return (W * (1 - part[:, None]) + Wq * part[:, None]).astype(np.float32)
# Muscles en éventail tendus entre le tronc et le bras : ils restent plaqués au tronc et ne suivent l'humérus que près de leur terminaison (distance en mètres).
EVENTAIL = {"abdominal-part-of-pectoralis-major-muscle": .13, "sternocostal-head-of-pectoralis-major-muscle": .12, "clavicular-head-of-pectoralis-major-muscle": .09}
def eventail(c, cote, v, W, port):
    k = ordre_ix[f"humerus-{'rl'[cote - 1]}"]; P = [s for s in A["s"] if len(s) > 23 and s[23] and s[23][0] == "t" and s[0] == c and s[1] == cote]; ins = np.array([s[6:9] for s in P]) if P else v[np.argsort(ARB[k].query(v)[0])[:12]]; d = np.maximum(0, cKDTree(ins).query(v)[0] - .022); t = np.clip(1 - d / port, 0, 1); wh = t * t * (3 - 2 * t)
    W = W.copy(); W[:, k] = 0
    for g in range(N): # l'avant-bras et la main ne tiennent pas ces muscles
        if ordre[g].split("-")[0] in ("ulna", "radius", "rangee", "carpe"): W[:, g] = 0
    tot = W.sum(1); vide = tot < 1e-3
    if vide.any(): # sommets que seul l'humérus tenait : segment du tronc le plus proche
        G = [g for g in ARB if ordre[g].split("-")[0] in ("scapula", "clavicule", "sternum") or ordre[g].startswith("cote")]; D = np.stack([ARB[g].query(v[vide])[0] for g in G], 1); W[np.nonzero(vide)[0], np.array(G)[D.argmin(1)]] = 1; tot = W.sum(1)
    W = W / tot[:, None] * (1 - wh[:, None]); W[:, k] = wh; return W.astype(np.float32)
def corder(c, cote, v, W):
    """Grand dorsal et grand rond : tendus en ligne droite entre l'omoplate ou les côtes et l'humérus, sans suivre la rotation du bras."""
    s_ = "-" + "rl"[cote - 1]; W = eventail(c, cote, v, W, 1e-6); x = v * [1 if cote == 1 else -1, 1, 1]; (A1, I, n1), (A2, _, n2) = [(np.array(q[1]), np.array(q[3]), q[4]) for q in (CORDES["dorsA"], CORDES["dorsB"])]; d = x - I; r = np.linalg.norm(d, axis=1) + 1e-9; d /= r[:, None]; a, b = u(A1 - I), u(A2 - I); ang = np.arccos(a @ b); n = u(np.cross(a, b)); e = np.cross(n, a); th = np.arctan2(d @ e, d @ a); f = np.clip(th / ang, 0, 1)
    s = 1 - np.maximum(0, r - .008) / (np.linalg.norm(A1 - I) * (1 - f) + np.linalg.norm(A2 - I) * f); s = np.where(np.abs(th) > 1.9, np.where(r < .03, 1, s), s); s = np.clip(s, 0, 1); f = np.clip((f - .2) / .6, 0, 1); R = np.zeros_like(W); lig = np.arange(len(v)); hum = ordre_ix["humerus" + s_]
    for nom, k, part in (("dorsA", n1, 1 - f), ("dorsB", n2, f)):
        y = s * (k + 1); i = np.minimum(np.floor(y).astype(int), k); t = y - i
        for j, w in ((i, 1 - t), (i + 1, t)):
            for q in range(1, k + 2): m = j == q; R[lig[m], hum if q == k + 1 else ordre_ix[f"{nom}{q}{s_}"]] += (w * part)[m]
    return (W * (1 - R.sum(1))[:, None] + R).astype(np.float32)
# Ceinture scapulaire : nappes tendues entre leur origine (colonne ou côtes) et leur terminaison (scapula, clavicule).
# La part de l'os mobile croît régulièrement d'une attache à l'autre : la fibre reste droite quand l'os bouge.
TENDUS = {"descending-part-of-trapezius-muscle": ("clavicule", "axe"), "transverse-part-of-trapezius-muscle": ("scapula", "axe"), "ascending-part-of-trapezius-muscle": ("scapula", "axe"), "rhomboid-major-muscle": ("scapula", "axe"), "rhomboid-minor-muscle": ("scapula", "axe"),
    "levator-scapulae": ("scapula", "o"), "serratus-anterior-muscle": ("scapula", "cotes"), "pectoralis-minor-muscle": ("scapula", "cotes")}
def tendre(c, cote, v):
    s_ = "-" + "rl"[cote - 1]; mob, orig = TENDUS[C[c]]; k = ordre_ix[mob + s_]; P = [(i, s) for i, s in enumerate(A["s"]) if len(s) > 23 and s[23] and s[0] == c and s[1] == cote]
    ins = [som(i) for i, s in P if s[23][0] == "e"]; ins = np.concatenate(ins) if ins else v[ARB[k].query(v)[0] < .004]; O = [(i, s) for i, s in P if s[23][0] == "o"]
    ori = v[np.abs(v[:, 0]) < .014] if orig == "axe" else np.concatenate([som(i) for i, _ in O]); W = np.zeros((len(v), N), np.float32)
    di, j = cKDTree(ins).query(v, k=min(24, len(ins))); I = ins[j].mean(1); di = np.maximum(0, di[:, 0] - .002); do = np.maximum(0, cKDTree(ori).query(v)[0] - .002); t = do / (do + di + 1e-6)
    if orig == "cotes":
        G = [ordre_ix[f"cote{i}{s_}"] for i in range(1, 10)]; D = np.stack([ARB[g].query(v)[0] for g in G], 1); w = 1 / (D + .004) ** 2; W[:, G] = w / w.sum(1, keepdims=True)
    else:
        q = v.copy(); q[:, 1] = np.clip(v[:, 1] + (v[:, 1] - I[:, 1]) * np.minimum(do / (di + 1e-4), 6), ori[:, 1].min(), ori[:, 1].max()); W = par_niveau(q); W /= W.sum(1, keepdims=True)
    W = W * (1 - t)[:, None]; W[:, k] += t; return W.astype(np.float32)
def une(sid):
    sid, W = une_(sid); s = A["s"][sid]
    if s[0] >= 0 and C[s[0]] in TENDUS and s[1] and not (len(s) > 23 and s[23]): W = tendre(s[0], s[1], som(sid))
    if s[0] >= 0 and C[s[0]] in ("latissimus-dorsi-muscle", "teres-major-muscle") and s[1] and not (len(s) > 23 and s[23]): W = corder(s[0], s[1], som(sid), W)
    if s[0] >= 0 and C[s[0]] in EVENTAIL and s[1] and not (len(s) > 23 and s[23]): W = eventail(s[0], s[1], som(sid), W, EVENTAIL[C[s[0]]])
    if s[0] >= 0 and C[s[0]] in QUAD and s[1] and not (len(s) > 23 and s[23]): W = glisser(C[s[0]], "mrl"[s[1]], som(sid), W)
    return sid, W
def par_os(sid, v):
    """Cartilages : chaque plage suit exactement l'os qui la porte."""
    from scipy.sparse.csgraph import connected_components
    # Sommets soudés par position : les arêtes vives dédoublent les sommets, et chaque morceau choisirait son os séparément.
    t = tri(sid); inv = np.unique(np.round(v / 2e-5).astype(np.int64), axis=0, return_inverse=True)[1].ravel(); w = inv[t]; n = inv.max() + 1; k = connected_components(coo_matrix((np.ones(len(t) * 2), (np.r_[w[:, 0], w[:, 1]], np.r_[w[:, 1], w[:, 2]])), shape=(n, n)), directed=False)[1][inv]; W = np.zeros((len(v), N), np.float32)
    for c in np.unique(k):
        m = k == c; d = {g: np.percentile(np.minimum(ARB[g].query(v[m], distance_upper_bound=.02)[0], .02), 30) for g in ARB}; g = min(d, key=d.get); W[m, g] = 1
        assert d[g] < .004, f"cartilage loin de tout os : pièce {sid}, {ordre[g]}, {d[g] * 1000:.1f} mm"
    return W
def suivre_peau(R):
    """Le derme et la graisse suivent exactement la peau qui les recouvre."""
    L = [s for s in R if A["s"][s][0] >= 0 and SYS[CS[A["s"][s][0]]] == "peau"]; X = np.concatenate([som(s) for s in L]); K = np.concatenate([R[s][0] for s in L]).astype(int); q = np.concatenate([R[s][1] for s in L]).astype(float); q[:, 3] = np.maximum(0, 255 - q[:, :3].sum(1)); T = cKDTree(X)
    for s in R:
        if A["s"][s][0] < 0 or SYS[CS[A["s"][s][0]]] != "graisse": continue
        v = som(s); d, j = T.query(v, k=4, workers=9); p = 1 / (d + 3e-4) ** 2; p /= p.sum(1, keepdims=True); W = np.zeros((len(v), N), np.float32); r = np.arange(len(v))
        for a in range(4):
            for b in range(4): np.add.at(W, (r, K[j[:, a], b]), p[:, a] * q[j[:, a], b])
        k, w = quatre(W); w[:, 3] = 255; R[s] = (k, w)
def une_(sid):
    s = A["s"][sid]; so = SOLID.get(C[s[0]]) if s[0] >= 0 and not (len(s) > 23 and s[23]) else None
    if so: W = np.zeros((len(som(sid)), N), np.float32); W[:, ordre_ix[so if so in ordre_ix else f"{so}-{'rl'[s[1] - 1]}"]] = 1; return sid, W
    s = A["s"][sid]; sys_, cote, zone = SYS[CS[s[0]]] if s[0] >= 0 else "attaches", "mrl"[s[1]], PACK["b"][sid].split("-")[-1]; v = som(sid); n = len(v); cid = C[s[0]] if s[0] >= 0 else ""
    if sid in OS and OS[sid] != "?cartilage": W = np.zeros((n, N), np.float32); W[:, ordre_ix[OS[sid]]] = 1; return sid, W
    if len(s) > 23 and s[23]:
        o = s[23][1]; g = next((ordre_ix[x] for k, x in OS.items() if x in ordre_ix and A["s"][k][0] == o and (A["s"][k][1] in (0, s[1]))), None) if o >= 0 else None
        if g is None: g = min(ARB, key=lambda k: np.median(ARB[k].query(v[::max(1, n // 20)])[0]))
        W = np.zeros((n, N), np.float32); W[:, g] = 1; return sid, W
    if cid.startswith(("articular-cartilage", "cartilaginous-endplates")): return sid, par_os(sid, v)
    if cid in ("thoracic-cavity", "abdominal-cavity", "pelvic-cavity", "pericardium", "peritoneum", "vertebral-canal", "cranial-cavity"): return sid, par_niveau(v)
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
def cid_(s): return C[s[0]] if s[0] >= 0 else ""
def epaisseur(sid):
    """Demi-épaisseur locale : rayon de la plus grande boule intérieure tangente en chaque sommet (0,2 mm par unité ; 255 = sans objet)."""
    l = LOD[CAT["structures"][sid]["i"]]; v = som(sid); n = NOR[l["v0"]:l["v0"] + l["vn"]]; s = A["s"][sid]; sys_ = SYS[CS[s[0]]] if s[0] >= 0 else "attaches"
    if sys_ in ("peau", "graisse", "cavites", "squelette", "attaches") or cid_(s).startswith(("articular-cartilage", "cartilaginous-endplates")) or len(v) < 12: return np.full(len(v), 255, np.uint8)
    T = cKDTree(v); r = np.full(len(v), min(.05, float(np.ptp(v, axis=0).max()) / 2 + .001))
    for _ in range(9):
        c = v - n * r[:, None]; d, k = T.query(c); q = v[k]; pq = v - q; den = 2 * (n * pq).sum(1); r2 = np.where((d < r - 1e-4) & (den > 1e-7), (pq ** 2).sum(1) / np.maximum(den, 1e-7), r); fini = np.abs(r2 - r).max() < 1e-5; r = np.minimum(r, np.maximum(r2, .0002))
        if fini: break
    return np.clip(np.round(r / .0002), 1, 254).astype(np.uint8)
def quatre(W):
    assert np.isfinite(W).all() and (W.sum(1) > 1e-9).all(), "poids invalides"
    k = np.argpartition(-W, 4, axis=1)[:, :4]; w = np.take_along_axis(W, k, 1); o = np.argsort(-w, 1); k = np.take_along_axis(k, o, 1); w = np.take_along_axis(w, o, 1); w[w < .012] = 0; w /= w.sum(1, keepdims=True); q = np.floor(w * 255 + .5).astype(int); q[:, 0] += 255 - q.sum(1); k = np.where(q > 0, k, k[:, :1]); return k.astype(np.uint8), q.astype(np.uint8)
def travail(sids):
    out = []
    for s in sids:
        sid, W = une(s); k, q = quatre(W); q[:, 3] = epaisseur(s); out.append((sid, k, q))
    return out
def harmoniser(R, alpha=.8, rayon=.010, passes=2):
    """Deux tissus qui se touchent glissent peu l'un sur l'autre : chaque sommet se rapproche du mouvement de ses voisins, d'autant moins qu'il est fixé à un os."""
    from scipy.sparse import csr_matrix
    L = []
    for sid in R:
        s = A["s"][sid]
        if s[0] < 0 or (len(s) > 23 and s[23]) or SYS[CS[s[0]]] not in ("muscles", "tendons", "articulations", "fascias") or C[s[0]] in SOLID or C[s[0]].startswith(("articular-cartilage", "cartilaginous-endplates")): continue
        L.append(sid)
    X = np.concatenate([som(s) for s in L]); K = np.concatenate([R[s][0] for s in L]).astype(int); q = np.concatenate([R[s][1] for s in L]).astype(float); q[:, 3] = np.maximum(0, 255 - q[:, :3].sum(1)); n = len(X); dernier = np.cumsum([len(R[s][0]) for s in L]); lig = np.repeat(np.arange(n), 4)
    W = csr_matrix((q.ravel() / 255, (lig, K.ravel())), shape=(n, N)); prox = np.full(n, .05); G = np.zeros(n, int)
    for g, t in ARB.items():  prox = np.minimum(prox, t.query(X, workers=9, distance_upper_bound=.01)[0])
    libre = 1 - .75 * np.exp(-(prox / .0022) ** 2); prof = lambda k: 0 if PAR[k] < 0 else 1 + prof(PAR[k]); DA = np.array([[len(chemin(a, b)) - 1 for b in range(N)] for a in range(N)]); cot = np.array([1 if k.endswith("-r") else 2 if k.endswith("-l") else 0 for k in ordre]); OKK = (DA <= 2) & ((cot[:, None] == cot[None]) | (cot[:, None] == 0) | (cot[None] == 0))
    ech = np.arange(0, n, 2); d, j = cKDTree(X[ech]).query(X, k=28, distance_upper_bound=rayon * 2.2, workers=9); bon = np.isfinite(d); d[~bon] = 0; j[~bon] = 0; j = ech[j]
    for _ in range(passes):
        G = K[np.arange(n), np.asarray(q.argmax(1))]; k = np.exp(-(d / rayon) ** 2) * bon * OKK[G[:, None], G[j]]; som_ = k.sum(1); P = csr_matrix((k.ravel(), j.ravel(), np.arange(0, n * k.shape[1] + 1, k.shape[1])), shape=(n, n)); M = P @ W; a = np.where(som_ > 1e-6, alpha * libre, 0); W = diags(1 - a) @ W + diags(a / np.maximum(som_, 1e-6)) @ M; W = W.tocsr()
    b = 0
    for s, e in zip(L, dernier):
        k, q4 = quatre(np.asarray(W[b:e].todense())); q4[:, 3] = R[s][1][:, 3]
        R[s] = (k, q4); b = e
if __name__ == "__main__":
    import time; t0 = time.time(); S = list(range(len(A["s"]))); S.sort(key=lambda s: -LOD[CAT["structures"][s]["i"]]["vn"]); lots = [S[i::48] for i in range(48)]; R = {}
    with ProcessPoolExecutor(9) as ex:
        for r in ex.map(travail, lots):
            for sid, k, q in r: R[sid] = (k, q)
    print("poids bruts", round(time.time() - t0, 1), "s"); harmoniser(R, *map(float, sys.argv[1:3])); suivre_peau(R)
    print("poids", round(time.time() - t0, 1), "s"); np.savez(OUT / "poids.npz", **{str(s): np.concatenate(R[s], 1) for s in R})
