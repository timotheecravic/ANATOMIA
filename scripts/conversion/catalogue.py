"""Construit le catalogue (concepts, structures, systèmes, régions, voisinages) -> sources/work/catalogue.json"""
import sys, colorsys, hashlib, collections
from common import *
import noms
from scipy.spatial import cKDTree
P = json.load(open(WORK / "geo/pieces.json"))["pieces"]; L = json.load(open(WORK / "lod/lod.json")); PR = np.loadtxt(WORK / "lod/profondeur.txt")
V = np.fromfile(WORK / "lod/pos.f32", np.float32).reshape(-1, 3)
RAW = json.load(open(WORK / "raw/raw.json"))
SYST = [("peau", "Peau et téguments", "#D7AE94"), ("graisse", "Derme et tissu sous-cutané", "#E3BE62"), ("fascias", "Fascias et aponévroses", "#CFC4BC"), ("muscles", "Muscles", "#B24A41"), ("tendons", "Tendons et ligaments", "#CDB98F"), ("articulations", "Articulations", "#8FB3C2"), ("squelette", "Squelette", "#CDBB92"), ("coeur", "Cœur", "#B5322F"), ("arteres", "Artères", "#C4302B"), ("veines", "Veines", "#3D5FA8"),
    ("snc", "Encéphale et moelle", "#D39C8E"), ("nerfs", "Nerfs", "#D9AE2F"), ("sens", "Organes sensoriels", "#7E6BC4"), ("respiratoire", "Appareil respiratoire", "#D58A94"), ("digestif", "Appareil digestif", "#C9804F"), ("urinaire", "Appareil urinaire", "#A85A3A"), ("genital", "Appareil génital", "#B87A8E"), ("endocrinien", "Système endocrinien", "#C98A2B"), ("lymphatique", "Système lymphatique", "#5E9A5A"), ("cavites", "Cavités et séreuses", "#7FA9C9"), ("attaches", "Origines et terminaisons", "#D24B4B")]
def has(c, *g): return any(x + ".g" in c for x in g)
def systeme(n, c, kind):
    if kind == "a": return "attaches"
    t = c[-1][:-2] if c else ""
    if n in ("Calcaneal tendon", "Quadriceps tendon", "Patellar ligament", "Intermediate tendon of digastric muscle", "Tendon of extensor digitorum longus", "Common tendinous ring", "Inguinal ligament", "Lateral patellar retinaculum", "Medial patellar retinaculum", "Tendinous arch of levator ani", "Linea alba", "Trochlea of superior oblique muscle"): return "tendons"
    if n in ("Iliotibial tract", "Epicranial aponeurosis"): return "fascias"
    if t == "Skeletal system": return "squelette"
    if t == "Integument": return "graisse"
    if t == "Body cavities" or has(c, "Articular cavities"): return "cavites"
    if t == "Joints":
        return "articulations" if re.search(r"labrum|[Cc]artilag|capsule|menisc(us|i)$|[Dd]isc|Nucleus|symphysis|fat pad|cartilage|Zona|Frenula", n) else "tendons"
    if t == "Fasciae": return "tendons" if "retinacul" in n.lower() or "transverse meta" in n else "fascias"
    if t == "Muscular system":
        if has(c, "Bursae of lower limb", "Bursae of upper limb") or "bursa" in n.lower(): return "articulations"
        if "sheath" in n.lower(): return "tendons"
        return "muscles"
    if t in ("Arterial system", "Venous system"): return "coeur" if has(c, "Heart") else ("arteres" if t[0] == "A" else "veines")
    if t == "Lymphoid organs": return "lymphatique"
    if t == "Regions of human body": return "peau"
    if t.startswith("Nervous"): return "sens" if has(c, "Sense organs") else ("nerfs" if has(c, "Peripheral nervous system") else "snc")
    if t == "Visceral systems":
        if has(c, "Respiratory system", "Thoracic cavity"): return "respiratoire"
        if has(c, "Urinary system"): return "urinaire"
        if has(c, "Genital systems"): return "genital"
        if has(c, "Endocrine glands"): return "endocrinien"
        return "digestif"
    return "digestif"
