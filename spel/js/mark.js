// Grävplatsen: jordlagren i gropen, stenarna, lägret och bakgrunden bakom.
import { brus, strimma } from './form.js';
import { A, W, H, FONT, r5, r6, K, VIT, BONE, STONE, GOLD, WOOD, DARKW, LEATHER, STEEL, CANVAS, NAT, GUL, SOIL, CLAY, DEEP, tone, vn, fbm, spr, put, fill, text, skugga } from './bas.js';
import { kaktus, vass, tuva, korall, bo, E } from './landskap.js';

export const RUTA = 24, GX = 9, GY = 186, N = 9;
// jord = översta lagret, lera = mitten, botten = där fynden ligger
export const TEMA = {
  kust: { mark: 0x6e9e48, jord: SOIL, lera: CLAY, botten: DEEP, sten: r6(0x9a9084, { cool: 265 }) },
  oken: { mark: 0xdca868, jord: r6(0xd09050, { cool: 320 }), lera: r6(0xb8583a, { cool: 325 }), botten: r6(0x7c4030, { cool: 300 }), sten: r6(0xa8806c, { cool: 290 }) },
  trask: { mark: 0x5a7a3e, jord: r6(0x7a6040, { cool: 285 }), lera: r6(0x7c8468, { cool: 230 }), botten: r6(0x443a34, { cool: 270 }), sten: r6(0x7e8478, { cool: 220 }) },
  // jord = snö, lera = is, botten = frusen mark
  glaciar: { mark: 0xdce8f2, jord: [0xffffff, 0xf0f7fb, 0xd8e8f4, 0xb4cce0, 0x8cacc8, 0x6484a8], lera: r6(0x8cc4e0, { mid: 2, cool: 235, warm: 190 }), botten: r6(0x64707c, { cool: 250 }), sten: r6(0x94b8d0, { mid: 2, cool: 235, warm: 190 }) },
  // jord = aska, lera = stelnad lava, botten = varm mörk mark
  vulkan: { mark: 0x6c5a60, jord: r6(0x8a767a, { cool: 290 }), lera: r6(0x9c4a3c, { cool: 330 }), botten: r6(0x4a3238, { cool: 300 }), sten: r6(0x5c505c, { cool: 280 }) },
  // jord = våt sand, lera = blålera, botten = mörk dy, sten = korallblock
  havet: { mark: 0xdcc094, jord: r6(0xd4b484, { mid: 2, cool: 250 }), lera: r6(0x6c98a0, { mid: 2, cool: 225 }), botten: r6(0x40586c, { cool: 240 }), sten: r6(0xc88488, { cool: 300 }) },
  // jord = bergsjord, lera = lila skiffer, botten = mörk skiffer
  moln: { mark: 0x7c9c68, jord: r6(0xa48c74, { cool: 290 }), lera: r6(0x9c90b8, { mid: 2, cool: 255 }), botten: r6(0x544c70, { cool: 250 }), sten: r6(0x8884a8, { cool: 250 }) },
};
// Lagren är målade som en enda sammanhängande yta: mönstret följer platsen i gropen och inte rutan.
const RUTOR = new Map();
export function ruta(m, k, r, t = 'kust'){
  const nyckel = t + m + (r * N + k); let im = RUTOR.get(nyckel); if(im) return im;
  const M = TEMA[t][m], S = TEMA[t].sten, P = A.Pix(RUTA, RUTA), ox = k * RUTA, oy = r * RUTA, fro = { jord: 51, lera: 61, botten: 71 }[m];
  const bas = m === 'jord' ? 0.3 : m === 'lera' ? 0.18 : -0.02;
  for(let y = 0; y < RUTA; y++) for(let x = 0; x < RUTA; x++){ const X = ox + x, Y = oy + y;
    let l = bas + (fbm(X, Y * 1.3, fro) - 0.5) * 0.5 + (vn(X, Y, 4, fro + 5) - 0.5) * 0.22;
    if(m === 'lera'){ const v = Y + vn(X, 0, 18, 9) * 8; l += v % 8 < 1 ? -0.3 : v % 8 < 2 ? 0.2 : 0; }        // leran är skiktad
    if(m === 'botten' && (X + Math.floor(vn(X, Y, 9, 3) * 9)) % 13 === 0 && vn(X, Y, 12, 8) > 0.5) l -= 0.3;      // fuktsprickor
    P.px(x, y, tone(M, l)); }
  // småsten, rötter och glimmer: få och samlade
  const h = i => A.hash(k * 13 + i, r * 7 + i * 3, fro);
  const kisel = (x, y, s) => { if(s){ P.rect(x, y, 3, 2, S[1]); P.px(x, y, S[0]); P.px(x + 1, y, S[0]); P.px(x + 3, y + 1, S[3]); P.rect(x, y + 2, 4, 1, M[4]); P.px(x + 2, y + 1, S[2]); } else { P.px(x, y, S[1]); P.px(x + 1, y, S[2]); P.px(x, y + 1, M[4]); P.px(x + 1, y + 1, M[4]); } };
  if(m === 'jord'){ for(let i = 0; i < 3; i++) if(h(i) < 0.6) kisel(3 + Math.floor(h(i + 10) * 16), 3 + Math.floor(h(i + 20) * 16), h(i + 30) < 0.35);
    if(h(5) < 0.22){ let x = 4 + Math.floor(h(6) * 12), y = 5 + Math.floor(h(7) * 10); for(let i = 0; i < 7; i++){ P.px(x, y, M[4]); P.px(x, y - 1, M[1]); x++; if(h(i + 40) < 0.4) y += h(i + 50) < 0.5 ? 1 : -1; } } }
  else if(m === 'lera'){ if(h(1) < 0.4) kisel(4 + Math.floor(h(2) * 14), 4 + Math.floor(h(3) * 14), false); }
  else for(let i = 0; i < 2; i++) if(h(i) < 0.5){ const x = 3 + Math.floor(h(i + 10) * 17), y = 3 + Math.floor(h(i + 20) * 17); P.px(x, y, M[0]); P.px(x + 1, y, M[1]); P.px(x, y + 1, M[4]); }
  // rutmarkering: bara i hörnen, så att ytan hänger ihop men rutorna syns
  const L = tone(M, bas + 0.62), D = tone(M, bas - 0.55);
  for(let i = 0; i < 4; i++){ for(const [x, y] of [[i, 0], [0, i]]) P.px(x, y, L); for(const [x, y] of [[23 - i, 23], [23, 23 - i]]) P.px(x, y, D); }
  for(let i = 6; i < 20; i += 4){ P.px(i, 23, D); P.px(23, i, D); }
  im = P.canvas(); RUTOR.set(nyckel, im); return im;
}
// skärningen som syns när grannen norrut ligger högre: skiktad jord med ojämn underkant (24×14)
const VAGGAR = new Map();
export function vagg(m, t = 'kust', k = 0){
  const n = t + m + (k % 4); let im = VAGGAR.get(n); if(im) return im;
  const P = A.Pix(RUTA, 15), M = TEMA[t][m] || TEMA[t].jord, S = TEMA[t].sten;
  for(let x = 0; x < RUTA; x++) for(let y = 0; y < 15; y++){ let l = -0.12 - y * 0.02 + (vn(x + k * 24, y * 2, 5, 11) - 0.5) * 0.4; if(y === 0) l = 0.65; else if((y + Math.floor(vn(x + k * 24, 1, 6, 5) * 3)) % 5 === 0) l -= 0.4; P.px(x, y, tone(M, l)); }
  for(let i = 0; i < 2; i++){ const x = 3 + Math.floor(A.hash(k, i, 5) * 17), y = 3 + i * 5; P.px(x, y, S[1]); P.px(x + 1, y, S[2]); P.px(x, y + 1, S[4]); P.px(x + 1, y + 1, S[4]); }
  im = P.canvas(); VAGGAR.set(n, im); return im;
}
// stenar: huggna block med plana ytor. v = variant, stor = kräver två slag (malmådra)
const STENAR = new Map();
export function stenbild(t, v, stor){
  const n = t + v + (stor ? 's' : ''); let im = STENAR.get(n); if(im) return im;
  const S = stor && t !== 'glaciar' && t !== 'vulkan' ? r6(0x8c8c9c, { cool: 250 }) : TEMA[t].sten, MO = r5(t === 'oken' ? 0xe0b070 : 0x7c9a4c), kall = t === 'glaciar', het = t === 'vulkan';
  im = spr(24, 22, F => {
    const f = [[[3, 12], [6, 5], [13, 3], [19, 6], [21, 13], [18, 19], [6, 19]], [[2, 13], [5, 7], [10, 6], [15, 3], [20, 9], [22, 15], [17, 19], [5, 19]], [[3, 14], [4, 8], [9, 3], [16, 4], [21, 11], [20, 18], [7, 19]]][v % 3];
    const top = [[[6, 6], [13, 4], [17, 7], [13, 11], [6, 11]], [[5, 8], [10, 7], [15, 4], [18, 8], [12, 12], [6, 12]], [[5, 8], [9, 4], [15, 5], [17, 9], [11, 12], [5, 12]]][v % 3];
    F.part(); F.poly(f, S, { l: -0.08, bev: 0.25, f: brus(0.22, 3 + v, 2, 2) });
    F.part({ line: false, shadow: false }); F.poly(top, S, { l: 0.52, bev: 0.25, f: brus(0.2, 6 + v, 2, 2) });
    F.part({ line: false, shadow: false }); F.poly([[top[3][0], top[3][1]], [top[4][0], top[4][1]], [12, 19], [18, 19], [21, 13]], S, { l: -0.38, bev: 0.1, f: brus(0.2, 8, 2, 2) });
    F.addLine(top[4][0], top[4][1], 9, 18, -0.4); F.pxs(VIT, 8, 6, 9, 5);
    if(het){ for(const [x, y] of [[10, 8], [11, 9], [11, 10], [12, 11], [12, 12], [11, 13], [12, 14], [13, 15], ...(stor ? [[14, 14], [15, 13], [16, 13], [9, 14], [8, 15]] : [])]) F.px(x, y, (x + y) % 3 ? 0xf88a3c : 0xffe890); }
    else if(kall){ F.pxs(0xffffff, 7, 7, 8, 7, 9, 6, 10, 6, 14, 5, 15, 5); if(stor) for(const [x, y] of [[9, 12], [10, 13], [10, 14], [11, 15], [15, 10], [15, 11], [16, 12]]) F.px(x, y, 0x5c90bc); }
    else if(stor){ for(const [x, y] of [[9, 14], [10, 13], [11, 14], [12, 13], [15, 11], [16, 12], [17, 11]]) F.px(x, y, (x + y) % 2 ? GUL[1] : GUL[2]); F.px(10, 13, GUL[0]); }
    else if(v % 3 !== 1 && t !== 'oken') for(const [x, y] of [[4, 12], [5, 11], [5, 13], [6, 12], [4, 14], [16, 5], [17, 6], [18, 7]]) F.px(x, y, MO[(x + y) % 3]);
    if(v % 3 === 9){ for(let a = 0; a < 9; a += 0.3){ const q = 0.4 + a * 0.32; F.px(11 + Math.cos(a) * q, 15 + Math.sin(a) * q * 0.8, a % 1 < 0.5 ? BONE[1] : S[4]); } }   // ett litet fossil i stenen
  }); STENAR.set(n, im); return im;
}
const pil = spr(12, 26, F => { F.part(); F.rect(4, 4, 4, 20, WOOD, { rund: 'x', f: strimma(0.3, 3, 4, true) }); F.part(); F.poly([[4, 4], [6, 1], [8, 4]], WOOD, { l: 0.6, bev: 0.2 }); F.part(); F.rect(3, 6, 6, 3, r5(0xf0e4cc, { mid: 1 }), { rund: 'x' }); F.part(); F.rect(3, 14, 6, 2, r5(0xc23e3a), { rund: 'x' }); });
export const pinne = pil;
// repet runt gropen: tvinnat, med skugga på jorden
export function rep(c){ const x0 = GX - 2, y0 = GY - 2, L = N * RUTA + 4;
  for(let i = 0; i < L; i++){ const a = i % 4, col = a < 2 ? 0xf6ead0 : a === 2 ? 0xd4bc90 : 0x9c7e58; fill(c, x0 + i, y0, 1, 1, col); fill(c, x0 + i, y0 + 1, 1, 1, a === 0 ? 0xd4bc90 : 0x8a6a48); fill(c, x0 + i, y0 + L - 2, 1, 1, col); fill(c, x0 + i, y0 + L - 1, 1, 1, 0x6a4c36); fill(c, x0, y0 + i, 1, 1, col); fill(c, x0 + 1, y0 + i, 1, 1, 0x9c7e58); fill(c, x0 + L - 2, y0 + i, 1, 1, col); fill(c, x0 + L - 1, y0 + i, 1, 1, 0x6a4c36); }
  fill(c, x0 + 2, y0 + 2, L - 4, 1, 'rgba(30,15,20,0.35)'); }
