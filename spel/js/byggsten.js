// Byggstenarna till skeletten: kurvor, rörben, kotor, revben och tänder. Används av djur.js och djur2.js.
import { ramp, brus } from './form.js';
import { DEEP } from './bas.js';
export const r5 = (c, o) => ramp(c, 5, o);
export const HOL = r5(0x3a2626);
export const TAND = r5(0xf8f0d8, { mid: 1, cool: 40 });
export const med = (F, dx, dy, fn) => { F.ox += dx; F.oy += dy; fn(); F.ox -= dx; F.oy -= dy; };
// mjuk kurva genom punkterna, n prov: [x, y, tangentvinkel, t]
export function bana(p, n){ const out = [], g = i => p[Math.max(0, Math.min(p.length - 1, i))], f = (u, k) => { const i = Math.min(p.length - 2, Math.floor(u)), t = u - i, a = g(i - 1)[k], b = g(i)[k], c = g(i + 1)[k], d = g(i + 2)[k]; return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); };
  for(let i = 0; i < n; i++){ const u = i / (n - 1) * (p.length - 1), e = 0.02, x = f(u, 0), y = f(u, 1), u2 = Math.min(p.length - 1, u + e), u1 = Math.max(0, u - e); out.push([x, y, Math.atan2(f(u2, 1) - f(u1, 1), f(u2, 0) - f(u1, 0)), i / (n - 1)]); } return out; }
// rörben: smalt skaft och två ledknölar i varje ände
export function rorben(F, R, x0, y0, x1, y1, r0, r1, dl = 0){ const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a), ny = Math.cos(a), mx = (x0 + x1) / 2 + nx * r0 * 0.25, my = (y0 + y1) / 2 + ny * r0 * 0.25, m = (r0 + r1) * 0.36;
  F.part(); F.kedja([[x0, y0, r0 * 0.95], [x0 + (mx - x0) * 0.55, y0 + (my - y0) * 0.55, m * 1.05], [mx, my, m], [x1 + (mx - x1) * 0.45, y1 + (my - y1) * 0.45, m * 1.05], [x1, y1, r1 * 0.9]], R, { dl });
  for(const [x, y, r] of [[x0, y0, r0], [x1, y1, r1]]) for(const s of [-1, 1]) F.ell(x + nx * s * r * 0.55, y + ny * s * r * 0.55, r * 0.78, r * 0.78, R, { dl }); }
// kotor längs en kurva. r(t) = kroppens radie, tagg(t) = taggutskott uppåt, chev(t) = nedåt
export function kotor(F, R, b, r, tagg, chev, dl = 0){ for(const [x, y, a, t] of b){ let nx = Math.sin(a), ny = -Math.cos(a); if(ny > 0){ nx = -nx; ny = -ny; } const q = r(t), h = tagg ? tagg(t) : 0, k = chev ? chev(t) : 0, lut = -0.35;
    F.part(); if(k > 0.6) F.cap(x - nx * q, y - ny * q, x - nx * (q + k) - 1.2, y - ny * (q + k), 0.7, 0.45, R, { dl: dl - 0.15 });
    if(h > 0.6){ const tx = x + nx * (q + h) + lut * h * 0.4, ty = y + ny * (q + h); F.cap(x + nx * q * 0.5, y + ny * q * 0.5, tx, ty, Math.max(0.7, q * 0.48), Math.max(0.6, q * 0.4), R, { dl: dl + 0.05 }); }
    F.ell(x, y, q * 1.12, q, R, { dl, rot: a }); } }
// revben: bågar som går bakåt och sluter sig fram. s = 1 när djuret ser åt höger
export function revbur(F, R, b, len, dl, r = 1){ b.forEach(([x, y, , t]) => { const L = len(t); F.part(); F.kedja([[x + 0.6, y + 0.5, 1.3 * r], [x - L * 0.09, y + L * 0.22, 1.25 * r], [x - L * 0.15, y + L * 0.52, 1.35 * r], [x - L * 0.08, y + L * 0.8, 1.15 * r], [x + L * 0.05, y + L, 0.7 * r]], R, { dl }); }); }
export const tander = (F, pts, ner, ben) => { if(!ben) return; F.part({ shadow: false }); pts.forEach(([x, y, l]) => F.cap(x, y, x - 0.5, y + (ner ? l : -l), 1, 0.25, TAND, { dl: 0.15 })); };
export const dubbelbur = (F, R, b, len) => { revbur(F, R, b.map(([x, y, a, t]) => [x + 3, y + 1, a, t]), t => len(t) - 1, -0.42, 1.05); revbur(F, R, b, len, 0.02, 1.2); };
export const jord = (F, pts) => { F.part({ line: false }); for(const [x, y, r] of pts) F.ell(x, y, r * 2, r * 0.8, DEEP, { dl: 0.05, f: brus(0.4, 2) }); };
export const rakt = (x0, x1, y, b, n) => bana([[x0, y + b], [(x0 + x1) / 2, y - b], [x1, y + b * 0.4]], n);
