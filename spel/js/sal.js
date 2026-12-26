// Museets sal: mörkgrön vägg med guldinramad väggmålning av djurets egen hemtrakt, sockel, parkett, monter och disk.
import { brus, strimma } from './form.js';
import { A, W, H, r5, r6, K, VIT, BONE, GOLD, WOOD, DARKW, STEEL, AMBER, NAT, GUL, tone, vn, spr, put, fill, skugga } from './bas.js';
import { landskap, E, U } from './landskap.js';
const VAGG = r6(0x3e6a5e, { mid: 2, cool: 220 }), LIST = r6(0xe0d2b0, { mid: 1, cool: 290 }), PANEL = r6(0x8a5638, { cool: 310 }), PARK = r6(0xb07c4c, { mid: 2, cool: 310 }), MARM = r6(0xb8b0a8, { mid: 2, cool: 260 }), ROD = r6(0xa83440, { cool: 320 });
const MX = 22, MB = 190, MY = 88, MBOT = 322;                               // väggmålningen
const HOL = r5(0x2e2224);
const ptera = () => spr(118, 46, F => {
  for(const s of [-1, 1]){ const X = x => 59 + s * x, dl = s < 0 ? -0.18 : 0;
    F.part(); F.kedja([[X(5), 24, 1.8], [X(15), 17, 1.6], [X(25), 22, 1.5]], BONE, { dl }); F.ell(X(15), 17, 2, 2, BONE, { dl });
    for(const [a, b] of [[29, 27], [31, 25]]) F.cap(X(26), 22, X(a), b, 0.7, 0.4, BONE, { dl });
    F.part(); F.kedja([[X(25), 22, 1.5], [X(37), 14, 1.2], [X(47), 10, 1], [X(56), 11, 0.5]], BONE, { dl }); F.ell(X(37), 14, 1.6, 1.5, BONE, { dl }); F.ell(X(47), 10, 1.3, 1.2, BONE, { dl }); }
  F.part(); for(let i = 0; i < 5; i++){ F.part({ shadow: false }); F.kedja([[59 - i * 2.4, 22, 0.8], [58 - i * 2.4, 27, 0.9], [60 - i * 2.4, 31 - i * 0.5, 0.6]], BONE, { dl: -0.05 }); }
  for(let i = 0; i < 8; i++){ F.part({ shadow: false }); F.ell(62 - i * 2.8, 21.6 + i * 0.6, 1.8 - i * 0.12, 1.6 - i * 0.1, BONE); }
  F.part(); F.kedja([[46, 27, 1.2], [40, 33, 0.9], [36, 34, 0.5]], BONE, { dl: -0.2 }); F.part(); F.kedja([[48, 27, 1.2], [45, 35, 0.9], [41, 38, 0.5]], BONE);
  for(const [x, y] of [[64, 20], [66.4, 17.4], [68, 14.6]]){ F.part({ shadow: false }); F.ell(x, y, 1.8, 1.7, BONE); }
  F.part(); F.poly([[68, 13], [92, 15.4], [93, 16.6], [70, 17]], BONE, { l: 0.1, bev: 0.2 }); F.part(); F.poly([[66, 9], [71, 7.6], [94, 13.4], [94, 14.6], [71, 14.4], [66, 13.4]], BONE, { l: 0.5, bev: 0.3 }); F.part({ shadow: false }); F.poly([[70, 8], [56, 1], [54, 2.6], [65, 11]], BONE, { l: 0.4, bev: 0.25 });
  F.ell(69.4, 10.6, 1.4, 1.4, HOL); F.addLine(75, 11, 88, 13, -0.6); });
