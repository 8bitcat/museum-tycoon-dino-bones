// Grunden till grafiken i Pixel Heroes-stilen: logisk skärm 234×506 spelpixlar, material, hjälpare och gränssnitt.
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
export const vn = (x, y, cell, seed) => { const gx = x / cell, gy = y / cell, ix = Math.floor(gx), iy = Math.floor(gy), fx = gx - ix, fy = gy - iy;
  const hh = (a, b) => A.hash(a, b, seed), sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  return (hh(ix, iy) * (1 - sx) + hh(ix + 1, iy) * sx) * (1 - sy) + (hh(ix, iy + 1) * (1 - sx) + hh(ix + 1, iy + 1) * sx) * sy; };
export const fbm = (x, y, s) => vn(x, y, 32, s) * 0.5 + vn(x, y, 16, s + 1) * 0.3 + vn(x, y, 8, s + 2) * 0.2;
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


// ---------- gränssnitt: nattblå sten med guldlist, pergamentkort och knappar med läpp ----------
const NATT = 0x12162c;
export function panel(c, x, y, w, h, o = {}){
  const stor = h > 40 && o.guld !== false;
  fill(c, x, y, w, h, NATT); fill(c, x + 1, y + 1, w - 2, h - 2, NAT[2]);
  // stenhällar: förskjutna fogar med ljus kant under
  for(let yy = y + 1, rad = 0; yy < y + h - 1; yy += 22, rad++){ if(rad) { fill(c, x + 1, yy, w - 2, 1, NAT[3]); }
    for(let xx = x + (rad % 2 ? 26 : 52); xx < x + w - 6; xx += 52){ fill(c, xx, yy, 1, Math.min(22, y + h - 1 - yy), NAT[3]); if(A.hash(xx - x, rad, 4) < 0.5) fill(c, xx + 1, yy + 1, 5, 1, NAT[1]); } }
  fill(c, x + 1, y + 1, w - 2, 1, NAT[1]); fill(c, x + 1, y + 2, 1, h - 4, NAT[1]); fill(c, x + 1, y + h - 2, w - 2, 1, NAT[3]);
  if(o.guld === false) return;
  if(!stor){ fill(c, x + 1, y, w - 2, 1, GUL[2]); fill(c, x + 1, y + h - 1, w - 2, 1, GUL[3]);
    for(const gx of [x + 2, x + w - 4]){ fill(c, gx, y + 2, 2, 2, GUL[2]); fill(c, gx, y + 2, 1, 1, GUL[0]); fill(c, gx, y + h - 4, 2, 2, GUL[3]); fill(c, gx, y + h - 4, 1, 1, GUL[1]); } return; }
  // stora rutor: guldlist runt om och hörnbeslag
  fill(c, x + 2, y + 2, w - 4, 1, GUL[2]); fill(c, x + 2, y + h - 3, w - 4, 1, GUL[3]); fill(c, x + 2, y + 2, 1, h - 4, GUL[2]); fill(c, x + w - 3, y + 2, 1, h - 4, GUL[3]);
  fill(c, x + 3, y + 3, w - 6, 1, NAT[4]); fill(c, x + 3, y + 3, 1, h - 6, NAT[4]);
  for(const [hx, hy, sx, sy] of [[x, y, 1, 1], [x + w - 1, y, -1, 1], [x, y + h - 1, 1, -1], [x + w - 1, y + h - 1, -1, -1]]){
    const f = (a, b, col) => fill(c, hx + a * sx, hy + b * sy, 1, 1, col);
    for(let i = 0; i < 9; i++) for(let j = 0; j < 9; j++) if(i + j < 10 && (i < 4 || j < 4)) f(i, j, i === 0 || j === 0 ? NATT : (i + j === 9 || i === 3 && j > 3 || j === 3 && i > 3) ? GUL[3] : (i === 1 || j === 1) ? GUL[1] : GUL[2]);
    f(2, 2, GUL[0]); f(3, 3, NATT);
  }
}
// pergamentkort i listorna. typ: 'vanlig' | 'guld' (utvald) | 'last' (nedtonad)
export function kort(c, x, y, w, h, typ = 'vanlig'){
  const T = typ === 'guld' ? [0xfff0b0, 0xf8dc84, 0xdca840, 0x8a5420] : typ === 'last' ? [0xb8b0b0, 0xa49ca4, 0x7c7688, 0x3a3650] : [0xfffaee, PAP[1], PAP[3], 0x6a4630];
  fill(c, x + 1, y + h, w - 2, 1, NATT); fill(c, x + 1, y, w - 2, h, T[3]); fill(c, x, y + 1, w, h - 2, T[3]);
  fill(c, x + 1, y + 1, w - 2, h - 2, T[1]); fill(c, x + 1, y + 1, w - 2, 1, T[0]); fill(c, x + 1, y + 2, 1, h - 4, T[0]); fill(c, x + 1, y + h - 3, w - 2, 2, T[2]);
  fill(c, x + w - 5, y + 3, 2, 1, T[2]); fill(c, x + w - 4, y + 4, 1, 1, T[2]);
}
// mörk nisch med mässingskant där en ikon ligger
export function nisch(c, x, y, w, h){ fill(c, x, y, w, h, 0x4a2e20); fill(c, x + 1, y + 1, w - 2, h - 2, NAT[4]); fill(c, x + 1, y + 1, w - 2, 1, NATT); fill(c, x + 1, y + h - 2, w - 2, 1, NAT[3]); fill(c, x, y + h - 1, w, 1, GUL[3]); }
export function pergament(c, x, y, w, h){ fill(c, x + 1, y, w - 2, h, 0x6a4630); fill(c, x, y + 1, w, h - 2, 0x6a4630); fill(c, x + 1, y + 1, w - 2, h - 2, PAP[0]); fill(c, x + 1, y + h - 2, w - 2, 1, PAP[2]); fill(c, x + 1, y + 1, w - 2, 1, 0xfffaee);
  if(h > 16){ fill(c, x + w - 4, y + 3, 2, 1, PAP[3]); fill(c, x + w - 3, y + 4, 1, 1, PAP[3]); fill(c, x + 2, y + h - 4, 2, 1, PAP[3]); fill(c, x + 2, y + h - 5, 1, 1, PAP[3]); } }
