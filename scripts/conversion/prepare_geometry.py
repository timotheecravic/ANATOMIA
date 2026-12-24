"""Nettoie, corrige et complète les géométries brutes -> sources/work/geo (tableaux) + pieces.json.
Relançable : python scripts/conversion/prepare_geometry.py"""
import os
import sys, collections
from common import *
import formes
R = json.load(open(WORK / "raw/raw.json"))
pos = np.fromfile(WORK / "raw/pos.f32", np.float32).reshape(-1, 3); idx = np.fromfile(WORK / "raw/idx.u32", np.uint32).reshape(-1, 3); mat = np.fromfile(WORK / "raw/mat.u8", np.uint8)
SECOND = {"Tendon": "tendon", "Cartilage": "cartilage", "Teeth-roots": "racine", "Dentine": "racine", "Ligament": "ligament", "Skin-in": "derme"}
# --- pièces : nom, v, t, m (0/1 matière secondaire), métadonnées
P = []
def add(name, v, t, m, **k): P.append(dict(name=name, v=np.asarray(v, float), t=np.asarray(t, np.int64), m=np.asarray(m, np.uint8), **k))
# sous licence non commerciale -> remplacés
EXCLUS = re.compile(r"^(Cochlea|Vestibule|Stapes|Incus|Malleus|Tympanic membrane|Renal pelvis)(\.[lr])?$")
# --- erreurs du fichier d'origine : noms des parties haute et basse du trapèze échangés, attaches du mauvais côté, origines et terminaisons inversées
_TR = {"Ascending part of trapezius muscle": "Descending part of trapezius muscle", "Descending part of trapezius muscle": "Ascending part of trapezius muscle"}
def _trapeze(x): return re.sub("|".join(_TR), lambda m: _TR[m[0]], x) if isinstance(x, str) else x
# muscles dont origine (o) et terminaison (e) sont échangées ; quand une liste d'os suit, seules ces attaches le sont
OE = {**dict.fromkeys(["Descending part of trapezius muscle", "Transverse part of trapezius muscle", "Ascending part of trapezius muscle", "Anterior belly of digastric muscle", "Longus capitis muscle", "Nasalis muscle", "Obliquus inferior capitis muscle", "Obliquus superior capitis muscle",
    "Pectoralis minor muscle", "Procerus muscle", "Rectus anterior capitis muscle", "Rectus lateralis capitis muscle", "Rectus posterior major capitis muscle", "Rectus posterior minor capitis muscle", "Scalenus anterior muscle", "Scalenus medius muscle", "Scalenus posterior muscle", "Serratus anterior muscle",
    "Short head of biceps femoris", "Sternocostal head of pectoralis major muscle", "Subclavius muscle", "Thyrohyoid muscle", "Transverse head of adductor hallucis"]), "Latissimus dorsi muscle": ["Scapula"], "Adductor pollicis": ["Capitate"], "External abdominal oblique muscle": ["Hip"], "Internal abdominal oblique muscle": ["rib"], "Rectus abdominis muscle": ["fifth rib"]}
