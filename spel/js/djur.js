// Djuren i museet: T. rex, Triceratops och Stegosaurus. Varje djur har åtta delar som grävs fram var för sig och
// sätts på plats i salen. Skeletten ritas i en Form på 206×132 som läggs vid (10, 210) på skärmen, och varje del ritas
// tre gånger: som skugga (saknas), guldkant runt skuggan och som ben (på plats). Fynden i marken ligger i grafik.js (FOSS).
import { Form, ramp, brus } from './form.js';
import { A, BONE, STEEL, GOLD, spr, TREX_TD, TREX_ORDNING, TREX_MITT } from './grafik.js';

const r5 = (c, o) => ramp(c, 5, o);
const HOL = r5(0x2e2224);
const SIL = Array(6).fill(0x5e4a42);
export const SAL_X = 10, SAL_Y = 210, SAL_W = 206, SAL_H = 132;

// ---------- gemensamt: ett ben på fyra fötter ----------
function benQ(F, R, x, y, dl, langd = 1, tjock = 1){
  const L = v => v * langd, T = v => v * tjock;
  F.part(); F.cap(x, y, x + 3, y + L(26), T(5.6), T(3.8), R, { dl }); F.ell(x + 3.4, y + L(26.5), T(4), T(3.6), R, { dl });
  F.part(); F.cap(x + 3, y + L(27), x - 1, y + L(48), T(3.2), T(2.4), R, { dl }); F.cap(x + 5, y + L(28), x + 1, y + L(47), T(1.3), T(1), R, { dl: dl - 0.2 });
  F.part(); F.ell(x - 1, y + L(49), T(2.8), T(2.4), R, { dl }); for(const [tx, ty] of [[x + 6, y + L(57)], [x + 3, y + L(58)], [x - 2, y + L(58)]]) F.cap(x - 1, y + L(50), tx, ty, T(1.6), T(0.9), R, { dl });
}
function kotor(F, R, pts){ for(const [x, y, r, tagg] of pts){ F.part(); F.ell(x, y, r * 1.2, r, R); if(tagg) F.cap(x, y - r, x - 0.6, y - r - tagg, Math.max(0.6, r * 0.4), 0.5, R); } }
const kurva = (x0, x1, n, yf) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), x = x0 + (x1 - x0) * t; return [x, yf(t, x)]; });

