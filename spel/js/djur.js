// Djuren i museet: T. rex, Triceratops och Stegosaurus. Varje djur har åtta delar som grävs fram var för sig och
// sätts på plats i salen. Skeletten ritas i en Form på 206×132 som läggs vid (10, 210) på skärmen, och varje del ritas
// tre gånger: som skugga (saknas), guldkant runt skuggan och som ben (på plats). Sist kommer fynden i marken (FOSS).
import { Form, ramp, brus } from './form.js';
import { A, BONE, STEEL, GOLD, AMBER, SHELL, DEEP, VIT, spr } from './bas.js';

const r5 = (c, o) => ramp(c, 5, o);
export const HOL = r5(0x3a2626);
const TAND = r5(0xf8f0d8, { mid: 1, cool: 40 });
const SIL = Array(6).fill(0x1e2234);
export const SAL_X = 10, SAL_Y = 210, SAL_W = 206, SAL_H = 132;

// ---------- byggstenar ----------
// mjuk kurva genom punkterna, n prov: [x, y, tangentvinkel, t]
function bana(p, n){ const out = [], g = i => p[Math.max(0, Math.min(p.length - 1, i))], f = (u, k) => { const i = Math.min(p.length - 2, Math.floor(u)), t = u - i, a = g(i - 1)[k], b = g(i)[k], c = g(i + 1)[k], d = g(i + 2)[k]; return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); };
  for(let i = 0; i < n; i++){ const u = i / (n - 1) * (p.length - 1), e = 0.02, x = f(u, 0), y = f(u, 1), u2 = Math.min(p.length - 1, u + e), u1 = Math.max(0, u - e); out.push([x, y, Math.atan2(f(u2, 1) - f(u1, 1), f(u2, 0) - f(u1, 0)), i / (n - 1)]); } return out; }
// rörben: smalt skaft och två ledknölar i varje ände
function rorben(F, R, x0, y0, x1, y1, r0, r1, dl = 0){ const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a), ny = Math.cos(a), mx = (x0 + x1) / 2 + nx * r0 * 0.25, my = (y0 + y1) / 2 + ny * r0 * 0.25, m = (r0 + r1) * 0.36;
  F.part(); F.kedja([[x0, y0, r0 * 0.95], [x0 + (mx - x0) * 0.55, y0 + (my - y0) * 0.55, m * 1.05], [mx, my, m], [x1 + (mx - x1) * 0.45, y1 + (my - y1) * 0.45, m * 1.05], [x1, y1, r1 * 0.9]], R, { dl });
  for(const [x, y, r] of [[x0, y0, r0], [x1, y1, r1]]) for(const s of [-1, 1]) F.ell(x + nx * s * r * 0.55, y + ny * s * r * 0.55, r * 0.78, r * 0.78, R, { dl }); }
// kotor längs en kurva. r(t) = kroppens radie, tagg(t) = taggutskott uppåt, chev(t) = nedåt
function kotor(F, R, b, r, tagg, chev, dl = 0){ for(const [x, y, a, t] of b){ let nx = Math.sin(a), ny = -Math.cos(a); if(ny > 0){ nx = -nx; ny = -ny; } const q = r(t), h = tagg ? tagg(t) : 0, k = chev ? chev(t) : 0, lut = -0.35;
    F.part(); if(k > 0.6) F.cap(x - nx * q, y - ny * q, x - nx * (q + k) - 1.2, y - ny * (q + k), 0.7, 0.45, R, { dl: dl - 0.15 });
    if(h > 0.6){ const tx = x + nx * (q + h) + lut * h * 0.4, ty = y + ny * (q + h); F.cap(x + nx * q * 0.5, y + ny * q * 0.5, tx, ty, Math.max(0.7, q * 0.48), Math.max(0.6, q * 0.4), R, { dl: dl + 0.05 }); }
    F.ell(x, y, q * 1.12, q, R, { dl, rot: a }); } }
// revben: bågar som går bakåt och sluter sig fram. s = 1 när djuret ser åt höger
function revbur(F, R, b, len, dl, r = 1){ b.forEach(([x, y, , t]) => { const L = len(t); F.part(); F.kedja([[x + 0.6, y + 0.5, 1.3 * r], [x - L * 0.09, y + L * 0.22, 1.25 * r], [x - L * 0.15, y + L * 0.52, 1.35 * r], [x - L * 0.08, y + L * 0.8, 1.15 * r], [x + L * 0.05, y + L, 0.7 * r]], R, { dl }); }); }
const tander = (F, pts, ner, ben) => { if(!ben) return; F.part({ shadow: false }); pts.forEach(([x, y, l]) => F.cap(x, y, x - 0.5, y + (ner ? l : -l), 1, 0.25, TAND, { dl: 0.15 })); };