AUSSI = {"Vallate papillae": ["sens"], "Fungiform papillae": ["sens"], "Foliate papillae": ["sens"], "Pericardium": ["coeur"], "Peritoneum": ["digestif"], "Thoracic cavity": ["respiratoire"], "Pancreas": ["endocrinien"], "Testis": ["endocrinien"], "Hypothalamus": ["endocrinien"], "Diaphragm": ["respiratoire"], "Urethra": ["genital"], "Pineal gland": ["snc"], "Adenohypophysis": ["snc"], "Neurohypophysis": ["snc"], "Left lobe of thymus": ["endocrinien"], "Right lobe of thymus": ["endocrinien"], "Nasopharynx": ["respiratoire"], "Oropharynx": ["respiratoire"], "Laryngopharynx": ["respiratoire"], "Optic nerve (II)": ["sens"], "Olfactory nerve (I)": ["sens"], "Vestibulocochlear nerve (VIII)": ["sens"], "Tongue": ["sens"], "Mucosa of nasal cavity": ["sens"], "Stapes": ["sens"], "Incus": ["sens"], "Malleus": ["sens"], "Kidney": ["endocrinien"], "Left atrium": ["arteres"], "External intercostal muscles": ["respiratoire"], "Internal intercostal muscles": ["respiratoire"]}
# --- tissus : (id, couleur, matière)  matière = famille d'aspect dans le shader
MAT = dict(mat=0, os=1, muscle=2, fibreux=3, humide=4, vaisseau=5, peau=6, verre=7, nerf=8, cortex=9, graisse=10)
TIS = {"os": ("#E9DDC5", "os"), "cartilage": ("#C3D8DE", "humide"), "email": ("#F5F1E6", "humide"), "racine": ("#DFCB9F", "os"), "muscle": ("#A9473E", "muscle"), "tendon": ("#EADFCB", "fibreux"), "ligament": ("#DCDCCB", "fibreux"), "capsule": ("#C7BED2", "fibreux"), "bourse": ("#83B9CB", "humide"), "gaine": ("#A5C6D3", "humide"), "fascia": ("#DAD1C9", "fibreux"), "artere": ("#C5322C", "vaisseau"), "veine": ("#4163AE", "vaisseau"), "arterep": ("#5B63B8", "vaisseau"), "veinep": ("#CF4A43", "vaisseau"), "nerf": ("#E4C24F", "nerf"), "blanche": ("#EEE6DA", "mat"), "noyau": ("#A5727E", "mat"), "cervelet": ("#C98F82", "cortex"), "cortex": ("#D7A498", "cortex"), "lcr": ("#6DB3D8", "verre"), "tronc": ("#DDC3AE", "mat"), "lymphe": ("#74AC6F", "humide"), "peau": ("#D9B199", "peau"), "derme": ("#C98E7E", "mat"), "ongle": ("#EBCDC2", "humide"), "poil": ("#4B3C34", "mat"), "muqueuse": ("#C9636C", "humide"), "glande": ("#DFA878", "humide"), "poumon": ("#D8959C", "mat"), "bronche": ("#BCD0D5", "humide"), "graisse": ("#E9CE84", "graisse"), "sereuse": ("#DCC3BD", "fibreux"), "synovie": ("#7DB7D6", "verre"), "cavite": ("#8FB4D9", "verre"), "verre": ("#CFE4EC", "verre"), "coeur": ("#A93A36", "muscle"), "meninge": ("#D9C6BE", "fibreux")}
ORG = {"Vallate papillae": "#E08A8E", "Fungiform papillae": "#E0606A", "Foliate papillae": "#DB7F84", "Thoracic cavity": "#8FB4D9", "Abdominal cavity": "#D9B98F", "Pelvic cavity": "#B7A3D6", "Cranial cavity": "#8FCBB8", "Vertebral canal": "#C9CF8B", "Pericardium": "#D9A59C", "Peritoneum": "#DCC79E", "Liver": "#8C3F31", "Gallbladder": "#5F8F4C", "Bile duct": "#7CA15A", "Stomach": "#CF8D80", "Mucosa of stomach": "#C4676A", "Duodenum": "#D7A07F", "Jejunum": "#DB9C88", "Ileum": "#CF8D7E", "Caecum": "#C58570", "Ascending colon": "#C88A74", "Transverse colon": "#CC8F79", "Descending colon": "#C58570", "Sigmoid colon": "#C07E6B", "Rectum": "#B97463", "Vermiform appendix": "#BE7E6C", "Pancreas": "#E2B681", "Spleen": "#7C3342", "Kidney": "#96432F", "Renal columns": "#B5604A", "Renal pyramids": "#8E3A3C", "Renal papillae": "#D08E77", "Renal pelvis": "#E5C795", "Major renal calices": "#E5C795", "Minor renal calices": "#E9D0A5", "Ureter": "#E2BE8F", "Urinary bladder": "#D9AC8F", "Urethra": "#D99A8D", "Prostate": "#C98F79", "Testis": "#E0C2AE", "Epididymis": "#CFA48E", "Seminal gland": "#D9B08F", "Ductus deferens": "#E3CDB4", "Suprarenal gland": "#DCA54F", "Thyroid gland": "#B8584A", "Superior parathyroid gland": "#D9A860", "Inferior parathyroid gland": "#D9A860", "Pineal gland": "#B98A5E", "Adenohypophysis": "#C9786A", "Neurohypophysis": "#D9A693", "Tongue": "#C7646A", "Gingiva": "#D98C8A", "Soft palate": "#CF7B79", "Uvula of palate": "#CF7B79", "Greater omentum": "#E8CC86", "Lesser omentum": "#E8D09A", "Mesocolon": "#E6CB9A", "Meso-appendix": "#E6CB9A", "Pleura": "#D5C8D6", "Trachea": "#C3D2D3", "Epiglottis": "#D8C48F", "Left lobe of thymus": "#DDAEA4", "Right lobe of thymus": "#D9A59C", "Palatine tonsil": "#C9727A", "Iris": "#5B7F95", "Sclera": "#F1EEE8", "Cornea": "#D5E6EC", "Lens": "#DCE9EA", "Retina": "#C96A4A", "Vitreous body": "#D9E8EA", "Corpus callosum": "#F0E8DD", "Hypothalamus": "#C78E63", "Thalamus": "#B87D6E", "Hippocampus": "#C99A5B", "Oesophagus": "#C97F74", "Cochlea": "#8E7CC9", "Vestibule": "#9C8BD0", "Anterior semicircular canal": "#A999D8", "Posterior semicircular canal": "#A999D8", "Lateral semicircular canal": "#A999D8", "Tympanic membrane": "#D9CDE0", "Infrapatellar fat pad": "#EBCF7E", "Hairs of head": "#55443A"}
LOBE = {"Frontal lobe": "#D9A59A", "Parietal lobe": "#D3A98B", "Temporal lobe": "#C9A17E", "Occipital lobe": "#C68F93", "Limbic lobe": "#B98A9E", "Insula": "#BF9A6E"}
def tissu(n, p, s):
    a, c = p["prim"], p["chain"]
    if s == "attaches": return "muscle"
    if s == "graisse": return "derme" if n.startswith("Dermis") else "graisse"
    if s == "cavites": return "sereuse" if n in ("Pericardium", "Peritoneum") else "synovie" if "Articular" in n else "cavite"
    if s == "peau": return "ongle" if "Nail" in n else "poil" if re.search("Hair|lashes", n) else "peau"
    if s == "squelette": return "email" if has(c, "Teeth") else "cartilage" if "cartilage" in n else "os"
    if s == "articulations": return "graisse" if "fat pad" in n else "bourse" if "bursa" in n.lower() else "capsule" if re.search("capsule|Zona|Frenula", n) else "cartilage"
    if s == "tendons": return "gaine" if "sheath" in n.lower() and "Cruci" not in n else "tendon" if re.search("tendon|tendinous|Tendon", n) else "ligament"
    if s == "fascias": return "fascia"
    if s == "muscles": return "muscle"
    if s == "coeur": return "ligament" if "leaflet" in n else "coeur"
    if s == "arteres": return "arterep" if "Pulmonary" in " ".join(c) + n + a and a != "Artery" or re.search("ulmonary (artery|trunk)|(segmental|lobar|lingular) artery of", n) else "artere"
    if s == "veines": return "veinep" if a == "Pulmonary vein" else "veine"
    if s == "nerfs": return "nerf"
    if s == "snc":
        if a == "LCR" or re.search("ventricle|Aqueduct|Central canal", n): return "lcr"
        if has(c, "Meninges"): return "meninge"
        if a.startswith("Nucleus") or has(c, "Corpus striatum") or re.search("nucle|Putamen|pallidus|Amygd|Thalamus|Hypothal|geniculate|Red|Habenula|colliculus|Mamillary", n): return "noyau"
        if has(c, "Cerebellum"): return "cervelet"
        if a == "White matter" or re.search("tract|fascicul|commissure|callosum|Fornix|White", n): return "blanche"
        if has(c, "Spinal cord"): return "noyau" if "horn" in n.lower() or "ucleus" in n else "blanche"
        if has(c, "Brainstem"): return "tronc"
        return "cortex"
    if s == "sens": return "verre" if re.search("Cornea|Lens|Vitreous|chamber", n) else "ligament" if re.search("ibres|ligament", n) else "glande" if "gland" in n else "cartilage" if "tube" in n else "muqueuse"
    if s == "respiratoire": return "poumon" if "lobe" in n else "bronche" if re.search("[Bb]ronch|Trachea|Epiglottis", n) else "meninge" if n == "Pleura" else "muqueuse"
    if s == "lymphatique": return "lymphe" if "node" in n else "glande"
    if s in ("digestif", "urinaire", "genital", "endocrinien"): return "glande" if "gland" in n else "muqueuse"
    return "muqueuse"
