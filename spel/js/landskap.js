// Platsernas landskap: himmel, fjärran, klippor och växter i målade lager (bredd 234, höjd 190). Samma målning används
// på tre ställen: bakom grävplatsen, nedtonad som väggmålning i museets sal och som liten bild på kartan.
import { Form, ramp, brus, strimma } from './form.js';
import { A, W, r5, r6, K, VIT, BONE, STONE, LEATHER, WOOD, tone, vn, fbm, spr } from './bas.js';
export const LH = 190;
const mix = A.mix, klot = (v, a, b) => Math.max(a, Math.min(b, v));

export function himmel(P, w, h, cols){
  for(let y = 0; y < h; y++) for(let x = 0; x < w; x++){ const v = Math.pow(y / h, 0.85) * (cols.length - 1), i = Math.floor(v), fr = v - i;
    P.px(x, y, fr > 0.8 || (fr > 0.55 && (x + y) % 2 === 0) || (fr > 0.35 && x % 2 === 0 && y % 2 === 0 && (x + y) % 4 === 0) ? cols[Math.min(cols.length - 1, i + 1)] : cols[i]); }
}
// stackmoln av bollar med plan undersida
export function moln(P, cx, by, s, seed, R = [0xfffaf0, 0xf4eee4, 0xdce0ea, 0xb8c6dc]){
  const F = Form(Math.ceil(70 * s) + 4, Math.ceil(30 * s) + 4), ox = 35 * s + 2, oy = 24 * s; F.part({ line: false, shadow: false }); F.clip = (x, y) => y <= oy + (A.hash(x >> 2, seed, 2) < 0.4 ? 1 : 0);
  for(let i = 0; i < 9; i++){ const t = i / 8 * 2 - 1, r = (5 + (1 - t * t) * 8 + A.hash(i, seed, 1) * 3) * s; F.ell(ox + t * 27 * s, oy - r * 0.45, r * 1.05, r * 0.9, R, { dl: 0.18 }); }
  F.clip = null; F.bake({ outline: false, into: P, dx: Math.round(cx - ox), dy: Math.round(by - oy) });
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
const vatten = (P, y0, y1, C, seed) => { for(let y = y0; y < y1; y++) for(let x = 0; x < W; x++){ const d = (y - y0) / (y1 - y0), n = vn(x + y * 3, y * (5 - d * 2), 10 + d * 16, seed); P.px(x, y, n > 0.84 ? C[0] : n > 0.66 ? C[1] : n < 0.24 ? C[3 + (d > 0.6 ? 1 : 0)] : C[2 + (d > 0.55 ? 1 : 0)]); } };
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
    himmel(P, W, 126, [0x4a78b4, 0x6c9cd0, 0x98c0e4, 0xc4def0, 0xecf4f4]); moln(P, 60, 60, 0.8, 3);
    as(P, W, 112, 60, 33, r6(0xa8c4dc, { mid: 2, cool: 240 }), 150, { sk: 1.6, dim: [0xd4e6f2, 0.3] });
    const IS = [[r6(0xd4ecf8, { mid: 1, cool: 230, warm: 190 }), 12], [r6(0x8cc4e4, { mid: 2, cool: 240, warm: 190 }), 9]]; klippa(P, 0, W, x => 118 - fbm(x, 4, 44) * 26, 158, IS, 9, { gras: [0xffffff, 0xf4fafc, 0xe0eef6, 0xc4dcec, 0x9cc0dc] });
    for(let y = 156; y < LH; y++) for(let x = 0; x < W; x++) P.px(x, y, [0xffffff, 0xeef6fa, 0xd8e8f2][Math.floor(klot(fbm(x, y * 2, 5) * 4 - 0.6, 0, 2))]);
  },
  vulkan(P){
    himmel(P, W, 130, [0x3c2c4c, 0x643c58, 0x9c4c54, 0xd87450, 0xf8b468]);
    const topp = x => 60 + Math.abs(x - 110) * 0.85 + (Math.abs(x - 110) < 11 ? 9 - Math.abs(x - 110) * 0.6 : 0) + vn(x, 1, 6, 3) * 3; const B = r6(0x5a4450, { cool: 280 });
    for(let i = 0; i < 7; i++) moln(P, 112 + i * 9 - i * i * 0.6, 58 - i * 8, 0.4 + i * 0.09, 20 + i, [0xc8a4a0, 0x9c7c88, 0x745a70, 0x544058]);
    for(let x = 0; x < W; x++) for(let y = Math.round(topp(x)); y < 150; y++) P.px(x, y, tone(B, (x < 110 ? 0.35 : -0.1) + (vn(x + (x < 110 ? y : -y) * 0.6, y, 7, 5) - 0.5) * 0.9));
    for(const [k, x0] of [[-0.35, 107], [0.15, 111], [0.6, 114]]) for(let y = 70; y < 140; y++){ const x = Math.round(x0 + (y - 70) * k + Math.sin(y * 0.3) * 1.5); P.px(x, y, 0xfff0a0); P.px(x + 1, y, 0xf88a3c); P.px(x - 1, y, 0xd84a30); }
    vatten(P, 142, 166, [0xf8c88c, 0xb87068, 0x744a60, 0x583c54, 0x462e48], 7); for(let y = 164; y < LH; y++) for(let x = 0; x < W; x++) P.px(x, y, tone(r6(0x4a3c48, { cool: 280 }), 0.2 + (fbm(x, y * 2, 5) - 0.5) * 1.4));
  },
};
const KLAR = new Map();
export function landskap(id){ let P = KLAR.get(id); if(P) return P; P = A.Pix(W, LH);
  P.rita = (cv, dx, dy) => { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; for(let y = 0; y < cv.height; y++) for(let x = 0; x < cv.width; x++){ const i = (y * cv.width + x) * 4; if(d[i + 3] > 128 && dx + x >= 0 && dy + y >= 0 && dx + x < W && dy + y < LH) P.px(dx + x, dy + y, (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]); } };
  MALA[id](P); KLAR.set(id, P); return P; }