// ---------- Triceratops (står på fyra ben, huvudet till höger) ----------
const TRIKE_TD = {
  bak2(F, R){ F.part(); F.ell(66, 58, 12, 7, R, { rot: -0.1, dl: -0.3 }); benQ(F, R, 62, 62, -0.3, 1.02, 1.1); },
  fram2(F, R){ benQ(F, R, 134, 70, -0.3, 0.86, 1); },
  svans(F, R){ kotor(F, R, kurva(56, 6, 13, t => 58 + t * 22 + Math.sin(t * 3) * 2).map(([x, y], i) => [x, y, Math.max(1.1, 3.6 - i * 0.2), i < 8 ? 3 - i * 0.25 : 0])); },
  hals(F, R){ kotor(F, R, kurva(58, 152, 17, t => 54 - Math.sin(t * Math.PI) * 9 + t * 4).map(([x, y]) => [x, y, 2.6, 4.5])); },
  revben(F, R){ for(let i = 0; i < 8; i++){ const x0 = 86 + i * 7, t = (x0 - 58) / 94, y0 = 56 - Math.sin(t * Math.PI) * 9 + t * 4, len = 30 - Math.abs(i - 3.5) * 3;
    F.part(); F.kedja([[x0, y0, 1.1], [x0 + 2.5, y0 + len * 0.5, 1.4], [x0 + 0.5, y0 + len, 0.8]], R); } },
  bak1(F, R, ben){ F.part(); F.ell(74, 58, 12, 7, R, { rot: -0.1 }); if(ben) F.ell(74, 58, 3.4, 2.4, HOL); benQ(F, R, 72, 62, 0, 1.02, 1.1); },
  fram1(F, R){ benQ(F, R, 144, 70, 0, 0.86, 1); },
  krage(F, R, ben){ const cx = 158, cy = 50, p = [];
    for(let i = 0; i <= 14; i++){ const a = Math.PI * (0.62 + i / 14 * 0.95), r = 25 + (i % 2 ? -2.2 : 0); p.push([cx + Math.cos(a) * r * 0.95, cy - Math.sin(a) * r]); }
    p.push([cx + 2, cy + 12]); p.push([cx + 10, cy + 4]);
    F.part(); F.poly(p, R, { l: 0.45, bev: 0.3, f: ben ? brus(0.14, 11) : null });
    if(ben){ F.ell(cx - 12, cy - 10, 4, 6, HOL, { rot: 0.4 }); F.ell(cx - 2, cy - 15, 3.6, 5, HOL, { rot: 0.2 }); for(let i = 0; i <= 14; i += 2){ const a = Math.PI * (0.62 + i / 14 * 0.95); F.ell(cx + Math.cos(a) * 24, cy - Math.sin(a) * 25, 1.6, 1.6, R, { dl: 0.15 }); } } },
  horn(F, R){ F.part(); F.kedja([[166, 46, 2.6], [176, 34, 1.8], [184, 22, 0.6]], R, { dl: -0.25 }); F.part(); F.kedja([[171, 47, 2.8], [182, 36, 2], [192, 24, 0.6]], R); },
  skalle(F, R, ben){
    F.part(); F.poly([[152, 50], [162, 44], [176, 46], [188, 52], [197, 59], [199, 64], [194, 68], [184, 71], [168, 72], [156, 68], [150, 60]], R, { l: 0.55, bev: 0.3, f: ben ? brus(0.15, 5) : null });
    F.part(); F.cap(186, 54, 189, 47, 2.2, 0.8, R);
    if(ben){ F.ell(168, 53, 3, 3.2, HOL); F.poly([[178, 56], [186, 57], [184, 63], [177, 61]], HOL, { l: -0.2, bev: 0 }); F.addLine(156, 66, 194, 65, -0.45); F.px(197, 63, HOL[2]); } },
};
const TRIKE_ORDNING = [['bakben', 'bak2'], ['framben', 'fram2'], ['svans', 'svans'], ['hals', 'hals'], ['revben', 'revben'], ['bakben', 'bak1'], ['framben', 'fram1'], ['krage', 'krage'], ['horn', 'horn'], ['skalle', 'skalle']];
const TRIKE_MITT = { skalle: [185, 272], horn: [190, 246], krage: [160, 258], hals: [116, 252], revben: [127, 290], bakben: [86, 300], framben: [152, 310], svans: [42, 282] };

