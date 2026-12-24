"""Anatomie absente du modèle d'origine, construite à partir de ses propres repères : cartilages articulaires, graisse sous-cutanée, cavités, péricarde, péritoine,
bronchioles, dents de sagesse, faisceaux du plexus brachial, tronc vagal antérieur, papilles de la langue. Tout est signalé « construit » dans l'application."""
import re, time
import numpy as np
from scipy.spatial import cKDTree
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
import formes, volumes as X
mm = 1e-3

def normales(v, t):
    n = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); N = np.zeros_like(v)
    for i in range(3): np.add.at(N, t[:, i], n)
    return N / (np.linalg.norm(N, axis=1)[:, None] + 1e-20)
def reduire(v, t):
    u, i = np.unique(t, return_inverse=True); return v[u], i.reshape(-1, 3)
def couper_champ(v, t, s):
    """Garde la partie s >= 0 ; les triangles à cheval sont redécoupés le long de s = 0."""
    I = s[t] >= 0; T = [t[I.all(1)]]; nv = len(v); extra, cache, tri = [], {}, []
    for q in np.nonzero(I.any(1) & ~I.all(1))[0]:
        poly = []
        for a, b in ((0, 1), (1, 2), (2, 0)):
            i, j = int(t[q, a]), int(t[q, b])
            if s[i] >= 0: poly.append(i)
            if (s[i] >= 0) != (s[j] >= 0):
                e = (min(i, j), max(i, j))
                if e not in cache: x = s[e[0]] / (s[e[0]] - s[e[1]]); cache[e] = nv + len(extra); extra.append(v[e[0]] * (1 - x) + v[e[1]] * x)
                poly.append(cache[e])
        tri += [[poly[0], poly[x], poly[x + 1]] for x in range(1, len(poly) - 1)]
    if extra: v = np.concatenate([v, extra])
    if tri: T.append(np.array(tri))
    return reduire(v, np.concatenate(T).astype(np.int64))
def lisse_champ(v, t, s, n):
    from scipy.sparse import coo_matrix, diags
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); M = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(len(v), len(v))).tocsr(); M = M + M.T; D = diags(1 / np.maximum(np.asarray(M.sum(1)).ravel(), 1)) @ M
    for _ in range(n): s = .5 * s + .5 * (D @ s)
    return s
def bords(t):
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); _, i, c = np.unique(np.sort(e, 1), axis=0, return_index=True, return_counts=True); return e[i[c == 1]]
def coque(v, t, ep, dessous):
    """Volume mince posé sur la surface (v, t) : épaisseur ep vers l'extérieur, profondeur « dessous » vers l'intérieur."""
    n = normales(v, t); m = len(v); b = bords(t); A = v + n * np.asarray(ep)[:, None]; B = v - n * np.asarray(dessous)[:, None]
    return np.concatenate([A, B]), np.concatenate([t, t[:, ::-1] + m, np.stack([b[:, 0], b[:, 0] + m, b[:, 1]], 1), np.stack([b[:, 1], b[:, 0] + m, b[:, 1] + m], 1)])

# --- cartilages articulaires : surfaces marquées « cartilage » sur les os du modèle, épaissies aux valeurs mesurées en IRM
# os, filtre sur le centre (x en valeur absolue), nom, épaisseur maximale en mm
CARTILAGES = [("Femur", lambda c: c[1] > .7, "Articular cartilage of head of femur", 1.7), ("Femur", lambda c: c[1] < .7, "Articular cartilage of distal femur", 2.3), ("Hip bone", lambda c: c[1] < .9 and c[2] < .03, "Articular cartilage of acetabulum", 1.6), ("Tibia", lambda c: c[1] > .415, "Articular cartilage of tibial plateau", 2.5), ("Tibia", lambda c: c[1] < .2, "Articular cartilage of distal tibia", 1.2), ("Patella", None, "Articular cartilage of patella", 3.2),
    ("Humerus", lambda c: c[1] > 1.3, "Articular cartilage of head of humerus", 1.4), ("Humerus", lambda c: c[1] < 1.3, "Articular cartilage of distal humerus", 1.2), ("Scapula", lambda c: c[1] < 1.4, "Articular cartilage of glenoid cavity", 1.9), ("Radius", None, "Articular cartilage of radius", 1.0), ("Ulna", None, "Articular cartilage of ulna", 1.1), ("Talus", None, "Articular cartilage of talus", 1.2), ("Calcaneus", None, "Articular cartilage of calcaneus", 1.1), ("Mandible", None, "Articular cartilage of mandibular condyle", .5)]
CARPE = "Scaphoid|Lunate|Triquetrum|Pisiform|Trapezium|Trapezoid|Capitate|Hamate"; TARSE = "Navicular|Cuboid|cuneiform|Sesamoid bones of foot"
def cartilages(P, by, ajouter):
    O = [p for p in P if p["kind"] == "s" and p["sec"] == "Cartilage"]; pts = [p["v"] for p in O]; n0 = np.cumsum([0] + [len(x) for x in pts]); arbre = cKDTree(np.concatenate(pts)); lots = {}
    for i, p in enumerate(O):
        base, cote = re.sub(r"\.[lr]$", "", p["name"]), (p["name"][-2:] if p["name"][-2:] in (".l", ".r") else ""); v, t = p["v"], p["t"]; s = np.bincount(t.ravel(), np.repeat(p["m"], 3), len(v)) / np.maximum(np.bincount(t.ravel(), minlength=len(v)), 1); s = lisse_champ(v, t, s, 2) - .5
        if not (s > 0).any(): continue
        cv, ct = couper_champ(v, t, s); k = formes.composantes(cv, ct); kt = k[ct[:, 0]]; ar = np.linalg.norm(np.cross(cv[ct[:, 1]] - cv[ct[:, 0]], cv[ct[:, 2]] - cv[ct[:, 0]]), axis=1) / 2
        for c in np.unique(kt):
            if ar[kt == c].sum() < 1.2e-5: continue
            q, f = reduire(cv, ct[kt == c]); ce = q[f].reshape(-1, 3).mean(0); nom = None
            for b, cond, n, e in CARTILAGES:
                if b == base and (cond is None or cond([abs(ce[0]), ce[1], ce[2]])): nom, ep = n + (cote or ".m"), e; break
            if nom and nom.endswith(".m"): nom = nom[:-2]
            if nom is None:
                if re.search("of hand|metacarpal|" + CARPE, base): nom, ep = "Articular cartilages of hand" + cote, .7
                elif re.search("of foot|metatarsal|" + TARSE, base): nom, ep = "Articular cartilages of foot" + cote, .9
                elif base == "Fibula" and ce[1] < .2: nom, ep = "Articular cartilage of distal tibia" + cote, 1.0
                elif re.match("Vertebra|Atlas|Axis|Sacrum", base):
                    disque = abs(ce[0]) < .006 and ar[kt == c].sum() > 2.5e-4; nom, ep = ("Cartilaginous endplates of vertebrae", .8) if disque else ("Articular cartilages of zygapophysial joints", .9)
                    if base == "Sacrum" and (abs(ce[0]) > .04 or ce[1] < .9): continue
                    if not disque and abs(ce[0]) > .0265 and "Vertebra T" in base: continue # facettes costales
            if nom is None: continue
            N = normales(q, f); pos = q + N * .15 * mm; d, j = arbre.query(pos, k=24, distance_upper_bound=.012); aut = np.isfinite(d) & ((j < n0[i]) | (j >= n0[i + 1])); jj = np.where(aut, j, 0); w = arbre.data[jj] - q[:, None]; h = (w * N[:, None]).sum(2); lat = np.linalg.norm(w - h[..., None] * N[:, None], axis=2)
            jeu = np.where(aut & (h > 0) & (lat < 2.2 * mm + h * .5), h, .02).min(1); jeu = lisse_champ(q, f, jeu, 3); bd = np.unique(bords(f)); db = cKDTree(q[bd]).query(q)[0] if len(bd) else np.full(len(q), 1.); g = np.clip(db / (1.6 * ep * mm), 0, 1); g = g * (2 - g); e = np.clip(np.minimum(ep * mm, jeu * .47), .22 * mm, None) * g + .05 * mm
            lots.setdefault(nom, []).append(coque(q, f, e, np.full(len(q), .12 * mm)) + (p["name"], ep))
    for nom, L in lots.items():
        v, t = formes.merge(*[x[:2] for x in L]); cote = nom[-2:] if nom[-2:] in (".l", ".r") else ""; os_ = L[0][2]; plus = re.search("hand|foot|vertebrae|zygap", nom)
        ajouter(nom, v, t, chain=([] if plus else [os_]) + ["Articular cartilages.g", "Joints.g"], prim="Cartilage", derive="construit")
    print("cartilages :", len(lots), "pièces")

