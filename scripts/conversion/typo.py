"""Typographie française des textes publiés : apostrophes courbes et espaces insécables. python3 scripts/conversion/typo.py corrige les fichiers déjà publiés."""
import json, re, pathlib
def fr(s: str) -> str:
    s = re.sub(r"(?<=[A-Za-zÀ-ÿŒœ])'(?=[A-Za-zÀ-ÿŒœ])", "’", s)
    return re.sub(r"« ", "«\u00a0", re.sub(r"(?<=[^\W_]) (?=[;:?!»%](?:[\s,.)]|$))|(?<=[»)’%°]) (?=[;:?!»%](?:[\s,.)]|$))", "\u00a0", s))
def profond(x):
    return fr(x) if isinstance(x, str) else [profond(y) for y in x] if isinstance(x, list) else {k: profond(v) for k, v in x.items()} if isinstance(x, dict) else x
def atlas(a: dict) -> dict:
    a["sys"] = [[s[0], fr(s[1]), *s[2:]] for s in a["sys"]]; a["reg"] = [[r[0], fr(r[1]), *r[2:]] for r in a["reg"]]; a["g"] = [[g[0], fr(g[1]), *g[2:]] for g in a["g"]]
    for c in a["c"]: c[1] = fr(c[1]); c[5] = [fr(x) for x in c[5]]
    return a
def fiches(f: dict) -> dict:
    f["t"] = profond(f["t"]); f["g"] = [[g[0], fr(g[1]), g[2], g[3], [fr(x) for x in g[4]], g[5], *[fr(x) for x in g[6:]]] for g in f["g"]]; f["x"] = [[x[0], fr(x[1]), fr(x[2]) if isinstance(x[2], str) else x[2], *x[3:]] for x in f.get("x", [])]; return f
if __name__ == "__main__":
    R = pathlib.Path(__file__).resolve().parents[2] / "public/data"
    for n, f in (("atlas", atlas), ("fiches", fiches), ("reliefs", lambda d: {k: [[fr(x[0]), *x[1:]] for x in v] for k, v in d.items()})):
        p = R / f"{n}.json"; p.write_text(json.dumps(f(json.loads(p.read_text())), ensure_ascii=False, separators=(",", ":")))