const BAK = new Map();
export function museumBakgrund(dj = 'trex', plats = 'kust'){
  let cv = BAK.get(dj); if(cv) return cv; cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'), P = A.Pix(W, H), L = landskap(plats);
  fill(c, 0, 0, W, H, NAT[4]);
  // kassettak med takfönster ovanför panelen
  for(let y = 0; y < 60; y++) for(let x = 0; x < W; x++){ const kx = (x + 9) % 36, ky = (y + 4) % 22; let l = 0.15; if(kx < 3 || ky < 3) l = kx === 0 || ky === 0 ? 0.6 : 0.35; else if(kx === 3 || ky === 3 || kx === 35 || ky === 21) l = -0.55; else if(kx < 7 || ky < 7 || kx > 31 || ky > 17) l = kx === 7 || ky === 7 ? -0.4 : 0; else l = -0.35; P.px(x, y, tone(PANEL, l)); }
  for(let i = 0; i < 7; i++) for(let j = 0; j < 3; j++){ const x = i * 36 + 10, y = j * 22 + 8; P.rect(x - 1, y - 1, 3, 3, GUL[2]); P.px(x - 1, y - 1, GUL[0]); P.px(x + 1, y + 1, GUL[3]); }
  // väggen: tapet med stora, lugna medaljonger
  for(let y = 58; y < 356; y++) for(let x = 0; x < W; x++){ const mx = ((x + 3 + (Math.floor((y - 70) / 14) % 2 ? 7 : 0)) % 14) - 7, my = ((y - 70) % 14 + 14) % 14 - 7, q = Math.abs(mx) + Math.abs(my); let l = 0.1; if(q === 4) l += 0.22; else if(q < 2) l += 0.3; P.px(x, y, tone(VAGG, l)); }
  // taklist
  for(let y = 58; y < 76; y++) for(let x = 0; x < W; x++){ const d = y - 58; let l = [0.8, 0.5, 0.35, -0.3, 0.55, 0.3, 0.3, 0.3, -0.15, -0.5, 0.6, 0.4, 0.2, -0.45][d] ?? null; if(l == null){ P.px(x, y, A.mix(P.get(x, y), K, d < 16 ? 0.4 : 0.2)); continue; } if(d > 4 && d < 9 && (x % 7) < 2) l = -0.6; P.px(x, y, tone(LIST, l)); }
  // väggmålningen: landskapet där djuret hittades, nedtonat så att skelettet lyser
  const hog = x => { const u = Math.min(x - MX, MX + MB - 1 - x); return u < 26 ? Math.round(MY + 26 - Math.sqrt(Math.max(0, 26 * 26 - (26 - u) * (26 - u)))) : MY; };
  const T = { kust: 0x28405e, oken: 0x4a2c40, trask: 0x20403c, glaciar: 0x2c4468, vulkan: 0x2c2034, havet: 0x1c4458, moln: 0x383464 }[plats];
  for(let x = MX; x < MX + MB; x++) for(let y = hog(x); y < MBOT; y++){ const ly = Math.round((y - MY) * 0.0 + y - 78); let col;
    if(ly < 186) col = L.get(Math.min(W - 1, x + (plats === 'trask' ? 6 : -4)), Math.max(0, ly)); else col = null;
    if(ly >= 160){ const M = r6({ kust: 0x6e9e48, oken: 0xdca868, trask: 0x5a7a3e, glaciar: 0xc8dcec, vulkan: 0x6c5a60, havet: 0xdcc094, moln: 0x7c9c68 }[plats], { cool: 215 }), k = 166 + vn(x, 3, 22, 5) * 12; if(ly >= k) col = tone(M, (ly < k + 1 ? 0.7 : 0.25) + (vn(x, y * 2.4, 16, 7) - 0.5) * 0.45 - (ly - 170) * 0.004); if(col == null || col < 0) col = tone(M, 0); }
    const kant = Math.min(x - MX, MX + MB - 1 - x, y - hog(x), MBOT - 1 - y); col = A.mix(col, T, kant < 5 ? 0.78 : 0.6); P.px(x, y, col); }
  // djurets levande siluett långt bort i målningen
  // ramen: guld med mörk innerkant
  for(let x = MX - 5; x < MX + MB + 5; x++) for(let y = MY - 5; y < MBOT + 5; y++){ const inn = x >= MX && x < MX + MB && y >= hog(x) && y < MBOT; if(inn) continue; let d = 99; for(let r = 1; r <= 5 && d > 5; r++) for(const [a, b] of [[r, 0], [-r, 0], [0, r], [0, -r], [Math.round(r * 0.7), Math.round(r * 0.7)], [-Math.round(r * 0.7), Math.round(r * 0.7)]]){ const xx = x + a, yy = y + b; if(xx >= MX && xx < MX + MB && yy >= hog(xx) && yy < MBOT){ d = r; break; } }
    if(d > 5) continue; const ljus = x < MX + MB / 2 && y < MBOT; P.px(x, y, d === 1 ? 0x3a2418 : d === 5 ? 0x5a3818 : tone(GOLD, (d === 4 ? 0.7 : d === 3 ? 0.35 : -0.1) + (ljus ? 0.05 : -0.3) + ((x + y) % 9 === 0 && d === 3 ? 0.3 : 0))); }
  // bröstpanel i trä
  for(let y = 326; y < 356; y++) for(let x = 0; x < W; x++){ const px = x % 26, py = y - 326; let l = 0.2 + (vn(x * 2.5, y * 0.4, 5, 3) - 0.5) * 0.4; if(py < 3) l = [0.8, 0.5, -0.4][py]; else if(px < 2) l = px ? -0.5 : 0.5; else if(px > 4 && px < 23 && py > 6 && py < 26) l += px === 5 || py === 7 ? -0.55 : px === 22 || py === 25 ? 0.4 : -0.1; P.px(x, y, tone(PANEL, l)); }
  // fiskbensparkett i lugn ton
  for(let y = 356; y < H; y++) for(let x = 0; x < W; x++){ const sp = Math.floor(x / 16), u = sp % 2 ? x % 16 : 15 - x % 16, v = y + Math.floor(u * 0.5), b = Math.floor(v / 5); let l = 0.2 + (A.hash(sp, b, 2) - 0.5) * 0.4 - Math.max(0, 362 - y) * 0.08; if(v % 5 === 0) l -= 0.4; else if(v % 5 === 1) l += 0.18; if(x % 16 === 0) l -= 0.3; P.px(x, y, tone(PARK, l)); }
  // röda mattan
  for(let y = 386; y < 408; y++) for(let x = 0; x < W; x++){ const d = y - 386, g = d === 2 || d === 19, m = ((x + 6) % 24) - 12, q = Math.abs(m) + Math.abs(d - 10.5); P.px(x, y, d === 0 ? ROD[0] : d === 21 ? ROD[5] : g ? GUL[2] : q < 3 ? GUL[2] : q < 5 && q >= 4 ? ROD[1] : tone(ROD, 0.12 + ((x + y) % 6 === 0 && (x - y) % 6 === 0 ? 0.3 : 0))); }
  // vägglampor med ljuskäglor
  for(const lx of [217, 226]) void lx;
  for(const lx of [10, 223]) for(let y = -26; y < 26; y++) for(let x = -10; x <= 10; x++){ const q = Math.hypot(x / 10, y / 26); if(q < 1 && lx + x >= 0 && lx + x < W && (lx + x < MX - 5 || lx + x >= MX + MB + 5) && A.bayer(x + 40, y + 40) > q) P.px(lx + x, 232 + y, A.mix(P.get(lx + x, 232 + y), 0xf6d070, 0.4)); }
  put(c, P.canvas(), 0, 0);
  const lampa = spr(16, 24, F => { F.part(); F.cap(8, 13, 8, 20, 1, 1.4, GOLD); F.ell(8, 21, 2.4, 1.6, GOLD); F.part(); F.poly([[4, 3], [12, 3], [14, 12], [2, 12]], r5(0xffe09a, { mid: 1 }), { l: 0.55, bev: 0.25, f: x => (x % 3 === 0 ? -0.18 : 0) }); F.part({ shadow: false }); F.rect(3, 12, 11, 1, GOLD, { l: 0.2, bev: 0 }); });
  put(c, lampa, 1, 218); put(c, lampa, W - 18, 218);
  // porten till vänster där besökarna kommer in
  for(let y = 304; y < 386; y++) for(let x = 0; x < 19; x++){ const dy = Math.max(0, 318 - y), q = Math.hypot(x, dy * 1.15); if(q > 18) continue; if(q > 14.5 || (dy === 0 && x > 14)){ fill(c, x, y, 1, 1, tone(LIST, (x < 17 ? 0.45 : -0.2) + ((y % 11) === 0 ? -0.6 : 0))); } else fill(c, x, y, 1, 1, y > 372 ? tone(MARM, y === 373 ? 0.7 : 0.35) : x > 12 ? 0x3a2418 : y > 356 ? tone(r6(0xb08a58), 0.4 - (y - 356) * 0.02) : y > 344 ? tone(r6(0x6e9e48, { cool: 210 }), 0.35 + (vn(x, y, 3, 4) - 0.5)) : y > 330 + vn(x, 1, 4, 3) * 8 ? tone(r6(0x4e7a48, { cool: 210 }), 0.25 + (vn(x, y, 3, 6) - 0.5)) : [0x98c2e8, 0xbcdaf0, 0xe4eee8][Math.min(2, Math.floor((y - 304) / 11))]); }
  // flygödlan i vajrar (inte på Molntopparna, där är det salens djur som flyger)
  if(plats !== 'moln'){
  c.fillStyle = '#c8b890'; for(const [x0, x1, y1] of [[84, 76, 146], [152, 164, 146]]) for(let y = 90; y < y1; y++){ const t = (y - 90) / (y1 - 90); c.fillRect(Math.round(x0 + (x1 - x0) * t), y, 1, 1); }
  put(c, ptera(), 58, 130); }
  // sockeln i marmor med mässingsskylt
  const sockel = spr(206, 30, F => { F.part(); F.rect(5, 12, 196, 15, MARM, { l: 0.2, bev: 0.3, f: (x, y) => (Math.abs(vn(x, y * 2, 14, 3) - 0.5) < 0.03 ? -0.4 : (vn(x, y, 7, 5) - 0.5) * 0.08) }); F.part(); F.rect(1, 4, 204, 8, MARM, { l: 0.42, bev: 0.35, f: (x, y) => (Math.abs(vn(x, y * 2, 14, 8) - 0.5) < 0.03 ? -0.3 : 0) }); F.part({ shadow: false }); F.rect(3, 11, 200, 1, GOLD, { l: 0.3, bev: 0 });
    F.part(); F.rect(82, 15, 42, 9, GOLD, { l: 0.25 }); for(let x = 88; x < 118; x += 3) F.pxs(0x7a4e1c, x, 18, x + 1, 18, x, 20, x + 1, 20); F.pxs(GUL[0], 83, 16, 84, 16); });
  put(c, sockel, 14, 332);
  // sammetsrep framför
  const st = spr(9, 28, F => { F.part(); F.ell(4.4, 25, 3.8, 1.7, GOLD); F.cap(4.4, 6, 4.4, 24, 1.1, 1.1, GOLD); F.part(); F.ell(4.4, 4, 2.2, 2.2, GOLD); });
  const sx = [40, 86, 132, 178]; for(let i = 0; i < 3; i++) for(let x = sx[i]; x <= sx[i + 1]; x++){ const t = (x - sx[i]) / 46, y = Math.round(352 + Math.sin(t * Math.PI) * 7); fill(c, x, y, 1, 1, 0xd85860); fill(c, x, y + 1, 1, 1, 0xa83440); fill(c, x, y + 2, 1, 1, 0x5c1c30); }
  for(const x of sx){ skugga(c, x, 373, 5, 1.5 | 0 || 1, 0.3); put(c, st, x - 4, 346); }
  // bredare och högre till stora telefoner: väggen speglas på sidorna och kassettaket fortsätter uppåt
  const ut = document.createElement('canvas'); ut.width = W + 2 * E; ut.height = H + U; const u = ut.getContext('2d');
  u.drawImage(cv, E, U); for(let y = U - 22; y > -22; y -= 22) u.drawImage(cv, 0, 0, W, 22, E, y, W, 22);
  u.save(); u.translate(E, 0); u.scale(-1, 1); u.drawImage(ut, E, 0, E, H + U, 0, 0, E, H + U); u.restore();
  u.save(); u.translate(W + 2 * E, 0); u.scale(-1, 1); u.drawImage(ut, W, 0, E, H + U, 0, 0, E, H + U); u.restore();
  BAK.set(dj, ut); return ut;
}
export const monter = spr(38, 50, F => { const GL = r5(0x8cc4d0, { mid: 1 });
  F.part(); F.rect(3, 28, 32, 19, PANEL, { l: 0.2, f: strimma(0.2, 3, 5) }); F.part({ shadow: false }); F.rect(7, 32, 24, 11, PANEL, { l: -0.1, bev: -0.3 }); F.part(); F.rect(1, 26, 36, 3, GOLD, { l: 0.3 }); F.rect(2, 46, 34, 2, DARKW, { l: 0.2 });
  F.part(); F.rect(3, 4, 32, 22, r5(0x2e4a5a), { l: 0.05, bev: 0 }); F.part({ shadow: false }); F.rect(4, 20, 30, 6, r5(0xa83440), { l: 0.2, bev: 0.2 }); for(let i = 0; i < 9; i++){ F.px(8 + i, 14 - i, GL[0]); F.px(9 + i, 14 - i, GL[1]); F.px(26 + i * 0.6, 12 - i, GL[1]); }
  F.part(); F.rect(2, 2, 34, 3, GOLD, { l: 0.35 }); for(const x of [2, 34]) F.rect(x, 4, 2, 22, GOLD, { l: 0.2, bev: 0.2 }); });
