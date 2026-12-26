// Djuren i den andra delen av spelet: Plesiosaurus och Mosasaurus på Havsbotten, Pteranodon och Quetzalcoatlus på
// Molntopparna. Samma mått och byggstenar som i djur.js: skeletten ritas på 206×132 och varje djur har åtta delar.
import { brus } from './form.js';
import { BONE, VIT, spr } from './bas.js';
import { HOL, med, bana, rorben, kotor, tander, dubbelbur, jord, rakt } from './byggsten.js';

// en fena: kort kraftigt överarmsben och fem fingrar av små ben, som en paddel. a = riktning, L = längd
function fena(F, R, x, y, a, L, w, dl){ const c = Math.cos(a), s = Math.sin(a), Q = (u, v) => [x + u * c - v * s, y + u * s + v * c], b = Math.sign(Math.cos(a) || 1);
  for(let i = -2; i <= 2; i++){ const n = 7 - Math.abs(i), lang = 1 - Math.abs(i + 0.6) * 0.1; F.part({ shadow: false });
    for(let j = 0; j < n; j++){ const t = j / 6, u = L * (0.42 + t * 0.58 * lang), v = i * w * (0.62 + Math.sin(t * 2.4 + 0.3) * 0.42) * (1 - t * 0.42) - b * t * t * L * 0.1; F.ell(...Q(u, v), 2.5 - t * 1.1, 1.9 - t * 0.8, R, { rot: a, dl: dl + (j % 2 ? -0.08 : 0.08) }); } }
  for(const v of [-w * 0.8, 0.2, w * 0.8]){ F.part({ shadow: false }); F.ell(...Q(L * 0.34, v), 2.7, 2.3, R, { rot: a, dl: dl + 0.04 }); }
  const [ax, ay] = Q(L * 0.27, 0); rorben(F, R, x, y, ax, ay, 3.4, 3.6, dl); }
const platta = (F, R, p, ben, dl = 0) => { F.part(); F.poly(p, R, { l: 0.4 + dl, bev: 0.32, f: ben ? brus(0.13, 6, 2, 2) : null }); };

// ---------- Plesiosaurus (Havsbotten) ----------
export function plesioSkalle(F, R, ben){
  platta(F, R, [[2, 13], [10, 15], [22, 17], [31, 17], [31, 20], [20, 21], [6, 18]], ben, -0.24);
  F.part(); F.poly([[1, 7], [5, 3], [12, 1], [19, 4], [27, 9], [32, 12.4], [32, 15.6], [27, 16], [18, 15], [9, 14], [2, 13]], R, { l: 0.5, bev: 0.3, f: ben ? brus(0.12, 6, 2, 2) : null });
  if(!ben) return; F.ell(14.6, 7.6, 2.6, 2.4, HOL, { dl: -0.6 }); F.poly([[4, 6], [9, 5], [9, 10], [5, 11]], HOL, { l: -0.05, bev: 0 }); F.ell(24, 10.4, 1.4, 0.9, HOL, { rot: 0.4, dl: -0.6 }); F.addLine(12, 13, 28, 14, -0.3); F.pxs(VIT, 10, 2, 11, 2);
  tander(F, [[17, 15.4, 3], [20, 15.8, 4], [23, 16, 3.4], [26, 16.2, 4.4], [29, 16, 3.4]], true, ben); tander(F, [[21.6, 18.6, 2.6], [24.6, 18.6, 2.8], [27.6, 18.6, 2.6]], false, ben); }
