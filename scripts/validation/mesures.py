#!/usr/bin/env python3
"""Compare les dimensions du modèle à des valeurs publiées et écrit docs/MESURES.md.
   À lancer après la conversion : .venv/bin/python scripts/validation/mesures.py"""
import json, pathlib, re, numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra
R = pathlib.Path(__file__).resolve().parents[2]; W = R / "sources/work/geo"
J = json.load(open(W / "pieces.json"))["pieces"]; pos = np.memmap(W / "pos.f32", np.float32).reshape(-1, 3); idx = np.memmap(W / "idx.u32", np.uint32).reshape(-1, 3)
S = [p for p in J if p["kind"] == "s"]
def pieces(rx): L = [p for p in S if re.fullmatch(rx, p["name"])]; assert L, rx; return L
def pts(rx): return np.concatenate([pos[p["v0"]:p["v0"] + p["vn"]] for p in pieces(rx)]).astype(float)
def axe(rx, k=0):  # plus grande étendue selon les axes principaux, en mm
    v = pts(rx); c = v - v.mean(0); return float(np.sort(np.ptp(c @ np.linalg.eigh(c.T @ c)[1], axis=0))[::-1][k] * 1000)
def diametre(rx):  # plus grande distance entre deux points
    v = pts(rx); d = np.random.default_rng(1).normal(size=(400, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; return float(np.ptp(v @ d.T, axis=0).max() * 1000)
def volume(rx): return sum(abs(p["vol"]) for p in pieces(rx)) * 1e6
def chemin(rx):  # longueur en suivant la courbe de l'organe
    p = pieces(rx)[0]; v = np.array(pos[p["v0"]:p["v0"] + p["vn"]], float); t = np.array(idx[p["t0"]:p["t0"] + p["tn"]], np.int64); u, k = np.unique(np.round(v / 4e-4), axis=0, return_inverse=True); k = k.reshape(-1); c = np.zeros((len(u), 3)); np.add.at(c, k, v); c /= np.bincount(k)[:, None]; t = k[t]
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); G = coo_matrix((np.linalg.norm(c[e[:, 0]] - c[e[:, 1]], axis=1) + 1e-9, (e[:, 0], e[:, 1])), shape=(len(u),) * 2).tocsr(); f = lambda i: np.where(np.isfinite(d := dijkstra(G, False, i)), d, -1)
    a = int(f(int(np.bincount(t.ravel()).argmax())).argmax()); return float(f(a).max() * 1000)
peau = np.concatenate([pos[p["v0"]:p["v0"] + p["vn"]] for p in S if "Regions of human body.g" in p["chain"] and "Hair" not in p["name"]]); taille = float(np.ptp(peau[:, 1]) * 1000)
P, N, C = "https://pubmed.ncbi.nlm.nih.gov/", "https://www.ncbi.nlm.nih.gov/books/", "https://pmc.ncbi.nlm.nih.gov/articles/"
# nom, unité, valeur du modèle, plage publiée, ce que dit la source, lien ; None = pas de plage normale stricte
L = [
  ("Rapport fémur / taille", "%", axe("Femur\\.r") / taille * 100, 26.74 * .95, 26.74 * 1.05, "26,74 % en moyenne chez l'adulte", P + "1580352/"),
  ("Longueur du rein droit", "mm", axe("Kidney\\.r"), 80, 140, "112 mm en moyenne chez l'homme, 80 à 140 possibles", C + "PMC2813848/"),
  ("Longueur du rein gauche", "mm", axe("Kidney\\.l"), 80, 140, "115 mm en moyenne chez l'homme, 80 à 140 possibles", C + "PMC2813848/"),
  ("Volume du foie", "ml", volume("Liver"), 1710 * .7, 1710 * 1.3, "1 710 ml en moyenne chez l'homme", P + "15024516/"),
  ("Longueur de la rate", "mm", axe("Spleen"), 81, 132, "107 ± 13 mm", P + "36742195/"),
  ("Longueur du pancréas", "mm", chemin("Pancreas"), 120, 250, "120 à 150 mm, jusqu'à 250 selon les auteurs", N + "NBK543795/"),
  ("Longueur de la vésicule biliaire", "mm", diametre("Gallbladder"), 70, 100, "70 à 100 mm", N + "NBK459288/"),
  ("Longueur de la trachée", "mm", axe("Trachea"), 100, 130, "100 à 130 mm", N + "NBK448070/"),
  ("Longueur de l'œsophage", "mm", axe("Esophagus|Oesophagus"), 230, 250, "230 à 250 mm", N + "NBK482513/"),
  ("Longueur de l'uretère droit", "mm", chemin("Ureter\\.r"), 220, 300, "220 à 300 mm", N + "NBK532980/"),
  ("Volume de la thyroïde", "ml", volume("Thyroid gland"), 12, 18, "12 à 18 ml chez l'homme", C + "PMC3683194/"),
  ("Volume d'un testicule", "ml", volume("Testis\\.r"), 17 * .7, 17 * 1.3, "17 ml en moyenne", C + "PMC9828651/"),
  ("Volume de la prostate", "ml", volume("Prostate"), 20, 25, "20 à 25 ml", N + "NBK567721/"),
  ("Diamètre de l'œil", "mm", diametre("(Sclera|Cornea)\\.r"), 22, 24.8, "22 à 24,8 mm", P + "25431659/"),
  ("Diamètre de la cornée", "mm", axe("Cornea\\.r"), 10.8, 12.8, "11,8 mm, de 10,8 à 12,8", C + "PMC4877715/"),
]
metres = f"{taille / 1000:.2f}".replace(".", ","); f = lambda x: f"{x:.1f}".replace(".", ",") if x < 100 else f"{x:.0f}"
out = ["# Dimensions du modèle comparées à des valeurs publiées", "", f"Mesuré sur la géométrie complète par `scripts/validation/mesures.py`. Taille du corps, cheveux non compris : {metres} m.", "", "| Mesure | Modèle | Publié | Dans la plage | Source |", "|---|---|---|---|---|"]; hors = []
for n, u, v, a, b, dit, lien in L:
    ok = a <= v <= b; hors += [] if ok else [n]; out.append(f"| {n} | {f(v)} {u} | {dit} | {'oui' if ok else 'non'} | [lien]({lien}) |"); print(("  " if ok else "! ") + f"{n:36s}{f(v):>8s} {u:3s} ({dit})")
out += ["", f"{len(L) - len(hors)} mesures sur {len(L)} sont dans la plage." + (f" Hors plage : {', '.join(h[0].lower() + h[1:] for h in hors)}." if hors else ""), "", "Les plages sont celles des sources. Quand une source ne donne qu'une moyenne, la plage retenue est cette moyenne ± 30 % (volumes) ou ± 5 % (rapport fémur / taille) ; pour la rate, ± 2 écarts-types. La thyroïde, les testicules, la vésicule biliaire, la prostate et les yeux ont été ajustés pour entrer dans ces plages : pour eux, ce tableau montre le réglage, pas une confirmation indépendante. Un seul corps est montré : une personne réelle peut s'en écarter sans être malade."]
(R / "docs/MESURES.md").write_text("\n".join(out) + "\n"); print("taille", round(taille), "mm ;", len(hors), "hors plage")