// ---------- Stegosaurus (hög rygg med plattor, litet huvud lågt till höger, taggar på svansen) ----------
const ryggY = x => 46 - Math.sin(Math.max(0, Math.min(1, (x - 30) / 132)) * Math.PI) * 14;
const STEGO_TD = {
  bak2(F, R){ F.part(); F.ell(84, 44, 12, 7.5, R, { rot: -0.15, dl: -0.3 }); benQ(F, R, 80, 50, -0.3, 1.2, 1.15); },
  fram2(F, R){ benQ(F, R, 140, 74, -0.3, 0.8, 0.95); },
  svans(F, R){ kotor(F, R, kurva(40, 8, 11, t => ryggY(40) + t * 30).map(([x, y], i) => [x, y, Math.max(1.2, 3.4 - i * 0.2), 2.5 - i * 0.15])); },
  taggar(F, R, ben){ for(const [x, y, ax, ay] of [[10, 74, 2, 58], [16, 71, 10, 56], [6, 78, -4, 70], [13, 77, 4, 68]]){ F.part(); F.cap(x, y, ax, ay, 2.4, 0.5, R, { dl: x % 2 ? -0.2 : 0 }); }
    if(ben) F.addLine(8, 74, 4, 64, 0.3); },
  hals(F, R){ kotor(F, R, kurva(40, 162, 18, (t, x) => ryggY(x)).map(([x, y]) => [x, y, 2.6, 3]));
    kotor(F, R, kurva(166, 182, 4, t => ryggY(162) + 6 + t * 20).map(([x, y]) => [x, y, 2.3, 0])); },
  plattor(F, R, ben){ for(let i = 0; i < 9; i++){ const x = 46 + i * 13.5, y = ryggY(x) - 3, h = 10 + Math.sin(i / 8 * Math.PI) * 11, w = 5.5 + Math.sin(i / 8 * Math.PI) * 2.5, dl = i % 2 ? -0.25 : 0;
      F.part(); F.poly([[x - w, y + 1], [x - 1, y - h], [x + 2, y - h + 2], [x + w, y + 1]], R, { l: 0.45, bev: 0.3, dl, f: ben ? brus(0.16, 20 + i) : null }); if(ben) F.addLine(x, y - 1, x, y - h + 3, -0.3); } },
  revben(F, R){ for(let i = 0; i < 8; i++){ const x0 = 74 + i * 9, y0 = ryggY(x0) + 2, len = 34 - Math.abs(i - 3.5) * 3.4;
    F.part(); F.kedja([[x0, y0, 1.1], [x0 + 3, y0 + len * 0.5, 1.4], [x0 + 1, y0 + len, 0.8]], R); } },
  bak1(F, R, ben){ F.part(); F.ell(92, 44, 12, 7.5, R, { rot: -0.15 }); if(ben) F.ell(92, 44, 3.4, 2.4, HOL); benQ(F, R, 90, 50, 0, 1.2, 1.15); },
  fram1(F, R){ benQ(F, R, 150, 74, 0, 0.8, 0.95); },
  skalle(F, R, ben){ F.part(); F.poly([[178, 82], [184, 77], [194, 78], [202, 84], [201, 88], [190, 90], [180, 89]], R, { l: 0.55, bev: 0.3, f: ben ? brus(0.15, 6) : null });
    if(ben){ F.ell(186, 81.5, 1.8, 1.8, HOL); F.addLine(182, 88, 200, 87, -0.4); F.px(200, 85, HOL[2]); } },
};
const STEGO_ORDNING = [['bakben', 'bak2'], ['framben', 'fram2'], ['svans', 'svans'], ['taggar', 'taggar'], ['plattor', 'plattor'], ['hals', 'hals'], ['revben', 'revben'], ['bakben', 'bak1'], ['framben', 'fram1'], ['skalle', 'skalle']];
const STEGO_MITT = { skalle: [200, 294], plattor: [110, 236], hals: [118, 252], revben: [127, 292], bakben: [98, 296], framben: [156, 314], svans: [34, 278], taggar: [20, 278] };

