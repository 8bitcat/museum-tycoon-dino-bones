// Platsernas landskap: himmel, fjärran, klippor och växter i målade lager (bredd 234, höjd 190). Samma målning används
// på tre ställen: bakom grävplatsen, nedtonad som väggmålning i museets sal och som liten bild på kartan.
import { Form, ramp, brus, strimma } from './form.js';
import { A, W, r5, r6, K, VIT, BONE, STONE, LEATHER, WOOD, tone, vn, fbm, spr } from './bas.js';
export const LH = 190;
let REC = null;                                            // medan ett landskap målas: himlen, molnen och vattnet sparas var för sig, så att de kan röra sig
const mix = A.mix, klot = (v, a, b) => Math.max(a, Math.min(b, v));

export function himmel(P, w, h, cols){
  for(let y = 0; y < h; y++) for(let x = 0; x < w; x++){ const v = Math.pow(y / h, 0.85) * (cols.length - 1), i = Math.floor(v), fr = v - i;
    P.px(x, y, fr > 0.8 || (fr > 0.55 && (x + y) % 2 === 0) || (fr > 0.35 && x % 2 === 0 && y % 2 === 0 && (x + y) % 4 === 0) ? cols[Math.min(cols.length - 1, i + 1)] : cols[i]); }
  if(REC && REC.P === P){ REC.him = P.d.slice(); REC.topp = cols[0]; }
}
// stackmoln av bollar med plan undersida
export function moln(P, cx, by, s, seed, R = [0xfffaf0, 0xf4eee4, 0xdce0ea, 0xb8c6dc]){
  const F = Form(Math.ceil(70 * s) + 4, Math.ceil(30 * s) + 4), ox = 35 * s + 2, oy = 24 * s; F.part({ line: false, shadow: false }); F.clip = (x, y) => y <= oy + (A.hash(x >> 2, seed, 2) < 0.4 ? 1 : 0);
  for(let i = 0; i < 9; i++){ const t = i / 8 * 2 - 1, r = (5 + (1 - t * t) * 8 + A.hash(i, seed, 1) * 3) * s; F.ell(ox + t * 27 * s, oy - r * 0.45, r * 1.05, r * 0.9, R, { dl: 0.18 }); }
  F.clip = null; const dx = Math.round(cx - ox), dy = Math.round(by - oy);
  if(REC && REC.P === P){ if(!REC.moln.length) REC.him = P.d.slice(); const Q = F.bake({ outline: false }); REC.moln.push({ Q, x: dx, y: dy, s }); return; }
  F.bake({ outline: false, into: P, dx, dy });
}
// fjärran ås. dim = [färg, andel] tonar bort den mot himlen
export function as(P, w, y0, amp, seed, R, bott, o = {}){
  for(let x = 0; x < w; x++){ const f = q => y0 - fbm(q * (o.sk || 1), 7, seed) * amp + (o.f ? o.f(q) : 0), t = Math.round(f(x)), sl = f(x + 2) - f(x - 2);
    for(let y = t; y < bott; y++){ const d = y - t; let l = 0.25 + (sl < 0 ? 0.3 : sl > 0.4 ? -0.3 : 0) + (vn(x + d * 0.5, y, 9, seed + 3) - 0.5) * 0.7 - d * (o.fall || 0.012); if(d === 0) l += 0.3;
      let col = tone(R, l); if(o.dim) col = mix(col, o.dim[0], Math.min(0.95, o.dim[1] + d * (o.dis || 0))); P.px(x, y, col); } }
}
// klippa med lager i olika sten, block med ljus kant och skuggade hyllor. lager = [ramp, tjocklek][]
export function klippa(P, x0, x1, topp, bott, lager, seed, o = {}){
  const tot = lager.reduce((s, l) => s + l[1], 0);
  for(let x = x0; x < x1; x++){ const t = Math.round(topp(x)), bv = fbm(x, 3, seed) * 8;
    for(let y = t; y < bott; y++){ const d = y - t; let yy = (y + bv + (o.lut || 0) * (x - x0)) % tot, li = 0; while(yy >= lager[li][1]){ yy -= lager[li][1]; li = (li + 1) % lager.length; }
      const [R, h] = lager[li], rad = Math.floor((y + bv + (o.lut || 0) * (x - x0)) / tot) * 10 + li, bw = 22 + Math.floor(A.hash(rad, 1, seed) * 26), kx = x + Math.floor(A.hash(rad, 2, seed) * 40 + vn(x, y, 4, seed + 1) * 5 + y * 0.35), b = Math.floor(kx / bw), lx = kx % bw, fas = Math.floor((x + vn(x, y, 11, seed + 6) * 9) / 13);
      let l = 0.14 + (A.hash(fas, 3, seed) - 0.5) * 0.55 + (A.hash(b, rad, seed) - 0.5) * 0.22 + (vn(x, y * 1.8, 7, seed + 2) - 0.5) * 0.45;
      if(yy < 1.2) l += 0.3; else if(yy > h - 1.6) l -= 0.4 * (vn(x, rad * 9, 7, seed) > 0.35 ? 1 : 0.3); if(yy > 3 && yy < 4 && vn(x, rad * 5, 8, seed + 7) > 0.6) l -= 0.3; if(lx === 0 && yy > 1.5) l -= 0.42; else if(lx === 1 && yy > 1.5) l += 0.16;
      l += o.ljus ? o.ljus(x, y, d) : 0; let col = tone(R, l);
      if(o.gras){ const hang = 3 + Math.floor(A.hash(x, 5, seed) * 4 + (A.hash(x >> 2, 6, seed) < 0.3 ? 4 : 0)); if(d < hang) col = tone(o.gras, d === 0 ? 0.85 : 0.55 - d * 0.17 + (A.hash(x, y, seed) - 0.5) * 0.3); else if(d === hang) col = mix(col, K, 0.45); }
      if(o.dim) col = mix(col, o.dim[0], o.dim[1]); P.px(x, y, col); }
    if(!o.dim) P.px(x, t - 1, mix(o.gras ? o.gras[o.gras.length - 1] : lager[0][0][4], K, 0.35)); }
}
const vatten = (P, y0, y1, C, seed) => { const f = (x, y) => { const d = (y - y0) / (y1 - y0), n = vn(x + y * 3, y * (5 - d * 2), 10 + d * 16, seed); return n > 0.84 ? C[0] : n > 0.66 ? C[1] : n < 0.24 ? C[3 + (d > 0.6 ? 1 : 0)] : C[2 + (d > 0.55 ? 1 : 0)]; };
  for(let y = y0; y < y1; y++) for(let x = 0; x < W; x++) P.px(x, y, f(x, y)); if(REC && REC.P === P) REC.vatten = { y0, y1, f }; };
