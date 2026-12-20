// Grafiken i Pixel Heroes-stilen: logisk skärm 234×506 spelpixlar, allt ritat i kod med form.js.
// Ramper med 5–6 toner och färgskiftning, mörk formföljande kontur, målade bakgrunder, nattblå panel med guld.
import { Form, ramp, brus, strimma } from './form.js';
import * as FONT from './font.js';
export { FONT };

export const A = window.ARK;
export const W = 234, H = 506;
export const r5 = (c, o) => ramp(c, 5, o), r6 = (c, o) => ramp(c, 6, o);
export const K = 0x1c1218, VIT = 0xf6eedc;
export const css = A.css;
// material
export const BONE = r6(0xddd0b0, { mid: 1, cool: 300 });
export const STEEL = r6(0x8c96a6), GOLD = r5(0xcda448, { mid: 1, cool: 20, shift: 18 }), LEATHER = r5(0x7c5438), WOOD = r5(0x8e6038), DARKW = r5(0x4e3a2c);
export const SOIL = r6(0xa47048, { cool: 300 }), CLAY = r6(0xb8704c, { cool: 310 }), DEEP = r6(0x6e4c36, { cool: 290 }), STONE = r6(0x8a8478, { cool: 260 });
export const AMBER = r6(0xe0902c, { mid: 2, warm: 56, cool: 340 }), SHELL = r5(0xd8c09a, { mid: 1 }), CANVAS = r5(0xd8c8a0, { mid: 1, cool: 280 });
export const SKIN = r5(0xf0c49a, { mid: 1, cool: 330 }), SKIN2 = r5(0xa86a44, { mid: 1, cool: 330 }), SKIN3 = r5(0x6c4430, { mid: 1, cool: 300 });
export const NAT = [0x7a8cc0, 0x55669c, 0x3c4a7a, 0x2a3358, 0x1c2240], GUL = [0xfff0a0, 0xf6d050, 0xd8a030, 0xa87020], PAP = [0xfff4dc, 0xf2e0b8, 0xe0c890, 0xc8a468, 0x9c7a48];

// ---------- hjälpare ----------
export const tone = (R, l) => R[Math.max(0, Math.min(R.length - 1, Math.floor((0.9 - l) / 1.5 * R.length)))];
const vn = (x, y, cell, seed) => { const gx = x / cell, gy = y / cell, ix = Math.floor(gx), iy = Math.floor(gy), fx = gx - ix, fy = gy - iy;
  const hh = (a, b) => A.hash(a, b, seed), sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  return (hh(ix, iy) * (1 - sx) + hh(ix + 1, iy) * sx) * (1 - sy) + (hh(ix, iy + 1) * (1 - sx) + hh(ix + 1, iy + 1) * sx) * sy; };