// ---------- T. rex ----------
// skallen och käken i egna koordinater (52×46), så att fyndet i marken är samma skalle som i salen
export function rexSkalle(F, R, ben){
  F.part(); F.poly([[1, 29], [2, 13], [5, 7], [11, 3], [18, 1], [22, 2.4], [26, 2], [31, 5], [40, 7], [47, 10], [51, 14.6], [52, 20], [50, 25], [44, 27], [34, 28], [24, 26], [15, 27], [10, 32], [5, 33]], R, { l: 0.5, bev: 0.3, f: ben ? (x, y) => brus(0.14, 4, 2, 2)(x, y) + (y > 21 ? -0.12 : y < 7 ? 0.14 : 0) : null });
  if(!ben) return;
  F.ell(18.6, 9.6, 3.4, 3.2, HOL); F.poly([[17, 11], [21, 11], [20, 18], [18.4, 18]], HOL, { l: -0.1, bev: 0 });                       // ögonhålan
  F.poly([[24, 9], [32, 11], [37, 18.6], [34, 21], [25.6, 20.4]], HOL, { l: -0.05, bev: 0 });                                       // öppningen framför ögat
  F.poly([[6, 11], [13, 9], [13, 17], [15, 22.6], [8, 25], [6.6, 18]], HOL, { l: -0.05, bev: 0 });                                    // tinningen
  F.ell(45.6, 13, 2.4, 1.5, HOL, { rot: 0.4 });
  F.addLine(27, 4, 45, 9.6, 0.35); F.addLine(24, 22.6, 48, 23.4, -0.32); F.addLine(14, 5, 22, 3.6, 0.3); F.addLine(38, 9, 40, 20, -0.25); F.pxs(VIT, 20, 2, 21, 2, 33, 7, 34, 7);
  tander(F, [[24, 26.6, 3], [27, 27.4, 5], [30, 28, 6], [33.4, 28, 5], [36.6, 28, 6.4], [40, 27.6, 5], [43.4, 27, 4.4], [46.6, 26, 3.6], [49.4, 25, 2.6]], true, ben);
}
export function rexKake(F, R, ben){
  F.part(); F.poly([[1, 32], [6, 30], [12, 32.6], [20, 35], [32, 37.6], [44, 37], [48, 38.4], [48.6, 41], [44, 44.6], [32, 46], [19, 43.6], [8, 39], [2, 36]], R, { l: 0.38, bev: 0.3, f: ben ? brus(0.14, 7, 2, 2) : null });
  if(!ben) return; F.ell(14.4, 37, 2.8, 1.3, HOL, { rot: 0.3 }); F.addLine(20, 41, 44, 42.4, -0.35); F.addLine(6, 31.4, 20, 36, 0.3);
  tander(F, [[24, 36.6, 3], [27.4, 37.4, 4], [31, 38, 4.6], [34.6, 38, 4], [38, 37.6, 4.6], [41.6, 37.4, 3.6], [45, 38, 2.8]], false, ben);
}
const med = (F, dx, dy, fn) => { F.ox += dx; F.oy += dy; fn(); F.ox -= dx; F.oy -= dy; };
const REX_RYGG = bana([[84, 47], [100, 43], [118, 42], [132, 40]], 11), REX_HALS = bana([[133, 39], [141, 33], [146, 25], [153, 19]], 8), REX_SVANS = bana([[2, 28], [18, 38], [40, 46], [62, 49], [80, 48]], 21);
function rexBen(F, R, kx, ky, ax, ay, tx, ty, dl){   // höft → knä → vrist → tårot
  F.part(); F.cap(ax - 1, ay + 1, tx, ty, 2.2, 2, R, { dl }); F.cap(ax + 1.4, ay + 1, tx + 1.6, ty, 1.4, 1.3, R, { dl: dl - 0.15 });
  rorben(F, R, kx - 0.5, ky + 2, ax, ay, 3.7, 2.6, dl); F.part({ line: false, shadow: false }); F.cap(kx - 3, ky + 5, ax - 2, ay - 6, 0.7, 0.5, R, { dl: dl - 0.4 });
  rorben(F, R, 88, 53, kx, ky, 5, 4.3, dl);
  const f = 125; for(const [dx, d2] of [[4, -0.12], [8.6, 0.06], [12, 0]]){ F.part(); F.kedja([[tx, ty, 1.9], [tx + dx * 0.55, (ty + f) / 2 - 1.2, 1.6], [tx + dx, f - 1.4, 1.4]], R, { dl: dl + d2 }); F.part({ shadow: false }); F.cap(tx + dx + 0.6, f - 1.6, tx + dx + 4, f, 1.1, 0.35, TAND === R ? R : R, { dl: dl - 0.3 }); }
  F.part(); F.cap(tx - 1, ty, tx - 4, ty + 3, 1, 0.5, R, { dl: dl - 0.2 });
}
const TREX_TD = {
  svans(F, R){ kotor(F, R, REX_SVANS, t => 1 + t * 2.7, t => t * 5, t => t < 0.95 ? 1 + t * 5 : 0); },
  ben2(F, R){ rexBen(F, R, 84, 84, 66, 102, 70, 117, -0.38); },
  backen(F, R, ben){ F.part(); F.cap(84, 55, 71, 71, 2.2, 1.2, R, { dl: -0.12 }); F.part(); F.kedja([[92, 55, 2.3], [101, 73, 1.7], [98, 77, 1.6]], R); F.cap(98, 77, 107, 76, 1.9, 2.3, R);
    F.part(); F.poly([[72, 49], [75, 42], [84, 38], [97, 38], [104, 43], [103, 50], [95, 53], [91, 58], [85, 58], [82, 53]], R, { l: 0.42, bev: 0.32, f: ben ? (x, y) => ((x * 2 + y) % 9 === 0 ? -0.16 : 0) + brus(0.12, 6, 2, 2)(x, y) : null }); if(ben) F.ell(89, 52.6, 2.4, 2.2, HOL); },
  hals(F, R){ kotor(F, R, REX_RYGG, t => 3.5 - t * 0.3, t => 6.5 - t * 1.5, null); kotor(F, R, REX_HALS, t => 3.2 - t * 0.4, t => 3.6 - t, null); },
  revben(F, R){ const b = REX_RYGG.slice(1); revbur(F, R, b.map(([x, y, a, t]) => [x + 3, y + 1, a, t]), t => 18 + Math.sin(t * 2.6) * 12, -0.42); revbur(F, R, b, t => 19 + Math.sin(t * 2.6) * 13, 0.02, 1.12);
    for(let i = 0; i < 6; i++){ F.part(); F.cap(103 + i * 5, 76 - i * 1.1, 108 + i * 5, 74.5 - i * 1.1, 0.8, 0.7, R, { dl: -0.2 }); } },
  ben1(F, R){ rexBen(F, R, 105, 80, 90, 101, 98, 117, 0); },
  armar(F, R){ F.part(); F.kedja([[117, 46, 1.6], [126, 53, 2], [133, 60, 2.6]], R, { dl: 0.05 }); F.part(); F.ell(133.4, 63, 3, 2.6, R); rorben(F, R, 133, 62, 137, 70, 1.9, 1.5, 0); rorben(F, R, 137, 70, 144, 67, 1.4, 1.1, 0); for(const [x, y] of [[149, 68], [148.6, 64.4]]){ F.part({ shadow: false }); F.kedja([[144, 67, 0.9], [x - 1.4, y - 0.8, 0.8], [x, y + 1.4, 0.35]], R); } },
  kake(F, R, ben){ med(F, 151, 1, () => rexKake(F, R, ben)); }, skalle(F, R, ben){ med(F, 151, 1, () => rexSkalle(F, R, ben)); },
};
const TREX_ORDNING = [['ben', 'ben2'], ['svans', 'svans'], ['hals', 'hals'], ['revben', 'revben'], ['backen', 'backen'], ['ben', 'ben1'], ['armar', 'armar'], ['kake', 'kake'], ['skalle', 'skalle']];
const TREX_MITT = { skalle: [187, 226], kake: [186, 250], hals: [140, 246], revben: [122, 268], armar: [150, 276], backen: [98, 258], ben: [106, 294], svans: [50, 254] };

