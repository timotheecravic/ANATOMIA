"""Fichiers binaires publiés : différences entre voisins, octets rangés par colonnes, puis gzip.
Les hébergeurs ne compressent pas les .bin ; le navigateur les ouvre avec src/services/assets/binaire.ts (opérations inverses)."""
import gzip
import numpy as np
def ecrire(chemin, octets): chemin.write_bytes(gzip.compress(bytes(octets), 9, mtime=0)); return chemin.stat().st_size
def colonnes16(a):
    """Entiers 16 bits (n, c) : écart avec la ligne d'avant, signe replié, octets faibles puis forts, colonne par colonne."""
    d = np.diff(a.astype(np.int32), axis=0, prepend=0).astype(np.int16).astype(np.int32); z = ((d << 1) ^ (d >> 31)).astype(np.uint16).T; return np.concatenate([(z & 255).astype(np.uint8).ravel(), (z >> 8).astype(np.uint8).ravel()]).tobytes()
def colonnes8(a): return np.diff(a.astype(np.int16), axis=0, prepend=0).astype(np.uint8).T.copy().tobytes()
def couches(t):
    """Volume (z, y, x) : écart avec la couche d'avant."""
    return np.diff(t.astype(np.int16), axis=0, prepend=0).astype(np.uint8).tobytes()