const KR = new Map();
export function knapp(c, x, y, w, h, bas, o = {}){
  let R = KR.get(bas); if(!R){ R = r5(bas, { mid: 1 }); KR.set(bas, R); }
  x = Math.round(x); w = Math.round(w); const ned = o.ned ? 1 : 0, D = A.mix(R[4], K, 0.55);
  if(o.ram){ const g = typeof o.ram === 'string' ? o.ram : css(GUL[1]); fill(c, x, y - 1, w, 1, g); fill(c, x, y + h, w, 1, g); fill(c, x - 1, y, 1, h, g); fill(c, x + w, y, 1, h, g); }
  fill(c, x + 1, y, w - 2, h, D); fill(c, x, y + 1, w, h - 2, D);
  fill(c, x + 1, y + 1 + ned, w - 2, h - 2 - ned, R[1]);
  fill(c, x + 2, y + 1 + ned, w - 4, 1, R[0]); fill(c, x + 1, y + 2 + ned, 1, h - 6, R[0]); fill(c, x + w - 2, y + 2 + ned, 1, h - 5, R[2]);
  if(!ned){ fill(c, x + 1, y + h - 4, w - 2, 1, R[2]); fill(c, x + 1, y + h - 3, w - 2, 2, R[3]); } else fill(c, x + 1, y + h - 2, w - 2, 1, R[2]);
  fill(c, x + 3, y + 3 + ned, 2, 1, 0xfff8ec);
}
export function stapel(c, x, y, w, frac, R){ fill(c, x, y, w, 5, NATT); fill(c, x + 1, y + 1, w - 2, 3, 0x4a3028); const f = Math.round((w - 2) * Math.max(0, Math.min(1, frac))); fill(c, x + 1, y + 1, f, 3, R[1]); fill(c, x + 1, y + 1, f, 1, R[0]); }
// pratbubbla: (x, botten) = nederkant, svansen pekar ner vid tx. → höjden
export function bubbla(c, x, botten, w, s, tx){
  const n = FONT.wrap(s, w - 10).length, h = n * 10 + 9, y = botten - h;
  pergament(c, x, y, w, h);
  for(let i = 0; i < 5; i++){ fill(c, tx + i, y + h - 2 + i, 6 - i, 1, PAP[0]); fill(c, tx + 6 - i, y + h - 2 + i, 1, 1, 0x6a4630); fill(c, tx - 1 + i, y + h - 2 + i, 1, 1, 0x6a4630); }
  FONT.para(c, s, x + 5, y + 5, w - 10, { color: '#3a2620', lh: 10 });
  return h;
}