const PLE_RYGG = bana([[54, 82], [72, 73], [94, 71], [114, 76]], 15), PLE_NACKE = bana([[117, 76], [134, 72], [148, 59], [152, 42], [156, 27], [168, 18]], 23), PLE_SVANS = bana([[8, 100], [22, 97], [38, 91], [51, 84]], 14);
const PLESIO_TD = {
  bak2(F, R){ fena(F, R, 66, 90, 2.3, 42, 4.6, -0.38); }, fram2(F, R){ fena(F, R, 120, 90, 0.5, 46, 5, -0.38); },
  svans(F, R){ kotor(F, R, PLE_SVANS, t => 1 + t * 2.1, t => 1 + t * 3, t => t * 3); },
  nacke(F, R){ kotor(F, R, PLE_NACKE, t => 3.3 - t * 1.3, t => 3 - t * 1.4, t => 1.6 - t); },
  hals(F, R){ kotor(F, R, PLE_RYGG, () => 3.3, () => 4.6, null); },
  revben(F, R){ dubbelbur(F, R, PLE_RYGG.slice(3, 14), t => 18 + Math.sin((t - 0.1) * 3.6) * 11); for(let i = 0; i < 7; i++){ F.part(); F.cap(76 + i * 6, 102 - Math.abs(i - 3) * 0.7, 81 + i * 6, 101 - Math.abs(i - 3) * 0.7, 0.9, 0.8, R, { dl: -0.2 }); } },
  backen(F, R, ben){ platta(F, R, [[52, 84], [60, 77], [70, 77], [74, 82], [70, 87], [73, 98], [64, 101], [57, 96], [60, 89]], ben); if(ben) F.ell(65, 90, 2, 2.2, HOL); },
  bak1(F, R){ fena(F, R, 63, 94, 2.62, 48, 5.2, 0); },
  fram1(F, R, ben){ platta(F, R, [[106, 78], [116, 78], [122, 86], [120, 97], [110, 101], [102, 98], [109, 90]], ben, -0.05); fena(F, R, 114, 93, 1.05, 50, 5.6, 0); },
  skalle(F, R, ben){ med(F, 166, 8, () => plesioSkalle(F, R, ben)); },
};
const PLESIO_ORDNING = [['bakfena', 'bak2'], ['framfena', 'fram2'], ['svans', 'svans'], ['nacke', 'nacke'], ['hals', 'hals'], ['revben', 'revben'], ['backen', 'backen'], ['bakfena', 'bak1'], ['framfena', 'fram1'], ['skalle', 'skalle']];
const PLESIO_MITT = { skalle: [193, 229], nacke: [160, 262], hals: [96, 280], revben: [100, 302], backen: [74, 300], framfena: [138, 326], bakfena: [48, 322], svans: [38, 302] };

// ---------- Mosasaurus (Havsbotten) ----------
export function mosaSkalle(F, R, ben){
  F.part(); F.poly([[1, 16], [3, 8], [10, 4], [19, 1], [27, 3], [38, 8], [50, 12], [58, 16], [59, 20], [55, 22.6], [42, 22], [28, 21], [16, 21], [8, 25], [2, 23]], R, { l: 0.48, bev: 0.3, f: ben ? brus(0.13, 4, 2, 2) : null });
  if(!ben) return; F.ell(20, 9.4, 3.4, 3.1, HOL, { dl: -0.6 }); F.poly([[5, 10], [13, 8], [14, 15], [7, 19]], HOL, { l: -0.05, bev: 0 }); F.poly([[29, 9.6], [38, 12.6], [37, 15.4], [30, 14]], HOL, { l: -0.05, bev: 0 }); F.ell(48, 14.8, 2, 0.9, HOL, { rot: 0.3, dl: -0.6 });
  F.addLine(17, 19, 54, 20.4, -0.3); F.addLine(25, 5, 52, 14, 0.26); F.pxs(VIT, 16, 3, 17, 3, 18, 2, 34, 8);
  tander(F, [[24, 21, 4], [28, 21.4, 5], [32, 21.6, 5.4], [36, 22, 5], [40, 22, 5.6], [44, 22.2, 4.6], [48, 22.4, 5], [52, 22.4, 4], [55.6, 22, 3]], true, ben); }
export function mosaKake(F, R, ben){ F.part(); F.poly([[2, 26], [9, 25], [17, 29], [30, 34], [44, 36], [55, 35.4], [57, 38], [50, 41], [34, 41.6], [18, 37], [6, 31]], R, { l: 0.32, bev: 0.3, f: ben ? brus(0.13, 7, 2, 2) : null }); if(!ben) return; F.ell(12, 29, 2.2, 1.1, HOL, { rot: 0.4, dl: -0.6 }); F.addLine(18, 35, 50, 39, -0.32);
  tander(F, [[26, 33, 3.4], [30, 34, 4.4], [34, 35, 4.6], [38, 35.4, 4.4], [42, 35.8, 4.6], [46, 36, 3.8], [50, 35.8, 3.4], [53.6, 35.6, 2.6]], false, ben); }
