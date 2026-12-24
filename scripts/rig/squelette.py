"""Squelette articulé : segments rigides, centres et axes ajustés sur la géométrie des os.
Tout est calculé côté droit (x < 0), le côté gauche est son symétrique. -> sources/work/rig/squelette.json"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "conversion"))
from common import *
OUT = WORK / "rig"; OUT.mkdir(exist_ok=True)
A = json.load(open(ROOT / "public/data/atlas.json")); REL = json.load(open(ROOT / "public/data/reliefs.json")); PACK = json.load(open(WORK / "pack/pack.json"))
CAT = json.load(open(WORK / "catalogue.json")); LOD = json.load(open(WORK / "lod/lod.json")); POS = np.fromfile(WORK / "lod/pos.f32", np.float32).reshape(-1, 3).astype(float); IDX = np.fromfile(WORK / "lod/detail.u32", np.uint32).reshape(-1, 3)
SYS = [y[0] for y in A["sys"]]; C = [c[0] for c in A["c"]]; CS = [c[6] for c in A["c"]]
NOMBRE = {"first": 1, "second": 2, "third": 3, "fourth": 4, "fifth": 5, "sixth": 6, "seventh": 7, "eighth": 8, "ninth": 9, "tenth": 10, "eleventh": 11, "twelfth": 12}
def som(sid): l = LOD[CAT["structures"][sid]["i"]]; return POS[l["v0"]:l["v0"] + l["vn"]]
def tri(sid): l = LOD[CAT["structures"][sid]["i"]]; return IDX[l["d0"]:l["d0"] + l["dn"]].astype(np.int64)
def segment(cid, cote):
    """Segment rigide d'un os (concept) ; None si l'os n'est pas reconnu."""
    s = "" if cote == "m" else "-" + cote
    if cid in ("hip-bone", "sacrum", "coccyx"): return "bassin"
    if cid == "atlas-c1": return "c1"
    if cid == "axis-c2": return "c2"
    m = re.match(r"vertebra-([ctl]\d+)$", cid)
    if m: return m[1]
    m = re.match(r"(\w+)-rib$", cid)
    if m: return f"cote{NOMBRE[m[1]]}{s}"
    if cid.startswith("costal-cartilage"): return "?cartilage"
    if "sternum" in cid or cid == "xiphoid-process": return "sternum"
    if cid in ("mandible",) or cid.startswith("lower-"): return "mandibule"
    if cid in ("hyoid-bone", "thyroid-cartilage", "cricoid-cartilage", "arytenoid-cartilage", "corniculate-cartilage"): return "larynx"
    for k, v in dict(clavicle="clavicule", scapula="scapula", humerus="humerus", ulna="ulna", radius="radius", femur="femur", patella="patella", tibia="tibia", fibula="tibia", talus="talus").items():
        if cid == k: return v + s
    if cid.split("-bone")[0] in ("scaphoid", "lunate", "triquetrum", "pisiform"): return "rangee" + s
    if cid.split("-bone")[0] in ("trapezium", "trapezoid", "capitate", "hamate"): return "carpe" + s
    if cid in ("calcaneus", "navicular-bone", "cuboid-bone", "medial-cuneiform-bone", "intermediate-cuneiform-bone", "lateral-cuneiform-bone", "sesamoid-bones-of-foot") or "metatarsal" in cid: return "pied" + s
    m = re.match(r"(\w+)-metacarpal-bone", cid)
    if m: return f"mc{NOMBRE[m[1]]}{s}"
    m = re.match(r"(proximal|middle|distal)-phalanx-of-(\w+)-finger-of-(hand|foot)", cid)
    if m:
        n = NOMBRE[m[2]]
        if m[3] == "hand": return f"ph{n}{dict(proximal=1, middle=2, distal=3 if n > 1 else 2)[m[1]]}{s}"
        return f"ort{n}{1 if m[1] == 'proximal' else 2}{s}"
    return "tete"