# --- graisse sous-cutanée (hypoderme) : entre la face profonde de la peau et les fascias ou les muscles
ZONES = [("Subcutaneous tissue of head and neck", 5, "Head|neck|face|cranial|auricle|Cervical"), ("Subcutaneous tissue of upper limb", 6, "upper limb"), ("Subcutaneous tissue of lower limb", 11, "lower limb"), ("Subcutaneous tissue of trunk", 16, "")]
FINE = {"Palm": 3, "Dorsum of hand": 1.6, "Dorsum of foot": 1.8, "eyelid|Orbital|auric|Auric|elix|ragus|onch|Scapha|scaphae|fossae|ossa antihel|Triangular fossa|Lobule|Nasal|Nail|Perionyx|Oral|Philtrum|lip|mouth|Labial|labial": .0, "Frontal|Parietal|Occipital|Temporal region": 3, "Presternal": 6, "Anterior region of leg|malleol": 4, "Gluteal": 24, "Sole|Heel|Plantar": 9, "Epigastric|Umbilical|Hypogastric|Lateral region of abdomen|Inguinal": 20, "forearm|wrist|elbow|digits|fingers": 4, "Urogenital|Anal|Umbilicus": 0}
def faces_externes(P):
    """Sur quelques régions du modèle, une partie de la face profonde de la peau était marquée comme face externe : on la reconnaît à sa normale tournée vers le muscle."""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    prof = cKDTree(np.concatenate([X.semer(p["v"], p["t"], 3 * mm) for p in P if p["kind"] == "s" and p["chain"][-1] in ("Muscular system.g", "Skeletal system.g")])); fait = []
    for p in P:
        if p["kind"] != "s" or "Regions of human body.g" not in p["chain"] or p["sec"] != "Skin-in" or re.search("Head|face|auricle|cranial|digit|Urogenital", p["name"] + " " + " ".join(p["chain"][:-1]), re.I): continue
        r = np.round(p["v"] / 2e-6).astype(np.int64); inv = np.unique(r, axis=0, return_inverse=True)[1].ravel(); t = p["t"]; nt = len(t); N = np.cross(p["v"][t[:, 1]] - p["v"][t[:, 0]], p["v"][t[:, 2]] - p["v"][t[:, 0]]); ar = np.linalg.norm(N, axis=1); N /= ar[:, None] + 1e-20; e = np.sort(inv[np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]])], 1); f = np.tile(np.arange(nt), 3); o = np.lexsort(e.T); e, f = e[o], f[o]; j = np.nonzero((e[1:] == e[:-1]).all(1))[0]; a, b = f[j], f[j + 1]; ok = (N[a] * N[b]).sum(1) > .5; k = connected_components(coo_matrix((np.ones(ok.sum()), (a[ok], b[ok])), shape=(nt, nt)), directed=False)[1]
        c = p["v"][t].mean(1); vol = np.einsum("ij,ij->i", c - p["v"].mean(0), N * ar[:, None]).sum(); g = N * (1 if vol > 0 else -1); d = prof.query(c + g * 2 * mm)[0] - prof.query(c - g * 2 * mm)[0]; vote = np.bincount(k, d * ar) / (np.bincount(k, ar) + 1e-20); faux = (p["m"] == 0) & (vote[k] < -.8 * mm)
        if (ar * faux).sum() > .08 * (ar * (p["m"] == 0)).sum(): fait.append((p["name"], int(faux.sum()))); p["m"] = np.where(faux, 1, p["m"]).astype(np.uint8)
    print("   faces de peau reclassées :", fait)
def enveloppe(P):
    """Surface de la peau d'un seul tenant (face externe des régions, soudées bord à bord), zone et épaisseur de graisse en chaque triangle."""
    V, T, E, Z, n = [], [], [], [], 0
    for p in P:
        if p["kind"] != "s" or "Regions of human body.g" not in p["chain"] or p["sec"] != "Skin-in": continue
        nom = re.sub(r"\.[lr]$", "", p["name"]); f = p["m"] == 0
        if f.sum() < 4 or re.search("Nail|Hair|lashes|brow", nom): continue
        v, t = reduire(p["v"], p["t"][f]); q = p["v"][np.unique(p["t"][~f])]; dd, jj = cKDTree(q).query(v); sens = -np.sign(np.median((normales(v, t) * (q[jj] - v)).sum(1)[dd > 1 * mm])) if (dd > 1 * mm).any() else 1 # la face profonde est du côté opposé à la normale
        fin = next((x for k, x in FINE.items() if re.search(k, nom)), None); c = " ".join(p["chain"]); z = next(i for i, z in enumerate(ZONES) if re.search(z[2], c, re.I) or z[2] == ""); cote = p["name"][-1] if "limb" in ZONES[z][0] else ""
        V.append(v); T.append((t if sens > 0 else t[:, ::-1]) + n); E.append(np.full(len(t), (fin if fin is not None else ZONES[z][1]) * mm)); Z += [(z, cote)] * len(t); n += len(v)
    v, t, e = np.concatenate(V), np.concatenate(T), np.concatenate(E); r = np.round(v / 4e-5).astype(np.int64); _, u, inv = np.unique(r, axis=0, return_index=True, return_inverse=True); v = v[u]; t = inv.ravel()[t]; ok = (t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2]); return v, t[ok], e[ok], [z for z, k in zip(Z, ok) if k]
