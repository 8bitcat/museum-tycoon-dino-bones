// Ruth och museets besökare: ≈28×42 bildpunkter, ankare vid fötterna (16, 44). De ser åt höger; flip speglar formen
// men behåller ljuset uppifrån vänster.
import { Form, brus, strimma } from './form.js';
import { r5, r6, K, VIT, SKIN, SKIN2, SKIN3, GOLD, LEATHER, WOOD, GUL, STEEL, put, skugga } from './bas.js';
const VITT = r5(0xe8e0d0, { mid: 1, cool: 260 });
// o: { hud, har, harstil: 'kort'|'lang'|'knut'|'lock'|'tofs', topp, byxa, kjol, hatt: 'halm'|'dino'|'keps'|'basker', hattf, vast, glas, skagg, vaska, kamera, flip, arm, kort, steg }
export function person(o){
  const F = Form(32, 46), fl = !!o.flip, s = o.kort ? 0.78 : 1, X0 = x => 16 + (x - 16) * s, X = x => fl ? 32 - X0(x) : X0(x), Y = y => 43.5 + (y - 43.5) * s, T = r => r * s, dir = fl ? -1 : 1;
  const SK = o.hud || SKIN, HR = o.har || r5(0x6a4a30), TP = o.topp || r5(0x5a7aa0), BY = o.byxa || r5(0x4e4a5a), SKO = o.sko || r5(0x5a3a2a), st = o.steg || 0;
  const P = pts => { const q = pts.map(([x, y]) => [X(x), Y(y)]); return q; };
  const hy = 13.5 + (o.kort ? 1.2 : 0), hs = o.kort ? 1.14 : 1;      // barn har större huvud
  const HX = x => X(16 + (x - 16) * hs), HY = y => Y(hy + (y - 13.5) * hs), HT = r => T(r * hs);
  // bortre armen och benet
  F.part(); F.kedja([[X(10.6), Y(22.5), T(2.3)], [X(9.4 - st * 1.6), Y(27), T(2)], [X(9.6 - st * 2.6), Y(30), T(1.6)]], TP, { dl: -0.35 }); F.ell(X(9.8 - st * 2.8), Y(31.4), T(1.5), T(1.6), SK, { dl: -0.3 });
  const ben = (x, k, dl) => { F.part(); F.kedja([[X(x), Y(31), T(2.7)], [X(x + k * 1.8), Y(36), T(2.3)], [X(x + k * 3.2), Y(40), T(1.9)]], o.kjol ? SK : BY, { dl }); if(!o.kjol) F.add(X(x + k * 1.8) + 1, Y(36), -0.3);
    F.part(); F.ell(X(x + 0.9 + k * 3.2), Y(42), T(2.9), T(1.6), SKO, { dl }); F.rect(Math.round(X(x + 0.9 + k * 3.2) - T(2.6)), Math.round(Y(43)), Math.round(T(5.6)), 1, SKO, { l: -0.5, bev: 0 }); };
  ben(13.4, -st, -0.32); ben(17.6, st, 0);
  if(o.kjol){ F.part(); F.poly(P([[11, 27], [20.6, 27], [22.6, 36], [9.4, 36]]), o.kjol, { l: 0.25, bev: 0.3, f: x => (Math.floor(x) % 3 === 0 ? -0.35 : 0.05) }); }
  if(o.vaska){ F.part(); F.ell(X(8.6), Y(25), T(3.6), T(5), o.vaska); F.rect(Math.round(X(8.6) - 2), Math.round(Y(26)), 3, 2, o.vaska, { l: 0.4, bev: 0.3 }); }
  // kroppen: axlar och midja
  F.part(); F.ell(X(15.8), Y(23.4), T(6.2), T(4), TP); F.ell(X(15.8), Y(27.4), T(5.3), T(4.8), TP, { f: strimma(0.16, 3, 3, true) }); F.adds(-0.3, X(14), Y(29), X(18), Y(28), X(15), Y(30));
  if(o.rand) for(const yy of [23, 26, 29]) for(let x = 9; x < 23; x++) if(F.has(X(x), Y(yy))) F.add(X(x), Y(yy), o.rand);
  if(o.vast){ F.part({ shadow: false }); F.clip = (x, y) => Math.abs((x - X(17))) > 1.4 * s; F.ell(X(15.8), Y(24), T(6), T(4), o.vast); F.ell(X(15.8), Y(27.6), T(5.5), T(4.6), o.vast, { f: brus(0.12, 9) }); F.clip = null;
    F.part({ shadow: false }); for(const x of [12.4, 19.4]) F.rect(Math.round(X(x) - 1), Math.round(Y(26.4)), 3, 3, o.vast, { l: 0.2, bev: 0.35 }); }
  if(!o.kjol){ F.part({ line: false, shadow: false }); for(let x = 10.8; x <= 20.6; x++) F.rect(Math.round(X(x)), Math.round(Y(31)), 1, 1, LEATHER, { l: 0.15, bev: 0 }); F.px(X(16.6), Y(31), GOLD[1]); }
  if(o.halsduk){ F.part(); F.ell(X(16), Y(20.4), T(4), T(1.7), o.halsduk); F.cap(X(18), Y(21), X(18.8), Y(25), 1.1, 0.8, o.halsduk); }
  else { F.part({ line: false, shadow: false }); F.pxs(SK[2], X(15.4), Y(20.4), X(16.4), Y(20.4), X(17.4), Y(20.4), X(16.4), Y(21.4)); }
  if(o.kamera){ F.part(); F.rect(Math.round(X(16) - 2), Math.round(Y(26)), 6, 4, r5(0x3a3640), { l: 0.2 }); F.ell(X(16) + 1, Y(27.8), 1.3, 1.3, STEEL); }
  // håret bakom
  if(o.harstil === 'lang'){ F.part(); F.ell(HX(13.6), HY(17), HT(4.6), HT(7.4), HR, { f: strimma(0.4, 2, 2, true), dl: -0.1 }); }
  if(o.harstil === 'knut'){ F.part(); F.ell(HX(8.8), HY(11.4), HT(3), HT(3), HR, { f: strimma(0.35, 2, 2) }); }
  if(o.harstil === 'tofs'){ F.part(); F.kedja([[HX(10), HY(9), HT(2.4)], [HX(6.6), HY(12), HT(2.4)], [HX(6.4), HY(18), HT(1)]], HR, { f: strimma(0.35, 5, 2, true) }); }
  // huvudet
  F.part(); F.ell(HX(16), HY(13), HT(6), HT(6), SK); F.ell(HX(17), HY(16), HT(4.6), HT(3.2), SK, { dl: 0.02 });
  F.px(HX(22.6), HY(15), SK[1]); F.px(HX(22.6), HY(16), SK[3]);
  const har = o.harstil && o.harstil !== 'skalle';
  if(har){ const L = o.harstil === 'lock';
    F.part(); F.clip = (x, y) => { const hx = (x - HX(16)) * dir / HT(1), yy = (y - HY(13)) / HT(1); return yy < (hx < -2.4 ? (hx < -4.4 ? 4 : 2.4) : hx < 0 ? -1.4 : -2.8 + (Math.floor(hx) % 2 ? 0.9 : 0)); };
    F.ell(HX(15.4), HY(12.2), HT(6.8), HT(6.6), HR, { f: L ? (x, y) => (((x >> 1) + (y >> 1)) % 2 ? 0.25 : -0.2) : strimma(0.4, 2, 3, true) }); F.clip = null;
    if(L) for(const [a, b] of [[9.4, 11], [11, 7.4], [14.6, 5.8], [18.6, 6.6], [21, 9]]){ F.part({ shadow: false }); F.ell(HX(a), HY(b), HT(2.2), HT(2.2), HR); } }
  F.part({ line: false, shadow: false }); F.ell(HX(13), HY(15), HT(1.1), HT(1.5), SK, { dl: -0.12 }); F.px(HX(13), HY(15), SK[3]);
  const ey = Math.round(HY(13.6)), e1 = Math.round(HX(17.4)), e2 = Math.round(HX(20.8));
  F.pxs(VIT, e1 - dir, ey, e1 - dir, ey + 1); F.pxs(o.oga || 0x2a2030, e1, ey, e1, ey + 1, e2, ey, e2, ey + 1); F.pxs(HR[HR.length - 2], e1 - dir, ey - 2, e1, ey - 2, e2, ey - 2);
  F.px(HX(15.4), HY(17.2), 0xe48a7a); F.px(HX(16.2), HY(17.2), 0xe48a7a);
  if(o.skagg){ F.part({ shadow: false }); F.clip = (x, y) => y > HY(16.4); F.ell(HX(17.4), HY(17.4), HT(5), HT(3.8), o.skagg, { f: strimma(0.35, 4, 2, true) }); F.clip = null; F.pxs(0x8a4038, HX(19), HY(18), HX(20), HY(18)); }
  else if(o.mun === 'o') F.pxs(0x7a2c2c, HX(19), HY(18), HX(20), HY(18), HX(19), HY(18) + 1, HX(20), HY(18) + 1);
  else F.pxs(SK[3], HX(18), HY(18), HX(19), HY(18.4), HX(20), HY(18));
  if(o.glas){ const G2 = GOLD[3]; F.pxs(G2, e1 - dir * 2, ey, e1 - dir, ey - 1, e1, ey - 1, e1 + dir, ey, e2, ey - 1, e2 + dir, ey, e1 - dir * 3, ey, e1 + dir * 2, ey, e1 - dir, ey + 2, e1, ey + 2, e2, ey + 2, e1 - dir * 2, ey + 1, e1 + dir, ey + 1, e2 + dir, ey + 1); F.px(e2 - dir, ey + 1, 0xd8f0f4); }
  const HF = o.hattf || r5(0x3c5a8a);
  if(o.hatt === 'halm'){ const ST = r6(0xdcb468, { mid: 1, cool: 20 });
    F.part(); F.ell(HX(16), HY(9), 10.6, 2.6, ST, { flat: 0.4, f: strimma(0.28, 4, 2) }); F.part(); F.clip = (x, y) => y <= HY(8.6); F.ell(HX(15.8), HY(8.4), 6, 5.6, ST, { f: strimma(0.25, 5, 2) }); F.clip = null;
    F.part({ line: false, shadow: false }); for(let x = -5; x <= 5; x++){ F.px(HX(16) + x, HY(7), x < 0 ? 0xa83c40 : 0x7c2830); F.px(HX(16) + x, HY(8), x < 0 ? 0x8c3038 : 0x5a1c26); } }
  if(o.hatt === 'keps'){ F.part(); F.clip = (x, y) => y <= HY(9.4); F.ell(HX(15.6), HY(9.6), HT(6.7), HT(5.6), HF); F.clip = null; F.part(); F.cap(HX(18), HY(9.4), HX(24.6), HY(10.2), HT(1.2), HT(0.8), HF, { dl: 0.1 }); F.px(HX(16), HY(4.4), GUL[1]); }
  if(o.hatt === 'basker'){ F.part(); F.ell(HX(14.6), HY(8), HT(7.6), HT(3.6), HF, { rot: -0.12 * dir }); F.px(HX(14), HY(4), HF[3]); }
  if(o.hatt === 'dino'){ const DG = r6(0x5c9a48, { cool: 200 });
    F.part(); F.clip = (x, y) => (x - HX(16)) * dir < -1.4 * s || y <= HY(10); F.ell(HX(15.2), HY(12.4), HT(7.4), HT(7.4), DG, { f: brus(0.14, 5, 2, 2) }); F.clip = null;
    F.part(); F.ell(HX(20.6), HY(8.4), HT(3.8), HT(2.4), DG, { dl: 0.1 }); F.pxs(VIT, HX(18), HY(10.6), HX(20), HY(10.8), HX(22), HY(10.6)); F.px(HX(17.6), HY(6), VIT); F.px(HX(18.4), HY(6), K); F.px(HX(23.4), HY(7.4), DG[4]);
    for(const [a, b, d] of [[13, 4, 0], [9.6, 6.6, 1], [7.6, 11, 1.6], [8.4, 16, 2]]){ F.part({ shadow: false }); F.poly([[HX(a - 1.4), HY(b + 2)], [HX(a + 2), HY(b + 1 - d * 0.4)], [HX(a - 1.4 - d), HY(b - 2.4 + d)]], r5(0xe8a83a, { mid: 1 }), { l: 0.35, bev: 0.2 }); } }
  // hitre armen
  const axel = [X(20.4), Y(23), T(2.5)];
  F.part();
  if(o.arm === 'pensel'){ F.kedja([axel, [X(22.6), Y(27.4), T(2)], [X(25.6), Y(24.6), T(1.7)]], TP); F.part(); F.cap(X(25.4), Y(27), X(28.2), Y(17.4), 0.8, 0.8, r5(0xb8603a)); F.cap(X(28.2), Y(17.6), X(28.6), Y(15.6), 1.4, 1.5, GOLD); F.part(); F.poly(P([[27, 15.4], [30.6, 15.4], [31, 11.4], [29.4, 9.6], [27.2, 11.4]]), r5(0xe8d2a0, { mid: 1 }), { l: 0.4, bev: 0.3, f: strimma(0.4, 3, 2, true) }); F.part(); F.ell(X(26.2), Y(23.6), T(1.8), T(1.7), SK); }
  else if(o.arm === 'peka'){ F.kedja([axel, [X(24.4), Y(21), T(2)], [X(27.4), Y(17.4), T(1.7)]], TP); F.part({ shadow: false }); F.ell(X(28.4), Y(16), T(1.7), T(1.7), SK); F.cap(X(28.8), Y(15.4), X(30.4), Y(13), T(0.8), T(0.6), SK, { dl: 0.2 }); }
  // Ruths verktyg i gropen: varje verktyg har två lägen (0 = lyft, 1 = i marken)
  else if(o.arm === 'spade0'){ F.part(); F.cap(X(21), Y(33), X(29), Y(17), 0.9, 0.9, WOOD); F.part(); F.poly(P([[27, 17], [30, 18.4], [31, 13], [28.6, 10], [26, 12.6]]), STEEL, { l: 0.35, bev: 0.4 }); F.part(); F.kedja([axel, [X(24.4), Y(26), T(2)], [X(25.4), Y(23.6), T(1.7)]], TP); F.part({ shadow: false }); F.ell(X(25.6), Y(23), T(1.8), T(1.7), SK); }
  else if(o.arm === 'spade1'){ F.part(); F.cap(X(23), Y(20), X(28), Y(36), 0.9, 0.9, WOOD); F.part(); F.poly(P([[26.4, 35], [30, 34], [31, 39], [29.4, 42], [27, 40.4]]), STEEL, { l: 0.35, bev: 0.4 }); F.part(); F.kedja([axel, [X(23), Y(27.4), T(2)], [X(25), Y(28), T(1.7)]], TP); F.part({ shadow: false }); F.ell(X(25.6), Y(28), T(1.8), T(1.7), SK); }
  else if(o.arm === 'hacka0'){ F.part(); F.cap(X(23.4), Y(20), X(27), Y(4), 0.9, 0.9, WOOD); F.part(); F.kedja([[X(20.4), Y(4.6), 0.6], [X(24), Y(2.6), 1.2], [X(27.4), Y(3), 1.4], [X(31), Y(6.6), 0.6]], STEEL); F.part(); F.kedja([axel, [X(24.6), Y(20.6), T(2)], [X(24.6), Y(16.4), T(1.7)]], TP); F.part({ shadow: false }); F.ell(X(24.6), Y(14.8), T(1.8), T(1.8), SK); }
  else if(o.arm === 'hacka1'){ F.part(); F.cap(X(20.6), Y(27), X(29), Y(36), 0.9, 0.9, WOOD); F.part(); F.kedja([[X(31), Y(30.6), 0.6], [X(30.6), Y(34), 1.2], [X(28.4), Y(37.6), 1.4], [X(24.6), Y(41), 0.6]], STEEL); F.part(); F.kedja([axel, [X(23), Y(27), T(2)], [X(24.4), Y(29.6), T(1.7)]], TP); F.part({ shadow: false }); F.ell(X(24.8), Y(31), T(1.8), T(1.7), SK); }
  else if(o.arm === 'pensel0' || o.arm === 'pensel1'){ const k = o.arm === 'pensel1' ? 1 : 0, px = 25 - k * 2, tx = 30 - k * 5; F.part(); F.cap(X(px), Y(29), X((px + tx) / 2), Y(33), 0.8, 0.8, r5(0xb8603a)); F.part(); F.poly(P([[(px + tx) / 2 - 1.6, 33], [(px + tx) / 2 + 1.8, 33], [tx + 2, 38], [tx - 2.4, 38.6]]), r5(0xe8d2a0, { mid: 1 }), { l: 0.4, bev: 0.3, f: strimma(0.4, 3, 2, true) }); F.part(); F.kedja([axel, [X(23), Y(26.4), T(2)], [X(px), Y(28), T(1.7)]], TP); F.part({ shadow: false }); F.ell(X(px + 0.4), Y(28.8), T(1.8), T(1.7), SK); }
  else if(o.arm === 'sond0' || o.arm === 'sond1'){ const k = o.arm === 'sond1' ? 1 : 0; F.part(); F.cap(X(24), Y(24 + k), X(28), Y(38 + k), 0.9, 0.9, STEEL); F.part(); F.ell(X(28), Y(39.6 + k), 3.8, 1.8, GOLD); F.part(); F.kedja([axel, [X(23), Y(26), T(2)], [X(24.6), Y(26 + k), T(1.7)]], TP); F.part({ shadow: false }); F.ell(X(25), Y(26.4 + k), T(1.8), T(1.7), SK); }
  else if(o.arm === 'upp'){ F.kedja([axel, [X(24), Y(18.6), T(2)], [X(24.6), Y(12.6), T(1.7)]], TP); F.part({ shadow: false }); F.ell(X(24.8), Y(10.6), T(1.8), T(1.9), SK); F.pxs(SK[0], X(24), Y(8), X(26), Y(8.4)); }
  else { F.kedja([axel, [X(21.6 + st * 1.6), Y(27.4), T(2.1)], [X(21.6 + st * 2.6), Y(30), T(1.7)]], TP); F.part({ shadow: false }); F.ell(X(21.8 + st * 2.8), Y(31.6), T(1.6), T(1.7), SK); }
  return F.bake().canvas();
}
export const figur = (c, im, fx, fy) => { skugga(c, fx, fy - 1, 9, 2); put(c, im, fx - 16, fy - 44); };
export const RUTH = (arm, flip, steg) => person({ steg, hud: SKIN, har: r5(0xd0ccd4, { mid: 1, cool: 250 }), harstil: 'knut', topp: r5(0xe2d6bc, { mid: 1, cool: 280 }), vast: r6(0x6e7a46, { cool: 230 }),
  byxa: r5(0x9a8058), hatt: 'halm', glas: true, arm, flip, vaska: arm === 'pensel' ? r5(0x8a5a34) : null, halsduk: r5(0xb84840) });
