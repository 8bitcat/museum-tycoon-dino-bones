// Grafikprov i Drömgården-stilen: grävplatsen och museet.
// 1 bildpunkt = 2×2 skärmpixlar. Canvasen är 390×844 skärmpixlar (iPhone i punkter), allt placeras i bildpunkter.
// Ljus uppifrån vänster, 3–5 toner per material, sel-out-kontur på allt utom marken, varma skuggor.
(function(){
'use strict';
const A = window.ARK, PAL = A.PAL, J = PAL.jord, S = PAL.sten, T = PAL.tra, V = PAL.vitt, G = PAL.gul, W = PAL.vatten,
  GR = PAL.gras, SA = PAL.sand, PA = PAL.papper, R = PAL.rod, SK = PAL.skiffer, TAK = PAL.tak, BL = PAL.bla;
const LERA = [0xeab07c, 0xd08c5a, 0xac6a42, 0x84482e, 0x5c2e20];
const BEN = [0xfff8ec, 0xf6e7c8, 0xe0cca4, 0xbca078];             // konceptets benfärg #f6e7c8
const BARN = [0xfff0a0, 0xf6c454, 0xe8a83a, 0xc06c24, 0x8a4018];  // bärnsten (#e8a83a)
const SKUGGVAGG = 0x8a6a50;                                       // skelettets skugga på väggen
const h = A.hash;

// ---------- hjälpare ----------
function sp(w, hh, fn, kontur = true){ const P = A.Pix(w, hh); fn(P); if(kontur) P.kontur(); return P.canvas(); }
function put(g, c, x, y){ g.drawImage(c, Math.round(x) * 2, Math.round(y) * 2, c.width * 2, c.height * 2); }
// en bild ur rader med tecken; m = tecken → färg
function karta(rader, m){ return (P, ox = 1, oy = 1) => rader.forEach((r, y) => [...r].forEach((ch, x) => { if(m[ch] != null) P.px(ox + x, oy + y, m[ch]); })); }
const M = { w: T[0], W: T[1], m: T[2], M: T[3], s: S[0], S: S[1], d: S[2], D: S[3], b: BEN[0], B: BEN[1], n: BEN[2], N: BEN[3],
  y: G[0], Y: G[1], o: G[2], O: G[3], r: R[1], R: R[2], q: R[0], p: PA[0], P: PA[1], u: PA[2], U: PA[3], g: GR[0], G: GR[2],
  c: W[1], C: W[3], v: V[0], x: J[4], j: J[1], J: J[3], a: BARN[1], A: BARN[3], e: BARN[0], k: SK[1], K: SK[3] };

// ---------- ikoner (16×16 med sel-out) ----------
const IK = {};
IK.hacka = sp(18, 18, P => karta([
  '................',
  '.....sssss......',
  '...ssSSSSSsd....',
  '..sSdd...dSSd...',
  '.sSd....mw.dSd..',
  '.sd....mWw..dSd.',
  '.d....mWw....dd.',
  '.....mWw........',
  '....mWw.........',
  '...mWw..........',
  '..mWw...........',
  '.mWw............',
  '.MW.............',
  '.M..............'], M)(P));
IK.pensel = sp(18, 18, P => karta([
  '...........bb...',
  '..........bBBb..',
  '.........bBBBBb.',
  '........nBBBBBn.',
  '........nBBBBn..',
  '.......dsnBnn...',
  '......dSsd......',
  '.....mWdd.......',
  '....mWw.........',
  '...mWw..........',
  '..mWw...........',
  '.mWw............',
  '.MW.............',
  '.M..............'], M)(P));
IK.spade = sp(18, 18, P => karta([
  '..........wwWm..',
  '..........WmmM..',
  '...........mW...',
  '..........mW....',
  '.........mW.....',
  '........mW......',
  '.......mW.......',
  '....ssSdD.......',
  '...sSSSSdD......',
  '..sSSSSdD.......',
  '.sSSSSdD........',
  '.sSSSdD.........',
  '.SSddD..........',
  '..DD............'], M)(P));
IK.sond = sp(18, 18, P => karta([
  '.......yy.......',
  '......yYYo......',
  '......YkkO......',
  '......YkKO......',
  '.......oO.......',
  '.......mm.......',
  '.......Wm.......',
  '.......Wm.......',
  '.......Wm.......',
  '.......Wm.......',
  '......dSSd......',
  '......SsSd......',
  '.......dD.......',
  '........D.......'], M)(P));
IK.las = sp(12, 12, P => karta([
  '...dddd...',
  '..d....d..',
  '..d....d..',
  '.yYYYYYYo.',
  '.YYYxxYYo.',
  '.YYYxxYYo.',
  '.YYYYxYYo.',
  '.ooooooOO.'], M)(P));
IK.mynt = sp(14, 14, P => karta([
  '...yyyyy....',
  '..yYYYYYo...',
  '.yYybbbYYo..',
  '.YYbBBnYYo..',
  '.YYYnnYYYo..',
  '.YYbBnBnYo..',
  '.YYYYYYYOo..',
  '..oYYYYOo...',
  '...ooooo....'].map(r => r), M)(P, 1, 2));
IK.ben = sp(14, 12, P => karta([
  '.bb......bb.',
  'bBBb....bBBn',
  'bBBBbbbbBBBn',
  '.nBBBBBBBBn.',
  'bBBnnnnnnBBn',
  'nBNn....nNNn',
  '.nn......nn.'], M)(P, 1, 2));
IK.barn = sp(11, 12, P => karta([
  '...ee....',
  '..eaaa...',
  '.eaaaaA..',
  '.eaaxaaA.',
  '.aaaaaaA.',
  '.aaaaaAA.',
  '..aAAAA..',
  '...AAA...'], M)(P, 1, 2));
IK.snacka = sp(12, 12, P => karta([
  '...pppp...',
  '..pPPPPu..',
  '.pPuuuPPu.',
  '.PuPPPuPu.',
  '.PuPuuPPu.',
  '.PPuuPPuU.',
  '..PPPPuU..',
  '...uuUU...'], M)(P, 1, 2));
IK.skalle = sp(16, 13, P => karta([
  '...bbbbbb.....',
  '..bBBBBBBbb...',
  '.bBxxBBBBBBbb.',
  '.BBxBBBnBBBBBn',
  '.BBBBBnxnBBBnn',
  '..nBBBBBBBnBb.',
  '..nbnbnbnbnBn.',
  '...BBBBBBBBn..',
  '....nnnnnnn...'], M)(P, 1, 2));
IK.stjarna = sp(13, 13, P => karta([
  '.....y.....',
  '....yYo....',
  '....YYo....',
  'yyyYYYYooo.',
  '.YYYYYYYO..',
  '..YYYYYO...',
  '..YYoYYO...',
  '.YYo..oYO..',
  '.Yo....oO..'], M)(P, 1, 2));
IK.museum = sp(18, 16, P => karta([
  '.......yy.......',
  '.....ppPPpu.....',
  '...ppPPPPPPuu...',
  '.ppPPPPPPPPPPuu.',
  '.UUUUUUUUUUUUUU.',
  '..pu.pu.pu.pu...',
  '..pu.pu.pu.pu...',
  '..pu.pu.pu.pu...',
  '..pu.pu.pu.pu...',
  '.ppppppppppppu..',
  'PPPPPPPPPPPPPPu.',
  'UUUUUUUUUUUUUUU.'], M)(P, 1, 2));
IK.karta = sp(18, 16, P => karta([
  '.pppppppppppppu.',
  'pPPPPPPPPPPPPPPu',
  'pPPuPPPPPPrPrPPu',
  'pPPPuuPPPPPrPPPu',
  'pPPPPPuPPPrPrPPu',
  'pPPPPPPuuPPPPPPu',
  'pPPgPPPPPuuPPPPu',
  'pPgGgPPPPPPPPPPu',
  'pPPGPPPPPPPPPPPu',
  'uuuuuuuuuuuuuuuU'], M)(P, 1, 3));
IK.butik = sp(18, 16, P => karta([
  '..rrvvrrvvrrvv..',
  '.rRvvrRvvrRvvrR.',
  'rRRvvRRvvRRvvRRR',
  '.R..R..R..R..R..',
  '.m............m.',
  '.m...yy.......m.',
  '.m..yYYo..bb..m.',
  '.m..YYYo.bBBn.m.',
  'wwwwwwwwwwwwwwww',
  'WWWWWWWWWWWWWWWW',
  'MMMMMMMMMMMMMMMM'], M)(P, 1, 2));
IK.meny = sp(18, 16, P => { for(let i = 0; i < 3; i++){ P.rect(2, 3 + i * 4, 13, 2, T[3]); P.rect(2, 3 + i * 4, 13, 1, T[2]); } });

// ---------- mark ----------
function gras(P, x0, y0, w, hh, seed){
  for(let y = y0; y < y0 + hh; y++) for(let x = x0; x < x0 + w; x++) P.px(x, y, GR[1]);
  for(let cy = y0; cy < y0 + hh; cy += 5) for(let cx = x0; cx < x0 + w; cx += 6){
    const r = h(cx, cy, seed); if(r > 0.62) continue;
    const x = cx + Math.floor(h(cx, cy, seed + 1) * 5), y = cy + Math.floor(h(cx, cy, seed + 2) * 4);
    if(y >= y0 + hh - 1) continue;
    if(r < 0.32){ P.px(x, y, GR[0]); P.px(x + 2, y, GR[0]); P.px(x + 1, y + 1, GR[2]); P.px(x, y + 1, GR[2]); P.px(x + 2, y + 1, GR[2]); }
    else if(r < 0.5){ P.px(x, y, GR[2]); P.px(x + 1, y, GR[2]); }
    else if(r < 0.57){ P.px(x, y, V[0]); P.px(x, y + 1, GR[2]); }
    else { P.px(x, y, 0xffb0a0); P.px(x, y + 1, GR[2]); }
  }
}
// jordrutor: höjd 2 = orörd jord, 1 = lera (ett lager ner), 0 = botten (där benen ligger)
const RUT = 16;
function jordRuta(P, x0, y0, nivå, seed, grannar){
  const pal = nivå === 2 ? J : nivå === 1 ? LERA : [J[2], J[3], J[3], J[4], J[4]];
  for(let y = 0; y < RUT; y++) for(let x = 0; x < RUT; x++){
    let c = pal[1];
    const r = h(x0 + x, y0 + y, seed);
    if(r < 0.05) c = pal[2]; else if(r < 0.08) c = pal[0];
    if(nivå === 1 && (y + Math.floor(h(x0, y0 + y, 3) * 3)) % 6 === 0 && h(x0 + (x >> 2), y0 + y, 9) < 0.7) c = pal[2];
    if(nivå === 0 && r > 0.95) c = J[1];
    if(y === 0 || x === 0) c = nivå === 0 ? pal[1] : pal[0];
    if(y === RUT - 1 || x === RUT - 1) c = pal[2];
    P.px(x0 + x, y0 + y, c);
  }
  // småsten i orörd jord
  if(nivå === 2) for(let i = 0; i < 2; i++){ const sx = x0 + 3 + Math.floor(h(x0, y0, 20 + i) * 9), sy = y0 + 3 + Math.floor(h(x0, y0, 30 + i) * 9);
    if(h(x0, y0, 40 + i) < 0.6){ P.px(sx, sy, S[1]); P.px(sx + 1, sy, S[0]); P.px(sx, sy + 1, S[3]); P.px(sx + 1, sy + 1, S[2]); } }
  // väggen mot en högre granne norrut syns som en skuren yta, västerut kastar den skugga
  const [nN, nV] = grannar;
  if(nN > nivå){ const fp = nN === 2 ? J : LERA, k = (nN - nivå) * 3;
    for(let y = 0; y < k; y++) for(let x = 0; x < RUT; x++) P.px(x0 + x, y0 + y, y === k - 1 ? fp[4] : (y % 3 === 1 ? fp[3] : fp[2])); }
  if(nV > nivå){ for(let y = 0; y < RUT; y++){ const i = (y0 + y) * P.w + x0; P.d[i] = A.mix(P.d[i], 0x2a1c1e, 0.35); P.d[i + 1] = A.mix(P.d[i + 1], 0x2a1c1e, 0.18); } }
}

// ---------- föremål på grävplatsen ----------
const sten = sp(16, 14, P => {
  P.ellips(7, 7, 6, 5, S[2]); P.ellips(6, 6, 5, 4, S[1]); P.ellips(5, 5, 3, 2, S[0]); P.px(4, 4, V[0]);
  for(let x = 3; x < 12; x++) P.px(x, 11, S[3]); P.px(12, 9, S[3]); P.px(12, 10, S[3]); P.px(11, 10, S[3]);
  P.linje(8, 4, 10, 7, S[3]); P.px(10, 8, S[4]); P.px(7, 8, S[3]);
});
// käken: underkäke från sidan, tänderna uppåt, delvis kvar i jorden
const kake = sp(46, 16, P => {
  for(let x = 0; x < 40; x++){
    const t = x / 39, top = Math.round(8 - t * 3 - (x > 32 ? (x - 32) * 0.7 : 0)), bot = Math.round(10 + t * 2);
    for(let y = top; y <= bot; y++){ let c = BEN[1]; if(y === top) c = BEN[0]; else if(y >= bot - 1) c = BEN[2]; if(y === bot && x > 4) c = BEN[3]; P.px(x + 2, y + 1, c); }
  }
  // tänder
  for(let x = 3; x < 31; x += 3){ const hh = (x / 3) % 2 ? 2 : 3; for(let y = 0; y < hh; y++) P.px(x + 2, 8 - Math.round((x / 39) * 3) - y, y === hh - 1 ? BEN[0] : BEN[1]); P.px(x + 3, 8 - Math.round((x / 39) * 3) - 1, BEN[2]); }
  // hål och små gropar i benet
  P.rect(33, 8, 3, 2, J[4]); P.px(34, 8, J[3]); P.px(12, 10, BEN[2]); P.px(18, 10, BEN[2]); P.px(24, 11, BEN[2]);
  // jordklumpar som ligger kvar på benet
  for(const [x, y] of [[6, 12], [7, 12], [7, 11], [26, 13], [27, 13], [27, 12], [28, 13], [40, 12], [41, 12]]) P.px(x, y, J[3]);
});
const revben = sp(16, 12, P => { for(let i = 0; i < 12; i++){ const x = 2 + i, y = 3 + Math.round(Math.pow((i - 6) / 6, 2) * -4 + 4); P.px(x, y, BEN[1]); P.px(x, y + 1, BEN[2]); if(i < 5) P.px(x, y - 1, BEN[0]); } P.px(1, 5, BEN[0]); P.px(1, 6, BEN[1]); });
const larben = sp(20, 12, P => {   // lårbenet sticker upp ur leran
  P.ellips(4, 5, 3, 3, BEN[1]); P.ellips(3, 4, 2, 2, BEN[0]); P.ellips(4, 8, 3, 2, BEN[1]);
  P.rect(6, 5, 10, 3, BEN[1]); P.rect(6, 5, 10, 1, BEN[0]); P.rect(6, 7, 10, 1, BEN[2]);
  P.px(8, 6, BEN[2]); P.px(5, 9, BEN[2]); P.px(3, 9, BEN[2]);
});
const leraOver = sp(12, 9, P => { for(let y = 0; y < 7; y++) for(let x = 0; x < 9 - Math.abs(3 - y); x++) P.px(1 + x + Math.max(0, 3 - y), 1 + y, y === 0 ? LERA[0] : (h(x, y, 5) < 0.2 ? LERA[2] : LERA[1])); }, false);
const barnsten = sp(11, 13, P => {
  karta(['...ee....', '..eaaa...', '.eaaaaA..', '.eaaxaaA.', '.aaxxaaA.', '.aaaaaaA.', '..aaaaAA.', '..aAAAA..', '...AAA...'], M)(P, 1, 1);
  P.px(3, 3, V[0]); P.px(2, 4, BARN[0]);
});
const snacka = sp(14, 13, P => {
  P.ellips(6, 6, 5, 5, SA[1]); P.ellips(5, 5, 4, 4, SA[0]);
  const sp2 = [[6, 6], [7, 6], [7, 7], [6, 8], [5, 8], [4, 7], [4, 6], [4, 5], [5, 4], [6, 3], [7, 3], [8, 4], [9, 5], [9, 6], [9, 7], [9, 8], [8, 9], [7, 10]];
  sp2.forEach(([x, y]) => P.px(x, y, SA[3])); P.px(3, 3, V[0]);
  for(const [x, y] of [[2, 6], [3, 9], [6, 11], [10, 9], [11, 5]]) P.px(x, y, SA[2]);
});
const damm = sp(22, 16, P => {
  const puff = (cx, cy, r) => { P.ellips(cx, cy, r, r, SA[1]); P.ellips(cx - 1, cy - 1, r - 1, r - 1, SA[0]); P.px(cx - r + 2, cy - r + 2, V[0]); };
  puff(7, 9, 4); puff(13, 7, 3); puff(15, 11, 3); puff(10, 12, 2);
});
const glitter = sp(9, 9, P => { P.px(4, 1, V[0]); P.px(4, 2, G[0]); P.px(4, 3, V[0]); P.px(1, 4, G[0]); P.px(2, 4, V[0]); P.px(3, 4, V[0]); P.px(4, 4, V[0]); P.px(5, 4, V[0]); P.px(6, 4, V[0]); P.px(7, 4, G[0]); P.px(4, 5, V[0]); P.px(4, 6, G[0]); P.px(4, 7, V[0]); }, false);
const glitterL = sp(5, 5, P => { P.px(2, 1, V[0]); P.px(1, 2, V[0]); P.px(2, 2, V[0]); P.px(3, 2, V[0]); P.px(2, 3, V[0]); }, false);
const pinne = sp(6, 11, P => { P.rect(1, 1, 3, 8, T[1]); P.rect(1, 1, 1, 8, T[0]); P.rect(3, 1, 1, 8, T[3]); P.px(2, 9, T[2]); P.rect(1, 2, 3, 1, R[1]); });

// ---------- landskapet ovanför (Klippkusten) ----------
function himmel(P, y0, y1){
  for(let y = y0; y < y1; y++) for(let x = 0; x < P.w; x++){ const t = (y - y0) / (y1 - y0);
    P.px(x, y, t < 0.45 ? BL[0] : t < 0.52 ? ((x + y) % 2 ? BL[0] : W[0]) : W[0]); }
}
function moln(P, x, y, w){
  P.rect(x + 3, y, w - 8, 3, V[0]); P.rect(x, y + 3, w, 3, V[0]); P.rect(x + 5, y - 2, Math.floor(w / 3), 3, V[0]);
  P.rect(x + 1, y + 5, w - 2, 1, V[1]); P.rect(x + Math.floor(w / 2), y - 3, Math.floor(w / 4), 2, V[0]);
}
function hav(P, y0, y1){
  for(let y = y0; y < y1; y++) for(let x = 0; x < P.w; x++){
    let c = y === y0 ? W[0] : y < y0 + 4 ? W[1] : W[2];
    if(y > y0 + 1 && h(Math.floor(x / 4), y, 11) < 0.1 && (x % 4) < 3) c = y < y0 + 5 ? W[0] : W[1];
    P.px(x, y, c);
  }
}
const klippa = sp(84, 64, P => {
  // en sandstensklippa med gräs ovanpå, ljus mot vänster, skikt i stenen
  const top = x => Math.round(14 + Math.sin(x * 0.11) * 3 + (x < 16 ? (16 - x) * 1.3 : 0) + (x > 60 ? -(x - 60) * 0.3 : 0));
  for(let x = 0; x < 82; x++){ const t = top(x);
    for(let y = t; y < 62; y++){
      const d = y - t, lager = Math.floor((y + Math.floor(h(Math.floor(x / 7), 0, 4) * 2)) / 5) % 3;
      let c = [SA[1], SA[2], J[1]][lager];
      if(x < 18 + (y - 14) * 0.25) c = lager === 2 ? J[0] : SA[0];          // solsidan
      if(h(x, y, 7) < 0.04) c = J[2];
      if(d < 4) c = d === 0 ? GR[0] : d < 3 ? GR[1] : GR[2];
      if(d === 3 && h(x, 1, 2) < 0.45) c = GR[2]; else if(d === 3) c = SA[2];
      P.px(x + 1, y + 1, c);
    }
  }
  for(let x = 6; x < 80; x += 9){ const t = top(x) + 8; P.linje(x + 1, t + 6, x + 3, t + 16, SA[3]); }
});
const klippaFjarran = sp(60, 30, P => {
  for(let x = 0; x < 58; x++){ const t = Math.round(10 + Math.sin(x * 0.16 + 1) * 4 + Math.max(0, x - 40) * 0.6);
    for(let y = t; y < 28; y++) P.px(x + 1, y + 1, y - t < 2 ? 0x9cc88a : (y % 5 === 0 ? 0xc0b298 : 0xd8c8a8)); }
}, false);
const talt = sp(42, 32, P => {
  for(let y = 0; y < 26; y++){ const half = Math.round(y * 0.78) + 1;
    for(let x = -half; x <= half; x++){ let c = x < 0 ? PA[1] : PA[2]; if(x === -half) c = PA[0]; if(x === half) c = PA[3]; if(Math.abs(x) < 2 && y > 12) c = J[4]; if(Math.abs(x) === 2 && y > 12) c = PA[3];
      P.px(21 + x, 4 + y, c); } }
  P.rect(20, 1, 2, 5, T[2]); P.rect(22, 1, 5, 3, R[1]); P.rect(22, 1, 5, 1, R[0]);
  P.px(20, 19, J[3]); P.px(22, 19, J[3]);
});
const lada = sp(20, 16, P => {
  P.rect(1, 4, 17, 10, T[1]); P.rect(1, 4, 17, 1, T[0]); P.rect(1, 13, 17, 1, T[3]); P.rect(1, 8, 17, 1, T[2]); P.rect(1, 4, 1, 10, T[0]); P.rect(17, 4, 1, 10, T[3]);
  P.rect(4, 1, 7, 3, BEN[1]); P.rect(4, 1, 7, 1, BEN[0]); P.ellips(4, 2, 1, 1, BEN[1]); P.ellips(11, 2, 1, 1, BEN[2]);  // ett ben på lådan
});

// ---------- UI ----------
function pergament(w, hh){ return sp(w, hh, P => {
  P.rect(1, 1, w - 2, hh - 2, PA[4]); P.rect(2, 2, w - 4, hh - 4, PA[0]); P.rect(2, hh - 4, w - 4, 2, PA[2]); P.rect(2, 2, w - 4, 1, 0xfffaee);
  for(const [x, y] of [[3, 3], [w - 4, 3], [3, hh - 5], [w - 4, hh - 5]]) P.px(x, y, PA[3]);
}); }
function tra(w, hh, vald){ return sp(w, hh, P => {
  const f = vald ? [G[0], G[1], G[2], G[3]] : [T[1], T[2], T[3], T[4]];
  P.rect(1, 1, w - 2, hh - 2, f[2]); P.rect(2, 2, w - 4, hh - 5, f[0]); P.rect(3, 3, w - 6, hh - 7, f[1]);
  P.rect(2, hh - 3, w - 4, 2, f[3]);
  if(!vald) for(let x = 3; x < w - 3; x++) if(h(x, 1, 3) < 0.25) P.px(x, 3 + Math.floor(h(x, 2, 3) * (hh - 8)), T[2]);
}); }
function plank(w, hh){ return sp(w, hh, P => { P.rect(1, 1, w - 2, hh - 2, T[2]); P.rect(1, 1, w - 2, 1, T[0]); P.rect(1, 2, w - 2, hh - 4, T[1]); P.rect(1, hh - 2, w - 2, 1, T[3]);
  P.px(3, Math.floor(hh / 2), T[3]); P.px(w - 4, Math.floor(hh / 2), T[3]); }); }
function mätare(w, frac, f = [GR[0], GR[1], GR[3]]){ return sp(w, 6, P => { P.rect(1, 1, w - 2, 4, J[4]); const fw = Math.round((w - 4) * frac); P.rect(2, 2, fw, 2, f[1]); P.rect(2, 2, fw, 1, f[0]); }); }
function bubbla(w, hh, svans, upp){ return sp(w + 2, hh + 6, P => {
  const o = upp ? 5 : 0;
  P.rect(2, 1 + o, w - 2, hh, V[0]); P.rect(1, 2 + o, w, hh - 2, V[0]); P.rect(2, hh + o, w - 2, 1, V[2]); P.rect(w, 3 + o, 1, hh - 3, V[1]);
  for(let i = 0; i < 4; i++) upp ? P.rect(svans + i, 5 - i, 4 - i, 1, V[0]) : P.rect(svans + i, hh + 1 + i, 4 - i, 1, i === 3 ? V[2] : V[0]);
}); }

// ---------- figurer ----------
const RUTH = { body: 1, skin: 0, hair: 7, hcol: 5, hat: 0, hatc: 2, top: 20, tcol: 16, bot: 12, bcol: 2, acc: 2 };
const BES = [
  { body: 0, skin: 2, hair: 0, hcol: 2, hat: 16, hatc: 1, top: 2, tcol: 4, bot: 3, bcol: 0, acc: 3 },     // barn i dinosauriehuva
  { body: 1, skin: 1, hair: 4, hcol: 0, hat: 3, hatc: 0, top: 4, tcol: 7, bot: 2, bcol: 4, acc: 16 },
  { body: 0, skin: 3, hair: 5, hcol: 3, hat: 1, hatc: 4, top: 15, tcol: 0, bot: 1, bcol: 1, acc: 3 },
  { body: 1, skin: 4, hair: 6, hcol: 3, hat: 3, hatc: 0, top: 18, tcol: 3, bot: 1, bcol: 10, acc: 6 },
  { body: 0, skin: 0, hair: 10, hcol: 1, hat: 3, hatc: 0, top: 13 - 9, tcol: 14, bot: 4, bcol: 11, acc: 2 },
  { body: 1, skin: 2, hair: 11, hcol: 0, hat: 7, hatc: 7, top: 1, tcol: 6, bot: 0, bcol: 0, acc: 0 },
];
function fig(g, look, anim, dir, fi, x, y){ const sk = sp(16, 6, P => P.skugga(8, 3, 6, 2, 0.26), false); put(g, sk, x - 8, y - 3); FIGUR.rita(g, look, anim, dir, fi, x * 2, y * 2); }

// ---------- text (HTML-lager i Pix-typsnittet) ----------
function txt(lager, s, x, y, o = {}){
  const d = document.createElement('div'); d.className = 'tx'; d.textContent = s;
  Object.assign(d.style, { left: x * 2 + 'px', top: y * 2 + 'px', fontSize: (o.st || 14) + 'px', color: o.f || '#3a2620' });
  if(o.c){ d.style.transform = 'translateX(-50%)'; d.style.textAlign = 'center'; }
  if(o.r){ d.style.transform = 'translateX(-100%)'; }
  if(o.w) d.style.width = o.w * 2 + 'px', d.style.whiteSpace = 'normal';
  if(o.sk) d.style.textShadow = '0 2px 0 ' + o.sk;
  lager.appendChild(d);
}

// ---------- gemensam HUD ----------
function hud(g, L, extra){
  put(g, pergament(118, 22), 3, 24);
  put(g, IK.mynt, 7, 27); txt(L, '340', 23, 28.5, { st: 17 });
  put(g, IK.spade, 52, 27); txt(L, '12/20', 69, 28.5, { st: 17 });
  if(extra) extra();
  put(g, tra(24, 22), 168, 24); put(g, IK.meny, 171, 27);
}
function nav(g, L, vald){
  const k = [['museum', 'Museum'], ['karta', 'Karta'], ['butik', 'Butik']];
  if(vald === 'museum') k[0] = ['spade', 'Gräv'];
  k.forEach(([ik, s], i) => { const x = 5 + i * 64; put(g, tra(58, 26, false), x, 352); put(g, IK[ik], x + 4, 356); txt(L, s, x + 22, 358, { st: 15, f: '#fff8ec', sk: '#56321e' }); });
}

// =============== skärm 1: grävplatsen ===============
function gravplats(c, L){
  const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  const B = A.Pix(195, 422);
  himmel(B, 0, 60); moln(B, 18, 12, 30); moln(B, 120, 8, 24); moln(B, 82, 30, 18);
  hav(B, 58, 84);
  for(let x = 0; x < 195; x++){ P2(B, x, 84, V[0]); P2(B, x, 85, SA[0]); P2(B, x, 86, SA[1]); P2(B, x, 87, SA[1]); }
  gras(B, 0, 88, 195, 334, 5);
  // grävytan: en grund grop med en kant av jord runt rutnätet
  const GX = 17, GY = 104, NC = 10, NR = 9;
  B.rect(GX - 3, GY - 3, NC * RUT + 6, NR * RUT + 6, J[3]); B.rect(GX - 3, GY - 3, NC * RUT + 6, 1, J[0]); B.rect(GX - 3, GY - 3, 1, NR * RUT + 6, J[0]);
  B.rect(GX - 2, GY - 2, NC * RUT + 4, 2, J[1]); B.rect(GX - 2, GY - 2, 2, NR * RUT + 4, J[1]);
  const HJ = ['2222222222', '2211222s22', '2110001222', '21000111s2', 's211101122', '2221122122', '22s2222112', '22222s2212', '2s22222222'];
  const niv = (r, k) => r < 0 || k < 0 || r >= NR || k >= NC ? 2 : (HJ[r][k] === 's' ? 2 : +HJ[r][k]);
  for(let r = 0; r < NR; r++) for(let k = 0; k < NC; k++) jordRuta(B, GX + k * RUT, GY + r * RUT, niv(r, k), 1, [niv(r - 1, k), niv(r, k - 1)]);
  B.canvas(); put(g, B.canvas(), 0, 0);
  // snöre runt rutnätet och pinnar i hörnen
  g.fillStyle = '#fff8ec';
  for(const [x, y, w, hh] of [[GX - 1, GY - 1, NC * RUT + 2, 0], [GX - 1, GY + NR * RUT, NC * RUT + 2, 0], [GX - 1, GY - 1, 0, NR * RUT + 2], [GX + NC * RUT, GY - 1, 0, NR * RUT + 2]])
    g.fillRect(x * 2, y * 2, Math.max(1, w) * 2, Math.max(1, hh) * 2);
  for(const [x, y] of [[GX - 4, GY - 8], [GX + NC * RUT - 1, GY - 8], [GX - 4, GY + NR * RUT - 6], [GX + NC * RUT - 1, GY + NR * RUT - 6]]) put(g, pinne, x, y);
  // stenar på orörda rutor
  for(let r = 0; r < NR; r++) for(let k = 0; k < NC; k++) if(HJ[r][k] === 's') put(g, sten, GX + k * RUT, GY + r * RUT + 1);
  // fynden
  put(g, kake, GX + 3 * RUT - 2, GY + 2 * RUT - 1);
  put(g, glitter, GX + 3 * RUT + 2, GY + 2 * RUT - 4); put(g, glitterL, GX + 5 * RUT + 6, GY + 2 * RUT + 2);
  put(g, revben, GX + 2 * RUT, GY + 3 * RUT + 3);
  put(g, barnsten, GX + 6 * RUT + 3, GY + 4 * RUT + 2); put(g, glitterL, GX + 6 * RUT + 9, GY + 4 * RUT + 1);
  put(g, snacka, GX + 4 * RUT + 1, GY + 5 * RUT + 2);
  put(g, larben, GX + 8 * RUT - 6, GY + 6 * RUT + 3); put(g, leraOver, GX + 8 * RUT + 6, GY + 6 * RUT + 4);
  put(g, damm, GX + 7 * RUT + 6, GY + 6 * RUT - 8);
  put(g, IK.pensel, GX + 8 * RUT + 2, GY + 6 * RUT - 14);
  // landskapet
  put(g, klippaFjarran, -4, 46);
  put(g, klippa, 116, 30);
  put(g, talt, 146, 66); put(g, sp(26, 8, P => P.skugga(13, 4, 12, 3, 0.26), false), 154, 92);
  put(g, lada, 128, 82);
  fig(g, RUTH, 'wave', 0, 1, 20, 97);
  // HUD och bubbla
  hud(g, L);
  put(g, plank(104, 14), 46, 48); txt(L, 'KLIPPKUSTEN · Lager 2', 98, 50, { st: 14, f: '#fff8ec', c: 1, sk: '#56321e' });
  put(g, bubbla(98, 22, 4), 30, 66);
  txt(L, 'Där! En käke. Resten av djuret ligger här någonstans.', 35, 68.5, { st: 12, w: 92 });
  // väska och skelett
  put(g, pergament(189, 38), 3, 254);
  txt(L, 'Väska', 9, 258, { st: 14 });
  put(g, IK.ben, 8, 270); txt(L, '3', 24, 271, { st: 15 });
  put(g, IK.barn, 33, 270); txt(L, '1', 45, 271, { st: 15 });
  put(g, IK.snacka, 54, 270); txt(L, '1', 67, 271, { st: 15 });
  put(g, IK.skalle, 80, 259); txt(L, 'T-rex', 98, 258, { st: 14 }); txt(L, '4/8 ben', 186, 258, { st: 14, r: 1 });
  put(g, sp(104, 10, P => { for(let i = 0; i < 8; i++){ const x = 1 + i * 13; P.rect(x, 1, 11, 7, i < 4 ? BEN[2] : J[3]); P.rect(x + 1, 2, 9, 5, i < 4 ? BEN[1] : 0x8a6a50); if(i < 4) P.rect(x + 1, 2, 9, 1, BEN[0]); } }), 82, 274);
  // verktyg
  const verk = [['hacka', 'Hacka'], ['pensel', 'Pensel'], ['spade', 'Spade'], ['sond', 'Ljudsond']];
  verk.forEach(([ik, s], i) => { const x = 14 + i * 44; put(g, tra(30, 30, i === 1), x, 298); put(g, IK[ik], x + 6, 303);
    txt(L, s, x + 15, 329, { st: 12, c: 1, f: i === 3 ? '#8a6a50' : '#3a2620' }); if(i === 3) put(g, IK.las, x + 20, 296); });
  nav(g, L);
}
function P2(P, x, y, c){ P.px(x, y, c); }

// =============== skärm 2: museet i genomskärning ===============
// T-rexens delar. Varje del ritas antingen som ben (finns) eller som skugga på väggen (saknas).
const SKALLE = [
  '....bbbbbbb...................',
  '..bbBBBBBBBbbbbb..............',
  '.bBBBxxBBBBBBBBBbbbbb.........',
  '.BBBxxxxBBBBBBBBBBBBBbbbb.....',
  'bBBBxxxxBBxxxxxBBBBBBBBBBbb...',
  'BBBBBxxBBxxxxxxxBBBBBBBBBBBb..',
  'BBBBBBBBBxxxxxxBBBBBBBxBBBBBb.',
  'nBBBBBBBBBBBBBBBBBBBBBBBBBBBBn',
  '.nnBBBBBnnBBBBBBBBBBBBBBBBBBn.',
  '..nnnnnnnnnnnnnnnnnnnnnnnnnn..',
  '...v.v.v.v.v.v.v.v.v.v.v.v....',
  '.....v...v...v...v...v........'];
const KAKE = [
  '...v.v.v.v.v.v.v.v.v.v.v......',
  '..bbbbbbbbbbbbbbbbbbbbbbbbb...',
  '.bBBBBxxBBBBBBBBBBBBBBBBBBn...',
  '.BBBBxxxBBBBBBBBBBBBBBBnn.....',
  '..nBBBBBBBBBBBBBBBnnnn........',
  '...nnnnnnnnnnnnnn.............'];
const DELAR = {
  skalle(P, c){ karta(SKALLE, c.ben ? { b: c[0], B: c[1], n: c[2], x: J[4], v: V[0] } : { b: c[1], B: c[1], n: c[1], x: c[1], v: c[1] })(P, 132, 22); },
  kake(P, c){ karta(KAKE, c.ben ? { b: c[0], B: c[1], n: c[2], x: J[4], v: V[0] } : { b: c[1], B: c[1], n: c[1], x: c[1], v: c[1] })(P, 133, 34); },
  hals(P, c){ for(let i = 0; i < 6; i++){ const x = 120 + i * 3.4, y = 38 - i * 1.5; P.ellips(x, y, 2, 3, c[1]); if(c.ben){ P.px(x - 1, y - 2, c[0]); P.px(x, y + 2, c[2]); P.px(x + 1, y - 4, c[1]); P.px(x + 1, y - 5, c[1]); } } },
  rygg(P, c){ for(let i = 0; i < 9; i++){ const x = 116 - i * 5, y = 44 - Math.sin(i / 8 * Math.PI) * 6; P.ellips(x, y, 3, 2, c[1]); P.rect(x - 1, y - 5, 2, 4, c[1]);
      if(c.ben){ P.px(x - 1, y - 1, c[0]); P.px(x - 1, y - 5, c[0]); P.px(x + 1, y + 1, c[2]); } } },
  revben(P, c){ for(let i = 0; i < 7; i++){ const x0 = 112 - i * 5, y0 = 46 - Math.sin((i + 1) / 8 * Math.PI) * 6, len = 18 - Math.abs(i - 3) * 2;
      for(let t = 0; t < len; t++){ const x = x0 - Math.round(t * 0.25) + Math.round(Math.sin(t / len * Math.PI) * 2), y = y0 + t; P.px(x, y, c[1]); P.px(x + 1, y, c.ben ? c[2] : c[1]); if(c.ben && t < 3) P.px(x, y, c[0]); } } },
  backen(P, c){ P.ellips(72, 50, 8, 6, c[1]); P.rect(66, 54, 4, 10, c[1]); P.rect(76, 52, 3, 8, c[1]); if(c.ben){ P.ellips(70, 48, 4, 3, c[0]); P.ellips(73, 51, 2, 2, J[4]); P.rect(66, 62, 4, 1, c[2]); } },
  ben1(P, c){ // benet närmast oss
    const k = (x0, y0, x1, y1, r) => { for(let t = 0; t <= 1; t += 0.04){ const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; P.ellips(Math.round(x), Math.round(y), r, r, c[1]); } };
    k(84, 54, 94, 74, 5); k(94, 74, 88, 94, 3); k(88, 94, 90, 103, 2); P.ellips(94, 75, 4, 4, c[1]);
    P.rect(84, 103, 14, 3, c[1]); P.rect(96, 104, 3, 2, c[1]);
    if(c.ben){ P.linje(80, 52, 88, 70, c[0]); P.linje(81, 52, 89, 70, c[0]); P.linje(91, 78, 86, 92, c[0]); P.rect(84, 105, 14, 1, c[2]); for(let x = 86; x < 98; x += 4) P.px(x, 103, c[0]); P.px(96, 76, c[2]); P.px(97, 75, c[2]);
      P.linje(97, 60, 99, 71, c[2]); }
  },
  ben2(P, c){ const k = (x0, y0, x1, y1, r) => { for(let t = 0; t <= 1; t += 0.04) P.ellips(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t), r, r, c[1]); };
    k(70, 56, 64, 76, 5); k(64, 76, 70, 94, 3); k(70, 94, 66, 103, 2); P.rect(58, 103, 14, 3, c[1]); },
  armar(P, c){ P.linje(118, 52, 124, 58, c[1]); P.linje(119, 52, 125, 58, c[1]); P.linje(124, 58, 127, 56, c[1]); P.px(128, 55, c[1]); },
  svans(P, c){ for(let i = 0; i < 13; i++){ const x = 62 - i * 4, y = 46 + i * 0.8 + Math.sin(i / 4) * 2, r = Math.max(1, 3.4 - i / 5); P.ellips(Math.round(x), Math.round(y), Math.round(r + 0.4), Math.round(r), c[1]); if(c.ben) P.px(Math.round(x) - 1, Math.round(y - r), c[0]); } },
};
const FINNS = ['skalle', 'hals', 'rygg', 'revben', 'ben1', 'armar'], SAKNAS = ['kake', 'backen', 'ben2', 'svans'];
function trex(){
  const skugga = sp(172, 112, P => { const c = [SKUGGVAGG, SKUGGVAGG, SKUGGVAGG]; for(const k of Object.keys(DELAR)) DELAR[k](P, c); }, false);
  const ben = sp(172, 112, P => { const c = [BEN[0], BEN[1], BEN[2]]; c.ben = true; for(const k of FINNS) DELAR[k](P, c); });
  const stod = sp(172, 112, P => { for(const x of [72, 116, 146]){ const y0 = x === 146 ? 40 : x === 116 ? 46 : 58; P.rect(x, y0, 2, 107 - y0, SK[2]); P.rect(x, y0, 1, 107 - y0, SK[1]); } });
  return { skugga, ben, stod };
}
function museum(c, L){
  const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  const B = A.Pix(195, 422);
  himmel(B, 0, 70); moln(B, 10, 16, 26); moln(B, 150, 10, 22);
  gras(B, 0, 290, 195, 132, 8);
  // stig fram till dörren
  for(let y = 296; y < 340; y++) for(let x = 8 + Math.round((y - 296) * 0.1); x < 30 + Math.round((y - 296) * 0.5); x++) B.px(x, y, h(x, y, 2) < 0.1 ? SA[2] : SA[1]);
  put(g, B.canvas(), 0, 0);
  // byggnaden: tak, väggar, våningar
  const hus = sp(195, 300, P => {
    // takets genomskärning (tegel) och vinden
    for(let y = 20; y < 66; y++){ const half = Math.round((y - 20) * 2.1);
      for(let x = 97 - half; x <= 97 + half; x++){ if(x < 1 || x > 193) continue;
        const kant = Math.min(x - (97 - half), (97 + half) - x);
        let c = kant < 7 ? ((y + (x >> 2)) % 3 === 0 ? TAK[2] : TAK[1]) : (((x - 3) % 8 === 0) ? T[3] : T[2]);
        if(kant < 7 && kant === 0) c = TAK[3]; if(kant < 7 && (y % 3 === 0)) c = TAK[0];
        if(kant >= 7 && kant < 9) c = T[4];
        P.px(x, y, c); } }
    P.rect(0, 64, 195, 4, T[3]); P.rect(0, 64, 195, 1, T[1]);
    // väggarna i genomskärning
    const vagg = (y0, y1, ljus, mork) => { for(let y = y0; y < y1; y++) for(let x = 8; x < 187; x++){ let c = ljus; if(((x - 8) % 24 < 1) && y > y1 - 18) c = mork; if(y > y1 - 18) c = (y === y1 - 18) ? T[0] : ((x % 12 === 0) ? T[3] : T[2]); P.px(x, y, c); } };
    vagg(68, 196, V[1], V[2]); vagg(204, 288, SA[0], SA[1]);
    for(let y = 68; y < 196; y += 6) for(let x = 8; x < 187; x++) if(h(x >> 3, y, 1) < 0.15) P.px(x, y, V[2]);
    // ytterväggarna i genomskärning: stenblock i förband, ljusare till vänster
    const block = (x, y, x0, ljus) => { const rad = y >> 2, off = rad % 2 ? 3 : 0, fog = (y & 3) === 3 || ((x - x0 + off) % 6) === 5;
      return fog ? S[3] : ((y & 3) === 0 ? (ljus ? S[0] : S[1]) : (ljus ? S[1] : S[2])); };
    for(let y = 68; y < 296; y++){ for(let x = 1; x < 8; x++) P.px(x, y, block(x, y, 1, true)); for(let x = 187; x < 194; x++) P.px(x, y, block(x, y, 187, false)); }
    P.rect(1, 196, 193, 8, T[2]); P.rect(1, 196, 193, 1, T[0]); P.rect(1, 203, 193, 1, T[4]); P.rect(1, 200, 193, 1, T[3]);
    P.rect(1, 288, 193, 8, S[2]); P.rect(1, 288, 193, 1, S[0]); for(let x = 4; x < 194; x += 10) P.rect(x, 289, 1, 7, S[3]);
    // golvplankor
    // fönster med himmel och ljus reflex
    for(const x of [22, 160]){ P.rect(x, 84, 14, 22, T[3]); P.rect(x + 1, 85, 12, 20, W[0]); P.rect(x + 1, 95, 12, 1, T[2]); P.rect(x + 7, 85, 1, 20, T[2]);
      P.px(x + 2, 86, V[0]); P.px(x + 3, 87, V[0]); P.px(x + 2, 88, V[0]); P.rect(x - 1, 106, 16, 2, T[1]); P.rect(x + 1, 82, 12, 2, T[2]); P.ellips(x + 7, 83, 6, 2, T[2]); }
    // tavla med en långhals i nedre salen
    const tv = 12;   // tavlan flyttad åt höger så att entréskylten får plats
    P.rect(66 + tv, 212, 52, 30, T[3]); P.rect(67 + tv, 213, 50, 28, T[1]); P.rect(69 + tv, 215, 46, 24, 0x9ccfe0); P.rect(69 + tv, 233, 46, 6, 0x9cc88a);
    for(let i = 0; i < 26; i++){ const x = 76 + tv + i, y = 230 - Math.round(Math.sin(Math.min(1, i / 18) * Math.PI / 2) * 10) + (i > 20 ? (i - 20) : 0); P.rect(x, y, 1, 235 - y, 0x5e8f9a); }
    P.rect(98 + tv, 218, 6, 4, 0x5e8f9a); P.rect(102 + tv, 219, 3, 2, 0x5e8f9a); for(const x of [80, 86, 92]) P.rect(x + tv, 235, 2, 4, 0x4a7480); P.rect(70 + tv, 226, 8, 2, 0x5e8f9a);
    P.px(70 + tv, 216, V[0]); P.px(71 + tv, 217, V[0]);
    // skorsten
    P.rect(150, 22, 10, 22, S[2]); P.rect(150, 22, 2, 22, S[1]); P.rect(148, 20, 14, 3, S[3]); P.rect(148, 20, 14, 1, S[1]);
  });
  put(g, hus, 0, 0);
  // podiet och T-rexen
  const tx = trex(); put(g, tx.skugga, 2, 82); put(g, tx.stod, 2, 82); put(g, tx.ben, 2, 82);
  put(g, sp(132, 10, P => { P.rect(1, 1, 130, 8, S[2]); P.rect(1, 1, 130, 1, S[0]); P.rect(1, 2, 130, 2, S[1]); P.rect(1, 8, 130, 1, S[3]); }), 30, 187);
  put(g, sp(16, 10, P => { P.rect(1, 1, 14, 7, PA[0]); P.rect(1, 7, 14, 1, PA[3]); P.px(3, 3, J[4]); P.px(6, 3, J[4]); P.rect(9, 3, 4, 1, J[3]); P.rect(3, 5, 9, 1, PA[3]); }), 88, 188);
  put(g, bubbla(50, 12, 14, true), 136, 128); txt(L, 'Käken saknas', 162, 135, { st: 11, c: 1 });
  // lampor
  for(const x of [52, 142]) put(g, sp(10, 16, P => { P.rect(4, 1, 1, 7, J[4]); P.rect(2, 8, 5, 3, G[2]); P.rect(1, 10, 7, 2, G[1]); P.rect(2, 10, 3, 1, G[0]); P.px(4, 12, 0xfff0a0); }), x, 67);
  // besökare uppe
  fig(g, BES[0], 'jubel', 0, 2, 176, 196);
  fig(g, BES[1], 'wave', 3, 1, 16, 196);
  fig(g, BES[2], 'idle', 2, 0, 140, 197);
  // nedre salen: dörren, kassan, montern, triceratops-skallen
  put(g, sp(22, 44, P => { P.rect(1, 1, 20, 42, T[3]); P.rect(3, 3, 16, 40, 0x9ccfe0); P.rect(3, 33, 16, 10, 0x9cc88a); P.rect(3, 3, 16, 1, T[4]);
    P.rect(15, 5, 6, 38, T[1]); P.rect(15, 5, 1, 38, T[0]); P.rect(20, 5, 1, 38, T[3]); P.px(16, 24, G[1]); }), 7, 246);
  fig(g, RUTH, 'wave', 0, 2, 50, 278);
  put(g, sp(40, 20, P => { P.rect(1, 1, 38, 4, T[0]); P.rect(1, 5, 38, 14, T[2]); P.rect(1, 5, 38, 1, T[3]); for(let x = 6; x < 38; x += 8) P.rect(x, 7, 1, 11, T[3]); P.rect(4, 8, 8, 6, PA[1]); }), 30, 268);
  put(g, sp(26, 26, P => { P.rect(1, 1, 24, 18, SK[3]); P.rect(2, 2, 22, 16, 0xcfe8f0); P.linje(4, 15, 12, 3, V[0]); P.linje(6, 16, 13, 6, V[0]);
    P.rect(1, 18, 24, 7, T[2]); P.rect(1, 18, 24, 1, T[0]); }), 84, 262);
  put(g, barnsten, 90, 268); put(g, snacka, 96, 270);
  put(g, sp(34, 30, P => {   // triceratops-skalle på en sockel
    P.rect(9, 20, 16, 9, S[1]); P.rect(9, 20, 16, 1, S[0]); P.rect(9, 28, 16, 1, S[3]);
    P.ellips(17, 10, 12, 8, BEN[2]); P.ellips(16, 9, 10, 6, BEN[1]); for(let i = 0; i < 7; i++) P.px(6 + i * 3.3, 2 + Math.abs(3 - i) * 0.6, BEN[0]);
    P.ellips(17, 14, 5, 5, BEN[1]); P.linje(13, 12, 7, 5, BEN[0]); P.linje(21, 12, 27, 5, BEN[0]); P.px(17, 8, BEN[0]); P.px(17, 7, BEN[0]);
    P.ellips(15, 13, 1, 1, J[4]); P.ellips(19, 13, 1, 1, J[4]); P.rect(15, 18, 5, 2, BEN[2]); P.px(17, 19, BEN[3]);
  }), 146, 259);
  fig(g, BES[3], 'walk', 3, 3, 72, 288);
  fig(g, BES[4], 'idle', 1, 0, 120, 288);
  fig(g, BES[5], 'walk', 3, 5, 20, 288);
  // mynt som flyger upp
  const plus = (x, y) => { put(g, IK.mynt, x, y); txt(L, '+5', x + 14, y + 1, { st: 15, f: '#fff0a0', sk: '#8a4018' }); };
  plus(64, 252); plus(150, 160);
  // skyltar
  put(g, plank(64, 14), 65, 54); txt(L, 'MUSEUM', 97, 56, { st: 14, f: '#fff8ec', c: 1, sk: '#56321e' });
  put(g, plank(34, 12), 33, 216); put(g, IK.mynt, 35, 215); txt(L, 'Entré 5', 58, 217.5, { st: 11, f: '#fff8ec', c: 1, sk: '#56321e' });
  hud(g, L, () => { put(g, IK.stjarna, 98, 27); txt(L, '3', 112, 28.5, { st: 17 }); });
  // panel: skelettet
  put(g, pergament(189, 40), 3, 304);
  put(g, IK.skalle, 8, 309); txt(L, 'T-rex · 4 av 8 ben', 26, 309, { st: 14 });
  put(g, sp(92, 10, P => { for(let i = 0; i < 8; i++){ const x = 1 + i * 11; P.rect(x, 1, 9, 7, i < 4 ? BEN[2] : J[3]); P.rect(x + 1, 2, 7, 5, i < 4 ? BEN[1] : 0x8a6a50); if(i < 4) P.rect(x + 1, 2, 7, 1, BEN[0]); } }), 8, 325);
  put(g, tra(80, 26, true), 108, 312); txt(L, 'Pussla in (3)', 148, 318, { st: 14, c: 1 });
  nav(g, L, 'museum');
}

window.PROV_DG = { gravplats, museum };
})();