// lövklump: många bollar med bladverk
export function lov(F, bollar, R){ for(const [x, y, r] of bollar){ F.part(); F.ell(x, y, r, r * 0.86, R, { f: (a, b) => (A.hash(a >> 1, b >> 1, 7) - 0.5) * 0.55 + ((a + b * 2) % 5 === 0 ? -0.15 : 0) }); } }
export function tuva(P, x, y, R, n, seed){ for(let i = 0; i < n; i++){ const h = 2 + Math.floor(A.hash(x, i, seed) * 4), k = A.hash(x, i, seed + 1) < 0.5 ? -1 : 1; for(let j = 0; j < h; j++) P.px(x + i * 2 - n + (j > h - 2 ? k : 0), y - j, R[j === h - 1 ? 0 : j > 0 ? 1 : 3]); } }

const KUST = [[r6(0xdcc698, { mid: 2, cool: 300 }), 11], [r6(0xc89858, { mid: 2, cool: 310 }), 8], [r6(0xe6d8b4, { mid: 1, cool: 300 }), 7], [r6(0xa86e46, { mid: 2, cool: 310 }), 9]];
const OKEN = [[r6(0xd07a48, { mid: 2, cool: 330 }), 12], [r6(0xb4543a, { mid: 2, cool: 330 }), 9], [r6(0xe6a468, { mid: 1, cool: 330 }), 6], [r6(0x9a4434, { mid: 2, cool: 320 }), 10]];
const TRASK = [[r6(0x7c8468, { mid: 2, cool: 230 }), 11], [r6(0x5e6c5c, { mid: 2, cool: 230 }), 9], [r6(0x96966e, { mid: 2, cool: 220 }), 6]];
const GRAS = r6(0x6e9e48, { cool: 210 });
function ammonit(P, cx, cy, r, R){ for(let y = -r - 1; y <= r + 1; y++) for(let x = -r - 1; x <= r + 1; x++){ const d = Math.hypot(x, y); if(d > r + 0.6) continue; if(d > r - 0.5){ P.px(cx + x, cy + y, R[4]); continue; } const a = Math.atan2(y, x), v = ((d * 0.42 - a / 6.283) % 1 + 1) % 1; P.px(cx + x, cy + y, v < 0.24 ? R[4] : tone(R, 0.5 - (x + y) / r * 0.35 + (Math.floor(a * 5 + 40) % 2 ? 0.14 : -0.14))); } }
export function kaktus(){ const KA = r6(0x5a8a48, { cool: 210 }), rf = (x, y) => (x % 3 === 0 ? -0.3 : (x + y) % 5 === 0 ? 0.35 : 0);
  return spr(26, 40, F => { F.part(); F.cap(13, 38, 13, 6, 3.6, 3.4, KA, { f: rf }); F.part(); F.kedja([[13, 24, 2], [5, 22, 2.2], [4.6, 12, 2]], KA, { f: rf }); F.part(); F.kedja([[13, 28, 2], [20.6, 26, 2.2], [21, 15, 2]], KA, { f: rf }); F.part(); F.ell(13, 2.8, 2, 1.6, r5(0xe05a78)); F.ell(4.6, 9.6, 1.5, 1.2, r5(0xe05a78)); }); }
export function vass(){ const VA = r6(0x7a8a3a, { cool: 210 }), KO = r5(0x7a4c2a);
  return spr(24, 34, F => { for(let i = 0; i < 7; i++){ F.part({ shadow: false }); F.kedja([[6 + i * 2, 33, 0.9], [4 + i * 2.6, 20, 0.8], [1 + i * 3.6, 7 + (i % 3) * 5, 0.4]], VA, { dl: i % 2 ? -0.25 : 0.05 }); } for(const [x, y] of [[8, 6], [15, 3], [19, 10]]){ F.part(); F.cap(x, y + 7, x + 0.4, 32, 0.5, 0.5, VA); F.part(); F.cap(x, y, x, y + 6, 1.6, 1.6, KO); } }); }
// korallgrenar: förgrenade armar från en fot. h = höjd
export const korall = (R, h = 34, seed = 1) => spr(30, h + 4, F => { const gren = (x, y, a, l, r, d) => { const x1 = x + Math.cos(a) * l, y1 = y + Math.sin(a) * l; F.part({ shadow: d > 0 }); F.cap(x, y, x1, y1, r, r * 0.8, R, { dl: d % 2 ? -0.12 : 0.05 }); F.ell(x1, y1, r * 1.05, r * 1.05, R, { dl: 0.16 }); if(d > 2 || r < 0.9) return; for(const k of [-1, 1]) gren(x1, y1, a + k * (0.38 + A.hash(d, k + 3, seed) * 0.32), l * (0.66 + A.hash(d, k + 5, seed) * 0.16), r * 0.8, d + 1); }; gren(15, h + 2, -Math.PI / 2, h * 0.36, 2.7, 0); });
// skeppsvraket på den torrlagda botten: spant, köl och en knäckt mast
const vrak = () => spr(82, 60, F => { const T = r6(0x7a5c48, { cool: 280 }), f = strimma(0.4, 3, 6);
  F.part(); F.kedja([[50, 40, 1.8], [44, 18, 1.5], [41, 3, 1.1]], T, { dl: -0.2 }); F.part(); F.cap(31, 14, 57, 9, 1, 0.8, T, { dl: -0.2 }); F.part({ shadow: false }); F.poly([[34, 15], [45, 13], [44, 25], [38, 22], [36, 27]], r6(0xb8ac94, { cool: 280 }), { l: 0.1, bev: 0.2 });
  for(let i = 0; i < 7; i++){ const x = 14 + i * 9, h = 16 + Math.sin(i / 6 * 3) * 12; F.part(); F.kedja([[x + 3, 50, 1.6], [x + 6, 50 - h * 0.6, 1.5], [x + 3, 48 - h, 0.9]], T, { dl: -0.4 }); }
  F.part(); F.poly([[3, 40], [12, 47], [66, 47], [78, 32], [76, 50], [66, 57], [16, 57], [6, 51]], T, { l: 0.12, bev: 0.35, f: (x, y) => (y === 51 || y === 54 ? -0.4 : 0) + f(x, y) });
  for(let i = 0; i < 7; i++){ const x = 11 + i * 9, h = 13 + Math.sin(i / 6 * 3) * 13; F.part(); F.kedja([[x, 53, 1.9], [x - 3, 50 - h * 0.55, 1.7], [x + 1, 46 - h, 1]], T, { dl: 0.06 }); }
  F.part({ shadow: false }); F.poly([[26, 49], [33, 48], [34, 53], [27, 54]], r5(0x2a1c22), { l: -0.3, bev: 0 }); });
