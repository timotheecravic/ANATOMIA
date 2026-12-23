"""Formes paramétriques originales : tubes, ellipsoïdes, oreille moyenne et interne (représentation pédagogique simplifiée)."""
import numpy as np

def _frames(P):
    T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None] + 1e-12
    a = np.eye(3)[np.argmin(np.abs(T[0]))]; n = np.cross(T[0], a); n /= np.linalg.norm(n); N = [n]
    for i in range(1, len(P)):
        n = N[-1] - T[i] * np.dot(N[-1], T[i]); N.append(n / (np.linalg.norm(n) + 1e-12))
    N = np.array(N); return T, N, np.cross(T, N)

def tube(P, r, k=14, flat=1.0, cap=True):
    P = np.asarray(P, float); r = np.broadcast_to(np.asarray(r, float), (len(P),)).copy()
    if cap:  # extrémités arrondies
        T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]
        a = np.linspace(0, np.pi / 2, 5)[:-1]
        P = np.concatenate([[P[0] - T[0] * r[0] * np.cos(x) for x in a], P, [P[-1] + T[-1] * r[-1] * np.cos(x) for x in a[::-1]]])
        r = np.concatenate([r[0] * np.sin(a) + 1e-6, r, r[-1] * np.sin(a[::-1]) + 1e-6])
    _, N, B = _frames(P); t = np.linspace(0, 2 * np.pi, k, endpoint=False)
    V = (P[:, None] + r[:, None, None] * (np.cos(t)[None, :, None] * N[:, None] + flat * np.sin(t)[None, :, None] * B[:, None])).reshape(-1, 3)
    i = np.arange(len(P) - 1)[:, None] * k; j = np.arange(k)[None]; q = (j + 1) % k
    a, b, c, d = (i + j).ravel(), (i + q).ravel(), (i + k + j).ravel(), (i + k + q).ravel()
    F = np.concatenate([np.stack([a, b, c], 1), np.stack([b, d, c], 1)])
    e = len(P) * k - k
    F = np.concatenate([F, [[0, x + 1, x] for x in range(1, k - 1)], [[e, e + x, e + x + 1] for x in range(1, k - 1)]])
    return V, F

def ellipsoide(c, r, R=np.eye(3), n=14):
    u = np.linspace(0, np.pi, n); P = np.stack([np.zeros(n), np.zeros(n), np.cos(u)], 1) * .9999
    V, F = tube(P, np.sin(u) + 1e-5, 2 * n, cap=False)
    return (V * np.asarray(r)) @ np.asarray(R).T + np.asarray(c), F

def merge(*L):
    V, F, k = [], [], 0
    for v, f in L: V.append(v); F.append(np.asarray(f) + k); k += len(v)
    return np.concatenate(V), np.concatenate(F)

def spline(P, n=40):
    from scipy.interpolate import CubicSpline
    P = np.asarray(P, float); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
    return CubicSpline(s, P)(np.linspace(0, s[-1], n))

def base(axe, ref=(0, 1, 0)):
    a = np.asarray(axe, float); a /= np.linalg.norm(a); u = np.cross(ref, a); u /= np.linalg.norm(u); return u, np.cross(a, u), a