def corriger_attaches(L):
    def cote(s, c):
        o = {"l": "r", "r": "l"}[c]; s["side"] = c; s["name"] = re.sub(rf"{o}$", c, s["name"]); f = lambda x: x[:-2] + "." + c if isinstance(x, str) and x.endswith("." + o) else x; s["bone"] = f(s["bone"]); s["chain"] = [f(x) for x in s["chain"]]
    n = [0, 0, 0]; out = []
    for s in L:
        s = dict(s, name=_trapeze(s["name"]), muscle=_trapeze(s["muscle"])); m = s["muscle"]
        if m == "Lateral pterygoid muscle" and re.match("Maxilla|Palatine", s["bone"] or ""): s["muscle"] = "Medial pterygoid muscle"; s["name"] = s["name"].replace("Lateral", "Medial") # chef superficiel du ptérygoïdien médial
        if m in OE and (OE[m] is None or any(x in s["bone"] for x in OE[m])): e = {"o": "e", "e": "o"}[s["end"]]; s["end"] = e; s["name"] = re.sub(r"\.[oe](\d*[lrm]?)$", lambda q: f".{e}{q[1]}", s["name"]); n[0] += 1
        x = pos[s["v0"]:s["v0"] + s["vn"], 0].mean() if s["vn"] else 0
        if s["side"] in ("l", "r") and abs(x) > .002 and (x > 0) != (s["side"] == "l"): cote(s, "l" if x > 0 else "r"); n[1] += 1
        out.append(s)
    ex = collections.Counter((s["muscle"], s["end"], re.sub(r"\.[lr]$", "", s["bone"] or ""), s["side"]) for s in out)
    for s in list(out):
        if s["side"] in ("l", "r") and s["vn"]:
            o = {"l": "r", "r": "l"}[s["side"]]
            if not ex[(s["muscle"], s["end"], re.sub(r"\.[lr]$", "", s["bone"] or ""), o)]: q = dict(s, chain=list(s["chain"]), miroir=True); cote(q, o); out.append(q); n[2] += 1
    vus = set()
    for s in out: # identifiants uniques
        i = 10; q = s["name"]
        while s["name"] in vus: s["name"] = re.sub(r"\.([oe])\d*([lrm]?)$", lambda m: f".{m[1]}{i}{m[2]}", q); i += 1
        vus.add(s["name"])
    print("attaches :", n[0], "origines/terminaisons rétablies,", n[1], "côtés corrigés,", n[2], "copies symétriques"); return out
for s in R["structures"]: s["name"] = _trapeze(s["name"]); s["chain"] = [_trapeze(x) for x in s["chain"]]
R["attachments"] = corriger_attaches(R["attachments"])
for kind, L in (("s", R["structures"]), ("a", R["attachments"])):
    for s in L:
        if EXCLUS.match(s["name"]): continue
        v = pos[s["v0"]:s["v0"] + s["vn"]].astype(float); t = idx[s["t0"]:s["t0"] + s["tn"]].astype(np.int64); k = mat[s["t0"]:s["t0"] + s["tn"]]
        if s.get("miroir"): v = v * [-1, 1, 1]; t = t[:, ::-1]
        v, t, ok = weld(v, t); k = k[ok]
        if len(t) < 2: continue
        names = s["mats"] or ["?"]
        area = np.linalg.norm(np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]), axis=1)
        w = collections.Counter()
        for i in np.unique(k): w[names[i] if i < len(names) else "?"] += float(area[k == i].sum())
        prim = w.most_common(1)[0][0]
        second = [x for x in w if x in SECOND and SECOND[x] != SECOND.get(prim)]
        if prim in SECOND and len(w) > 1 and prim in ("Tendon", "Cartilage", "Teeth-roots", "Skin-in", "Ligament"):
            others = [x for x in w if x not in SECOND]
            if others: second = [prim] + [x for x in second if x != prim]; prim = max(others, key=lambda x: w[x])
        sec = second[0] if second else None
        m = np.isin(k, [i for i, n in enumerate(names) if n in second]) if second else np.zeros(len(t), bool)
        add(s["name"], v, t, m, kind=kind, chain=s["chain"], cols=s["cols"], prim=prim, sec=sec, lines=s.get("lines"), src="za", **({k: s[k] for k in ("muscle", "end", "n", "side", "bone")} if kind == "a" else {}))