// besökarna: gång åt höger och vänster (fyra steg), och titta
export const BESOKARE = [
  { hud: SKIN2, har: r5(0x2a2026), harstil: 'kort', topp: r5(0xd8a838, { mid: 1 }), byxa: r5(0x4e5a7a), kamera: true },
  { hud: SKIN, har: r5(0xc85a2a), harstil: 'lang', topp: r5(0x8a62ac), kjol: r5(0x4a3a68), sko: r5(0x8c3038) },
  { hud: SKIN3, har: r5(0x3a2a30), harstil: 'lock', topp: r5(0x3e8c80), byxa: r5(0xa89468), vaska: r5(0xb8603a) },
  { hud: SKIN, har: r5(0x8a5a30), harstil: 'kort', topp: r5(0x4c78c0), byxa: r5(0x4e4a5a), hatt: 'dino', kort: true, barn: true },
  { hud: SKIN, har: r5(0xe8c468, { mid: 1 }), harstil: 'tofs', topp: r5(0xc84c48), byxa: r5(0x3a4a6a), rand: 0.5 },
  { hud: SKIN2, har: r5(0x3a2a22), harstil: 'tofs', topp: r5(0x74a850), kjol: r5(0xe08838), kort: true, barn: true },
  { hud: SKIN, har: VITT, harstil: 'kort', topp: r5(0x5a6474), byxa: r5(0x6a4a38), hatt: 'keps', hattf: r5(0x6a5a48), skagg: VITT },
  { hud: SKIN3, har: r5(0x221a1e), harstil: 'knut', topp: r5(0xe0d4b8, { mid: 1, cool: 280 }), kjol: r5(0x2e6a7a), hatt: 'basker', hattf: r5(0xb03c48), glas: true },
].map(o => ({
  h: [-1, 0, 1, 0].map(steg => person({ ...o, steg })), v: [-1, 0, 1, 0].map(steg => person({ ...o, steg, flip: true })),
  titta: person({ ...o, arm: o.barn ? 'upp' : 'peka', mun: 'o' }), sta: person({ ...o }),
}));
void WOOD;
// Ruths porträtt (34×40) i rutan om påminnelser
export const RUTH_BILD = (() => { const F = Form(34, 40), HR = r5(0xd0ccd4, { mid: 1, cool: 250 }), ST = r6(0xdcb468, { mid: 1, cool: 20 });
  F.part({ line: false }); F.rect(0, 0, 34, 40, r5(0x3e7a74), { l: 0.1, bev: 0.3 });
  F.part(); F.ell(17, 41, 15, 11, r5(0xe2d6bc, { mid: 1, cool: 280 })); F.part(); F.ell(9, 41, 8, 9, r6(0x6e7a46, { cool: 230 })); F.ell(26, 41, 8, 9, r6(0x6e7a46, { cool: 230 })); F.part(); F.ell(17, 31, 7, 3, r5(0xb84840)); F.cap(19, 32, 21, 38, 1.8, 1.2, r5(0xb84840));
  F.part(); F.ell(6.4, 17, 4, 4, HR, { f: strimma(0.35, 2, 3) }); F.part(); F.ell(16.6, 19, 9, 9, SKIN); F.ell(18, 23.4, 7, 5.6, SKIN); F.part(); F.clip = (x, y) => y < 17 && x < 13 || y < 14; F.ell(16, 18, 10, 9.6, HR, { f: strimma(0.4, 2, 3, true) }); F.clip = null;
  F.part({ line: false, shadow: false }); F.ell(11, 21, 1.6, 2.4, SKIN, { dl: -0.15 }); for(const x of [16, 22]){ F.pxs(VIT, x - 1, 19, x - 1, 20, x + 1, 19, x + 1, 20); F.pxs(0x3a5a78, x, 19, x, 20); F.px(x, 18, 0x2a2030); F.px(x - 1, 18, 0x2a2030); F.pxs(GOLD[3], x - 2, 17, x - 1, 17, x, 17, x + 1, 17, x + 2, 18, x + 2, 19, x + 2, 20, x + 1, 21, x, 21, x - 1, 21, x - 2, 20, x - 2, 19, x - 2, 18); F.pxs(HR[3], x - 1, 15, x, 15, x + 1, 15); } F.px(19, 19, GOLD[3]); F.px(13, 19, GOLD[3]);
  F.pxs(SKIN[3], 20, 22, 21, 23, 20, 23); F.pxs(0xa84c48, 17, 26, 18, 27, 19, 27, 20, 27, 21, 26); F.pxs(0xe8948a, 13, 24, 14, 24, 23, 24, 24, 24);
  F.part(); F.ell(17, 11.6, 16, 4, ST, { flat: 0.4, f: strimma(0.28, 4, 3) }); F.part(); F.clip = (x, y) => y < 11.4; F.ell(16.6, 11, 9.4, 9, ST, { f: strimma(0.25, 5, 3) }); F.clip = null; F.part({ line: false, shadow: false }); F.rect(8, 8, 18, 3, r5(0x9c343c), { l: 0.2, bev: 0.2 });
  const P = F.bake({ outline: false }); P.ram(0, 0, 34, 40, 0x4a2e20); P.ram(1, 1, 32, 38, 0xd8a030); return P.canvas(); })();