// dammoln
export const damm = spr(30, 22, F => { const D = r5(0xeedcb4, { mid: 1, cool: 30 }); for(const [x, y, r] of [[9, 13, 5.5], [17, 9, 4.5], [21, 14, 4.2], [13, 17, 3.4], [25, 9, 2.4]]){ F.part({ shadow: false, line: false }); F.ell(x, y, r, r, D); } });

// ---------- lägret: tältet är fältbutiken ----------
const talt = () => spr(66, 54, F => { const T = r6(0xdcc894, { mid: 1, cool: 300 }), I = r5(0x4a3430);
  F.part(); F.cap(33, 2, 33, 9, 0.8, 0.8, WOOD);
  F.part(); F.poly([[33, 7], [61, 45], [56, 50], [10, 50], [5, 45]], T, { l: 0.28, bev: 0.3, f: (x, y) => (x > 33 ? -0.32 : 0.12) + ((x - 33) / Math.max(4, y - 6) * 5 % 1 > 0.82 ? -0.22 : 0) });
  F.part({ line: false, shadow: false }); F.poly([[5, 45], [61, 45], [57, 50], [9, 50]], r5(0xb0884c), { l: 0.1, bev: 0.25 });
  F.part(); F.poly([[33, 15], [43, 50], [23, 50]], I, { l: -0.35, bev: 0 });
  F.part({ shadow: false }); F.ell(33, 29, 2.4, 3, r5(0xffd870, { mid: 1 }), { dl: 0.3 }); F.px(33, 25, 0x2a1c1e); F.px(33, 24, 0x2a1c1e);                                           // lyktan
  F.part(); F.rect(26, 41, 14, 8, WOOD, { l: 0.25, f: strimma(0.3, 3, 4) }); F.part({ shadow: false }); F.rect(28, 38, 3, 3, r5(0x4a8a80), { l: 0.3 }); F.ell(35, 39.4, 1.8, 1.8, GOLD);                        // disken
  F.part(); F.poly([[33, 15], [24, 50], [15, 50], [30, 21]], T, { l: 0.5, bev: 0.3 }); F.part(); F.poly([[33, 15], [42, 50], [51, 50], [36, 21]], T, { l: 0.02, bev: 0.3 });
  F.part(); F.cap(5, 46, 0.6, 52, 0.4, 0.4, r5(0xe8dcc0, { mid: 1 })); F.cap(61, 46, 65, 52, 0.4, 0.4, r5(0xe8dcc0, { mid: 1 })); });