by = {p["name"]: p for p in P}
# --- peau : face interne étiquetée « externe » d'un seul côté dans la source (cuisse gauche, avant et arrière), d'où une marche de 3 mm ; le côté opposé, identique en miroir, fait foi
from scipy.spatial import cKDTree as _arbre
for p in P:
    q = by.get(p["name"][:-1] + "r") if p["kind"] == "s" and p["name"].endswith(".l") and p["sec"] == "Skin-in" else None
    if q is None or len(q["t"]) != len(p["t"]): continue
    d_, j_ = _arbre(q["v"][q["t"]].mean(1) * [-1, 1, 1]).query(p["v"][p["t"]].mean(1))
    if d_.max() > 1e-5 or (p["m"] == q["m"][j_]).all(): continue
    u_ = p["m"] | q["m"][j_]; w_ = q["m"].copy(); np.maximum.at(w_, j_, p["m"]); print("face interne de la peau rétablie :", p["name"][:-2], int((u_ != p["m"]).sum()), "à gauche,", int((w_ != q["m"]).sum()), "à droite"); p["m"], q["m"] = u_, w_
_n = [0, 0]
for p in P:
    if p["kind"] == "s": p["t"], k_ = formes.deplier(p["v"], p["t"], p["m"]); _n[0] += k_; _n[1] += k_ > 0
print("triangles retournés redressés :", _n[0], "dans", _n[1], "pièces")
import complements
complements.etiquettes(P); complements.coudre(P); complements.aplanir(P)
def rm(n): P.remove(by.pop(n))
def like(ref, name, v, t, m=None, **k):
    r = by[ref]; q = dict(kind="s", chain=r["chain"], cols=r["cols"], prim=r["prim"], sec=r["sec"], lines=None, src=r["src"]); q.update(k)
    add(name, v, t, np.zeros(len(t)) if m is None else m, **q); by[name] = P[-1]
def coupe(p, n, d):
    """Sépare un maillage par le plan n·x = d : (côté négatif, côté positif), triangles redécoupés."""
    v, t, m = p["v"], p["t"], p["m"]; s = v @ np.asarray(n, float) - d; out = []
    for sg in (-1, 1):
        f = s * sg; I = f[t] >= 0; V = [v]; T = [t[I.all(1)]]; M = [m[I.all(1)]]; nv = len(v); cache = {}; extra = []; tri = []; tm = []
        for q in np.nonzero(I.any(1) & ~I.all(1))[0]:
            poly = []
            for a, b in ((0, 1), (1, 2), (2, 0)):
                i, j = int(t[q, a]), int(t[q, b])
                if f[i] >= 0: poly.append(i)
                if (f[i] >= 0) != (f[j] >= 0):
                    e = (min(i, j), max(i, j))
                    if e not in cache: x = f[e[0]] / (f[e[0]] - f[e[1]]); cache[e] = nv + len(extra); extra.append(v[e[0]] * (1 - x) + v[e[1]] * x)
                    poly.append(cache[e])
            for x in range(1, len(poly) - 1): tri.append([poly[0], poly[x], poly[x + 1]]); tm.append(m[q])
        if extra: V.append(np.array(extra))
        if tri: T.append(np.array(tri)); M.append(np.array(tm))
        V, T, M = np.concatenate(V), np.concatenate(T).astype(np.int64), np.concatenate(M)
        u, inv = np.unique(T, return_inverse=True); out.append((V[u], inv.reshape(-1, 3), M))
    return out
def garde(p, mask):
    t = p["t"][mask]; u, inv = np.unique(t, return_inverse=True); return p["v"][u], inv.reshape(-1, 3), p["m"][mask]
def poly_cut(pts, frac):
    a = np.array(pts); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(a, axis=0), axis=1))]; i = int(np.searchsorted(s, s[-1] * frac)); return i