def var(h, name, amp):
    k = int(hashlib.md5(name.encode()).hexdigest()[:8], 16); r = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]; a, l, s = colorsys.rgb_to_hls(*r)
    r = colorsys.hls_to_rgb((a + ((k & 255) / 255 - .5) * .02 * amp) % 1, min(.97, max(.05, l + ((k >> 8 & 255) / 255 - .5) * .09 * amp)), min(1, max(0, s + ((k >> 16 & 255) / 255 - .5) * .1 * amp)))
    return "#" + "".join(f"{round(x * 255):02X}" for x in r)
def couleur(n, t, s, c):
    if n in ORG: return ORG[n]
    if t == "cortex":
        for k, v in LOBE.items():
            if has(c, k): return var(v, n, .7)
    if "lobe of" in n and t == "poumon": return var("#D8959C", n, 1.2)
    return var(TIS[t][0], n, {"muscle": 1, "os": .35, "cortex": .8, "noyau": 1.3, "peau": .0, "artere": .5, "veine": .5}.get(t, .5))
# --- régions
REG = [("tete", "Tête", None), ("crane", "Crâne", "tete"), ("face", "Face", "tete"), ("front", "Front", "tete"), ("tempes", "Tempes", "tete"), ("yeux", "Yeux", "tete"), ("nez", "Nez", "tete"), ("oreilles", "Oreilles", "tete"), ("bouche", "Bouche", "tete"), ("machoire", "Mâchoire", "tete"), ("occiput", "Région occipitale", "tete"),
    ("cou", "Cou", None), ("gorge", "Gorge", "cou"), ("nuque", "Nuque", "cou"), ("tronc", "Tronc", None), ("thorax", "Thorax", "tronc"), ("pectoraux", "Pectoraux", "tronc"), ("abdomen", "Abdomen", "tronc"), ("dos", "Dos", "tronc"), ("scapulaire", "Région scapulaire", "tronc"), ("lombaire", "Région lombaire", "tronc"), ("bassin", "Bassin", "tronc"), ("pelvienne", "Région pelvienne", "tronc"),
    ("membre-superieur", "Membre supérieur", None), ("epaule", "Épaule", "membre-superieur"), ("bras", "Bras", "membre-superieur"), ("coude", "Coude", "membre-superieur"), ("avant-bras", "Avant-bras", "membre-superieur"), ("poignet", "Poignet", "membre-superieur"), ("main", "Main", "membre-superieur"), ("paume", "Paume", "membre-superieur"), ("doigts", "Doigts", "membre-superieur"),
    ("membre-inferieur", "Membre inférieur", None), ("hanche", "Hanche", "membre-inferieur"), ("fessiere", "Région fessière", "membre-inferieur"), ("cuisse", "Cuisse", "membre-inferieur"), ("genou", "Genou", "membre-inferieur"), ("poplite", "Creux poplité", "membre-inferieur"), ("jambe", "Jambe", "membre-inferieur"), ("mollet", "Mollet", "membre-inferieur"), ("cheville", "Cheville", "membre-inferieur"), ("pied", "Pied", "membre-inferieur"), ("plante", "Plante du pied", "membre-inferieur"), ("orteils", "Orteils", "membre-inferieur")]