// ---------- fyrfotaben ----------
function tass(F, R, x, y, f, dl, n = 3){ for(let i = 0; i < n; i++){ F.part(); F.kedja([[x - 2 + i * 2, y, 1.8], [x - 3 + i * 3.6, f - 2.4, 1.8]], R, { dl: dl - 0.1 + i * 0.05 }); F.part({ shadow: false }); F.ell(x - 2.6 + i * 4, f - 1.2, 1.9, 1.3, R, { dl: dl - 0.25 }); } }
function bakben(F, R, x, y, f, dl, t = 1){ const h = f - y; tass(F, R, x - 1, f - 8, f, dl); rorben(F, R, x + 5, y + h * 0.47, x - 1, f - 9.6, 4 * t, 3.2 * t, dl); F.part({ line: false, shadow: false }); F.cap(x + 1, y + h * 0.55, x - 4, f - 14, 0.9, 0.7, R, { dl: dl - 0.4 }); rorben(F, R, x, y, x + 6, y + h * 0.44, 5.4 * t, 4.8 * t, dl); }
function framben(F, R, x, y, f, dl, t = 1){ const h = f - y; F.part(); F.poly([[x - 17, y - 17], [x - 11, y - 20], [x - 2, y - 6], [x + 4, y - 2], [x + 3, y + 4], [x - 5, y + 3], [x - 10, y - 6]], R, { l: 0.36 + dl, bev: 0.3 }); tass(F, R, x + 1, f - 7, f, dl); rorben(F, R, x - 6, y + h * 0.42, x + 1, f - 8.4, 3.4 * t, 2.8 * t, dl); F.part({ line: false, shadow: false }); F.cap(x - 7, y + h * 0.5, x - 2, f - 13, 0.8, 0.7, R, { dl: dl - 0.4 }); rorben(F, R, x, y, x - 6, y + h * 0.4, 4.4 * t, 3.8 * t, dl); }