def etiquettes(P, plis=False):
    """Faces externes de la peau : dans quelques régions (oreille, cheville, avant-bras…), la source range aussi la tranche ou la face interne avec l'extérieur, d'où des arêtes en relief.
    Une vraie face externe prolonge celle de la région voisine le long de leur bord commun ; une tranche la coupe à angle droit. Chaque région est découpée le long de ces bords, puis chaque morceau est jugé.
    `plis` : second passage, réservé aux régions où un bord commun porte encore deux de leurs faces ; elles sont aussi découpées à leurs arêtes vives."""
    L = [p for p in P if p["kind"] == "s" and "Regions of human body.g" in p["chain"] and p["sec"] == "Skin-in" and not re.search("Nail|Hair|lashes", p["name"]) and (p["m"] == 0).sum() > 3]
    F = [np.nonzero(p["m"] == 0)[0] for p in L]; X = np.concatenate([p["v"] for p in L]); o = np.cumsum([0] + [len(p["v"]) for p in L]); r = np.repeat(np.arange(len(L)), np.diff(o)); pa = cKDTree(X).query_pairs(.3 * mm, output_type="ndarray"); pa = pa[r[pa[:, 0]] != r[pa[:, 1]]]
    g = connected_components(coo_matrix((np.ones(len(pa)), (pa[:, 0], pa[:, 1])), shape=(len(X),) * 2), directed=False)[1].astype(np.int64); T = np.concatenate([p["t"][f] + o[i] for i, (p, f) in enumerate(zip(L, F))]); R = np.repeat(np.arange(len(L)), [len(f) for f in F])
    n = np.cross(X[T[:, 1]] - X[T[:, 0]], X[T[:, 2]] - X[T[:, 0]]); A = np.linalg.norm(n, axis=1); n /= A[:, None] + 1e-20; e = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); ft = np.tile(np.arange(len(T)), 3); lo = np.linalg.norm(X[e[:, 0]] - X[e[:, 1]], axis=1); ge = np.sort(g[e], 1); k = ge[:, 0] * (len(X) + 1) + ge[:, 1]
    q = np.argsort(k, kind="stable"); lim = np.r_[np.nonzero(np.diff(k[q], prepend=-1))[0], len(q)]; lien, note, trop = [], [], set()
    if plis:
        for a, b in zip(lim[:-1], lim[1:]):
            h = R[ft[q[a:b]]]
            if b - a > 2: trop |= {z for z in set(h) if (h == z).sum() > 1 and len(set(h)) > 1}
    for a, b in zip(lim[:-1], lim[1:]):
        h = ft[q[a:b]]; commun = len(set(R[h])) > 1
        if not commun:
            if b - a == 2 and not (R[h[0]] in trop and n[h[0]] @ n[h[1]] < .35): lien.append(h)
            continue
        for x, y in zip(h, q[a:b]): note.append((x, lo[y], max(n[x] @ n[z] for z in h if R[z] != R[x])))
    lien = np.array(lien); c = connected_components(coo_matrix((np.ones(len(lien)), (lien[:, 0], lien[:, 1])), shape=(len(T),) * 2), directed=False)[1]; m = c.max() + 1; note = np.array(note); i = c[note[:, 0].astype(int)]; W = np.bincount(i, note[:, 1], m); score = np.bincount(i, note[:, 1] * note[:, 2], m) / np.maximum(W, 1e-12); aire = np.bincount(c, A, m); de = np.zeros(m, int); de[c] = R
    C = X[T].mean(1); jeter = np.zeros(m, bool)
    for z in np.unique(de):
        K = np.nonzero(de == z)[0]; bons = K[(score[K] > .6) & (W[K] > 0)]
        if len(K) < 2 or not len(bons) or (plis and z not in trop): continue
        jeter[K[(W[K] > 0) & (score[K] < .35)]] = True; B = np.nonzero(np.isin(c, bons))[0]; arb = cKDTree(C[B])
        for x in K[~jeter[K] & ~np.isin(K, bons)]: # morceau sans voisin : face interne s'il double une bonne face, dos à dos, à l'épaisseur de la peau
            t = np.nonzero(c == x)[0]; dd = [any(n[u] @ n[B[w]] < -.7 and abs(abs((C[B[w]] - C[u]) @ n[u]) - 3 * mm) < .5 * mm for w in V) for u, V in zip(t, arb.query_ball_point(C[t], 8 * mm))]; jeter[x] = A[t][dd].sum() > .5 * aire[x]
    f0 = np.cumsum([0] + [len(f) for f in F])
    for z, (p, f) in enumerate(zip(L, F)):
        w = jeter[c[f0[z]:f0[z + 1]]]
        if w.any(): p["m"][f[w]] = 1; print("  peau, étiquettes corrigées :", p["name"], int(w.sum()), "triangles sur", len(f), " (%.0f %% de la surface)" % (100 * A[f0[z]:f0[z + 1]][w].sum() / A[f0[z]:f0[z + 1]].sum()))
    if not plis: etiquettes(P, True)
def coudre(P):
    """Bords des régions de la peau : quelques sommets communs différaient de quelques centièmes à 0,3 mm d'une région à l'autre, d'où des points sombres. Ils sont réunis, puis ceux qui frôlent (moins de 1 mm) le bord d'une voisine y sont posés."""
    L = [p for p in P if p["kind"] == "s" and "Regions of human body.g" in p["chain"] and p["sec"] == "Skin-in" and not re.search("Nail|Hair|lashes", p["name"]) and (p["m"] == 0).sum() > 3]
    E = [bords(p["t"][p["m"] == 0]).reshape(-1, 2) for p in L]; U = [np.unique(e) for e in E]; r = np.concatenate([np.full(len(u), i) for i, u in enumerate(U)]); u = np.concatenate(U); X = np.concatenate([p["v"][q] for p, q in zip(L, U)]); X0 = X.copy()
    pa = cKDTree(X).query_pairs(.3 * mm, output_type="ndarray"); pa = pa[r[pa[:, 0]] != r[pa[:, 1]]]; g = connected_components(coo_matrix((np.ones(len(pa)), (pa[:, 0], pa[:, 1])), shape=(len(X),) * 2), directed=False)[1]; nb = np.bincount(g)
    X = np.stack([np.bincount(g, X[:, i]) for i in range(3)], 1)[g] / nb[g][:, None]
    pos_ = {(int(a), int(b)): i for i, (a, b) in enumerate(zip(r, u))}; S = np.array([[pos_[k, int(a)], pos_[k, int(b)]] for k, e in enumerate(E) for a, b in e]); a, b = X[S[:, 0]], X[S[:, 1]]; ab = b - a
    seuls = np.nonzero(nb[g] == 1)[0]; nn = cKDTree((a + b) / 2).query(X[seuls], k=40)[1]; mieux = np.full(len(seuls), 1 * mm); ou = X[seuls].copy()
    for j in range(40):
        q = nn[:, j]; s = np.clip(((X[seuls] - a[q]) * ab[q]).sum(1) / ((ab[q] ** 2).sum(1) + 1e-20), 0, 1); y = a[q] + s[:, None] * ab[q]; d = np.linalg.norm(X[seuls] - y, axis=1); z = (d < mieux) & (r[S[q, 0]] != r[seuls]); mieux[z] = d[z]; ou[z] = y[z]
    X[seuls] = ou; d = np.linalg.norm(X - X0, axis=1)
    for i, p in enumerate(L): p["v"][U[i]] = X[r == i]
    print("peau recousue :", int((d > 1e-6).sum()), "sommets de bord déplacés, au plus %.2f mm" % (d.max() / mm))
def aplanir(P):
    """Éclats de la peau du tronc et des membres : un triangle très étroit planté en travers de la surface (moins de 1,5 mm de haut) forme un ressaut. Son sommet est posé sur le grand côté."""
    L = [p for p in P if p["kind"] == "s" and "Regions of human body.g" in p["chain"] and p["sec"] == "Skin-in" and not re.search("Nail|Hair|lashes|digit|Umbilicus|Urogenital|Anal", p["name"]) and (p["m"] == 0).sum() > 3 and p["v"][:, 1].min() < 1.46]
    X = np.concatenate([p["v"] for p in L]); o = np.cumsum([0] + [len(p["v"]) for p in L]); T = np.concatenate([p["t"][p["m"] == 0] + o[i] for i, p in enumerate(L)]); g = np.unique(np.round(X / 2e-5).astype(np.int64), axis=0, return_inverse=True)[1].ravel(); X1 = np.zeros((g.max() + 1, 3)); X1[g] = X; T = g[T]; T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]; X0 = X1.copy()
    for _ in range(3):
        n = np.cross(X1[T[:, 1]] - X1[T[:, 0]], X1[T[:, 2]] - X1[T[:, 0]]); A = np.linalg.norm(n, axis=1); n /= A[:, None] + 1e-20; e = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); f = np.tile(np.arange(len(T)), 3); s = np.sort(e, 1); k = s[:, 0] * (len(X1) + 1) + s[:, 1]; q = np.argsort(k, kind="stable"); d = np.nonzero(k[q][:-1] == k[q][1:])[0]; i, j = f[q[d]], f[q[d + 1]]
        M = np.zeros_like(n); np.add.at(M, i, n[j] * A[j, None]); np.add.at(M, j, n[i] * A[i, None]); M /= np.linalg.norm(M, axis=1)[:, None] + 1e-20; l = np.stack([np.linalg.norm(X1[T[:, (c + 1) % 3]] - X1[T[:, (c + 2) % 3]], axis=1) for c in range(3)], 1); c = l.argmax(1); r = np.arange(len(T)); h = A / (l[r, c] + 1e-20); z = np.nonzero((h < 1.5 * mm) & (h > 1e-6) & ((n * M).sum(1) < .75) & (l[r, c] > 4 * h))[0]
        if not len(z): break
        for x in z: S, a, b = T[x, c[x]], X1[T[x, (c[x] + 1) % 3]], X1[T[x, (c[x] + 2) % 3]]; X1[S] = a + np.clip((X1[S] - a) @ (b - a) / ((b - a) @ (b - a)), .02, .98) * (b - a)
    D = X1 - X0; mv = np.linalg.norm(D, axis=1); bouge = mv[g] > 1e-7
    for i, p in enumerate(L): # la face interne suit
        w = bouge[o[i]:o[i + 1]]
        if w.any(): v0 = p["v"].copy(); d, j = cKDTree(v0[w]).query(v0); G = D[g[o[i]:o[i + 1]]]; p["v"] = v0 + np.where(((d < 3.5 * mm) & ~w)[:, None], G[w][j], G)
    print("éclats de peau aplanis :", int((mv > 1e-7).sum()), "sommets, au plus %.2f mm" % (mv.max() / mm))