// ett boklot med ägg uppe på klippan
export const bo = () => spr(30, 16, F => { const G = r6(0x9a7848, { cool: 300 }); F.part(); F.ell(15, 9, 13, 5.4, G, { f: strimma(0.6, 3, 5) }); F.part({ shadow: false, line: false }); F.ell(15, 7, 10, 3, G, { dl: -0.6 }); for(const [x, y] of [[10, 6], [19, 6], [14.6, 5]]){ F.part(); F.ell(x, y, 3, 3.6, r6(0xe8e0cc, { mid: 1, cool: 250 }), { f: brus(0.24, 4) }); } F.part(); F.kedja([[2, 9, 1], [10, 12, 1.3], [21, 12, 1.3], [28, 8, 0.8]], G, { dl: 0.2 }); F.cap(4, 12, 25, 14, 0.8, 0.8, G, { dl: -0.1 }); });
const REV = [[r6(0xb87c84, { mid: 2, cool: 290 }), 11], [r6(0x7c7490, { mid: 2, cool: 260 }), 9], [r6(0xe0aa90, { mid: 2, cool: 330 }), 6], [r6(0x5c6884, { mid: 2, cool: 250 }), 9]];
const TANG = r6(0x4e8a68, { cool: 200 });
const SKIFFER = [[r6(0xa89cb4, { mid: 2, cool: 260 }), 12], [r6(0x847ca0, { mid: 2, cool: 255 }), 8], [r6(0xcab4b8, { mid: 1, cool: 290 }), 6], [r6(0x6c6890, { mid: 2, cool: 250 }), 10]];
const cypress = () => spr(74, 128, F => { const TR = r6(0x6a5a48, { cool: 270 }), M = r6(0x5c7a46, { cool: 210 }), MO = r5(0x8a9a68, { cool: 190 });
  F.part(); F.kedja([[37, 124, 9], [35, 104, 5.4], [36, 60, 4], [38, 30, 3]], TR, { f: strimma(0.5, 3, 5, true) }); for(const [a, b] of [[24, 126], [50, 126], [31, 127]]){ F.part(); F.cap(36, 106, a, b, 3.4, 2, TR, { f: strimma(0.4, 4, 4, true) }); }
  F.part(); F.kedja([[36, 62, 2.6], [18, 44, 1.8], [8, 38, 1]], TR); F.part(); F.kedja([[37, 48, 2.4], [56, 36, 1.7], [66, 32, 1]], TR);
  lov(F, [[12, 34, 10], [27, 24, 13], [62, 28, 10], [48, 20, 13], [37, 12, 11], [20, 38, 7], [56, 38, 6]], M);
  for(const [x, y, h] of [[5, 40, 16], [11, 42, 24], [18, 46, 14], [27, 36, 20], [46, 34, 16], [54, 42, 22], [62, 38, 18], [68, 34, 12]]){ F.part({ line: false, shadow: false }); F.kedja([[x, y, 1.2], [x + 0.6, y + h * 0.6, 1], [x, y + h, 0.3]], MO, { dl: x % 2 ? -0.2 : 0 }); } });

