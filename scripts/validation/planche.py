"""Assemble les captures : planche.py <dossier> <sortie.png> <mouvements par ligne> <images par mouvement> [largeur d'image]"""
import json, sys
from PIL import Image, ImageDraw
d, o, c, n = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); w = int(sys.argv[5]) if len(sys.argv) > 5 else 300
ids = sys.argv[6].split(',') if len(sys.argv) > 6 else json.load(open(d + '/liste.json')); I = [[Image.open(f'{d}/{i}-{k}.png').convert('RGB') for k in range(n)] for i in ids]; h = int(w * I[0][0].height / I[0][0].width)
P = Image.new('RGB', ((w * n + 6) * c, (h + 6) * -(-len(ids) // c)), '#888'); D = ImageDraw.Draw(P)
for j, (i, l) in enumerate(zip(ids, I)):
    x, y = (j % c) * (w * n + 6), (j // c) * (h + 6)
    for k, im in enumerate(l): P.paste(im.resize((w, h), Image.LANCZOS), (x + k * w, y))
    D.text((x + 6, y + 4), i, fill='#c00')
P.save(o)