# --- tube digestif : corrections d'étiquetage et découpes conventionnelles
p = by["Sigmoid colon"]; like("Sigmoid colon", "Rectum", p["v"], p["t"], p["m"], derive="étiquette corrigée"); rm("Sigmoid colon")
p = by["Descending colon"]; (a, b, c), (d, e, f) = coupe(p, (0, 1, 0), .957)
like("Descending colon", "Sigmoid colon", a, b, c, derive="découpe"); like("Descending colon", "tmp", d, e, f, derive="découpe"); rm("Descending colon"); by["tmp"]["name"] = "Descending colon"; by["Descending colon"] = by.pop("tmp")
p = by["Ascending colon"]; (a, b, c), (d, e, f) = coupe(p, (0, 1, 0), .963)
like("Ascending colon", "Caecum", a, b, c, derive="découpe"); like("Ascending colon", "tmp", d, e, f, derive="découpe"); rm("Ascending colon"); by["tmp"]["name"] = "Ascending colon"; by["Ascending colon"] = by.pop("tmp")
p = by["Jejunum"]; L = np.array(p["lines"][0]["p"]); i = poly_cut(L, .6)  # la ligne part de l'iléon : 3/5 iléon, 2/5 jéjunum
from scipy.spatial import cKDTree
near = cKDTree(L).query(p["v"][p["t"]].mean(1))[1]
for n, mk, seg in (("Ileum", near < i, L[:i + 1]), ("Jejunum2", near >= i, L[i:])):
    a, b, c = garde(p, mk); like("Jejunum", n, a, b, c, derive="découpe", lines=[dict(p=seg.tolist(), r=p["lines"][0]["r"][:len(seg)])])
rm("Jejunum"); by["Jejunum2"]["name"] = "Jejunum"; by["Jejunum"] = by.pop("Jejunum2")
# --- appareil extenseur du genou : tendon quadricipital et ligament patellaire séparés du droit fémoral
kj = by["Articular capsule of knee joint.r"]["chain"]
for s in "rl":
    p = by[f"Rectus femoris muscle.{s}"]; pat = by[f"Patella.{s}"]["v"]; ymid = (pat[:, 1].min() + pat[:, 1].max()) / 2
    (la, lb, lm), (ha, hb, hm) = coupe(p, (0, 1, 0), ymid)
    q = dict(v=ha, t=hb, m=hm); cy = ha[hb].mean(1)[:, 1]; tend = (hm == 1) & (cy < .6)
    ch = [c.replace(".r", "." + s) if c.endswith(".r") else c for c in kj]
    like(f"Patella.{s}", f"Patellar ligament.{s}", la, lb, prim="Ligament", sec=None, chain=ch, derive="découpe")
    a, b, c = garde(q, tend); like(f"Rectus femoris muscle.{s}", f"Quadriceps tendon.{s}", a, b, prim="Tendon", sec=None, derive="découpe")
    a, b, c = garde(q, ~tend); p.update(v=a, t=b, m=c, derive="découpe")
# --- BodyParts3D : semi-épineux de la tête, absent de Z-Anatomy
el = {}
for l in open(ROOT / "sources/bodyparts3d/isa_element_parts.txt", encoding="utf-8"):
    f = l.rstrip("\n").split("\t"); el.setdefault(f[1], []).append(f[2])
def obj(n):
    V, T, k = [], [], 0
    for fj in el[n]:
        v, t = [], []
        for l in open(ROOT / f"sources/bodyparts3d/isa/{fj}.obj"):
            if l.startswith("v "): v.append([float(x) for x in l.split()[1:4]])
            elif l.startswith("f "): t.append([int(x.split("/")[0]) - 1 for x in l.split()[1:4]])
        V.append(np.array(v) / 1000); T.append(np.array(t) + k); k += len(v)
    v = np.concatenate(V); return np.stack([v[:, 0], v[:, 2], -v[:, 1]], 1), np.concatenate(T)
def bornes(dst, src, v):
    s = (dst.max(0) - dst.min(0)) / (src.max(0) - src.min(0)); return (v - src.min(0)) * s + dst.min(0)
for s, c in (("r", "right"), ("l", "left")):
    v, t = obj(f"{c} semispinalis capitis"); v = bornes(by[f"Splenius capitis muscle.{s}"]["v"], obj(f"{c} splenius capitis")[0], v); v, t, _ = weld(v, t)
    like(f"Semispinalis colli muscle.{s}", f"Semispinalis capitis muscle.{s}", v, t, sec=None, src="bp3d")
