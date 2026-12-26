// Det som rör sig: grävplatsens himmel, vatten, väder och djur, Ruth med sina verktyg, jeepen på resan mellan gropen och
// museet, och det nya i museet när man bygger ut (kassan, museiguiden och den gyllene T-rexen).
import { strimma, brus } from './form.js';
import { A, W, r5, r6, K, VIT, SKIN2, STEEL, GOLD, WOOD, DARKW, LEATHER, GUL, spr, put, fill, skugga } from './bas.js';
import { person, RUTH } from './figurer.js';
import { landskap, levande, LH, E, U } from './landskap.js';
import { TEMA } from './mark.js';

// ---------- grävplatsens liv ----------
const h = A.hash, B = W + 2 * E, varv = (v, n) => ((v % n) + n) % n;
const FAGEL = { kust: 0x5a6478, glaciar: 0x5a6478, oken: 0x4a2c30, trask: 0x3a4a40, havet: 0xf8f4ec };
// himlen, molnen, vattnet och berget. (0, 0) = spelets övre vänstra hörn på en telefon utan extra plats
export function ritaHimmel(c, id, tid){
  const L = levande(id); put(c, L.him, -E, -U);
  for(const [i, m] of L.moln.entries()){
    if(id === 'vulkan'){ put(c, m.im, m.x + Math.round(Math.sin(tid * 0.35 + i * 0.8) * (1 + i * 0.5)), m.y - Math.round((Math.sin(tid * 0.5 + i) + 1) * (0.6 + i * 0.2))); continue; }
    put(c, m.im, Math.round(varv(m.x + tid * (1 + m.s * 1.6) + E + 70, B + 140) - E - 70), m.y); }
  if(id === 'trask'){ for(let i = 0; i < 3; i++){ const y = 96 + i * 13, x = Math.round(Math.sin(tid * 0.12 + i * 2) * 26); for(let k = 0; k < 6; k++) fill(c, -E + varv(x + k * 62 + i * 21, B + 40) - 20, y + (k % 3), 34 + (k * 7) % 20, 1, 'rgba(240,248,228,0.3)'); } }
  if(id === 'moln'){ const t = varv(tid, 24); if(t < 17) for(const [i, dy] of [[0, 0], [1, 14]]){ const x = Math.round(-E - 20 + t * 21 - i * 26), y = Math.round(62 + dy + Math.sin(t * 0.7 + i) * 7), u = [2, 1, 0, -1, 0, 1][Math.floor(tid * 4 + i * 2) % 6], F = 0x54508c; fill(c, x - 1, y, 5, 2, F); fill(c, x + 4, y - 1, 4, 1, F); fill(c, x + 1, y - 2, 3, 1, F); for(let k = 1; k < 9; k++){ const v = Math.round(u * k * 0.5 - (k > 5 ? (k - 5) * 0.6 : 0)); fill(c, x + 1 - k, y - v, 1, k < 5 ? 2 : 1, F); fill(c, x + 1 + k * 0.6, y - v - 1, 1, k < 5 ? 2 : 1, F); } } }
  put(c, L.fram, -E, 0);
  if(L.vatten) put(c, L.vatten.bilder[Math.floor(tid * 3.2) % 8], -E, L.vatten.y);
  if(L.glod){ const a = [0, 0.35, 0.7, 0.35][Math.floor(tid * 2.4) % 4]; if(a){ c.globalAlpha = a; put(c, L.glod, -E, 0); c.globalAlpha = 1; } }
  // fåglarna flyger förbi en stund, sedan är himlen tom
  const F = FAGEL[id]; if(F){ const t = varv(tid, 19) - 2; if(t > 0 && t < 13) for(let i = 0; i < 3; i++){ const x = Math.round(-E - 14 + t * 27 - i * 11), y = Math.round(70 + i * 5 + Math.sin(t * 1.1 + i) * 5), u = Math.floor(tid * (id === 'oken' ? 2 : 6) + i) % 2;
    fill(c, x, y, 2, 1, F); if(u){ fill(c, x - 2, y - 1, 2, 1, F); fill(c, x + 2, y - 1, 2, 1, F); fill(c, x - 3, y - 2, 1, 1, F); fill(c, x + 4, y - 2, 1, 1, F); } else { fill(c, x - 3, y, 3, 1, F); fill(c, x + 2, y, 3, 1, F); fill(c, x - 4, y + 1, 1, 1, F); fill(c, x + 5, y + 1, 1, 1, F); } } }
}
// vimpeln på tältets topp (tältet ligger på 168, 132)
export function ritaVimpel(c, tid){ for(let i = 0; i < 11; i++){ const b = Math.max(1, Math.round((1 - i / 11) * 6)), y = 133 + Math.round((6 - b) / 2 + Math.sin(tid * 7 - i * 0.75) * i * 0.16); fill(c, 202 + i, y, 1, b, i % 4 === 3 ? 0xa03238 : 0xc8443a); fill(c, 202 + i, y, 1, 1, 0xe8705a); if(b > 2) fill(c, 202 + i, y + b - 1, 1, 1, 0x7c2830); } }
// vädret framför allt: snö, glöd, eldflugor eller damm
export function ritaVader(c, id, tid){
  if(id === 'glaciar') for(let i = 0; i < 34; i++){ const v = 13 + h(i, 1, 7) * 14, y = Math.round(varv(h(i, 2, 7) * 500 + tid * v, 400) - 60), x = Math.round(varv(h(i, 3, 7) * B + Math.sin(tid * 0.8 + i) * 7 - tid * 5, B) - E), s = i % 4 === 0 ? 2 : 1; fill(c, x, y, s, s, y > 180 ? 'rgba(255,255,255,0.7)' : 0xffffff); }
  else if(id === 'vulkan') for(let i = 0; i < 16; i++){ const t = varv(h(i, 1, 8) * 9 + tid * (0.6 + h(i, 4, 8) * 0.5), 9) / 9, x = Math.round(h(i, 2, 8) * B - E + Math.sin(tid * 1.3 + i) * 6), y = Math.round(180 - t * 150); if(t < 0.92) fill(c, x, y, 1, i % 3 ? 1 : 2, t > 0.6 ? 0xd84a30 : i % 2 ? 0xffc860 : 0xf88a3c); }
  else if(id === 'trask') for(let i = 0; i < 9; i++){ const a = Math.sin(tid * 1.7 + i * 2.3); if(a < 0.1) continue; const x = Math.round(h(i, 1, 9) * (B - 20) - E + 10 + Math.sin(tid * 0.6 + i) * 9), y = Math.round(112 + h(i, 2, 9) * 66 + Math.cos(tid * 0.8 + i * 1.4) * 5); fill(c, x, y, 1, 1, 0xf8ffb0); if(a > 0.6){ for(const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) fill(c, x + p, y + q, 1, 1, 'rgba(210,240,110,0.55)'); } }
  // en krabba som springer i sidled, stannar och springer vidare
  else if(id === 'havet'){ const t = varv(tid, 21) - 4; if(t > 0 && t < 14){ const s = Math.floor(t / 2), g = t / 2 - s, gar = g < 0.6, x = Math.round(-E - 12 + (s + Math.min(1, g / 0.6)) * 46), b = gar ? Math.floor(t * 12) % 2 : 0; skugga(c, x + 6, 181, 6, 1, 0.24); put(c, KRABBA[gar ? b : 2 + Math.floor(t * 4) % 2], x, 171); } }
  else if(id === 'moln'){ for(let i = 0; i < 4; i++){ const y = 104 + i * 19, x = Math.round(varv(i * 97 + tid * (5 + i * 2), B + 120) - E - 90); fill(c, x, y, 58 - i * 6, 1, 'rgba(255,250,255,0.42)'); fill(c, x + 9, y + 1, 64 - i * 7, 2, 'rgba(255,250,255,0.3)'); fill(c, x + 20, y + 3, 34, 1, 'rgba(255,250,255,0.42)'); }
    const t = varv(tid, 13); if(t < 9){ const x = Math.round(20 + t * 13 + Math.sin(t * 2.2) * 9), y = Math.round(56 + t * 14), k = Math.sin(t * 2.2) > 0 ? 1 : -1; for(let i = 0; i < 6; i++) fill(c, x + i * k, y - Math.floor(i / 2), 1, i > 0 && i < 5 ? 2 : 1, i < 2 ? 0xb89c7c : 0xfff8ec); } }
  else if(id === 'oken'){ const t = varv(tid, 16) - 5; if(t > 0 && t < 8){ const x = Math.round(-E - 10 + t * 44), y = 173 - Math.round(Math.abs(Math.sin(t * 4)) * 7), r = Math.floor(t * 8) % 4; skugga(c, x + 5, 181, 5, 1, 0.24); put(c, buske[r], x, y - 4); } }
}
const KRABBA = [0, 1, 2, 3].map(r => spr(14, 11, F => { const R = r5(0xe0603c, { cool: 340 }), b = r === 1 ? 1 : 0, kl = r === 3 ? 1 : 0; for(const [x, d] of [[2, b], [4, 1 - b], [9, b], [11, 1 - b]]){ F.part({ shadow: false }); F.cap(x < 7 ? 4 : 9, 6, x, 9 - d * 0.6, 0.6, 0.4, R, { dl: -0.2 }); } F.part(); F.ell(6.5, 6, 4.2, 2.6, R); for(const [x, k] of [[1.6, -1], [11.4, 1]]){ F.part({ shadow: false }); F.ell(x, 3 - kl + (k > 0 ? kl * 2 : 0), 1.6, 1.8, R, { dl: 0.1 }); } F.px(5, 3, K); F.px(8, 3, K); F.pxs(0xffc8a0, 5, 5, 6, 4); }));
const buske = [0, 1, 2, 3].map(r => spr(12, 12, F => { const R = r5(0xb08a50); F.part({ shadow: false }); for(let i = 0; i < 7; i++){ const a = i * 0.9 + r * 0.8; F.kedja([[6 + Math.cos(a) * 4.6, 6 + Math.sin(a) * 4.6, 0.5], [6 + Math.cos(a + 1.9) * 2, 6 + Math.sin(a + 1.9) * 2, 0.5], [6 + Math.cos(a + 3) * 4.4, 6 + Math.sin(a + 3) * 4.4, 0.5]], R, { dl: i % 2 ? -0.25 : 0.1 }); } }));

