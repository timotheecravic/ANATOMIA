"""Assemble la base de connaissances (contenu/*.txt) et la publie dans public/data/fiches.json."""
import fnmatch, gzip, json, re
from pathlib import Path
from common import *
D = Path(__file__).parent / "contenu"; A = json.load(open(ROOT / "public/data/atlas.json")); C = A["c"]; SY = [s[0] for s in A["sys"]]; IDS = [c[0] for c in C]; ID = {c: i for i, c in enumerate(IDS)}; REG = {r[0]: i for i, r in enumerate(A["reg"])}
sysde = {c[0]: SY[c[6]] for c in C}
def lire(f, n):
    for k, l in enumerate(open(D / f, encoding="utf8"), 1):
        if l.startswith("#") or not l.strip(): continue
        p = [x.strip() for x in l.split("|")]
        if len(p) != n: raise SystemExit(f"{f}:{k} : {len(p)} colonnes au lieu de {n}")
        yield k, p
SPE = {"@dents": lambda i: bool(re.search(r"incisor|canine|molar", i)) and sysde[i] == "squelette", "@phalanges-main": lambda i: "phalanx" in i and i.endswith("hand") and sysde[i] == "squelette", "@phalanges-pied": lambda i: "phalanx" in i and i.endswith("foot") and sysde[i] == "squelette", "@encephale": lambda i: sysde[i] == "snc" and not re.search(r"spin|tract|fasciculus|horn|dura|central-canal|intermedio|intermediate-substance|nucleus-proprius|falx|tentorium", i), "@sens-oeil": lambda i: sysde[i] == "sens" and bool(re.search(r"eyeball|cornea|iris|lens|retina|sclera|vitreous|zonular", i)) or i in ("optic-nerve-ii",) or (sysde[i] == "muscles" and i.split("-muscle")[0] in ("superior-rectus", "inferior-rectus", "medial-rectus", "lateral-rectus", "superior-oblique", "inferior-oblique"))}
def motifs(t, sysok=None):
    out, exact = [], []
    for m in [x.strip().replace("~", "-muscle") for x in t.split(",") if x.strip()]:
        if m.startswith("@sys:"): r = [i for i in IDS if sysde[i] == m[5:]]
        elif m.startswith("@"): r = [i for i in IDS if SPE[m](i)]
        else: r = [i for i in IDS if fnmatch.fnmatchcase(i, m)]
        if sysok: r = [i for i in r if sysde[i] in sysok]
        if not r: print("  motif sans résultat :", m)
        (exact if "*" not in m and "@" not in m else out).extend(r)
    return exact, out
F = {}
def poser(ex, gl, d):  # un identifiant exact l'emporte ; pour les motifs, le premier rencontré
    for i in ex: F[i] = {**d, "x": 1}
    for i in gl:
        if i not in F: F[i] = dict(d)
for f in ("muscles-1.txt", "muscles-2.txt", "muscles-3.txt"):
    for _, (i, o, t, n, v, a, s) in lire(f, 7): e, g = motifs(i); poser(e, g, dict(s=s, o=o, t=t, n=n, v=v, a=a))
for _, (i, s, d, fo) in lire("os.txt", 4): e, g = motifs(i, {"squelette", "respiratoire"}); poser(e, g, dict(s=s, d=d, f=fo))
for _, (i, s, d, fo, v, n) in lire("organes.txt", 6): e, g = motifs(i, {"coeur", "respiratoire", "digestif", "urinaire", "genital", "endocrinien", "sens", "lymphatique"}); poser(e, g, dict(s=s, d=d, f=fo, v=v, n=n))
for _, (i, s, d, fo) in lire("divers.txt", 4): e, g = motifs(i, set(SY) - {"muscles", "squelette", "peau"}); poser(e, g, dict(s=s, d=d, f=fo))
MAJ = lambda t: t[:1].upper() + t[1:]; VIDE = lambda t: "" if t in ("—", "-") else t
def forcer(ids, d):
    for i in ids: F[i] = {**d, "x": 1}
# pour les fichiers dédiés, la première ligne qui nomme une structure l'emporte ; ils remplacent les textes généraux
def dedie(f, n, sys, faire):
    vus = set()
    for _, p in lire(f, n):
        e, g = motifs(p[0], sys); ids = [i for i in dict.fromkeys(e + g) if i in e or i not in vus]; vus |= set(ids)
        for i in ids: forcer([i], faire(i, *p[1:]))
# type de circulation : 1 générale, 2 pulmonaire, 3 coronaire, 4 cérébrale, 5 porte
def circ(i):
    if re.search(r"lung|pulmonary", i): return 2
    if re.search(r"coronary|interventricular-artery|of-heart|cardiac-vein|of-left-ventricle", i): return 3
    if re.search(r"hepatic-portal|splenic-vein|mesenteric-vein|gastro-omental-vein|colic-vein|sigmoid-veins", i): return 5
    if re.search(r"cerebr|cerebell|basilar|pontine|striate|insular|callos|frontobasal|orbitofrontal|central-sulcus|precentral-sulcus|angular-gyrus|temporal-branch$|temporo-occipital|parieto-occipital|(lateral|medial)-occipital-artery|posterior-parietal-artery|prefrontal|postcentral|communicating-artery|sinus$|intercavernous|internal-carotid|vertebral-artery", i): return 4
    return 1
