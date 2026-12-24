/** Shaders du corps : un seul programme pour toutes les structures, état lu dans une texture. */
import { GLSL_VIE, GLSL_VIVRE } from '../physiology/vie'
export const COLS = 256
export const TEXELS = 7
const ETAT = /* glsl */ `
uniform highp sampler2D uEtat;
vec4 lire(int s, int k) { return texelFetch(uEtat, ivec2((s % ${COLS}) * ${TEXELS} + k, s / ${COLS}), 0); }
vec3 tourner(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
`
export const VS = /* glsl */ `
precision highp float; precision highp int;
uniform mat4 projectionMatrix, viewMatrix; uniform vec4 uQ; uniform vec3 cameraPosition;
in vec3 aPos; in vec3 aNor; in vec2 aEtat;
in vec4 aBi; in vec4 aBw; in float aArc; uniform highp sampler2D uOs; uniform float uRig;
/* Quaternions duaux : les membres se plient sans s'écraser. */
void ajouter(inout vec4 r, inout vec4 d, vec4 ref, float i, float w) { int k = int(i + .5) * 2; vec4 a = texelFetch(uOs, ivec2(k, 0), 0), b = texelFetch(uOs, ivec2(k + 1, 0), 0); float s = dot(a, ref) < 0. ? -w : w; r += a * s; d += b * s; }
${ETAT}${GLSL_VIE}${GLSL_VIVRE}
vec3 segm(float i, vec3 p) { int k = int(i + .5) * 2; vec4 a = texelFetch(uOs, ivec2(k, 0), 0), b = texelFetch(uOs, ivec2(k + 1, 0), 0); return tourner(a, p) + 2. * (a.w * b.xyz - b.w * a.xyz + cross(a.xyz, b.xyz)); }
/* Os que les tissus ne doivent pas traverser : distance à chaque os rangée dans une texture 3D (scripts/rig/obstacles.py ; même calcul dans collisions.cpp et rig.ts). */
uniform highp sampler3D uDist; uniform vec3 uDistN; uniform float uPousse;
float champ(vec4 A, vec3 B, vec3 N, vec3 p) { if (A.w > .5) p.x = -p.x; vec3 l = (p - A.xyz) / .003; if (any(lessThan(l, vec3(0.))) || any(greaterThanEqual(l, N - 1.))) return .012; return textureLod(uDist, (l.xzy + B + .5) * uDistN, 0.).r * .032 - .02; }
vec3 pente(vec4 A, vec3 B, vec3 N, vec3 p) { const vec2 e = vec2(.003, 0.); vec3 d = vec3(champ(A, B, N, p + e.xyy) - champ(A, B, N, p - e.xyy), champ(A, B, N, p + e.yxy) - champ(A, B, N, p - e.yxy), champ(A, B, N, p + e.yyx) - champ(A, B, N, p - e.yyx)); float l = length(d); return l > 1e-6 ? d / l : vec3(0.); }
vec3 repousser(vec3 x0, vec3 y) {
  ivec4 os = ivec4(aBi + .5);
  for (int t = 0; t < 4; t++) { bool fini = true;
    for (int i = 0; i < 4; i++) { int k = os[i] * 2; if (i > 0 && os[i] == os[0]) continue; vec4 B = texelFetch(uOs, ivec2(k + 1, 1), 0); if (B.w < .5) continue;
      vec4 A = texelFetch(uOs, ivec2(k, 1), 0), q = texelFetch(uOs, ivec2(k, 0), 0), d2 = texelFetch(uOs, ivec2(k + 1, 0), 0); vec4 M = texelFetch(uOs, ivec2(k, 2), 0); vec3 N = M.xyz, tr = 2. * (q.w * d2.xyz - d2.w * q.xyz + cross(q.xyz, d2.xyz)), l = tourner(vec4(-q.xyz, q.w), y - tr);
      float d = champ(A, B.xyz, N, l); if (d >= .005) continue; float d0 = champ(A, B.xyz, N, x0), but = d0 > 0. ? max(.005 * (1. - exp(-d0 / .005)), .0018 * M.w) : d0; if (d >= but - .0001) continue; but = max(but, min(.003, but - d)); fini = false;
      vec3 a = pente(A, B.xyz, N, l), b = pente(A, B.xyz, N, x0), v = dot(a, b) < 0. ? a * .3 + b : mix(a, b, clamp((-d - .002) / .01, 0., 1.)); float m = length(v); if (m > 1e-4) y += tourner(q, v / m) * (but - d); }
    if (fini) break; }
  return y;
}
flat out vec4 vCol; flat out vec4 vCol2; flat out vec4 vF; flat out vec3 vAxe; out vec3 vN; out vec3 vW; out vec3 vL; out vec2 vA;
#ifdef PICK
flat out int vSid; uniform int uExclus[12]; uniform int uNbExclus; uniform float uSeuil;
#endif
void main() {
  int s = int(aEtat.x + 0.5);
  vec4 c = lire(s, 0), c2 = lire(s, 1), off = lire(s, 2), q = lire(s, 3), piv = lire(s, 4), fx = lire(s, 5);
  vec3 p = uQ.xyz + aPos * uQ.w, n = aNor, x0 = p; float clair = 0.; vL = p; if (uVie > .5) vivre(p, n, lire(s, 6), piv.xyz, aArc);
  if (uRig > .5) {
    vec4 w = vec4(aBw.xyz, max(0., 1. - aBw.x - aBw.y - aBw.z)); if (w.w < .002) w.w = 0.; vec4 ref = texelFetch(uOs, ivec2(int(aBi.x + .5) * 2, 0), 0), r = vec4(0.), d = vec4(0.); ajouter(r, d, ref, aBi.x, w.x); if (w.y > 0.) ajouter(r, d, ref, aBi.y, w.y); if (w.z > 0.) ajouter(r, d, ref, aBi.z, w.z); if (w.w > 0.) ajouter(r, d, ref, aBi.w, w.w); float l = length(r); r /= l; d /= l;
    if (aBw.w > .998 || w.y == 0. && fx.w == 0.) p = tourner(r, p) + 2. * (r.w * d.xyz - d.w * r.xyz + cross(r.xyz, d.xyz));
    else { /* Tissus allongés : l'axe suit la corde entre les os, l'épaisseur est conservée. */ float h = aBw.w * .051; vec3 c = p - n * h, s = segm(aBi.x, c) * w.x; if (w.y > 0.) s += segm(aBi.y, c) * w.y; if (w.z > 0.) s += segm(aBi.z, c) * w.z; if (w.w > 0.) s += segm(aBi.w, c) * w.w; vec3 g = tourner(r, n) * h * fx.w * (1. - floor(aEtat.y / 256.) / 255.), y = s + tourner(r, n) * h + g;
      /* Coude, poignet, cheville : dans la zone de passage, la corde couperait à travers l'articulation ; on suit la rotation autour d'elle. */
      float ro = 0.; for (int i = 0; i < 4; i++) ro += w[i] * texelFetch(uOs, ivec2(int(aBi[i] + .5) * 2 + 1, 2), 0).x; ro = min(1., 4. * min(ro, 1. - ro)); if (ro > .001) y = mix(y, tourner(r, p) + 2. * (r.w * d.xyz - d.w * r.xyz + cross(r.xyz, d.xyz)) + g, ro); p = y; }
    if (aBw.w < .998) for (int i = 0; i < 4; i++) clair += w[i] * texelFetch(uOs, ivec2(int(aBi[i] + .5) * 2, 2), 0).w;
    n = tourner(r, n); if (uPousse > .5 && aBw.w < .998) p = repousser(x0, p);
  }
  p = tourner(q, p - piv.xyz) + piv.xyz + off.xyz; n = tourner(q, n);
  vCol = c; vCol2 = c2; vF = vec4(off.w, piv.w, fx.w, 0.); vAxe = fx.xyz; vN = n; vW = p; float m = floor(aEtat.y / 256.); vA = vec2(mix((aEtat.y - m * 256.) / 255., 1., clair * .72), m / 255.);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  #ifdef PICK
  vSid = s; for (int i = 0; i < uNbExclus; i++) if (uExclus[i] == s) gl_Position = vec4(2., 2., 2., 1.);
  if (max(c.a, piv.w) < uSeuil) gl_Position = vec4(2., 2., 2., 1.);
  #endif
}`
const DECOUPE = /* glsl */ `
uniform vec4 uPlan[2]; uniform int uNbPlan; uniform vec4 uMasqueA, uMasqueB; uniform vec4 uPlanInvisible;
float dansMasque(vec3 p) { vec3 ab = uMasqueB.xyz - uMasqueA.xyz; float t = clamp(dot(p - uMasqueA.xyz, ab) / max(dot(ab, ab), 1e-9), 0., 1.); float d = length(p - uMasqueA.xyz - ab * t); return 1. - smoothstep(uMasqueA.w * (1. - uMasqueB.w), uMasqueA.w, d); }
bool coupe(vec3 p) { for (int i = 0; i < uNbPlan; i++) if (dot(uPlan[i].xyz, p) + uPlan[i].w > 0.) return true; return false; }
`
export const FS = /* glsl */ `
precision highp float; precision highp int;
uniform vec3 cameraPosition; uniform vec3 uLum, uHaut, uSelCol, uCiel, uSol; uniform float uTeinte, uPasse, uTemps, uDetail, uContraste, uRayonX;
${DECOUPE}
flat in vec4 vCol; flat in vec4 vCol2; flat in vec4 vF; flat in vec3 vAxe; in vec3 vN; in vec3 vW; in vec3 vL; in vec2 vA;
out vec4 sortie;
float h3(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float bruit(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
/** Lobules de graisse : distance au bord de la cellule la plus proche. */
vec2 lobule(vec3 x) { vec3 i = floor(x - .5); float a = 9., b = 9.; for (int k = 0; k < 8; k++) { vec3 c = i + vec3(k & 1, (k >> 1) & 1, k >> 2), r = c + .5 + (vec3(h3(c), h3(c + 17.3), h3(c + 41.7)) - .5) * .8 - x; float d = dot(r, r); if (d < a) { b = a; a = d; } else b = min(b, d); } return vec2(sqrt(a), sqrt(b)); }
void main() {
  if (coupe(vW)) discard;
  float op = vCol.a; if (uMasqueA.w > 0.) op = mix(vCol.a, vF.y, dansMasque(vL));
  if (uPasse < .5 ? op < .5 : op < .004) discard;
  #ifdef PREPASSE
  sortie = vec4(0.); return;
  #endif
  int f = int(vCol2.a + .5), mat = f / 8; bool choisi = (f & 1) == 1, survol = (f & 2) == 2, ferme = (f & 4) == 4;
  vec3 V = normalize(cameraPosition - vW), N = normalize(vN), base = mix(vCol.rgb, vCol2.rgb, vA.y); float ao = vA.x; bool tranche = false;
  if (!gl_FrontFacing) {
    if (ferme && (uNbPlan > 0 || (uMasqueA.w > 0. && uPasse < .5))) { tranche = true; N = uNbPlan > 0 ? uPlan[0].xyz : V; base = mix(vCol.rgb, vec3(.93, .87, .8), mat == 1 ? .1 : .16) * (mat == 1 ? .92 : 1.); ao = .95; }
    else { N = -N; ao = max(ao, .55); }
  }
  if (!tranche) { // tissu replié par le mouvement : la normale lissée peut regarder du mauvais côté, celle du triangle prend le relais
    vec3 G = normalize(cross(dFdx(vW), dFdy(vW))); if (dot(G, V) < 0.) G = -G; N = normalize(mix(N, G, gl_FrontFacing ? smoothstep(.02, -.25, dot(N, V)) : smoothstep(.5, .1, dot(N, V))));
  }
  float px = length(fwidth(vL)), rug = .55, sp = .22, dl = 0.;
  if (!tranche && mat == 2 && uDetail > .5) {
    vec3 a = vAxe, e = normalize(abs(a.y) < .9 ? cross(a, vec3(0, 1, 0)) : cross(a, vec3(1, 0, 0))), g = cross(a, e); vec3 q = vec3(dot(vL, e), dot(vL, g), dot(vL, a));
    float k1 = 1. - smoothstep(.00025, .0009, px), k2 = 1. - smoothstep(.0009, .0035, px);
    float s1 = bruit(q * vec3(1500., 1500., 45.)) - .5, s2 = bruit(q * vec3(420., 420., 16.)) - .5; float m = 1. - vA.y * .7;
    dl = (s1 * .30 * k1 + s2 * .26 * k2) * m; base *= 1. + dl; base = mix(base, base * vec3(1.12, .86, .84), clamp(s2 * k2, 0., 1.) * m);
    N = normalize(N + (e * s1 + g * s2) * .35 * k1 * m); rug = .5; sp = .26;
  } else if (!tranche && mat == 1) { if (uDetail > .5) { float k = 1. - smoothstep(.0012, .004, px); float s = bruit(vL * 260.) - .5, s2 = bruit(vL * 1300.) - .5; base *= 1. + (s * .10 + s2 * .10 * (1. - smoothstep(.0003, .001, px))) * k; } rug = .7; sp = .14; }
  else if (mat == 3) { rug = .42; sp = .3; if (uDetail > .5 && !tranche) { vec3 a = vAxe, e = normalize(abs(a.y) < .9 ? cross(a, vec3(0, 1, 0)) : cross(a, vec3(1, 0, 0))), g = cross(a, e); float s = bruit(vec3(dot(vL, e) * 1300., dot(vL, g) * 1300., dot(vL, a) * 30.)) - .5; base *= 1. + s * .2 * (1. - smoothstep(.0003, .0012, px)); } }
  else if (mat == 4) { rug = .32; sp = .42; } else if (mat == 5) { rug = .3; sp = .4; } else if (mat == 6) { rug = .62; sp = .16; } else if (mat == 7) { rug = .12; sp = .7; } else if (mat == 8) { rug = .45; sp = .25; } else if (mat == 10) { rug = .5; sp = .2; if (uDetail > .5) { float k = 1. - smoothstep(.0011, .0042, px); if (k > 0.) { vec3 q = vL * 190. + (bruit(vL * 150.) - .5) * 1.1; vec2 l = lobule(q); float g = smoothstep(.0, .75, l.y - l.x), t2 = bruit(vL * 60.); base *= mix(1., .88 + .15 * g, k) * (.95 + .1 * t2); base = mix(base, base * vec3(1.02, .95, .82), (1. - g) * k * .5); vec3 dx = dFdx(vW), dy = dFdy(vW); vec3 r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1); if (!tranche && abs(det) > 1e-14) { float hx = dFdx(g), hy = dFdy(g); vec3 gr = sign(det) * (hx * r1 + hy * r2); N = normalize(abs(det) * N - gr * .0008 * k); } } } }
  else if (mat == 9) { rug = .4; sp = .3; ao *= ao; }
  if (tranche) { sp = .05; float r = bruit(vL * 900.) - .5; base *= 1. + r * .08; }
  float nv = clamp(dot(N, V), 0., 1.), w = .28, d = clamp((dot(N, uLum) + w) / (1. + w), 0., 1.), hs = dot(N, uHaut) * .5 + .5;
  float a2 = mix(ao, 1., .12); vec3 hemi = mix(uSol, uCiel, hs) * a2 * a2;
  vec3 col = base * (hemi + vec3(1.02, .985, .95) * d * mix(a2, 1., .55) * .78);
  col += base * base * (1. - ao) * vec3(.22, .07, .05) * step(1.5, float(mat));
  vec3 H = normalize(uLum + V); float nh = max(dot(N, H), 0.), al = rug * rug, dd = nh * nh * (al * al - 1.) + 1.; float D = al * al / (3.1416 * dd * dd), F = .04 + .96 * pow(1. - clamp(dot(V, H), 0., 1.), 5.);
  col += min(D * F * sp * 1.6, 1.4) * d * a2;
  float bord = tranche ? 0. : pow(1. - nv, 3.5); col = mix(col, col * .62, bord * .55 * uContraste); col += vec3(.75, .82, 1.) * pow(1. - nv, 5.) * .10 * a2;
  if (survol) col = mix(col, col * 1.22 + .035, .85);
  if (choisi) { col = mix(col, uSelCol * (.35 + .75 * (d * .7 + .3)), (.13 + .5 * bord) * uTeinte); }
  if (uRayonX > 0.) { float e = pow(1. - nv, 1.6); col = mix(col, vec3(.72, .84, .95) * (e * .9 + .06), uRayonX); op = mix(op, (mat == 1 ? .22 : .05) + e * (mat == 1 ? .75 : .22), uRayonX); }
  else if (uPasse > .5) op = clamp(op + bord * .35 * op * (1. - op) * 2., 0., 1.);
  col = col * (1. + col * .10) / (1. + col * .22);
  col = mix(col * 12.92, 1.055 * pow(max(col, 0.), vec3(1. / 2.4)) - .055, step(.0031308, col));
  sortie = vec4(col, uPasse < .5 ? 1. : op);
}`
export const FS_PICK = /* glsl */ `
precision highp float; precision highp int;
${DECOUPE}
flat in vec4 vCol; flat in vec4 vF; flat in int vSid; in vec3 vW; in vec3 vL; out uvec4 sortie; uniform float uSeuil;
void main() { if (coupe(vW)) discard; float op = vCol.a; if (uMasqueA.w > 0.) op = mix(vCol.a, vF.y, dansMasque(vL)); if (op < uSeuil) discard; sortie = uvec4(uint(vSid + 1), floatBitsToUint(vW.x), floatBitsToUint(vW.y), floatBitsToUint(vW.z)); }`
export const FS_MASQUE = /* glsl */ `
precision highp float; precision highp int;
${DECOUPE}
flat in vec4 vCol; flat in vec4 vCol2; flat in vec4 vF; in vec3 vW; in vec3 vL; out vec4 sortie;
void main() { int f = int(vCol2.a + .5); if ((f & 3) == 0) discard; if (coupe(vW)) discard; float op = vCol.a; if (uMasqueA.w > 0.) op = mix(vCol.a, vF.y, dansMasque(vL)); if (op < .02) discard; sortie = vec4((f & 1) == 1 ? 1. : 0., (f & 2) == 2 ? 1. : 0., 0., 1.); }`
