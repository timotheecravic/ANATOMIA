"""Trajectoire de la rotule : elle glisse sur le fémur sans y entrer, son ligament garde sa longueur, elle évite le tibia.
Table (flexion du genou -> rotation et déplacement) écrite dans scripts/rig/rotule.json, reprise par squelette.py."""
from ajuster_epaule import *
K = np.array(J["tibia-r"]["c"], float); a = u(J["tibia-r"]["flex"]); l = J["patella-r"]; T, B, c = (np.array(l[k], float) for k in ("tuberosite", "apex", "c")); L = np.linalg.norm(B - T); P = V["patella-r"][::2]; e2 = u(np.cross(a, [0, 1, 0])); e1 = np.cross(e2, a)
lis = lambda x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, x))); dF0, dT0 = dist("femur-r", P), dist("tibia-r", P); g0 = np.sort(dF0)[:20].mean(); Tv = V["tibia-r"]; Tv = Tv[Tv[:, 1] > .4][::3]; Fv = V["femur-r"]; Fv = Fv[Fv[:, 1] < .56][::3]; f0, t0 = dist("patella-r", Fv), dist("patella-r", Tv)
def etat(g, x):
    R = rot(a, x[0]); d = e1 * x[1] + e2 * x[2] + a * x[3]; RG = rot(a, g) @ rot(Y, 14 * lis(g / 60)); p = (P - c) @ R.T + c + d; inv = lambda q: (q - c - d) @ R + c
    pen = lambda d0, d1: np.maximum(0, np.minimum(d0, .0004) - d1) * 1e3; F = dist("femur-r", p); lig = np.linalg.norm(c + d + R @ (B - c) - (K + RG @ (T - K))) - L
    return lig * 1e3, np.r_[pen(dF0, F), pen(f0, dist("patella-r", inv(Fv)))], np.r_[pen(dT0, dist("tibia-r", (p - K) @ RG + K)), pen(t0, dist("patella-r", inv((Tv - K) @ RG.T + K)))], (np.sort(F)[:20].mean() - g0) * 1e3
def but(g, x, av): li, f, t, e = etat(g, x); return 6 * li ** 2 + (f ** 2).sum() * .6 + (t ** 2).sum() * .6 + 5 * e ** 2 + .12 * (x[0] - .72 * g) ** 2 + .3 * (x[3] * 1e3) ** 2 + 1e-3 * ((x[0] - av[0]) ** 2)
if __name__ == "__main__":
    x = np.zeros(4); tab = [[0, 0, 0, 0, 0]]; ech = np.array([4, .003, .003, .001])
    for g in range(6, 157, 6):
        ini = [x + [4, -.002, -.001, 0]] + [x + [d, -.003, dz, 0] for d in (0, 7) for dz in (-.004, 0)]; res = [(i, minimize(lambda z: but(g, i + z * ech, x), np.zeros(4), method="Nelder-Mead", options=dict(maxiter=400, xatol=.01, fatol=.01))) for i in ini]; i, r = min(res, key=lambda q: q[1].fun); x = i + r.x * ech; li, f, t, e = etat(g, x); tab.append([g, *x])
        if g % 12 == 0: print(f"{g:4d}°  rotation {x[0]:5.1f}°  ligament {li:+.1f} mm  fémur {f.max():.1f}  tibia {t.max():.1f}  écart {e:+.1f}")
    X = np.array(tab); w = np.array([.25, .5, .25])
    for _ in range(2): X[1:-1, 1:] = X[:-2, 1:] * .25 + X[1:-1, 1:] * .5 + X[2:, 1:] * .25
    out = [[int(r[0]), round(r[1], 2), *[round(float(v), 5) for v in e1 * r[2] + e2 * r[3] + a * r[4]]] for r in X]; json.dump(out, open(Path(__file__).parent / "rotule.json", "w")); print("lissée :", [round(max(etat(r[0], r[1:])[1].max(), etat(r[0], r[1:])[2].max()), 1) for r in X], [round(etat(r[0], r[1:])[0], 1) for r in X])