// ---------- Triceratops ----------
// kragen, hornen och skallen i egna koordinater (62×62)
function trikeKrage(F, R, ben){ const cx = 18, cy = 32, p = [], a0 = Math.PI * 0.36, a1 = Math.PI * 1.36, U = [];
  for(let i = 0; i <= 24; i++){ const a = a0 + (a1 - a0) * i / 24, q = 25 + (i % 3 === 1 ? 1.6 : 0); p.push([cx + 7 + Math.cos(a) * q * 0.86, cy - 1 - Math.sin(a) * q * 1.14]); if(i % 3 === 1) U.push(p[p.length - 1]); }
  p.push([cx + 8, cy + 14], [cx + 18, cy]);
  F.part(); F.poly(p, R, { l: 0.36, bev: 0.32, f: ben ? (x, y) => { const d = Math.hypot((x - cx - 9) / 0.86, (y - cy) / 1.14); return (d > 22 ? 0.22 : d > 20.4 ? -0.3 : 0) + (Math.floor(Math.atan2(y - cy, x - cx - 9) * 9) % 3 === 0 ? -0.1 : 0.05); } : null });
  if(ben){ F.ell(cx - 5, cy - 8, 4.4, 6.4, HOL, { rot: 0.5 }); F.ell(cx + 8, cy - 14.4, 4, 5.6, HOL, { rot: -0.1 }); } for(const [x, y] of U){ F.part({ shadow: false }); F.poly([[x - 2.4, y + 1.6], [x + (x - cx - 7) * 0.1, y + (y - cy) * 0.1], [x + 2.4, y + 1.6]], R, { l: 0.55, bev: 0.2 }); } }
function trikeHorn(F, R, ben){ const f = ben ? (x, y) => ((x + y) % 5 === 0 ? -0.14 : 0) : null; F.part(); F.kedja([[26, 27, 3], [34, 17, 2.6], [43, 8, 1.7], [51, 3, 0.5]], R, { dl: -0.3, f }); F.part(); F.kedja([[29, 30, 3.8], [38, 21.6, 3], [48, 14.4, 1.9], [58, 11, 0.5]], R, { dl: 0.06, f }); F.part(); F.kedja([[50.6, 36, 2.8], [52.6, 30, 1.7], [54.6, 26, 0.5]], R, { f }); }
function trikeSkalle(F, R, ben){
  F.part(); F.poly([[16, 46], [28, 47], [44, 50], [53, 51], [57, 48.6], [55, 54.6], [46, 57], [30, 57.6], [18, 54], [14, 50]], R, { l: 0.16, bev: 0.28 });
  F.part(); F.poly([[8, 42], [14, 34], [22, 28], [32, 27], [41, 31], [49, 33.6], [56, 37], [60, 43], [60.6, 51], [58, 52], [55, 48.6], [46, 48], [34, 47], [24, 47], [17, 52], [11, 50]], R, { l: 0.48, bev: 0.3, f: ben ? brus(0.13, 5, 2, 2) : null });
  if(!ben) return; F.ell(30.6, 36, 3.4, 3.2, HOL); F.poly([[45, 38], [53, 39.4], [54, 43.6], [47, 44.6]], HOL, { l: -0.05, bev: 0 }); F.poly([[17, 41], [23, 40], [22, 44.6], [17.6, 46]], HOL, { l: -0.05, bev: 0 }); F.addLine(34, 41, 44, 45, -0.3); F.addLine(34, 30, 47, 35, 0.3); F.addLine(57, 40, 58, 50, -0.35);
  for(let x = 26; x < 45; x += 2){ F.px(x, 47, TAND[0]); F.px(x, 48, TAND[1]); } }
const TRI_RYGG = bana([[60, 50], [78, 42], [98, 39], [118, 44], [140, 52]], 17), TRI_SVANS = bana([[3, 86], [18, 72], [36, 60], [57, 52]], 16);
const TRIKE_TD = {
  bak2(F, R){ bakben(F, R, 60, 60, 124, -0.38, 1.02); }, fram2(F, R){ framben(F, R, 124, 74, 124, -0.38, 0.96); },
  svans(F, R){ kotor(F, R, TRI_SVANS, t => 1 + t * 2.5, t => t * 4, t => t * 3.4); },
  hals(F, R){ kotor(F, R, TRI_RYGG, () => 3.3, t => 5.2 - t * 1.4, null); },
  revben(F, R){ const b = TRI_RYGG.slice(4, 15); revbur(F, R, b.map(([x, y, a, t]) => [x + 3, y + 1, a, t]), t => 24 + Math.sin((t - 0.2) * 4.4) * 15, -0.42, 1.05); revbur(F, R, b, t => 25 + Math.sin((t - 0.2) * 4.4) * 16, 0.02, 1.2); },
  bak1(F, R, ben){ F.part(); F.cap(68, 58, 54, 74, 2.4, 1.3, R, { dl: -0.1 }); F.part(); F.poly([[52, 53], [57, 45], [70, 42], [84, 43], [90, 48], [84, 53], [76, 55], [72, 61], [66, 60], [63, 55]], R, { l: 0.42, bev: 0.32, f: ben ? brus(0.12, 6, 2, 2) : null }); if(ben) F.ell(70, 56, 2.4, 2.2, HOL); bakben(F, R, 72, 60, 125, 0, 1.08); },
  fram1(F, R){ framben(F, R, 138, 74, 125, 0, 1.02); },
  krage(F, R, ben){ med(F, 143, 20, () => trikeKrage(F, R, ben)); }, horn(F, R, ben){ med(F, 143, 20, () => trikeHorn(F, R, ben)); }, skalle(F, R, ben){ med(F, 143, 20, () => trikeSkalle(F, R, ben)); },
};
const TRIKE_ORDNING = [['bakben', 'bak2'], ['framben', 'fram2'], ['svans', 'svans'], ['hals', 'hals'], ['revben', 'revben'], ['bakben', 'bak1'], ['framben', 'fram1'], ['krage', 'krage'], ['skalle', 'skalle'], ['horn', 'horn']];
const TRIKE_MITT = { skalle: [190, 272], horn: [196, 244], krage: [166, 254], hals: [106, 252], revben: [112, 276], bakben: [84, 300], framben: [144, 306], svans: [40, 276] };