# --- HuBMAP : intérieur du rein, calices et bassinet recalés sur le rein de l'atlas
hk = {s: read_glb(ROOT / f"sources/hra/VH_M_Kidney_{s.upper()}.glb") for s in "lr"}; hu = read_glb(ROOT / "sources/hra/VH_M_Ureter_L.glb")
def rigide(A, B):  # A -> B, similitude par axes + ICP
    s = np.sqrt((np.var(B, 0).sum()) / (np.var(A, 0).sum())); X = (A - A.mean(0)) * s + B.mean(0); M = np.eye(3) * s; T = B.mean(0) - A.mean(0) * s; tree = cKDTree(B)
    for _ in range(60):
        j = tree.query(X)[1]; Y = B[j]; ma, mb = X.mean(0), Y.mean(0); U, S, Vt = np.linalg.svd((X - ma).T @ (Y - mb)); D = np.diag([1, 1, np.sign(np.linalg.det(Vt.T @ U.T))]); Ro = Vt.T @ D @ U.T
        X = (X - ma) @ Ro.T + mb; M = Ro @ M; T = Ro @ (T - ma) + mb
    a = np.linalg.lstsq(np.c_[A, np.ones(len(A))], np.c_[B[tree.query(X)[1]]], rcond=None)[0]  # affine finale : le contenu reste dans la capsule
    return lambda v: np.c_[v, np.ones(len(v))] @ a
uri = by["Kidney.l"]["chain"]; ucol = by["Kidney.l"]["cols"]
for s in "lr":
    cap = [k for k in hk[s] if "kidney_capsule" in k][0]; A = hk[s][cap][0]; f = rigide(A[::3], by[f"Kidney.{s}"]["v"]); c0 = by[f"Kidney.{s}"]["v"].mean(0)
    grp = collections.defaultdict(list)
    for n, (v, t) in hk[s].items():
        for key, lab in (("renal_column", "Renal columns"), ("renal_pyramid", "Renal pyramids"), ("renal_papilla", "Renal papillae")):
            if key in n: grp[lab].append((c0 + (f(v) - c0) * .965, t))
    for lab, L in grp.items():
        v, t = formes.merge(*L); v, t, _ = weld(v, t); like(f"Kidney.{s}", f"{lab}.{s}", v, t, prim=lab, sec=None, src="hra")
    if s == "l":
        cal = {n: f(v) for n, (v, t) in hu.items() if "ureter" not in n}
        for lab, key in (("Renal pelvis", "renal_pelvis"), ("Major renal calices", "major_calyx"), ("Minor renal calices", "minor_calyx")):
            v, t = formes.merge(*[(cal[n], hu[n][1]) for n in cal if key in n]); v, t, _ = weld(v, t); like("Kidney.l", f"{lab}.l", v, t, prim="Ductus", sec=None, src="hra")
            kl, kr = by["Kidney.l"]["v"], by["Kidney.r"]["v"]; w = bornes(kr, kl * [-1, 1, 1], v * [-1, 1, 1]); like("Kidney.r", f"{lab}.r", w, t[:, ::-1], prim="Ductus", sec=None, src="hra", derive="symétrie")
# --- oreille : formes originales
ear = formes.oreille_gauche(); eg = next(p for p in P if p["name"] == "Auditory tube.l")
for n, (v, t) in ear.items():
    os_ = n in ("Stapes", "Incus", "Malleus")
    for s, sg in (("l", 1), ("r", -1)):
        ch = ["Auditory ossicles.g", "Skeletal system.g"] if os_ else (["Middle ear.g"] if "Tymp" in n else ["Internal ear.g"]) + ["Ear.g", "Sense organs.g", "Nervous system & Sense organs.g"]
        add(f"{n}.{s}", v * [sg, 1, 1], t if sg > 0 else t[:, ::-1], np.zeros(len(t)), kind="s", chain=ch, cols=[], prim="Bone" if os_ else ("Ligament" if "Tymp" in n else "Oreille interne"), sec=None, lines=None, src="anatomia")