// ---------- Ruth med verktygen ----------
const RG = new Map();
export function ruthBild(arm, flip, steg = 0){ const k = arm + (flip ? 1 : 0) + steg; let im = RG.get(k); if(!im){ im = RUTH(arm, !!flip, steg); RG.set(k, im); } return im; }

// ---------- resan ----------
const hjul = r => spr(13, 13, F => { F.part(); F.ell(6, 6, 5.6, 5.6, r5(0x3a3438)); F.part({ shadow: false }); F.ell(6, 6, 3, 3, r5(0xc8b890, { mid: 1 })); const a = r * Math.PI / 4; for(const q of [0, Math.PI / 2]) F.pxs(0x5a4a38, Math.round(6 + Math.cos(a + q) * 2), Math.round(6 + Math.sin(a + q) * 2), Math.round(6 - Math.cos(a + q) * 2), Math.round(6 - Math.sin(a + q) * 2)); });
const HJUL = [0, 1, 2, 3].map(hjul);
// jeepen ser åt höger, 78×46, flaket till vänster
const JEEP = spr(78, 46, F => { const G = r6(0xb8bc7c, { mid: 2, cool: 210 }), M = r6(0x6e7a46, { cool: 230 });
  F.part(); F.poly([[2, 21], [34, 21], [34, 36], [2, 36]], M, { l: 0.15, bev: 0.35, f: (x, y) => (y === 26 || y === 31 ? -0.35 : 0) });          // flaket
  F.part(); F.poly([[34, 20], [58, 20], [74, 23], [76, 36], [34, 36]], G, { l: 0.3, bev: 0.35 });                                              // huven
  F.part(); F.poly([[36, 5], [54, 5], [60, 20], [36, 20]], G, { l: 0.4, bev: 0.3 }); F.part({ shadow: false }); F.poly([[40, 8], [52, 8], [56, 19], [40, 19]], r5(0x9cd0dc, { mid: 1 }), { l: 0.35, bev: 0 });
  F.part(); F.ell(47, 13.6, 3, 3.2, r5(0xf0c49a, { mid: 1, cool: 330 })); F.part(); F.ell(46.6, 11, 5, 1.3, r5(0xdcb468, { mid: 1 }), { flat: 0.4 }); F.ell(46.4, 9.6, 2.8, 1.8, r5(0xdcb468, { mid: 1 }));    // Ruth vid ratten
  F.part(); F.rect(33, 3, 25, 3, M, { l: 0.4 }); F.part(); F.rect(2, 35, 74, 3, r5(0x4a4440), { l: 0.1 }); F.part({ shadow: false }); F.ell(73.6, 27, 2, 2.4, r5(0xfff0a0, { mid: 1 }), { dl: 0.3 });
  F.pxs(GUL[1], 44, 28, 45, 28, 46, 28, 47, 28, 43, 29, 48, 29, 44, 30, 45, 30, 46, 30, 47, 30); });
