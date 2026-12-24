"""Utilitaires communs à la chaîne de conversion."""
import json, struct, re, unicodedata, pathlib
import numpy as np
ROOT = pathlib.Path(__file__).resolve().parents[2]
WORK = ROOT / "sources/work"

def slug(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")

def split_side(name):
    m = re.match(r"^(.*)\.([lr])$", name)
    return (m[1].strip(), m[2]) if m else (name.strip(), "m")

# Erreurs de nommage du fichier d'origine : suffixe de côté oublié, inversé, ou deux écritures pour une même structure.
ECRITURES = {"Middle cerebral artery (M3 segment)": "Middle cerebral artery (M3-segment)", "Insular branches of middle cerebral artery (M2)": "Insular branches of middle cerebral artery (M2-segment)"}
ORPHELINS = {"Cochlear nerve", "Common plantar digital branches of medial plantar nerve", "Descending branch of lateral circumflex femoral artery", "Iliocostalis colli muscle", "Intra-articular ligament of head of rib", "Ulnopisiform ligament"}
INVERSES = {"Eyelashes", "Lateral temporomandibular ligament"}
def nom_corrige(name, x=None):
    """Nom corrigé ; x : abscisse du centre (droite du corps en x négatif)."""
    n, c = split_side(name); n = ECRITURES.get(n, n)
    if x is not None and (n in INVERSES or (c == "m" and n in ORPHELINS)): c = "r" if x < 0 else "l"
    return n + ("" if c == "m" else "." + c)

CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
NC = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4, "MAT4": 16}

def read_glb(path):
    """Renvoie {nom: (sommets, triangles)} en coordonnées monde."""
    b = pathlib.Path(path).read_bytes()
    n = struct.unpack("<I", b[12:16])[0]
    g = json.loads(b[20:20 + n]); bin_ = b[20 + n + 8:]
    def acc(i):
        a = g["accessors"][i]; bv = g["bufferViews"][a["bufferView"]]; c = NC[a["type"]]; t = np.dtype(CT[a["componentType"]])
        o = bv.get("byteOffset", 0) + a.get("byteOffset", 0); st = bv.get("byteStride", t.itemsize * c)
        if st == t.itemsize * c: return np.frombuffer(bin_, t, a["count"] * c, o).reshape(-1, c)
        raw = np.frombuffer(bin_, np.uint8, st * (a["count"] - 1) + t.itemsize * c, o)
        ix = np.arange(a["count"])[:, None] * st + np.arange(t.itemsize * c)
        return raw[ix].copy().view(t).reshape(-1, c)
    def local(nd):
        if "matrix" in nd: return np.array(nd["matrix"]).reshape(4, 4).T
        M = np.eye(4); x, y, z, w = nd.get("rotation", [0, 0, 0, 1])
        R = np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)], [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])
        M[:3, :3] = R * np.array(nd.get("scale", [1, 1, 1])); M[:3, 3] = nd.get("translation", [0, 0, 0]); return M
    out = {}
    def walk(i, P):
        nd = g["nodes"][i]; M = P @ local(nd)
        if "mesh" in nd:
            V, T, k = [], [], 0
            for p in g["meshes"][nd["mesh"]]["primitives"]:
                v = acc(p["attributes"]["POSITION"]).astype(np.float64); t = acc(p["indices"]).reshape(-1, 3).astype(np.int64)
                V.append(v @ M[:3, :3].T + M[:3, 3]); T.append(t + k); k += len(v)
            out[nd["name"]] = (np.concatenate(V), np.concatenate(T))
        for c in nd.get("children", []): walk(c, M)
    for r in g["scenes"][g.get("scene", 0)]["nodes"]: walk(r, np.eye(4))
    return out

def weld(v, t, tol=1e-6):
    """Fusionne les sommets confondus et retire les triangles dégénérés."""
    k = np.round(v / tol).astype(np.int64)
    _, first, inv = np.unique(k, axis=0, return_index=True, return_inverse=True)
    t = inv.reshape(-1)[t]
    ok = (t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])
    return v[first], t[ok], ok
