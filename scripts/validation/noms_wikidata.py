import json,re,unicodedata,sys
S=sys.argv[1]+"/"
W=json.load(open(S+'wd.json'))['results']['bindings']; A=json.load(open('public/data/atlas.json'))
def n(s):
    s=unicodedata.normalize('NFD',s.lower().replace('’',"'").replace('œ','oe').replace('æ','ae')); s=''.join(c for c in s if not unicodedata.combining(c)); s=re.sub(r"\b(l'|d'|le|la|les|de|du|des|muscle|os|the|of|muscles|artere|nerf|veine|\(.*?\))",' ',s); 
    M={'rameau':'branche','canal':'conduit','ventral':'anterieur','ventrale':'anterieur','dorsal':'posterieur','dorsale':'posterieur','communicante':'communiquante','digastique':'digastrique','ganglion':'noeud','noeud':'noeud','cutane':'cutane','faisceau':'tractus','interne':'medial','externe':'lateral','colonne':'corne','pelvien':'pelvis','bassinet':'pelvis','tonsille':'amygdale','amygdales':'amygdale','lobule':'lobe','circonvolution':'gyrus','scissure':'fissure','valvule':'valve','cuspide':'valve','oreillette':'atrium'}
    w=[]
    for x in re.findall(r'[a-z0-9]+',s):
        x=M.get(x,x); x=re.sub(r'(aux|al|ale|ales)$','al',x); x=re.sub(r'(iennes|ienne|iens|ien)$','ien',x); x=re.sub(r'(eurs|eures|eure|eur)$','eur',x); x=re.sub(r'(iques|ique)$','iqu',x); x=re.sub(r'e?s?$','',x); w.append(x)
    return ''.join(sorted(w))
en={}
for b in W: en.setdefault(re.sub(r'\b(muscle|bone|the)\b','',b['en']['value'].lower()).strip(),[]).append(b)
ok=[];ko=[]
for c in A['c']:
    e=re.sub(r'\b(muscle|bone|the)\b','',c[3].lower()).strip()
    if e not in en: continue
    F=set()
    for b in en[e]: F|={b['fr']['value'],*(b.get('alt',{}).get('value','').split('|'))}
    mine={n(c[1]),*(n(x) for x in c[5])}; (ok if mine&{n(x) for x in F if x} else ko).append((c[1],en[e][0]['fr']['value'],c[3]))
print(len(W),'elements Wikidata ;',len(ok)+len(ko),'compares ;',len(ok),'concordants ;',len(ko),'differents'); [print(' ',a,'|',b,'|',e) for a,b,e in ko]