def raccorder(P):
    """Éclairage continu de la peau : les régions se touchent bord à bord, mais chacune arrondissait sa lumière au bord (écart mesuré : 42° en médiane), d'où des coutures.
    La face externe reçoit les normales de l'enveloppe soudée ; elle est séparée de la tranche, qui garde les siennes. Les formes et les limites ne changent pas."""
    L, V, T, n = [], [], [], 0
    for p in P:
        if p["kind"] != "s" or "Regions of human body.g" not in p["chain"] or p["sec"] != "Skin-in": continue
        f = p["m"] == 0
        if f.sum() < 4 or re.search("Nail|Hair|lashes", p["name"]): continue
        p["t"] = formes.deplier(p["v"], p["t"], p["m"])[0] # les ajustements de volume ont pu retourner un éclat
        e = np.sort(np.concatenate([p["t"][:, [0, 1]], p["t"][:, [1, 2]], p["t"][:, [2, 0]]]), 1); nb = np.unique(e, axis=0, return_counts=True)[1]; p["open0"] = int((nb == 1).sum()); ferme = p["open0"] < len(nb) * .02 # à l'endroit d'abord : quelques petites régions (lèvres, menton) sont retournées dans la source
        c0 = p["v"].mean(0); a, b, d = (p["v"][p["t"][:, i]] - c0 for i in range(3)); p["t"] = p["t"][:, ::-1] if ferme and np.einsum("ij,ij->i", a, np.cross(b, d)).sum() < 0 else p["t"]
        u, t = np.unique(p["t"][f], return_inverse=True); t = t.reshape(-1, 3); v = p["v"][u]; q = p["v"][np.unique(p["t"][~f])] if (~f).any() else v; dd, jj = cKDTree(q).query(v); loin = dd > 1 * mm; sens = -np.sign(np.median((normales(v, t) * (q[jj] - v)).sum(1)[loin])) if loin.any() and not ferme else 1
        L.append((p, f, u, t, n)); V.append(v); T.append((t if sens >= 0 else t[:, ::-1]) + n); n += len(v)
    v, t = np.concatenate(V), np.concatenate(T); r = np.round(v / 4e-5).astype(np.int64); inv = np.unique(r, axis=0, return_inverse=True)[1].ravel(); m = inv.max() + 1; N = np.zeros((m, 3)); a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; g = np.cross(b - a, c - a); g /= np.linalg.norm(g, axis=1)[:, None] + 1e-20; g *= formes.finesse(v, t)[:, None]
    for i in range(3):
        o, x, y = v[t[:, i]], v[t[:, (i + 1) % 3]], v[t[:, (i + 2) % 3]]; k, l = x - o, y - o; w = np.arccos(np.clip((k * l).sum(1) / (np.linalg.norm(k, axis=1) * np.linalg.norm(l, axis=1) + 1e-20), -1, 1)); np.add.at(N, inv[t[:, i]], g * w[:, None])
    N = (N / (np.linalg.norm(N, axis=1)[:, None] + 1e-20))[inv]
    for p, f, u, t, n in L:
        k = len(p["v"]); p["v"] = np.concatenate([p["v"], p["v"][u]]); q = p["t"].copy(); q[f] = t + k; nf = np.full((k + len(u), 3), np.nan); nf[k:] = N[n:n + len(u)]; fx = np.zeros(len(nf), np.uint8); fx[k + np.unique(bords(t))] = 1; g = np.unique(q); j = np.full(len(nf), -1); j[g] = np.arange(len(g)); p["v"], p["t"], p["nf"], p["fixe"] = p["v"][g], j[q], nf[g], fx[g] # bord commun : gardé tel quel par la simplification, sinon un jour apparaît entre deux régions
    print("peau raccordée :", len(L), "régions")
def libre(v, n, profond, maxi):
    """Distance libre sous la peau, vers la profondeur, avant le premier fascia, muscle ou os."""
    x = np.zeros(len(v)); vivant = np.ones(len(v), bool)
    for _ in range(40):
        i = np.nonzero(vivant)[0]
        if not len(i): break
        d = profond.query(v[i] - n[i] * x[i][:, None], workers=8)[0]; stop = d < .75 * mm; x[i] = np.where(stop, x[i], x[i] + np.maximum(d - .6 * mm, .3 * mm)); vivant[i[stop | (x[i] > maxi)]] = False
    return np.minimum(x, maxi)
def tranche(v, t, n, a, b):
    """Couche pleine comprise entre les profondeurs a et b sous la surface."""
    m = len(v); bd = bords(t); return np.concatenate([v - n * a[:, None], v - n * b[:, None]]), np.concatenate([t, t[:, ::-1] + m, np.stack([bd[:, 0], bd[:, 0] + m, bd[:, 1]], 1), np.stack([bd[:, 1], bd[:, 0] + m, bd[:, 1] + m], 1)])
def tegument(P, by, ajouter):
    """Derme et hypoderme : deux couches continues sous l'épiderme."""
    faces_externes(P); prof = [X.semer(p["v"], p["t"], 1.6 * mm) for p in P if p["kind"] == "s" and p.get("derive") != "construit" and (p["chain"][-1] in ("Muscular system.g", "Fasciae.g", "Skeletal system.g") or "Joints.g" in p["chain"])]; profond = cKDTree(np.concatenate(prof)); v, t, et, Z = enveloppe(P); k = np.maximum(np.bincount(t.ravel(), minlength=len(v)), 1); ep = np.bincount(t.ravel(), np.repeat(et, 3), len(v)) / k; ep = lisse_champ(v, t, ep, 5); zi = {z: i for i, z in enumerate(dict.fromkeys(Z))}; tz = np.array([zi[z] for z in Z])
    n = normales(v, t); L = libre(v, n, profond, 30 * mm); L = np.minimum(L, lisse_champ(v, t, L, 2) * 1.15); print("   peau : espace libre médian", round(float(np.median(L)) * 1000, 1), "mm ;", round(float((L < 3 * mm).mean()) * 100), "% des points à moins de 3 mm du muscle")
    a = np.minimum(1.0 * mm, .3 * L); b = np.minimum(2.9 * mm, .6 * L); b = np.maximum(b, a + .15 * mm)
    for z, i in zi.items():
        q = tz == i; w, f = reduire(v, t[q]); u = np.unique(t[q]); nom = ZONES[z[0]][0].replace("Subcutaneous tissue", "Dermis") + (f".{z[1]}" if z[1] else ""); x, y = tranche(w, f, n[u], a[u], b[u]); ajouter(nom, x, y, chain=["Dermis.g", "Integument.g"], prim="Dermis", derive="construit")
    # hypoderme : maillage affiné, face profonde posée sur les fascias et les muscles
    v2, t2, n2, L2, ep2 = v, t, n, L, ep
    v2, t2, n2, ep2, b2 = affiner(v2, t2, n2, ep2, b); n2 /= np.linalg.norm(n2, axis=1)[:, None] + 1e-20; tz = np.tile(tz, 4); L2 = libre(v2, n2, profond, 30 * mm); L2 = np.minimum(L2, lisse_champ(v2, t2, L2, 2) * 1.1); haut = np.minimum(b2 + .12 * mm, .72 * L2); bas = np.minimum(np.maximum(L2 - .35 * mm, .82 * L2), haut + ep2); bas = np.maximum(lisse_champ(v2, t2, bas, 2), haut + .15 * mm); bas = np.where(ep2 < .2 * mm, haut + .15 * mm, bas)
    for z, i in zi.items():
        q = tz == i; q &= (ep2[t2] > .3 * mm).any(1); w, f = reduire(v2, t2[q]); u = np.unique(t2[q]); nom = ZONES[z[0]][0] + (f".{z[1]}" if z[1] else ""); x, y = tranche(w, f, n2[u], haut[u], bas[u]); ajouter(nom, x, y, chain=["Subcutaneous tissue.g", "Integument.g"], prim="Fat", derive="construit"); e = (bas - haut)[u]; print("  ", nom, len(y), "triangles, épaisseur médiane", round(float(np.median(e)) * 1000, 1), "max", round(float(e.max()) * 1000, 1), "mm")
