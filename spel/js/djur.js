// Djuren i museet: T. rex, Triceratops, Stegosaurus, mammut, sabeltand, Ankylosaurus och Spinosaurus. Varje djur har åtta delar som grävs fram var för sig och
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

// ---------- Mammuten (Glaciären) ----------
const backenben = (F, R, dx, dy, ben) => med(F, dx, dy, () => { F.part(); F.cap(68, 58, 56, 74, 2.4, 1.3, R, { dl: -0.1 }); F.part(); F.poly([[52, 53], [57, 45], [70, 42], [84, 43], [90, 48], [84, 53], [76, 55], [72, 61], [66, 60], [63, 55]], R, { l: 0.42, bev: 0.32, f: ben ? brus(0.12, 6, 2, 2) : null }); if(ben) F.ell(70, 56, 2.4, 2.2, HOL); });
const dubbelbur = (F, R, b, len) => { revbur(F, R, b.map(([x, y, a, t]) => [x + 3, y + 1, a, t]), t => len(t) - 1, -0.42, 1.05); revbur(F, R, b, len, 0.02, 1.2); };
export function mammutSkalle(F, R, ben){
  F.part(); F.poly([[13, 41], [21, 47], [29, 52], [35, 58], [33, 62], [24, 60], [15, 54], [10, 46]], R, { l: 0.14, bev: 0.28 });
  F.part(); F.poly([[8, 33], [5, 22], [8, 11], [16, 3], [25, 1], [33, 5], [37, 14], [37, 24], [41, 33], [45, 45], [43, 53], [37, 53], [33, 46], [26, 43], [15, 43]], R, { l: 0.46, bev: 0.3, f: ben ? (x, y) => brus(0.13, 5, 2, 2)(x, y) + (y < 9 ? 0.12 : x < 11 ? -0.1 : 0) : null });
  if(!ben) return;
  F.ell(28.6, 31, 3.6, 3.8, HOL, { dl: -0.6 }); F.poly([[30, 13], [35, 14], [35.6, 20], [31, 21]], HOL, { l: -0.05, bev: 0 }); F.ell(15, 33, 2.8, 2.2, HOL, { rot: 0.4, dl: -0.6 });
  F.addLine(33, 24, 38, 44, -0.3); F.addLine(12, 14, 26, 12, -0.16); F.addLine(20, 40, 31, 42, -0.3); F.pxs(VIT, 18, 5, 19, 4, 20, 4, 12, 9);
  for(let x = 18; x < 30; x += 3){ F.px(x, 44 + (x > 24 ? 2 : 0), TAND[0]); F.px(x + 1, 45 + (x > 24 ? 2 : 0), TAND[2]); } }
export function mammutBetar(F, R, ben){ const f = ben ? (x, y) => ((x + y * 2) % 9 === 0 ? -0.14 : 0) : null;
  F.part(); F.kedja([[37, 50, 2.8], [41, 61, 2.9], [49, 71, 2.6], [58, 73, 2.1], [65, 66, 1.4], [67, 58, 0.5]], R, { dl: -0.3, f });
  F.part(); F.kedja([[42, 51, 3.4], [44, 64, 3.5], [51, 77, 3.2], [61, 81, 2.7], [70, 74, 1.8], [73, 63, 0.5]], R, { dl: 0.08, f }); }
