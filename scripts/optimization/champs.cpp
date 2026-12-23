// Occlusion ambiante propre à chaque pièce + profondeur anatomique (muscles traversés et distance jusqu'à la peau).
// clang++ -O3 -std=c++17 champs.cpp -o champs ; ./champs dossier_lod table.txt
#include <algorithm>
#include <atomic>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <fstream>
#include <functional>
#include <string>
#include <thread>
#include <vector>
using namespace std;
struct V3 { float x, y, z; };
static V3 operator-(V3 a, V3 b) { return {a.x - b.x, a.y - b.y, a.z - b.z}; }
static V3 operator+(V3 a, V3 b) { return {a.x + b.x, a.y + b.y, a.z + b.z}; }
static V3 operator*(V3 a, float s) { return {a.x * s, a.y * s, a.z * s}; }
static float dot(V3 a, V3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static V3 cross(V3 a, V3 b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
static V3 norm(V3 a) { float l = sqrtf(dot(a, a)); return l > 1e-12f ? a * (1 / l) : V3{0, 1, 0}; }
template <class T> vector<T> rd(const string& f) { ifstream i(f, ios::binary | ios::ate); vector<T> v(i.tellg() / sizeof(T)); i.seekg(0); i.read((char*)v.data(), v.size() * sizeof(T)); return v; }
struct Tri { V3 a, e1, e2; int id; };
struct Node { V3 lo, hi; int l, n; };
struct BVH {
  vector<Tri> t; vector<Node> n;
  void build() { n.reserve(t.size() * 2 / 3 + 2); n.push_back({}); split(0, 0, (int)t.size()); }
  void split(int k, int b, int e) {
    V3 lo{1e9, 1e9, 1e9}, hi{-1e9, -1e9, -1e9}, cl = lo, ch = hi;
    for (int i = b; i < e; i++) { V3 p[3] = {t[i].a, t[i].a + t[i].e1, t[i].a + t[i].e2}; for (auto q : p) { lo = {min(lo.x, q.x), min(lo.y, q.y), min(lo.z, q.z)}; hi = {max(hi.x, q.x), max(hi.y, q.y), max(hi.z, q.z)}; } V3 c = p[0]; cl = {min(cl.x, c.x), min(cl.y, c.y), min(cl.z, c.z)}; ch = {max(ch.x, c.x), max(ch.y, c.y), max(ch.z, c.z)}; }
    n[k].lo = lo; n[k].hi = hi;
    if (e - b <= 6) { n[k].l = b; n[k].n = e - b; return; }
    V3 d = ch - cl; int ax = d.x > d.y ? (d.x > d.z ? 0 : 2) : (d.y > d.z ? 1 : 2), m = (b + e) / 2;
    nth_element(t.begin() + b, t.begin() + m, t.begin() + e, [ax](const Tri& p, const Tri& q) { return (&p.a.x)[ax] < (&q.a.x)[ax]; });
    int l = (int)n.size(); n[k].l = l; n[k].n = 0; n.push_back({}); n.push_back({}); split(l, b, m); split(l + 1, m, e);
  }
  template <class F> void ray(V3 o, V3 d, float tm, F f) const {
    V3 inv{1 / d.x, 1 / d.y, 1 / d.z}; int st[64], s = 0; st[s++] = 0;
    while (s) {
      const Node& q = n[st[--s]];
      float a = (q.lo.x - o.x) * inv.x, b = (q.hi.x - o.x) * inv.x, t0 = min(a, b), t1 = max(a, b);
      a = (q.lo.y - o.y) * inv.y; b = (q.hi.y - o.y) * inv.y; t0 = max(t0, min(a, b)); t1 = min(t1, max(a, b));
      a = (q.lo.z - o.z) * inv.z; b = (q.hi.z - o.z) * inv.z; t0 = max(t0, min(a, b)); t1 = min(t1, max(a, b));
      if (!(t1 >= max(t0, 0.f)) || t0 > tm) continue;
      if (!q.n) { st[s++] = q.l; st[s++] = q.l + 1; continue; }
      for (int i = q.l; i < q.l + q.n; i++) {
        const Tri& r = t[i]; V3 p = cross(d, r.e2); float det = dot(r.e1, p); if (fabsf(det) < 1e-14f) continue; float iv = 1 / det; V3 w = o - r.a; float u = dot(w, p) * iv; if (u < 0 || u > 1) continue;
        V3 z = cross(w, r.e1); float v = dot(d, z) * iv; if (v < 0 || u + v > 1) continue; float h = dot(r.e2, z) * iv; if (h > 0 && h < tm && !f(h, r.id)) return;
      }
    }
  }
};
static float rad(uint32_t b) { b = (b << 16) | (b >> 16); b = ((b & 0x55555555u) << 1) | ((b & 0xAAAAAAAAu) >> 1); b = ((b & 0x33333333u) << 2) | ((b & 0xCCCCCCCCu) >> 2); b = ((b & 0x0F0F0F0Fu) << 4) | ((b & 0xF0F0F0F0u) >> 4); b = ((b & 0x00FF00FFu) << 8) | ((b & 0xFF00FF00u) >> 8); return b * 2.3283064365386963e-10f; }
static V3 hemi(V3 n, int i, int N, float rot) { float u = (i + .5f) / N, f = 6.2831853f * (rad(i) + rot), r = sqrtf(u), z = sqrtf(1 - u); V3 a = fabsf(n.x) > .8f ? V3{0, 1, 0} : V3{1, 0, 0}, t = norm(cross(a, n)), b = cross(n, t); return norm(t * (r * cosf(f)) + b * (r * sinf(f)) + n * z); }
static void par(int n, function<void(int)> f) { atomic<int> k{0}; vector<thread> T; for (int i = 0; i < 8; i++) T.emplace_back([&] { for (int j; (j = k++) < n;) f(j); }); for (auto& t : T) t.join(); }
int main(int c, char** a) {
  string D = a[1]; auto P = rd<V3>(D + "/pos.f32"), N = rd<V3>(D + "/nor.f32"); auto I = rd<uint32_t>(D + "/detail.u32"), L = rd<uint32_t>(D + "/leger.u32");
  struct M { int v0, vn, d0, dn, l0, ln, type; }; vector<M> m; { ifstream f(a[2]); M x; while (f >> x.v0 >> x.vn >> x.d0 >> x.dn >> x.l0 >> x.ln >> x.type) m.push_back(x); }
  vector<uint8_t> ao(P.size(), 255); int K = (int)m.size(); vector<int> ord(K); for (int i = 0; i < K; i++) ord[i] = i; sort(ord.begin(), ord.end(), [&](int x, int y) { return m[x].vn > m[y].vn; });
  par(K, [&](int q) {
    int i = ord[q]; auto& s = m[i]; BVH b; V3 lo{1e9, 1e9, 1e9}, hi{-1e9, -1e9, -1e9};
    for (int k = 0; k < s.dn; k++) { V3 x = P[s.v0 + I[(s.d0 + k) * 3]], y = P[s.v0 + I[(s.d0 + k) * 3 + 1]], z = P[s.v0 + I[(s.d0 + k) * 3 + 2]]; b.t.push_back({x, y - x, z - x, i}); }
    for (int k = 0; k < s.vn; k++) { V3 p = P[s.v0 + k]; lo = {min(lo.x, p.x), min(lo.y, p.y), min(lo.z, p.z)}; hi = {max(hi.x, p.x), max(hi.y, p.y), max(hi.z, p.z)}; }
    float dg = sqrtf(dot(hi - lo, hi - lo)), tm = min(.09f, dg * .45f), ep = min(2e-4f, dg * .004f); b.build(); const int R = 48;
    for (int k = 0; k < s.vn; k++) { V3 n = N[s.v0 + k], o = P[s.v0 + k] + n * ep; float oc = 0, rot = rad(k * 2654435761u); for (int r = 0; r < R; r++) { V3 d = hemi(n, r, R, rot); float best = tm; b.ray(o, d, tm, [&](float h, int) { best = min(best, h); return true; }); oc += 1 - best / tm; } ao[s.v0 + k] = (uint8_t)lrintf(255 * max(0.f, 1 - oc / R)); }
  });
  ofstream(D + "/ao.u8", ios::binary).write((char*)ao.data(), ao.size());
  BVH mus, peau; for (int i = 0; i < K; i++) if (m[i].type == 1 || m[i].type == 2) for (int k = 0; k < m[i].ln; k++) { V3 x = P[m[i].v0 + L[(m[i].l0 + k) * 3]], y = P[m[i].v0 + L[(m[i].l0 + k) * 3 + 1]], z = P[m[i].v0 + L[(m[i].l0 + k) * 3 + 2]]; (m[i].type == 1 ? mus : peau).t.push_back({x, y - x, z - x, i}); }
  mus.build(); peau.build(); vector<float> cnt(K), dist(K);
  par(K, [&](int i) {
    auto& s = m[i]; int S = min(s.vn, 90); double A = 0, B = 0; vector<float> C, E;
    for (int k = 0; k < S; k++) {
      int v = s.v0 + (int)((long long)k * s.vn / S); V3 p = P[v], n = N[v]; float bc = 99, bd = 9;
      for (int r = 0; r < 64; r++) { float z = 1 - (2 * r + 1) / 64.f, f = r * 2.39996323f, q = sqrtf(1 - z * z); V3 d{q * cosf(f), z, q * sinf(f)}; if (s.type == 1 && dot(d, n) < 0) continue; float sk = .6f; peau.ray(p, d, .6f, [&](float h, int) { sk = min(sk, h); return true; }); if (sk > .5f) continue; int ids[64], q2 = 0; mus.ray(p + d * 3e-4f, d, sk, [&](float, int id) { if (id == i) return true; for (int j = 0; j < q2; j++) if (ids[j] == id) return true; if (q2 < 64) ids[q2++] = id; return true; }); if (q2 < bc || (q2 == bc && sk < bd)) { bc = q2; bd = sk; } }
      if (bc < 90) { C.push_back(bc); E.push_back(bd); }
    }
    if (C.empty()) { cnt[i] = -1; dist[i] = 0; return; }
    for (float x : C) A += x; sort(E.begin(), E.end()); B = E[E.size() / 4]; cnt[i] = A / C.size(); dist[i] = B;
  });
  ofstream f(D + "/profondeur.txt"); for (int i = 0; i < K; i++) f << cnt[i] << " " << dist[i] << "\n"; printf("ok %zu sommets, %d pieces\n", P.size(), K);
}