const SPEGEL = new Map();
function speglad(id){ let s = SPEGEL.get(id); if(s) return s; const im = landskap(id).canvas(); s = document.createElement('canvas'); s.width = W * 2; s.height = LH; const g = s.getContext('2d'); g.drawImage(im, 0, 0); g.save(); g.translate(W * 2, 0); g.scale(-1, 1); g.drawImage(im, 0, 0); g.restore(); SPEGEL.set(id, s); return s; }
// k = 0..1, hem = jeepen kör åt vänster. last = bilder av benen på flaket. Ritas över hela skärmen (cw × ch)
export function ritaResa(c, cw, ch, id, k, hem, last){
  const v = Math.round(ch * 0.6), dir = hem ? -1 : 1, t = k * 230, bild = speglad(id), TM = TEMA[id], M = r5(TM.mark), ST = TM.jord;
  fill(c, 0, 0, cw, ch, A.css(landskap(id).get(0, 0)));
  const x0 = -varv(Math.round(dir * t * 0.35) + 60, W * 2); for(let x = x0; x < cw; x += W * 2) put(c, bild, x, v - LH + 6);
  fill(c, 0, v, cw, ch - v, M[2]); fill(c, 0, v, cw, 1, M[0]);
  for(let i = 0; i < 90; i++){ const y = v + 3 + Math.floor(h(i, 2, 3) * (ch - v)), fart = 0.7 + (y - v) / 90, x = Math.round(varv(h(i, 1, 3) * (cw + 40) - dir * t * fart, cw + 40) - 20); fill(c, x, y, 5 + (i % 4) * 2, 1, i % 2 ? M[1] : M[3]); }
  fill(c, 0, v + 26, cw, 20, ST[3]); fill(c, 0, v + 26, cw, 1, ST[1]); fill(c, 0, v + 45, cw, 1, ST[4]);
  for(let i = 0; i < 12; i++) fill(c, varv(i * 47 - dir * t * 1.15, cw + 60) - 30, v + 31 + (i % 3) * 5, 9, 1, i % 2 ? ST[2] : ST[4]);
  const e = k < 0.5 ? 0.5 - 2 * (0.5 - k) * (0.5 - k) : 0.5 + 2 * (k - 0.5) * (k - 0.5), xx = Math.round(-84 + (cw + 90) * (k * 0.7 + e * 0.3)), g = Math.floor(k * 22) % 2, y = v + 2 - g;
  c.save(); if(hem){ c.translate(cw, 0); c.scale(-1, 1); }
  skugga(c, xx + 38, v + 41, 36, 3, 0.34);
  last.slice(0, 3).forEach((im, i) => put(c, im, xx + 1 + i * 9, y + 23 - im.height + (i % 2) * 3));
  put(c, JEEP, xx, y); for(const q of [10, 55]) put(c, HJUL[Math.floor(k * 34) % 4], xx + q, v + 29);
  for(let i = 0; i < 7; i++){ const a = varv(k * 6 + i * 0.37, 1); fill(c, xx - 2 - a * 30, v + 38 - a * 10 - (i % 3) * 2, a < 0.4 ? 3 : 2, a < 0.4 ? 3 : 2, a > 0.75 ? ST[1] : ST[0]); }
  c.restore();
}