// ---------- Stegosaurus ----------
const STE_RYGG = bana([[58, 48], [76, 37], [94, 34], [116, 43], [138, 58]], 17), STE_HALS = bana([[141, 60], [156, 70], [170, 79], [180, 83]], 9), STE_SVANS = bana([[8, 62], [22, 62], [40, 57], [56, 49]], 14);
const platta = (F, R, x, y, h, w, a, ben, dl) => { const c = Math.cos(a), s = Math.sin(a), Q = (u, v) => [x + u * c + v * s, y + u * s - v * c]; F.part(); F.poly([Q(-w * 0.35, 0), Q(-w, h * 0.36), Q(-w * 0.72, h * 0.66), Q(0.4, h), Q(w * 0.76, h * 0.6), Q(w * 0.94, h * 0.32), Q(w * 0.35, 0)], R, { l: 0.44 + dl, bev: 0.32, f: ben ? (X, Y) => (Math.floor(Math.atan2(X - x, y + 3 - Y) * 7 + 30) % 2 ? -0.13 : 0.05) : null }); if(ben) F.addLine(...Q(0, 1), ...Q(0.2, h * 0.82), -0.24); };
const STE_PL = [[24, 59, 8, 4, -0.1], [35, 56, 11, 5, -0.25], [47, 50, 16, 6.4, -0.4], [60, 43, 21, 8, -0.35], [75, 34, 26, 9.4, -0.2], [92, 30, 27, 9.8, 0.08], [108, 35, 23, 8.8, 0.35], [123, 44, 18, 7.4, 0.5], [136, 53, 14, 6, 0.55], [148, 62, 10.6, 5, 0.55], [159, 69, 8, 4, 0.5]];
const STEGO_TD = {
  bak2(F, R){ bakben(F, R, 68, 50, 124, -0.38, 1.04); }, fram2(F, R){ framben(F, R, 126, 80, 124, -0.38, 0.88); },
  svans(F, R){ kotor(F, R, STE_SVANS, t => 1.4 + t * 2, t => 1 + t * 3, t => 1 + t * 3); },
  taggar(F, R){ for(const [x, y, ax, ay, dl] of [[17, 60, 8, 43, -0.3], [9, 61, -1, 47, -0.3], [15, 63, 1, 76, 0.02], [22, 62, 12, 80, 0.02]]){ F.part(); F.kedja([[x, y, 2.6], [(x + ax) / 2 + 0.8, (y + ay) / 2, 1.8], [ax + 1, ay, 0.4]], R, { dl }); } },
  hals(F, R){ kotor(F, R, STE_RYGG, () => 3.2, () => 4, null); kotor(F, R, STE_HALS, t => 3 - t, () => 1.6, null); },
  plattor(F, R, ben){ STE_PL.forEach(([x, y, h, w, a], i) => { if(i % 2) platta(F, R, x, y, h, w, a, ben, -0.22); }); STE_PL.forEach(([x, y, h, w, a], i) => { if(i % 2 === 0) platta(F, R, x, y, h, w, a, ben, 0.04); }); },
  revben(F, R){ const b = STE_RYGG.slice(4, 15); revbur(F, R, b.map(([x, y, a, t]) => [x + 3, y + 1, a, t]), t => 25 + Math.sin((t - 0.2) * 4.2) * 17, -0.42, 1.05); revbur(F, R, b, t => 26 + Math.sin((t - 0.2) * 4.2) * 18, 0.02, 1.2); },
  bak1(F, R, ben){ F.part(); F.cap(76, 50, 60, 68, 2.4, 1.3, R, { dl: -0.1 }); F.part(); F.poly([[60, 47], [65, 39], [78, 34], [94, 35], [101, 41], [94, 46], [86, 47], [82, 54], [75, 53], [71, 48]], R, { l: 0.42, bev: 0.32, f: ben ? brus(0.12, 6, 2, 2) : null }); if(ben) F.ell(79, 48.6, 2.4, 2.2, HOL); bakben(F, R, 81, 52, 125, 0, 1.12); },
  fram1(F, R){ framben(F, R, 140, 80, 125, 0, 0.94); },
  skalle(F, R, ben){ med(F, 176, 76, () => stegoSkalle(F, R, ben)); },
};
function stegoSkalle(F, R, ben){ F.part(); F.poly([[3, 12], [12, 12.6], [24, 14], [23, 16.6], [12, 17], [4, 15]], R, { l: 0.12, bev: 0.25 }); F.part(); F.poly([[1, 6], [5, 2], [12, 1.4], [20, 5], [26, 9], [27, 13.4], [25, 14], [22, 12], [9, 12], [4, 14], [1, 11]], R, { l: 0.5, bev: 0.3, f: ben ? brus(0.12, 6, 2, 2) : null }); if(ben){ F.ell(10.6, 6, 2, 1.9, HOL); F.ell(21, 8.8, 1.7, 1.1, HOL, { rot: 0.4 }); F.ell(5, 8.4, 1, 2, HOL); F.addLine(12, 10, 21, 11, -0.3); } }
const STEGO_ORDNING = [['bakben', 'bak2'], ['framben', 'fram2'], ['taggar', 'taggar'], ['svans', 'svans'], ['plattor', 'plattor'], ['hals', 'hals'], ['revben', 'revben'], ['bakben', 'bak1'], ['framben', 'fram1'], ['skalle', 'skalle']];
const STEGO_MITT = { skalle: [200, 294], plattor: [104, 226], hals: [122, 254], revben: [118, 280], bakben: [94, 296], framben: [146, 308], svans: [44, 266], taggar: [22, 272] };