def affiner(v, t, *A):
    """Coupe chaque arête en deux (quatre triangles par triangle)."""
    e = np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), 1); u, i = np.unique(e, axis=0, return_inverse=True); i = i.ravel().reshape(3, -1) + len(v); m = lambda x: np.concatenate([x, (x[u[:, 0]] + x[u[:, 1]]) / 2]); a, b, c = t.T
    return (m(v), np.concatenate([np.stack([a, i[0], i[2]], 1), np.stack([b, i[1], i[0]], 1), np.stack([c, i[2], i[1]], 1), i.T]), *[m(x) for x in A])
def formes_bruit(v, f):
    """Bruit lisse dans [-1, 1]."""
    p = v * f; i = np.floor(p).astype(np.int64); u = p - i; u = u * u * (3 - 2 * u); r = 0
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1): h = ((i[:, 0] + a) * 73856093 ^ (i[:, 1] + b) * 19349663 ^ (i[:, 2] + c) * 83492791) % 9973 / 9973 * 2 - 1; r = r + h * (u[:, 0] if a else 1 - u[:, 0]) * (u[:, 1] if b else 1 - u[:, 1]) * (u[:, 2] if c else 1 - u[:, 2])
    return r

# --- cavités du corps, péricarde, péritoine
def cavites(P, by, ajouter):
    S = [p for p in P if p["kind"] == "s"]; M = lambda rx, ex="$^": [(p["v"], p["t"]) for p in S if re.search(rx, p["name"]) and not re.search(ex, p["name"])]; os_ = lambda lo, hi: [(p["v"], p["t"]) for p in S if p["chain"][-1] == "Skeletal system.g" and (p["v"].max(0) > lo).all() and (p["v"].min(0) < hi).all()]; mu = lambda rx: M(rx)
    def poser(nom, G, g, flou=1.5, n=22, chain="Body cavities.g"): v, t = g.maille(G, flou); v = X.lisser(v, t, n); ajouter(nom, v, t, chain=["Body cavities.g"], prim="Cavity", derive="construit"); print("  ", nom, len(t), "triangles,", round(float(G.sum() * g.h ** 3 * 1e6)), "cm³")
    # thorax
    g = X.Grille([-.17, 1.10, -.13], [.17, 1.47, .14], 2.5 * mm); C = g.centres(); org = g.coque(*M(r"lobe of (left|right) lung|ventricle$|atrium$|(Ascending|Thoracic) aorta|Arch of aorta|Superior vena cava|Pulmonary trunk|lobe of thymus", "Third|Fourth|Lateral")) | g.coque(*M("^Trachea|^Oesophagus")) & (C[..., 1] < 1.44) & (C[..., 1] > 1.205)
    dia = g.coque(*M("^Diaphragm$")); os1 = nd.binary_dilation(g.coque(*os_([-.2, 1.1, -.2], [.2, 1.5, .2])), iterations=1); G = nd.binary_fill_holes(X.fermer(org, 7)); G = nd.binary_fill_holes(X.grossir(G, 1)) & ~os1 & ~nd.binary_dilation(dia); G = X.principal(X.ouvrir(G, 1.5)); poser("Thoracic cavity", G, g)
    # péricarde
    h = X.Grille([-.07, 1.21, -.06], [.11, 1.39, .11], 1.6 * mm); Ch = h.centres(); co = h.coque(*M(r"^(Left|Right) (ventricle|atrium)$")) | h.coque(*M(r"Ascending aorta|^Pulmonary trunk")) & (Ch[..., 1] < 1.352); K = X.grossir(nd.binary_fill_holes(X.fermer(co, 7)), 1.6); K = X.principal(K); v, t = h.maille(K, 1.4); v = X.lisser(v, t, 14); ajouter("Pericardium", v, t, chain=["Body cavities.g"], prim="Serosa", derive="construit"); print("   Pericardium", len(t))
    # abdomen et bassin : le détroit supérieur (promontoire - pubis) les sépare
    prom, pub = np.array([0, .958, -.018]), np.array([0, .868, .050]); d = pub - prom; nrm = np.array([0, d[2], -d[1]]) / np.linalg.norm(d)
    g = X.Grille([-.17, .77, -.13], [.17, 1.24, .14], 2.5 * mm); C = g.centres(); haut = (C - prom) @ nrm > 0
    mus = nd.binary_dilation(g.coque(*M("^(Psoas major|Iliacus|Quadratus lumborum|Transversus abdominis|Internal abdominal oblique|Rectus abdominis|Obturator internus|Levator ani|Piriformis|Coccygeus|Iliococcygeus|Pubococcygeus|Puborectalis|Diaphragm|Erector|Longissimus|Iliocostalis|Gluteus|Obturator externus|Transverse perineal|Deep transverse)"))); os2 = g.plein(*[m for m in os_([-.2, .75, -.2], [.2, 1.25, .2])]); os2 = nd.binary_dilation(os2)
    ab = g.coque(*M(r"^(Liver|Spleen|Stomach|Pancreas|Kidney|Gallbladder|Duodenum|Jejunum|Ileum|Caecum|Ascending colon|Transverse colon|Descending colon|Sigmoid colon|Greater omentum|Lesser omentum|Suprarenal gland|Vermiform appendix)", "Mucosa|artery|vein"))
    A = nd.binary_fill_holes(X.fermer(ab, 7)) & haut & ~mus & ~os2; A = X.principal(X.ouvrir(A, 1.5)); poser("Abdominal cavity", A, g)
    pe = g.coque(*M(r"^(Urinary bladder|Prostate|Seminal gland|Rectum|Ileum|Sigmoid colon|Jejunum)")); B = nd.binary_fill_holes(X.fermer(pe | A & nd.binary_dilation(~haut, iterations=3), 8)) & ~haut & ~os2 & ~mus; B = X.principal(X.ouvrir(B, 1.5)); poser("Pelvic cavity", B, g)
    ip = g.coque(*M(r"^(Liver|Spleen|Stomach|Jejunum|Ileum|Transverse colon|Sigmoid colon|Greater omentum|Lesser omentum|Caecum)", "Mucosa|artery|vein")); E = nd.binary_fill_holes(X.fermer(ip, 6)); E = X.principal(X.grossir(E, 1.0)) & ~os2; v, t = g.maille(E, 1.3); v = X.lisser(v, t, 14); ajouter("Peritoneum", v, t, chain=["Body cavities.g"], prim="Serosa", derive="construit"); print("   Peritoneum", len(t))
    # crâne et canal vertébral
    g = X.Grille([-.09, 1.545, -.125], [.09, 1.72, .10], 2 * mm); C = g.centres(); en = g.coque(*[(p["v"], p["t"]) for p in S if "Nervous system & Sense organs.g" in p["chain"] and ("Brain.g" in p["chain"] or re.search("gyrus|lobule|Cerebell|Pons|Medulla oblongata|cerebellum|pole|cuneus|tonsil", p["name"])) and "Peripheral nervous system.g" not in p["chain"] and "Meninges.g" not in p["chain"]]) & (C[..., 1] > 1.555)
    os3 = nd.binary_dilation(g.coque(*os_([-.1, 1.54, -.13], [.1, 1.73, .11]))); Q = X.grossir(nd.binary_fill_holes(X.fermer(en, 6)), 1.4) & ~g.coque(*os_([-.1, 1.54, -.13], [.1, 1.73, .11])); poser("Cranial cavity", X.principal(X.ouvrir(Q, 1.2)), g)
    du = by.get("Spinal dura")
    if du: v = du["v"]; n = normales(v, du["t"]); g = X.Grille(v.min(0) - .012, v.max(0) + .012, 1.5 * mm); D = g.plein((v, du["t"]), trou=2); os4 = g.coque(*os_([-.04, .8, -.12], [.04, 1.6, .03])); poser("Vertebral canal", X.principal(X.grossir(D, 1.7) & ~os4), g, .9)

