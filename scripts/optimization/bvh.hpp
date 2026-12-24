// Géométrie commune aux outils de calcul : vecteurs, arbre de boîtes, rayons, distance, répartition sur les cœurs.
#pragma once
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
  /** Distance au point le plus proche, bornée par r. */
  float pres(V3 p, float r) const {
    float m = r * r; int st[64], s = 0; st[s++] = 0;
    auto db = [&](const Node& q) { float x = max(max(q.lo.x - p.x, p.x - q.hi.x), 0.f), y = max(max(q.lo.y - p.y, p.y - q.hi.y), 0.f), z = max(max(q.lo.z - p.z, p.z - q.hi.z), 0.f); return x * x + y * y + z * z; };
    while (s) {
      const Node& q = n[st[--s]]; if (db(q) >= m) continue;
      if (!q.n) { bool g = db(n[q.l]) < db(n[q.l + 1]); st[s++] = g ? q.l + 1 : q.l; st[s++] = g ? q.l : q.l + 1; continue; }
      for (int i = q.l; i < q.l + q.n; i++) m = min(m, d2(p, t[i]));
    }
    return sqrtf(m);
  }
  static float d2(V3 p, const Tri& t) {
    V3 ab = t.e1, ac = t.e2, ap = p - t.a; float d1 = dot(ab, ap), d2_ = dot(ac, ap); auto l = [&](V3 q) { V3 w = ap - q; return dot(w, w); };
    if (d1 <= 0 && d2_ <= 0) return dot(ap, ap);
    V3 bp = ap - ab; float d3 = dot(ab, bp), d4 = dot(ac, bp); if (d3 >= 0 && d4 <= d3) return dot(bp, bp);
    float vc = d1 * d4 - d3 * d2_; if (vc <= 0 && d1 >= 0 && d3 <= 0) return l(ab * (d1 / (d1 - d3)));
    V3 cp = ap - ac; float d5 = dot(ab, cp), d6 = dot(ac, cp); if (d6 >= 0 && d5 <= d6) return dot(cp, cp);
    float vb = d5 * d2_ - d1 * d6; if (vb <= 0 && d2_ >= 0 && d6 <= 0) return l(ac * (d2_ / (d2_ - d6)));
    float va = d3 * d6 - d5 * d4; if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) return l(ab + (ac - ab) * ((d4 - d3) / ((d4 - d3) + (d5 - d6))));
    float den = 1 / (va + vb + vc); return l(ab * (vb * den) + ac * (vc * den));
  }
  /** Le point est-il dans le volume fermé ? Trois rayons, vote majoritaire. */
  bool dedans(V3 p) const {
    static const V3 D[3] = {{.5773f, .5774f, .5772f}, {-.8018f, .2673f, .5345f}, {.1961f, -.7845f, .5883f}}; int v = 0;
    for (auto d : D) { int c = 0; ray(p, d, 9.f, [&](float, int) { c++; return true; }); v += c & 1; }
    return v > 1;
  }
};
static void par(int n, function<void(int)> f) { atomic<int> k{0}; vector<thread> T; for (int i = 0; i < 9; i++) T.emplace_back([&] { for (int j; (j = k++) < n;) f(j); }); for (auto& t : T) t.join(); }