const MOS_RYGG = bana([[70, 74], [90, 66], [112, 60], [130, 53], [143, 45]], 22), MOS_SVANS = bana([[26, 74], [40, 79], [56, 78], [68, 75]], 14), MOS_FENA = bana([[13, 104], [15, 93], [19, 82], [26, 74]], 11);
const MOSA_TD = {
  bak2(F, R){ fena(F, R, 80, 84, 1.0, 34, 4, -0.38); }, fram2(F, R){ fena(F, R, 130, 72, 0.75, 42, 4.6, -0.38); },
  stjartfena(F, R){ kotor(F, R, MOS_FENA, t => 1.1 + t * 1.1, t => 2 + Math.sin(t * 3) * 9, t => 3 + Math.sin(t * 2.8) * 8); },
  svans(F, R){ kotor(F, R, MOS_SVANS, t => 2.2 + t, t => 8 - t * 3, t => 8 - t * 4); },
  hals(F, R){ kotor(F, R, MOS_RYGG, () => 3.3, t => 5 - t, null); },
  revben(F, R){ dubbelbur(F, R, MOS_RYGG.slice(5, 19), t => 12 + Math.sin((t - 0.1) * 3.3) * 14); },
  bak1(F, R, ben){ platta(F, R, [[66, 78], [74, 73], [82, 76], [80, 82], [74, 88], [68, 85]], ben); fena(F, R, 74, 86, 1.9, 38, 4.4, 0); },
  fram1(F, R, ben){ platta(F, R, [[118, 64], [127, 60], [133, 66], [130, 76], [121, 78]], ben, -0.05); fena(F, R, 124, 75, 1.35, 48, 5.2, 0); },
  kake(F, R, ben){ med(F, 145, 28, () => mosaKake(F, R, ben)); }, skalle(F, R, ben){ med(F, 145, 28, () => mosaSkalle(F, R, ben)); },
};
const MOSA_ORDNING = [['bakfena', 'bak2'], ['framfena', 'fram2'], ['stjartfena', 'stjartfena'], ['svans', 'svans'], ['hals', 'hals'], ['revben', 'revben'], ['bakfena', 'bak1'], ['framfena', 'fram1'], ['kake', 'kake'], ['skalle', 'skalle']];
const MOSA_MITT = { skalle: [186, 249], kake: [188, 274], hals: [112, 270], revben: [118, 288], framfena: [142, 316], bakfena: [82, 316], svans: [60, 288], stjartfena: [24, 292] };