# --- cavités articulaires : espace fermé par la capsule, moins les os et les cartilages
def cavites_articulaires(P, by, ajouter):
    for nom, cap, extra, h in (("knee joint", "Articular capsule of knee joint", "Femur|Tibia|Patella|(Medial|Lateral) meniscus|Articular cartilage of (distal femur|tibial|patella)", .9), ("hip joint", "Articular capsule of hip joint", "Femur|Hip bone|Acetabular labrum|Articular cartilage of (head of femur|acet)", .7), ("glenohumeral joint", "Articular capsule of glenohumeral joint", "Humerus|Scapula|Glenoid labrum|Articular cartilage of (head of hum|glen)", .5), ("elbow joint", "Articular capsule of elbow joint", "Humerus|Ulna|Radius|Articular cartilage of (distal hum|radius|ulna)", .7)):
        for s in "rl":
            c = by.get(f"{cap}.{s}")
            if not c: continue
            v, t = c["v"], c["t"]; g = X.Grille(v.min(0) - .006, v.max(0) + .006, h * mm); L = [(p["v"], p["t"]) for p in P if p["kind"] == "s" and re.fullmatch(f"(?:{extra})\\.{s}", p["name"])]; os_ = np.zeros(g.n, bool)
            for q, f in L: m = ((q[f] > g.lo - .01).all(2) & (q[f] < g.lo + np.array(g.n) * g.h + .01).all(2)).any(1); os_ |= g.coque((q, f[m])) if m.any() else False
            paroi = g.coque((v, t)); W = X.fermer(paroi | os_, 4.5 / h); plein = nd.binary_fill_holes(W); G = plein & ~nd.binary_dilation(paroi) & ~nd.binary_dilation(os_)
            if nom == "glenohumeral joint": # capsule plaquée sur la tête : la cavité est la fente autour des cartilages
                ca = np.zeros(g.n, bool)
                for p in P:
                    if p["kind"] == "s" and re.match(f"Articular cartilage of (head of humerus|glenoid cavity)\\.{s}$", p["name"]): ca |= g.coque((p["v"], p["t"]))
                G = X.grossir(ca, 2.4 / h) & ~ca & ~os_
            # l'intérieur des os est exclu : on ne garde que ce qui se trouve hors des maillages osseux
            C = g.centres()[G]; ins = np.zeros(len(C), bool)
            for q, f in L:
                m0 = q.mean(0); w = np.einsum("ij,ij->i", q[f[:, 0]] - m0, np.cross(q[f[:, 1]] - m0, q[f[:, 2]] - m0)).sum(); n = normales(q, f) * (1 if w > 0 else -1); d, j = cKDTree(q).query(C); ins |= ((C - q[j]) * n[j]).sum(1) < 0
            K = np.zeros(g.n, bool); K[tuple(np.argwhere(G)[~ins].T)] = True; K = nd.binary_dilation(K) & (plein if nom != "glenohumeral joint" else True) & ~paroi & ~os_; K = X.principal(K, 3)
            if K.sum() * h ** 3 < 250: print("   cavité trop petite", nom, s, K.sum()); continue
            a, b = g.maille(K, .8); a = X.lisser(a, b, 6); ajouter(f"Articular cavity of {nom}.{s}", a, b, chain=[c["name"], "Articular cavities.g", "Joints.g"], prim="Synovia", derive="construit"); print("   cavité", nom, s, len(b), "triangles", round(float(K.sum() * g.h ** 3 * 1e6), 1), "cm³")

# --- bronchioles : arbre poussant dans chaque poumon depuis les bronches segmentaires (colonisation de l'espace)
def bronchioles(P, by, ajouter, lignes):
    rng = np.random.default_rng(12)
    for cote, s in (("right", "r"), ("left", "l")):
        L = [(p["v"], p["t"]) for p in P if p["kind"] == "s" and re.search(f"lobe of {cote} lung$", p["name"])]; v = np.concatenate([x[0] for x in L]); g = X.Grille(v.min(0) - .004, v.max(0) + .004, 2.5 * mm); G = np.zeros(g.n, bool)
        for m in L: G |= nd.binary_fill_holes(X.fermer(g.coque(m), 5)) & ~g.coque(m)
        G = X.maigrir(G, 1.2); q = np.argwhere(G); cible = g.lo + (q[rng.choice(len(q), 2600, replace=False)] + rng.uniform(-.5, .5, (2600, 3))) * g.h
        N, par, dep = [], [], []
        for p, r in lignes:
            if (p[-1][0] < 0) != (s == "r"): continue
            for k in range(0, len(p), 3): N.append(p[k]); par.append(-1); dep.append(1)
        N = np.array(N); par = list(par); pas = 4.2 * mm; vie = np.ones(len(cible), bool); n0 = len(N)
        for _ in range(120):
            T = cKDTree(N); d, j = T.query(cible[vie], distance_upper_bound=.045); ok = np.isfinite(d)
            if not ok.any(): break
            D = np.zeros_like(N); u = cible[vie][ok] - N[j[ok]]; np.add.at(D, j[ok], u / np.linalg.norm(u, axis=1)[:, None]); a = np.nonzero(np.abs(D).sum(1) > 0)[0]; w = D[a]; w /= np.linalg.norm(w, axis=1)[:, None] + 1e-9; w += rng.normal(0, .12, w.shape); w /= np.linalg.norm(w, axis=1)[:, None]
            neuf = N[a] + w * pas; libre = T.query(neuf)[0] > pas * .55
            if not libre.any(): break
            N = np.concatenate([N, neuf[libre]]); par += a[libre].tolist(); ii = np.nonzero(vie)[0]; vie[ii[cKDTree(N).query(cible[ii])[0] < 5.0 * mm]] = False
        par = np.array(par); enf = [[] for _ in N]
        for i in range(n0, len(N)): enf[par[i]].append(i)
        q = np.zeros(len(N)); 
        for i in range(len(N) - 1, n0 - 1, -1): q[i] = max(q[i], 1.); (q.__setitem__(par[i], q[par[i]] + q[i]) if par[i] >= n0 else None)
        R = np.clip(.26 * mm * q ** (1 / 3), .26 * mm, 1.1 * mm); morceaux = []
        for i in range(n0, len(N)):
            if par[i] >= n0 and len(enf[par[i]]) == 1: continue
            l = [par[i], i]
            while len(enf[l[-1]]) == 1: l.append(enf[l[-1]][0])
            r = R[l].copy(); r[0] = R[l[1]]; p = N[l]; p = formes.spline(p, max(3, len(p))) if len(p) > 3 else p; morceaux.append(formes.tube(p, r, 5, cap=False))
        a, b = formes.merge(*morceaux); ajouter(f"Bronchioles of {cote} lung", a, b, chain=["Tracheobronchial tree.g", "Respiratory system.g", "Visceral systems.g"], prim="Bronchi", derive="construit"); print("   bronchioles", cote, len(N) - n0, "segments,", len(b), "triangles")

# --- dents de sagesse : deuxièmes molaires décalées le long de l'arcade
def dents(P, by, ajouter):
    for h in ("Upper", "Lower"):
        for s in "rl":
            a, b = by[f"{h} first molar tooth.{s}"], by[f"{h} second molar tooth.{s}"]; ca, cb = [(p["v"].min(0) + p["v"].max(0)) / 2 for p in (a, b)]; pas = cb - ca; pas *= .0098 / np.linalg.norm(pas[[0, 2]]); an = -np.radians(7) * (1 if s == "l" else -1); R = np.array([[np.cos(an), 0, np.sin(an)], [0, 1, 0], [-np.sin(an), 0, np.cos(an)]]); v = (b["v"] - cb) @ R.T * [.95, .9 if h == "Upper" else .92, .93] + cb + pas * [1, .8, 1]
            ajouter(f"{h} third molar tooth.{s}", v, b["t"], m=b["m"], ref=b["name"], derive="construit")

