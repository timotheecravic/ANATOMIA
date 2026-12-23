"""Génère docs/ROADMAP.md : une ligne par exigence du cahier des charges, avec identifiant stable et état.
Les états viennent de docs/roadmap-status.json : clé = section ("S20") ou exigence ("S20-014")."""
import json, re, collections, pathlib
root = pathlib.Path(__file__).resolve().parents[2]
spec = (root / "docs/MASTER_SPEC.md").read_text().splitlines()
f = root / "docs/roadmap-status.json"
status = json.loads(f.read_text()) if f.exists() else {}
ETATS = {"todo": "À réaliser", "doing": "En cours", "check": "À vérifier", "done": "Terminée et vérifiée",
         "partial": "Partiellement réalisée", "blocked": "Bloquée par une dépendance identifiée"}
sec, title, sub, n, rows, count = None, "", "", 0, [], collections.Counter()
for line in spec:
    m = re.match(r"^#{1,2} (\d+)\. (.+)", line)
    if m:
        sec, title, sub, n = int(m[1]), m[2].strip(), "", 0
        if sec: rows.append(f"\n## S{sec:02d} — {title.capitalize()}\n\n| Id | Exigence | État | Note |\n|---|---|---|---|")
        continue
    if not sec or sec in (45, 47, 48): 
        continue
    h = re.match(r"^#{2,3} (.+)", line)
    if h: sub = h[1].strip(); continue
    b = re.match(r"^\s*(?:-|\d+\.) (.+)", line)
    if b:
        n += 1
        i = f"S{sec:02d}-{n:03d}"
        s = status.get(i) or status.get(f"S{sec:02d}/{sub}") or status.get(f"S{sec:02d}") or "todo"
        s, note = s if isinstance(s, list) else (s, "")
        count[s] += 1
        rows.append(f"| {i} | {(sub + ' › ') if sub else ''}{b[1].strip().rstrip('.')} | {ETATS[s]} | {note} |")
total = sum(count.values())
head = ["# Feuille de route d'ANATOMIA", "", "Fichier généré par `scripts/validation/roadmap.py` à partir de `MASTER_SPEC.md` et de `roadmap-status.json`.", "",
        "| État | Nombre |", "|---|---|"] + [f"| {ETATS[k]} | {count[k]} |" for k in ETATS] + [f"| **Total** | **{total}** |"]
(root / "docs/ROADMAP.md").write_text("\n".join(head + rows) + "\n")
print({ETATS[k]: v for k, v in count.items()}, total)