const MALA = {
  kust(P){
    himmel(P, W, 126, [0x5c94d0, 0x78abdd, 0x98c2e8, 0xbcdaf0, 0xe4eee8]);
    moln(P, 44, 86, 0.95, 3); moln(P, 122, 76, 0.6, 5); moln(P, 92, 106, 0.5, 7); moln(P, 186, 60, 0.7, 9); moln(P, 24, 34, 0.7, 12); moln(P, 150, 28, 0.9, 14);
    as(P, W, 120, 22, 21, r6(0x86a4b4, { cool: 230 }), 128, { dim: [0xc4dae6, 0.55], sk: 0.8 }); as(P, 110, 126, 16, 25, r6(0x6e9a78, { cool: 220 }), 130, { dim: [0xb4d0dc, 0.4], f: x => Math.max(0, x - 40) * 0.2 });
    vatten(P, 126, 151, [0xf4faf4, 0x9cd4e4, 0x5aa4cc, 0x3f88ba, 0x34709e], 9);
    // klippstoden och valvet i havet
    klippa(P, 66, 106, x => x < 84 ? 101 + Math.abs(x - 76) * 0.4 + vn(x, 1, 4, 4) * 5 : 106 + (x - 84) * 0.7 + vn(x, 1, 4, 5) * 4, 139, KUST, 6, { gras: GRAS, dim: [0xb8d4e4, 0.25] });
    for(let y = 116; y < 139; y++) for(let x = 84; x < 98; x++){ const dy = Math.max(0, 123 - y); if(Math.hypot(x - 91, dy) < 5.6) P.px(x, y, y > 128 ? (vn(x, y * 3, 8, 3) > 0.6 ? 0x9cd4e4 : 0x5aa4cc) : 0xbcd8e4); }
    for(let x = 62; x < 110; x++) if(A.hash(x, 1, 3) < 0.75) P.px(x, 139 + Math.floor(A.hash(x, 2, 3) * 2), 0xf4faf4);
    for(const [x, y] of [[108, 88], [118, 93], [30, 104]]){ P.px(x, y, 0x5a6478); P.px(x - 1, y - 1, 0x5a6478); P.px(x + 1, y - 1, 0x5a6478); P.px(x - 2, y - 1, 0xf6f0e6); P.px(x + 2, y - 1, 0xf6f0e6); }
    // stranden
    const S = r6(0xe8cc92, { mid: 1, cool: 310 }); for(let y = 148; y < LH; y++) for(let x = 0; x < W; x++){ const k = 149 + Math.round(fbm(x, 2, 12) * 5); if(y < k) continue; P.px(x, y, y === k ? 0xf4faf4 : y === k + 1 ? S[3] : tone(S, 0.45 + (vn(x, y * 2, 9, 6) - 0.5) * 0.5)); }
    klippa(P, 126, W, x => 84 - Math.min(18, (x - 126) * 1.3) + Math.sin(x * 0.075) * 3 + fbm(x, 0, 41) * 10 - (x > 196 ? 5 : 0), 172, KUST, 11, { gras: GRAS, ljus: (x, y) => (x < 146 ? 0.35 - (x - 126) * 0.02 : x > 192 && x < 208 ? -0.25 : 0) - Math.max(0, y - 140) * 0.006 });
    ammonit(P, 160, 112, 8, r6(0xb89468, { cool: 310 }));
    for(const [x, y] of [[196, 108], [199, 109], [202, 109], [205, 108], [208, 106]]){ P.px(x, y, 0xfff4d8); P.px(x, y + 1, 0xfff4d8); P.px(x + 1, y + 1, 0x8a6444); P.px(x, y - 2, 0xe8d8b4); }
  },
  oken(P){
    himmel(P, W, 134, [0xd0704c, 0xe08c58, 0xeda868, 0xf6c684, 0xfce4ac]);
    for(let y = -13; y <= 13; y++) for(let x = -13; x <= 13; x++){ const r = Math.hypot(x, y); if(r < 13 && (r < 10.4 || (x + y) % 2)) P.px(100 + x, 92 + y, r < 8.6 ? 0xfffbe2 : r < 10.4 ? 0xfff0b4 : 0xfce0a0); }
    for(const [x, y, s, n] of [[40, 66, 0.55, 5], [170, 44, 0.7, 6], [120, 24, 0.5, 8]]) moln(P, x, y, s, n, [0xffeed0, 0xfcd8a8, 0xf0b484, 0xdc946c]);
    const D = [0xf0b478, 0.5], mesa = (a, b, t) => x => x < a || x > b ? 200 : t + vn(x, 2, 5, 4) * 3 + Math.max(0, 6 - (x - a)) * 2.4 + Math.max(0, 6 - (b - x)) * 2.4;
    klippa(P, 4, 58, mesa(5, 56, 92), 138, OKEN, 3, { dim: D }); klippa(P, 108, 140, mesa(108, 138, 104), 138, OKEN, 5, { dim: [0xf4c088, 0.62] }); as(P, W, 134, 12, 28, r6(0xc87850, { mid: 2, cool: 330 }), 142, { dim: [0xf0b478, 0.4] });
    klippa(P, 26, 84, x => Math.abs(x - 54) < 9 ? 104 + Math.abs(x - 54) * 0.3 : x < 34 ? 118 - (x - 26) : x < 46 ? 106 : x < 74 ? 108 + (x - 62) * 0.6 : 116 + (x - 74), 146, OKEN, 8, { dim: [0xeca870, 0.2] });
    for(let y = 114; y < 146; y++) for(let x = 44; x < 66; x++){ const dy = Math.max(0, 124 - y); if(Math.hypot(x - 55, dy) < 8) P.px(x, y, y < 136 ? 0xfada9c : 0xe4b070); }   // valvet
    const S = r6(0xe6b472, { mid: 2, cool: 330 }); for(let y = 136; y < LH; y++) for(let x = 0; x < W; x++){ const k = 140 + Math.sin(x * 0.05) * 3 + fbm(x, 3, 14) * 4; if(y < k) continue; const v = y * 0.9 + Math.sin(x * 0.07 + y * 0.05) * 4; P.px(x, y, tone(S, (y < k + 1 ? 0.9 : 0.42) + (v % 6 < 1 ? -0.28 : v % 6 < 2 ? 0.2 : 0) + (vn(x, y, 14, 6) - 0.5) * 0.4)); }
    klippa(P, 128, W, x => 82 - Math.min(20, (x - 128) * 1.6) + (x > 168 ? -6 : 0) + (x > 212 ? 9 : 0) + vn(x, 0, 7, 41) * 6, 172, OKEN, 17, { ljus: (x, y) => (x < 142 ? 0.35 : x > 168 && x < 180 ? 0.2 : x > 204 && x < 214 ? -0.3 : 0) - Math.max(0, y - 140) * 0.006 });
  },
  trask(P){
    himmel(P, W, 134, [0x6a9088, 0x80a698, 0x9abcaa, 0xb8d2bc, 0xdce8cc]);
    for(let y = -9; y <= 9; y++) for(let x = -9; x <= 9; x++){ const r = Math.hypot(x, y); if(r < 9 && (r < 7 || (x + y) % 2)) P.px(84 + x, 72 + y, 0xf4f6dc); }
    const tr = (y0, seed, R, dim, n) => { const F = Form(W, 140); for(let i = 0; i < n; i++){ const x = (i + A.hash(i, 1, seed) * 0.8) * W / n, y = y0 + A.hash(i, 2, seed) * 14, r = 8 + A.hash(i, 3, seed) * 7; F.part({ line: false }); F.cap(x, y, x, 138, 1.4, 1.8, R, { dl: -0.3 }); lov(F, [[x - r * 0.7, y + 4, r * 0.7], [x + r * 0.7, y + 3, r * 0.75], [x, y - 2, r]], R); }
      const Q = F.bake({ outline: false }); for(let y = 0; y < 136; y++) for(let x = 0; x < W; x++){ const q = Q.get(x, y); if(q >= 0) P.px(x, y, mix(q, dim[0], Math.min(0.92, dim[1] + Math.max(0, y - 100) * 0.012))); } };
    tr(84, 3, r6(0x5e8068, { cool: 200 }), [0xc4d8c4, 0.62], 9); tr(100, 5, r6(0x4e7452, { cool: 210 }), [0xa8c4b0, 0.36], 7); as(P, W, 134, 10, 27, r6(0x4a6a46, { cool: 210 }), 134, { dim: [0xa0bca4, 0.3] });
    vatten(P, 130, 156, [0xd4e4c8, 0x8cae94, 0x5c8470, 0x46695a, 0x385648], 9);
    for(const [lx, ly, bl] of [[22, 146, 1], [66, 150, 0], [88, 141, 1], [112, 148, 0], [48, 139, 0]]){ for(let y = -2; y <= 2; y++) for(let x = -6; x <= 6; x++){ const q = Math.hypot(x / 6, y / 2.3); if(q < 1 && !(x > 1 && y === 0)) P.px(lx + x, ly + y, y === 2 || q > 0.85 && y > 0 ? 0x2c5630 : y < 0 ? 0x8cc060 : 0x68a04c); } if(bl){ P.px(lx - 1, ly - 2, 0xf8e8f0); P.px(lx, ly - 3, 0xf4b8cc); P.px(lx + 1, ly - 2, 0xf8e8f0); P.px(lx, ly - 2, 0xf6d050); } }
    const M = r6(0x5a7a3e, { cool: 210 }); for(let y = 148; y < LH; y++) for(let x = 0; x < W; x++){ const k = 154 + Math.round(fbm(x, 2, 12) * 6 - 3); if(y < k) continue; P.px(x, y, y === k ? 0x9cc070 : tone(M, 0.2 + (fbm(x, y * 1.6, 6) - 0.5) * 1.1)); }
    klippa(P, 152, W, x => 108 - Math.min(16, (x - 152) * 1.2) + fbm(x, 0, 41) * 12, 172, TRASK, 21, { gras: r6(0x54803e, { cool: 210 }), ljus: x => x < 166 ? 0.25 : 0 });
    cypress().getContext && P.rita(cypress(), 104, 44); P.rita(vass(), 0, 132); P.rita(vass(), 76, 126);
  },
  glaciar(P){
    himmel(P, W, 126, [0x4a78b4, 0x6c9cd0, 0x98c0e4, 0xc4def0, 0xecf4f4]); moln(P, 50, 58, 0.8, 3); moln(P, 112, 40, 0.6, 7); moln(P, 176, 26, 0.7, 11);
    // toppar i fjärran med snö på solsidan
    const BERG = r6(0x8ca8c8, { mid: 2, cool: 240 }), topp = [[18, 78, 0.9], [58, 66, 1.05], [96, 84, 0.8], [132, 74, 0.95]];
    for(let x = 0; x < W; x++) for(const [i, [px, py, k]] of topp.entries()){ const y0 = Math.round(py + Math.abs(x - px) * k + vn(x, i, 5, 13) * 5); for(let y = y0; y < 128; y++){ const sno = y < py + 24 + vn(x, i, 6, 17) * 12, sol = x < px + (vn(x, y, 7, 19) - 0.5) * 9; P.px(x, y, mix(sno ? (sol ? 0xffffff : 0xc4d8ec) : tone(BERG, (sol ? 0.35 : -0.15) + (vn(x + y * 0.5, y, 7, 23) - 0.5) * 0.7), 0xd4e6f2, Math.min(0.75, 0.24 + (y - py) * 0.008))); } }
    // issjön med flak
    vatten(P, 126, 159, [0xf4fcfc, 0xa8dcec, 0x6cb4d4, 0x4a92bc, 0x3c7ca8], 9);
    for(const [fx, fy, r] of [[24, 134, 13], [70, 131, 10], [48, 143, 16], [98, 141, 12], [118, 133, 8]]) for(let y = -3; y <= 4; y++) for(let x = -r; x <= r; x++){ const q = Math.hypot(x / r, y / 3) + (vn(fx + x, fy + y, 4, 3) - 0.5) * 0.3; if(y <= 1 && q < 1) P.px(fx + x, fy + y, y < 0 ? 0xffffff : 0xe4f2f8); else if(y > 1 && Math.abs(x) < r - 2 - (y - 2)) P.px(fx + x, fy + y, y === 4 ? 0x3c7ca8 : 0x8cc4e0); }
    const SN = [0xffffff, 0xf0f7fb, 0xdceaf4, 0xc4d8e8]; for(let y = 146; y < LH; y++) for(let x = 0; x < W; x++){ const k = 150 + Math.round(fbm(x, 2, 12) * 6); if(y < k) continue; P.px(x, y, y === k ? 0xffffff : SN[Math.floor(klot(fbm(x, y * 2, 5) * 4.4 - 0.6, 0, 3))]); }
    // isväggen med snö på krönet, som klipporna på de andra platserna
    const IS = [[r6(0xb4dcf0, { mid: 2, cool: 232, warm: 190 }), 13], [r6(0x7cbade, { mid: 2, cool: 235, warm: 190 }), 9], [r6(0xd4ecf6, { mid: 1, cool: 230, warm: 190 }), 7]];
    klippa(P, 128, W, x => 84 - Math.min(20, (x - 128) * 1.5) + Math.sin(x * 0.09) * 4 + fbm(x, 0, 41) * 10 - (x > 190 ? 6 : 0), 172, IS, 9, { gras: [0xffffff, 0xf8fcff, 0xe4f0f8, 0xc8dcec, 0x9cc0dc, 0x7ca4c8], ljus: (x, y) => (x < 146 ? 0.3 : x > 192 && x < 206 ? -0.25 : 0) - Math.max(0, y - 140) * 0.005 });
    // istappar under krönet, och en skugga av ett djur inne i isen
    for(const [x, y, h] of [[136, 92, 9], [143, 88, 13], [150, 89, 8], [163, 90, 14], [171, 91, 9], [182, 88, 11], [198, 84, 13], [212, 84, 9], [222, 86, 12]]) for(let i = 0; i < h; i++){ const b = Math.max(0, Math.round((h - i) / 5)); for(let k = -b; k <= b; k++) P.px(x + k, y + i, k < 0 || (b === 0 && i < h - 1) ? 0xffffff : k === 0 ? 0xdcf0fa : 0x9cc8e4); }
    for(const [x, y] of [[104, 72], [112, 76], [22, 92]]){ P.px(x, y, 0x5a6478); P.px(x - 1, y - 1, 0x5a6478); P.px(x + 1, y - 1, 0x5a6478); P.px(x - 2, y - 1, 0xf6f0e6); P.px(x + 2, y - 1, 0xf6f0e6); }
  },
  // Havsbotten vid ebb: havet har dragit sig undan och lämnat pölar, koraller och ett gammalt vrak
  havet(P){
    himmel(P, W, 128, [0x3c8cac, 0x5cacc0, 0x8cc8cc, 0xc0e0d0, 0xf6ecc8]);
    moln(P, 36, 60, 0.9, 4); moln(P, 118, 38, 0.7, 8); moln(P, 92, 92, 0.6, 13); moln(P, 196, 30, 0.8, 17);
    as(P, W, 122, 16, 23, r6(0x6c98a8, { cool: 225 }), 128, { dim: [0xc4dedc, 0.55], sk: 0.9 });
    vatten(P, 126, 140, [0xf4faf4, 0xa0dcdc, 0x54acbc, 0x3c90a8, 0x2e7894], 9);
    const S = r6(0xdcc094, { mid: 2, cool: 250 }); for(let y = 134; y < LH; y++) for(let x = 0; x < W; x++){ const k = 138 + Math.round(fbm(x, 2, 15) * 6 - 2); if(y < k) continue; const v = y * 1.1 + Math.sin(x * 0.09 + y * 0.08) * 3; P.px(x, y, y === k ? 0xf4faf4 : tone(S, 0.4 + (v % 5 < 1 ? -0.26 : v % 5 < 2 ? 0.16 : 0) + (vn(x, y * 2, 12, 6) - 0.5) * 0.5)); }
    // pölarna som blev kvar
    for(const [cx, cy, r, h] of [[20, 153, 17, 3], [102, 147, 14, 2.4], [70, 163, 24, 4], [128, 159, 13, 3], [10, 170, 14, 3]]) for(let y = -6; y <= 6; y++) for(let x = -r - 3; x <= r + 3; x++){ const q = Math.hypot(x / r, y / h) + (vn(cx + x, cy + y, 5, 3) - 0.5) * 0.35; if(q < 1.16 && cx + x >= 0) P.px(cx + x, cy + y, q > 1 ? (y < 0 ? 0x9c8468 : 0xf8ecd0) : y < -h * 0.4 ? 0x3c90a8 : (x + y * 3) % 11 < 3 && y < h * 0.4 ? 0xc8ecec : 0x6cc0c8); }
    P.rita(vrak(), 22, 96);
    klippa(P, 126, W, x => 86 - Math.min(18, (x - 126) * 1.4) + Math.sin(x * 0.1) * 4 + fbm(x, 0, 41) * 10 - (x > 188 ? 6 : 0), 172, REV, 13, { gras: TANG, ljus: (x, y) => (x < 144 ? 0.34 : x > 188 && x < 202 ? -0.25 : 0) - Math.max(0, y - 140) * 0.005 });
    // tång som hänger ner från krönet
    for(const [x0, y0, h] of [[134, 80, 26], [149, 78, 18], [163, 80, 34], [181, 78, 22], [199, 72, 36], [216, 74, 24], [227, 74, 30]]) for(let i = 0; i < h; i++){ const x = Math.round(x0 + Math.sin(i * 0.35 + x0) * 1.6), t = TANG; P.px(x, y0 + i, t[1]); P.px(x + 1, y0 + i, t[3]); if(i % 4 === 1) P.px(x - 1, y0 + i, t[2]); if(i % 4 === 3) P.px(x + 2, y0 + i, t[2]); }
    P.rita(korall(r6(0xe86c7c, { cool: 320 }), 30, 2), 108, 140); P.rita(korall(r6(0xf0a050, { cool: 340 }), 22, 5), 0, 140); P.rita(korall(r6(0x9c6cc0, { cool: 260 }), 24, 7), 92, 144);
    // sjöstjärnor och snäckor på klippan
    for(const [x, y, c, d] of [[158, 122, 0xf08c4c, 0xb85030], [206, 118, 0xf0c050, 0xb07828], [182, 136, 0xf08c4c, 0xb85030]]){ P.px(x, y, c); for(const [a, b] of [[0, -1], [0, -2], [-1, 0], [-2, -1], [1, 0], [2, -1], [-1, 1], [-2, 2], [1, 1], [2, 2]]) P.px(x + a, y + b, Math.abs(a) + Math.abs(b) > 2 ? d : c); }
    ammonit(P, 172, 104, 6, r6(0xd8c0a0, { cool: 300 }));
  },
  // Molntopparna: klippnålar som sticker upp ur ett hav av moln, med flygödlornas bon
  moln(P){
    himmel(P, W, 146, [0x4c62ac, 0x7484c4, 0xa8a4d8, 0xe0bcd4, 0xfce0c8]);
    for(let y = -12; y <= 12; y++) for(let x = -12; x <= 12; x++){ const r = Math.hypot(x, y); if(r < 12 && (r < 9.6 || (x + y) % 2)) P.px(88 + x, 98 + y, r < 8 ? 0xfffbe8 : r < 9.6 ? 0xfff0c4 : 0xfcdcc0); }
    moln(P, 40, 44, 0.7, 5, [0xffffff, 0xf4eaf4, 0xdcd0ec, 0xb8b4e0]); moln(P, 150, 34, 0.8, 9, [0xffffff, 0xf4eaf4, 0xdcd0ec, 0xb8b4e0]); moln(P, 104, 70, 0.5, 14, [0xffffff, 0xf8e8ec, 0xe8d0e0, 0xc8bce0]);
    const nal = (cx, b, t) => x => { const d = Math.abs(x - cx); return d > b ? 220 : t + Math.pow(d / b, 2.2) * 60 + vn(x, 1, 3, cx) * 5; }, hav = (y0, seed, R, n) => { const F = Form(W, LH); F.part({ line: false, shadow: false }); for(let i = 0; i < n; i++){ const x = (i + A.hash(i, 1, seed)) * W / n, r = 7 + A.hash(i, 2, seed) * 9; F.ell(x, y0 + A.hash(i, 3, seed) * 6, r * 1.5, r * 0.8, R, { dl: 0.16 }); } F.bake({ outline: false, into: P }); for(let y = y0 + 6; y < LH; y++) for(let x = 0; x < W; x++) P.px(x, y, tone(R, 0.45 - (y - y0) * 0.012 + (vn(x, y * 3, 18, seed) - 0.5) * 0.5)); };
    const GR = r6(0x7ca468, { cool: 210 });
    klippa(P, 24, 50, nal(36, 11, 92), 146, SKIFFER, 4, { gras: GR, dim: [0xdcc4dc, 0.55] }); klippa(P, 104, 128, nal(116, 10, 84), 146, SKIFFER, 6, { gras: GR, dim: [0xdcc4dc, 0.5] });
    hav(134, 3, [0xffffff, 0xfcf0f0, 0xf0dcec, 0xd4c8e8, 0xb8b4e0], 9);
    klippa(P, 48, 84, nal(64, 15, 74), 164, SKIFFER, 8, { gras: GR, dim: [0xd8c8e4, 0.14] }); klippa(P, 0, 22, nal(4, 16, 88), 164, SKIFFER, 9, { gras: GR, dim: [0xd8c8e4, 0.2] });
    P.rita(bo(), 50, 69);
    hav(150, 7, [0xffffff, 0xfaf4fa, 0xe8e0f4, 0xccc8ec, 0xa8acdc], 8);
    const M = r6(0x7c9c68, { cool: 215 }); for(let y = 158; y < LH; y++) for(let x = 0; x < W; x++){ const k = 164 + Math.round(fbm(x, 2, 12) * 6 - 3); if(y < k) continue; P.px(x, y, y === k ? 0xb8d490 : tone(M, 0.24 + (fbm(x, y * 1.6, 6) - 0.5) * 1.1)); }
    klippa(P, 130, W, x => 80 - Math.min(20, (x - 130) * 1.5) + Math.sin(x * 0.085) * 4 + fbm(x, 0, 41) * 10 - (x > 180 ? 7 : 0), 174, SKIFFER, 15, { gras: GR, ljus: (x, y) => (x < 148 ? 0.34 : x > 182 && x < 198 ? -0.24 : 0) - Math.max(0, y - 140) * 0.005 });
    // en flygödlas avtryck i klippväggen
    for(const [x0, y0, x1, y1] of [[176, 118, 163, 108], [163, 108, 150, 112], [180, 118, 193, 108], [193, 108, 207, 113], [178, 116, 178, 125], [178, 116, 183, 110], [183, 110, 190, 114]]){ const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for(let i = 0; i <= n; i++){ const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n); P.px(x, y, 0xf4ecd8); P.px(x, y + 1, 0x584c78); } }
    // tre flygödlor långt borta
    for(const [x, y, k] of [[100, 46, 1], [118, 54, 0], [30, 72, 0]]){ const c = 0x54508c; for(let i = 0; i < 5; i++){ P.px(x - 1 - i, y - (k ? [1, 2, 2, 1, 0][i] : [0, 1, 1, 0, -1][i]), c); P.px(x + 1 + i, y - (k ? [1, 2, 2, 1, 0][i] : [0, 1, 1, 0, -1][i]), c); } P.px(x, y, c); P.px(x, y + 1, c); P.px(x + 1, y + 1, c); P.px(x + 2, y + 1, c); }
  },
  vulkan(P){
    himmel(P, W, 146, [0x3c2c4c, 0x643c58, 0x9c4c54, 0xd87450, 0xf8b468]);
    const cx = 74, topp = x => 62 + Math.abs(x - cx) * 0.85 + (Math.abs(x - cx) < 11 ? 9 - Math.abs(x - cx) * 0.6 : 0) + vn(x, 1, 6, 3) * 3; const B = r6(0x5a4450, { cool: 280 });
    for(let i = 0; i < 8; i++) moln(P, cx + 4 + i * 11 - i * i * 0.5, 62 - i * 7, 0.42 + i * 0.09, 20 + i, [0xc8a4a0, 0x9c7c88, 0x745a70, 0x544058]);
    as(P, W, 138, 14, 28, r6(0x744858, { cool: 290 }), 148, { dim: [0xe08c5c, 0.4] });
    for(let x = 0; x < W; x++) for(let y = Math.round(topp(x)); y < 150; y++) P.px(x, y, tone(B, (x < cx ? 0.35 : -0.1) + (vn(x + (x < cx ? y : -y) * 0.6, y, 7, 5) - 0.5) * 0.9));
    for(let x = cx - 9; x <= cx + 9; x++){ const y = Math.round(topp(x)); P.px(x, y, 0xfff0a0); P.px(x, y + 1, 0xf88a3c); }
    for(const [k, x0] of [[-0.35, cx - 3], [0.15, cx + 1], [0.6, cx + 4]]) for(let y = 72; y < 146; y++){ const x = Math.round(x0 + (y - 70) * k + Math.sin(y * 0.3) * 1.5); P.px(x, y, 0xfff0a0); P.px(x + 1, y, 0xf88a3c); P.px(x - 1, y, 0xd84a30); }
    vatten(P, 142, 166, [0xf8c88c, 0xb87068, 0x744a60, 0x583c54, 0x462e48], 7);
    const AS = r6(0x5c4c54, { cool: 285 }); for(let y = 152; y < LH; y++) for(let x = 0; x < W; x++){ const k = 156 + Math.round(fbm(x, 2, 12) * 6 - 2); if(y < k) continue; P.px(x, y, y === k ? 0xb88074 : tone(AS, 0.2 + (fbm(x, y * 2, 5) - 0.5) * 1.3)); }
    // basaltklippan med glödande sprickor
    const BA = [[r6(0x64545c, { mid: 2, cool: 285 }), 13], [r6(0x4c3e4a, { mid: 2, cool: 280 }), 10], [r6(0x7c5c58, { mid: 2, cool: 300 }), 6]];
    klippa(P, 130, W, x => 84 - Math.min(18, (x - 130) * 1.7) + (x > 172 ? -6 : 0) + (x > 210 ? 8 : 0) + vn(x, 0, 6, 41) * 7, 172, BA, 23, { ljus: (x, y) => (x < 144 ? 0.35 : x > 172 && x < 184 ? 0.18 : x > 202 && x < 214 ? -0.28 : 0) - Math.max(0, y - 140) * 0.005 });
    for(const [x0, y0, n] of [[152, 92, 34], [176, 104, 26], [196, 88, 40], [221, 98, 30]]){ let x = x0; for(let i = 0; i < n; i++){ const y = y0 + i; P.px(x, y, i < 3 || i > n - 4 ? 0xd84a30 : 0xffc860); P.px(x + 1, y, 0xe8602c); if(i % 3 === 0) P.px(x - 1, y, 0x9c3428); if(A.hash(i, x0, 3) < 0.45) x += A.hash(i, x0, 4) < 0.5 ? -1 : 1; } }
    for(let i = 0; i < 26; i++){ const x = Math.floor(A.hash(i, 1, 90) * W), y = 20 + Math.floor(A.hash(i, 2, 90) * 116); P.px(x, y, i % 3 ? 0xf8a050 : 0xffe890); }
  },
};
const KLAR = new Map();
export function landskap(id){ let P = KLAR.get(id); if(P) return P; P = A.Pix(W, LH);
  P.rita = (cv, dx, dy) => { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; for(let y = 0; y < cv.height; y++) for(let x = 0; x < cv.width; x++){ const i = (y * cv.width + x) * 4; if(d[i + 3] > 128 && dx + x >= 0 && dy + y >= 0 && dx + x < W && dy + y < LH) P.px(dx + x, dy + y, (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]); } };
  REC = { P, moln: [], him: null, vatten: null, topp: 0 }; MALA[id](P); const R = REC; REC = null;
  // det som inte är himmel ligger framför molnen
  R.fram = new Uint8Array(W * LH); for(let i = 0; i < W * LH; i++) R.fram[i] = P.d[i] !== R.him[i] ? 1 : 0;
  R.F = P.d.slice(); for(const m of R.moln) for(let y = 0; y < m.Q.h; y++) for(let x = 0; x < m.Q.w; x++){ const q = m.Q.get(x, y), X = m.x + x, Y = m.y + y; if(q >= 0 && X >= 0 && Y >= 0 && X < W && Y < LH && !R.fram[Y * W + X]) P.px(X, Y, q); }
  LAGER.set(id, R); KLAR.set(id, P); return P; }
