"""Lecture de la table TA2 multilingue livrée avec Z-Anatomy."""
from common import ROOT
def load():
    T = {}
    for line in open(ROOT / "sources/zanatomy/TA2.csv", encoding="utf-8-sig"):
        f = line.strip().strip('"').split(";")
        if len(f) >= 4 and f[0] != "TA2ID":
            T.setdefault(f[1].strip().lower(), dict(ta2=f[0].strip(), en=f[1].strip(), la=f[2].strip(), fr=f[3].strip()))
    return T
def find(T, name):
    k = name.strip().lower(); s = k.strip("()").strip()
    for q in (k, s, "(" + s + ")", s.rstrip("*' "), s.replace("  ", " ")):
        if q in T: return T[q]
    return None