const lador = () => spr(44, 34, F => { const L2 = r5(0xa87444); const lada = (x, y, w, h) => { F.part(); F.rect(x, y, w, h, L2, { l: 0.2, f: strimma(0.3, 5, 4) }); F.part({ shadow: false }); F.rect(x, y, 2, h, WOOD, { l: 0.3, bev: 0.2 }); F.rect(x + w - 2, y, 2, h, WOOD, { l: 0.05, bev: 0.2 }); for(let i = 0; i < Math.min(w, h) - 2; i++) F.add(x + 2 + i * (w - 4) / (h - 2), y + 1 + i, -0.35); };
  lada(20, 17, 21, 15); lada(2, 19, 19, 13);
  F.part(); F.kedja([[23, 14, 1.6], [35, 11, 1.5]], BONE); F.ell(22, 12.6, 1.9, 1.9, BONE); F.ell(22.4, 15.6, 1.9, 1.9, BONE); F.ell(36, 9.6, 1.9, 1.9, BONE); F.ell(36.6, 12.6, 1.9, 1.9, BONE);
  F.part(); F.cap(6, 18, 11, 4, 0.8, 0.8, WOOD); F.part(); F.poly([[9, 3], [11, 0.6], [15, 2], [13, 7], [10, 7]], STEEL, { l: 0.35 }); F.part(); F.ell(14.5, 15.6, 3, 3.4, r5(0x4e7a8a)); F.rect(13, 11, 4, 1, DARKW, { l: 0.3 }); });