const fbm = (x, y, s) => vn(x, y, 32, s) * 0.5 + vn(x, y, 16, s + 1) * 0.3 + vn(x, y, 8, s + 2) * 0.2;
export function spr(w, h, fn, o){ const F = Form(w, h); fn(F); return F.bake(o).canvas(); }
export const put = (c, im, x, y) => c.drawImage(im, Math.round(x), Math.round(y));
const SKUGGOR = new Map();
export function skugga(c, cx, cy, rx, ry, a = 0.32){
  const k = rx + ',' + ry + ',' + a; let im = SKUGGOR.get(k);
  if(!im){ const P = A.Pix(rx * 2 + 2, ry * 2 + 2); P.skugga(rx + 1, ry + 1, rx, ry, a); im = P.canvas(); SKUGGOR.set(k, im); }
  put(c, im, cx - rx - 1, cy - ry - 1);
}
export const fill = (c, x, y, w, h, col) => { c.fillStyle = typeof col === 'string' ? col : css(col); c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
export const text = (c, s, x, y, o = {}) => FONT.text(c, s, x, y, Object.assign({ color: '#fff8ec' }, o));
export const glimt = (c, x, y, st = 3) => { for(let i = -st; i <= st; i++){ const col = Math.abs(i) === st ? 0xffe890 : 0xfff8ec; fill(c, x + i, y, 1, 1, col); fill(c, x, y + i, 1, 1, col); } };

// ---------- gränssnitt: nattblå sten med guld, pergament ----------
export function panel(c, x, y, w, h, o = {}){
  fill(c, x, y, w, h, NAT[4]); fill(c, x + 1, y + 1, w - 2, h - 2, NAT[2]); fill(c, x + 1, y + 1, w - 2, 1, NAT[1]); fill(c, x + 1, y + h - 2, w - 2, 1, NAT[3]);
  for(let yy = y + 4; yy < y + h - 3; yy += 3) for(let xx = x + 3 + ((yy / 3) % 2) * 5; xx < x + w - 3; xx += 11) if(A.hash(xx, yy, 4) < 0.45) fill(c, xx, yy, 1, 1, NAT[3]);
  if(o.guld !== false){ fill(c, x, y + h - 1, w, 1, GUL[2]); for(const [gx, gy] of [[x + 2, y + 2], [x + w - 3, y + 2], [x + 2, y + h - 4], [x + w - 3, y + h - 4]]) fill(c, gx, gy, 1, 1, GUL[1]); }
}
export function pergament(c, x, y, w, h){ fill(c, x, y, w, h, PAP[4]); fill(c, x + 1, y + 1, w - 2, h - 2, PAP[0]); fill(c, x + 1, y + h - 2, w - 2, 1, PAP[2]); fill(c, x + 1, y + 1, w - 2, 1, 0xfffaee);
  fill(c, x + w - 3, y + 2, 1, 1, PAP[3]); fill(c, x + 2, y + h - 4, 1, 1, PAP[3]); }
const KR = new Map();
export function knapp(c, x, y, w, h, bas, o = {}){
  let R = KR.get(bas); if(!R){ R = r5(bas, { mid: 1 }); KR.set(bas, R); }
  const ned = o.ned ? 1 : 0;
  fill(c, x, y, w, h, A.mix(R[4], K, 0.4)); fill(c, x + 1, y + 1 + ned, w - 2, h - 2 - ned, R[1]); fill(c, x + 1, y + 1 + ned, w - 2, 1, R[0]); if(!ned) fill(c, x + 1, y + h - 3, w - 2, 2, R[3]);
  if(o.ram){ c.strokeStyle = typeof o.ram === 'string' ? o.ram : css(GUL[1]); c.lineWidth = 1; c.strokeRect(x - 0.5, y - 0.5, w + 1, h + 1); }
}
export function stapel(c, x, y, w, frac, R){ fill(c, x, y, w, 4, K); fill(c, x + 1, y + 1, w - 2, 2, 0x4a3028); const f = Math.round((w - 2) * Math.max(0, Math.min(1, frac))); fill(c, x + 1, y + 1, f, 2, R[1]); fill(c, x + 1, y + 1, f, 1, R[0]); }
// pratbubbla: (x, botten) = nederkant, svansen pekar ner vid tx. → höjden
export function bubbla(c, x, botten, w, s, tx){
  const n = FONT.wrap(s, w - 8).length, h = n * 10 + 7, y = botten - h;
  pergament(c, x, y, w, h);
  for(let i = 0; i < 4; i++){ fill(c, tx + i, y + h - 1 + i, 4 - i, 1, PAP[0]); fill(c, tx + 4 - i, y + h - 1 + i, 1, 1, PAP[4]); fill(c, tx - 1 + i, y + h - 1 + i, 1, 1, PAP[4]); }
  FONT.para(c, s, x + 4, y + 4, w - 8, { color: '#3a2620', lh: 10 });
  return h;
}

// ---------- ikoner (skulpterade, ~14×14) ----------
export const IK = {
  mynt: spr(14, 14, F => { F.part(); F.ell(7, 7, 5.5, 5.5, GOLD); F.part({ line: false, shadow: false }); F.ell(7, 7, 3, 3, GOLD, { dl: -0.35 }); F.pxs(GUL[0], 6, 5, 7, 5, 7, 6, 7, 7, 7, 8, 6, 9, 8, 9); }),
  litetMynt: spr(9, 9, F => { F.part(); F.ell(4, 4, 3.3, 3.3, GOLD); F.pxs(GUL[0], 3, 3, 4, 3); }),
  spade: spr(16, 16, F => { F.part(); F.cap(12, 2, 6, 9, 0.9, 0.9, WOOD); F.rect(11, 1, 4, 2, WOOD); F.part(); F.poly([[2, 8], [7, 8], [8, 11], [5, 15], [2, 14], [1, 11]], STEEL, { l: 0.35, bev: 0.35 }); }),
  hacka: spr(16, 16, F => { F.part(); F.cap(9, 4, 3, 14, 0.9, 0.9, WOOD); F.part(); F.kedja([[1, 7, 0.6], [4, 3.5, 1.1], [9, 2.5, 1.4], [13, 4, 1.1], [15, 7, 0.6]], STEEL); }),
  stalhacka: spr(16, 16, F => { F.part(); F.cap(9, 4, 3, 14, 0.9, 0.9, DARKW); F.part(); F.kedja([[1, 7, 0.7], [4, 3.5, 1.3], [9, 2.5, 1.6], [13, 4, 1.3], [15, 7, 0.7]], r6(0xa8c0d8, { cool: 250 })); }),
  trasig: spr(16, 16, F => { F.part(); F.cap(5, 9, 3, 14, 0.9, 0.9, WOOD); F.cap(11, 5, 9, 8, 0.9, 0.9, WOOD); F.part(); F.kedja([[1, 9, 0.6], [4, 5.5, 1.1], [8, 4.5, 1.2]], STEEL); F.part(); F.kedja([[11, 3, 1.1], [14, 6, 0.6]], STEEL); }),
  pensel: spr(16, 16, F => { F.part(); F.cap(3, 14, 9, 7, 0.9, 1, WOOD); F.part(); F.cap(9, 7, 10.5, 5.5, 1.3, 1.3, GOLD); F.part(); F.ell(12.5, 3.5, 2.6, 2.2, r5(0xe8d8b0, { mid: 1 }), { rot: -0.8 }); F.pxs(VIT, 12, 2, 13, 2); }),
  sond: spr(16, 16, F => { F.part(); F.cap(8, 6, 8, 14, 0.8, 0.8, WOOD); F.part(); F.ell(8, 4.5, 3.2, 3.2, GOLD); F.ell(8, 4.5, 1.8, 1.8, r5(0x5a9ab8)); F.px(7, 3, VIT); F.part(); F.rect(6, 13, 5, 2, STEEL); }),
  korg: spr(16, 16, F => { F.part(); F.rect(2, 7, 12, 8, r5(0xc8984a, { mid: 1 }), { f: (x, y) => ((x + y) % 3 === 0 ? -0.35 : 0) }); F.part(); F.kedja([[3, 8, 0.6], [5, 3, 0.6], [11, 3, 0.6], [13, 8, 0.6]], WOOD); F.part(); F.cap(9, 1, 9, 7, 0.6, 0.6, WOOD); F.poly([[6, 6], [12, 6], [11, 9], [7, 9]], STEEL, { l: 0.35 }); }),
  ben: spr(14, 12, F => { F.part(); F.cap(3, 3, 11, 8, 1.3, 1.3, BONE); for(const [x, y] of [[2, 2], [4, 1.5], [10, 9], [12, 7.5]]) F.ell(x, y, 1.8, 1.8, BONE); }),
  barn: spr(12, 13, F => { F.part(); F.ell(6, 7, 4, 5, AMBER); F.ell(6, 4, 2.6, 2.6, AMBER); F.pxs(K, 6, 7, 7, 8); F.px(4, 4, VIT); F.px(4, 5, 0xfff0a0); }),
  snacka: spr(13, 13, F => { F.part(); F.ell(6.5, 6.5, 5, 5, SHELL, { f: (x, y) => ((Math.atan2(y - 6.5, x - 6.5) * 3 + Math.hypot(x - 6.5, y - 6.5)) % 2 < 1 ? 0.18 : -0.12) });
    for(const [x, y] of [[6, 6], [7, 6], [7, 7], [6, 8], [5, 7], [5, 5], [6, 4], [8, 4], [9, 6], [9, 8], [8, 10]]) F.px(x, y, SHELL[4]); }),
  skalle: spr(22, 16, F => { F.part(); F.poly([[1, 6], [5, 2], [13, 2], [20, 6], [21, 10], [18, 12], [3, 12], [0, 9]], BONE, { l: 0.35, bev: 0.3 });
    F.ell(6, 6, 2, 1.6, r5(0x3a2a28)); F.ell(11, 7, 2.4, 1.6, r5(0x3a2a28)); for(let x = 4; x < 19; x += 2) F.px(x, 12, VIT); F.px(17, 6, K); }),
  stjarna: spr(13, 13, F => { F.part(); const p = []; for(let i = 0; i < 10; i++){ const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 2.6 : 6; p.push([6.5 + Math.cos(a) * r, 6.8 + Math.sin(a) * r]); } F.poly(p, GOLD, { l: 0.35, bev: 0.35 }); }),
  museum: spr(16, 15, F => { const M = r5(0xe0d0b0, { mid: 1 }); F.part(); F.poly([[1, 5], [8, 1], [15, 5]], M, { l: 0.4 }); for(const x of [3, 6, 9, 12]) F.rect(x, 6, 2, 6, M, { rund: 'x' }); F.rect(1, 12, 14, 2, r5(0xc0b090, { mid: 1 }), { l: 0.3 }); }),
  karta: spr(16, 14, F => { F.part(); F.rect(1, 2, 14, 10, r5(0xe8d4a4, { mid: 1 }), { l: 0.35 }); F.pxs(0xc23e3a, 10, 4, 12, 4, 11, 5, 10, 6, 12, 6); F.pxs(0x8a6a48, 3, 9, 4, 8, 5, 8, 6, 7, 7, 7, 8, 6); F.pxs(0x5a8a48, 3, 4, 4, 4, 3, 5); }),
  butik: spr(16, 15, F => { F.part(); F.rect(2, 7, 12, 6, WOOD); F.part(); F.poly([[1, 2], [15, 2], [15, 7], [1, 7]], r5(0xc8443a), { l: 0.3, bev: 0.3, f: (x) => (Math.floor(x / 3) % 2 ? 0.5 : 0) }); F.ell(8, 10, 2, 2, GOLD); }),
  meny: spr(16, 16, F => { F.part(); F.ell(8, 8, 5.5, 5.5, STEEL); for(let i = 0; i < 8; i++){ const a = i * Math.PI / 4; F.ell(8 + Math.cos(a) * 5.5, 8 + Math.sin(a) * 5.5, 1.4, 1.4, STEEL); } F.part({ line: false }); F.ell(8, 8, 2, 2, r5(0x3c4a7a)); }),
  las: spr(10, 11, F => { F.part(); F.kedja([[3, 5, 0.7], [3, 2, 0.7], [5, 1, 0.7], [7, 2, 0.7], [7, 5, 0.7]], STEEL); F.part(); F.rect(1, 5, 8, 5, GOLD); F.px(5, 7, K); }),
  kryss: spr(12, 12, F => { F.part(); F.cap(2, 2, 9, 9, 1.2, 1.2, r5(0xe8d8c0, { mid: 1 })); F.cap(9, 2, 2, 9, 1.2, 1.2, r5(0xe8d8c0, { mid: 1 })); }),
};

// ---------- figurer: Ruth och besökarna (≈26×40, ankare vid fötterna) ----------
// o: { hud, har, harstil, topp, byxa, hatt: 'halm'|'dino'|null, vast, glas, flip, arm: 'pensel'|'peka'|'upp'|null, kort }
export function person(o){
  const w = 32, h = 46, F = Form(w, h), X = x => o.flip ? w - x : x, s = o.kort ? 0.8 : 1, base = 43, top = base - 38 * s;
  const Y = y => top + (y - 5) * s;
  const SK = o.hud || SKIN, HR = o.har || r5(0x6a4a30), TP = o.topp || r5(0x5a7aa0), BY = o.byxa || r5(0x4e4a5a), SKO = r5(0x4a3428);
  const st = o.steg || 0; // gångsteg: -1, 0, 1
  F.part(); F.kedja([[X(10), Y(21), 2.2 * s], [X(9 - st), Y(27), 1.9 * s]], TP, { dl: -0.3 }); F.ell(X(9 - st), Y(29), 1.5 * s, 1.5 * s, SK, { dl: -0.3 });
  F.part(); F.kedja([[X(13.5), Y(30), 2.6 * s], [X(13 - st * 1.5), Y(37), 2.2 * s], [X(13 - st * 2), Y(40), 2 * s]], BY, { dl: -0.2 }); F.ell(X(13.5 - st * 2), Y(41.5), 2.6 * s, 1.6 * s, SKO, { dl: -0.2 });
  F.part(); F.kedja([[X(18), Y(30), 2.7 * s], [X(18.5 + st * 1.5), Y(37), 2.3 * s], [X(19 + st * 2), Y(40), 2.1 * s]], BY); F.ell(X(19.5 + st * 2), Y(41.5), 2.8 * s, 1.7 * s, SKO);
  F.part(); F.ell(X(15.5), Y(25), 5.6 * s, 6.4 * s, TP, { f: strimma(0.18, 3, 3, true) });
  if(o.vast){ F.part({ shadow: false }); F.clip = (x, y) => Math.abs(x - X(15.5) + (o.flip ? -1 : 1)) > 1.2 * s || y > Y(28);
    F.ell(X(15.5), Y(25.5), 5.8 * s, 6.2 * s, o.vast, { f: brus(0.15, 9) }); F.clip = null;
    F.rect(Math.round(X(o.flip ? 15 : 12)), Math.round(Y(26)), 3, 2, o.vast, { l: 0.05, bev: 0.25 }); F.rect(Math.round(X(o.flip ? 21 : 18)), Math.round(Y(26)), 3, 2, o.vast, { l: 0.05, bev: 0.25 }); }
  F.part({ line: false }); F.rect(Math.round(X(10.5) - (o.flip ? 10 : 0)), Math.round(Y(30)), Math.round(10 * s), 2, LEATHER, { l: 0.1, bev: 0.2 }); F.px(X(15.5), Y(30.5), GOLD[1]);
  const hx = X(16), hy = Y(13);
  if(o.harstil === 'knut'){ F.part(); F.ell(X(10.5), hy - 1, 3.2 * s, 3.2 * s, HR, { f: strimma(0.3, 2, 2) }); }
  if(o.harstil === 'lang'){ F.part(); F.ell(X(14.5), hy + 4 * s, 5.5 * s, 7 * s, HR, { f: strimma(0.35, 2, 2, true), dl: -0.1 }); }
  F.part(); F.ell(hx, hy, 5.6 * s, 5.8 * s, SK); F.ell(X(16.5), hy + 3 * s, 4.4 * s, 3 * s, SK, { dl: -0.05 });
  if(o.harstil !== 'skalle'){ F.part({ shadow: true }); F.clip = (x, y) => y < hy - 1.5 * s + (o.flip ? (x - hx) : (hx - x)) * 0.45; F.ell(hx - (o.flip ? -0.5 : 0.5), hy - 0.5, 6.2 * s, 6.2 * s, HR, { f: strimma(0.35, 2, 2, true) }); F.clip = null; }
  const ey = Math.round(hy + 0.5 * s), e1 = Math.round(X(16.5)), e2 = Math.round(X(19.5));
  F.pxs(K, e1, ey, e2, ey); F.pxs(VIT, e1, ey - 1, e2, ey - 1);
  F.px(X(20.5), ey + 2, SK[2]); F.px(X(18), ey + 3.5, SK[3]); F.px(X(19), ey + 3.5, SK[3]); F.px(X(15), ey + 2, 0xe8908a);
  if(o.mun === 'o') F.pxs(0x6a2a2a, X(18.5), ey + 3.5);
  if(o.glas){ F.pxs(GOLD[2], e1 - 1, ey, e1 + 1, ey, e2 - 1, ey, e2 + 1, ey, e1, ey - 1, e2, ey - 1); F.px(X(18), ey, GOLD[3]); F.px(e1, ey, K); F.px(e2, ey, K); }
  if(o.hatt === 'halm'){ const ST = r6(0xdcb468, { mid: 1, cool: 20 });
    F.part(); F.ell(hx, hy - 3.5 * s, 10 * s, 2.4 * s, ST, { flat: 0.5, f: strimma(0.25, 4, 2) });
    F.part(); F.clip = (x, y) => y <= hy - 3.5 * s; F.ell(hx, hy - 3.5 * s, 5.4 * s, 5 * s, ST, { f: strimma(0.25, 5, 2) }); F.clip = null;
    for(let x = -5; x <= 5; x++) F.px(hx + x, hy - 4.5 * s, x % 3 ? 0x8c3038 : 0x6a2028); }
  if(o.hatt === 'dino'){ const DG = r6(0x5c9a48, { cool: 200 });
    F.part(); F.clip = (x, y) => y <= hy + 1; F.ell(hx - 0.5, hy - 0.5, 6.8 * s, 6.8 * s, DG); F.clip = null;
    for(let x = -4; x <= 4; x += 2) F.px(hx + x + 1, hy + 1, VIT);
    F.part({ shadow: false }); for(let i = 0; i < 4; i++){ const a = Math.PI * (0.55 + i * 0.17) * (o.flip ? -1 : 1) + (o.flip ? Math.PI : 0); const bx = hx + Math.cos(Math.PI - a) * 6.5 * s, by = hy - Math.sin(a) * 6.5 * s;
      F.poly([[bx - 1.5, by + 1], [bx + 1.5, by + 1], [bx + (o.flip ? 1.5 : -1.5), by - 3]], r5(0xe8a83a, { mid: 1 }), { l: 0.3 }); } }
  F.part();
  if(o.arm === 'pensel'){ F.kedja([[X(20.5), Y(21), 2.2 * s], [X(23), Y(25), 1.9 * s], [X(26), Y(22), 1.7 * s]], TP); F.ell(X(26.5), Y(21.5), 1.7 * s, 1.7 * s, SK);
    F.part(); F.cap(X(26), Y(23), X(29), Y(15), 0.7, 0.7, WOOD); F.cap(X(29), Y(15), X(29.6), Y(13.5), 1, 1, GOLD); F.ell(X(30), Y(11.5), 1.6, 2, r5(0xe8d8b0, { mid: 1 })); }
  else if(o.arm === 'peka'){ F.kedja([[X(20.5), Y(21), 2.2 * s], [X(25), Y(17), 1.9 * s], [X(28.5), Y(13), 1.6 * s]], TP); F.ell(X(29), Y(12.5), 1.6 * s, 1.6 * s, SK); }
  else if(o.arm === 'upp'){ F.kedja([[X(20.5), Y(21), 2.2 * s], [X(23), Y(15), 1.9 * s], [X(23.5), Y(9), 1.6 * s]], TP); F.ell(X(23.5), Y(8.5), 1.6 * s, 1.6 * s, SK); }
  else { F.kedja([[X(20.5), Y(21), 2.2 * s], [X(21.5 + st), Y(27), 1.9 * s]], TP); F.ell(X(21.5 + st), Y(29), 1.5 * s, 1.5 * s, SK); }
  return F.bake().canvas();
}
export const figur = (c, im, fx, fy) => { skugga(c, fx, fy - 1, 8, 2); put(c, im, fx - 16, fy - 44); };
export const RUTH = (arm, flip) => person({ hud: SKIN, har: r5(0xd0ccd4, { mid: 1, cool: 250 }), harstil: 'knut', topp: r5(0xe2d6bc, { mid: 1, cool: 280 }), vast: r6(0x6e7a46, { cool: 230 }),
  byxa: r5(0x9a8058), hatt: 'halm', glas: true, arm, flip });
// besökarna: utseende, och för varje: gång åt höger (två steg), gång åt vänster, titta
export const BESOKARE = [
  { hud: SKIN2, har: r5(0x2a2026), harstil: 'kort', topp: r5(0xc8a040, { mid: 1 }), byxa: r5(0x4e5a7a) },
  { hud: SKIN, har: r5(0xc85a2a), harstil: 'lang', topp: r5(0x7a5a9a), byxa: r5(0x3e3a4a) },
  { hud: SKIN3, har: r5(0x221a1e), harstil: 'kort', topp: r5(0x4a8a7a), byxa: r5(0x8a7a5a) },
  { hud: SKIN, har: r5(0x8a5a30), harstil: 'kort', topp: r5(0x5a7ab8), byxa: r5(0x4e4a5a), hatt: 'dino', kort: true, barn: true },
  { hud: SKIN, har: r5(0xe0c070, { mid: 1 }), harstil: 'lang', topp: r5(0xb84848), byxa: r5(0x3a4a6a) },
  { hud: SKIN2, har: r5(0x3a2a22), harstil: 'knut', topp: r5(0x6a9a50), byxa: r5(0x6a5a48), kort: true, barn: true },
].map(o => ({
  h: [person({ ...o, steg: -1 }), person({ ...o, steg: 1 })],
  v: [person({ ...o, steg: -1, flip: true }), person({ ...o, steg: 1, flip: true })],
  titta: person({ ...o, arm: o.barn ? 'upp' : 'peka', mun: 'o' }),
}));

// ---------- fynden i marken ----------
// varje fynd: sprite + fotavtryck i rutor (w × h). Rutan är 24 bildpunkter.
const HOL = r5(0x2e2224);
const jordklump = (F, pts) => { F.part({ line: false }); for(const [x, y, r] of pts) F.ell(x, y, r * 1.6, r * 0.7, CLAY, { dl: -0.45, f: brus(0.4, 2) }); };
export const FOSS = {
  kake: { w: 3, h: 1, im: spr(66, 24, F => {
    const pts = [[2, 12], [8, 10], [30, 8], [48, 6], [56, 3], [61, 5], [62, 11], [58, 16], [48, 17], [24, 18], [8, 18], [2, 16]];
    F.part(); F.poly(pts, BONE, { l: 0.58, bev: 0.3, f: (x, y) => brus(0.14, 7)(x, y) + (y > 15 ? -0.35 : 0) });
    F.ell(52, 11, 3.4, 2.2, HOL); F.addLine(10, 15, 46, 14, -0.35); for(const x of [16, 24, 33]) F.px(x, 13, BONE[4]);
    F.part({ shadow: false }); for(let x = 6; x < 46; x += 3){ const y = 10 - (x - 6) * 0.09, hh = (x % 2) ? 3 : 4; F.cap(x, y, x + 0.5, y - hh, 1, 0.3, BONE, { dl: 0.2 }); }
    jordklump(F, [[14, 18.5, 1.6], [31, 18.5, 2], [45, 17.5, 1.5]]); }) },
  skalle: { w: 2, h: 2, im: spr(46, 34, F => {
    F.ox = -154; F.oy = -16;
    F.part(); F.poly([[156, 30], [162, 23], [172, 21], [186, 24], [196, 29], [199, 33], [198, 42], [190, 44], [168, 45], [160, 47], [155, 40]], BONE, { l: 0.6, bev: 0.3, f: brus(0.16, 4) });
    F.ell(161, 34, 2, 3.2, HOL); F.ell(168.5, 29, 2.6, 3.6, HOL); F.poly([[174, 31], [184, 29], [188, 36], [181, 40], [174, 38]], HOL, { l: -0.2, bev: 0 }); F.ell(195, 33, 1.4, 1.2, HOL);
    F.addLine(158, 42, 196, 40, -0.45); F.addLine(163, 24, 190, 26, 0.3);
    F.part({ shadow: false }); for(let x = 167; x < 197; x += 2.6){ const l = (Math.round(x) % 3) ? 2 : 3; F.cap(x, 44.5, x - 0.3, 44.5 + l, 0.8, 0.2, BONE, { dl: 0.25 }); }
    F.ox = 0; F.oy = 0; jordklump(F, [[10, 31, 1.5], [30, 31.5, 1.8]]); }) },
  hals: { w: 3, h: 1, im: spr(70, 22, F => {
    for(let i = 0; i < 9; i++){ const x = 6 + i * 7.3, y = 14 - Math.sin(i / 8 * Math.PI) * 2; F.part(); F.ell(x, y, 3.3, 2.7, BONE); F.cap(x, y - 2, x - 1.2, y - 8.5, 1.3, 0.7, BONE); }
    jordklump(F, [[20, 19, 1.4], [50, 19.5, 1.6]]); }) },
  revben: { w: 2, h: 1, im: spr(46, 22, F => {
    for(let i = 0; i < 4; i++){ const x = 6 + i * 10.5; F.part(); F.kedja([[x, 3, 1.2], [x + 4.5, 10, 1.4], [x + 3, 18, 0.9]], BONE, { dl: i % 2 ? -0.08 : 0 }); F.ell(x, 3, 1.7, 1.7, BONE); }
    jordklump(F, [[16, 20, 1.3], [36, 20, 1.2]]); }) },
  armar: { w: 1, h: 1, im: spr(22, 20, F => {
    F.part(); F.kedja([[3, 5, 1.7], [10, 12, 1.4], [15, 10, 1]], BONE); F.ell(3, 5, 2.2, 2.2, BONE);
    F.part(); F.cap(15, 10, 19, 13, 0.8, 0.3, BONE); F.cap(15, 10, 20, 8.5, 0.8, 0.3, BONE); }) },
  backen: { w: 2, h: 1, im: spr(46, 22, F => {
    F.part(); F.ell(23, 9, 14, 6.5, BONE, { f: brus(0.12, 6) }); F.ell(23, 9.5, 4, 2.6, HOL);
    F.part(); F.cap(15, 12, 9, 20, 2.4, 1.6, BONE); F.cap(31, 12, 38, 19, 2.2, 1.4, BONE); F.ell(23, 15, 2.6, 2.2, BONE); }) },
  ben: { w: 2, h: 1, im: spr(46, 20, F => {
    F.part(); F.cap(8, 10, 38, 10, 2.8, 2.3, BONE); F.ell(6, 7, 3.4, 3.4, BONE); F.ell(6, 13.5, 3.2, 3, BONE, { dl: -0.08 }); F.ell(40, 8, 3, 3, BONE); F.ell(40, 12.5, 3, 2.8, BONE, { dl: -0.08 });
    F.addLine(11, 12, 36, 12, -0.3); jordklump(F, [[24, 17, 1.3]]); }) },
  svans: { w: 3, h: 1, im: spr(70, 20, F => {
    for(let i = 0; i < 13; i++){ const x = 6 + i * 4.9, y = 10 + Math.sin(i / 3) * 1.6, r = 1.2 + i * 0.2; F.part(); F.ell(x, y, r + 0.6, r, BONE); F.cap(x, y + r, x - 1, y + r + 2.5 + i * 0.1, 0.8, 0.4, BONE, { dl: -0.1 }); }
    jordklump(F, [[30, 18, 1.4]]); }) },
  barn: { w: 1, h: 1, im: spr(16, 18, F => { F.part(); F.ell(8, 10, 5, 6, AMBER); F.ell(8, 6, 3.4, 3.4, AMBER); F.pxs(0x4a2a18, 8, 10, 9, 11, 7, 11, 9, 9); F.pxs(0xfff6c0, 5, 6, 5, 7, 6, 5); }) },
  snacka: { w: 1, h: 1, im: spr(20, 20, F => { F.part(); F.ell(10, 10, 7.5, 7.5, SHELL, { f: (x, y) => { const a = Math.atan2(y - 10, x - 10), r = Math.hypot(x - 10, y - 10); return ((a * 4 + r * 0.9) % 2.4 < 1.1 ? 0.2 : -0.15); } });
    for(let t = 0; t < 14; t += 0.25){ const r = 0.6 + t * 0.45, a = t * 0.95; F.px(10 + Math.cos(a) * r, 10 + Math.sin(a) * r, SHELL[4]); } }) },
};

// ---------- rutorna i grävgropen ----------
export const RUTA = 24;
// platserna: himmel, vatten/fjärran, mark, klippa och jordlagren
export const TEMA = {
  kust: { him: [0x6c9ad0, 0x86b0dc, 0xa2c6e6, 0xc2dcee, 0xdce8ee], fjarran: 'hav', strand: 0xe2c890, mark: 0x6e9e48, klippa: 0xc8985e, krona: 0x6e9e48,
    jord: SOIL, lera: CLAY, botten: DEEP },
  oken: { him: [0xd88a58, 0xe6a468, 0xf0bc80, 0xf4d098, 0xf8e4bc], fjarran: 'mesa', strand: 0xe8c890, mark: 0xd8a868, klippa: 0xc0603a, krona: 0xc89a58,
    jord: r6(0xc88a50, { cool: 300 }), lera: r6(0xb85a3a, { cool: 320 }), botten: r6(0x7a3e2a, { cool: 300 }) },
  trask: { him: [0x7a9a8c, 0x8eae9e, 0xa4c0b0, 0xbad0c2, 0xd0e0d4], fjarran: 'trask', strand: 0x8a8a58, mark: 0x4e7a3a, klippa: 0x7a8466, krona: 0x3e6a34,
    jord: r6(0x6e5238, { cool: 290 }), lera: r6(0x7a7a64, { cool: 250 }), botten: r6(0x3e3428, { cool: 280 }) },
};
const RUTOR = new Map();
export function ruta(m, v, t = 'kust'){
  const k = t + m + v; let im = RUTOR.get(k); if(im) return im;
  const TM = TEMA[t], M = TM[m], G = Form(RUTA, RUTA), s = v * 31 + 5;
  G.part({ line: false, shadow: false });
  if(m === 'jord') G.rect(0, 0, RUTA, RUTA, M, { l: 0.28, bev: 0.3, f: (x, y) => brus(0.4, s)(x, y) + strimma(0.2, s + 1, 3)(x, y) });
  else if(m === 'lera') G.rect(0, 0, RUTA, RUTA, M, { l: 0.22, bev: 0.3, f: (x, y) => brus(0.35, s)(x, y) + ((y + Math.floor(A.hash(v, y, 1) * 3)) % 7 === 0 ? -0.35 : 0) });
  else G.rect(0, 0, RUTA, RUTA, M, { l: 0.0, bev: 0.2, f: (x, y) => brus(0.35, s)(x, y) });
  if(m === 'jord') for(let i = 0; i < 3; i++){ const sx = 4 + Math.floor(A.hash(v, i, 20) * 15), sy = 4 + Math.floor(A.hash(v, i, 30) * 15);
    if(A.hash(v, i, 40) < 0.65){ G.px(sx, sy, STONE[1]); G.px(sx + 1, sy, STONE[2]); G.px(sx, sy + 1, STONE[3]); G.px(sx + 1, sy + 1, STONE[4]); } }
  if(m === 'botten') for(let i = 0; i < 2; i++){ const sx = 3 + Math.floor(A.hash(v, i, 50) * 17), sy = 3 + Math.floor(A.hash(v, i, 60) * 17); G.px(sx, sy, M[1]); G.px(sx + 1, sy, M[0]); }
  im = G.bake({ outline: false }).canvas(); RUTOR.set(k, im); return im;
}
// väggen som syns när grannen norrut är högre (skiktad jord), 24×12
const VAGGAR = new Map();
export function vagg(m, t = 'kust'){
  const k = t + m; let im = VAGGAR.get(k); if(im) return im;
  const G = Form(RUTA, 12); G.part({ line: false, shadow: false });
  G.rect(0, 0, RUTA, 12, TEMA[t][m] || TEMA[t].jord, { l: -0.2, bev: 0, f: (x, y) => (y % 4 === 3 ? -0.4 : 0) + brus(0.3, 11)(x, y) });
  im = G.bake({ outline: false }).canvas(); VAGGAR.set(k, im); return im;
}
export const sten = spr(22, 18, F => { F.part(); F.ell(11, 10, 9, 6.5, STONE, { f: brus(0.35, 3, 2, 2) }); F.part({ line: true }); F.ell(14, 8, 4, 3, STONE, { f: brus(0.3, 5, 2, 2), dl: 0.1 }); F.addLine(7, 9, 10, 12, -0.6); F.addLine(10, 12, 12, 13, -0.5); });
export const storsten = spr(23, 20, F => { F.part(); F.ell(11.5, 11, 10, 7.5, r6(0x7a7a80, { cool: 250 }), { f: brus(0.35, 8, 2, 2) }); F.part(); F.ell(7, 8, 4.5, 3.4, r6(0x7a7a80, { cool: 250 }), { f: brus(0.3, 9, 2, 2), dl: 0.15 }); F.addLine(12, 6, 15, 14, -0.6); });
const damm = spr(30, 22, F => { const D = r5(0xeedcb4, { mid: 1, cool: 30 }); for(const [x, y, r] of [[9, 13, 5.5], [17, 9, 4.5], [21, 14, 4.2], [13, 17, 3.4], [25, 9, 2.4]]){ F.part({ shadow: false, line: false }); F.ell(x, y, r, r, D); } });
export { damm };

// ---------- grävplatsens bakgrund (målad en gång) ----------
export const GX = 9, GY = 186, N = 9;
function moln(P, cx, cy, s, seed){
  for(let y = -10; y < 8; y++) for(let x = -30; x < 30; x++){ const n = vn(x + cx, y * 2 + cy, 8, seed), e = 1 - Math.hypot(x / (24 * s), y / (6.5 * s));
    if(n * 0.6 + e > 0.75){ const lit = y < -1 + n * 3; P.px(cx + x, cy + y, lit ? 0xfff8ec : (y > 3 ? 0xb8c8dc : 0xdce4ee)); } }
}
// t = platsens tema (TEMA), skylt = texten på skylten vid tältet (på spelarens språk)
export function faltBakgrund(t = 'kust', skylt = 'Shop'){
  const TM = TEMA[t], cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  const P = A.Pix(W, H);
  fill(c, 0, 0, W, H, NAT[4]);
  const HIM = TM.him;
  for(let y = 0; y < 128; y++) for(let x = 0; x < W; x++){
    const v = Math.pow(y / 128, 0.8) * (HIM.length - 1), i = Math.floor(v), fr = v - i;
    P.px(x, y, fr > 0.72 || (fr > 0.42 && (x + y) % 2 === 0) ? HIM[Math.min(HIM.length - 1, i + 1)] : HIM[i]);
  }
  if(t === 'oken'){ // sol och inga moln
    for(let y = -9; y <= 9; y++) for(let x = -9; x <= 9; x++){ const r = Math.hypot(x, y); if(r < 9) P.px(60 + x, 40 + y, r < 7 ? 0xfff4d0 : 0xffe0a0); }
    moln(P, 180, 54, 0.45, 5);
  } else if(t === 'trask'){ moln(P, 50, 80, 1.2, 13); moln(P, 170, 60, 1.1, 15); moln(P, 120, 98, 0.9, 17); moln(P, 30, 40, 0.8, 19); }
  else { moln(P, 40, 92, 1, 3); moln(P, 170, 70, 0.8, 5); moln(P, 110, 104, 0.55, 7); moln(P, 200, 44, 0.6, 9); moln(P, 60, 40, 0.5, 11); }
  if(TM.fjarran === 'hav'){
    for(let x = 0; x < W; x++){ const tt = Math.round(118 - fbm(x, 0, 21) * 16 - Math.max(0, 70 - x) * 0.12);
      for(let y = tt; y < 128; y++) P.px(x, y, (y - tt) < 2 ? 0xa8bcc8 : (A.bayer(x, y) < 0.3 ? 0x9cb0c0 : 0xb0c2cc)); }
    for(let y = 124; y < 152; y++) for(let x = 0; x < W; x++){ const d = (y - 124) / 28, n = vn(x, y * 4, 16, 9);
      let col = d < 0.1 ? 0xa8d0e0 : n > 0.68 - d * 0.1 ? 0x8ac0dc : (d < 0.5 ? 0x4c8ab4 : 0x3e78a4);
      if(n > 0.86) col = 0xe8f4f4; P.px(x, y, col); }
  } else if(TM.fjarran === 'mesa'){
    const ME = r6(0xb8684a, { mid: 2, cool: 330 });
    for(let x = 0; x < W; x++){ const m1 = (x > 10 && x < 70) ? 96 : (x > 140 && x < 190) ? 104 : 126, tt = Math.round(m1 + fbm(x, 0, 23) * 6);
      for(let y = tt; y < 152; y++){ const d = y - tt; P.px(x, y, tone(ME, (d < 2 ? 0.6 : 0.1) + (y % 9 < 1 ? -0.3 : 0) + (x % 23 < 2 && d > 4 ? -0.25 : 0) - (y - 96) * 0.006)); } }
    for(let y = 132; y < 152; y++) for(let x = 0; x < W; x++){ const n = vn(x, y * 3, 14, 29); if(n > 0.45 || y > 140) P.px(x, y, tone(r6(TM.strand, { mid: 1 }), 0.3 - (y - 132) * 0.02 + (n - 0.5) * 0.4)); }
  } else {
    for(let x = 0; x < W; x++){ const tt = Math.round(112 - fbm(x, 0, 27) * 22);
      for(let y = tt; y < 132; y++) P.px(x, y, tone(r6(0x4a6a52, { cool: 220 }), 0.1 + (vn(x, y, 6, 3) - 0.5) * 0.6 - (y - tt) * 0.01)); }
    for(let y = 128; y < 152; y++) for(let x = 0; x < W; x++){ const n = vn(x, y * 4, 16, 9), d = (y - 128) / 24;
      let col = n > 0.7 - d * 0.1 ? 0x5a7a62 : (d < 0.5 ? 0x3e5e4a : 0x34503e); if(n > 0.9) col = 0x8aa890; P.px(x, y, col); }
    for(const [lx, ly] of [[30, 140], [74, 146], [120, 136], [204, 144]]) for(let y = -2; y <= 2; y++) for(let x = -5; x <= 5; x++) if(Math.hypot(x / 5, y / 2) < 1 && !(x > 0 && Math.abs(y) < 1)) P.px(lx + x, ly + y, Math.hypot(x / 5, y / 2) > 0.7 ? 0x2e5a2a : 0x5e9a46);
  }
  const MARK = r6(TM.mark, { cool: 220 }), STR = r6(TM.strand, { mid: 1 });
  for(let y = 150; y < H; y++) for(let x = 0; x < W; x++){ const n = fbm(x, y, 31), d = y - 150;
    let col; if(d < 2) col = A.mix(TM.strand, 0xfff8ec, 0.5); else if(d < 6 + n * 4) col = tone(STR, 0.4 - n * 0.6);
    else col = tone(MARK, 0.35 + (n - 0.5) * 1.2 + (A.hash(x, y, 2) - 0.5) * 0.3);
    P.px(x, y, col); }
  // gropens kant
  const R = RUTA;
  for(let y = GY - 4; y < GY + N * R + 4; y++) for(let x = GX - 4; x < GX + N * R + 4; x++){ const e = Math.min(x - (GX - 4), y - (GY - 4)), e2 = Math.min(GX + N * R + 3 - x, GY + N * R + 3 - y);
    P.px(x, y, tone(TM.jord, (e < 2 ? 0.75 : e2 < 2 ? -0.3 : 0.15) + (A.hash(x, y, 8) - 0.5) * 0.35)); }
  put(c, P.canvas(), 0, 0);
  // klippan till höger
  const KL = r6(TM.klippa, { mid: 2, cool: 300 }), GRK = r6(TM.krona, { cool: 220 });
  const P2 = A.Pix(110, 100);
  const top = x => Math.round(18 + Math.sin(x * 0.09) * 4 + Math.max(0, 26 - x) * 1.6 + fbm(x, 0, 41) * 6);
  for(let x = 0; x < 108; x++){ const tt = top(x);
    for(let y = tt; y < 98; y++){ const d = y - tt, sl = top(x + 1) - top(x - 1), yy = y + vn(x, 0, 24, 4) * 6, lager = Math.floor(yy / 7), iLager = yy % 7;
      let l = 0.2 + [0.18, 0.02, -0.12, 0.08][lager % 4] + (x < 34 ? 0.4 - x * 0.009 : -0.05) + (sl > 0 ? 0.2 : 0) + (vn(x, y, 6, 12) - 0.5) * 0.35 + (A.hash(x, y, 7) - 0.5) * 0.12;
      if(iLager < 1) l += 0.25; if(iLager > 5.6) l -= 0.4;
      if(Math.abs(vn(x, y * 0.35, 8, 31) - 0.5) < 0.025 && d > 6) l -= 0.55;
      let col = tone(KL, l);
      if(d < 5 && t !== 'oken') col = tone(GRK, d === 0 ? 0.8 : 0.45 - d * 0.18 + (A.hash(x, y, 3) - 0.5) * 0.3);
      if(d === 5 && t !== 'oken' && A.hash(x, 0, 9) < 0.5) col = tone(GRK, -0.3);
      P2.px(x + 1, y + 1, col); } }
  P2.kontur(); put(c, P2.canvas(), 128, 66);
  // platsens egna växter: kaktusar i öknen, vass och ett dött träd i träsket
  if(t === 'oken'){ const KA = r6(0x5a8a48, { cool: 210 });
    const kaktus = spr(20, 30, F => { F.part(); F.cap(10, 28, 10, 4, 3, 3, KA, { f: (x) => (x % 3 === 0 ? -0.25 : 0) }); F.part(); F.kedja([[10, 16, 1.8], [4, 15, 1.8], [4, 8, 1.6]], KA); F.part(); F.kedja([[10, 20, 1.8], [16, 19, 1.8], [16, 11, 1.6]], KA); });
    for(const [x, y] of [[8, 156], [96, 160]]){ skugga(c, x + 10, y + 29, 7, 2); put(c, kaktus, x, y); } }
  else if(t === 'trask'){ const VA = r6(0x7a8a3a, { cool: 220 });
    const vass = spr(18, 26, F => { for(let i = 0; i < 5; i++){ F.part(); F.cap(3 + i * 3, 25, 2 + i * 3.5, 4 + (i % 2) * 5, 0.8, 0.5, VA, { dl: i % 2 ? -0.2 : 0 }); } F.part(); F.cap(9, 6, 9, 11, 1.4, 1.4, r5(0x6a4428)); });
    for(const [x, y] of [[4, 154], [100, 158], [60, 150]]) put(c, vass, x, y);
    const trad = spr(40, 70, F => { const TR = r5(0x5a4a3a); F.part(); F.cap(20, 68, 19, 20, 4, 2.6, TR); F.part(); F.kedja([[19, 34, 2], [8, 22, 1.4], [4, 10, 0.8]], TR); F.part(); F.kedja([[20, 28, 1.8], [32, 18, 1.2], [36, 8, 0.6]], TR); });
    put(c, trad, 116, 86); }
  // tältet (fältbutiken) och lådan
  const talt = spr(48, 40, F => { F.part(); F.poly([[24, 3], [46, 36], [2, 36]], CANVAS, { l: 0.3, bev: 0.25, f: (x) => x > 24 ? -0.35 : 0.15 });
    F.part({ line: true }); F.poly([[24, 14], [29, 36], [19, 36]], r5(0x3a2822), { l: -0.4, bev: 0 }); F.part(); F.cap(24, 1, 24, 6, 0.6, 0.6, WOOD); F.part({ shadow: false }); F.poly([[25, 1], [31, 2.5], [25, 4]], r5(0xc8443a), { l: 0.3 }); });
  skugga(c, 196, 186, 22, 3); put(c, talt, 172, 148);
  const lada = spr(28, 22, F => { F.part(); F.rect(2, 8, 24, 12, WOOD, { f: strimma(0.3, 5, 4) }); F.addLine(2, 13, 25, 13, -0.4); F.part(); F.cap(7, 6, 17, 5, 1.4, 1.4, BONE); F.ell(6, 5, 2, 2, BONE); F.ell(18, 4.5, 2, 2, BONE); });
  skugga(c, 158, 184, 13, 2.5); put(c, lada, 144, 164);
  // skylt vid tältet
  const sw = Math.max(40, FONT.textW(skylt) + 8), sk = spr(sw, 22, F => { F.part(); F.cap(sw / 2, 12, sw / 2, 21, 1, 1, WOOD); F.part(); F.rect(1, 1, sw - 2, 12, WOOD, { l: 0.35, f: strimma(0.25, 2, 5) }); });
  put(c, sk, Math.min(W - sw - 2, 170 - sw / 2), 136); text(c, skylt, Math.min(W - sw / 2 - 2, 170), 139, { align: 'c', color: '#fff0a0', shadow: '#3a2418' });
  return cv;
}
export const pinne = spr(8, 16, F => { F.part(); F.rect(2, 2, 4, 12, WOOD, { rund: 'x' }); F.part({ line: false }); F.rect(2, 4, 4, 2, r5(0xc8443a), { rund: 'x' }); });

// ---------- museet ----------
const SAND = r6(0xc8ae88, { mid: 2, cool: 280 });
export function museumBakgrund(){
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  const P = A.Pix(W, H);
  fill(c, 0, 0, W, H, NAT[4]);
  for(let y = 0; y < 356; y++){ const rad = Math.floor(y / 9), off = rad % 2 ? 9 : 0;
    for(let x = 0; x < W; x++){ const bx = Math.floor((x + off) / 18), lx = (x + off) % 18, ly = y % 9;
      let l = 0.25 + (A.hash(bx, rad, 3) - 0.5) * 0.35 + (A.hash(x, y, 5) - 0.5) * 0.18;
      if(ly === 0 || lx === 0) l += 0.3; if(ly === 8 || lx === 17) l = -0.55;
      P.px(x, y, tone(SAND, l)); } }
  for(const wx of [30, 176]){
    for(let y = 78; y < 150; y++) for(let x = wx - 13; x <= wx + 13; x++){ const dy = Math.max(0, 92 - y), inside = Math.hypot(x - wx, dy) <= 13;
      if(!inside) continue; const edge = Math.hypot(x - wx, dy) > 11 || x < wx - 11 || x > wx + 11 || y > 147;
      P.px(x, y, edge ? tone(SAND, x < wx ? 0.7 : -0.4) : (x === wx || y === 112 ? tone(WOOD, 0) : (A.bayer(x, y) < (y - 78) / 90 ? 0xd8eef4 : 0xa8d0ea))); }
    for(let y = 150; y < 356; y++) for(let x = wx - 12 + Math.floor((y - 150) * 0.35); x < wx + 14 + Math.floor((y - 150) * 0.35); x++) if(x >= 0 && x < W && A.bayer(x, y) < 0.18) P.px(x, y, A.mix(P.get(x, y), 0xfff4d0, 0.35));
  }
  for(let y = 58; y < 68; y++) for(let x = 0; x < W; x++) P.px(x, y, tone(SAND, y < 60 ? 0.75 : y === 67 ? -0.6 : (y === 63 && x % 6 < 3) ? -0.1 : 0.45));
  const TR = r6(0x8a5a38, { cool: 300 });
  for(let y = 300; y < 356; y++) for(let x = 0; x < W; x++){ const px = x % 29, py = y - 300;
    let l = 0.15 + strimma(0.25, 3, 5, true)(x, y);
    if(py < 3) l = py === 0 ? 0.7 : 0.4; else if(py > 52) l = -0.5;
    else if(px < 3 || px > 25 || py < 7 || py > 49){ if(px === 26 || py === 50) l = -0.45; else if(px === 3 || py === 7) l = 0.55; else l = 0.3; }
    P.px(x, y, tone(TR, l)); }
  for(let y = 356; y < 410; y++) for(let x = 0; x < W; x++){ const rad = Math.floor((y - 356) / 6), off = (rad * 37) % 48, lx = (x + off) % 48;
    let l = 0.3 + (A.hash(Math.floor((x + off) / 48), rad, 2) - 0.5) * 0.3 + strimma(0.3, 6, 5)(x, y) - (y - 356) * 0.004;
    if((y - 356) % 6 === 5 || lx === 0) l = -0.5; P.px(x, y, tone(r6(0x9a6a44, { cool: 300 }), l)); }
  put(c, P.canvas(), 0, 0);
  // dörröppning till vänster, där besökarna kommer in
  const D = r6(0x3a2a26, { cool: 280 });
  for(let y = 318; y < 380; y++) for(let x = 0; x < 14; x++){ const dy = Math.max(0, 330 - y); if(Math.hypot(x - 2, dy) > 14) continue; fill(c, x, y, 1, 1, tone(D, 0.3 - (y - 318) * 0.004 + (x > 11 ? -0.3 : 0))); }
  const matta = spr(120, 14, F => { F.part({ line: false, shadow: false }); F.rect(0, 2, 120, 12, r5(0x9a3a3a), { l: 0.2, bev: 0.2, f: (x, y) => (y === 4 || y === 11 ? 0.5 : 0) }); });
  put(c, matta, 50, 392);
  const pelare = spr(22, 300, F => { F.part(); F.rect(4, 14, 14, 270, SAND, { rund: 'x', f: (x) => (x % 4 === 1 ? -0.2 : 0) }); F.part(); F.rect(1, 6, 20, 8, SAND, { l: 0.4 }); F.rect(1, 284, 20, 10, SAND, { l: 0.2 }); });
  put(c, pelare, W - 12, 58);
  const fana = spr(30, 56, F => { F.part(); F.cap(1, 3, 29, 3, 1, 1, WOOD); F.part(); F.poly([[4, 4], [26, 4], [26, 46], [15, 52], [4, 46]], r5(0x8c3038), { l: 0.25, bev: 0.25, f: strimma(0.15, 2, 3, true) });
    F.part({ shadow: false }); F.poly([[8, 22], [12, 16], [20, 14], [22, 18], [18, 20], [16, 30], [10, 32]], GOLD, { l: 0.3 }); F.px(19, 16, K); });
  put(c, fana, 102, 82);
  const ptera = spr(110, 46, F => {
    for(const s of [-1, 1]){ const X = x => 55 + s * x;
      F.part(); F.kedja([[X(4), 22, 1.6], [X(14), 17, 1.5], [X(24), 21, 1.2]], BONE, { dl: s < 0 ? -0.15 : 0 });
      F.kedja([[X(24), 21, 1.2], [X(38), 15, 1], [X(52), 12, 0.6]], BONE, { dl: s < 0 ? -0.15 : 0 });
      for(const [a, b] of [[24, 0.9], [26, 0.7]]) F.cap(X(a), 21, X(a + 2.5), 23 + b * 2, 0.6, 0.3, BONE); }
    F.part(); F.ell(55, 24, 5, 3.4, BONE); for(let i = 0; i < 4; i++) F.ell(48 - i * 2.6, 26 + i * 0.6, 1.4, 1.2, BONE, { dl: -0.1 });
    F.part(); F.cap(59, 22, 62, 16, 1.4, 1.2, BONE);
    F.part(); F.ell(64, 14, 3.4, 2.6, BONE); F.poly([[64, 12], [82, 15], [64, 16.5]], BONE, { l: 0.5, bev: 0.25 }); F.poly([[62, 12], [56, 6], [65, 11]], BONE, { l: 0.45, bev: 0.2 }); F.ell(65, 13.5, 1, 1, HOL);
  });
  c.fillStyle = '#3a3034'; for(const [x0, x1, y1] of [[90, 72, 166], [150, 168, 165]]) for(let y = 68; y < y1; y++){ const t = (y - 68) / (y1 - 68); c.fillRect(Math.round(x0 + (x1 - x0) * t), y, 1, 1); }
  put(c, ptera, 65, 148);
  // sockeln
  const sockel = spr(190, 22, F => { F.part(); F.rect(2, 2, 186, 16, r6(0xa8a094, { cool: 250 }), { l: 0.3, bev: 0.3, f: brus(0.2, 4) }); F.addLine(2, 6, 187, 6, -0.3);
    F.part(); F.rect(80, 7, 26, 9, GOLD, { l: 0.3 }); });
  put(c, sockel, 22, 334);
  for(let x = 106; x < 126; x += 3) fill(c, x, 345, 2, 1, 0x7a5a20);
  return cv;
}
export const monter = spr(34, 44, F => { F.part(); F.rect(3, 24, 28, 18, WOOD, { l: 0.25, f: strimma(0.2, 3, 4) }); F.part({ line: true }); F.rect(4, 4, 26, 20, r5(0xa8d4e0, { mid: 1 }), { l: 0.6, bev: 0.2, f: (x, y) => ((x - y) % 9 === 0 ? 0.6 : 0) });
  F.part(); F.rect(3, 2, 28, 3, WOOD, { l: 0.35 }); });
export const disk = spr(50, 42, F => {
  F.part(); F.rect(2, 12, 46, 28, WOOD, { l: 0.2, f: strimma(0.25, 4, 5) }); for(const x of [16, 32]) F.addLine(x, 14, x, 38, -0.45);
  F.part(); F.rect(0, 9, 50, 5, DARKW, { l: 0.45 });
  F.part(); F.rect(30, 0, 17, 10, r5(0xb8945a, { mid: 1 }), { l: 0.4 }); F.part({ shadow: false }); F.rect(32, 2, 13, 3, r5(0x3a3a30), { l: 0.2, bev: 0 }); F.pxs(GUL[0], 33, 7, 36, 7, 39, 7, 42, 7);
});

// ---------- T-rexen: delarna i salen (Form 206×132, ritas vid (10, 210)) ----------
function benT(F, R, x, y, dl){
  F.part(); F.cap(x, y, x + 8, y + 24, 6.4, 4.2, R, { dl }); F.ell(x + 8.5, y + 24.5, 4.6, 4.2, R, { dl });
  F.part(); F.cap(x + 8, y + 25, x + 1, y + 46, 3.4, 2.4, R, { dl }); F.cap(x + 10, y + 26, x + 4, y + 45, 1.4, 1, R, { dl: dl - 0.2 });
  F.part(); F.ell(x + 0.5, y + 47, 2.8, 2.6, R, { dl }); F.cap(x + 1, y + 48, x + 6, y + 58, 2.2, 1.7, R, { dl });
  F.part(); for(const [tx, ty] of [[x + 15, y + 61], [x + 13, y + 62], [x + 10, y + 62]]) F.cap(x + 6, y + 58.5, tx, ty, 1.5, 0.7, R, { dl });
  F.cap(x + 5, y + 59, x + 2, y + 61, 1.1, 0.5, R, { dl: dl - 0.2 });
}
export const TREX_TD = {
  svans(F, R){ for(let i = 0; i < 15; i++){ const x = 74 - i * 5, y = 56 + i * 1.1 + Math.sin(i / 4) * 2.4, r = Math.max(1.1, 4 - i * 0.2); F.part(); F.ell(x, y, r + 0.5, r, R); F.cap(x, y - r, x - 1, y - r - 3 + i * 0.15, 0.9, 0.5, R); } },
  backen(F, R){ F.part(); F.ell(86, 60, 10, 6.5, R, { rot: -0.2 }); F.cap(82, 64, 80, 77, 2, 1.6, R); F.cap(92, 64, 96, 74, 1.8, 1.3, R); },
  ben2(F, R){ benT(F, R, 84, 64, -0.3); },
  hals(F, R){ for(let i = 0; i < 10; i++){ const x = 140 - i * 5.4, y = 52 - Math.sin(i / 9 * Math.PI) * 8; F.part(); F.ell(x, y, 3, 2.4, R); F.cap(x, y - 2, x - 1, y - 8, 1.2, 0.8, R); }
    for(let i = 0; i < 6; i++){ const x = 142 + i * 3.6, y = 50 - i * 2.6; F.part(); F.ell(x, y, 2.8, 3.4, R); F.cap(x, y - 3, x + 1, y - 7, 1, 0.6, R); } },
  revben(F, R){ for(let i = 0; i < 8; i++){ const x0 = 136 - i * 5.4, y0 = 55 - Math.sin((i + 0.5) / 9 * Math.PI) * 8, len = 26 - Math.abs(i - 3.5) * 3;
      F.part(); F.kedja([[x0, y0, 1.1], [x0 + 2, y0 + len * 0.45, 1.3], [x0 - 1, y0 + len, 0.8]], R); } },
  ben1(F, R, ben){ benT(F, R, 100, 62, 0); if(ben) F.addLine(97, 60, 104, 82, 0.35); },
  armar(F, R){ F.part(); F.kedja([[146, 64, 1.6], [151, 71, 1.3], [155, 69, 0.9]], R); F.cap(155, 69, 157, 71, 0.7, 0.3, R); },
  kake(F, R){ F.part(); F.poly([[158, 47], [168, 46], [196, 45], [194, 50], [180, 54], [166, 54], [157, 51]], R, { l: 0.2, bev: 0.3 }); },
  skalle(F, R, ben){
    F.part(); F.poly([[156, 30], [162, 23], [172, 21], [186, 24], [196, 29], [199, 33], [198, 42], [190, 44], [168, 45], [160, 47], [155, 40]], R, { l: 0.62, bev: 0.3, f: ben ? brus(0.16, 4) : null });
    if(ben){ F.ell(161, 34, 2, 3.2, HOL); F.ell(168.5, 29, 2.6, 3.6, HOL); F.poly([[174, 31], [184, 29], [188, 36], [181, 40], [174, 38]], HOL, { l: -0.2, bev: 0 }); F.ell(195, 33, 1.4, 1.2, HOL);
      F.addLine(158, 42, 196, 40, -0.45); F.addLine(163, 24, 190, 26, 0.3); F.addLine(171, 34, 171, 40, -0.3);
      for(let x = 167; x < 197; x += 2.6){ const l = (Math.round(x) % 3) ? 2 : 3; F.cap(x, 44.5, x - 0.3, 44.5 + l, 0.8, 0.2, BONE, { dl: 0.25 }); } } },
};
// ritordning bak → fram: [del, ritfunktion]
export const TREX_ORDNING = [['ben', 'ben2'], ['svans', 'svans'], ['backen', 'backen'], ['hals', 'hals'], ['revben', 'revben'], ['ben', 'ben1'], ['armar', 'armar'], ['kake', 'kake'], ['skalle', 'skalle']];
// mitten av varje del (för damm och glans när den sätts på plats), i skärmkoordinater
export const TREX_MITT = { skalle: [187, 244], kake: [186, 260], hals: [132, 254], revben: [126, 280], armar: [161, 278], backen: [96, 272], ben: [116, 300], svans: [52, 278] };
