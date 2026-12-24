"""Champs de distance des grands os, lus par le shader pour repousser les muscles et les tendons hors des os.
python obstacles.py : collisions … obst.brut 5 -> sources/work/rig/obstacles.bin (mesure) et public/models/rig/obstacles.bin + table « o » de squelette.json (affichage).
Côté gauche : le même champ, lu en miroir."""
import sys
from squelette import *
sys.path.insert(0, str(ROOT / "scripts/optimization"))
from compact import couches, ecrire
O = "bassin femur tibia patella talus pied scapula clavicule humerus ulna radius rangee carpe".split() + [f"mc{i}" for i in range(1, 6)] + [f"ph{i}{k}" for i in range(1, 6) for k in (1, 2, 3)] + ["sternum"] + [f"cote{i}" for i in range(1, 11)]; BAS, HAUT = -.020, .012
segs = json.load(open(OUT / "squelette.json"))["ordre"]; b = (OUT / "obst.brut").read_bytes(); p = 0; G = {}
for s in segs:
    n = np.frombuffer(b, np.int32, 4, p)[:3]; o = np.frombuffer(b, np.float32, 3, p + 16); p += 28; k = int(n.prod()); G[s] = (o.copy(), np.frombuffer(b, np.float32, k, p).reshape(n[::-1]) if k else None); p += 4 * k
Q = {}
for s in segs:
    r = s[:-2] if s[-2:] in ("-r", "-l") else s
    if r not in O or s.endswith("-l"): continue
    o, d = G[s]; q = np.clip(np.round((np.clip(d, BAS, HAUT) - BAS) / (HAUT - BAS) * 255), 0, 255).astype(np.uint8); u = np.argwhere(q < 255); lo = np.maximum(0, u.min(0) - 1); hi = np.minimum(np.array(q.shape), u.max(0) + 2); q = q[lo[0]:hi[0], lo[1]:hi[1], lo[2]:hi[2]]; Q[s] = (o + lo[::-1] * .003, q)
ecart = {s: float(np.percentile(np.abs(np.where((g := G[s[:-2] + "-l"][1][:, :, ::-1]) < .01, g, .01)[tuple(slice(0, min(a, b)) for a, b in zip(g.shape, G[s][1].shape))] - np.minimum(G[s][1], .01)[tuple(slice(0, min(a, b)) for a, b in zip(g.shape, G[s][1].shape))]), 99)) for s in Q if s.endswith("-r")} if "--miroir" in sys.argv else {}
if ecart: print("écart gauche/droite (mm, 99e centile) :", {k: round(v * 1000, 1) for k, v in ecart.items()})
with open(OUT / "obstacles.bin", "wb") as f:
    for s in segs:
        m = s.endswith("-l"); r = s[:-2] + "-r" if m else s
        if r not in Q: f.write(np.zeros(4, np.int32).tobytes() + np.zeros(3, np.float32).tobytes()); continue
        o, q = Q[r]; f.write(np.array([*q.shape[::-1], int(m)], np.int32).tobytes() + o.astype(np.float32).tobytes() + (q / 255 * (HAUT - BAS) + BAS).astype(np.float32).tobytes())
# rangement en étagères dans une seule texture 3D (largeur 128, profondeur 128)
L = 128; T = {}; x = y = z = eh = ez = 0
for s in sorted(Q, key=lambda s: -Q[s][1].shape[1]):
    dz, dy, dx = Q[s][1].shape
    if x + dx > L: x = 0; y += ez; ez = 0
    if y + dz > L: x = y = 0; z += eh; eh = 0; ez = 0
    T[s] = (x, y, z); x += dx; ez = max(ez, dz); eh = max(eh, dy)
H = z + eh; tex = np.full((H, L, L), 255, np.uint8)  # axes : hauteur du corps en couches, pour des blocs allongés
for s, (x, y, z) in T.items(): q = Q[s][1].transpose(1, 0, 2); tex[z:z + q.shape[0], y:y + q.shape[1], x:x + q.shape[2]] = q
# différences le long de x : se compresse mieux
poids_ = ecrire(ROOT / "public/models/rig/obstacles.bin", couches(tex)); d = json.load(open(ROOT / "public/data/squelette.json")); d["o"] = dict(n=[L, L, H], s={s: [*np.round(Q[s][0], 5).tolist(), *Q[s][1].shape[::-1], *T[s]] for s in Q}); json.dump(d, open(ROOT / "public/data/squelette.json", "w"), separators=(",", ":"))
print("obstacles", tex.shape, tex.size // 1024, "Ko,", poids_ // 1024, "Ko compressé ;", {s: Q[s][1].shape for s in Q})
if "--sommets" in sys.argv: # places libres des quatre indices : les os que le sommet doit éviter (collisions … eviter.u8 6)
    E = np.fromfile(OUT / "eviter.u8", np.uint8).reshape(-1, 4); Z = dict(np.load(OUT / "poids.npz")); nb = 0
    for k, z in Z.items():
        l = LOD[CAT["structures"][int(k)]["i"]]; e = E[l["v0"]:l["v0"] + l["vn"]]; w = np.c_[z[:, 4:7], 255 - z[:, 4:7].astype(int).sum(1)]; z = z.copy()
        # quatre poids déjà pris alors qu'un os est à éviter : le plus faible cède sa place
        for j in range(2):
            m = (e[:, j] != 255) & ~((z[:, :4] == e[:, j:j + 1]) & (w > 0)).any(1) & (w > 0).all(1) & (w[:, 3] < 64); w[m, 0] += w[m, 3]; w[m, 3] = 0
        z[:, 4:7] = w[:, :3]
        for c in range(1, 4):
            libre = w[:, c] <= 0; z[libre, c] = z[libre, 0]
        for c in range(1, 4):
            libre = w[:, c] <= 0
            for j in range(4): m = libre & (e[:, j] != 255) & ~(z[:, :4] == e[:, j:j + 1]).any(1); z[m, c] = e[m, j]; libre &= ~m; nb += int(m.sum())
        Z[k] = z
    np.savez(OUT / "poids.npz", **Z); print("sommets protégés :", nb)
