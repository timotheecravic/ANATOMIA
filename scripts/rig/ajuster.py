"""Ajuste centres et axes des articulations : les os roulent l'un sur l'autre sans se traverser ni s'écarter.
Écrit scripts/rig/ajustements.json, repris par squelette.py. (champs de distance : collisions ... sdf.bin 3)"""
import os; os.environ["SANS_AJUSTEMENT"] = "1"
from squelette import *
from pathlib import Path
from scipy.optimize import minimize
D = json.load(open(OUT / "squelette.json")); ORD = D["ordre"]; G = {}; b = open(OUT / "sdf.bin", "rb"); PAS = .002
for k in ORD:
    n = np.frombuffer(b.read(16), np.int32); o = np.frombuffer(b.read(12), np.float32); m = int(n[0]) * int(n[1]) * int(n[2]); g = np.frombuffer(b.read(4 * m), np.float32)
    if m: G[k] = (o.astype(float), g.reshape(n[2], n[1], n[0]))
def dist(k, p):
    o, g = G[k]; q = (p - o) / PAS; ok = (q >= 0).all(1) & (q[:, 0] < g.shape[2] - 1.01) & (q[:, 1] < g.shape[1] - 1.01) & (q[:, 2] < g.shape[0] - 1.01); r = np.full(len(p), .014); q = q[ok]; i = q.astype(int); f = q - i; v = 0
    for a in (0, 1):
        for c in (0, 1):
            for e in (0, 1): v = v + g[i[:, 2] + e, i[:, 1] + c, i[:, 0] + a] * (f[:, 0] if a else 1 - f[:, 0]) * (f[:, 1] if c else 1 - f[:, 1]) * (f[:, 2] if e else 1 - f[:, 2])
    r[ok] = v; return r
def tourne(p, c, a, deg):
    t = np.radians(deg); a = u(a); q = p - c; return c + q * np.cos(t) + np.cross(a, q) * np.sin(t) + np.outer(q @ a, a) * (1 - np.cos(t))
def cout(enf, par, angles, c, a, detail=False):
    """Pénétration ajoutée (mm) et variation de l'interligne sur toute la plage d'angles."""
    pe, pp = V[enf][::2], V[par][::2]; d0 = dist(par, pe); e0 = dist(enf, pp); joint = d0 < d0.min() + .003; tot, pire = 0, 0
    for x in angles:
        d = dist(par, tourne(pe, c, a, x)); e = dist(enf, tourne(pp, c, a, -x)); k = np.maximum(0, np.minimum(d0, .0003) - d); l = np.maximum(0, np.minimum(e0, .0003) - e); pire = max(pire, k.max(), l.max()); tot += (k ** 2).sum() * 1e6 + (l ** 2).sum() * 1e6 + 25 * ((np.sort(d)[:12].mean() - np.sort(d0)[:12].mean()) * 1e3) ** 2
    return (tot, pire * 1000) if detail else tot
def ajuster(enf, par, champ, angles, borne=.012, inc=20):
    c0, a0 = np.array(J[enf]["c"], float), u(J[enf][champ]); e1 = u(np.cross(a0, [0, 1, .1])); e2 = np.cross(a0, e1)
    def dec(x): return c0 + (e1 * x[0] + e2 * x[1]) * .004, u(a0 + (e1 * x[2] + e2 * x[3]) * np.tan(np.radians(5)))
    f = lambda x: cout(enf, par, angles, *dec(x)) + 8 * max(0, np.hypot(*x[:2]) * .004 / borne - 1) ** 2 * 100 + 2 * max(0, np.hypot(*x[2:]) * 5 / inc - 1) ** 2 * 100 + .3 * (x ** 2).sum()
    avant = cout(enf, par, angles, c0, a0, True); r = min((minimize(f, x0, method="Nelder-Mead", options=dict(maxiter=260, xatol=.01, fatol=.05)) for x0 in (np.zeros(4), np.array([1., 0, 0, 0]), np.array([-1., 0, 0, 0]), np.array([0, 1., 0, 0]), np.array([0, -1., 0, 0]))), key=lambda r: r.fun); c, a = dec(r.x); ap = cout(enf, par, angles, c, a, True)
    print(f"{enf:12s} {champ:5s} pire {avant[1]:5.1f} -> {ap[1]:4.1f} mm ; décalage {np.linalg.norm(c - c0) * 1000:4.1f} mm, axe {np.degrees(np.arccos(min(1, a @ a0))):4.1f}°"); return c, a
if __name__ == "__main__":
    from concurrent.futures import ProcessPoolExecutor
    L = [("talus-r", "tibia-r", "flex", (-38, -18, 10, 18, 26), .016), ("pied-r", "talus-r", "axe", (-15, -8, 10, 20, 28), .016), ("rangee-r", "radius-r", "flex", (-52, -34, -16, 16, 32, 46), .014, .3), ("carpe-r", "rangee-r", "flex", (-34, -22, -11, 11, 22, 32), .014, .3), ("mc1-r", "carpe-r", "flex", (-10, 5, 12)), ("radius-r", "ulna-r", "axe", (-40, -80, -120, -160)), ("ulna-r", "humerus-r", "flex", (30, 60, 90, 118))]
    for i in range(1, 6):
        L += [(f"ort{i}1-r", "pied-r", "flex", (-58, -30, 20, 38)), (f"ort{i}2-r", f"ort{i}1-r", "flex", (-8, 15, 35))]
        for k in range(1, 3 if i == 1 else 4): L.append((f"ph{i}{k}-r", (f"mc{i}" if k == 1 else f"ph{i}{k - 1}") + "-r", "flex", (-8, 20, 45, 75) if i > 1 else (15, 30, 50)))
    R = {}
    with ProcessPoolExecutor(9) as ex:
        for l, (c, a) in zip(L, ex.map(ajuster, *zip(*[(*x, .012, 20)[:6] if len(x) != 5 else (*x, 20) for x in L]))): R[l[0]] = {"c": [round(float(x), 5) for x in c], l[2]: [round(float(x), 5) for x in a]}
    json.dump(R, open(Path(__file__).parent / "ajustements.json", "w"), indent=0)