// kartans små bilder: ett utsnitt (46×44) av landskapet
const UTSNITT = { kust: [64, 98], oken: [30, 102], trask: [46, 108], glaciar: [60, 82], vulkan: [88, 40] }, VB = new Map();
export function vinjett(id, gra){ const k = id + (gra ? 1 : 0); let cv = VB.get(k); if(cv) return cv; const L = landskap(id), [ox, oy] = UTSNITT[id], P = A.Pix(46, 44);
  for(let y = 0; y < 44; y++) for(let x = 0; x < 46; x++) P.px(x, y, x === 0 || y === 0 || x === 45 || y === 43 ? 0x4a2e20 : x === 1 || y === 1 ? 0xf6d050 : x === 44 || y === 42 ? 0xa87020 : gra ? mix(L.get(ox + x, oy + y), 0x3c4a7a, 0.55) : L.get(ox + x, oy + y));
  cv = P.canvas(); VB.set(k, cv); return cv; }
// ett brett utsnitt (186×62) med ram, till rutan om en ny grävplats
export function vy(id){ const k = 'vy' + id; let cv = VB.get(k); if(cv) return cv; const L = landskap(id), P = A.Pix(186, 62); for(let y = 0; y < 62; y++) for(let x = 0; x < 186; x++){ const e = Math.min(x, y, 185 - x, 61 - y); P.px(x, y, e === 0 ? 0x4a2e20 : e === 1 ? (x < 185 - y * 3 ? 0xf6d050 : 0xa87020) : L.get(x + 14, y + 84)); } cv = P.canvas(); VB.set(k, cv); return cv; }
void ramp; void brus; void VIT; void BONE; void STONE; void LEATHER; void WOOD;