def plexus(P, by, ajouter, ligne):
    """Faisceaux latéral et médial, et leurs racines vers le nerf médian : absents du modèle."""
    for s, k in (("r", 1), ("l", -1)):
        f = lambda *p: [np.array([k * x[0], x[1], x[2]]) for x in p]; med = f([-.1105, 1.389, -.026])[0]
        lat = formes.spline(f([-.1105, 1.3985, -.014], [-.118, 1.390, -.0125], [-.133, 1.366, -.0120], [-.153, 1.340, -.0100], [-.1746, 1.3105, -.009]), 34); rl = formes.spline(np.array([lat[9], *f([-.1235, 1.375, -.0165]), *f([-.1225, 1.3665, -.0235])]), 14)
        ajouter(f"Lateral cord of brachial plexus.{s}", *formes.merge(formes.tube(lat, np.linspace(1.35, 1.0, len(lat)) * mm, 12), formes.tube(rl, 1.0 * mm, 10)), ref=f"Posterior cord of brachial plexus.{s}", derive="construit")
        me = formes.spline(f([-.1010, 1.399, -.0100], [-.1085, 1.391, -.0125], [-.116, 1.380, -.0185], [-.1225, 1.3665, -.0235]), 24); ajouter(f"Medial cord of brachial plexus.{s}", *formes.tube(me, 1.2 * mm, 12), ref=f"Posterior cord of brachial plexus.{s}", derive="construit")

def vagues(P, by, lignes):
    """Le tronc vagal antérieur (nerf gauche) était rattaché au nerf droit, et le nerf gauche s'arrêtait à la crosse de l'aorte."""
    d, g = lignes("Vagus nerve (X).r"), lignes("Vagus nerve (X).l"); passe = [12, 13, 14, 15, 16]
    assert len(d) == 21 and np.linalg.norm(d[12][0][0] - [.033, 1.216, .002]) < .002
    fin = g[2][0][-1]; suite = formes.spline(np.array([fin, [.0085, 1.338, -.0385], [.0105, 1.326, -.0265], [.0085, 1.306, -.0185], [.0080, 1.283, -.0135], [.0100, 1.255, -.0030], [.0170, 1.236, .0045], [.0265, 1.2245, .0045], d[12][0][0]]), 70)
    T = lambda L: formes.merge(*[formes.tube(p, np.maximum(r, .00012), 8) for p, r in L]); G = g + [(suite, np.linspace(g[2][1][-1], d[12][1][0], 70))] + [d[i] for i in passe]; D = [x for i, x in enumerate(d) if i not in passe]
    for n, L in (("Vagus nerve (X).r", D), ("Vagus nerve (X).l", G)): p = by[n]; v, t = T(L); p.update(v=v, t=t, m=np.zeros(len(t), np.uint8), derive="complété")