// ---------- museet växer ----------
// kassaapparaten på disken, en ny för varje steg: 26×22
export const KASSOR = [null,
  spr(26, 22, F => { F.part(); F.rect(2, 10, 22, 11, WOOD, { l: 0.3, f: strimma(0.25, 3, 4) }); F.part(); F.rect(4, 3, 18, 8, GOLD, { l: 0.2 }); F.part({ shadow: false }); F.rect(7, 4, 12, 4, r5(0x2a3a3a), { l: 0, bev: 0.3 }); F.pxs(0x9cf0a0, 9, 6, 10, 6, 12, 6, 13, 6, 15, 6); F.pxs(VIT, 6, 14, 9, 14, 12, 14, 15, 14, 18, 14, 7, 17, 10, 17, 13, 17, 16, 17); }),
  spr(26, 22, F => { F.part(); F.rect(1, 9, 24, 12, STEEL, { l: 0.3 }); F.part(); F.poly([[4, 9], [6, 1], [20, 1], [22, 9]], r6(0xa83440, { cool: 320 }), { l: 0.35, bev: 0.4 }); F.part({ shadow: false }); F.rect(8, 2, 10, 5, r5(0x2a3a3a), { l: 0, bev: 0.3 }); F.pxs(0x9cf0a0, 9, 4, 11, 4, 12, 4, 14, 4, 16, 4); F.part({ shadow: false }); F.rect(3, 16, 20, 4, GOLD, { l: 0.2 }); F.pxs(VIT, 5, 12, 8, 12, 11, 12, 14, 12, 17, 12, 20, 12); }),
  spr(26, 22, F => { F.part(); F.rect(1, 1, 24, 20, GOLD, { l: 0.2, bev: 0.45 }); F.part(); F.rect(4, 4, 18, 14, r5(0x4a5a6c), { l: 0.2 }); F.part(); F.ell(13, 11, 4.4, 4.4, GOLD); F.part({ shadow: false }); F.ell(13, 11, 2, 2, DARKW); F.pxs(GUL[0], 13, 6, 13, 16, 8, 11, 18, 11, 3, 2, 4, 2); }),
];
export const kassaSteg = n => n >= 10 ? 3 : n >= 4 ? 2 : n >= 1 ? 1 : 0;
export const GUIDER = [{ hud: SKIN2, har: r5(0x2a2026), harstil: 'kort' }, { hud: r5(0xf0c49a, { mid: 1, cool: 330 }), har: r5(0xc85a2a), harstil: 'tofs' }].map(o => { const u = { ...o, topp: r5(0xa83440, { cool: 320 }), byxa: r5(0x2e3a5a), hatt: 'keps', hattf: r5(0xa83440, { cool: 320 }) };
  return { sta: person({ ...u, arm: 'peka' }), sta2: person(u), ga: [-1, 0, 1, 0].map(steg => person({ ...u, steg })) }; });