OS = {}
for sid, s in enumerate(A["s"]):
    if s[0] >= 0 and SYS[CS[s[0]]] == "squelette": OS[sid] = segment(C[s[0]], "mrl"[s[1]])
V = {}
for sid, g in OS.items(): V.setdefault(g, []).append(som(sid))
V = {k: np.concatenate(v) for k, v in V.items()}
def os_(cid, cote="r"): return np.concatenate([som(k) for k, s in enumerate(A["s"]) if s[0] >= 0 and C[s[0]] == cid and "mrl"[s[1]] in (cote, "m")])
def rep(cid, motif):
    """Repère osseux du côté droit."""
    return np.array([x[2:5] for x in REL.get(cid, []) if re.search(motif, x[0], re.I) and x[5] != 2][0], float)
def sphere(p, c, r, it=12):
    """Ajuste une sphère en ne gardant que les points proches de la surface estimée."""
    c = np.asarray(c, float)
    for _ in range(it):
        d = np.linalg.norm(p - c, axis=1); q = p[np.abs(d - r) < max(.004, .25 * r)]
        if len(q) < 12: break
        M = np.c_[2 * q, np.ones(len(q))]; x = np.linalg.lstsq(M, (q ** 2).sum(1), rcond=None)[0]; c2 = x[:3]; r2 = float(np.sqrt(x[3] + c2 @ c2))
        if abs(r2 - r) > .02: break
        c, r = c2, r2
    return c, r
def cercle(yz, c, r, it=12):
    c = np.asarray(c, float)
    for _ in range(it):
        d = np.linalg.norm(yz - c, axis=1); q = yz[np.abs(d - r) < .0035]
        if len(q) < 8: break
        x = np.linalg.lstsq(np.c_[2 * q, np.ones(len(q))], (q ** 2).sum(1), rcond=None)[0]; c = x[:2]; r = float(np.sqrt(max(1e-9, x[2] + c @ c)))
    return c, r
u = lambda v: np.asarray(v, float) / np.linalg.norm(v)
J = {}  # segment -> parent, centre, axes utiles
def lie(seg, parent, c, **ax): J[seg] = dict(p=parent, c=[round(float(x), 5) for x in c], **{k: ([round(float(x), 5) for x in v] if hasattr(v, "__len__") else round(float(v), 5)) for k, v in ax.items()})
# --- colonne : centre du disque situé sous chaque vertèbre
col = ["l5", "l4", "l3", "l2", "l1"] + [f"t{i}" for i in range(12, 0, -1)] + [f"c{i}" for i in range(7, 2, -1)] + ["c2"]
corps = {}
for v in col + ["c1"]:
    p = V[v]; av = p[np.abs(p[:, 0]) < .012]; zmax = av[:, 2].max(); corps[v] = av[av[:, 2] > zmax - .024].mean(0)
sac = os_("sacrum"); sc = sac[(np.abs(sac[:, 0]) < .015)]; promontoire = sc[sc[:, 1] > sc[:, 1].max() - .02]; promontoire = promontoire[promontoire[:, 2] > promontoire[:, 2].max() - .025].mean(0)
lie("bassin", None, [0, promontoire[1] - .02, promontoire[2]])
avant = "bassin"; pav = promontoire
for v in col: c = (corps[v] + pav) / 2 if v != "l5" else corps[v] * .45 + promontoire * .55; lie(v, avant, [0, c[1], c[2]]); pav = corps[v]; avant = v
dent = rep("atlas-c1", "Facette de la dent"); lie("c1", "c2", [0, dent[1], dent[2]]); cond = rep("occipital-bone", "Condyle occipital"); lie("tete", "c1", [0, cond[1], cond[2]])
m = os_("mandible"); lat = m[m[:, 0] < m[:, 0].min() + .02]; haut = lat[lat[:, 1] > lat[:, 1].max() - .008]; arr = haut[haut[:, 2] < np.median(haut[:, 2]) + .004]; lie("mandibule", "tete", [0, arr[:, 1].mean() - .004, arr[:, 2].mean()]); lie("larynx", "c4", J["c4"]["c"])
lie("sternum", "t4", rep("clavicle", "sternale") * [0, 1, 1])
for i in range(1, 13):
    nom = [k for k, x in NOMBRE.items() if x == i][0] + "-rib"; p = os_(nom); med = p[p[:, 0] > p[:, 0].max() - .012]; tete = med.mean(0)
    arriere = p[(p[:, 0] < tete[0] - .012) & (p[:, 0] > tete[0] - .035)]; tub = arriere.mean(0) if len(arriere) > 6 and i < 11 else tete + [-.03, -.012, -.02]
    lie(f"cote{i}-r", f"t{i}", tete, axe=u(tub - tete), bout=p[p[:, 2] > p[:, 2].max() - .008].mean(0))