// ---------- Pteranodon (Molntopparna) ----------
export function pteraSkalle(F, R, ben){ F.part(); F.poly([[1, 9], [4, 3], [11, 1], [19, 3], [24, 6], [24, 11], [18, 13], [11, 14], [4, 15]], R, { l: 0.5, bev: 0.3, f: ben ? brus(0.12, 6, 2, 2) : null }); if(!ben) return; F.ell(9.6, 7, 2.8, 2.7, HOL, { dl: -0.6 }); F.poly([[15, 5.6], [22, 8], [21, 10], [15, 10]], HOL, { l: -0.05, bev: 0 }); F.addLine(6, 12.4, 20, 11.6, -0.3); F.pxs(VIT, 8, 2, 9, 2); }
export function pteraNabb(F, R, ben){ F.part(); F.poly([[0, 11], [14, 14], [34, 17.6], [50, 20], [34, 20.4], [12, 18], [0, 16]], R, { l: 0.16, bev: 0.28 }); F.part(); F.poly([[0, 1], [12, 5], [30, 12], [52, 19], [34, 17], [14, 13], [0, 9]], R, { l: 0.5, bev: 0.3, f: ben ? brus(0.1, 5, 3, 1) : null }); if(ben){ F.addLine(4, 5, 38, 15, 0.22); F.addLine(4, 9.4, 30, 15.4, -0.3); F.pxs(VIT, 6, 3, 7, 4); } }
export function pteraKam(F, R, ben){ F.part(); F.poly([[1, 1], [12, 3], [26, 9], [36, 17], [34, 24], [28, 22], [16, 14], [5, 6]], R, { l: 0.44, bev: 0.32, f: ben ? (x, y) => ((x + y * 2) % 7 === 0 ? -0.16 : 0.04) : null }); if(ben) F.addLine(5, 3, 31, 18, 0.24); }
// vingen: överarm, underarm och det långa vingfingret i tre leder. p = [axel, armbåge, handled, led 1, led 2, spets]
function vinge(F, R, p, dl){ const [a, b, h, i, j, k] = p, s = Math.sign(k[0] - a[0]);
  F.part(); F.kedja([[...j, 1.5], [...k, 0.5]], R, { dl: dl - 0.06 }); rorben(F, R, ...i, ...j, 1.9, 1.6, dl); rorben(F, R, ...h, ...i, 2.5, 2, dl);
  for(const [u, v] of [[s * 3, -8], [s * 6.4, -6], [s * 8.4, -3]]){ F.part({ shadow: false }); F.kedja([[h[0], h[1] - 1, 1.1], [h[0] + u * 0.6, h[1] + v, 1], [h[0] + u, h[1] + v * 0.7, 0.4]], R, { dl }); }
  F.part(); F.cap(b[0] + s, b[1] + 3, h[0] + s, h[1] + 3, 1.1, 1, R, { dl: dl - 0.2 }); rorben(F, R, ...b, ...h, 2.9, 2.6, dl); rorben(F, R, ...a, ...b, 3.6, 3, dl); }
const PTE_RYGG = bana([[72, 82], [84, 75], [98, 70], [110, 66]], 11), PTE_HALS = bana([[113, 64], [120, 58], [122, 49], [124, 41]], 7);
const PTERA_VV = [[98, 72], [82, 90], [58, 72], [38, 48], [20, 32], [2, 26]], PTERA_HV = [[108, 72], [124, 92], [146, 78], [168, 76], [187, 86], [203, 106]];
const PTERA_TD = {
  hvinge(F, R){ vinge(F, R, PTERA_HV, -0.24); },
  ben(F, R){ for(const [dx, dy, dl] of [[5, -2, -0.34], [0, 0, 0]]){ const x = 78 + dx, y = 86 + dy; for(let i = -1; i < 2; i++){ F.part({ shadow: false }); F.kedja([[x - 23, y + 32, 1.1], [x - 28 + i * 1.6, y + 36 + i * 2, 0.9], [x - 33 + i * 1.4, y + 38 + i * 2.8, 0.4]], R, { dl }); } rorben(F, R, x + 2, y + 16, x - 22, y + 31, 2, 1.6, dl); rorben(F, R, x, y, x + 3, y + 15, 2.7, 2.3, dl); } },
  hals(F, R, ben){ kotor(F, R, PTE_RYGG, t => 2 + t * 0.9, () => 2.6, null); kotor(F, R, PTE_HALS, () => 2.9, () => 2, null); platta(F, R, [[70, 82], [77, 77], [86, 78], [85, 84], [78, 89], [73, 87]], ben, -0.04); },
  revben(F, R, ben){ dubbelbur(F, R, PTE_RYGG.slice(3, 11), t => 12 + Math.sin(t * 2.4) * 8); platta(F, R, [[94, 93], [104, 92], [115, 84], [120, 77], [121, 86], [113, 97], [100, 100]], ben, 0.02); },
  vvinge(F, R){ vinge(F, R, PTERA_VV, 0.04); },
  kam(F, R, ben){ med(F, 87, 8, () => pteraKam(F, R, ben)); }, nabb(F, R, ben){ med(F, 138, 26, () => pteraNabb(F, R, ben)); }, skalle(F, R, ben){ med(F, 117, 24, () => pteraSkalle(F, R, ben)); },
};
const PTERA_ORDNING = [['hvinge', 'hvinge'], ['ben', 'ben'], ['hals', 'hals'], ['revben', 'revben'], ['vvinge', 'vvinge'], ['kam', 'kam'], ['nabb', 'nabb'], ['skalle', 'skalle']];
const PTERA_MITT = { skalle: [138, 242], kam: [113, 230], nabb: [174, 248], hals: [122, 266], revben: [112, 294], vvinge: [58, 272], hvinge: [176, 292], ben: [76, 316] };

