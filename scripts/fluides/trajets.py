"""Trajectoires des flux, tirées des lignes centrales des modèles (vaisseaux, nerfs, bronches) ou calculées dans les organes creux.

Chaque ligne est orientée dans le sens réel de l'écoulement, par distance au point de départ anatomique
(cœur, moelle, trachée…). Sortie : public/data/trajets.json (index) et trajets.bin (points, Int16)."""
import json, sys
from collections import defaultdict
from pathlib import Path
import numpy as np
from scipy.sparse import coo_matrix
from scipy.interpolate import PchipInterpolator
from scipy.sparse.csgraph import connected_components, dijkstra
from scipy.spatial import cKDTree
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "optimization"))
from compact import colonnes16, colonnes8, ecrire
R = Path(__file__).resolve().parents[2]; W = R / "sources/work"; Q = 6e-5
GP = json.load(open(W / "geo/pieces.json"))["pieces"]; CAT = json.load(open(W / "catalogue.json")); S = CAT["structures"]
POS = np.memmap(W / "geo/pos.f32", np.float32, "r").reshape(-1, 3); IDX = np.memmap(W / "geo/idx.u32", np.uint32, "r").reshape(-1, 3)
nom = lambda k: GP[S[k]["i"]]["name"]; par = {s["id"]: k for k, s in enumerate(S)}
def maille(k): p = GP[S[k]["i"]]; return np.array(POS[p["v0"]:p["v0"] + p["vn"]], float), np.array(IDX[p["t0"]:p["t0"] + p["tn"]], int) - (p["v0"] if IDX[p["t0"]].min() >= p["v0"] and p["v0"] else 0)
def reech(p, r, pas):
    p, r = np.asarray(p, float), np.asarray(r, float); d = np.linalg.norm(np.diff(p, axis=0), axis=1); ok = np.r_[True, d > 1e-6]; p, r = p[ok], r[ok]; d = np.linalg.norm(np.diff(p, axis=0), axis=1); s = np.r_[0, np.cumsum(d)]
    if s[-1] < .0025: return None
    n = max(2, int(np.ceil(s[-1] / pas)) + 1); t = np.linspace(0, s[-1], n); return np.c_[[np.interp(t, s, p[:, i]) for i in range(3)]].T, np.interp(t, s, r)
