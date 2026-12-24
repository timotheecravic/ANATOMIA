"""Publie les données de l'application (public/data) depuis le catalogue et les blocs."""
import sys, re, collections
from common import *
import noms
from scipy.spatial import cKDTree
CAT = json.load(open(WORK / "catalogue.json")); PK = json.load(open(WORK / "pack/pack.json")); GP = json.load(open(WORK / "geo/pieces.json"))["pieces"]; LOD = json.load(open(WORK / "lod/lod.json")); RAW = json.load(open(WORK / "raw/raw.json"))
V = np.fromfile(WORK / "lod/pos.f32", np.float32).reshape(-1, 3); OUT = ROOT / "public/data"; OUT.mkdir(parents=True, exist_ok=True)
C, S = CAT["concepts"], CAT["structures"]
sysi = {s[0]: i for i, s in enumerate(CAT["systemes"])}; regi = {r[0]: i for i, r in enumerate(CAT["regions"])}; blocs = list(PK["blocs"]); bi = {b: i for i, b in enumerate(blocs)}; ci = {c["en"]: i for i, c in enumerate(C)}
G, gi = [], {}
def groupe(ch):  # ch du plus proche au plus lointain
    if not ch: return -1
    n = ch[0]
    if n not in gi: p = groupe(ch[1:]); gi[n] = len(G); G.append([slug(n), noms.fr(n) or n, p])
    return gi[n]
r4 = lambda a: [round(float(x), 4) for x in a]
src = {"za": 0, "bp3d": 1, "hra": 2, "anatomia": 3}
base = {}
for i, c in enumerate(C): base.setdefault(c["en"].lower(), i)
def parent(c):
    if not c["par"]: return -1
    return base.get(noms.en_(c["par"]).lower(), -1)
cc = [[c["id"], c["fr"], c["la"] or "", c["en"], c["ta2"] or "", c["syn"], sysi[c["sys"]], [sysi[a] for a in c["aussi"]], [regi[r] for r in (c["reg"] or []) if r in regi], groupe(c["g"]), parent(c), int(c["inc"]) | (2 if c["der"] else 0), src[c["src"]]] for c in C]
# axes des fibres : origine -> terminaison, sinon axe principal
att = collections.defaultdict(lambda: dict(o=[], e=[]))
for x in S:
    if x["sys"] == "attaches" and x["c"] >= 0: att[(x["c"], x["side"])][x["end"]].append(GP[x["i"]]["c"])
ss = []
for k, x in enumerate(S):
    p, l = GP[x["i"]], LOD[x["i"]]; ax = None; vv = V[l["v0"]:l["v0"] + l["vn"]]  # dimensions de la forme publiée
    if x["sys"] in ("muscles", "tendons", "coeur", "fascias"):
        v = V[l["v0"]:l["v0"] + l["vn"]]; w = v - v.mean(0); e, U = np.linalg.eigh(w.T @ w); ax = U[:, 2]; a = att.get((x["c"], x["side"]))
        if a and a["o"] and a["e"]:
            d = np.mean(a["e"], 0) - np.mean(a["o"], 0); n = np.linalg.norm(d)
            if n > .02 and abs(np.dot(d / n, ax)) > .55: ax = d / n
        ax = [round(float(q), 3) for q in ax]
    e = [x["c"], "mrl".index(x["side"]), bi[PK["b"][k]], x["col"][1:], (x["col2"] or "")[1:], CAT["matieres"][CAT["tissus"][x["t"]][1]], *r4(p["c"]), *r4(vv.min(0)), *r4(vv.max(0)), x["d"], {"superficiel": 1, "intermédiaire": 2, "profond": 3}.get(x.get("prof"), 0), round(p["vol"] * 1e6, 3) if p["open"] == 0 else 0, PK["l"][str(k)], PK["d"][str(k)], int(p["open"] == 0), x["vois"], ax or 0]
    if x["sys"] == "attaches": e.append([x["end"], ci.get(noms.en_(x["bone"]), base.get(noms.en_(x["bone"]).lower(), -1)), x["mu"]])
    ss.append(e)