const MAM_RYGG = bana([[50, 57], [66, 47], [86, 38], [106, 31], [126, 32]], 17), MAM_HALS = bana([[129, 33], [135, 35], [141, 38]], 4), MAM_SVANS = bana([[33, 86], [35, 74], [40, 64], [48, 58]], 11);
const MAMMUT_TD = {
  bak2(F, R){ bakben(F, R, 56, 66, 124, -0.38, 1.12); }, fram2(F, R){ framben(F, R, 118, 68, 124, -0.38, 1.12); },
  svans(F, R){ kotor(F, R, MAM_SVANS, t => 0.9 + t * 1.7, t => t * 2.4, null); },
  hals(F, R){ kotor(F, R, MAM_RYGG, () => 3.3, t => 4 + Math.max(0, t - 0.45) * 13, null); kotor(F, R, MAM_HALS, () => 3, () => 5, null); },
  revben(F, R){ dubbelbur(F, R, MAM_RYGG.slice(3, 16), t => 27 + Math.sin((t - 0.1) * 3.4) * 19); },
  backen(F, R, ben){ backenben(F, R, -5, 10, ben); },
  bak1(F, R){ bakben(F, R, 67, 68, 125, 0, 1.18); }, fram1(F, R){ framben(F, R, 131, 68, 125, 0, 1.18); },
  skalle(F, R, ben){ med(F, 130, 14, () => mammutSkalle(F, R, ben)); }, betar(F, R, ben){ med(F, 130, 14, () => mammutBetar(F, R, ben)); },
};
const MAMMUT_ORDNING = [['bakben', 'bak2'], ['framben', 'fram2'], ['svans', 'svans'], ['hals', 'hals'], ['revben', 'revben'], ['bakben', 'bak1'], ['backen', 'backen'], ['framben', 'fram1'], ['skalle', 'skalle'], ['betar', 'betar']];
const MAMMUT_MITT = { skalle: [162, 246], betar: [184, 288], hals: [100, 244], revben: [106, 272], backen: [74, 272], bakben: [78, 306], framben: [138, 306], svans: [48, 282] };

// ---------- Sabeltanden (Glaciären) ----------
export function sabelSkalle(F, R, ben, kake = true){
  if(kake){ F.part(); F.poly([[8, 27], [15, 30], [24, 38], [33, 45], [38, 45], [38, 50], [30, 51], [19, 44], [9, 35]], R, { l: 0.16, bev: 0.28 }); }
  F.part(); F.poly([[1, 15], [3, 8], [10, 3], [20, 1], [30, 4], [37, 9], [42, 15], [43, 22], [40, 26], [32, 26], [25, 25], [17, 29], [9, 28], [3, 23]], R, { l: 0.48, bev: 0.3, f: ben ? brus(0.13, 5, 2, 2) : null });
  if(!ben) return; F.ell(26, 12.6, 4, 3.8, HOL, { dl: -0.6 }); F.poly([[37, 12], [41, 16], [40, 19], [36, 17]], HOL, { l: -0.05, bev: 0 }); F.poly([[8, 14], [17, 12], [19, 20], [10, 22]], HOL, { l: -0.05, bev: 0 });
  F.addLine(12, 25, 28, 21, 0.3); F.addLine(14, 27, 26, 24, -0.3); F.addLine(4, 9, 18, 3, 0.22); F.pxs(VIT, 17, 3, 18, 3, 31, 6);
  tander(F, [[24, 25.6, 3], [27, 25.4, 3.4], [30, 25.6, 2.6]], true, ben); if(kake) tander(F, [[37.6, 45.4, 3], [35.4, 45.6, 2.4], [28, 42, 2.4], [25, 39.6, 2.2]], false, ben); }
function sabelTander(F, R, ben){ F.part(); F.kedja([[33.6, 25, 2], [33.4, 34, 1.7], [31, 44, 0.4]], R, { dl: -0.25 }); F.part(); F.kedja([[38.4, 25, 2.5], [38.8, 35, 2.1], [36, 47, 0.4]], R, { dl: 0.12 }); if(ben) F.addLine(38, 27, 38, 40, 0.25); }
const SAB_RYGG = bana([[48, 58], [66, 53], [90, 51], [114, 47], [130, 43]], 18), SAB_HALS = bana([[133, 42], [142, 36], [151, 30]], 6), SAB_SVANS = bana([[30, 78], [36, 67], [45, 60]], 7);
const SABEL_TD = {
  bak2(F, R){ bakben(F, R, 52, 66, 124, -0.38, 0.96); }, fram2(F, R){ framben(F, R, 124, 74, 124, -0.38, 1.02); },
  svans(F, R){ kotor(F, R, SAB_SVANS, t => 1.1 + t * 1.6, t => t * 2, null); },
  hals(F, R){ kotor(F, R, SAB_RYGG, () => 3, t => 4 + t * 3.6, null); kotor(F, R, SAB_HALS, t => 3.2 - t * 0.4, () => 3.4, null); },
  revben(F, R){ dubbelbur(F, R, SAB_RYGG.slice(6, 17), t => 21 + Math.sin((t - 0.2) * 3.8) * 15); },
  backen(F, R, ben){ backenben(F, R, -9, 10, ben); },
  bak1(F, R){ bakben(F, R, 64, 67, 125, 0, 1.02); }, fram1(F, R){ framben(F, R, 138, 74, 125, 0, 1.14); },
  skalle(F, R, ben){ med(F, 151, 10, () => sabelSkalle(F, R, ben)); }, tander(F, R, ben){ med(F, 151, 10, () => sabelTander(F, ben ? TAND : R, ben)); },
};
const SABEL_ORDNING = [['bakben', 'bak2'], ['framben', 'fram2'], ['svans', 'svans'], ['hals', 'hals'], ['revben', 'revben'], ['bakben', 'bak1'], ['backen', 'backen'], ['framben', 'fram1'], ['skalle', 'skalle'], ['tander', 'tander']];
const SABEL_MITT = { skalle: [182, 234], tander: [198, 254], hals: [106, 256], revben: [104, 278], backen: [72, 272], bakben: [76, 304], framben: [146, 306], svans: [46, 278] };