export const guideAntal = n => n >= 8 ? 2 : n >= 1 ? 1 : 0;
// den gyllene T-rexen i entrén (Hela Bonevale), 40×34 med marmorfot
export const GULDREX = spr(42, 36, F => { const G = r6(0xe8b83c, { mid: 1, cool: 24, warm: 56 });
  F.part(); F.rect(7, 30, 28, 5, r6(0xb8b0a8, { mid: 2, cool: 260 }), { l: 0.35, bev: 0.35 });
  F.part(); F.kedja([[17, 17, 3.6], [10, 18, 2.4], [4, 15, 1.4], [1, 11, 0.6]], G); F.part(); F.cap(20, 20, 17, 25, 2.6, 1.8, G, { dl: -0.3 }); F.cap(17, 25, 18.6, 29, 1.5, 1.2, G, { dl: -0.3 });
  F.part(); F.kedja([[17, 17, 4.4], [22, 15, 4.6], [26, 10, 3.2]], G); F.part(); F.cap(20, 20, 23.6, 24, 3, 2, G); F.cap(23.6, 24, 22, 29, 1.6, 1.3, G); F.rect(21, 28, 5, 2, G, { l: 0.2 }); F.rect(16, 28, 4, 2, G, { l: -0.2 });
  F.part(); F.poly([[24, 3], [30, 1.6], [38, 4], [39.4, 7.4], [32, 8.6], [25, 9]], G, { l: 0.42, bev: 0.4 }); F.part(); F.poly([[26, 9.4], [32, 9.4], [38, 8.8], [36.6, 11], [29, 12.6]], G, { l: 0.05, bev: 0.35 });
  F.pxs(VIT, 33, 8, 35, 8, 37, 8); F.pxs(K, 30, 4, 31, 4); F.part(); F.kedja([[25, 15, 1], [28.6, 16.4, 0.9], [29, 18.6, 0.6]], G); });
export const HAMMARE = spr(16, 16, F => { F.part(); F.cap(4, 14, 10, 5, 1, 1, WOOD); F.part(); F.poly([[6, 2], [12, 6], [10.4, 9], [4.4, 5]], STEEL, { l: 0.35, bev: 0.4 }); });
// en hand som pekar (guiden)
export const HAND = (() => { const m = ['..11......', '.1221.....', '.1221.....', '.1221.....', '.12211111.', '1122121221', '1222222221', '.122222221', '..12222221', '...1222221', '...111111.'], P = A.Pix(20, 22); m.forEach((r, j) => [...r].forEach((q, i) => { if(q !== '.') P.rect(i * 2, j * 2, 2, 2, q === '1' ? 0x2a1c1e : 0xfff0d8); })); return P.canvas(); })();
void LEATHER; void brus;