// ---------- djuren ----------
// del: id, fynd = vilket fynd i marken (FOSS), namn [engelska, svenska]
export const DJUR = [
  { id: 'trex', namn: ['T. rex', 'T-rex'], plats: 'kust', td: TREX_TD, ordning: TREX_ORDNING, mitt: TREX_MITT, stall: [[56, 54], [122, 50], [160, 40]],
    delar: [['skalle', 'skalle', ['The skull', 'Skallen']], ['kake', 'kake', ['The jaw', 'Käken']], ['hals', 'hals', ['The backbone', 'Ryggkotorna']], ['revben', 'revben', ['The ribs', 'Revbenen']],
      ['armar', 'armar', ['The arms', 'Armarna']], ['backen', 'backen', ['The hips', 'Bäckenet']], ['ben', 'ben', ['The legs', 'Benen']], ['svans', 'svans', ['The tail', 'Svansen']]] },
  { id: 'trike', namn: ['Triceratops', 'Triceratops'], plats: 'oken', td: TRIKE_TD, ordning: TRIKE_ORDNING, mitt: TRIKE_MITT, stall: [[34, 68], [104, 48], [162, 76]],
    delar: [['skalle', 'trikeskalle', ['The skull', 'Skallen']], ['horn', 'horn', ['The horns', 'Hornen']], ['krage', 'krage', ['The frill', 'Kragen']], ['hals', 'hals', ['The backbone', 'Ryggkotorna']],
      ['revben', 'revben', ['The ribs', 'Revbenen']], ['framben', 'ben', ['The front legs', 'Frambenen']], ['bakben', 'ben', ['The back legs', 'Bakbenen']], ['svans', 'svans', ['The tail', 'Svansen']]] },
  { id: 'stego', namn: ['Stegosaurus', 'Stegosaurus'], plats: 'trask', td: STEGO_TD, ordning: STEGO_ORDNING, mitt: STEGO_MITT, stall: [[40, 64], [110, 48], [166, 84]],
    delar: [['skalle', 'stegoskalle', ['The skull', 'Skallen']], ['plattor', 'platta', ['The back plates', 'Ryggplattorna']], ['hals', 'hals', ['The backbone', 'Ryggkotorna']], ['revben', 'revben', ['The ribs', 'Revbenen']],
      ['framben', 'ben', ['The front legs', 'Frambenen']], ['bakben', 'ben', ['The back legs', 'Bakbenen']], ['svans', 'svans', ['The tail', 'Svansen']], ['taggar', 'taggar', ['The tail spikes', 'Svanstaggarna']]] },
];
export const DJUR_AV = Object.fromEntries(DJUR.map(d => [d.id, d]));
for(const d of DJUR) d.delId = d.delar.map(x => x[0]);