// ---------- Ankylosaurus (Vulkanön) ----------
export function ankySkalle(F, R, ben){
  F.part(); F.poly([[6, 27], [18, 30], [32, 33], [40, 32], [38, 37], [26, 38], [12, 34]], R, { l: 0.14, bev: 0.28 });
  for(const [a, b, c, d] of [[8, 9, -2, 1], [7, 24, -2, 33]]){ F.part(); F.kedja([[a + 3, b, 4], [(a + c) / 2 + 1, (b + d) / 2, 2.6], [c + 2, d, 0.5]], R, { dl: 0.04 }); }
  F.part(); F.poly([[4, 13], [10, 6], [19, 4], [30, 8], [38, 14], [43, 21], [43, 28], [39, 31], [28, 29], [16, 28], [7, 25]], R, { l: 0.44, bev: 0.3, f: ben ? (x, y) => ((Math.floor((x + (Math.floor(y / 5) % 2) * 3) / 6) + Math.floor(y / 5)) % 2 ? 0.1 : -0.06) + (x % 6 === 0 || y % 5 === 0 ? -0.16 : 0) : null });
  if(!ben) return; F.ell(25, 17, 3, 2.7, HOL, { dl: -0.6 }); F.ell(38.6, 21, 1.9, 1.7, HOL, { dl: -0.6 }); F.ell(14, 20, 2.2, 2.8, HOL, { dl: -0.6 }); F.addLine(28, 26, 41, 28, -0.3); F.pxs(VIT, 18, 5, 19, 5, 29, 8); for(let x = 20; x < 36; x += 2) F.px(x, 30, TAND[0]); }
