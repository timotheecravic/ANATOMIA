"""Table lue par le programme de calcul des champs (occlusion, profondeur) : intervalles de chaque pièce et nature."""
import json
from common import WORK
P = json.load(open(WORK / "geo/pieces.json"))["pieces"]; L = json.load(open(WORK / "lod/lod.json"))
with open(WORK / "lod/table.txt", "w") as f:
    for p, l in zip(P, L):
        c = " ".join(p["chain"]); t = 2 if "Regions of human body.g" in c else 1 if p["kind"] == "s" and "Muscular system.g" in c and "Bursae" not in c and "sheaths" not in c else 0
        print(l["v0"], l["vn"], l["d0"], l["dn"], l["l0"], l["ln"], t, file=f)