# --- membre supérieur
cl = V["clavicule-r"]; sc_ = cl[cl[:, 0] > cl[:, 0].max() - .008].mean(0); ac = cl[cl[:, 0] < cl[:, 0].min() + .008].mean(0); lie("clavicule-r", "sternum", sc_, long=u(ac - sc_))
lie("scapula-r", "clavicule-r", ac)
h = V["humerus-r"]; th = rep("humerus", "Tête de l"); haut = h[h[:, 1] > h[:, 1].max() - .05]; gl = os_("scapula"); glen = rep("scapula", "Cavité glén")
c, r = sphere(haut[haut[:, 0] > th[0] - .022], th, .023); lie("humerus-r", "scapula-r", c, r=r)
bas = h[h[:, 1] < h[:, 1].min() + .05]; el, em = rep("humerus", "picondyle latéral"), rep("humerus", "picondyle médial"); ax = u(em - el); w = (bas - el) @ ax; L = np.linalg.norm(em - el)
def axe_cyl(p, a, b, f0, f1, r0):
    """Cercles ajustés sur deux tranches perpendiculaires à l'axe a->b."""
    ax = u(b - a); e1 = u(np.cross(ax, [0, 0, 1])); e2 = np.cross(ax, e1); L = np.linalg.norm(b - a); out = []
    for f in (f0, f1):
        s = (p - a) @ ax / L; q = p[np.abs(s - f) < .09]; o = a + ax * L * f; yz = np.c_[(q - o) @ e1, (q - o) @ e2]; bas_ = yz[yz[:, 0] * (1 if e1[1] < 0 else -1) > -.004] if len(yz) else yz
        c, r = cercle(bas_, bas_.mean(0) * .5, r0); out.append((o + e1 * c[0] + e2 * c[1], r, len(q)))
    return out
co = axe_cyl(bas, el, em, .25, .62, .011); print("coude", [(x[0].round(4), round(x[1], 4), x[2]) for x in co]); a0, a1 = co[0][0], co[1][0]
lie("ulna-r", "humerus-r", (a0 + a1) / 2, flex=u(a0 - a1))
tr = V["radius-r"]; t_ = tr[tr[:, 1] > tr[:, 1].max() - .012].mean(0); ul = V["ulna-r"]; tu = ul[ul[:, 1] < ul[:, 1].min() + .016].mean(0); lie("radius-r", "ulna-r", t_, axe=u(tu - t_))
cap = os_("capitate-bone"); ct = cap[cap[:, 1] > cap[:, 1].max() - .01].mean(0)
mc = {i: V[f"mc{i}-r"] for i in range(1, 6)}
def bouts(p, d=None):
    """Extrémités proximale et distale d'un os long."""
    c = p.mean(0); d = u(np.linalg.svd(p - c, full_matrices=False)[2][0]) if d is None else d; s = (p - c) @ d; return (c, d, s)
def extremites(p, vers):
    c, d, s = bouts(p); d = d if d @ (np.asarray(vers) - c) < 0 else -d; s = (p - c) @ d; L = s.max() - s.min(); return p[s < s.min() + .12 * L].mean(0), p[s > s.max() - .12 * L].mean(0), d