// ---------- djuren ----------
// del: id, fynd = vilket fynd i marken (FOSS), namn [engelska, svenska]
export const DJUR = [
  { id: 'trex', namn: ['T. rex', 'T-rex'], plats: 'kust', td: TREX_TD, ordning: TREX_ORDNING, mitt: TREX_MITT, stall: [86, 140, 172],
    delar: [['skalle', 'skalle', ['The skull', 'Skallen']], ['kake', 'kake', ['The jaw', 'Käken']], ['hals', 'hals', ['The backbone', 'Ryggkotorna']], ['revben', 'revben', ['The ribs', 'Revbenen']],
      ['armar', 'armar', ['The arms', 'Armarna']], ['backen', 'backen', ['The hips', 'Bäckenet']], ['ben', 'ben', ['The legs', 'Benen']], ['svans', 'svans', ['The tail', 'Svansen']]] },
  { id: 'trike', namn: ['Triceratops', 'Triceratops'], plats: 'oken', td: TRIKE_TD, ordning: TRIKE_ORDNING, mitt: TRIKE_MITT, stall: [70, 120, 160],
    delar: [['skalle', 'trikeskalle', ['The skull', 'Skallen']], ['horn', 'horn', ['The horns', 'Hornen']], ['krage', 'krage', ['The frill', 'Kragen']], ['hals', 'hals', ['The backbone', 'Ryggkotorna']],
      ['revben', 'revben', ['The ribs', 'Revbenen']], ['framben', 'ben', ['The front legs', 'Frambenen']], ['bakben', 'ben', ['The back legs', 'Bakbenen']], ['svans', 'svans', ['The tail', 'Svansen']]] },
  { id: 'stego', namn: ['Stegosaurus', 'Stegosaurus'], plats: 'trask', td: STEGO_TD, ordning: STEGO_ORDNING, mitt: STEGO_MITT, stall: [60, 110, 168],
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
    for(let y = 0; y < SAL_H; y++) for(let x = 0; x < SAL_W; x++){ if(sil.get(x, y) >= 0) continue; let n = false; for(const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if(sil.get(x + dx, y + dy) >= 0) n = true; if(n && (x + y) % 3 !== 0) kant.px(x, y, (x + y) % 3 === 1 ? 0xf6e6bc : 0xcda448); }
    const B = Form(SAL_W, SAL_H); D.td[fn](B, BONE, true);
    out.sil[fn] = sil.canvas(); out.kant[fn] = kant.canvas(); out.ben[fn] = B.bake().canvas();
  }
  const St = Form(SAL_W, SAL_H); St.part(); for(const x of D.stall){ St.cap(x, 40, x, 125, 0.8, 0.8, STEEL, { dl: -0.2 }); }
  out.stall = St.bake().canvas();
  BILD.set(id, out); return out;
}

// ---------- fynden i marken för de nya djuren (läggs till i FOSS) ----------
export const NYA_FYND = {
  trikeskalle: { w: 2, h: 2, im: spr(46, 42, F => {
    F.part(); F.poly([[4, 20], [10, 8], [20, 4], [26, 12], [24, 22]], BONE, { l: 0.45, bev: 0.3, f: brus(0.14, 31) }); F.ell(14, 12, 3, 4, HOL);
    F.part(); F.poly([[8, 22], [18, 16], [30, 18], [40, 26], [44, 32], [38, 36], [24, 38], [12, 36], [6, 30]], BONE, { l: 0.58, bev: 0.3, f: brus(0.14, 32) });
    F.ell(20, 26, 2.6, 2.8, HOL); F.poly([[29, 27], [36, 28], [35, 33], [29, 31]], HOL, { l: -0.2, bev: 0 }); F.part(); F.cap(34, 22, 37, 15, 2, 0.7, BONE); }) },
  horn: { w: 1, h: 1, im: spr(22, 22, F => { F.part(); F.kedja([[4, 18, 3.2], [10, 10, 2.2], [18, 3, 0.6]], BONE, { f: brus(0.12, 33) }); F.addLine(6, 17, 15, 6, -0.3); }) },
  krage: { w: 2, h: 2, im: spr(44, 42, F => { const p = []; for(let i = 0; i <= 12; i++){ const a = Math.PI * (0.05 + i / 12 * 0.9), r = 19 + (i % 2 ? -2 : 0); p.push([22 + Math.cos(a) * r, 36 - Math.sin(a) * r * 1.4]); }
    F.part(); F.poly(p, BONE, { l: 0.5, bev: 0.3, f: brus(0.15, 34) }); F.ell(14, 20, 3.4, 5, HOL, { rot: 0.4 }); F.ell(30, 20, 3.4, 5, HOL, { rot: -0.4 }); for(let i = 0; i <= 12; i += 2){ const a = Math.PI * (0.05 + i / 12 * 0.9); F.ell(22 + Math.cos(a) * 18, 36 - Math.sin(a) * 25, 1.5, 1.5, BONE, { dl: 0.15 }); } }) },
  stegoskalle: { w: 2, h: 1, im: spr(44, 20, F => { F.part(); F.poly([[3, 10], [10, 4], [26, 5], [40, 11], [39, 15], [24, 17], [6, 15]], BONE, { l: 0.55, bev: 0.3, f: brus(0.14, 35) }); F.ell(13, 9, 2, 2, HOL); F.addLine(8, 14, 37, 13, -0.4); }) },
  platta: { w: 2, h: 2, im: spr(40, 42, F => { F.part(); F.poly([[6, 36], [18, 4], [24, 6], [34, 36], [20, 39]], BONE, { l: 0.5, bev: 0.35, f: (x, y) => brus(0.14, 36)(x, y) + ((x + y * 2) % 7 === 0 ? -0.25 : 0) }); F.addLine(20, 36, 20, 9, -0.3); }) },
  taggar: { w: 2, h: 1, im: spr(46, 22, F => { for(const [x, ax, ay] of [[8, 2, 4], [20, 18, 3], [32, 38, 4], [42, 46, 9]]){ F.part(); F.cap(x, 18, ax, ay, 3, 0.6, BONE, { f: brus(0.12, 37 + x) }); } }) },
};
void GOLD;