PAR = {a: c for a, b, c in REG}
def seg(n, y, lo, hi):
    t = (y - lo) / (hi - lo)
    if n == "Femur": return np.where(t > .82, "hanche", np.where(t > .17, "cuisse", "genou"))
    if n in ("Tibia", "Fibula"): return np.where(t > .84, "genou", np.where(t > .13, "jambe", "cheville"))
    if n == "Humerus": return np.where(t > .82, "epaule", np.where(t > .16, "bras", "coude"))
    if n in ("Ulna", "Radius"): return np.where(t > .82, "coude", np.where(t > .13, "avant-bras", "poignet"))
    k = ("genou" if n == "Patella" else "hanche" if n == "Hip bone" else "epaule" if n in ("Scapula", "Clavicle") else "orteils" if "of foot" in n and "phalanx" in n else "doigts" if "phalanx" in n else "cheville" if n in ("Talus",) else "pied" if re.search("metatarsal|cuneiform|Cuboid|Navicular|Calcaneus|foot", n) else "main" if "metacarpal" in n else "poignet" if re.search("Scaphoid|Lunate|Triquetrum|Pisiform|Trapezi|Trapezoid|Capitate|Hamate", n)
        else "machoire" if n == "Mandible" else "face" if re.search("Maxilla|Zygomatic|Nasal|nasal|Lacrimal|Palatine|Vomer|alar|septal|canine|molar|incisor", n) else "crane" if re.search("Frontal|Parietal|Occipital|Temporal|Sphenoid|Ethmoid|ethmoid|sphenoid|frontal|Incus|Malleus|Stapes", n) else "cou" if re.search(r"\(C\d\)|Vertebra C|Hyoid|Thyroid|Cricoid|Aryt|Cornic", n) else "bassin" if n in ("Sacrum", "Coccyx") else "lombaire" if "Vertebra L" in n else "thorax")
    return np.full(len(y), k, object)
