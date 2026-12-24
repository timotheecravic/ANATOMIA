"""Outils de volume : maillages <-> grilles de points, enveloppes lissées (surface nets)."""
import numpy as np
from scipy import ndimage as nd

def semer(v, t, h):
    """Points répartis sur la surface, espacés d'au plus h."""
    a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; L = np.maximum.reduce([np.linalg.norm(b - a, axis=1), np.linalg.norm(c - a, axis=1), np.linalg.norm(c - b, axis=1)]); n = np.minimum(np.ceil(L / h).astype(int), 60); out = [v]
    for k in np.unique(n[n > 1]):
        m = n == k; i, j = np.meshgrid(np.arange(k + 1), np.arange(k + 1), indexing="ij"); q = i + j <= k; x, y = i[q] / k, j[q] / k
        out.append((a[m][:, None] * (1 - x - y)[None, :, None] + b[m][:, None] * x[None, :, None] + c[m][:, None] * y[None, :, None]).reshape(-1, 3))
    return np.concatenate(out)

class Grille:
    def __init__(s, lo, hi, h): s.lo, s.h = np.asarray(lo, float), h; s.n = tuple(np.ceil((np.asarray(hi) - s.lo) / h).astype(int) + 1)
    def coque(s, *M):
        """Cellules touchées par la surface des maillages (v, t)."""
        G = np.zeros(s.n, bool)
        for v, t in M:
            i = np.round((semer(v, t, s.h * .7) - s.lo) / s.h).astype(int); i = i[((i >= 0) & (i < s.n)).all(1)]; G[tuple(i.T)] = True
        return G
    def plein(s, *M, trou=0):
        """Intérieur des maillages compris ; trou : largeur des ouvertures à boucher (en cellules)."""
        G = np.zeros(s.n, bool)
        for m in M:
            g = s.coque(m); G |= nd.binary_fill_holes(fermer(g, trou) if trou else g)
        return G
    def centres(s): return np.stack(np.meshgrid(*[s.lo[k] + s.h * np.arange(s.n[k]) for k in range(3)], indexing="ij"), -1)
    def maille(s, G, flou=1.0, iso=.5):
        F = nd.gaussian_filter(np.pad(G.astype(np.float32), 2), flou); v, t = filet(F, iso); return v * s.h + s.lo - 2 * s.h, t

def boule(r): i = np.arange(-int(r), int(r) + 1); x, y, z = np.meshgrid(i, i, i); return x * x + y * y + z * z <= r * r + .5
def grossir(G, r): return nd.distance_transform_edt(~G) <= r if G.any() else G
def maigrir(G, r): return nd.distance_transform_edt(np.pad(G, 1))[1:-1, 1:-1, 1:-1] > r
def fermer(G, r): p = int(np.ceil(r)) + 1; return maigrir(grossir(np.pad(G, p), r), r)[p:-p, p:-p, p:-p]
def ouvrir(G, r): return grossir(maigrir(G, r), r)
def principal(G, n=1):
    k, m = nd.label(G); 
    if m <= n: return G
    q = np.bincount(k.ravel()); q[0] = 0; return np.isin(k, np.argsort(-q)[:n])

def filet(F, iso):
    """Surface nets : un sommet par cellule traversée, un quadrilatère par arête traversée ; normales vers l'extérieur."""
    I = F > iso; n = F.shape; S = np.zeros((n[0] - 1, n[1] - 1, n[2] - 1, 3)); W = np.zeros(S.shape[:3])
    co = [(i, j, k) for i in (0, 1) for j in (0, 1) for k in (0, 1)]; c = lambda A, o: A[o[0]:n[0] - 1 + o[0], o[1]:n[1] - 1 + o[1], o[2]:n[2] - 1 + o[2]]
    for a in co:
        for ax in range(3):
            if a[ax]: continue
            b = tuple(1 if x == ax else a[x] for x in range(3)); x = c(I, a) != c(I, b); fa, fb = c(F, a), c(F, b); u = np.where(x, (iso - fa) / np.where(x, fb - fa, 1), 0)
            for d in range(3): S[..., d] += np.where(x, a[d] + (u if d == ax else 0), 0)
            W += x
    m = W > 0; ix = np.full(m.shape, -1); ix[m] = np.arange(m.sum()); V = np.argwhere(m) + S[m] / W[m][:, None]; T = []
    for ax in range(3):
        u, w = (ax + 1) % 3, (ax + 2) % 3; sl = [slice(1, n[d] - 1) for d in range(3)]; sl[ax] = slice(0, n[ax] - 1); sh = list(sl); sh[ax] = slice(1, n[ax]); A, B = I[tuple(sl)], I[tuple(sh)]; off = np.array([s.start for s in sl])
        for sens, k in ((1, np.argwhere(A & ~B)), (-1, np.argwhere(~A & B))):
            if not len(k): continue
            k = k + off; e = lambda du, dw: (lambda q: ix[q[:, 0], q[:, 1], q[:, 2]])(k - du * np.eye(3, dtype=int)[u] - dw * np.eye(3, dtype=int)[w]); q = np.stack([e(1, 1), e(0, 1), e(0, 0), e(1, 0)], 1); q = q[(q >= 0).all(1)]
            if sens < 0: q = q[:, ::-1]
            T += [q[:, [0, 1, 2]], q[:, [0, 2, 3]]]
    return V, np.concatenate(T)

def lisser(v, t, n=10, a=.5, b=-.53):
    """Lissage de Taubin : adoucit sans rétrécir."""
    from scipy.sparse import coo_matrix, diags
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); M = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(len(v), len(v))).tocsr(); M = ((M + M.T) > 0).astype(float); P = diags(1 / np.maximum(np.asarray(M.sum(1)).ravel(), 1)) @ M
    for _ in range(n):
        for k in (a, b): v = v + k * (P @ v - v)
    return v