# --- papilles de la langue
def papilles(P, by, ajouter):
    L = by["Tongue"]; v, t = L["v"], L["t"]; r = np.round(v / 1e-6).astype(np.int64); _, u, inv = np.unique(r, axis=0, return_index=True, return_inverse=True); v = v[u]; t = inv.ravel()[t]
    for _ in range(2): v, t = affiner(v, t); v = X.lisser(v, t, 5)
    L.update(v=v, t=t, m=np.zeros(len(t), np.uint8)); n = normales(v, t); a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]
    def dessus(x, z):
        """Point le plus haut de la langue à la verticale de (x, z)."""
        d = (b[:, 2] - c[:, 2]) * (a[:, 0] - c[:, 0]) + (c[:, 0] - b[:, 0]) * (a[:, 2] - c[:, 2]); d = np.where(np.abs(d) < 1e-14, 1e-14, d); u = ((b[:, 2] - c[:, 2]) * (x - c[:, 0]) + (c[:, 0] - b[:, 0]) * (z - c[:, 2])) / d; w = ((c[:, 2] - a[:, 2]) * (x - c[:, 0]) + (a[:, 0] - c[:, 0]) * (z - c[:, 2])) / d; ok = (u >= 0) & (w >= 0) & (u + w <= 1)
        if not ok.any(): return None
        y = u * a[:, 1] + w * b[:, 1] + (1 - u - w) * c[:, 1]; k = np.argmax(np.where(ok, y, -9)); m = n[t[k, 0]] * u[k] + n[t[k, 1]] * w[k] + n[t[k, 2]] * (1 - u[k] - w[k]); return np.array([x, y[k], z]), m / np.linalg.norm(m)
    def dome(p, m, r, h, k=8, plat=0.):
        u, w, _ = formes.base(m, (0, 0, 1) if abs(m[2]) < .9 else (1, 0, 0)); A = []; q = np.linspace(0, 2 * np.pi, k, endpoint=False); prof = [(1.0, -.25), (1.05, .35), (.85, .8), (.45, 1.0 - plat)]
        for rr, hh in prof: A += [p + r * rr * (np.cos(x) * u + np.sin(x) * w) + m * h * hh for x in q]
        A.append(p + m * h * (1 - plat)); F = []
        for i in range(3):
            for j in range(k): x, y = i * k + j, i * k + (j + 1) % k; F += [[x, y, x + k], [y, y + k, x + k]]
        F += [[3 * k + j, 3 * k + (j + 1) % k, 4 * k] for j in range(k)]; return np.array(A), np.array(F)
    cal, rng = [], np.random.default_rng(5)
    for i in range(-4, 5):
        q = dessus(i * .0031, .0375 + abs(i) * .0021)
        if q is None: continue
        p, m = q; r = (1.25 - .08 * abs(i)) * mm; cal.append(dome(p, m, r, .75 * mm, 14, .25)); u, w, _ = formes.base(m, (0, 0, 1) if abs(m[2]) < .9 else (1, 0, 0)); th = np.linspace(0, 2 * np.pi, 19); cal.append(formes.tube(np.array([p + (r + .62 * mm) * (np.cos(x) * u + np.sin(x) * w) + m * .12 * mm for x in th]), .3 * mm, 6, cap=False))
    ajouter("Vallate papillae", *formes.merge(*cal), chain=["Tongue", "Mouth.g", "Digestive system.g", "Visceral systems.g"], prim="Mucosa", derive="construit")
    fon, pris = [], []
    for _ in range(4000):
        z = .0445 + (.0785 - .0445) * rng.random() ** .7; x = rng.uniform(-.0168, .0168); q = dessus(x, z)
        if q is None or q[1][1] < .15 or rng.random() > .25 + 2.2 * (abs(x) / .0168) ** 3 + max(0, (z - .068) / .01): continue
        if pris and np.min(np.linalg.norm(np.array(pris) - q[0], axis=1)) < 1.25 * mm: continue
        pris.append(q[0]); fon.append(dome(q[0], q[1], rng.uniform(.34, .5) * mm, .42 * mm, 7))
        if len(fon) >= 190: break
    ajouter("Fungiform papillae", *formes.merge(*fon), chain=["Tongue", "Mouth.g", "Digestive system.g", "Visceral systems.g"], prim="Mucosa", derive="construit"); print("   papilles", len(cal) // 2, "caliciformes,", len(fon), "fongiformes")
    fol = []
    for s in (1, -1):
        for i in range(6):
            z = .0425 + i * .0019; k = np.nonzero((np.abs(v[:, 2] - z) < .006) & (v[:, 0] * s > 0))[0]
            if not len(k): continue
            x1 = np.abs(v[k, 0]).max(); L = []
            for y in np.linspace(-.0035, .0035, 7):
                j = k[np.argmin(np.abs(np.abs(v[k, 0]) - x1) * 1.5 + np.abs(v[k, 2] - z))]; cible = np.array([s * (x1 + .02), v[j, 1] + y, z]); d = cible - v[j]; o = ((a + b + c) / 3); e = o - cible; proche = np.argmin(np.abs(e[:, 1]) + np.abs(e[:, 2]) + np.where(o[:, 0] * s > 0, 0, 9)); w = n[t[proche]].mean(0); w /= np.linalg.norm(w); pt = np.array([0, cible[1], z]); den = w[0] if abs(w[0]) > .2 else .2 * s; pt[0] = o[proche, 0] - ((cible[1] - o[proche, 1]) * w[1] + (z - o[proche, 2]) * w[2]) / den; L.append(pt + w * .1 * mm)
            fol.append(formes.tube(formes.spline(np.array(L), 14), np.sin(np.linspace(.35, np.pi - .35, 14)) * .55 * mm, 8))
    ajouter("Foliate papillae", *formes.merge(*fol), chain=["Tongue", "Mouth.g", "Digestive system.g", "Visceral systems.g"], prim="Mucosa", derive="construit")

def tendon_quadriceps(by):
    """La limite entre le tendon quadricipital et le muscle suit une ligne lissée au lieu du bord des triangles."""
    for s in "rl":
        a, b = by[f"Rectus femoris muscle.{s}"], by[f"Quadriceps tendon.{s}"]; v, t = formes.merge((a["v"], a["t"]), (b["v"], b["t"])); f = np.r_[np.zeros(len(a["t"])), np.ones(len(b["t"]))]; r = np.round(v / 2e-6).astype(np.int64); _, u, inv = np.unique(r, axis=0, return_index=True, return_inverse=True); v = v[u]; t = inv.ravel()[t]; m = np.r_[a["m"], np.zeros(len(b["t"]))]
        k = np.maximum(np.bincount(t.ravel(), minlength=len(v)), 1); x = lisse_champ(v, t, np.bincount(t.ravel(), np.repeat(f, 3), len(v)) / k, 26) - .5; mv = np.bincount(t.ravel(), np.repeat(m, 3), len(v)) / k; vb, tb = couper_champ(v, t, x); va, ta = couper_champ(v, t, -x); mt = mv[cKDTree(v).query(va[ta].mean(1))[1]] > .5
        a.update(v=va, t=ta, m=mt.astype(np.uint8)); b.update(v=vb, t=tb, m=np.zeros(len(tb), np.uint8))

# --- organes trop petits dans le modèle d'origine, comparés aux volumes publiés : testicules (17 ml en moyenne), thyroïde (12 à 18 ml), vésicule biliaire (7 à 10 cm)
def volume(v, t): c = v.mean(0); a, b, d = v[t[:, 0]] - c, v[t[:, 1]] - c, v[t[:, 2]] - c; return abs(float(np.einsum("ij,ij->i", a, np.cross(b, d)).sum() / 6))
def dilater(P, centres, k, r0, r1):
    """Agrandit k fois ce qui est à moins de r0 des centres, puis s'éteint doucement jusqu'à r1 : les tissus voisins s'écartent sans se croiser."""
    def f(x):
        u = np.zeros_like(x)
        for c in centres: d = x - c; r = np.linalg.norm(d, axis=1); q = np.clip((r - r0) / (r1 - r0), 0, 1); u += d * ((k - 1) * (1 - q * q * (3 - 2 * q)) * np.minimum(1, r0 / np.maximum(r, r0)))[:, None]
        return x + u
    lo, hi = np.min(centres, 0) - r1, np.max(centres, 0) + r1; n = 0
    for p in P:
        if (p["v"].max(0) < lo).any() or (p["v"].min(0) > hi).any(): continue
        p["v"] = f(p["v"]); n += 1
        if p.get("lines"): p["lines"] = [dict(l, p=f(np.array(l["p"], float)).tolist()) for l in p["lines"]]
    return n
def gonfler(P, p, cible, maxi, jeu=.35 * mm):
    """Épaissit un organe vers l'extérieur jusqu'au volume visé, en s'arrêtant avant les pièces voisines."""
    lo, hi = p["v"].min(0) - .02, p["v"].max(0) + .02; Q = [q["v"][((q["v"] > lo) & (q["v"] < hi)).all(1)] for q in P if q is not p and q["kind"] == "s" and q["chain"][-1] != "Regions of human body.g" and not re.search("parathyroid|Peritoneum|cavity", q["name"])]; A = cKDTree(np.concatenate([q for q in Q if len(q)])); v0, t = p["v"], p["t"]; v = v0.copy(); a = volume(v, t); sens = 1 if (np.einsum("ij,ij->i", v[t[:, 0]] - v.mean(0), np.cross(v[t[:, 1]] - v.mean(0), v[t[:, 2]] - v.mean(0)))).sum() > 0 else -1
    for _ in range(60):
        if volume(v, t) >= cible: break
        n = normales(v, t) * sens; d = A.query(v + n * .3 * mm)[0]; pas = np.where(d > jeu + .3 * mm, .12 * mm, 0) * (np.linalg.norm(v - v0, axis=1) < maxi); v = v + n * lisse_champ(v, t, pas, 6)[:, None]
    p["v"] = v; p["derive"] = p.get("derive") or "ajusté"; print("  ", p["name"], round(a * 1e6, 1), "->", round(volume(v, t) * 1e6, 1), "ml, déplacement max", round(float(np.linalg.norm(v - v0, axis=1).max()) * 1000, 1), "mm")
def proportions(P, by):
    c = [by[f"Testis.{s}"]["v"].mean(0) for s in "rl"]; a = volume(by["Testis.r"]["v"], by["Testis.r"]["t"]); n = dilater(P, c, 1.3, .017, .046); print("   testicules", round(a * 1e6, 1), "->", round(volume(by["Testis.r"]["v"], by["Testis.r"]["t"]) * 1e6, 1), "ml ;", n, "pièces suivent")
    gonfler(P, by["Thyroid gland"], 13e-6, 3.2 * mm); gonfler(P, by["Gallbladder"], 40e-6, 6 * mm); gonfler(P, by["Prostate"], 21e-6, 4 * mm)
    for s in "rl":  # l'iris s'arrêtait avant le bord de la cornée et laissait voir les fibres du cristallin : on prolonge sa racine jusqu'au corps ciliaire
        v = by[f"Iris.{s}"]["v"]; K = by[f"Cornea.{s}"]["v"]; c = (K.min(0) + K.max(0)) / 2; d = v[:, :2] - c[:2]; r = np.linalg.norm(d, axis=1); q = np.clip((r / r.max() - .45) / .55, 0, 1); but = np.linalg.norm(K[:, :2] - c[:2], axis=1).max() * 1.03 / r.max(); v = v.copy(); v[:, :2] = c[:2] + d * (1 + (but - 1) * q * q * (3 - 2 * q))[:, None]; by[f"Iris.{s}"]["v"] = v; by[f"Iris.{s}"]["derive"] = "ajusté"
    o = [(lambda v: (v.min(0) + v.max(0)) / 2)(by[f"Sclera.{s}"]["v"]) for s in "rl"]; e = lambda: round(float(np.ptp(by["Sclera.r"]["v"], axis=0).max()) * 1000, 1); a = e(); n = dilater(P, o, .88, .0148, .023); print("   œil", a, "->", e(), "mm ;", n, "pièces suivent")

def completer(P, by, add, brut):
    t0 = time.time(); garde = {}; proportions(P, by)
    def ajouter(nom, v, t, m=None, chain=None, prim=None, ref=None, derive="construit"):
        r = by[ref] if ref else None; add(nom, v, t, np.zeros(len(t)) if m is None else m, kind="s", chain=chain if chain is not None else r["chain"], cols=[], prim=prim or r["prim"], sec=r["sec"] if r else None, lines=None, src="anatomia" if not ref else r["src"], derive=derive); by[nom] = P[-1]
    lignes = lambda n: [(np.array(l["p"], float), np.array(l["r"], float)) for l in brut[n]["lines"]]
    tendon_quadriceps(by); vagues(P, by, lignes); plexus(P, by, ajouter, lignes); dents(P, by, ajouter); papilles(P, by, ajouter); cartilages(P, by, ajouter); print("  ", round(time.time() - t0, 1), "s")
    bronches = [l for n, s in brut.items() if re.search("segmental bronchus", n) for l in lignes(n)] if any("segmental bronchus" in n and brut[n].get("lines") for n in brut) else []; bronchioles(P, by, ajouter, bronches); print("  ", round(time.time() - t0, 1), "s")
    cavites(P, by, ajouter); cavites_articulaires(P, by, ajouter); print("  ", round(time.time() - t0, 1), "s"); tegument(P, by, ajouter); print("compléments :", round(time.time() - t0, 1), "s")