bp, bl = [], []
for p, l in zip(P, L):
    if p["kind"] == "s" and p["chain"][-1] == "Skeletal system.g" and "Costal" not in p["name"]:
        v = V[l["v0"]:l["v0"] + l["vn"]]; n = split_side(p["name"])[0]; bp.append(v); bl.append(seg(n, v[:, 1], v[:, 1].min(), v[:, 1].max()).astype(object))
bt, bl = cKDTree(np.concatenate(bp)), np.concatenate(bl)
SKM = [("Frontal region", "front"), ("Temporal region", "tempes"), ("Orbital|brow|lashes|Infra-orbital", "yeux"), ("Nasal", "nez"), ("uricular|uricle|helix|Helix|Tragus|tragus|conchae|Concha|concha|Scapha|scaphae|Lobule|fossae|Triangular fossa|antihelica|tragic", "oreilles"), ("Oral|Labial|labial|Philtrum|mouth|lip|Mentolabial", "bouche"), ("Mental region|Parotideo|Buccal", "machoire"), ("Occipital", "occiput"), ("Posterior region of neck", "nuque"), ("Submandibular|Submental|Muscular tri|Carotid", "gorge"), ("Pectoral|Mammary|Inframammary|Presternal", "pectoraux"), ("Scapular|Infrascapular|Interscapular|auscultation", "scapulaire"), ("Lumbar", "lombaire"), ("Gluteal", "fessiere"), ("Popliteal fossa|Posterior region of knee", "poplite"), ("Posterior region of leg", "mollet"), ("^Palm$|Palmar surf", "paume"), ("Sole|Plantar surf|Heel", "plante"), ("Anal|Urogenital|Hypogastric|Inguinal|Pubic", "pelvienne")]
sp, sl = [], []
for p, l in zip(P, L):
    if p["kind"] == "s" and "Regions of human body.g" in p["chain"]:
        n = split_side(p["name"])[0]; k = next((b for a, b in SKM if re.search(a, n)), ""); v = V[l["v0"]:l["v0"] + l["vn"]][::3]; sp.append(v); sl += [k] * len(v)
st, sl = cKDTree(np.concatenate(sp)), np.array(sl, object)
LIMB = set("epaule bras coude avant-bras poignet main doigts hanche cuisse genou jambe cheville pied orteils".split())
SURF = {"graisse", "muscles", "fascias", "peau", "tendons", "articulations", "squelette", "arteres", "veines", "nerfs", "lymphatique", "attaches", "sens"}
def regions(v, n, s):
    q = v[np.linspace(0, len(v) - 1, min(len(v), 260)).astype(int)]; b = bl[bt.query(q)[1]]; k = sl[st.query(q)[1]] if s in SURF else np.full(len(q), "", object); x, y, z = np.abs(q[:, 0]), q[:, 1], q[:, 2]; c = collections.Counter(); N = len(q)
    trunk = np.array([a not in LIMB or (a == "hanche" and xx < .1 and yy > .86) or (a == "epaule" and xx < .1) for a, xx, yy in zip(b, x, y)]) & (y < np.where(x < .088, np.where(z > -.02, 1.405, 1.425), 1.47))
    for a, tr, kk, yy, zz, xx in zip(b, trunk, k, y, z, x):
        if tr:
            r = "thorax" if yy > 1.205 else "abdomen" if yy > .985 else "bassin"; c[r] += 1
            if zz < -.055 and s in ("muscles", "fascias", "peau", "squelette", "tendons", "articulations", "attaches"): c["dos"] += 1
            if zz < -.03 and .985 < yy < 1.13: c["lombaire"] += 1
            if kk in ("pectoraux", "scapulaire", "fessiere", "pelvienne"): c[kk] += 1
        else:
            if a in ("cou",) or (a in ("thorax", "machoire", "crane", "face") and 1.4 < yy < 1.53 and xx < .09 and a != "machoire"): c["cou"] += 1; c["gorge" if zz > -.02 else "nuque"] += 1
            elif a in ("crane", "face", "machoire"): c[a] += 1
            elif a == "thorax": c["thorax"] += 1
            else: c[a] += 1
            if kk in ("front", "tempes", "yeux", "nez", "oreilles", "bouche", "machoire", "occiput") and yy > 1.49 and a not in ("cou",): c[kk] += .8
            if kk == "poplite" and a == "genou" or kk == "mollet" and a == "jambe" and zz < -.03 or kk == "paume" and a in ("main", "doigts", "poignet") or kk == "plante" and a in ("pied", "orteils", "cheville") or kk == "fessiere" and a in ("hanche", "cuisse") and zz < -.02 or kk in ("scapulaire", "pectoraux") and a == "epaule": c[kk] += 1
    fac = {"front", "tempes", "yeux", "nez", "oreilles", "bouche", "occiput", "poplite", "mollet", "paume", "plante", "fessiere", "scapulaire", "pectoraux", "pelvienne", "gorge", "nuque", "dos", "lombaire"}
    out = [(k, m / N) for k, m in c.most_common() if m / N >= (.3 if k in fac else .1 if k in LIMB else .22)]
    return out or [(c.most_common(1)[0][0], 1.)]