// t = platsens tema (TEMA), skylt = texten på skylten vid tältet (på spelarens språk)
export function faltBakgrund(t = 'kust', skylt = 'Shop'){
  const TM = TEMA[t], B = W + 2 * E, HH = H - 158 + 40, cv = document.createElement('canvas'); cv.width = B; cv.height = H + 40; const c = cv.getContext('2d'), P = A.Pix(B, HH), Y0 = 158;
  const px = (x, y, q) => P.px(x + E, y - Y0, q), Q = { px, get: (x, y) => P.get(x + E, y - Y0) };
  // marken framför: gräs eller sand, med en upptrampad stig till tältet. Landskapet bakom ritas för sig (levande)
  const M = t === 'glaciar' ? TM.jord : r6(TM.mark, { cool: t === 'vulkan' ? 285 : 215 }), ST = r6({ oken: 0xc08850, glaciar: 0xb8ccdc, vulkan: 0x4c3e46, havet: 0xb89870 }[t] || 0xb08a58, { mid: 2, cool: t === 'glaciar' ? 235 : 300 });
  for(let y = Y0; y < Y0 + HH; y++) for(let x = -E; x < W + E; x++){ const k = 162 + Math.round((fbm(x + 400, 9, 31) - 0.5) * 10); if(y < k) continue;
    const st = Math.abs(y - (181 - Math.max(0, x - 40) * 0.02 + Math.sin(x * 0.06) * 1.5)) < 3.4 + vn(x + 400, y, 6, 4) * 3 && x > 14 && x < 176;
    px(x, y, st ? tone(ST, 0.35 + (vn(x + 400, y * 2, 6, 6) - 0.5) * 0.6) : tone(M, (y === k ? 0.75 : 0.3) + (fbm(x + 400, y * 1.7, 33) - 0.5) * 1.1)); }
  const ute = (x, y) => y > 182 && y < 404 && x > 5 && x < 228;
  if(t === 'glaciar'){ for(let i = 0; i < 48; i++){ const x = Math.floor(A.hash(i, 1, 60) * B) - E, y = 166 + Math.floor(A.hash(i, 2, 60) * 262); if(ute(x, y)) continue; px(x, y, 0xffffff); px(x + 1, y, 0xffffff); px(x + 2, y, 0xf0f7fb); px(x, y + 1, 0xb4cce0); px(x + 1, y + 1, 0xb4cce0); px(x + 2, y + 1, 0x8cacc8); } }
  else if(t === 'vulkan'){ for(let i = 0; i < 12; i++){ const x = 40 + Math.floor(A.hash(i, 3, 61) * 90), y = 167 + Math.floor(A.hash(i, 4, 61) * 11); px(x, y, 0x9c8890); px(x + 1, y, 0x7c6a70); px(x, y + 1, 0x342830); px(x + 1, y + 1, 0x342830); } for(const x0 of [1, 229, -22, 254]) for(let y = 210; y < 396; y++){ const x = x0 + Math.round(Math.sin(y * 0.13) * 1.3); if(A.hash(y >> 3, x0 + 40, 5) < 0.55){ px(x, y, 0xffc860); px(x + 1, y, 0xe8602c); } } }
  else if(t === 'havet'){ const F2 = [0xf8f0e0, 0xf0b0a8, 0xf0c878]; for(let i = 0; i < 40; i++){ const x = Math.floor(A.hash(i, 1, 60) * B) - E, y = 166 + Math.floor(A.hash(i, 2, 60) * 262); if(ute(x, y)) continue; if(i % 4 === 0){ const f = F2[i % 3]; px(x, y, f); px(x + 1, y, f); px(x + 2, y, 0xb8886c); px(x + 1, y - 1, 0xfffaf0); px(x, y + 1, 0x9c7c5c); px(x + 1, y + 1, 0x9c7c5c); } else for(let k = 0; k < 6; k++) px(x + k, y + (k === 0 || k === 5 ? 1 : 0), k % 2 ? 0xb49468 : 0xc4a478); } }
  else if(t !== 'oken'){ for(let i = 0; i < 90; i++){ const x = Math.floor(A.hash(i, 1, 60) * B) - E, y = 166 + Math.floor(A.hash(i, 2, 60) * 262); if(ute(x, y)) continue; tuva(Q, x, y, M, 3, 5); }
    for(let i = 0; i < 9; i++){ const x = 38 + Math.floor(A.hash(i, 3, 61) * 96), y = 168 + Math.floor(A.hash(i, 4, 61) * 9), F1 = t === 'kust' ? [0xfff8ec, 0xf6d050, 0xf0a0b8][i % 3] : 0xe8d8f0; px(x, y - 1, F1); px(x - 1, y, F1); px(x + 1, y, F1); px(x, y, 0xf6d050); px(x, y + 1, M[4]); px(x, y + 2, M[3]); } }
  else for(let i = 0; i < 22; i++){ const x = Math.floor(A.hash(i, 3, 61) * B) - E, y = 168 + Math.floor(A.hash(i, 4, 61) * (i % 2 ? 10 : 250)); if(ute(x, y)) continue; px(x, y, 0x9c5a3c); px(x + 1, y, 0xd8905c); px(x, y + 1, 0x7a3e2c); px(x + 1, y + 1, 0x7a3e2c); }
  // gropens kant: trampad jord med ljus överkant
  for(let y = GY - 5; y < GY + N * RUTA + 5; y++) for(let x = GX - 5; x < GX + N * RUTA + 5; x++){ const e = Math.min(x - GX + 5, y - GY + 5, GX + N * RUTA + 4 - x, GY + N * RUTA + 4 - y), q = e - vn(x, y, 5, 8) * 1.6; if(q < 0) continue; px(x, y, tone(TM.jord, (q < 1 ? 0.7 : 0.15) + (vn(x, y, 5, 9) - 0.5) * 0.5)); }
  put(c, P.canvas(), 0, Y0); c.translate(E, 0);
  if(t === 'oken'){ const kk = kaktus(); for(const [x, y] of [[44, 134], [102, 138]]){ skugga(c, x + 13, y + 38, 9, 2, 0.28); put(c, kk, x, y); }
    const kr = spr(24, 14, F => { F.part(); F.poly([[6, 5], [12, 3], [17, 6], [15, 11], [9, 12]], BONE, { l: 0.5, bev: 0.3 }); F.part(); F.kedja([[7, 5, 1.3], [2, 4, 1], [1, 1, 0.4]], BONE); F.part(); F.kedja([[16, 6, 1.3], [21, 5, 1], [22, 2, 0.4]], BONE); F.pxs(0x4a3028, 9, 7, 10, 7, 14, 7, 13, 7); }); skugga(c, 86, 176, 8, 2, 0.28); put(c, kr, 74, 164); }
  if(t === 'trask'){ const v = vass(); put(c, v, 42, 142); put(c, v, 90, 146);
    const sv = spr(18, 14, F => { for(const [x, y, r] of [[5, 5, 4], [12, 8, 3]]){ F.part(); F.cap(x, y, x, 13, 1.2, 1.5, r5(0xe8dcc0, { mid: 1 })); F.part(); F.clip = (a, b) => b <= y + 0.5; F.ell(x, y, r, r, r5(0xb84848)); F.clip = null; F.px(x - 1, y - 2, VIT); F.px(x + 1, y - 1, VIT); } }); put(c, sv, 72, 160); }
  if(t === 'glaciar'){ const gran = spr(26, 40, F => { const G2 = r6(0x4a7a68, { cool: 220 }); F.part(); F.cap(13, 30, 13, 39, 1.8, 2, WOOD); for(const [y, b] of [[31, 11], [23, 9], [15, 7], [8, 4.4]]){ F.part(); F.poly([[13 - b, y], [13, y - 10], [13 + b, y], [13, y + 2.4]], G2, { l: 0.2, bev: 0.3, f: brus(0.4, 3, 2, 1) }); F.part({ line: false, shadow: false }); F.poly([[13 - b * 0.7, y - 3], [13, y - 10], [13 + b * 0.36, y - 6], [13, y - 5]], [0xffffff, 0xf0f7fb, 0xd8e8f4, 0xb4cce0], { l: 0.6, bev: 0.15 }); } }); for(const [x, y] of [[44, 134], [104, 137]]){ skugga(c, x + 13, y + 38, 9, 2, 0.24); put(c, gran, x, y); }
    const block = spr(22, 16, F => { const IB = TM.lera; F.part(); F.poly([[2, 12], [5, 4], [12, 1], [19, 5], [20, 13], [11, 15]], IB, { l: 0.24, bev: 0.36 }); F.part({ line: false, shadow: false }); F.poly([[5, 5], [12, 2], [17, 5], [11, 8]], IB, { l: 0.62, bev: 0.2 }); F.pxs(0xffffff, 7, 5, 8, 4, 12, 3); }); skugga(c, 85, 177, 9, 2, 0.24); put(c, block, 74, 163); }
  if(t === 'vulkan'){ const trad = spr(30, 40, F => { const TR = r6(0x4a3a40, { cool: 290 }); F.part(); F.kedja([[14, 39, 2.8], [15, 26, 2], [13, 14, 1.4], [15, 4, 0.6]], TR, { f: strimma(0.4, 3, 4, true) }); for(const [a, b, d, e, x, y] of [[14, 24, 6, 17, 2, 9], [14, 20, 22, 14, 27, 6], [13, 13, 8, 7, 7, 2]]){ F.part(); F.kedja([[a, b, 1.4], [d, e, 1], [x, y, 0.4]], TR); } F.pxs(0xf8a050, 2, 8, 27, 5, 7, 1); }); for(const [x, y] of [[42, 134], [102, 137]]){ skugga(c, x + 14, y + 38, 8, 2, 0.3); put(c, trad, x, y); }
    const pol = spr(26, 12, F => { F.part(); F.ell(13, 7, 11.4, 4, r6(0x4a3a42, { cool: 290 }), { f: brus(0.3, 4) }); F.part({ shadow: false }); F.ell(13, 6.4, 8.6, 2.4, r5(0xf07838, { mid: 1, cool: 350 }), { flat: 0.7, dl: 0.1 }); F.pxs(0xffe890, 9, 6, 10, 6, 15, 5, 16, 5, 17, 7); }); put(c, pol, 72, 166); }
  if(t === 'havet'){ const k1 = korall(r6(0xe86c7c, { cool: 320 }), 34, 3), k2 = korall(r6(0xf0a050, { cool: 340 }), 28, 9); skugga(c, 57, 173, 8, 2, 0.26); put(c, k1, 42, 137); skugga(c, 113, 175, 7, 2, 0.26); put(c, k2, 98, 144);
    const ankare = spr(24, 30, F => { const R = r6(0x7c6a6c, { cool: 270 }); F.part(); F.cap(15, 5, 10, 25, 1.4, 1.6, R); F.part(); F.kedja([[1, 17, 0.6], [4, 23, 1.6], [10, 26, 2], [16, 26, 1.7], [21, 21, 0.6]], R); F.part(); F.cap(9, 6, 20, 9, 1.1, 1.1, WOOD); F.part(); F.ell(15.6, 3, 2.6, 2.6, R); F.px(16, 3, 0xdcc094); F.pxs(0xc87850, 12, 14, 11, 18, 6, 24); }); skugga(c, 85, 178, 9, 2, 0.24); put(c, ankare, 74, 151); }
  if(t === 'moln'){ const tall = spr(34, 40, F => { const TR = r6(0x7a5a48, { cool: 290 }), G2 = r6(0x5c8a64, { cool: 215 }); F.part(); F.kedja([[10, 39, 2.6], [12, 28, 2], [18, 18, 1.6], [26, 12, 0.9]], TR, { f: strimma(0.4, 3, 4, true) }); F.part(); F.cap(12, 28, 5, 22, 1.2, 0.7, TR); for(const [x, y, r] of [[6, 20, 5], [18, 15, 6], [26, 10, 6.6], [21, 6, 4.6]]){ F.part(); F.ell(x, y, r * 1.3, r * 0.6, G2, { f: brus(0.5, 3, 2, 1) }); } }); for(const [x, y] of [[40, 135], [98, 138]]){ skugga(c, x + 12, y + 38, 9, 2, 0.26); put(c, tall, x, y); }
    skugga(c, 86, 177, 12, 2, 0.26); put(c, bo(), 71, 163); }
  skugga(c, 202, 182, 30, 3); put(c, talt(), 168, 132);
  // skylten vid tältet
  const sw = Math.max(44, FONT.textW(skylt) + 14), sx = Math.min(W - sw - 2, 158 - Math.round(sw / 2));
  const sk = spr(sw, 26, F => { F.part(); F.cap(6, 0, 6, 6, 0.5, 0.5, LEATHER); F.cap(sw - 7, 0, sw - 7, 6, 0.5, 0.5, LEATHER); F.part(); F.rect(1, 4, sw - 2, 15, WOOD, { l: 0.3, f: strimma(0.25, 2, 6) }); F.part({ shadow: false, line: false }); F.rect(3, 6, sw - 6, 11, DARKW, { l: -0.1, bev: -0.2 }); for(const x of [2, sw - 3]) F.pxs(GUL[1], x, 5, x, 17); });
  const bj = spr(sw + 6, 34, F => { F.part(); F.rect(2, 2, 3, 31, WOOD, { rund: 'x' }); F.part(); F.rect(0, 2, sw + 6, 3, WOOD, { l: 0.35 }); });
  put(c, bj, sx - 3, 120); put(c, sk, sx, 124); skugga(c, 146, 181, 21, 3); put(c, lador(), 124, 150); text(c, skylt, sx + sw / 2, 132, { align: 'c', color: '#fff0a0', shadow: '#1c1218' });
  return cv;
}
void GOLD; void STONE; void CANVAS; void K; void brus;