// ---------- Quetzalcoatlus (Molntopparna) ----------
export function quetzalSkalle(F, R, ben){ F.part(); F.poly([[1, 11], [4, 5], [9, 3], [14, 0], [20, 3], [25, 7], [26, 13], [20, 15], [12, 16], [4, 17]], R, { l: 0.5, bev: 0.3, f: ben ? brus(0.12, 6, 2, 2) : null }); if(!ben) return; F.ell(8.4, 9, 2.3, 2.2, HOL, { dl: -0.6 }); F.poly([[13, 6.4], [23, 9], [22, 12.4], [13, 12]], HOL, { l: -0.05, bev: 0 }); F.addLine(5, 15, 20, 14, -0.3); F.pxs(VIT, 13, 2, 14, 2); }
export function quetzalNabb(F, R, ben){ F.part(); F.poly([[0, 10], [12, 15], [28, 23], [42, 31], [26, 26], [10, 19], [0, 14]], R, { l: 0.14, bev: 0.28 }); F.part(); F.poly([[0, 0], [12, 4], [28, 14], [44, 28], [28, 20], [12, 13], [0, 8]], R, { l: 0.48, bev: 0.3, f: ben ? brus(0.1, 5, 3, 1) : null }); if(ben){ F.addLine(3, 3, 32, 18, 0.22); F.pxs(VIT, 5, 2, 6, 3); } }
const QUE_RYGG = bana([[56, 68], [70, 60], [84, 55], [97, 54]], 11), QUE_NACKE = [[99, 53], [111, 47], [121, 37], [129, 26], [137, 16], [147, 11]];
const queFram = (F, R, dx, dl) => { const x = 98 + dx; for(const [a, d] of [[4, 0.05], [8, 0], [11, -0.1]]){ F.part({ shadow: false }); F.kedja([[x + 2, 120, 1.4], [x + 2 + a * 0.6, 122, 1.2], [x + 2 + a, 125, 0.5]], R, { dl: dl + d }); } rorben(F, R, x - 3, 99, x + 2, 119, 2.7, 2.2, dl); F.part(); F.cap(x - 15, 82, x - 5, 97, 1.1, 1, R, { dl: dl - 0.24 }); rorben(F, R, x - 13, 79, x - 3, 98, 3.2, 2.9, dl); rorben(F, R, x, 60, x - 13, 78, 4, 3.4, dl); };
const queBak = (F, R, dx, dl) => { const x = 60 + dx; for(const a of [3, 7, 10]){ F.part({ shadow: false }); F.kedja([[x - 4, 119, 1.5], [x - 4 + a * 0.6, 122, 1.2], [x - 4 + a, 125, 0.5]], R, { dl: dl - 0.05 }); } rorben(F, R, x + 9, 92, x - 4, 118, 2.9, 2.2, dl); rorben(F, R, x, 70, x + 9, 91, 3.6, 3, dl); };
const queFinger = (F, R, dx, dl) => { const x = 95 + dx; F.part(); F.kedja([[x - 63, 41, 1.5], [x - 78, 31, 0.5]], R, { dl: dl - 0.05 }); rorben(F, R, x - 36, 62, x - 62, 42, 1.9, 1.6, dl); rorben(F, R, x + 2, 98, x - 35, 63, 2.6, 2, dl); };
const QUETZAL_TD = {
  finger2(F, R){ queFinger(F, R, 7, -0.38); }, fram2(F, R){ queFram(F, R, 9, -0.38); }, bak2(F, R){ queBak(F, R, -13, -0.38); },
  hals(F, R){ kotor(F, R, QUE_RYGG, t => 2.3 + t * 0.9, () => 3, null); },
  revben(F, R, ben){ dubbelbur(F, R, QUE_RYGG.slice(3, 11), t => 12 + Math.sin(t * 2.4) * 9); platta(F, R, [[84, 78], [94, 80], [106, 70], [110, 62], [111, 72], [103, 84], [89, 86]], ben, 0.02); },
  nacke(F, R){ for(let i = 0; i < 5; i++) rorben(F, R, ...QUE_NACKE[i], ...QUE_NACKE[i + 1], 3.6 - i * 0.24, 3.3 - i * 0.24, i % 2 ? -0.05 : 0.04); },
  bak1(F, R, ben){ platta(F, R, [[50, 70], [56, 63], [68, 61], [72, 65], [66, 71], [58, 76]], ben); queBak(F, R, 0, 0); },
  fram1(F, R){ queFram(F, R, 0, 0); }, finger1(F, R){ queFinger(F, R, 0, 0.04); },
  nabb(F, R, ben){ med(F, 162, 6, () => quetzalNabb(F, R, ben)); }, skalle(F, R, ben){ med(F, 139, 1, () => quetzalSkalle(F, R, ben)); },
};
const QUETZAL_ORDNING = [['vingfinger', 'finger2'], ['framben', 'fram2'], ['bakben', 'bak2'], ['hals', 'hals'], ['revben', 'revben'], ['nacke', 'nacke'], ['bakben', 'bak1'], ['framben', 'fram1'], ['vingfinger', 'finger1'], ['nabb', 'nabb'], ['skalle', 'skalle']];
const QUETZAL_MITT = { skalle: [161, 220], nabb: [192, 230], nacke: [134, 244], hals: [88, 266], revben: [100, 286], framben: [104, 316], bakben: [72, 312], vingfinger: [58, 262] };