FORCE = [("(Subcutaneous tissue|Dermis) of head", ["tete", "cou"]), ("(Subcutaneous tissue|Dermis) of trunk", ["tronc"]), ("(Subcutaneous tissue|Dermis) of upper", ["membre-superieur"]), ("(Subcutaneous tissue|Dermis) of lower", ["membre-inferieur"]), ("^Articular cartilages of hand", ["main", "doigts", "poignet"]), ("^Articular cartilages of foot", ["pied", "orteils", "cheville"]), ("endplates|zygapophysial", ["dos", "cou", "lombaire"]), ("^Thoracic cavity|^Pericardium", ["thorax"]), ("^Abdominal cavity|^Peritoneum", ["abdomen"]), ("^Pelvic cavity", ["bassin"]), ("^Cranial cavity", ["crane"]), ("^Vertebral canal", ["dos", "cou", "lombaire"]), ("Femur$", ["cuisse", "hanche", "genou"]), ("Tibia$|Fibula$", ["jambe", "genou", "cheville"]), ("Humerus$", ["bras", "epaule", "coude"]), ("Hip bone$", ["bassin", "hanche"]), ("Scapula$", ["epaule", "scapulaire", "dos"]), ("Clavicle$", ["epaule", "thorax"]), (r"rib$|Sternum|sternum|Xiphoid|Costal cart", ["thorax"]), ("Vertebra T", ["dos", "thorax"]), ("Vertebra L", ["lombaire", "dos", "abdomen"]), ("Vertebra C|Atlas|Axis", ["cou", "nuque"]), ("Sacrum|Coccyx", ["bassin", "dos"]), ("Patella$", ["genou"]), ("Diaphragm$", ["thorax", "abdomen"]), ("(node|nodes)$", None), ("ganglia|Liver|Spleen|Stomach|Kidney|Suprarenal|Pancreas|Gallbladder|colon$|Jejunum|Ileum|Duodenum|omentum", None)]
ORGR = {"Liver": ["abdomen"], "Spleen": ["abdomen"], "Stomach": ["abdomen"], "Mucosa of stomach": ["abdomen"], "Kidney": ["abdomen", "lombaire"], "Suprarenal gland": ["abdomen", "lombaire"], "Pancreas": ["abdomen"], "Gallbladder": ["abdomen"], "Caecum": ["abdomen"], "Ascending colon": ["abdomen"], "Transverse colon": ["abdomen"], "Descending colon": ["abdomen"], "Sigmoid colon": ["bassin", "abdomen"], "Rectum": ["bassin", "pelvienne"], "Jejunum": ["abdomen"], "Ileum": ["abdomen", "bassin"], "Duodenum": ["abdomen"], "Greater omentum": ["abdomen"], "Oesophagus": ["thorax", "cou"], "Urinary bladder": ["bassin", "pelvienne"], "Prostate": ["bassin", "pelvienne"], "Trachea": ["cou", "thorax"], "Thyroid gland": ["cou", "gorge"], "Oropharynx": ["cou", "gorge", "bouche"], "Laryngopharynx": ["cou", "gorge"], "Tongue": ["bouche"], "Ureter": ["abdomen", "bassin"], "Urethra": ["bassin", "pelvienne"], "Sternocleidomastoid muscle": ["cou", "gorge"]}
C, CI, S = [], {}, []; muscle_of = {}
def concept(key, en, p, s):
    if key in CI: return CI[key]
    f = noms.fr(en); CI[key] = len(C); inc = en.startswith("(") and en.endswith(")")
    t = noms.ta2.find(noms.T, en)
    C.append(dict(id=slug(noms.en_(en)) if s != "attaches" else key, fr=f, la=noms.la(en), en=noms.en_(en), ta2=t["ta2"] if t else None, syn=[x for x in noms.SYN.get(en, "").split(",") if x], sys=s, aussi=AUSSI.get(en, []), g=[x[:-2] for x in p["chain"] if x.endswith(".g")], par=split_side(p["chain"][0])[0] if p["chain"] and not p["chain"][0].endswith(".g") else None, inc=inc, src=p["src"], der=p.get("derive"), reg=None))
    return CI[key]