E3 = {i: extremites(mc[i], ct) for i in mc}; long = u(E3[3][1] - E3[3][0]); trav = u(E3[2][1] - E3[5][1]); normale = u(np.cross(long, trav)); normale = normale if normale[2] > 0 else -normale  # paume vers l'avant
flexM = u(np.cross(long, normale)); lu = os_("lunate-bone").mean(0); lie("rangee-r", "radius-r", ct * .35 + lu * .65, flex=flexM, paume=normale); lie("carpe-r", "rangee-r", ct + long * .002, flex=flexM, paume=normale, long=long)  # deux rangées : chacune fait la moitié du mouvement
for i in range(1, 6):
    b, t, d = E3[i]; fx = u(np.cross(d, normale)); lie(f"mc{i}-r", "carpe-r", b, flex=fx, long=d); par = f"mc{i}-r"; ref = b
    if i == 1: ph = V["ph11-r"]; q = bouts(V["ph12-r"]); n1 = u(np.cross(d, trav)); fx = u(normale * .62 + np.cross(d, normale) * .78); J["mc1-r"]["flex"] = [round(float(x), 5) for x in fx]
    for k in range(1, 3 if i == 1 else 4):
        s = f"ph{i}{k}-r"; b, t, d = extremites(V[s], ref); f = fx - d * (fx @ d); lie(s, par, b, flex=u(f), long=d); par = s; ref = b
# --- membre inférieur
f = V["femur-r"]; tf = rep("femur", "^Tête du"); q = f[(f[:, 1] > tf[1] - .03) & (f[:, 0] > tf[0] - .012)]; c, r = sphere(q, tf + [0.004, -.004, 0], .024); lie("femur-r", "bassin", c, r=r)
g = f[f[:, 1] < f[:, 1].min() + .06]; e_l, e_m = rep("femur", "picondyle latéral"), rep("femur", "picondyle médial"); res = []
for x0 in (rep("femur", "Condyle latéral")[0], rep("femur", "Condyle médial")[0]):
    q = g[np.abs(g[:, 0] - x0) < .009]; arr = q[(q[:, 2] < -.026) & (q[:, 1] < e_l[1] + .004)]; c2, r = cercle(arr[:, 1:], [arr[:, 1].mean() + .008, arr[:, 2].mean() + .012], .021); res.append((x0, c2, r, len(arr)))
if __name__ == "__main__": print("genou", [(round(x[0], 4), x[1].round(4), round(x[2], 4), x[3]) for x in res])
kl, km = np.array([res[0][0], *res[0][1]]), np.array([res[1][0], *res[1][1]])
lie("tibia-r", "femur-r", (kl + km) / 2, flex=u(km - kl)); pt = V["patella-r"]; ap = pt[pt[:, 1] < pt[:, 1].min() + .006].mean(0); tt = rep("tibia", "Tubérosité tibiale"); lie("patella-r", "femur-r", pt.mean(0), apex=ap, tuberosite=tt, base=pt[pt[:, 1] > pt[:, 1].max() - .006].mean(0))
ti = V["tibia-r"]; fb = os_("fibula"); tb = os_("tibia"); ml = fb[fb[:, 1] < fb[:, 1].min() + .008].mean(0); mm_ = tb[tb[:, 1] < tb[:, 1].min() + .008]; mm_ = mm_[mm_[:, 0] > mm_[:, 0].max() - .012].mean(0); lie("talus-r", "tibia-r", (ml + mm_) / 2 + [0, .006, 0], flex=u(ml - mm_))
ta = rep("talus", "Tête du"); m2 = extremites(os_("second-metatarsal-bone"), ta); dp = u((m2[1] - V["pied-r"][V["pied-r"][:, 2] < V["pied-r"][:, 2].min() + .01].mean(0)) * [1, 0, 1]); med = u(np.cross([0, 1, 0], dp)); med = med if med[0] > 0 else -med
sub = u(dp * np.cos(np.radians(42)) * np.cos(np.radians(23)) + med * np.cos(np.radians(42)) * np.sin(np.radians(23)) + np.array([0, 1, 0]) * np.sin(np.radians(42))); lie("pied-r", "talus-r", ta + [0, -.004, -.008], axe=sub, long=dp)
for i in range(1, 6):
    par, ref = "pied-r", ta
    for k in (1, 2): s = f"ort{i}{k}-r"; b, t, d = extremites(V[s], ref); fx = u(np.cross(d, [0, 1, 0])); fx = fx if fx[0] > 0 else -fx; lie(s, par, b, flex=fx, long=d); par = s; ref = b