def axe_creux(k, depart, pas=.006, arrivee=None):
    """Ligne centrale d'un organe creux : centres des tranches de distance géodésique depuis `depart`."""
    v, t = maille(k); _, rp, inv = np.unique(np.round(v, 5), axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); u = v[rp]; t = inv[t]; e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); L = np.linalg.norm(u[e[:, 0]] - u[e[:, 1]], axis=1) + 1e-9
    g = coo_matrix((L, (e[:, 0], e[:, 1])), shape=(len(u),) * 2).tocsr(); i0 = np.argsort(np.linalg.norm(u - np.asarray(depart), axis=1))[:max(6, len(u) // 150)]; d = dijkstra(g, False, i0, min_only=True); d[~np.isfinite(d)] = -1; m = d.max(); n = max(3, int(m / pas)); P, r = [], []
    for a in range(n):
        q = (d >= m * a / n) & (d < m * (a + 1.001) / n)
        if q.sum() < 4: continue
        c = u[q].mean(0); P.append(c); r.append(np.median(np.linalg.norm(u[q] - c, axis=1)))
    P, r = np.array(P), np.array(r)
    for _ in range(2): P[1:-1] = (P[:-2] + 2 * P[1:-1] + P[2:]) / 4
    if arrivee is not None: P = np.vstack([P, arrivee]); r = np.r_[r, r[-1] * .7]
    return P, r
class Reseau:
    def __init__(s, cle, vers, racines, tol=.003):
        s.cle, s.vers, s.rac, s.tol, s.L = cle, vers, np.atleast_2d(racines), tol, []
    def ajouter(s, sid, p, r, pas=.004):
        x = reech(p, r, pas)
        if x: s.L.append((sid, *x))
    def resoudre(s):
        L = s.L; off = np.cumsum([0] + [len(p) for _, p, _ in L]); P = np.concatenate([p for _, p, _ in L]); Rr = np.concatenate([r for *_, r in L]); de = np.repeat(np.arange(len(L)), [len(p) for _, p, _ in L]); A, B, C = [], [], []
        for i in range(len(L)): k = np.arange(off[i], off[i + 1] - 1); A += list(k); B += list(k + 1); C += list(np.linalg.norm(P[k] - P[k + 1], axis=1))
        arbre = cKDTree(P); bouts = np.concatenate([[off[i], off[i + 1] - 1] for i in range(len(L))])
        for b in bouts:
            for j in arbre.query_ball_point(P[b], .02):
                if de[j] != de[b] and (d := np.linalg.norm(P[b] - P[j])) < s.tol + 1.5 * Rr[j] + Rr[b]: A.append(b); B.append(j); C.append(d * 3 + 2e-4)
        N = len(P); ra = [int(np.argmin(np.linalg.norm(P - q, axis=1))) for q in s.rac]; saut = np.zeros(len(L), bool)
        while True:
            g = coo_matrix((np.r_[C, C], (np.r_[A, B], np.r_[B, A])), shape=(N, N)).tocsr(); g.data = np.maximum(g.data, 1e-7); D, pre, _ = dijkstra(g, True, ra, return_predecessors=True, min_only=True); hors = ~np.isfinite(D)
            if not hors.any(): break
            dedans = np.flatnonzero(~hors); T = cKDTree(P[dedans]); bh = [b for b in bouts if hors[b]]; d, j = T.query(P[bh]); q = int(np.argmin(d)); A.append(bh[q]); B.append(int(dedans[j[q]])); C.append(d[q] * 4); saut[de[bh[q]]] = d[q] > .012
        seg, ou = [], {}
        for i in range(len(L)):
            a, b = off[i], off[i + 1]; k = np.arange(a, b); m = a + int(np.argmin(D[a:b]))
            for q in (k[m - a:], k[:m - a + 1][::-1]):
                if len(q) < 2: continue
                n = len(seg); seg.append(dict(sid=L[i][0], q=q, saut=bool(saut[i])))
                for x, y in enumerate(q): ou.setdefault(int(y), (n, x))
        for g_ in seg:
            a = int(g_["q"][0]); p = int(pre[a]); g_["amont"] = None
            while p >= 0:
                if p in ou and seg[ou[p][0]] is not g_: g_["amont"] = ou[p]; break
                p = int(pre[p])
        return [dict(cle=s.cle, sid=g_["sid"], p=P[g_["q"]], r=Rr[g_["q"]], d0=float(D[g_["q"][0]]), amont=g_["amont"], saut=g_["saut"], vers=s.vers) for g_ in seg]
def lignes(k): return GP[S[k]["i"]].get("lines") or []
def famille(k): p = GP[S[k]["i"]]; return " > ".join([p["name"], *p["chain"]])
c = lambda i: np.array(GP[S[par[i]]["i"]]["c"]); bout = lambda i, f: maille(par[i])[0][f(maille(par[i])[0])]
if __name__ == "__main__":
    valve = np.mean([c(f"{x}-coronary-leaflet") if x != "non" else c("non-coronary-leaflet") for x in ("left", "right", "non")], 0); vp = np.mean([c(f"{x}-semilunar-leaflet-of-pulmonary-valve") for x in ("left", "right", "anterior")], 0)
    od, og = c("right-atrium"), c("left-atrium"); print("valve aortique", valve.round(3), "pulmonaire", vp.round(3), "OD", od.round(3), "OG", og.round(3))
    G = {"artere": Reseau("artere", 1, valve), "coronaire": Reseau("coronaire", 1, valve), "veine": Reseau("veine", -1, od), "veineC": Reseau("veineC", -1, od), "porte": Reseau("porte", -1, c("liver")), "pulA": Reseau("pulA", 1, vp), "pulV": Reseau("pulV", -1, og), "nerf": Reseau("nerf", 1, [[0, 1.6, -.01], [0, 1.45, -.045], [0, 1.3, -.07], [0, 1.12, -.05]], .006), "bronche": Reseau("bronche", 1, [0, 1.44, .0])}
    for k, s in enumerate(S):
        P = GP[s["i"]]; pr = P["prim"]; f = famille(k)
        if not P.get("lines"): continue
        cl = "pulA" if pr == "Pulmonary artery" else "pulV" if pr == "Pulmonary vein" else "bronche" if pr.startswith("Bronchi") else "nerf" if pr.startswith("Nerve") else "coronaire" if pr == "Artery" and "oronary" in f else "artere" if pr == "Artery" else "veineC" if pr == "Vein" and "Cardiac veins" in f else "porte" if pr == "Vein" and "Hepatic portal vein" in f else "veine" if pr == "Vein" else None
        if cl:
            for l in P["lines"]:
                if len(l["p"]) > 1: G[cl].ajouter(k, l["p"], l["r"])
    G["pulA"].ajouter(par["pulmonary-trunk"], [vp, c("pulmonary-trunk"), c("bifurcation-of-pulmonary-trunk")], [.012] * 3)
    t, r = axe_creux(par["trachea"], [0, 1.6, 0]); G["bronche"].rac = t[:1]; G["bronche"].ajouter(par["trachea"], t, r)
    for i in ("right-main-bronchus", "left-main-bronchus", "intermediate-bronchus", "right-superior-lobar-bronchus", "left-superior-lobar-bronchus", "left-inferior-lobar-bronchus", "right-inferior-lobar-bronchus", "middle-lobar-bronchus"):
        if i in par and not lignes(par[i]): q, r = axe_creux(par[i], t[-1], .004); G["bronche"].ajouter(par[i], q, r)
    X = []
    for g in G.values():
        x = g.resoudre(); o = len(X)
        for y in x: y["amont"] = [y["amont"][0] + o, y["amont"][1]] if y["amont"] else None
        X += x; print(f"{g.cle:10s} {len(x):5d} segments {sum(len(y['p']) for y in x):6d} points, {len({y['sid'] for y in x})} structures, {sum(y['saut'] for y in x)} raccords longs, {sum(y['amont'] is None for y in x)} départs")
    # tube digestif, voies urinaires, canaux : de l'amont vers l'aval
    def pose(cle, k, q, r, pas):
        if (y := reech(q, r, pas)): X.append(dict(cle=cle, sid=k, p=y[0], r=y[1], d0=0, amont=None, saut=False, vers=1))
    def serie(cle, L, pas=.006):
        for i, dep in L:
            k = par[i]
            if lignes(k):
                for l in lignes(k)[:1] if cle == "digestif" else lignes(k):
                    q, r = np.array(l["p"]), np.array(l["r"])
                    if np.linalg.norm(q[-1] - dep) < np.linalg.norm(q[0] - dep): q, r = q[::-1], r[::-1]
                    pose(cle, k, q, r, pas)
            elif i == "stomach":  # du pylore vers le haut, puis retourné : l'axe suit le corps et l'antre au lieu de viser la grande courbure
                duo = cKDTree(maille(par["duodenum"])[0]); v = maille(k)[0]; pyl = v[np.argsort(duo.query(v)[0])[:40]].mean(0); q, r = axe_creux(k, pyl, .006); q, r = q[::-1], r[::-1]; j = int(np.argmin(np.linalg.norm(q - dep, axis=1))) + 1; pose(cle, k, np.vstack([dep, q[j:], pyl]), np.r_[r[j], r[j:], r[-1]], pas)
            else: pose(cle, k, *axe_creux(k, dep, pas), pas)
        return X[-1]["p"][-1]
    D = []; fin = np.array([0, 1.52, .02])
    for i in ("oropharynx", "laryngopharynx", "oesophagus", "stomach", "duodenum", "jejunum", "ileum", "caecum", "ascending-colon", "transverse-colon", "descending-colon", "sigmoid-colon", "rectum"): fin = serie("digestif", [(i, fin)])
    for sd in "rl": serie("uretere", [(f"ureter-{sd}", c(f"renal-pelvis-{sd}"))], .004); serie("salive", [(f"parotid-duct-{sd}", c(f"parotid-gland-{sd}"))], .002); serie("salive", [(f"submandibular-duct-{sd}", c(f"submandibular-gland-{sd}"))], .002); serie("larme", [(f"nasolacrimal-duct-{sd}", c(f"lacrimal-sac-{sd}"))], .002)
    serie("uretre", [("urethra", c("urinary-bladder"))], .004); serie("bile", [("bile-duct", c("liver"))], .003); serie("pancreas", [("pancreatic-duct", c("pancreas") + [.08, .02, 0])], .003)
    # --- trajets reconstruits (absents du modèle) : lymphe, liquide cérébro-spinal, urine dans le rein ; signalés comme schématiques dans l'application
    def libre(cle, pts, r, pas=.004, sid=-1, lisse=2):
        q = np.array(pts, float); q = q[np.r_[True, np.linalg.norm(np.diff(q, axis=0), axis=1) > 1e-6]]
        if len(q) > 2:
            t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; tt = np.linspace(0, t[-1], max(6, int(t[-1] / pas))); f = PchipInterpolator(t, q); q = f(tt)
            for _ in range(lisse): q[1:-1] = (q[:-2] + 2 * q[1:-1] + q[2:]) / 4
        a = reech(q, np.full(len(q), r) if np.isscalar(r) else np.interp(np.linspace(0, 1, len(q)), np.linspace(0, 1, len(r)), r), pas)
        if a: X.append(dict(cle=cle, sid=sid, p=a[0], r=a[1], d0=0, amont=None, saut=False, vers=1))
    # cavités du cœur
    svc = X[0]["p"][0] * 0 + np.array(lignes(par["superior-vena-cava"])[0]["p"][-1]); vci = max((np.array(l["p"]) for l in lignes(par["inferior-vena-cava-thoracic-part"])), key=len); vci = vci[np.argmax(vci[:, 1])]
    tri, mit = np.array([-.0105, 1.2843, .0298]), np.array([.0235, 1.2857, -.0042])  # centres des anneaux des valves, mesurés sur les ventricules
    libre("odSup", [svc, [-.018, 1.32, .02], od], .008); libre("odInf", [vci, [-.018, 1.27, .008], od], .008)
    libre("remplD", [od, [-.0155, 1.291, .025], tri, [.008, 1.274, .042], [.028, 1.262, .058]], [.011, .010, .010, .011, .009]); libre("ejecD", [[.012, 1.262, .045], [.026, 1.268, .06], [.028, 1.295, .063], vp, c("pulmonary-trunk")], [.009, .011, .010, .010, .009])
    for i in ("right-superior-pulmonary-vein", "right-inferior-pulmonary-vein", "left-superior-pulmonary-vein", "left-inferior-pulmonary-vein"):
        q = min((b for l in lignes(par[i]) for b in (l["p"][0], l["p"][-1])), key=lambda b: np.linalg.norm(np.array(b) - og)); libre("og", [q, (np.array(q) + og * 2) / 3, og], .006)
    libre("remplG", [og, [.0195, 1.297, -.0055], mit, [.040, 1.277, .013], [.057, 1.265, .035]], [.011, .010, .010, .010, .008]); libre("ejecG", [[.06, 1.262, .046], [.048, 1.272, .036], [.032, 1.295, .027], valve, [.0145, 1.33, .024]], [.008, .011, .010, .009, .009])
    # lymphe : arbre le plus court reliant les nœuds du modèle, vers les deux angles veineux
    noeuds = [(k, np.array(GP[s["i"]]["c"])) for k, s in enumerate(S) if s["sys"] == "lymphatique" and "node" in s["id"]]; comp = []
    for k, _ in noeuds:
        v, t = maille(k); g = coo_matrix((np.ones(len(t) * 2), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), shape=(len(v),) * 2); n, lab = connected_components(g, False); comp += [(k, v[lab == i].mean(0)) for i in range(n) if (lab == i).sum() > 12]
    ang = {sd: np.array(lignes(par[f"{n}-brachiocephalic-vein"])[0]["p"][0]) for sd, n in (("l", "left"), ("r", "right"))}; ang = {sd: max((np.array(q) for l in lignes(par[f"{n}-brachiocephalic-vein"]) for q in (l["p"][0], l["p"][-1])), key=lambda q: abs(q[0])) for sd, n in (("l", "left"), ("r", "right"))}
    canal = np.array([[.002, 1.09, -.012], [-.004, 1.13, -.02], [-.004, 1.2, -.032], [-.003, 1.27, -.043], [.004, 1.33, -.044], [.013, 1.385, -.035], [.02, 1.42, -.012], ang["l"]]); f = PchipInterpolator(np.linspace(0, 1, 8), canal); canal = f(np.linspace(0, 1, 60)); libre("lymphe", canal, .0018)
    N = np.array([q for _, q in comp]); quart = lambda q: q[0] < -.012 and q[1] > 1.28; tete = lambda q: q[1] > 1.43
    # collecteurs profonds : ils accompagnent les veines profondes des membres
    prof, liens = [], []
    for i in ("femoral-vein", "popliteal-vein", "posterior-tibial-veins", "brachial-veins", "axillary-vein"):
        for sd in "rl":
            l = max(lignes(par[f"{i}-{sd}"]), key=lambda l: len(l["p"])); q = reech(np.array(l["p"]), np.array(l["r"]), .02)[0] + [.004 if sd == "l" else -.004, 0, -.003]; o = len(prof); prof += list(q); liens += [(o + j, o + j + 1) for j in range(len(q) - 1)]
    nc = len(canal); np_ = len(prof); P = np.vstack([canal, ang["r"][None], np.array(prof), N]); m = len(P); A, B, C = list(range(nc - 1)), list(range(1, nc)), [1e-6] * (nc - 1); membre = lambda a: (abs(a[0]) > .15 and a[1] < 1.33) or a[1] < .84
    dd = np.linalg.norm(P[:, None] - P[None], axis=2)
    for i, j in liens: A.append(nc + 1 + i); B.append(nc + 1 + j); C.append(dd[nc + 1 + i, nc + 1 + j] ** 1.7)
    for i in range(nc, m):
        for j in range(m):
            if i == j or dd[i, j] > (.07 if membre(P[i]) or membre(P[j]) else .22): continue
            a, b = P[i], P[j]; pen = 1.
            if a[0] * b[0] < -1e-4 and min(a[1], b[1]) < .9: continue
            if (quart(a) if i > nc else True) != (quart(b) if j > nc else j == nc) and j >= nc and i > nc: pen = 3.
            if b[1] > a[1] + .01 and a[1] > 1.45: pen *= 1.6
            A.append(i); B.append(j); C.append(dd[i, j] ** 1.7 * pen + 1e-7)
    g = coo_matrix((np.r_[C, C], (np.r_[A, B], np.r_[B, A])), shape=(m, m)).tocsr(); D, pre, _ = dijkstra(g, False, [nc - 1, nc], return_predecessors=True, min_only=True); print("nœuds lymphatiques :", len(N), "reliés :", int(np.isfinite(D[nc + 1 + np_:]).sum()))
    for i in range(nc + 1, m):
        j = int(pre[i])
        if j < 0: continue
        a, b = P[i], P[j]; aa = a + (a - b) * 0; z = pre[j]; sortie = (P[z] - b) if z >= 0 else (b - a); sortie = sortie / (np.linalg.norm(sortie) + 1e-9) * np.linalg.norm(b - a) * .3; entree = (b - a) * .33
        t = np.linspace(0, 1, 14)[:, None]; q = (1 - t) ** 3 * aa + 3 * t * (1 - t) ** 2 * (a + entree) + 3 * t * t * (1 - t) * (b - sortie) + t ** 3 * b; libre("lymphe", q, .0011, sid=comp[i - nc - 1 - np_][0] if i > nc + np_ else -1, lisse=0)
    # territoires sans nœud : collecteurs superficiels des membres, le long des veines superficielles
    for i in ("great-saphenous-vein", "small-saphenous-vein", "basilic-vein", "cephalic-vein"):
        for sd in "rl":
            l = max(lignes(par[f"{i}-{sd}"]), key=lambda l: len(l["p"])); q = np.array(l["p"]); q = q if (q[0, 1] < q[-1, 1]) else q[::-1]; fin_ = N[np.argmin(np.linalg.norm(N - q[-1], axis=1))]; e = np.array([.004 if sd == "l" else -.004, 0, .002]); q = np.vstack([q[::4] + e, fin_]) if np.linalg.norm(fin_ - q[-1]) < .09 else q[::4] + e; libre("lymphe", q, .0011)
    # liquide cérébro-spinal
    for sd, x in (("r", -1), ("l", 1)):
        v = maille(par[f"lateral-ventricle-{sd}"])[0]; dep = v[np.argmin(v[:, 1] - v[:, 2] * .2)]; q, r = axe_creux(par[f"lateral-ventricle-{sd}"], dep, .006); mono = np.array([x * .003, 1.628, .013]); i = int(np.argmin(np.linalg.norm(q - mono, axis=1))); libre("lcs", np.vstack([q[:i + 1], mono, c("third-ventricle") + [0, 0, .006]]), .0022); 
        if len(q) - i > 3: libre("lcs", np.vstack([q[i:][::-1], mono]), .002)
    libre("lcs", [c("third-ventricle") + [0, 0, .008], c("third-ventricle") + [0, -.004, -.008], [0, 1.617, -.0095], [0, 1.602, -.0145], c("fourth-ventricle") + [0, .006, .003], c("fourth-ventricle"), [0, 1.566, -.034], [0, 1.555, -.043]], [.003, .003, .0012, .0012, .003, .004, .002, .004])
    cer = np.vstack([maille(k)[0] for k, s in enumerate(S) if s["sys"] == "snc" and s["t"] in ("cortex", "cervelet") or "cerebell" in s["id"] and s["sys"] == "snc"]); cer = cer[cer[:, 1] > 1.552]; ce = np.array([0, 1.63, -.012]); u = cer - ce; rr = np.linalg.norm(u, axis=1); u /= rr[:, None]; T = cKDTree(u); cit = np.array([0, 1.553, -.045])
    ext = lambda dirs: np.array([(rr[T.query_ball_point(d, .12)].max() if len(T.query_ball_point(d, .12)) else .06) + .0025 for d in dirs])
    for az in np.radians(np.arange(-172, 180, 17)):
        a = np.array([np.sin(az), 0, np.cos(az)]); bas = (cit - ce) / np.linalg.norm(cit - ce); eq = a * .97 + np.array([0, -.25, 0]); eq /= np.linalg.norm(eq); haut = np.array([np.sign(np.sin(az)) * .03, 1, np.cos(az) * .42]); haut /= np.linalg.norm(haut)
        def arc(p, q, n): w = np.arccos(np.clip(p @ q, -1, 1)); t = np.linspace(0, 1, n)[:, None]; return (np.sin((1 - t) * w) * p + np.sin(t * w) * q) / np.sin(w)
        d = np.vstack([arc(bas, eq, 14), arc(eq, haut, 16)[1:]]); R_ = ext(d); R_ = np.convolve(np.pad(R_, 3, "edge"), np.ones(7) / 7, "valid"); libre("lcsEsp", ce + d * R_[:, None], .0022)
    moe = np.array([[0, y, float(np.interp(y, zy[0], zy[1]))] for zy in [(lambda v: (np.linspace(1.06, 1.54, 30), np.array([v[np.abs(v[:, 1] - y) < .012][:, 2].mean() for y in np.linspace(1.06, 1.54, 30)])))(maille(par["white-matter-of-spinal-cord"])[0])] for y in np.linspace(1.54, 1.06, 40)])
    for x, z, sens in ((.0065, -.0065, 1), (-.0065, -.0065, 1), (.0075, .004, -1), (-.0075, .004, -1)): q = moe + [x, 0, z]; libre("lcsMoelle", q if sens > 0 else q[::-1], .0018)
    # urine : des papilles au bassinet
    for sd in "rl":
        def morceaux(i, n0): v, t = maille(par[i]); _, inv = np.unique(np.round(v, 5), axis=0, return_inverse=True); inv = inv.ravel(); t = inv[t]; n = inv.max() + 1; lab = connected_components(coo_matrix((np.ones(len(t) * 2), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), shape=(n, n)), False)[1][inv]; return [v[lab == i].mean(0) for i in np.unique(lab) if (lab == i).sum() > n0]
        pa, ca = morceaux(f"renal-papillae-{sd}", 20), morceaux(f"minor-renal-calices-{sd}", 20); ma = np.array(morceaux(f"major-renal-calices-{sd}", 20)); ba = c(f"renal-pelvis-{sd}"); print("rein", sd, len(pa), "papilles", len(ca), "petits calices", len(ma), "grands calices")
        for q in pa: m2 = ma[np.argmin(np.linalg.norm(ma - q, axis=1))]; libre("calice", [q, q * .5 + m2 * .5, m2, ba], .0016, .002)
        for q in pa: d = q - ba; d /= np.linalg.norm(d); libre("tubule", [q + d * .02 + np.array([0, .002, 0]), q + d * .01, q], .0022, .002)
    # poids du squelette articulé en chaque point, pour les modes combinés
    pz = np.load(W / "rig/poids.npz"); LOD = json.load(open(W / "lod/lod.json")); LP = np.memmap(W / "lod/pos.f32", np.float32, "r").reshape(-1, 3); PW = []
    for x in X:
        k = x["sid"]
        if k < 0 or x["cle"] in ("lymphe",): PW.append(None); continue
        l = LOD[S[k]["i"]]; v = LP[l["v0"]:l["v0"] + l["vn"]]; w = pz[str(k)]; PW.append(w[cKDTree(v).query(x["p"])[1]].astype(np.uint8))
    tous = np.vstack([x["p"] for x, w in zip(X, PW) if w is not None]); tw = np.vstack([w for w in PW if w is not None]); TT = cKDTree(tous); PW = [w if w is not None else tw[TT.query(x["p"])[1]] for x, w in zip(X, PW)]; PW = np.vstack(PW); PW[:, 7] = 255 - np.minimum(255, PW[:, 4:7].astype(int).sum(1)); ecrire(R / "public/data/trajets-poids.bin", colonnes8(PW.astype(np.uint8)))
    # écriture
    B, I, o = [], [], 0; ix = {id(x): n for n, x in enumerate(X)}
    for x in X:
        a = np.c_[x["p"] / Q, np.maximum(x["r"], 2e-4) / Q * 4]; B.append(np.clip(np.round(a), -32767, 32767).astype("<i2")); I.append([x["cle"], x["sid"], o, len(a), x["vers"], round(x["d0"], 3), x["amont"] or 0, int(x["saut"])]); o += len(a)
    ecrire(R / "public/data/trajets.bin", colonnes16(np.concatenate(B))); json.dump(dict(v=1, q=Q, s=I), open(R / "public/data/trajets.json", "w"), separators=(",", ":")); print(len(I), "segments", o, "points", (R / "public/data/trajets.bin").stat().st_size // 1024, "Ko +", (R / "public/data/trajets.json").stat().st_size // 1024, "Ko")
    print("tube digestif :", [(nom(x["sid"]), len(x["p"]), x["p"][0].round(2).tolist(), x["p"][-1].round(2).tolist(), round(float(np.median(x["r"])), 3)) for x in X if x["cle"] == "digestif"])