for i, (p, l) in enumerate(zip(P, L)):
    v = V[l["v0"]:l["v0"] + l["vn"]]; n, side = split_side(p["name"]); s = systeme(n, p["chain"], p["kind"]); t = tissu(n, p, s)
    if p["kind"] == "a":
        side = p["side"]; mu = p["muscle"]; bone, bs = split_side(p["bone"] or ""); col = "#D8493F" if p["end"] == "o" else "#3F74D8"
        S.append(dict(id=f"{slug(p['name'])}", c=-1, side=side, sys=s, t="muscle", col=col, col2=None, mu=mu, end=p["end"], bone=bone)); reg = [("", 0)]
    else:
        if side == "m":  # impairs de part et d'autre : noms contenant Left/Right
            pass
        ci = concept(n, n, p, s); reg = ORGR.get(n) or next((r for a, r in FORCE if re.search(a, n)), None); w = [(r, 1.) for r in reg] if reg else regions(v, n, s)
        S.append(dict(id=C[ci]["id"] + ("" if side == "m" else "-" + side), c=ci, side=side, sys=s, t=t, col=couleur(n, t, s, p["chain"]), col2=TIS[noms_sec[0]][0] if (noms_sec := [{"Tendon": "tendon", "Cartilage": "cartilage", "Teeth-roots": "racine", "Dentine": "racine", "Ligament": "ligament", "Skin-in": "derme"}[p["sec"]]] if p["sec"] else None) else None)); reg = w
        if C[ci]["reg"] is None: C[ci]["reg"] = [r for r, _ in reg]
    x = S[-1]; r0 = reg[0][0]; cx = p["c"][0]; top = PAR.get(r0) or r0
    x["reg"] = [r for r, _ in reg]; x["i"] = i
    x["zone"] = "t" if top in ("tete", "cou") else ("b" if top == "membre-superieur" else "j" if top == "membre-inferieur" else "c")
    if x["zone"] in "bj": x["zone"] += "d" if cx < 0 else "g"
    x["cnt"], x["dp"] = PR[i].tolist()
# --- attaches : rattacher au concept musculaire
def norm(a): return re.sub(r"\s+(muscles?|manus)$", "", a.lower().strip("() ")).replace("muscle ", "")
mk = {norm(c["en"]): j for j, c in enumerate(C) if c["sys"] == "muscles"}; miss = collections.Counter()
for x in S:
    if x["c"] < 0:
        k = norm(x["mu"]); j = mk.get(k)
        if j is None: j = next((v for a, v in mk.items() if a.startswith(k) or k.startswith(a)), None)
        if j is None: miss[x["mu"]] += 1
        x["c"] = j if j is not None else -1; ln = P[x["i"]]; x["zone"] = "t" if ln["c"][1] > 1.45 and abs(ln["c"][0]) < .12 else None
        if x["zone"] is None: b = bl[bt.query(np.array(ln["c"]))[1]]; x["zone"] = ("b" if PAR.get(b) == "membre-superieur" else "j" if PAR.get(b) == "membre-inferieur" else "c"); x["zone"] += ("d" if ln["c"][0] < 0 else "g") if x["zone"] in "bj" else ""
print("attaches sans muscle:", dict(miss))
# --- profondeur 0 (surface) -> 1 (profond)
RANG = dict(peau=0, graisse=.04, cavites=.74, fascias=.1, veines=.42, muscles=.2, nerfs=.55, arteres=.55, lymphatique=.5, tendons=.72, articulations=.84, squelette=.95, coeur=.85, snc=.97, sens=.7, respiratoire=.8, digestif=.78, urinaire=.82, genital=.7, endocrinien=.8, attaches=.9)
for x in S:
    s, n = x["sys"], C[x["c"]]["en"] if x["c"] >= 0 else ""; d = RANG[s]
    if s == "muscles": d = .16 + .42 * min(1, max(0, x["cnt"] - .1) / 1.4); x["prof"] = "superficiel" if x["cnt"] < .42 else "intermédiaire" if x["cnt"] < .85 else "profond"
    elif s in ("veines", "nerfs", "arteres"): d = .13 if x["dp"] < .0075 else RANG[s] + .1 * min(1, x["dp"] / .06)
    elif s == "fascias": d = .08
    elif s == "graisse": d = .02 if n.startswith("Dermis") else .05
    elif s == "tendons": d = .62 + .2 * min(1, x["dp"] / .05)
    x["d"] = round(d, 3)
# --- voisinage (distance réelle < 3 mm entre sommets échantillonnés)
pts, own = [], []
for k, x in enumerate(S):
    if x["sys"] in ("attaches", "peau", "graisse", "cavites"): continue
    l = L[x["i"]]; v = V[l["v0"]:l["v0"] + l["vn"]]; q = v[np.linspace(0, len(v) - 1, min(len(v), 700)).astype(int)]; pts.append(q); own.append(np.full(len(q), k))
