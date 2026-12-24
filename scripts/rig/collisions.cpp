// Mesure ce qui se traverse pendant les mouvements : tissus dans les os, os dans les os, muscles entre eux.
// clang++ -O3 -std=c++17 -I scripts/optimization scripts/rig/collisions.cpp -o sources/work/bin/collisions
// collisions <dossier lod> <dossier rig> <sortie> [0 : tissus et os, 1 : muscles entre eux aussi, 2 : os seulement, 3 : écrit les champs de distance, 4 : muscles entre eux seulement, 5 : champs des os obstacles pour l'affichage, 6 : os que chaque sommet doit éviter] [une pose sur n pour les muscles = 5]   (poses : scripts/rig/poses.mjs ; tables : scripts/rig/collisions.py)
#include "bvh.hpp"
#include <map>
#include <mutex>
#include <sstream>
struct P { int v0, vn, d0, dn, l0, ln, type, seg, mu, clos; string id; };
struct Q4 { float x, y, z, w; };
static V3 rot(Q4 q, V3 v) { V3 u{q.x, q.y, q.z}, a = cross(u, v) + v * q.w; return v + cross(u, a) * 2; }
struct Os { Q4 q; V3 t; };
struct Grille { float pas = 0; bool mir = false; V3 o; int nx = 0, ny, nz; vector<float> d; };
float PAS = .002f, LOIN = .014f;
static float lireG(const Grille& g, V3 p) {
  if (!g.nx) return LOIN; float x = (p.x - g.o.x) / PAS, y = (p.y - g.o.y) / PAS, z = (p.z - g.o.z) / PAS; if (x < 0 || y < 0 || z < 0 || x >= g.nx - 1 || y >= g.ny - 1 || z >= g.nz - 1) return LOIN;
  int i = x, j = y, k = z; x -= i; y -= j; z -= k; auto D = [&](int a, int b, int c) { return g.d[((k + c) * g.ny + j + b) * (size_t)g.nx + i + a]; }; auto m = [](float a, float b, float t) { return a + (b - a) * t; };
  return m(m(m(D(0, 0, 0), D(1, 0, 0), x), m(D(0, 1, 0), D(1, 1, 0), x), y), m(m(D(0, 0, 1), D(1, 0, 1), x), m(D(0, 1, 1), D(1, 1, 1), x), y), z);
}
int main(int c, char** a) {
  string L = a[1], R = a[2]; int mode = c > 4 ? atoi(a[4]) : 0; if (mode == 5) PAS = .003f, LOIN = .020f; bool mous = mode == 1 || mode == 4; int un = c > 5 ? atoi(a[5]) : 5; auto X = rd<V3>(L + "/pos.f32"), N = rd<V3>(L + "/nor.f32"); auto I = rd<uint32_t>(L + "/detail.u32"), J = rd<uint32_t>(L + "/leger.u32"); auto W = rd<uint8_t>(R + "/poids.u8"); auto B = rd<float>(R + "/poses.bin");
  vector<P> M; { ifstream f(R + "/pieces.txt"); P x; while (f >> x.v0 >> x.vn >> x.d0 >> x.dn >> x.l0 >> x.ln >> x.type >> x.seg >> x.mu >> x.clos >> x.id) M.push_back(x); }
  vector<string> S; { ifstream f(R + "/segments.txt"); string l; while (getline(f, l)) S.push_back(l); } int ns = S.size(), nm = 0; for (auto& m : M) nm = max(nm, m.mu + 1); vector<string> noms;
  { ifstream f(R + "/poses.json"); string s((istreambuf_iterator<char>(f)), {}); size_t p = s.find("[", s.find("\"noms\"")); while ((p = s.find('"', p + 1)) != string::npos) { size_t e = s.find('"', p + 1); if (e == string::npos) break; string w = s.substr(p + 1, e - p - 1); if (w.find('@') != string::npos) noms.push_back(w); p = e; if (s[p + 1] == ']') break; } }
  int np = noms.size(); printf("%d poses, %d segments, %d pièces\n", np, ns, (int)M.size());
  auto os = [&](int p, int s) { const float* b = &B[(size_t)p * ns * 7 + s * 7]; return Os{{b[0], b[1], b[2], b[3]}, {b[4], b[5], b[6]}}; }; auto gonf = [&](int p, int m) { return m < 0 ? 0.f : B[(size_t)np * ns * 7 + (size_t)p * nm + m]; };
  // distance signée autour de chaque segment, dans sa position de repos
  vector<Grille> G(ns); vector<vector<int>> SP(ns); for (int i = 0; i < (int)M.size(); i++) if (M[i].type == 4 && M[i].seg >= 0) SP[M[i].seg].push_back(i);
  par(ns, [&](int s) {
    if (SP[s].empty()) return; vector<BVH> T; V3 lo{9, 9, 9}, hi{-9, -9, -9};
    for (int i : SP[s]) { auto& m = M[i]; BVH b; for (int k = 0; k < m.dn; k++) { V3 x = X[m.v0 + I[(m.d0 + k) * 3]], y = X[m.v0 + I[(m.d0 + k) * 3 + 1]], z = X[m.v0 + I[(m.d0 + k) * 3 + 2]]; b.t.push_back({x, y - x, z - x, i}); } if (b.t.empty()) continue; b.build(); lo = {min(lo.x, b.n[0].lo.x), min(lo.y, b.n[0].lo.y), min(lo.z, b.n[0].lo.z)}; hi = {max(hi.x, b.n[0].hi.x), max(hi.y, b.n[0].hi.y), max(hi.z, b.n[0].hi.z)}; T.push_back(std::move(b)); }
    Grille& g = G[s]; g.o = lo - V3{.012f, .012f, .012f}; V3 e = hi - lo; g.nx = (int)((e.x + .024f) / PAS) + 2; g.ny = (int)((e.y + .024f) / PAS) + 2; g.nz = (int)((e.z + .024f) / PAS) + 2; g.d.assign((size_t)g.nx * g.ny * g.nz, LOIN);
    for (auto& b : T) for (int k = 0; k < g.nz; k++) for (int j = 0; j < g.ny; j++) for (int i = 0; i < g.nx; i++) { V3 p = g.o + V3{i * PAS, j * PAS, k * PAS}; auto& n = b.n[0]; if (p.x < n.lo.x - (LOIN - .001f) || p.y < n.lo.y - (LOIN - .001f) || p.z < n.lo.z - (LOIN - .001f) || p.x > n.hi.x + (LOIN - .001f) || p.y > n.hi.y + (LOIN - .001f) || p.z > n.hi.z + (LOIN - .001f)) continue; float d = b.pres(p, LOIN); bool in = p.x > n.lo.x && p.y > n.lo.y && p.z > n.lo.z && p.x < n.hi.x && p.y < n.hi.y && p.z < n.hi.z && b.dedans(p); float v = in ? -d : d; float& r = g.d[((size_t)k * g.ny + j) * g.nx + i]; r = min(r, v); }
  });
  if (mode == 3 || mode == 5) { ofstream o(a[3], ios::binary); for (auto& g : G) { int h[4] = {g.nx, g.ny, g.nz, 0}; o.write((char*)h, 16); o.write((char*)&g.o, 12); o.write((char*)g.d.data(), g.d.size() * 4); } return 0; }
  // mêmes champs et même calcul que le shader (src/engine/materials/shaders.ts) : grille de 3 mm codée sur 8 bits, côté gauche en miroir
  vector<Grille> H(ns); bool pousse = mode != 6 && !getenv("SANS_POUSSEE"); { ifstream o(R + "/obstacles.bin", ios::binary); for (int s = 0; s < ns && o; s++) { int h[4]; o.read((char*)h, 16); auto& g = H[s]; o.read((char*)&g.o, 12); g.nx = h[0]; g.ny = h[1]; g.nz = h[2]; g.mir = h[3]; g.d.resize((size_t)g.nx * g.ny * g.nz); o.read((char*)g.d.data(), g.d.size() * 4); } }
  auto lireH = [&](const Grille& g, V3 p) { if (g.mir) p.x = -p.x; float x = (p.x - g.o.x) / .003f, y = (p.y - g.o.y) / .003f, z = (p.z - g.o.z) / .003f; if (x < 0 || y < 0 || z < 0 || x >= g.nx - 1 || y >= g.ny - 1 || z >= g.nz - 1) return .012f; int i = x, j = y, k = z; x -= i; y -= j; z -= k; auto D = [&](int a, int b, int c) { return g.d[((k + c) * g.ny + j + b) * (size_t)g.nx + i + a]; }; auto m = [](float a, float b, float t) { return a + (b - a) * t; }; return m(m(m(D(0, 0, 0), D(1, 0, 0), x), m(D(0, 1, 0), D(1, 1, 0), x), y), m(m(D(0, 0, 1), D(1, 0, 1), x), m(D(0, 1, 1), D(1, 1, 1), x), y), z); };
  auto gradH = [&](const Grille& g, V3 p) { const float e = .003f; V3 d{lireH(g, {p.x + e, p.y, p.z}) - lireH(g, {p.x - e, p.y, p.z}), lireH(g, {p.x, p.y + e, p.z}) - lireH(g, {p.x, p.y - e, p.z}), lireH(g, {p.x, p.y, p.z + e}) - lireH(g, {p.x, p.y, p.z - e})}; float l = sqrtf(dot(d, d)); return l > 1e-6f ? d * (1 / l) : V3{0, 0, 0}; };
  static const float MO = getenv("MO") ? atof(getenv("MO")) : .005f; static const int IT = getenv("IT") ? atoi(getenv("IT")) : 4;
  auto ouv = [&](int p, int s) { return B[(size_t)np * (ns * 7 + nm) + (size_t)p * ns + s]; };
  auto repousser = [&](int p, const vector<Os>& O, const uint8_t* w, V3 x0, V3 y) {
    for (int t = 0; t < IT; t++) { bool fini = true; for (int i = 0; i < 4; i++) { int s = w[i]; if ((i && s == w[0]) || !H[s].nx) continue; auto& g = H[s]; Q4 q = O[s].q; V3 l = rot({-q.x, -q.y, -q.z, q.w}, y - O[s].t); float d = lireH(g, l); if (d >= MO) continue; float d0 = lireH(g, x0), but = d0 > 0 ? max(MO * (1 - expf(-d0 / MO)), .0018f * ouv(p, s)) : d0; if (d >= but - .0001f) continue; but = max(but, min(.003f, but - d)); fini = false;
      V3 a = gradH(g, l), b = gradH(g, x0); float k = min(1.f, max(0.f, (-d - .002f) / .010f)); V3 v = a * (1 - k) + b * k; if (dot(a, b) < 0) v = a * .3f + b; float n = sqrtf(dot(v, v)); if (n < 1e-4f) continue; y = y + rot(q, v * (1 / n)) * (but - d); } if (fini) break; }
    return y; };
  auto pose = [&](int p, const vector<Os>& O, const P& m, int k) {
    int v = m.v0 + k; const uint8_t* w = &W[(size_t)v * 8]; V3 x = X[v], n = N[v]; float f[4] = {w[4] / 255.f, w[5] / 255.f, w[6] / 255.f, 0}; f[3] = max(0.f, 1 - f[0] - f[1] - f[2]); if (f[3] < .002f) f[3] = 0; Q4 ref = O[w[0]].q; float r[4] = {0}, d[4] = {0};
    for (int i = 0; i < 4; i++) { if (f[i] <= 0) continue; Q4 q = O[w[i]].q; V3 t = O[w[i]].t; float s = q.x * ref.x + q.y * ref.y + q.z * ref.z + q.w * ref.w < 0 ? -f[i] : f[i]; r[0] += q.x * s; r[1] += q.y * s; r[2] += q.z * s; r[3] += q.w * s; d[0] += .5f * (t.x * q.w + t.y * q.z - t.z * q.y) * s; d[1] += .5f * (t.y * q.w + t.z * q.x - t.x * q.z) * s; d[2] += .5f * (t.z * q.w + t.x * q.y - t.y * q.x) * s; d[3] += -.5f * (t.x * q.x + t.y * q.y + t.z * q.z) * s; }
    float l = 1 / sqrtf(r[0] * r[0] + r[1] * r[1] + r[2] * r[2] + r[3] * r[3]); Q4 q{r[0] * l, r[1] * l, r[2] * l, r[3] * l}; for (float& z : d) z *= l; float g = gonf(p, m.mu);
    if (w[7] == 255 || (f[1] == 0 && g == 0)) { V3 u{q.x, q.y, q.z}, e{d[0], d[1], d[2]}, y = rot(q, x) + (e * q.w - u * d[3] + cross(u, e)) * 2; return pousse && w[7] != 255 ? repousser(p, O, w, x, y) : y; }
    float h = w[7] / 255.f * .051f; V3 c0 = x - n * h, s{0, 0, 0}; for (int i = 0; i < 4; i++) if (f[i] > 0) s = s + (rot(O[w[i]].q, c0) + O[w[i]].t) * f[i]; V3 y = s + rot(q, n) * (h * (1 + g)); return pousse && m.type != 4 ? repousser(p, O, w, x, y) : y;
  };
  if (mode == 6) { // pour chaque sommet, les os qu'il traverserait sans correction (ou qu'il frôle au repos), du plus gênant au moins gênant
    vector<uint8_t> Z(X.size() * 4, 255); vector<int> ob; for (int s = 0; s < ns; s++) if (H[s].nx) ob.push_back(s); vector<vector<Os>> OO; for (int p = 0; p < np; p++) if (p % 3 == 0 || noms[p].find("°") != string::npos) { vector<Os> O(ns); for (int s = 0; s < ns; s++) O[s] = os(p, s); OO.push_back(O); }
    vector<int> PP; for (int p = 0; p < np; p++) if (p % 3 == 0 || noms[p].find("°") != string::npos) PP.push_back(p);
    par(M.size(), [&](int i) { auto& m = M[i]; if (!(m.type == 1 || m.type == 2 || m.type == 3 || m.type == 7)) return; vector<float> besoin(ns); vector<V3> Y(m.vn); vector<vector<float>> D(ob.size()); vector<char> actif(ob.size(), 0); vector<vector<float>> F(ob.size());
      for (size_t o = 0; o < ob.size(); o++) { F[o].assign(m.vn, 0); D[o].resize(m.vn); for (int k = 0; k < m.vn; k++) { float d = D[o][k] = lireH(H[ob[o]], X[m.v0 + k]); if (d < .010f) F[o][k] = (.010f - max(d, 0.f)) * .02f; } }
      for (size_t t = 0; t < PP.size(); t++) { auto& O = OO[t]; V3 lo{9, 9, 9}, hi{-9, -9, -9}; for (int k = 0; k < m.vn; k++) { V3 y = Y[k] = pose(PP[t], O, m, k); lo = {min(lo.x, y.x), min(lo.y, y.y), min(lo.z, y.z)}; hi = {max(hi.x, y.x), max(hi.y, y.y), max(hi.z, y.z)}; }
        for (size_t o = 0; o < ob.size(); o++) { int s = ob[o]; auto& g = H[s]; V3 c = {g.o.x + g.nx * .0015f, g.o.y + g.ny * .0015f, g.o.z + g.nz * .0015f}, e = {g.nx * .0015f, g.ny * .0015f, g.nz * .0015f}; if (g.mir) c.x = -c.x; float ray = sqrtf(dot(e, e)); c = rot(O[s].q, c) + O[s].t; if (c.x + ray < lo.x || c.y + ray < lo.y || c.z + ray < lo.z || c.x - ray > hi.x || c.y - ray > hi.y || c.z - ray > hi.z) continue; Q4 q = O[s].q, qi{-q.x, -q.y, -q.z, q.w};
          for (int k = 0; k < m.vn; k++) { const uint8_t* w = &W[(size_t)(m.v0 + k) * 8]; if (w[0] == s && w[4] >= 254) continue; V3 u = Y[k] - c; if (dot(u, u) > ray * ray) continue; float d = lireH(g, rot(qi, Y[k] - O[s].t)); if (d >= MO) continue; float d0 = D[o][k], but = d0 > 0 ? MO * (1 - expf(-d0 / MO)) : d0; if (but - d > .0003f) F[o][k] = max(F[o][k], but - d + .001f); } } }
      for (int k = 0; k < m.vn; k++) for (int c = 0; c < 4; c++) { int b = -1; float f = 0; for (size_t o = 0; o < ob.size(); o++) if (F[o][k] > f) { f = F[o][k]; b = o; } if (b < 0) break; Z[(size_t)(m.v0 + k) * 4 + c] = ob[b]; F[b][k] = 0; } });
    ofstream o(a[3], ios::binary); o.write((char*)Z.data(), Z.size()); return 0; }
  struct R1 { int n = 0, tot = 0; float max = 0; int pose = 0; double somme = 0; }; map<pair<int, int>, R1> RS; vector<array<double, 3>> PM(np, {0, 0, 0}); mutex mu; vector<vector<float>> repos(M.size());
  vector<pair<V3, V3>> BO(ns); for (int s = 0; s < ns; s++) if (G[s].nx) BO[s] = {G[s].o, G[s].o + V3{G[s].nx * PAS, G[s].ny * PAS, G[s].nz * PAS}};
  // profondeur au repos : ce que le modèle d'origine fait déjà se toucher n'est pas compté
  auto prof = [&](const vector<Os>& O, V3 x, int s) { V3 p = x - O[s].t; Q4 q = O[s].q; return lireG(G[s], rot({-q.x, -q.y, -q.z, q.w}, p)); };
  vector<Os> O0(ns); for (int s = 0; s < ns; s++) O0[s] = os(0, s); vector<vector<int>> cand(M.size());
  par(np, [&](int p) {
    if (!p || mode == 4) return; vector<Os> O(ns); for (int s = 0; s < ns; s++) O[s] = os(p, s); map<pair<int, int>, R1> loc; array<double, 3> tot{0, 0, 0};
    vector<array<V3, 2>> bb(ns); for (int s = 0; s < ns; s++) if (G[s].nx) { V3 lo{9, 9, 9}, hi{-9, -9, -9}; for (int k = 0; k < 8; k++) { V3 v = rot(O[s].q, {k & 1 ? BO[s].second.x : BO[s].first.x, k & 2 ? BO[s].second.y : BO[s].first.y, k & 4 ? BO[s].second.z : BO[s].first.z}) + O[s].t; lo = {min(lo.x, v.x), min(lo.y, v.y), min(lo.z, v.z)}; hi = {max(hi.x, v.x), max(hi.y, v.y), max(hi.z, v.z)}; } bb[s] = {lo, hi}; }
    for (int i = 0; i < (int)M.size(); i++) { auto& m = M[i]; if (m.type < 1 || m.type > 4 || (mode == 2 && m.type != 4)) continue; int pas = m.type == 4 ? 3 : 2;
      for (int k = 0; k < m.vn; k += pas) { V3 x = pose(p, O, m, k); for (int s = 0; s < ns; s++) { if (s == m.seg || !G[s].nx) continue; auto& b = bb[s]; if (x.x < b[0].x || x.y < b[0].y || x.z < b[0].z || x.x > b[1].x || x.y > b[1].y || x.z > b[1].z) continue; float d = prof(O, x, s); if (d > -.0008f) continue; float d0 = min(0.f, lireG(G[s], X[m.v0 + k])), e = d0 - d; if (e < .0012f) continue; auto& r = loc[{i, s}]; r.n++; r.somme += e; if (e > r.max) { r.max = e; r.pose = p; } tot[m.type == 4] += e; } } }
    lock_guard<mutex> l(mu); PM[p] = tot; for (auto& [k, r] : loc) { auto& t = RS[k]; t.tot += r.n; t.somme += r.somme; if (r.max > t.max) { t.max = r.max; t.pose = r.pose; t.n = r.n; } }
  });
  ofstream f(a[3]); double A = 0, Bq = 0; int n2 = 0, n5 = 0; for (auto& [k, r] : RS) { f << "os\t" << M[k.first].id << "\t" << M[k.first].type << "\t" << S[k.second] << "\t" << r.max * 1000 << "\t" << r.somme << "\t" << r.n << "\t" << M[k.first].vn << "\t" << noms[r.pose] << "\n"; (M[k.first].type == 4 ? Bq : A) += r.somme; n2 += r.max > .002f; n5 += r.max > .005f; }
  for (int p = 1; p < np; p++) f << "pose\t" << noms[p] << "\t" << PM[p][0] << "\t" << PM[p][1] << "\n";
  printf("tissus dans les os : %.1f m cumulés ; os dans les os : %.1f ; couples > 2 mm : %d, > 5 mm : %d\n", A, Bq, n2, n5);
  if (!mous) return 0;
  // muscles et tendons entre eux : points échantillonnés, comparés à la position de repos
  vector<int> T; for (int i = 0; i < (int)M.size(); i++) if ((M[i].type == 1 || M[i].type == 2) && M[i].clos && M[i].ln > 8) T.push_back(i); int nt = T.size(); map<pair<int, int>, R1> SS; vector<double> PS(np, 0); map<pair<int, int>, vector<float>> D0;
  auto passe = [&](int p, function<void(int, int, int, float)> cb) {
    vector<Os> O(ns); for (int s = 0; s < ns; s++) O[s] = os(p, s); vector<BVH> V(nt); vector<vector<V3>> Y(nt);
    for (int q = 0; q < nt; q++) { auto& m = M[T[q]]; Y[q].resize(m.vn); for (int k = 0; k < m.vn; k++) Y[q][k] = pose(p, O, m, k); for (int k = 0; k < m.ln; k++) { V3 x = Y[q][J[(m.l0 + k) * 3]], y = Y[q][J[(m.l0 + k) * 3 + 1]], z = Y[q][J[(m.l0 + k) * 3 + 2]]; V[q].t.push_back({x, y - x, z - x, q}); } V[q].build(); }
    for (int q = 0; q < nt; q++) { auto& m = M[T[q]]; auto& e = V[q].n[0]; int pas = max(1, m.vn / 260); for (int r = 0; r < nt; r++) { if (r == q) continue; auto& g = V[r].n[0]; if (e.lo.x > g.hi.x || e.lo.y > g.hi.y || e.lo.z > g.hi.z || e.hi.x < g.lo.x || e.hi.y < g.lo.y || e.hi.z < g.lo.z) continue; for (int k = 0; k < m.vn; k += pas) { V3 x = Y[q][k]; if (x.x < g.lo.x || x.y < g.lo.y || x.z < g.lo.z || x.x > g.hi.x || x.y > g.hi.y || x.z > g.hi.z) continue; if (V[r].dedans(x)) cb(q, r, k, V[r].pres(x, .03f)); } } }
  };
  map<array<int, 3>, float> Z; passe(0, [&](int q, int r, int k, float d) { Z[{q, r, k}] = d; }); vector<int> choix; for (int p = 1; p < np; p++) if ((un <= 5 && noms[p].find("°") != string::npos) || p % un == 0) choix.push_back(p);
  par(choix.size(), [&](int w) { int p = choix[w]; map<pair<int, int>, R1> loc; double t = 0; passe(p, [&](int q, int r, int k, float d) { auto z = Z.find({q, r, k}); float e = d - (z == Z.end() ? 0 : z->second); if (e < .002f) return; auto& x = loc[{q, r}]; x.n++; x.somme += e; t += e; if (e > x.max) { x.max = e; x.pose = p; } }); lock_guard<mutex> l(mu); PS[p] = t; for (auto& [k, r] : loc) { auto& y = SS[k]; y.somme += r.somme; if (r.max > y.max) { y.max = r.max; y.pose = r.pose; y.n = r.n; } } });
  double tt = 0; n2 = n5 = 0; for (auto& [k, r] : SS) { f << "mou\t" << M[T[k.first]].id << "\t" << M[T[k.second]].id << "\t" << r.max * 1000 << "\t" << r.somme << "\t" << r.n << "\t" << noms[r.pose] << "\n"; tt += r.somme; n2 += r.max > .004f; n5 += r.max > .008f; } printf("muscles entre eux (%d poses) : %.1f m cumulés ; couples > 4 mm : %d, > 8 mm : %d\n", (int)choix.size(), tt, n2, n5);
}