# --- cœur : cuspides absentes du modèle, reconstruites sur l'anneau de chaque ventricule
def sommets_papillaires(*noms_):
    out = []
    for n in noms_:
        v, t = by[n]["v"], by[n]["t"]; k = formes.composantes(v, t)
        for i in np.unique(k):
            q = v[k == i]
            if len(q) > 60: out.append(q[np.argmin(q @ [.52144, -.58493, .62126])])
    return np.array(out)
for ven, centre, nom_, vois, pap, lon in (("Left ventricle", (.0235, 1.2857, -.0042), "Anterior leaflet of left atrioventricular valve", ["Posterior leaflet of left atrioventricular valve"], ["Inferior papillary muscle of left ventricle"], .023),
        ("Right ventricle", (-.0105, 1.2843, .0298), "Superior leaflet of right atrioventricular valve", ["Septal leaflet of right atrioventricular valve", "Inferior leaflet of right atrioventricular valve"], ["Anterior papillary muscle of right ventricle", "Septal papillary muscle of right ventricle"], .021)):
    an = min(formes.bord_libre(by[ven]["v"], by[ven]["t"]), key=lambda q: np.linalg.norm(q.mean(0) - centre)); v, t = formes.cuspide(an, np.vstack([by[x]["v"] for x in vois]), sommets_papillaires(*pap), lon); like(vois[0], nom_, v, t, src="anatomia", derive="reconstruction")
# --- nerf optique : son extrémité entrait dans l'œil ; elle est ramenée sur la surface de la sclère
for cote in "lr":
    s_, n_ = by[f"Sclera.{cote}"]["v"], next(p for p in P if p["name"] == f"Optic nerve (II).{cote}"); arr = s_[s_[:, 2] < s_[:, 2].mean()]; c_ = np.linalg.lstsq(np.c_[2 * arr, np.ones(len(arr))], (arr ** 2).sum(1), rcond=None)[0]; r_ = np.sqrt(c_[3] + (c_[:3] ** 2).sum()); d_ = n_["v"] - c_[:3]; l_ = np.linalg.norm(d_, axis=1); k_ = l_ < r_
    n_["v"] = np.where(k_[:, None], c_[:3] + d_ / np.maximum(l_, 1e-6)[:, None] * r_, n_["v"]); print("nerf optique", cote, int(k_.sum()), "sommets ramenés, rayon", round(float(r_), 4))
# --- compléments : ce que le modèle d'origine ne contient pas
if os.environ.get("ANATOMIA_ETAT"): import pickle; pickle.dump((P, by), open(os.environ["ANATOMIA_ETAT"], "wb"), -1) # mise au point des compléments sans refaire ce qui précède
complements.completer(P, by, add, {s["name"]: s for s in R["structures"]})
# --- fragments égarés : îlots minuscules très loin du reste de la pièce, et sommets inutilisés
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
def epurer(p):
    v, t = p["v"], p["t"]; n, lab = connected_components(coo_matrix((np.ones(len(t) * 2), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), shape=(len(v), len(v))), directed=False); k = lab[t[:, 0]]
    ar = np.linalg.norm(np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]), axis=1); A = np.bincount(k, ar, n); gros = A > A.sum() * .003; ref = v[t[gros[k]].ravel()]; lo, hi = ref.min(0), ref.max(0); seuil = max(.012, .25 * float((hi - lo).max())); jeter = np.zeros(len(t), bool)
    for c in np.nonzero(~gros & (A >= 0))[0]:
        q = v[t[k == c].ravel()]
        if len(q) and float(np.maximum(lo - q.max(0), q.min(0) - hi).max()) > seuil: jeter |= k == c
    if jeter.any(): print("fragment égaré retiré :", p["name"], int(jeter.sum()), "triangles")
    if jeter.any() or len(np.unique(t)) < len(v): p["v"], p["t"], p["m"] = garde(p, ~jeter)