export const disk = spr(54, 50, F => {
  F.part(); F.rect(3, 17, 51, 31, PANEL, { l: 0.18, f: strimma(0.22, 4, 6) }); for(const x of [6, 23, 40]){ F.part({ shadow: false }); F.rect(x, 23, 14, 20, PANEL, { l: -0.08, bev: -0.35 }); F.part({ shadow: false }); F.ell(x + 7, 33, 2.4, 2.4, GOLD); }
  F.part(); F.rect(3, 46, 51, 2, DARKW, { l: 0.2 }); F.part(); F.rect(0, 13, 54, 5, MARM, { l: 0.5, bev: 0.3 }); F.part({ shadow: false }); F.rect(2, 18, 52, 1, GOLD, { l: 0.1, bev: 0 });
  F.part(); F.poly([[31, 6], [50, 6], [52, 14], [29, 14]], GOLD, { l: 0.25, bev: 0.35 }); F.part(); F.rect(33, 0, 15, 6, r5(0x2a3a3a), { l: 0, bev: 0.35 }); F.pxs(0x9cf0a0, 36, 3, 38, 3, 39, 3, 41, 3, 43, 3, 44, 3); F.pxs(VIT, 34, 8, 37, 8, 40, 8, 43, 8, 46, 8, 33, 11, 37, 11, 40, 11, 43, 11, 47, 11); });