const LAGER = new Map(), LEV = new Map();
// Landskapet i lager till grävplatsen, bredare än spelet (E bildpunkter extra på var sida, speglade) och med mer himmel upptill (U):
// { him, fram, moln: [{ im, x, y, s }], vatten: { y, bilder: [8 st] } | null, glod }
export const E = 48, U = 112;
const spegla = x => x < 0 ? -1 - x : x >= W ? 2 * W - 1 - x : x;
const GLOD = new Set([0xffc860, 0xe8602c, 0xfff0a0, 0xf88a3c]);
export function levande(id){
  let v = LEV.get(id); if(v) return v; landskap(id); const R = LAGER.get(id), B = W + 2 * E, H1 = A.Pix(B, U + LH), F1 = A.Pix(B, LH), G1 = id === 'vulkan' ? A.Pix(B, LH) : null, mork = mix(R.topp, 0x182040, 0.28);
  for(let x = 0; x < B; x++){ const sx = spegla(x - E);
    for(let y = 0; y < U; y++) H1.px(x, y, A.bayer(x, y) < (y / U) * 1.15 ? R.topp : mork);
    for(let y = 0; y < LH; y++){ const i = y * W + sx; H1.px(x, U + y, R.him[i]); if(R.fram[i]){ F1.px(x, y, R.F[i]); if(G1 && GLOD.has(R.F[i])) G1.px(x, y, mix(R.F[i], 0xfff8d0, 0.6)); } } }
  let vat = null; if(R.vatten){ const { y0, y1, f } = R.vatten, bilder = []; for(let k = 0; k < 8; k++){ const Q = A.Pix(B, y1 - y0);
    for(let y = y0; y < y1; y++){ const sk = Math.round(Math.sin(k / 8 * Math.PI * 2 + y * 0.8) * 1.7); for(let x = 0; x < B; x++){ const sx = spegla(x - E); if(R.F[y * W + sx] === f(sx, y)) Q.px(x, y - y0, f(sx + sk, y)); } } bilder.push(Q.canvas()); } vat = { y: y0, bilder }; }
  v = { him: H1.canvas(), fram: F1.canvas(), glod: G1 && G1.canvas(), vatten: vat, moln: R.moln.map(m => ({ im: m.Q.canvas(), x: m.x, y: m.y, s: m.s })) };
  LEV.set(id, v); return v; }