function ankyKlubba(F, R, ben){ const f = ben ? brus(0.16, 5, 2, 2) : null; F.part(); F.ell(14, 6, 6.4, 5, R, { dl: -0.22, f }); F.part(); F.ell(7, 11, 7.4, 6.6, R, { f }); F.part(); F.ell(17, 13, 7.6, 6.4, R, { dl: 0.05, f }); }
const ANK_RYGG = bana([[56, 66], [76, 58], [98, 55], [120, 58], [142, 67]], 17), ANK_HALS = bana([[145, 69], [152, 73], [159, 76]], 4), ANK_SVANS = bana([[20, 97], [32, 88], [44, 77], [55, 68]], 13);
// pansaret: rader av benplattor över ryggen, med taggar längst ut
const PANSAR = (() => { const l = []; for(let rad = 0; rad < 3; rad++) for(let i = 0; i < 9 - (rad === 2 ? 1 : 0); i++){ const t = (i + (rad % 2 ? 0.5 : 0) + (rad === 2 ? 0.5 : 0)) / 9, x = 54 + t * 92, y = 56 - Math.sin(t * Math.PI * 0.94 + 0.1) * 15 + rad * 9.4 + (rad ? 1 : 0); l.push([x + 4, y, rad]); } return l; })();
// en benplatta i pansaret: sexkantig med en ås på mitten
function benplatta(F, R, x, y, w, h, ben, dl = 0){ F.part(); F.poly([[x - w, y + h * 0.2], [x - w * 0.6, y - h * 0.8], [x + w * 0.4, y - h], [x + w, y - h * 0.2], [x + w * 0.6, y + h * 0.8], [x - w * 0.4, y + h]], R, { l: 0.34 + dl, bev: 0.32, f: ben ? (X, Y) => (Y > y + 0.6 ? -0.24 : 0) : null }); if(ben){ F.addLine(x - w * 0.6, y, x + w * 0.6, y - 1, 0.36); F.addLine(x - w * 0.5, y + 1.4, x + w * 0.5, y + 0.6, -0.2); } }
const ANKY_TD = {
  bak2(F, R){ bakben(F, R, 64, 74, 124, -0.38, 0.98); }, fram2(F, R){ framben(F, R, 126, 84, 124, -0.38, 0.86); },
  svans(F, R){ kotor(F, R, ANK_SVANS, t => 1.7 + t * 1.7, t => 1 + t * 2, t => t * 3); },
  klubba(F, R, ben){ med(F, 2, 92, () => ankyKlubba(F, R, ben)); },
  hals(F, R){ kotor(F, R, ANK_RYGG, () => 3.1, () => 3, null); kotor(F, R, ANK_HALS, () => 2.8, () => 2, null); },
  revben(F, R){ dubbelbur(F, R, ANK_RYGG.slice(3, 15), t => 22 + Math.sin((t - 0.12) * 3.9) * 14); },
  bak1(F, R, ben){ backenben(F, R, 4, 16, ben); bakben(F, R, 76, 76, 125, 0, 1.06); }, fram1(F, R){ framben(F, R, 140, 84, 125, 0, 0.94); },
  pansar(F, R, ben){ for(const [x, y, rad] of PANSAR){ if(rad === 2){ F.part(); F.kedja([[x, y, 3.4], [x - 2, y + 5, 2.1], [x - 5, y + 10, 0.4]], R, { dl: 0.05 }); } else benplatta(F, R, x, y, 5.4, 4.6, ben, rad ? -0.04 : 0.06); }
    for(const [x, y, l] of [[62, 47, 7], [74, 41, 9], [87, 37, 10], [101, 36, 10], [115, 38, 9], [128, 43, 8]]){ F.part(); F.poly([[x - 4, y + 4], [x - 2.6, y - l], [x + 4, y + 4]], R, { l: 0.42, bev: 0.32 }); } },
  skalle(F, R, ben){ med(F, 158, 58, () => ankySkalle(F, R, ben)); },
};
const ANKY_ORDNING = [['bakben', 'bak2'], ['framben', 'fram2'], ['svans', 'svans'], ['klubba', 'klubba'], ['hals', 'hals'], ['revben', 'revben'], ['bakben', 'bak1'], ['framben', 'fram1'], ['pansar', 'pansar'], ['skalle', 'skalle']];
const ANKY_MITT = { skalle: [190, 288], pansar: [110, 254], hals: [110, 268], revben: [112, 290], bakben: [90, 310], framben: [146, 314], svans: [48, 294], klubba: [22, 312] };

// ---------- Spinosaurus (Vulkanön) ----------
export function spinoSkalle(F, R, ben){
  F.part(); F.poly([[1, 17], [2, 8], [8, 3], [15, 1], [21, 4], [30, 8], [42, 11], [51, 12], [55, 15], [55, 20], [50, 21], [44, 19], [36, 20], [26, 20], [16, 20], [9, 23], [3, 23]], R, { l: 0.5, bev: 0.3, f: ben ? brus(0.13, 4, 2, 2) : null });
  if(!ben) return; F.ell(15.4, 8, 2.8, 2.7, HOL, { dl: -0.6 }); F.poly([[20, 9], [29, 12], [28, 16], [21, 15.6]], HOL, { l: -0.05, bev: 0 }); F.poly([[5, 9], [10, 8], [10, 15], [6, 18]], HOL, { l: -0.05, bev: 0 }); F.ell(34, 13, 2, 1, HOL, { rot: 0.2, dl: -0.6 }); F.addLine(20, 18, 48, 18, -0.3); F.addLine(22, 5, 46, 11, 0.28); F.pxs(VIT, 13, 2, 14, 2, 31, 9);
  tander(F, [[20, 20, 2.6], [23.4, 20, 3.4], [27, 20, 4], [30.6, 20, 3], [34, 20, 4], [38, 19.6, 3], [46, 20.4, 4.6], [49.4, 21, 5], [52.6, 20.6, 3.6]], true, ben); }