dedie("arteres.txt", 5, {"arteres"}, lambda i, s, o, t, z: dict(s=s, o=o, p=t, z=MAJ(z) + ".", f=f"Irrigue {z}." if circ(i) != 2 else f"Conduit le sang vers {z}.", k=circ(i)))
dedie("veines.txt", 6, {"veines"}, lambda i, s, o, t, j, z: dict(s=s, o=o, p=t, t=j + ".", z=MAJ(z) + ".", f=f"Draine {z}.", k=circ(i)))
def nerf(i, s, o, t, m, e):
    m, e = VIDE(m), VIDE(e); f = "Nerf mixte : il commande des muscles ou des organes et transmet des sensations." if m and e else "Nerf moteur : il transmet des ordres." if m else "Nerf sensitif : il transmet des sensations."
    return {k: v for k, v in dict(s=s, o=o, p=t, m=m, e=e, f=f).items() if v}
dedie("nerfs.txt", 6, {"nerfs"}, nerf)
dedie("complements.txt", 4, None, lambda i, s, d, f: dict(s=s, d=d, f=f))
dedie("peau.txt", 4, {"peau"}, lambda i, s, d, f: dict(s=s, d=d, f=f))
for _, (i, y) in lire("variations.txt", 2):
    e, g = motifs(i)
    for x in dict.fromkeys(e + g):
        if x in F: F[x] = {**F[x], "y": y}
        else: print("  variation sans fiche :", x)
# actions musculaires : principaux, auxiliaires et action opposée ; en découlent agonistes, synergistes et antagonistes de chaque muscle
X, xi = [], {}
for k, (i, nom, opp, pr, ai) in lire("actions.txt", 5):
    r = [[ID[x] for x in dict.fromkeys(sum(motifs(t, {"muscles"}), []))] for t in (pr, ai)]; xi[i] = len(X); X.append([i, nom, opp, *r])
for x in X: x[2] = x[2][1:].strip() if x[2].startswith(":") else xi[x[2]]
faits = {c for x in X for l in x[3:] for c in l}; print("muscles sans action :", [i for i in IDS if sysde[i] == "muscles" and ID[i] not in faits and "tarsus" not in i])
G = []
for _, (i, nom, typ, reg, syn, mem, s, d) in lire("groupes.txt", 8):
    e, g = motifs(mem); ids = list(dict.fromkeys(e + g))
    if reg not in REG: raise SystemExit("région inconnue " + reg)
    G.append([i, nom, typ, REG[reg], [x.strip() for x in syn.split(",")], [ID[x] for x in ids], s, d])
# reste : texte construit uniquement à partir de la hiérarchie du catalogue, marqué « a »
GEN = {"arteres": ("Une artère : elle conduit le sang du cœur vers les tissus.", "Irrigue les tissus de son territoire."), "veines": ("Une veine : elle ramène le sang vers le cœur.", "Draine le sang de son territoire."), "nerfs": ("Un nerf : il transporte des messages entre le système nerveux et le corps.", "Transmet des informations motrices, sensitives, ou les deux."), "peau": ("Une région de la surface du corps, visible ou palpable.", "Sert de repère pour situer les structures plus profondes."), "snc": ("Une partie du système nerveux central.", None), "sens": ("Une partie d'un organe des sens.", None), "articulations": ("Un élément d'une articulation.", None), "squelette": ("Un élément du squelette.", None), "muscles": ("Un élément du système musculaire.", None), "tendons": ("Un élément fibreux qui relie des structures voisines.", None), "digestif": ("Une partie de l'appareil digestif.", None), "lymphatique": ("Un élément du système lymphatique.", None), "respiratoire": ("Une partie des voies respiratoires.", None), "fascias": ("Une enveloppe fibreuse.", None)}
auto = 0
for c in C:
    if c[0] in F or SY[c[6]] == "attaches": continue
    s, f = GEN.get(SY[c[6]], ("Structure du corps humain.", None)); p = C[c[10]] if c[10] >= 0 else None; d = None
    if p and SY[c[6]] in ("arteres", "nerfs"): d = f"Rattachée dans l'atlas source à : {p[1]}." if SY[c[6]] == "arteres" else f"Rattaché dans l'atlas source à : {p[1]}."
    if p and SY[c[6]] == "veines": d = f"Rattachée dans l'atlas source à : {p[1]}."
    F[c[0]] = {k: v for k, v in dict(s=s, d=d, f=f, g=1).items() if v}; auto += 1
# regroupe les textes identiques
T, ti, out = [], {}, {}
for i, d in F.items(): x = {k: v for k, v in d.items() if k != "x"}; k = json.dumps(x, ensure_ascii=False, sort_keys=True); ti.setdefault(k, len(T)); (T.append(x) if ti[k] == len(T) else None); out[ID[i]] = ti[k]
import typo
json.dump(typo.fiches(dict(t=T, c=[out.get(i, -1) for i in range(len(C))], g=G, x=X)), open(ROOT / "public/data/fiches.json", "w"), ensure_ascii=False, separators=(",", ":"))
