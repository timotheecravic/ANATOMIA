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

def bord_libre(v, t):
    """Contours ouverts d'un maillage soudé : listes ordonnées de points."""
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); q, i, c = np.unique(np.sort(e, 1), axis=0, return_index=True, return_counts=True); b = e[i[c == 1]]; suiv = {}
    for a, d in b: suiv.setdefault(int(a), []).append(int(d)); suiv.setdefault(int(d), []).append(int(a))
    vus, out = set(), []
    for a in list(suiv):
        if a in vus: continue
        l = [a]; vus.add(a)
        while True:
            n = [x for x in suiv[l[-1]] if x not in vus]
            if not n: break
            l.append(n[0]); vus.add(n[0])
        if len(l) > 20: out.append(v[l])
    return out
def cuspide(anneau, voisins, cibles, longueur):
    """Feuillet de valve atrioventriculaire absent du modèle : il occupe la part de l'anneau laissée libre par les feuillets existants,
    descend dans le ventricule et s'attache par des cordages aux sommets des muscles papillaires."""
    from scipy.spatial import cKDTree
    c = anneau.mean(0); _, V = np.linalg.eigh(np.cov((anneau - c).T)); n = V[:, 0]; n = n * np.sign((cibles.mean(0) - c) @ n); r = np.linalg.norm(anneau - c, axis=1).mean(); u = V[:, 2]; w = np.cross(n, u); th = np.arctan2((anneau - c) @ w, (anneau - c) @ u); libre = cKDTree(voisins).query(anneau)[0] > .0042
    o = np.argsort(th); th, libre, A = th[o], libre[o], anneau[o]; g = np.linspace(-np.pi, np.pi, 181)[:-1]; L = np.array([libre[np.argmin(np.abs((th - x + np.pi) % (2 * np.pi) - np.pi))] for x in g]); L2 = np.r_[L, L]; best, k = (0, 0), 0
    while k < 180:
        if L2[k]:
            j = k
            while j < k + 180 and L2[j]: j += 1
            best = max(best, (j - k, k)); k = j
        k += 1
    N, k0 = best; a0, a1 = -np.pi + 2 * np.pi * (k0 - 2) / 180, -np.pi + 2 * np.pi * (k0 + N + 1) / 180; print("cuspide reconstruite : arc", round(np.degrees(a1 - a0)), "° rayon", round(r * 1000, 1), "mm"); nu, ns = 46, 15; P = np.zeros((nu, ns, 3))
    for i, f in enumerate(np.linspace(0, 1, nu)):
        a = a0 + (a1 - a0) * f; d = (th - a + np.pi) % (2 * np.pi) - np.pi; m = np.argsort(np.abs(d))[:3]; b = A[m].mean(0); dedans = c - b; dedans -= n * (dedans @ n); dedans /= np.linalg.norm(dedans); h = longueur * (.32 + .68 * np.sin(np.pi * f) ** .7) * (1 + .05 * np.sin(f * np.pi * 7))
        for j, s in enumerate(np.linspace(0, 1, ns)): P[i, j] = b + n * h * (s * .86 + .06 * np.sin(np.pi * s)) + dedans * h * (.10 + .52 * s - .24 * s * s)
    N3 = np.cross(np.gradient(P, axis=0), np.gradient(P, axis=1)); N3 /= np.linalg.norm(N3, axis=2, keepdims=True) + 1e-12; e = .0005 * (1 - .35 * np.linspace(0, 1, ns))[None, :, None]; S = np.concatenate([(P + N3 * e).reshape(-1, 3), (P - N3 * e).reshape(-1, 3)]); T = []; q = nu * ns; id_ = lambda i, j: i * ns + j
    for i in range(nu - 1):
        for j in range(ns - 1): a, b, d, f = id_(i, j), id_(i + 1, j), id_(i + 1, j + 1), id_(i, j + 1); T += [[a, b, d], [a, d, f], [a + q, d + q, b + q], [a + q, f + q, d + q]]
    B = [id_(i, 0) for i in range(nu)] + [id_(nu - 1, j) for j in range(1, ns)] + [id_(i, ns - 1) for i in range(nu - 2, -1, -1)] + [id_(0, j) for j in range(ns - 2, 0, -1)]
    for a, b in zip(B, B[1:] + B[:1]): T += [[b, a, a + q], [b, a + q, b + q]]
    corps = [(S, np.array(T))]
    for i in range(3, nu - 2, 4):
        p = P[i, -2]; z = cibles[int(np.argmin(np.linalg.norm(cibles - p, axis=1) + (0 if len(cibles) < 2 else 0)))]; m = (p + z) / 2 + n * .001; corps.append(tube(spline(np.array([p, m, z + (p - z) * .04]), 12), .00034, 7))
    return merge(*corps)

def composantes(v, t):
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    return connected_components(coo_matrix((np.ones(len(t) * 2), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), shape=(len(v), len(v))), directed=False)[1]
def finesse(v, t):
    """Poids d'un triangle dans la lumière de ses sommets : 1, sauf pour les aiguilles presque sans surface, dont l'orientation n'a pas de sens."""
    a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; return np.clip(np.linalg.norm(np.cross(b - a, c - a), axis=1) * 2 * 3 ** .5 / (((b - a) ** 2).sum(1) + ((c - b) ** 2).sum(1) + ((a - c) ** 2).sum(1) + 1e-30) / .15, 1e-3, 1)
def deplier(v, t, m, seuil=-.5, tours=4):
    """Diagonales mal choisies : dans un quadrilatère concave, l'une des deux retourne un petit triangle (creux noir à l'écran). Quand l'autre redresse les deux moitiés, elle la remplace. Aucun sommet ne bouge."""
    t = t.copy(); total = 0; K = len(v) + 1
    def unit(q): n = np.cross(v[q[:, 1]] - v[q[:, 0]], v[q[:, 2]] - v[q[:, 0]]); a = np.linalg.norm(n, axis=1); return n / (a[:, None] + 1e-30), a
    for _ in range(tours):
        n, a = unit(t); e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); o = np.concatenate([t[:, 2], t[:, 0], t[:, 1]]); f = np.tile(np.arange(len(t)), 3)
        k = e.min(1) * K + e.max(1); q = np.argsort(k, kind="stable"); k = k[q]; d = np.nonzero(k[:-1] == k[1:])[0]; i, j = q[d], q[d + 1]
        ok = (m[f[i]] == m[f[j]]) & ((n[f[i]] * n[f[j]]).sum(1) < seuil) & (e[i, 0] == e[j, 1]) & (o[i] != o[j]) & (a[f[i]] > 0) & (a[f[j]] > 0); i, j = i[ok], j[ok]
        if not len(i): break
        A, B, C, D = e[i, 0], e[i, 1], o[i], o[j]; t1, t2 = np.stack([A, D, C], 1), np.stack([D, B, C], 1); (n1, a1), (n2, a2) = unit(t1), unit(t2); g = np.where((a[f[i]] > a[f[j]])[:, None], n[f[i]], n[f[j]])
        bon = ((n1 * n2).sum(1) > .5) & ((n1 * g).sum(1) > .3) & ((n2 * g).sum(1) > .3) & (np.minimum(a1, a2) > 0) & ~np.isin(np.minimum(C, D) * K + np.maximum(C, D), k); pris = set(); nb = 0
        for x in np.nonzero(bon)[0]:
            fi, fj = f[i[x]], f[j[x]]
            if fi in pris or fj in pris: continue
            pris |= {fi, fj}; t[fi], t[fj] = t1[x], t2[x]; nb += 1
        total += nb
        if not nb: break
    return t, total