const HALS = ['hals', 'hals', ['The backbone', 'Ryggkotorna']], REV = ['revben', 'revben', ['The ribs', 'Revbenen']], SVANS = ['svans', 'svans', ['The tail', 'Svansen']], SKALLE = ['The skull', 'Skallen'], FRAMF = ['framfena', 'fena', ['The front flippers', 'Framfenorna']], BAKF = ['bakfena', 'fena', ['The back flippers', 'Bakfenorna']], NACKE = ['The neck', 'Halsen'], NABB = ['The beak', 'Näbben'];
export const DJUR2 = [
  { id: 'plesio', namn: ['Plesiosaurus', 'Plesiosaurus'], plats: 'havet', td: PLESIO_TD, ordning: PLESIO_ORDNING, mitt: PLESIO_MITT, stall: [[60, 92], [96, 76], [150, 56]],
    delar: [['skalle', 'plesioskalle', SKALLE], ['nacke', 'nacke', NACKE], HALS, REV, FRAMF, ['backen', 'backen', ['The hips', 'Bäckenet']], BAKF, SVANS] },
  { id: 'mosa', namn: ['Mosasaurus', 'Mosasaurus'], plats: 'havet', td: MOSA_TD, ordning: MOSA_ORDNING, mitt: MOSA_MITT, stall: [[42, 80], [100, 66], [158, 52]],
    delar: [['skalle', 'mosaskalle', SKALLE], ['kake', 'mosakake', ['The jaw', 'Käken']], HALS, REV, FRAMF, BAKF, SVANS, ['stjartfena', 'stjartfena', ['The tail fin', 'Stjärtfenan']]] },
  { id: 'ptera', namn: ['Pteranodon', 'Pteranodon'], plats: 'moln', td: PTERA_TD, ordning: PTERA_ORDNING, mitt: PTERA_MITT, stall: [[40, 50], [100, 76], [166, 78]],
    delar: [['skalle', 'pteraskalle', SKALLE], ['kam', 'kam', ['The crest', 'Kammen']], ['nabb', 'nabb', NABB], HALS, REV, ['vvinge', 'vinge', ['The left wing', 'Vänster vinge']], ['hvinge', 'vinge', ['The right wing', 'Höger vinge']], ['ben', 'ben', ['The legs', 'Benen']]] },
  { id: 'quetzal', namn: ['Quetzalcoatlus', 'Quetzalcoatlus'], plats: 'moln', td: QUETZAL_TD, ordning: QUETZAL_ORDNING, mitt: QUETZAL_MITT, stall: [[78, 60], [126, 34]],
    delar: [['skalle', 'quetzalskalle', SKALLE], ['nabb', 'quetzalnabb', NABB], ['nacke', 'nacke', NACKE], HALS, REV, ['framben', 'ben', ['The front legs', 'Frambenen']], ['bakben', 'ben', ['The back legs', 'Bakbenen']], ['vingfinger', 'vinge', ['The wing fingers', 'Vingfingrarna']]] },
];

