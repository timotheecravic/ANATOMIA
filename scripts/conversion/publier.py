"""Publie les données de l'application (public/data) depuis le catalogue et les blocs."""
import sys, collections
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
# reliefs osseux : le point retenu est l'extrémité la plus proche de l'os
os_ = {GP[x["i"]]["name"]: x for x in S if x["sys"] != "attaches"}; rel = collections.defaultdict(list); n = 0; trees = {}
for r in RAW["landmarks"]:
    b = next((q for q in r["chain"] if q in os_), None)
    if not b: continue
    if b not in trees: l = LOD[os_[b]["i"]]; trees[b] = cKDTree(V[l["v0"]:l["v0"] + l["vn"]])
    d, _ = trees[b].query(np.array(r["p"])); f = noms.fr(r["name"])
    if not f: continue
    rel[os_[b]["c"]].append([f, noms.la(r["name"]) or "", *r4(r["p"][int(np.argmin(d))]), "mrl".index(os_[b]["side"])]); n += 1
json.dump({C[k]["id"]: [[typo.fr(x[0]), *x[1:]] for x in v] for k, v in rel.items()}, open(OUT / "reliefs.json", "w"), ensure_ascii=False, separators=(",", ":"))
import gzip
for f in ("atlas.json", "reliefs.json"): b = (OUT / f).read_bytes(); print(f, len(b) // 1024, "Ko, compressé", len(gzip.compress(b)) // 1024, "Ko")
print(n, "reliefs,", len(G), "groupes,", len(blocs), "blocs")