export function spinoKake(F, R, ben){ F.part(); F.poly([[2, 26], [8, 25], [16, 28], [28, 31], [40, 32], [48, 31], [52, 32.4], [52, 36], [46, 38], [30, 37], [16, 34], [5, 30]], R, { l: 0.34, bev: 0.3, f: ben ? brus(0.13, 7, 2, 2) : null }); if(!ben) return; F.ell(11, 29, 2, 1, HOL, { rot: 0.3, dl: -0.6 }); F.addLine(16, 32, 46, 35.4, -0.32);
  tander(F, [[22, 30, 2.6], [26, 31, 3.4], [30, 31.6, 3], [34, 32, 3.6], [38, 32, 2.6], [46, 31.4, 4], [49.6, 32, 3.4]], false, ben); }
const SPI_RYGG = bana([[82, 52], [98, 48], [116, 46], [132, 47]], 13), SPI_HALS = bana([[134, 46], [143, 45], [149, 38], [152, 29], [158, 23]], 9), SPI_SVANS = bana([[2, 66], [18, 68], [38, 64], [58, 57], [78, 52]], 22);
const SPINO_TD = {
  svans(F, R){ kotor(F, R, SPI_SVANS, t => 1 + t * 2.6, t => 3 + t * 8, t => t < 0.95 ? 1 + t * 5 : 0); },
  ben2(F, R){ rexBen(F, R, 84, 86, 66, 103, 70, 117, -0.38); }, ben1(F, R){ rexBen(F, R, 104, 82, 90, 102, 98, 117, 0); },
  hals(F, R){ kotor(F, R, SPI_RYGG, () => 3.3, () => 3, null); kotor(F, R, SPI_HALS, t => 3.2 - t * 0.5, () => 3, null); },
  // seglet: långa ryggtaggar i en solfjäder, med smala skuggor mellan
  segel(F, R, ben){ SPI_RYGG.forEach(([x, y, , t], i) => { const u = (t - 0.5) * 2, h = 9 + 31 * Math.sqrt(Math.max(0, 1 - u * u * 0.94)), lx = x + u * 9, ty = y - h - 2; F.part(); F.kedja([[x, y - 3, 2], [(x + lx) / 2 + u, (y + ty) / 2, 1.7], [lx, ty + 1, 2.1]], R, { dl: i % 2 ? -0.12 : 0.05 }); if(ben) F.addLine(x, y - 4, lx, ty, 0.14); }); },
  revben(F, R){ dubbelbur(F, R, SPI_RYGG.slice(2), t => 18 + Math.sin(t * 2.7) * 12); for(let i = 0; i < 6; i++){ F.part(); F.cap(103 + i * 5, 80 - i, 108 + i * 5, 78.6 - i, 0.8, 0.7, R, { dl: -0.2 }); } },
  backen(F, R, ben){ med(F, 0, 3, () => TREX_TD.backen(F, R, ben)); },
  armar(F, R){ F.part(); F.kedja([[117, 50, 1.6], [126, 57, 2.1], [134, 63, 2.8]], R, { dl: 0.05 }); rorben(F, R, 134, 66, 141, 78, 2.7, 2.1, 0); rorben(F, R, 141, 78, 153, 80, 2, 1.7, 0); for(const [x, y, r] of [[163, 84, 1.7], [162, 88, 1.3], [159, 91, 1.2]]){ F.part({ shadow: false }); F.kedja([[153, 80, 1.5], [(153 + x) / 2 + 2, y - 5, 1.3], [x, y, 0.35 * r]], R); } },
  kake(F, R, ben){ med(F, 150, 9, () => spinoKake(F, R, ben)); }, skalle(F, R, ben){ med(F, 150, 9, () => spinoSkalle(F, R, ben)); },
};
const SPINO_ORDNING = [['ben', 'ben2'], ['svans', 'svans'], ['segel', 'segel'], ['hals', 'hals'], ['revben', 'revben'], ['ben', 'backen'], ['ben', 'ben1'], ['armar', 'armar'], ['kake', 'kake'], ['skalle', 'skalle']];
const SPINO_MITT = { skalle: [190, 232], kake: [186, 250], segel: [118, 226], hals: [146, 254], revben: [122, 274], armar: [154, 288], ben: [106, 294], svans: [50, 272] };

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
  { id: 'mammut', namn: ['Mammoth', 'Mammut'], plats: 'glaciar', td: MAMMUT_TD, ordning: MAMMUT_ORDNING, mitt: MAMMUT_MITT, stall: [[42, 72], [98, 44], [148, 58]],
    delar: [['skalle', 'mammutskalle', ['The skull', 'Skallen']], ['betar', 'betar', ['The tusks', 'Betarna']], ['hals', 'hals', ['The backbone', 'Ryggkotorna']], ['revben', 'revben', ['The ribs', 'Revbenen']],
      ['framben', 'ben', ['The front legs', 'Frambenen']], ['backen', 'backen', ['The hips', 'Bäckenet']], ['bakben', 'ben', ['The back legs', 'Bakbenen']], ['svans', 'svans', ['The tail', 'Svansen']]] },
  { id: 'sabel', namn: ['Sabertooth', 'Sabeltand'], plats: 'glaciar', td: SABEL_TD, ordning: SABEL_ORDNING, mitt: SABEL_MITT, stall: [[42, 64], [98, 56], [160, 38]],
    delar: [['skalle', 'sabelskalle', ['The skull', 'Skallen']], ['tander', 'sabeltand', ['The fangs', 'Huggtänderna']], ['hals', 'hals', ['The backbone', 'Ryggkotorna']], ['revben', 'revben', ['The ribs', 'Revbenen']],
      ['framben', 'ben', ['The front legs', 'Frambenen']], ['backen', 'backen', ['The hips', 'Bäckenet']], ['bakben', 'ben', ['The back legs', 'Bakbenen']], ['svans', 'svans', ['The tail', 'Svansen']]] },
  { id: 'anky', namn: ['Ankylosaurus', 'Ankylosaurus'], plats: 'vulkan', td: ANKY_TD, ordning: ANKY_ORDNING, mitt: ANKY_MITT, stall: [[38, 84], [108, 62], [168, 88]],
    delar: [['skalle', 'ankyskalle', ['The skull', 'Skallen']], ['pansar', 'pansar', ['The armor plates', 'Pansarplattorna']], ['hals', 'hals', ['The backbone', 'Ryggkotorna']], ['revben', 'revben', ['The ribs', 'Revbenen']],
      ['framben', 'ben', ['The front legs', 'Frambenen']], ['bakben', 'ben', ['The back legs', 'Bakbenen']], ['svans', 'svans', ['The tail', 'Svansen']], ['klubba', 'klubba', ['The tail club', 'Svansklubban']]] },
  { id: 'spino', namn: ['Spinosaurus', 'Spinosaurus'], plats: 'vulkan', td: SPINO_TD, ordning: SPINO_ORDNING, mitt: SPINO_MITT, stall: [[46, 62], [120, 50], [156, 36]],
    delar: [['skalle', 'spinoskalle', ['The skull', 'Skallen']], ['kake', 'spinokake', ['The jaw', 'Käken']], ['segel', 'segel', ['The sail', 'Seglet']], ['hals', 'hals', ['The backbone', 'Ryggkotorna']],
      ['revben', 'revben', ['The ribs', 'Revbenen']], ['armar', 'armar', ['The arms', 'Armarna']], ['ben', 'ben', ['The legs', 'Benen']], ['svans', 'svans', ['The tail', 'Svansen']]] },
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
  mammutskalle: { w: 2, h: 2, im: spr(48, 46, F => { med(F, 0, 0, () => mammutSkalle(F, BONE, true)); for(const [x, y] of [[36, 44], [43, 45]]) F.ell(x, y, 2.6, 2.2, HOL); jord(F, [[14, 44, 3.4], [28, 45, 3.6]]); }) },
  betar: { w: 2, h: 2, im: spr(46, 40, F => { med(F, -32, -47, () => mammutBetar(F, BONE, true)); jord(F, [[8, 6, 2.2], [20, 36, 3.2], [34, 36, 2.4]]); }) },
  sabelskalle: { w: 2, h: 2, im: spr(46, 36, F => { med(F, 1, 1, () => sabelSkalle(F, BONE, true, false)); F.part(); F.kedja([[35, 26, 1.8], [35, 30, 1.4], [33, 34, 0.4]], TAND, { dl: 0.1 }); jord(F, [[12, 32, 3], [25, 31, 2.6]]); }) },
  sabeltand: { w: 1, h: 1, im: spr(24, 24, F => { F.part(); F.kedja([[17, 3, 2.4], [18.6, 11, 2.1], [15, 21, 0.4]], TAND, { dl: -0.2 }); F.part(); F.kedja([[7, 3, 3], [9, 12, 2.6], [5, 22, 0.4]], TAND, { dl: 0.1 }); F.ell(7, 3, 3, 2.2, BONE, { dl: -0.25 }); F.ell(17, 3, 2.4, 1.8, BONE, { dl: -0.3 }); F.pxs(VIT, 7, 7, 8, 10); }) },
  ankyskalle: { w: 2, h: 2, im: spr(48, 40, F => { med(F, 2, 0, () => ankySkalle(F, BONE, true)); jord(F, [[16, 37, 3], [32, 38, 3]]); }) },
  pansar: { w: 2, h: 2, im: spr(46, 44, F => { for(let r = 0; r < 4; r++) for(let k = 0; k < 4 - (r % 2); k++) benplatta(F, BONE, 6.5 + k * 11 + (r % 2 ? 5.5 : 0), 7 + r * 9.6, 5.8, 5.2, true, r % 2 ? -0.05 : 0.06); jord(F, [[14, 40, 3], [34, 40, 2.6]]); }) },
  klubba: { w: 2, h: 1, im: spr(46, 24, F => { kotor(F, BONE, rakt(24, 42, 12, 1.4, 5), () => 2.6, () => 2, () => 2); med(F, 1, 1, () => ankyKlubba(F, BONE, true)); jord(F, [[12, 21.4, 2.6], [34, 20, 2]]); }) },
  spinoskalle: { w: 3, h: 1, im: spr(66, 24, F => { med(F, 4, -1, () => spinoSkalle(F, BONE, true)); jord(F, [[14, 22, 2.4]]); }) },
  spinokake: { w: 3, h: 1, im: spr(62, 20, F => { med(F, 4, -23, () => spinoKake(F, BONE, true)); jord(F, [[15, 13, 2], [38, 16.6, 2.4]]); }) },
  segel: { w: 2, h: 2, im: spr(46, 44, F => { for(let i = 0; i < 7; i++){ const u = (i - 3) / 3, h = 24 + 14 * (1 - u * u); F.part(); F.kedja([[23 + u * 13, 41, 2.4], [23 + u * 16, 41 - h * 0.5, 1.9], [23 + u * 19, 42 - h, 2.3]], BONE, { dl: i % 2 ? -0.12 : 0.05 }); } jord(F, [[12, 41, 3], [24, 42, 3.4], [36, 41, 3]]); }) },
  barn: { w: 1, h: 1, im: spr(20, 22, F => { F.part(); F.poly([[4, 6], [9, 1.6], [15, 3], [18, 9], [16, 16], [10, 20], [4, 17], [1.6, 11]], AMBER, { l: 0.22, bev: 0.35, f: (x, y) => (x + y < 14 ? 0.32 : x + y > 24 ? -0.25 : 0) }); F.pxs(0x4a2410, 10, 9, 10, 10, 10, 11, 10, 12, 9, 13, 11, 13, 8, 10, 12, 10, 8, 12, 12, 12, 7, 14, 13, 14, 9, 8, 11, 8); F.pxs(0xf8c860, 8, 9, 12, 9, 7, 8, 13, 8); F.pxs(0xfffbe0, 6, 5, 5, 6, 7, 4, 5, 7); }) },
  snacka: { w: 1, h: 1, im: spr(23, 22, F => { F.part(); F.ell(11, 10.6, 9, 8.8, SHELL, { f: (x, y) => ((Math.atan2(y - 10.6, x - 11) * 10 / Math.PI + 40) % 1 < 0.5 ? 0.16 : -0.16) }); for(let t = 0; t < 15; t += 0.12){ const r = 0.5 + t * 0.56, a = t * 0.95; F.px(11 + Math.cos(a) * r, 10.6 + Math.sin(a) * r, SHELL[4]); F.add(11 + Math.cos(a) * (r + 1), 10.6 + Math.sin(a) * (r + 1), 0.2); } F.pxs(VIT, 6, 4, 7, 3, 5, 5); jord(F, [[10, 20, 2.2]]); }) },
};