# --- centres et axes affinés pour que les os roulent sans se traverser (ajuster.py)
import os
AJ = pathlib.Path(__file__).parent / "ajustements.json"
if AJ.exists() and not os.environ.get("SANS_AJUSTEMENT"):
    for k, v in json.load(open(AJ)).items(): J[k].update(v)
    for k, c in json.load(open(AJ.with_name("epaule.json"))).items(): J[k]["c"] = c  # ajuster_epaule.py
# --- appareil extenseur du genou : relais sans os qui glissent sur le fémur à la suite de la rotule ; h = distance au-dessus d'elle, f = part de sa course
QH = [.010, .022, .038, .058, .085, .120, .170, .240]; QF = lambda h: 1 - (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(h) - .060) / .270, 0, 1)); QE = u(np.array([-.088, .996, .03]))
for i, h in enumerate(QH): J[f"quad{i + 1}-r"] = dict(p="femur-r", c=list(J["patella-r"]["c"]), h=h, f=round(float(QF(h)), 4), axe=QE.tolist())
# --- relais tendus entre deux os (grand dorsal, grand rond) : chaque relais reste sur la droite qui joint un point de l'un à un point de l'autre
CORDES = {"dorsA": ("scapula-r", [-.100, 1.262, -.097], "humerus-r", [-.178, 1.330, -.022], 3), "dorsB": ("cote10-r", [-.118, 1.105, -.045], "humerus-r", [-.178, 1.330, -.022], 4)}
for nom, (ra, pa, rb, pb, nb) in CORDES.items():
    for i in range(1, nb + 1): x = i / (nb + 1); J[f"{nom}{i}-r"] = dict(p=rb, c=(np.array(pa) * (1 - x) + np.array(pb) * x).tolist(), ra=ra, rb=rb, pa=pa, pb=pb, f=round(x, 4))
# --- symétrie
for k in [k for k in J if k.endswith("-r")]:
    j = J[k]; J[k[:-1] + "l"] = {a: (b[:-1] + "l" if a in ("p", "ra", "rb") and b.endswith("-r") else [-b[0], b[1], b[2]] if isinstance(b, list) else b) for a, b in j.items()}
RO = pathlib.Path(__file__).parent / "rotule.json"
if RO.exists(): J["patella-r"]["voie"] = json.load(open(RO))  # trajectoire de la rotule (ajuster_rotule.py)
if RO.exists():
    # longueur parcourue par le haut de la rotule, à chaque pas de la trajectoire
    from scipy.spatial.transform import Rotation as Ro
    pa = J["patella-r"]; b_ = np.array(pa["base"]) - pa["c"]; q_ = np.array([Ro.from_rotvec(np.radians(v[1]) * np.array(J["tibia-r"]["flex"])).apply(b_) + v[2:] for v in pa["voie"]]); pa["arc"] = np.round(np.r_[0, np.cumsum(np.linalg.norm(np.diff(q_, axis=0), axis=1))], 5).tolist()
ordre = []; reste = list(J)
while reste:
    for k in list(reste):
        if J[k]["p"] is None or J[k]["p"] in ordre: ordre.append(k); reste.remove(k)
if __name__ == "__main__": json.dump(dict(ordre=ordre, j=J, os={str(k): v for k, v in OS.items()}), open(OUT / "squelette.json", "w"))
if __name__ == "__main__": print(len(ordre), "segments"); [print(k, {a: b for a, b in J[k].items()}) for k in ordre if not k.endswith("-l") and not re.match(r"(ph[2345]|ort[2345]|cote[2-9]|cote1[01]|mc[245]|t\d|c[4567])", k)]