pts, own = np.concatenate(pts), np.concatenate(own); tr = cKDTree(pts); d, j = tr.query(pts, k=24, distance_upper_bound=.004, workers=8)
ct = collections.defaultdict(collections.Counter); ii, jj = np.nonzero(np.isfinite(d)); A, B = own[ii], own[j[ii, jj]]; m = A != B
for a, b in zip(A[m], B[m]): ct[a][b] += 1
for k, x in enumerate(S): x["vois"] = [int(b) for b, c in ct[k].most_common(16) if c > 2]
# peau : ce qui se trouve juste dessous ; cavités : ce qu'elles contiennent, ou ce qui les borde pour les articulations
import volumes
F = np.fromfile(WORK / "lod/detail.u32", np.uint32).reshape(-1, 3)
def groupe(noms, garder=lambda x: True):
    P, O = [], []
    for k, x in enumerate(S):
        if x["sys"] in noms and garder(x): l = L[x["i"]]; v = V[l["v0"]:l["v0"] + l["vn"]]; q = v[np.linspace(0, len(v) - 1, min(len(v), 1500)).astype(int)]; P.append(q); O.append(np.full(len(q), k))
    return cKDTree(np.concatenate(P)), np.concatenate(O)
def compter(v, G, r, k=1):
    d, j = G[0].query(v, k=k, distance_upper_bound=r, workers=8); d, j = d.reshape(len(v), -1), j.reshape(len(v), -1); n = collections.Counter()
    for a in range(d.shape[1]): m = np.isfinite(d[:, a]); n.update(G[1][j[m, a]].tolist())
    return n
G1, G2, G3 = groupe({"muscles"}, lambda x: x.get("prof") != "profond"), groupe({"squelette", "tendons"}), groupe({"veines", "nerfs", "arteres"}, lambda x: x["dp"] < .02)
SOUS = groupe({q[0] for q in SYST} - {"attaches", "peau", "graisse", "cavites"})
for k, x in enumerate(S):
    if x["sys"] not in ("peau", "cavites"): continue
    l = L[x["i"]]; v = np.asarray(V[l["v0"]:l["v0"] + l["vn"]]); q = v[np.linspace(0, len(v) - 1, min(len(v), 2500)).astype(int)]; n = len(q)
    if x["sys"] == "peau":
        m, o, s = compter(q, G1, .035), compter(q, G2, .018), compter(q, G3, .012); x["vois"] = [int(b) for b, c in m.most_common(6) if c > .04 * n] + [int(b) for b, c in o.most_common(4) if c > .08 * n] + [int(b) for b, c in s.most_common(4) if c > .03 * n]
    elif C[x["c"]]["id"].startswith("articular-cavity"): x["vois"] = [int(b) for b, c in compter(q, SOUS, .003, 4).most_common(14) if c > .01 * n]
    else:
        t = F[l["d0"]:l["d0"] + l["dn"]].astype(int); lo, hi = v.min(0) - .006, v.max(0) + .006; g = volumes.Grille(lo, hi, .003); D = g.plein((v, t)); T = []
        for j, y in enumerate(S):
            if y["sys"] in ("attaches", "peau", "graisse", "cavites", "muscles", "tendons", "squelette", "articulations", "fascias", "lymphatique") and not ("thymus" in C[y["c"]]["id"] and C[x["c"]]["id"] == "thoracic-cavity"): continue
            m = L[y["i"]]; w = np.asarray(V[m["v0"]:m["v0"] + m["vn"]]); i = np.round((w - lo) / .003).astype(int); ok = ((i >= 0) & (i < np.array(D.shape))).all(1)
            if ok.sum() < .5 * len(w) or (y["sys"] in ("arteres", "veines", "nerfs") and re.search(r"poumon|segmentaire|intercostale|ténia", C[y["c"]]["fr"], re.I)): continue
            r = D[tuple(i[ok].T)].sum() / len(w)
            if r > .5: T.append((y["sys"] not in ("arteres", "veines", "nerfs"), float(np.prod(w.max(0) - w.min(0))), j))
        T.sort(reverse=True); x["vois"] = [int(j) for a, _, j in T if a][:12] + [int(j) for a, _, j in T if not a][:4]
json.dump(dict(systemes=SYST, regions=REG, concepts=C, structures=S, tissus=TIS, matieres=MAT), open(WORK / "catalogue.json", "w"), ensure_ascii=False)
ids = [x["id"] for x in S]; print(len(C), "concepts", len(S), "structures ; doublons d'identifiant", [k for k, v in collections.Counter(ids).items() if v > 1][:10])
print(collections.Counter(x["sys"] for x in S)); print(collections.Counter(x["zone"] for x in S))
for q in ["femur", "sartorius-muscle", "anterior-cruciate-ligament", "popliteal-artery", "sciatic-nerve", "liver", "trapezius", "descending-part-of-trapezius-muscle", "heart", "left-ventricle", "gluteus-medius-muscle", "soleus-muscle", "median-nerve", "sternocleidomastoid-muscle", "masseter", "thalamus", "great-saphenous-vein", "palm"]:
    for c in C:
        if c["id"] == q: print(q, c["fr"], "|", c["sys"], c["reg"], c["par"])