import typo
json.dump(typo.atlas(dict(v=1, sys=CAT["systemes"], reg=[[a, b, regi[c] if c else -1] for a, b, c in CAT["regions"]], g=G, c=cc, b=[[b, sysi[PK["blocs"][b]["sys"]], PK["blocs"][b]["od"]] for b in blocs], leger=PK["leger"], s=ss)), open(OUT / "atlas.json", "w"), ensure_ascii=False, separators=(",", ":"))
# reliefs osseux : la cible du trait de légende, accrochée à la surface de l'os (scripts/blender/export_reperes.py)
N3 = np.fromfile(WORK / "lod/nor.f32", np.float32).reshape(-1, 3)
SENS = [(r"glutéale|acétabul|Acetabulum", "l"), (r"Fosse iliaque|auriculaire de l.ilium|sacropelvienne|interne de la crête|symphysaire", "m"), (r"postérieur|dorsal|-épineuse|Épine de la scapula", (0, 0, -1)), (r"antérieur|ventral|costale de la scapula|subscapulaire|pelvienne", (0, 0, 1)), (r"latéral", "l"), (r"médial", "m"), (r"supérieur", (0, 1, 0)), (r"inférieur", (0, -1, 0))]
def orientation(q, b, nom):
    """Côté d'où regarder un relief (degrés : tour du corps, hauteur) : normale moyenne de l'os autour du point."""
    l = LOD[os_[b]["i"]]; P, M = V[l["v0"]:l["v0"] + l["vn"]], N3[l["v0"]:l["v0"] + l["vn"]]; t = trees[b]; c = (P.min(0) + P.max(0)) / 2; e = np.linalg.norm(P.max(0) - P.min(0))
    dq, k = t.query(q); _, K = t.query(q, 14); n0 = M[K].mean(0); w = None if re.search("radius|ulna|hand|finger|metacarpal|carp", C[os_[b]["c"]]["id"]) else next((v for r, v in SENS if re.search(r, nom)), None)
    if w in ("l", "m"): w = (float(np.sign(q[0])) * (1 if w == "l" else -1), 0, 0) if abs(q[0]) > 0.01 else None
    if w is not None and n0 @ np.array(w) < 0 and (M[t.query_ball_point(q, min(0.012, 0.09 * e) + dq)] @ np.array(w) > 0.3).sum() > 5: n0 = np.array(w, float)  # os mince : le nom dit quelle face regarder
    ray = min(0.012, 0.09 * e) + dq; I = np.array(t.query_ball_point(q, ray)); g = np.exp(-(np.linalg.norm(P[I] - q, axis=1) / ray) ** 2) * (M[I] @ n0 > 0) + 1e-9; u = (M[I] * g[:, None]).sum(0) / g.sum()  # l'autre face d'un os mince ne compte pas
    if dq > 0.0015: u = u + (q - P[k]) / dq * min(1, dq / 0.006)
    if np.linalg.norm(u) < 0.25: h = q - c; u = u + h / (np.linalg.norm(h) + 1e-9) * 0.5
    u = u / np.linalg.norm(u); return [int(round(float(np.degrees(np.arctan2(u[0], u[2]))))), int(round(float(np.degrees(np.arccos(np.clip(u[1], -1, 1))))))]
os_ = {GP[x["i"]]["name"]: x for x in S if x["sys"] != "attaches"}; rel = collections.defaultdict(list); n = 0; trees = {}
loin = []
for r in sorted(json.load(open(WORK / "raw/reperes.json")), key=lambda r: (r["os"] or " ".join(r["chain"][1:2])).endswith(".l")):  # la droite d'abord
    b = r["os"] if r["os"] in os_ else next((q for q in r["chain"] if q in os_), None)
    if not b: continue
    if b not in trees: l = LOD[os_[b]["i"]]; trees[b] = cKDTree(V[l["v0"]:l["v0"] + l["vn"]])
    cid = os_[b]["c"]; f = noms.fr(r["name"]); f = f and noms.relief(f, C[cid]["fr"]); cote = "mrl".index(os_[b]["side"]); q = np.array(r["p"])
    if not f or any(x[0] == f and x[5] == cote for x in rel[cid]): continue
    if r["os"] != b:  # trait non accroché à l'os dans la source : on garde le bout qui touche l'os, ou le symétrique du côté droit
        q = min((q, np.array(r["label"])), key=lambda x: trees[b].query(x)[0]); m = next((x for x in rel[cid] if x[0] == f and x[5] == 1), None)
        if cote == 2 and m: q = np.array([-m[2], m[3], m[4]])
        if trees[b].query(q)[0] > 0.01: loin.append(C[cid]["fr"] + " : " + f); continue
    l = LOD[os_[b]["i"]]; Q = V[l["v0"]:l["v0"] + l["vn"]]
    if ((q < Q.min(0) - 0.01) | (q > Q.max(0) + 0.01)).any(): loin.append(C[cid]["fr"] + " : " + f); continue
    rel[cid].append([f, noms.la(r["name"]) or "", *r4(q), cote, *orientation(q, b, f)]); n += 1
print("reliefs sans position fiable, écartés :", len(loin), sorted(set(loin))[:60])
# repères dont la source a échangé les noms (vérifié par la position : écart au plan médian, hauteur)
for cid, a, b in [("femur", "Ligne supracondylaire latérale", "Ligne supracondylaire médiale")]:
    l = next(v for k, v in rel.items() if C[k]["id"] == cid); la = {x[0]: x[1] for x in l}
    if len(la.keys() & {a, b}) < 2: continue
    for x in l:
        if x[0] in (a, b): x[0] = b if x[0] == a else a; x[1] = la[x[0]]
json.dump({C[k]["id"]: [[typo.fr(x[0]), *x[1:]] for x in v] for k, v in rel.items()}, open(OUT / "reliefs.json", "w"), ensure_ascii=False, separators=(",", ":"))
import gzip
for f in ("atlas.json", "reliefs.json"): b = (OUT / f).read_bytes(); print(f, len(b) // 1024, "Ko, compressé", len(gzip.compress(b)) // 1024, "Ko")
print(n, "reliefs,", len(G), "groupes,", len(blocs), "blocs")