// ---------- fynden i marken ----------
export const FYND2 = {
  plesioskalle: { w: 2, h: 1, im: spr(42, 24, F => { med(F, 4, 0, () => plesioSkalle(F, BONE, true)); jord(F, [[10, 21.6, 2.4], [30, 22.4, 2.4]]); }) },
  nacke: { w: 3, h: 1, im: spr(70, 22, F => { kotor(F, BONE, rakt(5, 65, 11, 3, 14), t => 3.6 - t * 1.2, () => 2.6, () => 1.4); jord(F, [[20, 19, 2.4], [50, 19.4, 2.2]]); }) },
  fena: { w: 2, h: 1, im: spr(48, 24, F => { fena(F, BONE, 5, 11, 0.06, 40, 4.2, 0); jord(F, [[14, 20, 2.4], [32, 21.6, 2]]); }) },
  mosaskalle: { w: 3, h: 1, im: spr(66, 26, F => { med(F, 3, -1, () => mosaSkalle(F, BONE, true)); jord(F, [[12, 23, 2.6]]); }) },
  mosakake: { w: 3, h: 1, im: spr(64, 22, F => { med(F, 3, -23, () => mosaKake(F, BONE, true)); jord(F, [[14, 14, 2.2], [44, 19.4, 2.6]]); }) },
  stjartfena: { w: 2, h: 2, im: spr(46, 46, F => { kotor(F, BONE, bana([[8, 41], [18, 34], [28, 27], [42, 22]], 11), t => 1.5 + t * 1.6, t => 7 + Math.sin(t * 3) * 14, t => 3 + Math.sin(t * 2.8) * 7); jord(F, [[14, 43, 2.8], [34, 41, 2.6]]); }) },
  pteraskalle: { w: 1, h: 1, im: spr(26, 22, F => { med(F, 0, 2, () => pteraSkalle(F, BONE, true)); jord(F, [[12, 19, 2.6]]); }) },
  kam: { w: 2, h: 1, im: spr(42, 24, F => { med(F, 2, -1, () => pteraKam(F, BONE, true)); jord(F, [[12, 18, 2.2], [30, 22, 2.6]]); }) },
  nabb: { w: 3, h: 1, im: spr(60, 24, F => { med(F, 4, 0, () => pteraNabb(F, BONE, true)); jord(F, [[14, 20, 2.4], [40, 22, 2.4]]); }) },
  vinge: { w: 3, h: 1, im: spr(70, 24, F => { F.part(); F.kedja([[50, 8, 1.8], [66, 14, 0.5]], BONE); rorben(F, BONE, 28, 14, 49, 8, 2.6, 2.1, 0); rorben(F, BONE, 5, 7, 27, 13, 3.4, 2.7, 0); jord(F, [[18, 18, 2.4], [46, 17, 2.4]]); }) },
  quetzalskalle: { w: 1, h: 1, im: spr(28, 24, F => { med(F, 0, 2, () => quetzalSkalle(F, BONE, true)); jord(F, [[12, 21, 2.6]]); }) },
  quetzalnabb: { w: 2, h: 2, im: spr(48, 38, F => { med(F, 2, 2, () => quetzalNabb(F, BONE, true)); jord(F, [[10, 24, 2.6], [26, 32, 2.8]]); }) },
};