export const gosedino = [0x6aa858, 0xe08838, 0x5a90c8].map(f => spr(12, 13, F => { const D = r5(f, { mid: 1 }); F.part(); F.kedja([[4, 10, 2], [1, 7.6, 0.7]], D); F.part(); F.ell(5.6, 9, 3.2, 3, D); F.ell(6.4, 10, 1.6, 1.8, r5(0xf0e4b8, { mid: 1 })); F.part(); F.ell(7.4, 4.2, 3.2, 2.8, D); F.px(8, 3, K); F.px(9, 3, K); F.pxs(GUL[1], 4, 1, 3, 4, 2, 6); }));
// en inramad affisch per nivå av Skyltar och affischer
export const affisch = [0xc8443a, 0x3e8c80, 0xe0a038, 0x4c6cb0, 0x8c5aa8].map((f, i) => spr(15, 19, F => { F.part(); F.rect(0, 0, 15, 19, WOOD, { l: 0.35 }); F.part({ shadow: false }); F.rect(2, 2, 11, 15, r5(f), { l: 0.2, bev: -0.2 }); F.part({ shadow: false });
  if(i === 0) F.poly([[3, 8], [6, 4], [12, 6], [12, 9], [5, 10]], BONE, { l: 0.5, bev: 0.2 }); else if(i === 1) F.kedja([[4, 9, 1.4], [10, 5, 1.2]], BONE); else if(i === 2) F.ell(7, 7, 3.4, 3.4, r5(0x8a5a38)); else if(i === 3) F.poly([[3, 9], [7, 3], [11, 9]], BONE, { l: 0.4, bev: 0.3 }); else F.ell(7, 7, 2.6, 3.4, AMBER);
  F.pxs(VIT, 4, 12, 5, 12, 6, 12, 7, 12, 8, 12, 9, 12, 10, 12, 5, 14, 6, 14, 7, 14, 8, 14, 9, 14); }));