// skeletten byggs när de behövs första gången (salen visar ett djur åt gången)
const BILD = new Map();
export function skelett(id){
  let out = BILD.get(id); if(out) return out;
  const D = DJUR_AV[id]; out = { sil: {}, kant: {}, ben: {} };
  for(const [, fn] of D.ordning){
    const S = Form(SAL_W, SAL_H); D.td[fn](S, SIL, false); const sil = S.bake({ outline: false });
    const kant = A.Pix(SAL_W, SAL_H);
    for(let y = 0; y < SAL_H; y++) for(let x = 0; x < SAL_W; x++){ if(sil.get(x, y) >= 0) continue; let n = false; for(const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if(sil.get(x + dx, y + dy) >= 0) n = true; if(n && (x + y) % 3 !== 0) kant.px(x, y, (x + y) % 3 === 1 ? 0xffe9a8 : 0xd8a030); }
    const B = Form(SAL_W, SAL_H); D.td[fn](B, BONE, true);
    out.sil[fn] = sil.canvas(); out.kant[fn] = kant.canvas(); out.ben[fn] = B.bake().canvas();
  }
  const St = Form(SAL_W, SAL_H); for(const [x, y] of D.stall){ St.part(); St.cap(x, y, x, 123, 0.9, 0.9, STEEL, { dl: -0.15 }); St.part(); St.kedja([[x - 4, y - 2, 0.7], [x, y, 0.9], [x + 4, y - 2, 0.7]], STEEL); St.part(); St.ell(x, 125, 5, 1.6, GOLD); }
  out.stall = St.bake().canvas();
  BILD.set(id, out); return out;
}

// ---------- fynden i marken ----------
// Fotavtryck i rutor (w × h, en ruta är 24 bildpunkter). Varje fynd ligger halvt inbäddat, med jord i nederkanten.
const jord = (F, pts) => { F.part({ line: false }); for(const [x, y, r] of pts) F.ell(x, y, r * 2, r * 0.8, DEEP, { dl: 0.05, f: brus(0.4, 2) }); };
const rakt = (x0, x1, y, b, n) => bana([[x0, y + b], [(x0 + x1) / 2, y - b], [x1, y + b * 0.4]], n);
export const FYND = {
  kake: { w: 3, h: 1, im: spr(66, 24, F => { F.part(); F.poly([[2, 9], [9, 5], [16, 8], [30, 10.4], [46, 10], [58, 7.6], [63, 9], [63.6, 13], [58, 18], [42, 21], [24, 19.6], [9, 16], [3, 13]], BONE, { l: 0.42, bev: 0.32, f: brus(0.13, 7, 2, 2) }); F.ell(16, 12.4, 3.2, 1.6, HOL, { rot: 0.2 }); F.addLine(24, 16.4, 58, 15, -0.36); F.addLine(8, 7, 20, 10, 0.3);
    tander(F, [[25, 10.4, 4], [29.4, 11, 6], [34, 11.4, 7], [38.6, 11.2, 5.6], [43, 11, 7], [47.6, 10.6, 5.4], [52, 9.8, 5], [56.4, 9, 4], [60, 9, 3]], false, true); jord(F, [[14, 20, 2.4], [36, 22, 3], [56, 20, 2]]); }) },
  skalle: { w: 2, h: 2, im: spr(56, 40, F => { med(F, 1, 1, () => rexSkalle(F, BONE, true)); jord(F, [[12, 35, 3], [28, 36, 3.4], [46, 34.6, 2.4]]); }) },
  hals: { w: 3, h: 1, im: spr(70, 24, F => { kotor(F, BONE, rakt(6, 63, 15, 2, 9), t => 3.7 - Math.abs(t - 0.5), t => 7.6 - t * 2, null); jord(F, [[20, 21, 2.2], [48, 21, 2.6]]); }) },
  revben: { w: 2, h: 1, im: spr(46, 24, F => { revbur(F, BONE, [0, 1, 2, 3, 4].map(i => [8 + i * 8.6, 2.6 + Math.abs(i - 2) * 0.5, 0, 0]), () => 18, 0, 1.25); for(let i = 0; i < 5; i++) F.ell(8.4 + i * 8.6, 2.8 + Math.abs(i - 2) * 0.5, 1.9, 1.7, BONE); jord(F, [[16, 21.6, 2.2], [36, 21, 2]]); }) },
  armar: { w: 1, h: 1, im: spr(24, 24, F => { rorben(F, BONE, 4, 5, 9, 16, 2.6, 2.1, 0); rorben(F, BONE, 9.6, 16.4, 17, 11, 1.9, 1.5, 0); for(const [x, y] of [[22, 13], [22, 7.6]]){ F.part({ shadow: false }); F.kedja([[17, 11, 1.2], [x - 1.4, y - 1.4, 1], [x, y + 1, 0.4]], BONE); } jord(F, [[8, 20, 2]]); }) },
  backen: { w: 2, h: 1, im: spr(48, 24, F => { F.part(); F.cap(18, 12, 8, 21, 2.2, 1.3, BONE, { dl: -0.1 }); F.part(); F.kedja([[28, 12, 2.4], [37, 19, 1.8]], BONE); F.cap(34, 20, 42, 18, 1.8, 2.2, BONE); F.part(); F.poly([[4, 9], [8, 3], [20, 1], [34, 2], [43, 6], [41, 11], [31, 12], [26, 16], [20, 15.6], [16, 11]], BONE, { l: 0.44, bev: 0.32, f: brus(0.13, 6, 2, 2) }); F.ell(23.4, 11, 2.8, 2.2, HOL); }) },
  ben: { w: 2, h: 1, im: spr(48, 22, F => { rorben(F, BONE, 7, 9, 40, 11, 5, 4.4, 0); F.addLine(14, 12, 34, 12.4, -0.24); F.pxs(VIT, 5, 5, 6, 5, 18, 7, 19, 7); jord(F, [[24, 18, 3], [40, 19, 2]]); }) },
  svans: { w: 3, h: 1, im: spr(70, 22, F => { kotor(F, BONE, rakt(5, 64, 11, 2.4, 15), t => 1.4 + t * 2.4, t => 1 + t * 4, t => 1 + t * 3); jord(F, [[24, 18.6, 2], [52, 19.6, 2.4]]); }) },
  trikeskalle: { w: 2, h: 2, im: spr(56, 44, F => { med(F, -6, -14, () => { trikeSkalle(F, BONE, true); }); F.part(); F.kedja([[23, 16, 3.4], [30, 8, 2.4], [36, 3, 0.6]], BONE, { dl: 0.05 }); F.part(); F.kedja([[45, 22, 2.6], [47, 16, 1.6], [49, 12.6, 0.5]], BONE); jord(F, [[14, 39, 3], [32, 43, 3.4], [46, 41, 2]]); }) },
  horn: { w: 1, h: 1, im: spr(24, 24, F => { F.part(); F.kedja([[5, 19, 4], [10, 12, 3], [16, 6, 1.8], [22, 2.4, 0.5]], BONE, { f: (x, y) => ((x + y) % 5 === 0 ? -0.16 : 0) }); F.ell(4.6, 19.6, 4, 2.8, BONE, { rot: 0.7, dl: -0.12 }); jord(F, [[8, 22, 2.2]]); }) },
  krage: { w: 2, h: 2, im: spr(48, 46, F => { const p = [], U = []; for(let i = 0; i <= 24; i++){ const a = Math.PI * (0.02 + i / 24 * 0.96), q = 21 + (i % 3 === 1 ? 1.4 : 0); p.push([24 + Math.cos(a) * q, 37 - Math.sin(a) * q * 1.5]); if(i % 3 === 1) U.push(p[p.length - 1]); } p.push([12, 42], [24, 38.6], [36, 42]);
    F.part(); F.poly(p, BONE, { l: 0.38, bev: 0.32, f: (x, y) => { const d = Math.hypot(x - 24, (y - 37) / 1.5); return (d > 18.4 ? 0.22 : d > 17 ? -0.3 : 0) + (Math.floor(Math.atan2(y - 40, x - 24) * 9) % 3 === 0 ? -0.1 : 0.05); } }); F.ell(15.4, 22, 4, 7, HOL, { rot: 0.25 }); F.ell(32.6, 22, 4, 7, HOL, { rot: -0.25 }); F.addLine(24, 12, 24, 37, 0.25); for(const [x, y] of U){ F.part({ shadow: false }); F.ell(x, y, 1.9, 1.8, BONE, { dl: 0.15 }); } jord(F, [[14, 43, 3], [34, 43, 3]]); }) },
  stegoskalle: { w: 2, h: 1, im: spr(44, 23, F => { F.part(); F.poly([[4, 14], [18, 15], [38, 16.4], [36, 20], [18, 20.4], [6, 18]], BONE, { l: 0.12, bev: 0.25 }); F.part(); F.poly([[1, 8], [7, 2.6], [18, 1.6], [31, 5], [41, 10], [42.6, 15.4], [39, 17], [35, 14.4], [14, 14], [6, 17], [1, 13]], BONE, { l: 0.5, bev: 0.3, f: brus(0.13, 35, 2, 2) }); F.ell(16.4, 7.6, 3, 2.7, HOL); F.ell(33.4, 10, 2.6, 1.5, HOL, { rot: 0.35 }); F.ell(7, 10, 1.4, 2.6, HOL); F.addLine(20, 11.6, 34, 13, -0.3); for(let x = 14; x < 32; x += 2) F.px(x, 14, TAND[0]); jord(F, [[14, 21, 2]]); }) },
  platta: { w: 2, h: 2, im: spr(42, 46, F => { platta(F, BONE, 21, 41, 39, 18, 0.06, true, 0.04); jord(F, [[14, 42, 3], [28, 42, 3]]); }) },
  taggar: { w: 2, h: 1, im: spr(48, 24, F => { for(const [x, ax, ay, dl] of [[14, 3, 3, -0.2], [32, 44, 4, -0.2], [20, 14, 1, 0.03], [27, 31, 1, 0.03]]){ F.part(); F.kedja([[x, 18, 3.6], [(x + ax) / 2, (18 + ay) / 2 - 1, 2.4], [ax, ay, 0.4]], BONE, { dl, f: (a, b) => (b % 5 === 0 ? -0.12 : 0) }); } jord(F, [[14, 20.6, 2.6], [31, 20.6, 2.8]]); }) },
  barn: { w: 1, h: 1, im: spr(20, 22, F => { F.part(); F.poly([[4, 6], [9, 1.6], [15, 3], [18, 9], [16, 16], [10, 20], [4, 17], [1.6, 11]], AMBER, { l: 0.22, bev: 0.35, f: (x, y) => (x + y < 14 ? 0.32 : x + y > 24 ? -0.25 : 0) }); F.pxs(0x4a2410, 10, 9, 10, 10, 10, 11, 10, 12, 9, 13, 11, 13, 8, 10, 12, 10, 8, 12, 12, 12, 7, 14, 13, 14, 9, 8, 11, 8); F.pxs(0xf8c860, 8, 9, 12, 9, 7, 8, 13, 8); F.pxs(0xfffbe0, 6, 5, 5, 6, 7, 4, 5, 7); }) },
  snacka: { w: 1, h: 1, im: spr(23, 22, F => { F.part(); F.ell(11, 10.6, 9, 8.8, SHELL, { f: (x, y) => ((Math.atan2(y - 10.6, x - 11) * 10 / Math.PI + 40) % 1 < 0.5 ? 0.16 : -0.16) }); for(let t = 0; t < 15; t += 0.12){ const r = 0.5 + t * 0.56, a = t * 0.95; F.px(11 + Math.cos(a) * r, 10.6 + Math.sin(a) * r, SHELL[4]); F.add(11 + Math.cos(a) * (r + 1), 10.6 + Math.sin(a) * (r + 1), 0.2); } F.pxs(VIT, 6, 4, 7, 3, 5, 5); jord(F, [[10, 20, 2.2]]); }) },
};
