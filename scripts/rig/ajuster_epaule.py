"""Cherche les réglages de la ceinture scapulaire (rythme de l'épaule) pour que la scapula glisse sur les côtes sans y entrer.
Mêmes formules que Squelette.bras (src/engine/skeleton/squelette.ts) ; affiche les coefficients à y reporter."""
from ajuster import *
AJ_ = {k: np.array(J[k]["c"], float) for k in ("clavicule-r", "scapula-r")}
def rot(a, deg): t = np.radians(deg); a = u(a); K = np.array([[0, -a[2], a[1]], [a[2], 0, -a[0]], [-a[1], a[0], 0]]); return np.eye(3) + np.sin(t) * K + (1 - np.cos(t)) * K @ K
Y = [0, 1, 0]; PR = [(-20, 0, 0), (-14, 8, 0), (-8, 22, 0), (12, 0, 0), (8, 20, 0), (0, 15, 0), (0, 35, 0), (0, 57, 0), (6, 45, 0), (0, 0, 30), (0, 0, 15), (-14, 40, 0), (-20, 25, 0), (12, 45, 0), (0, 0, 24)]
K0 = dict(cl_pro=.7, cl_U=-.18, cl_elU=.24, cl_ret=0, cl_ante=0, cl_roul=.4, sc_pro=1, sc_U=.03, sc_el=.1, sc_bas=.3, sc_basP=-.15, sc_ret=0)
def pose(k, pro, U, el):
    ret, ante = max(0, -pro), max(0, pro)
    C = rot(Y, pro * k["cl_pro"] + U * k["cl_U"]) @ rot([0, 0, -1], el + U * k["cl_elU"] + ret * k["cl_ret"] + ante * k["cl_ante"]) @ rot([-1, 0, 0], U * k["cl_roul"])
    S = rot(Y, pro * k["sc_pro"] + U * k["sc_U"]) @ rot([-.5, 0, -.866], U + el * k["sc_el"] + ret * k["sc_ret"]) @ rot([-.866, 0, .5], U * k["sc_bas"] + pro * k["sc_basP"]); return C, S
sc, cl = V["scapula-r"][::2], V["clavicule-r"][::2]; C0, A0 = AJ_["clavicule-r"], AJ_["scapula-r"]; COT = [f"cote{i}-r" for i in range(1, 10)]; RIB = {k: V[k][::4] for k in COT}
b0 = {k: dist(k, sc) for k in COT}; r0 = {k: dist("scapula-r", RIB[k]) for k in COT}; q0 = {k: dist(k, cl) for k in COT[:3]}; s0 = dist("scapula-r", cl); m0 = min(v.min() for v in b0.values())
def cout_(k, detail=False, dc=np.zeros(3), da=np.zeros(3)):
    tot, pire = 0, []; c0, a0 = C0 + dc, A0 + da
    for p in PR:
        C, S = pose(k, *p); ac = c0 + C @ (a0 - c0); x = (sc - a0) @ S.T + ac; y = (cl - c0) @ C.T + c0; P = [0]; dm = .014
        for n in COT:
            d = dist(n, x); h = np.maximum(0, np.minimum(b0[n], .0005) - d); dm = min(dm, d.min()); tot += (h ** 2).sum() * 1e6; P.append(h.max()); e = dist("scapula-r", (RIB[n] - ac) @ S + a0); h = np.maximum(0, np.minimum(r0[n], .0005) - e); tot += (h ** 2).sum() * 1e6; P.append(h.max())
            if n in q0: h = np.maximum(0, np.minimum(q0[n], .0005) - dist(n, y)); tot += (h ** 2).sum() * 1e6; P.append(h.max())
        h = np.maximum(0, np.minimum(s0, .0003) - dist("scapula-r", (y - ac) @ S + a0)); tot += (h ** 2).sum() * 1e6; P.append(h.max()); tot += 30 * max(0, (dm - m0) * 1e3 - 2) ** 2; pire.append(round(max(P) * 1000, 1))
    return (tot, pire) if detail else tot
if __name__ == "__main__":
    N = list(K0); ech = np.array([.3, .15, .15, .3, .3, .3, .5, .15, .3, .2, .3, .5]); K0.update(cl_pro=.694, cl_U=-.203, cl_elU=.264, cl_ret=.104, cl_ante=.004, cl_roul=.321, sc_pro=.781, sc_U=.087, sc_el=.097, sc_bas=.189, sc_basP=-.02, sc_ret=-.041)
    x0 = np.array([K0[n] for n in N]); M = len(N); m = .009; dec = lambda z: (dict(zip(N, x0 + z[:M] * ech)), m * np.tanh(z[M:M + 3]), m * np.tanh(z[M + 3:])); f = lambda z: (lambda k, dc, da: cout_(k, False, dc, da))(*dec(z)) + 30 * (z ** 2).sum()
    print("avant", [float(x) for x in cout_(K0, True)[1]]); z = np.zeros(M + 6)
    for _ in range(3): z = minimize(f, z, method="Powell", options=dict(maxiter=2, xtol=.03, ftol=1e-3)).x
    k, dc, da = dec(z); print("après", [float(x) for x in cout_(k, True, dc, da)[1]]); print({a: round(float(b), 3) for a, b in k.items()}); R = {"clavicule-r": [round(float(x), 5) for x in C0 + dc], "scapula-r": [round(float(x), 5) for x in A0 + da]}; print(R, (dc * 1e3).round(1), (da * 1e3).round(1)); json.dump(R, open(Path(__file__).parent / "epaule.json", "w"))