for p in P:
    if p["kind"] == "s" and p.get("derive") != "construit": epurer(p)
complements.raccorder(P)
# --- orientation, normales, mesures, export
def finish(p):
    v, t = p["v"], p["t"]
    e = np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), 1); _, c = np.unique(e, axis=0, return_counts=True)
    p["open"] = p.get("open0", int((c == 1).sum())); a, b, d = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; c0 = v.mean(0)
    vol = float(np.einsum("ij,ij->i", a - c0, np.cross(b - c0, d - c0)).sum() / 6)
    if vol < 0 and "open0" not in p and p["open"] < len(c) * .02: t = p["t"] = t[:, ::-1]; b, d = d, b; vol = -vol
    n = np.cross(b - a, d - a); ar = np.linalg.norm(n, axis=1); p["area"] = float(ar.sum() / 2); p["vol"] = vol; n /= ar[:, None] + 1e-20
    N = np.zeros_like(v); W = np.zeros(len(v)); X = np.zeros(len(v)); fi = formes.finesse(v, t)
    for i in range(3):
        q, r, s = v[t[:, i]], v[t[:, (i + 1) % 3]], v[t[:, (i + 2) % 3]]; g, h = r - q, s - q
        w = np.arccos(np.clip((g * h).sum(1) / (np.linalg.norm(g, axis=1) * np.linalg.norm(h, axis=1) + 1e-20), -1, 1))
        for x in range(3): N[:, x] += np.bincount(t[:, i], w * fi * n[:, x], len(v))
        W += np.bincount(t[:, i], ar, len(v)); X += np.bincount(t[:, i], ar * p["m"], len(v))
    N /= np.linalg.norm(N, axis=1)[:, None] + 1e-20
    if "nf" in p: q = np.isfinite(p["nf"][:, 0]); N[q] = p["nf"][q]
    p["n"] = N; p["x"] = X / (W + 1e-20)
out = WORK / "geo"; out.mkdir(exist_ok=True); V, N, X, T, F, meta = [], [], [], [], [], []; nv = nt = 0
for p in P:
    finish(p); v = p["v"]
    if p["kind"] != "a": p["name"] = nom_corrige(p["name"], float(v[:, 0].mean())); p["chain"] = [q if q.endswith(".g") else nom_corrige(q) for q in p["chain"]]
    meta.append(dict(name=p["name"], kind=p["kind"], chain=p["chain"], cols=p["cols"], prim=p["prim"], sec=p["sec"], src=p["src"], derive=p.get("derive"), v0=nv, vn=len(v), t0=nt, tn=len(p["t"]), open=p["open"], area=p["area"], vol=p["vol"], c=v.mean(0).round(5).tolist(), min=v.min(0).round(5).tolist(), max=v.max(0).round(5).tolist(), lines=p["lines"], **({k: p[k] for k in ("muscle", "end", "n", "side", "bone")} if p["kind"] == "a" and "bone" in p else {})))
    if p["kind"] == "a": meta[-1]["n"] = ""
    V.append(v.astype(np.float32)); N.append(p["n"].astype(np.float32)); X.append(p["x"].astype(np.float32)); F.append(p.get("fixe", np.zeros(len(v), np.uint8))); T.append(p["t"].astype(np.uint32)); nv += len(v); nt += len(p["t"])
np.concatenate(V).tofile(out / "pos.f32"); np.concatenate(N).tofile(out / "nor.f32"); np.concatenate(X).tofile(out / "mix.f32"); np.concatenate(T).tofile(out / "idx.u32"); np.concatenate(F).tofile(out / "fixe.u8")
json.dump(dict(pieces=meta, nv=nv, nt=nt), open(out / "pieces.json", "w"))
print(len(meta), "pièces", nv, "sommets", nt, "triangles ; fermées :", sum(m["open"] == 0 for m in meta))