def oreille_gauche():
    """Coordonnées en mètres, côté gauche (x > 0 = latéral). Dimensions moyennes adultes de la littérature."""
    mm = 1e-3; O = {}
    # membrane tympanique : cône peu profond, 9 mm, ombilic attiré vers l'intérieur
    u, v, a = base((.86, -.36, .36)); C = np.array([.0482, 1.5777, -.0045])
    rr = np.linspace(0, 1, 9); t = np.linspace(0, 2 * np.pi, 40, endpoint=False)
    def cone(d): return np.array([C + a * (d - 1.6 * mm * (1 - x) ** 1.4) + 4.6 * mm * x * (np.cos(q) * u + np.sin(q) * v * .92) for x in rr for q in t])
    A, B = cone(.05 * mm), cone(-.05 * mm); n = 40; F = []
    for i in range(8):
        for j in range(n):
            p, q, r, s = i*n+j, i*n+(j+1)%n, (i+1)*n+j, (i+1)*n+(j+1)%n; F += [[p, r, q], [q, r, s]]
    F = np.array(F); m = len(A); E = [[8*n+j, m+8*n+j, 8*n+(j+1)%n] for j in range(n)] + [[8*n+(j+1)%n, m+8*n+j, m+8*n+(j+1)%n] for j in range(n)]
    O["Tympanic membrane"] = (np.concatenate([A, B]), np.concatenate([F, F[:, ::-1] + m, np.array(E)]))
    umbo = C - a * 1.5 * mm
    # marteau
    tete = np.array([.0484, 1.5853, -.0040])
    O["Malleus"] = merge(tube(spline([umbo, umbo + [.0004, .0022, .0002], [.0482, 1.5822, -.0043], [.0480, 1.5838, -.0042], tete], 26), np.interp(np.linspace(0, 1, 26), [0, .5, .72, .82, 1], [.38, .5, .55, .6, 1.0]) * mm),
        ellipsoide(tete, np.array([1.15, 1.3, 1.25]) * mm), tube([[.0482, 1.5822, -.0043], [.0494, 1.5821, -.0040]], [.45 * mm, .22 * mm], 10))
    # enclume
    corps = np.array([.0482, 1.5850, -.0063])
    O["Incus"] = merge(ellipsoide(corps, np.array([1.0, 1.35, 1.3]) * mm), tube(spline([corps, [.0482, 1.5848, -.0080], [.0480, 1.5845, -.0096]], 12), np.linspace(1.0, .35, 12) * mm),
        tube(spline([corps, [.0478, 1.5830, -.0066], [.0470, 1.5810, -.0064], [.0463, 1.5801, -.0061]], 18), np.linspace(.95, .34, 18) * mm), ellipsoide([.0457, 1.57995, -.0060], np.array([.42, .38, .38]) * mm))
    # étrier
    h, pl = np.array([.0451, 1.5799, -.0059]), np.array([.0419, 1.5809, -.0046]); ax, haut = np.array([.12, 0, .99]), np.array([.28, .95, 0])
    pied = lambda k: spline([h, h * .72 + pl * .28 + ax * k * 1.0 * mm, h * .35 + pl * .65 + ax * k * 1.35 * mm, pl + ax * k * 1.2 * mm], 14)
    R = np.stack([np.cross(haut, ax), haut, ax], 1)
    O["Stapes"] = merge(ellipsoide(h, np.array([.5, .42, .5]) * mm), tube(pied(1), .24 * mm, 10), tube(pied(-1), .27 * mm, 10), ellipsoide(pl, np.array([.18, .72, 1.5]) * mm, R))
    # cochlée : 2,6 tours, axe vers l'avant et le dehors
    u, v, a = base((.55, -.2, .81)); C = np.array([.0386, 1.5796, -.0006]); s = np.linspace(0, 1, 150); th = s * 2.6 * 2 * np.pi
    rad = (3.9 * (1 - s) ** 1.05 + .55) * mm; H = 4.3 * mm * s ** 1.15
    P = C + (rad * np.cos(th))[:, None] * u + (rad * np.sin(th))[:, None] * v + H[:, None] * a
    O["Cochlea"] = tube(P, np.linspace(1.15, .5, 150) * mm, 16)
    # vestibule et canaux semi-circulaires
    ves = np.array([.0394, 1.5818, -.0056]); O["Vestibule"] = merge(ellipsoide(ves, np.array([1.7, 2.3, 2.1]) * mm), ellipsoide(ves + [-.0005, -.0014, .0018], np.array([1.4, 1.4, 1.4]) * mm))
    def canal(c, e1, e2, r, a0, a1, amp):
        e1, e2 = [np.asarray(x, float) / np.linalg.norm(x) for x in (e1, e2)]; q = np.linspace(a0, a1, 46)
        arc = np.asarray(c) + r * (np.cos(q)[:, None] * e1 + np.sin(q)[:, None] * e2)
        P = np.concatenate([[ves + (arc[0] - ves) * .35], arc, [ves + (arc[-1] - ves) * .35]]); w = np.full(len(P), .5)
        x = np.arange(len(P)); w += .55 * np.exp(-((x - (4 if amp == 0 else len(P) - 5)) / 2.6) ** 2)
        return tube(spline(P, 70), np.interp(np.linspace(0, 1, 70), np.linspace(0, 1, len(P)), w) * mm, 12)
    d2r = np.pi / 180
    O["Anterior semicircular canal"] = canal([.0396, 1.5866, -.0046], (.70, 0, .71), (0, 1, 0), 3.1 * mm, -40 * d2r, 212 * d2r, 0)
    O["Posterior semicircular canal"] = canal([.0398, 1.5836, -.0098], (-.62, .1, .75), (.1, 1, -.1), 3.1 * mm, 60 * d2r, 330 * d2r, 1)
    O["Lateral semicircular canal"] = canal([.0420, 1.5828, -.0074], (.5, .1, .86), (.86, -.18, -.5), 2.5 * mm, -45 * d2r, 205 * d2r, 0)
    return O