// affischerna från dagens uppdrag: guldram och platsens färger (himmel, mark, detalj)
export const storAffisch = [[0x7ab8e8, 0x5a9a48, 0xd8b070], [0xf0a050, 0xc86838, 0x8c3c28], [0x8ab0a0, 0x4a6a40, 0x2e4a34], [0xb8dcf0, 0xe8f4fa, 0x78a8d0], [0x6a3a58, 0x4a3440, 0xf08030], [0x8ccccc, 0xdcc094, 0xe86c7c], [0xc8b4e0, 0xf4eef8, 0x847ca0]].map(([him, mark, det], i) => spr(16, 21, F => { F.part(); F.rect(0, 0, 16, 21, GOLD, { l: 0.3, bev: 0.35 }); F.part({ shadow: false }); F.rect(2, 2, 12, 11, r5(him), { l: 0.35, bev: 0 }); F.rect(2, 11, 12, 8, r5(mark), { l: 0.2, bev: 0 });
  if(i === 5){ F.cap(8, 12, 8, 8, 1, 1, r5(det)); F.cap(8, 9, 5, 5, 0.8, 0.8, r5(det)); F.cap(8, 9, 11, 5, 0.8, 0.8, r5(det)); F.cap(11, 6, 12, 4, 0.6, 0.6, r5(det)); } else if(i === 6) F.poly([[6, 13], [7, 5], [9, 4], [10, 6], [11, 13]], r5(det), { l: 0.3 }); else if(i === 4){ F.poly([[4, 12], [7, 5], [9, 5], [12, 12]], r5(0x3a2830), { l: 0.2 }); F.pxs(det, 8, 5, 8, 6, 7, 7, 9, 8, 8, 9); } else if(i === 3) F.poly([[3, 12], [7, 4], [10, 9], [11, 7], [13, 12]], r5(det), { l: 0.4 }); else if(i === 2) for(const x of [4, 7, 11]) F.cap(x, 4 + x % 3, x, 12, 0.6, 0.7, r5(det)); else F.poly(i ? [[3, 11], [4, 6], [8, 6], [8, 9], [10, 9], [10, 5], [13, 5], [13, 11]] : [[8, 12], [8, 5], [13, 4], [13, 12]], r5(det), { l: 0.3 });
  F.part({ shadow: false }); F.kedja([[4, 17, 0.8], [8, 14.4, 1.3], [11, 15, 1.6]], BONE); F.px(11, 14, K); }));