// kartans små bilder: ett utsnitt (46×44) av landskapet
const UTSNITT = { kust: [64, 98], oken: [30, 102], trask: [46, 108], glaciar: [38, 98], vulkan: [52, 54], havet: [30, 108], moln: [42, 64] }, VB = new Map();
export function vinjett(id, gra){ const k = id + (gra ? 1 : 0); let cv = VB.get(k); if(cv) return cv; const L = landskap(id), [ox, oy] = UTSNITT[id], P = A.Pix(46, 44);
  for(let y = 0; y < 44; y++) for(let x = 0; x < 46; x++) P.px(x, y, x === 0 || y === 0 || x === 45 || y === 43 ? 0x4a2e20 : x === 1 || y === 1 ? 0xf6d050 : x === 44 || y === 42 ? 0xa87020 : gra ? mix(L.get(ox + x, oy + y), 0x3c4a7a, 0.55) : L.get(ox + x, oy + y));
  cv = P.canvas(); VB.set(k, cv); return cv; }
// ett brett utsnitt (186×62) med ram, till rutan om en ny grävplats
export function vy(id){ const k = 'vy' + id; let cv = VB.get(k); if(cv) return cv; const L = landskap(id), P = A.Pix(186, 62); for(let y = 0; y < 62; y++) for(let x = 0; x < 186; x++){ const e = Math.min(x, y, 185 - x, 61 - y); P.px(x, y, e === 0 ? 0x4a2e20 : e === 1 ? (x < 185 - y * 3 ? 0xf6d050 : 0xa87020) : L.get(x + 14, y + 84)); } cv = P.canvas(); VB.set(k, cv); return cv; }
void ramp; void brus; void VIT; void BONE; void STONE; void LEATHER; void WOOD;
