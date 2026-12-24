"""Prépare les données de collisions.cpp : table des pièces et poids à plat."""
import re, sys
from squelette import *
Z = np.load(OUT / "poids.npz"); n = len(POS); W = np.zeros((n, 8), np.uint8); P = json.load(open(OUT / "poses.json")); MU = {s: i for i, s in enumerate(P["muscles"])}; ix = {k: i for i, k in enumerate(json.load(open(OUT / "squelette.json"))["ordre"])}
T = {"muscles": 1, "tendons": 2, "articulations": 3, "squelette": 4, "attaches": 5, "peau": 6, "fascias": 7}
with open(OUT / "pieces.txt", "w") as f:
    for sid, s in enumerate(A["s"]):
        l = LOD[CAT["structures"][sid]["i"]]; W[l["v0"]:l["v0"] + l["vn"]] = Z[str(sid)]; att = len(s) > 23 and s[23]; sy = "attaches" if att else SYS[CS[s[0]]]
        g = OS.get(sid) if not att else None; print(l["v0"], l["vn"], l["d0"], l["dn"], l["l0"], l["ln"], 0 if re.search("artilage|artilaginous-endplates", str(CAT["structures"][sid]["id"])) and sy == "articulations" else T.get(sy, 0), ix.get(g, -1) if g else -1, MU.get(sid, -1), int(bool(s[20])), (CAT["structures"][sid]["id"] or "?").replace(" ", "_"), file=f)
W.tofile(OUT / "poids.u8"); open(OUT / "segments.txt", "w").write("\n".join(ix))