// vimpelraden när helgens utställning är på plats
export const VIMPLAR = spr(168, 17, F => { const by = x => 1 + Math.sin((x % 42) / 42 * Math.PI) * 5; F.part({ line: false, shadow: false }); for(let x = 0; x < 168; x++) F.px(x, Math.round(by(x)), 0x6a4a30);
  const FA = [ROD, GOLD, r6(0x3e8c80), r6(0xe8dcc0, { mid: 1 })]; for(let i = 0; i < 14; i++){ const x = 6 + i * 12, y = Math.round(by(x)); F.part({ shadow: false }); F.poly([[x - 4, y + 1], [x + 4, y + 1], [x, y + 10]], FA[i % 4], { l: 0.3, bev: 0.3 }); } });
// guldskylten på podiet: ett helt skelett utan sprickor
export const GULDSKYLT = spr(40, 14, F => { F.part(); F.rect(0, 1, 40, 12, GOLD, { l: 0.3, bev: 0.4 }); F.part({ shadow: false }); F.rect(3, 3, 34, 8, r6(0xc88a28, { mid: 1 }), { l: 0.1, bev: -0.3 }); const p = []; for(let i = 0; i < 10; i++){ const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 2 : 4.6; p.push([20 + Math.cos(a) * r, 7.2 + Math.sin(a) * r]); } F.part(); F.poly(p, r6(0xffe890, { mid: 1 }), { l: 0.4, bev: 0.3 }); F.pxs(0x7a4a18, 6, 6, 7, 6, 8, 6, 9, 6, 10, 6, 11, 6, 7, 8, 8, 8, 9, 8, 10, 8, 28, 6, 29, 6, 30, 6, 31, 6, 32, 6, 33, 6, 29, 8, 30, 8, 31, 8, 32, 8); F.pxs(VIT, 2, 2, 3, 2, 4, 2, 18, 5); });
void STEEL; void brus;
