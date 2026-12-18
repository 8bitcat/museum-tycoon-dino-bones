// Museum Tycoon: Dino Bones – spelbart prov i Pixel Heroes-stilen.
// Loopen: gräv fram ben på Klippkusten (spade, pensel, hacka) → åk hem och pussla in dem → besökarna betalar entré
// i kassan → handla bättre verktyg i Fältbutiken vid tältet → gräv igen. Hackan slits och går sönder.
import * as G from './grafik.js';
const { A, W, H, FONT, fill, put, text, panel, pergament, knapp, stapel, bubbla, IK, glimt, skugga, figur, NAT, GUL, PAP, K, BONE, FOSS, DELAR, RUTA, GX, GY, N, TREXBILD, TREX_ORDNING, TREX_MITT } = G;

// ---------- skärmen ----------
const cv = document.getElementById('spel'); cv.width = W; cv.height = H;
const c = cv.getContext('2d'); c.imageSmoothingEnabled = false;
function passa(){
  const dpr = devicePixelRatio || 1; let s = Math.min(innerWidth / W, innerHeight / H);
  if(s * dpr >= 1) s = Math.floor(s * dpr) / dpr;
  cv.style.width = W * s + 'px'; cv.style.height = H * s + 'px';
}
addEventListener('resize', passa); passa();

const BG_FALT = G.faltBakgrund(), BG_MUS = G.museumBakgrund();
const RUTH_PEKA = G.RUTH('peka'), RUTH_PENSEL = G.RUTH('pensel'), RUTH_MUS = G.RUTH('peka', true);

// ---------- regler ----------
const SPAD_SEK = 30;                                    // en spade per 30 s i provet (i spelet: 6 min)
const HACKA = [null, { max: 10, kraft: 1, laga: 25 }, { max: 25, kraft: 2, laga: 40 }];
const PENSEL_DRAG = [0, 3, 2, 1];
const NYCKEL = 'dinobones-prov-1';
const DEL_NAMN = d => FOSS[d].namn;

function rng(seed){ let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const typAv = d => DELAR.includes(d) ? 'ben' : d;

// ---------- grävplatser ----------
function tomPlats(nr){ return { nr, celler: Array.from({ length: N * N }, () => ({ L: [{ m: 'jord' }], f: -1, drag: 0, sond: null })), fynd: [], klar: false }; }
function ryms(p, d, x, y){ const F = FOSS[d]; if(x < 0 || y < 0 || x + F.w > N || y + F.h > N) return false;
  for(let r = y; r < y + F.h; r++) for(let k = x; k < x + F.w; k++) if(p.celler[r * N + k].f >= 0) return false; return true; }
function lagg(p, d, x, y){
  const i = p.fynd.length, F = FOSS[d]; p.fynd.push({ del: d, typ: typAv(d), x, y, sprickor: 0, tagen: false, trasig: false, syns: false });
  for(let r = y; r < y + F.h; r++) for(let k = x; k < x + F.w; k++) p.celler[r * N + k].f = i;
}
// Plats 1 är lätt och bestämd i förväg: fyra ben nära ytan, glitter syns från start, få stenar som går sönder på ett slag.
function forstaPlats(){
  const p = tomPlats(1);
  lagg(p, 'kake', 2, 2); lagg(p, 'revben', 1, 4); lagg(p, 'hals', 5, 4); lagg(p, 'ben', 4, 6); lagg(p, 'barn', 7, 6); lagg(p, 'snacka', 1, 7);
  for(const cell of p.celler) if(cell.f >= 0) cell.L = [{ m: 'lera' }, { m: 'jord' }];
  p.celler[6 * N + 7].L = [{ m: 'lera' }, { m: 'sten', hp: 1 }];
  for(const [k, r] of [[5, 1], [7, 3], [0, 5], [3, 8], [8, 0]]) p.celler[r * N + k].L.push({ m: 'sten', hp: 1 });
  return p;
}
function nyPlats(nr){
  const R = rng((Date.now() ^ (nr * 7919)) >>> 0), p = tomPlats(nr);
  const iVaskan = d => S.vaska.some(v => v.del === d) || S.nya.some(v => v.del === d);
  const saknas = DELAR.filter(d => !S.museum.delar[d] && !iVaskan(d)).sort(() => R() - 0.5);
  const val = saknas.slice(0, 3); while(val.length < 3) val.push(DELAR[Math.floor(R() * DELAR.length)]);
  val.push(R() < 0.5 ? 'barn' : 'snacka'); if(R() < 0.5) val.push(R() < 0.5 ? 'barn' : 'snacka');
  for(const d of val) for(let t = 0; t < 80; t++){ const x = Math.floor(R() * N), y = Math.floor(R() * N); if(ryms(p, d, x, y)){ lagg(p, d, x, y); break; } }
  for(const cell of p.celler){
    let dj = 1 + (R() < 0.4 ? 1 : 0) + (nr >= 3 && R() < 0.3 ? 1 : 0); if(cell.f >= 0) dj = Math.max(dj, 2) + (nr >= 3 ? 1 : 0);
    cell.L = []; for(let i = 0; i < dj - 1; i++) cell.L.push({ m: 'lera' }); cell.L.push({ m: 'jord' });
  }
  const stenar = Math.min(26, 6 + nr * 3);
  for(let i = 0, t = 0; i < stenar && t < 200; t++){ const cell = p.celler[Math.floor(R() * N * N)]; if(cell.L[cell.L.length - 1].m === 'sten') continue; cell.L.push({ m: 'sten', hp: 2 }); i++; }
  return p;
}

// ---------- läget ----------
function nyttLage(){ return { v: 1, mynt: 30, spadar: 30, spadMax: 30, spadT: Date.now(), hacka: { niva: 1, hall: 10 }, pensel: 1, sond: false, verktyg: null, vy: 'grav',
  vaska: [], nya: [], museum: { delar: {}, barn: 0, snacka: 0, kassa: 0, t: Date.now() }, plats: null, guide: { steg: 0, klar: false, kassa: false }, sett: {}, hel: false }; }
function ladda(){ try{ const j = JSON.parse(localStorage.getItem(NYCKEL)); if(j && j.v === 1 && j.plats) return j; }catch(e){} return null; }
function spara(){ try{ localStorage.setItem(NYCKEL, JSON.stringify(S)); }catch(e){} }
let S = ladda();
if(!S){ S = nyttLage(); S.plats = forstaPlats(); }
const T = { tid: 0, partiklar: [], texter: [], flyg: [], besok: [], bonus: [], skak: 0, tips: null, stor: null, acc: 0, placera: [], visaMynt: S.mynt, modal: null, bekrafta: 0, slag: null, helNar: 0, kassaFullSagt: 0 };

const antalBen = () => Object.keys(S.museum.delar).length;
const entre = () => 1 + antalBen() + Math.min(3, S.museum.barn) + Math.min(3, S.museum.snacka) + (S.hel ? 6 : 0);
const takt = () => 0.08 + 0.05 * antalBen() + (S.hel ? 0.2 : 0);
const kassaMax = () => 100 + 40 * antalBen() + (S.hel ? 200 : 0);
const stjarnor = () => Math.floor(antalBen() / 2) + (S.hel ? 2 : 0);
const benIVaskan = () => S.vaska.filter(v => v.typ === 'ben').length;
const hintDjup = () => S.plats.nr === 1 ? 9 : S.pensel;
const dragBehov = () => Math.max(1, PENSEL_DRAG[S.pensel] - (S.plats.nr === 1 ? 1 : 0));
// medan man var borta: kassan fylls, spadarna fylls på
{ const dt = Math.max(0, (Date.now() - S.museum.t) / 1000); S.museum.kassa = Math.min(kassaMax(), S.museum.kassa + dt * takt() * entre()); }

// ---------- knappar (ritas och registreras varje bildruta) ----------
let KN = [];
const yta = (x, y, w, h, fn, lager = 0) => KN.push({ x, y, w, h, fn, lager });
const inne = (b, x, y) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h;
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); ljudStart();
  const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
  for(const b of KN.filter(b => b.lager === 2).reverse()) if(inne(b, x, y)) return b.fn(x, y);
  const g = aktivGuide();
  if(g){ if(!g.malRect || g.nasta || !inne(g.malRect, x, y)) return; }
  const lager = T.modal ? 1 : 0;
  for(const b of KN.filter(b => b.lager === lager).reverse()) if(inne(b, x, y)) return b.fn(x, y);
});

// ---------- ljud (små pip med WebAudio, inga ljudfiler) ----------
let AC = null;
function ljudStart(){ if(!AC){ try{ AC = new (window.AudioContext || window.webkitAudioContext)(); }catch(e){ AC = false; } } }
function ljud(typ){
  if(!AC) return; const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.connect(g); g.connect(AC.destination);
  const S_ = { grav: [180, 90, 0.08, 'triangle'], borste: [900, 700, 0.05, 'sine'], klonk: [140, 120, 0.12, 'square'], krasch: [260, 60, 0.18, 'sawtooth'],
    mynt: [1200, 1800, 0.08, 'square'], hitta: [660, 1320, 0.22, 'triangle'], spricka: [500, 120, 0.15, 'sawtooth'], kop: [880, 1320, 0.12, 'triangle'], klick: [600, 600, 0.03, 'square'] }[typ];
  if(!S_) return; o.type = S_[3]; o.frequency.setValueAtTime(S_[0], t); o.frequency.exponentialRampToValueAtTime(S_[1], t + S_[2]);
  g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.001, t + S_[2]); o.start(t); o.stop(t + S_[2] + 0.02);
}

// ---------- effekter ----------
const R_ = Math.random;
function puff(x, y, cols, n = 8, spd = 30){ for(let i = 0; i < n; i++) T.partiklar.push({ x, y, vx: (R_() - 0.5) * spd * 2, vy: -R_() * spd - 8, t: 0, life: 0.35 + R_() * 0.4, col: cols[Math.floor(R_() * cols.length)], s: R_() < 0.3 ? 2 : 1 }); }
const flytText = (s, x, y, col = '#fff8ec') => T.texter.push({ s, x, y, t: 0, life: 1.1, col });
const flygMynt = (x0, y0, n) => { for(let i = 0; i < n; i++) T.flyg.push({ x0: x0 + (R_() - 0.5) * 12, y0: y0 + (R_() - 0.5) * 8, x1: 10, y1: 46, t: -i * 0.05, life: 0.6 }); };
function tips(s, sek = 4.5){ if(T.tips && T.tips.s === s && T.tips.t < 1.2) return; T.tips = { s, t: 0, sek }; }
function engang(nyckel, s, sek){ if(S.sett[nyckel]) return; S.sett[nyckel] = 1; tips(s, sek); }
const STEN_F = [0xb0aaa0, 0x8a8478, 0x6a645c], JORD_F = [0xc49068, 0xa47048, 0x7a5236], LERA_F = [0xd89070, 0xb8704c, 0x8a5038], DAMM_F = [0xfff0d0, 0xeedcb4, 0xd8c090], BEN_F = [0xf6eedc, 0xddd0b0, 0xb8a888];
const FARG = { jord: JORD_F, lera: LERA_F, sten: STEN_F };

// ---------- grävandet ----------
const cellAv = (k, r) => S.plats.celler[r * N + k];
const cellerI = f => { const F = FOSS[f.del], out = []; for(let r = f.y; r < f.y + F.h; r++) for(let k = f.x; k < f.x + F.w; k++) out.push(cellAv(k, r)); return out; };
const framme = f => cellerI(f).every(cell => cell.L.length === 0);
const hojd = (k, r) => (k < 0 || r < 0 || k >= N || r >= N) ? 2 : cellAv(k, r).L.length;
const cellMitt = (k, r) => [GX + k * RUTA + 12, GY + r * RUTA + 12];

function valjVerktyg(id){
  if(id === 'sond' && !S.sond){ tips('Ljudsonden finns i Fältbutiken vid tältet.'); return; }
  if(id === 'hacka' && S.hacka.hall <= 0){ tips('Hackan är trasig. Tjäna mynt i museet och köp en ny i Fältbutiken.'); return; }
  S.verktyg = id; ljud('klick');
}
function grav(k, r){
  const cell = cellAv(k, r), L = cell.L, topp = L[L.length - 1], V = S.verktyg, [mx, my] = cellMitt(k, r);
  // tom ruta: ta upp ett fynd som är framme
  if(!topp){
    if(cell.f >= 0){ const f = S.plats.fynd[cell.f]; if(!f.tagen && !f.trasig){ if(framme(f)) taUpp(f); else tips('Gräv fram hela benet först, sedan kan du ta upp det.'); } }
    return;
  }
  if(!V){ tips('Välj ett verktyg längst ner först.'); return; }
  if(V === 'sond'){
    if(S.spadar <= 0) return slutSpadar();
    let n = 0; for(let dr = -1; dr <= 1; dr++) for(let dk = -1; dk <= 1; dk++){ const kk = k + dk, rr = r + dr; if(kk < 0 || rr < 0 || kk >= N || rr >= N) continue; const cc = cellAv(kk, rr);
      if(cc.f >= 0 && cc.L.length > 0){ const f = S.plats.fynd[cc.f]; if(!f.tagen && !f.trasig) n++; } }
    cell.sond = n; S.spadar--; if(S.spadar === S.spadMax - 1) S.spadT = Date.now(); ljud('hitta'); flytText(n ? n + ' bitar nära' : 'Tyst här', mx, my - 10, n ? '#fff0a0' : '#c0c8d8'); return;
  }
  if(S.spadar <= 0) return slutSpadar();
  T.slag = { ik: V, x: mx, y: my, t: 0 };
  if(topp.m === 'sten'){
    if(V !== 'hacka'){ ljud('klonk'); T.skak = 0.12; flytText('Klonk!', mx, my - 8, '#d8dce8'); tips('Det är sten. Ta hackan!', 3); return; }
    if(S.hacka.hall <= 0) return valjVerktyg('hacka');
    S.hacka.hall--; topp.hp -= HACKA[S.hacka.niva].kraft; puff(mx, my, STEN_F, 10, 40); T.skak = 0.15; ljud('klonk');
    if(topp.hp > 0){ flytText('Krack', mx, my - 8, '#d8dce8'); hackaKoll(); return; }
    taBort(k, r, 'hacka'); hackaKoll(); return;
  }
  if(V === 'hacka'){ if(S.hacka.hall <= 0) return valjVerktyg('hacka'); S.hacka.hall--; T.skak = 0.1; taBort(k, r, 'hacka'); hackaKoll(); return; }
  if(V === 'spade'){ taBort(k, r, 'spade'); return; }
  if(V === 'pensel'){
    cell.drag++; puff(mx + (R_() - 0.5) * 10, my, DAMM_F, 4, 16); ljud('borste');
    if(cell.drag >= dragBehov()){ cell.drag = 0; taBort(k, r, 'pensel'); }
  }
}
function taBort(k, r, V){
  const cell = cellAv(k, r), lager = cell.L.pop(), [mx, my] = cellMitt(k, r);
  cell.drag = 0; cell.sond = null;
  if(S.spadar === S.spadMax) S.spadT = Date.now(); S.spadar--;
  puff(mx, my, FARG[lager.m] || JORD_F, lager.m === 'sten' ? 14 : 9, 36); if(V !== 'pensel') ljud(lager.m === 'sten' ? 'krasch' : 'grav');
  if(cell.f >= 0){
    const f = S.plats.fynd[cell.f];
    if(!f.tagen && !f.trasig && cell.L.length === 0 && V !== 'pensel'){
      f.sprickor += V === 'hacka' ? 2 : 1; ljud('spricka'); T.skak = 0.2;
      if(f.sprickor >= 3){ f.trasig = true; puff(mx, my, BEN_F, 18, 50); T.stor = { s: 'Benet gick sönder!', t: 0 }; tips('Aj! ' + DEL_NAMN(f.del) + ' gick sönder. Använd penseln närmast benen.', 5); platsKoll(); return; }
      flytText('Sprack!', mx, my - 10, '#ff9a7a'); engang('spricka', 'Aj, benet sprack! Spaden och hackan spräcker ben. Penseln är varsam.', 5);
    }
    if(!f.tagen && !f.trasig && framme(f) && !f.syns){ f.syns = true; ljud('hitta'); const fm = fyndMitt(f); puff(fm[0], fm[1], [0xfff8ec, 0xffe890], 14, 30);
      flytText(DEL_NAMN(f.del) + '!', fm[0], fm[1] - 14, '#fff0a0'); engang('framme', 'Där! Tryck på fyndet så hamnar det i väskan.', 4); }
  } else if(V !== 'pensel'){
    // ett ben ligger alldeles intill: dammet puffar och varnar
    for(let dr = -1; dr <= 1; dr++) for(let dk = -1; dk <= 1; dk++){ const kk = k + dk, rr = r + dr; if(kk < 0 || rr < 0 || kk >= N || rr >= N) continue; const cc = cellAv(kk, rr);
      if(cc.f >= 0 && cc.L.length > 0){ const f = S.plats.fynd[cc.f]; if(!f.tagen && !f.trasig){ puff(mx, my - 4, DAMM_F, 10, 24); flytText('Puff!', mx, my - 10, '#fff0d0'); engang('nara', 'Puff! Något ligger nära. Byt till penseln när det glittrar.', 4.5); dr = dk = 2; } } }
  }
}
function hackaKoll(){
  if(S.hacka.hall > 0) return;
  S.hacka.hall = 0; S.verktyg = null; T.stor = { s: 'Hackan gick sönder!', t: 0 }; ljud('krasch');
  tips('Hackan gick sönder! Tjäna mynt i museet och köp en ny i Fältbutiken vid tältet.', 6);
}
function slutSpadar(){ ljud('klonk'); tips('Spadarna är slut. De fylls på av sig själva, eller köp en spadkorg i Fältbutiken.', 5); }
const fyndMitt = f => { const F = FOSS[f.del]; return [GX + f.x * RUTA + F.w * 12, GY + f.y * RUTA + F.h * 12]; };
function taUpp(f){
  f.tagen = true; S.vaska.push({ del: f.del, typ: f.typ, sprickor: f.sprickor }); ljud('mynt');
  const [x, y] = fyndMitt(f); puff(x, y, [0xfff8ec, 0xffe890], 10, 30);
  T.flyg.push({ ik: FOSS[f.del].im, x0: x - 10, y0: y - 8, x1: 14, y1: 422, t: 0, life: 0.6 });
  flytText('I väskan', x, y - 12, '#9cd8d0'); platsKoll();
}
function platsKoll(){
  if(S.plats.klar || !S.plats.fynd.every(f => f.tagen || f.trasig)) return;
  S.plats.klar = true; tips('Platsen är tömd! Åk hem och pussla in benen, eller tryck på Ny utgrävning.', 6);
}
function nyUtgravning(){ S.plats = nyPlats(S.plats.nr + 1); S.verktyg = S.verktyg === 'hacka' && S.hacka.hall <= 0 ? null : S.verktyg; T.modal = null; ljud('kop'); tips('Plats ' + S.plats.nr + '. Här ligger benen djupare och stenarna är hårdare.', 5); }
function gaTill(vy){
  if(vy === S.vy) return;
  if(vy === 'museum' && S.vaska.length){ S.nya.push(...S.vaska); S.vaska = []; }
  S.vy = vy; ljud('klick');
  if(vy === 'museum' && S.guide.klar && S.nya.length) tips('Välkommen hem! Tryck på Pussla in.');
}

// ---------- museet ----------
const KASSA_RECT = { x: 180, y: 336, w: 54, h: 60 };
function pusslaIn(){
  if(!S.nya.length){ tips('Väskan är tom. Gräv fram ben på Klippkusten.'); return; }
  let i = 0, salt = 0;
  for(const v of S.nya){
    if(v.typ === 'ben'){ if(!S.museum.delar[v.del]){ S.museum.delar[v.del] = { sprickor: v.sprickor }; T.placera.push({ del: v.del, t: -i * 0.55 }); i++; } else salt++; }
    else if(v.typ === 'barn') S.museum.barn++; else S.museum.snacka++;
  }
  S.nya = [];
  if(salt){ S.mynt += salt * 15; flytText('Dubbletter sålda +' + salt * 15, 117, 200, '#f6d050'); }
  if(!i) ljud('kop');
  if(antalBen() === DELAR.length && !S.hel){ S.hel = true; T.helNar = T.tid + i * 0.55 + 1; }
}
function tomKassa(){
  const n = Math.floor(S.museum.kassa);
  if(n <= 0){ tips('Kassan är tom än. Besökarna betalar när de kommer in.'); return; }
  S.mynt += n; S.museum.kassa -= n; flygMynt(205, 352, Math.min(12, 3 + Math.floor(n / 10))); flytText('+' + n, 205, 334, '#f6d050'); ljud('mynt'); S.guide.kassa = true;
}
function nyBesokare(){
  const typ = Math.floor(R_() * G.BESOKARE.length);
  T.besok.push({ typ, x: -14, y: 382 + Math.floor(R_() * 22), mal: 36 + R_() * 132, lage: 'in', t: 0, bonus: false });
}
function betala(x, y){
  const max = kassaMax(), e = entre();
  if(S.museum.kassa >= max){ if(S.vy === 'museum' && T.tid - T.kassaFullSagt > 20){ T.kassaFullSagt = T.tid; tips('Kassan är full! Töm den, annars betalar besökarna inget.'); } return; }
  S.museum.kassa = Math.min(max, S.museum.kassa + e);
  if(x != null) flytText('+' + e, x, y, '#f6d050');
}

// ---------- butiken ----------
function varor(){
  const h = HACKA[S.hacka.niva], v = [];
  v.push({ ik: S.hacka.hall <= 0 ? IK.trasig : (S.hacka.niva === 2 ? IK.stalhacka : IK.hacka), namn: S.hacka.hall <= 0 ? 'Ny hacka' : 'Laga hackan', text: 'Hållbarheten blir full igen. Nu ' + S.hacka.hall + ' av ' + h.max + ' slag.',
    pris: h.laga, klar: S.hacka.hall >= h.max ? 'Hel' : null, kop: () => { S.hacka.hall = h.max; } });
  v.push({ ik: IK.stalhacka, namn: 'Stålhacka', text: '25 slag, och sten går sönder med ett enda slag.', pris: 120, klar: S.hacka.niva >= 2 ? 'Köpt' : null, kop: () => { S.hacka = { niva: 2, hall: 25 }; } });
  v.push(S.pensel < 3 ? { ik: IK.pensel, namn: 'Pensel nivå ' + (S.pensel + 1), text: S.pensel === 1 ? 'Färre drag per lager, och glittret syns ett lager tidigare.' : 'Ett drag per lager, och glittret syns ännu djupare.',
    pris: S.pensel === 1 ? 60 : 180, kop: () => { S.pensel++; } } : { ik: IK.pensel, namn: 'Guldpensel', text: 'Bästa penseln. Ett drag per lager.', pris: 0, klar: 'Köpt' });
  v.push({ ik: IK.sond, namn: 'Ljudsond', text: 'Tryck med den på en ruta: visar hur många benbitar som ligger runt.', pris: 150, klar: S.sond ? 'Köpt' : null, kop: () => { S.sond = true; } });
  v.push({ ik: IK.korg, namn: 'Spadkorg', text: '10 spadar direkt, så du kan gräva vidare.', pris: 20, kop: () => { S.spadar += 10; } });
  return v;
}
function kop(v){
  if(v.klar) return;
  if(S.mynt < v.pris){ ljud('klonk'); flytText('För lite mynt', 192, T.butikY || 200, '#ff9a7a'); tips('Du har för lite mynt. Töm kassan i museet först.', 4); return; }
  S.mynt -= v.pris; v.kop(); ljud('kop'); flytText('Köpt!', 192, T.butikY || 200, '#9cf0a0');
}

// ---------- guiden: spelaren trycker på det utpekade för att komma vidare ----------
const verktygRect = i => ({ x: 2 + i * 57, y: 438, w: 58, h: 26 });
const navRect = i => ({ x: 6 + i * 76, y: 467, w: 72, h: 34 });
const kakeF = () => S.plats.nr === 1 ? S.plats.fynd[0] : null;
const kakeRect = () => { const f = kakeF(), F = FOSS[f.del]; return { x: GX + f.x * RUTA - 3, y: GY + f.y * RUTA - 3, w: F.w * RUTA + 6, h: F.h * RUTA + 6 }; };
const kakeBorta = () => !kakeF() || kakeF().tagen || kakeF().trasig;
const GUIDE = [
  { vy: 'grav', s: 'Välkommen till Klippkusten! Jag heter Ruth. Tryck på Spade.', mal: () => verktygRect(2), klar: () => S.verktyg === 'spade' },
  { vy: 'grav', hoppa: kakeBorta, s: 'Det glittrar där något ligger. Gräv bort jorden på de tre rutorna.', mal: kakeRect, klar: () => cellerI(kakeF()).every(cc => cc.L.length <= 1) },
  { vy: 'grav', hoppa: kakeBorta, s: 'Nu ligger benet precis under. Spaden kan spräcka det. Tryck på Pensel.', mal: () => verktygRect(1), klar: () => S.verktyg === 'pensel' },
  { vy: 'grav', hoppa: kakeBorta, s: 'Borsta försiktigt. Tryck några gånger på varje ruta tills benet syns.', mal: kakeRect, klar: () => framme(kakeF()) },
  { vy: 'grav', hoppa: kakeBorta, s: 'En käke! Tryck på den så hamnar den i väskan.', mal: kakeRect, klar: kakeBorta },
  { vy: 'grav', s: 'Tre ben till ligger här där det glittrar. Stenar slår du sönder med hackan, men hackan slits. Håll koll på stapeln.', mal: () => verktygRect(0), nasta: true },
  { vy: 'grav', vanta: () => S.vy === 'museum' || ((benIVaskan() >= 4 || S.plats.klar) && !S.plats.fynd.some(f => f.syns && !f.tagen && !f.trasig)), s: 'Bra jobbat! Åk hem till museet och pussla in benen.', mal: () => navRect(0), klar: () => S.vy === 'museum' },
  { vy: 'museum', vanta: () => S.nya.length > 0 || antalBen() > 0, s: 'Tryck på Pussla in så sätter jag benen på skelettet.', mal: () => ({ x: 2, y: 438, w: 116, h: 26 }), klar: () => S.nya.length === 0 && antalBen() > 0 },
  { vy: 'museum', vanta: () => S.museum.kassa >= 3 && !T.placera.length, s: 'Besökarna betalar entré, och mynten hamnar i kassan. Tryck på kassan.', mal: () => KASSA_RECT, klar: () => S.guide.kassa },
  { vy: 'museum', s: 'För mynten handlar du i Fältbutiken vid tältet: laga hackan, köp en bättre pensel och mer.', mal: null, nasta: true },
];
function guideSteg(){
  while(!S.guide.klar){
    const g = GUIDE[S.guide.steg]; if(!g){ S.guide.klar = true; return; }
    if(g.hoppa && g.hoppa()){ S.guide.steg++; continue; }
    if(g.klar && (!g.vanta || g.vanta()) && g.klar()){ S.guide.steg++; continue; }
    return;
  }
}
function aktivGuide(){
  if(S.guide.klar || T.modal) return null;
  const g = GUIDE[S.guide.steg]; if(!g || g.vy !== S.vy || (g.vanta && !g.vanta())) return null;
  return { ...g, malRect: g.mal ? g.mal() : null };
}

// ---------- ritning: grävplatsen ----------
function ritaSprickor(x, y, w, h, n, seed){
  for(let s = 0; s < n; s++){ let cx = Math.round(x + w * (0.3 + 0.35 * s)), cy = Math.round(y + h * 0.25);
    for(let i = 0; i < h * 0.5; i++){ fill(c, cx, cy + i, 1, 1, 0x4a2a22); if(A.hash(i, s, seed) < 0.4) cx += A.hash(i, s, seed + 3) < 0.5 ? -1 : 1; } }
}
function ritaGrop(){
  const p = S.plats, R = RUTA;
  for(let r = 0; r < N; r++) for(let k = 0; k < N; k++) if(!cellAv(k, r).L.length) put(c, G.ruta('botten', (k * 7 + r * 3) % 4), GX + k * R, GY + r * R);
  p.fynd.forEach((f, i) => { if(f.tagen || f.trasig) return; const F = FOSS[f.del], x = GX + f.x * R + Math.round((F.w * R - F.im.width) / 2), y = GY + f.y * R + Math.round((F.h * R - F.im.height) / 2);
    put(c, F.im, x, y); if(f.sprickor) ritaSprickor(x, y, F.im.width, F.im.height, f.sprickor, i); });
  for(let r = 0; r < N; r++) for(let k = 0; k < N; k++){
    const cell = cellAv(k, r), L = cell.L; if(!L.length) continue; const x = GX + k * R, y = GY + r * R, topp = L[L.length - 1];
    const bas = topp.m === 'sten' ? (L.length > 1 ? L[L.length - 2].m : 'botten') : topp.m;
    put(c, G.ruta(bas, (k * 5 + r * 3 + L.length) % 4), x, y);
    if(L.length >= 2 && topp.m !== 'sten') fill(c, x + 1, y + 1, R - 2, 1, 'rgba(255,240,210,0.18)');
    if(cell.drag){ c.fillStyle = 'rgba(255,240,210,' + (0.1 + 0.12 * cell.drag) + ')'; for(let i = 0; i < cell.drag * 3; i++) c.fillRect(x + 3 + (i * 7) % 18, y + 4 + ((i * 5) % 16), 4, 1); }
  }
  // väggar där grannen norrut är högre, skugga från grannen västerut
  for(let r = 0; r < N; r++) for(let k = 0; k < N; k++){
    const n = hojd(k, r), nn = hojd(k, r - 1), wn = hojd(k - 1, r), x = GX + k * R, y = GY + r * R;
    if(nn > n){ const hh = Math.min(12, 4 * (nn - n)), m = r === 0 ? 'jord' : (cellAv(k, r - 1).L[n] || { m: 'jord' }).m; c.drawImage(G.vagg(m === 'sten' ? 'jord' : m), 0, 0, R, hh, x, y, R, hh); fill(c, x, y + hh, R, 1, 'rgba(30,15,10,0.45)'); }
    if(wn > n) fill(c, x, y, 2, R, 'rgba(30,15,10,0.35)');
  }
  // stenar, glitter, ljudsond, fynd som är framme
  for(let r = 0; r < N; r++) for(let k = 0; k < N; k++){
    const cell = cellAv(k, r), L = cell.L, x = GX + k * R, y = GY + r * R, topp = L[L.length - 1];
    if(topp && topp.m === 'sten'){ skugga(c, x + 12, y + 19, 9, 2.5); const big = topp.hp >= 2; put(c, big ? G.storsten : G.sten, x + 1, y + (big ? 1 : 3)); if(topp.hp === 1 && S.plats.nr > 1) ritaSprickor(x + 4, y + 4, 14, 14, 1, k * 9 + r); }
    if(cell.f >= 0 && L.length && L.length <= hintDjup()){ const f = S.plats.fynd[cell.f]; if(!f.tagen && !f.trasig){
      const ph = (T.tid * 1.4 + A.hash(k, r, 3) * 3) % 1.8; if(ph < 0.9) glimt(c, x + 5 + Math.floor(A.hash(k, r, 5) * 14), y + 5 + Math.floor(A.hash(k, r, 6) * 12), L.length === 1 ? 3 : 2); } }
    if(cell.sond != null && L.length){ text(c, String(cell.sond), x + 12, y + 8, { align: 'c', color: cell.sond ? '#fff0a0' : '#c0c8d8', outline: '#2a1c1e' }); }
  }
  for(const f of p.fynd) if(f.syns && !f.tagen && !f.trasig){ const [fx, fy] = fyndMitt(f), ph = (T.tid * 2) % 1; if(ph < 0.5) glimt(c, fx - 8 + Math.round(ph * 30), fy - 6, 2);
    fill(c, fx - 1, fy - 18 - Math.round(Math.abs(Math.sin(T.tid * 5)) * 3), 3, 3, 0xfff0a0); }
  // snöre och pinnar
  c.fillStyle = '#efe4cc'; c.fillRect(GX - 1, GY - 1, N * R + 2, 1); c.fillRect(GX - 1, GY + N * R, N * R + 2, 1); c.fillRect(GX - 1, GY - 1, 1, N * R + 2); c.fillRect(GX + N * R, GY - 1, 1, N * R + 2);
  for(const [x, y] of [[GX - 4, GY - 12], [GX + N * R - 4, GY - 12], [GX - 4, GY + N * R - 10], [GX + N * R - 4, GY + N * R - 10]]) put(c, G.pinne, x, y);
  yta(GX, GY, N * R, N * R, (x, y) => grav(Math.min(N - 1, Math.floor((x - GX) / R)), Math.min(N - 1, Math.floor((y - GY) / R))));
}
function ritaFalt(){
  put(c, BG_FALT, 0, 0);
  yta(146, 134, 76, 56, () => { T.modal = 'butik'; ljud('klick'); });
  ritaGrop();
  if(!pratar()) figur(c, S.verktyg === 'pensel' ? RUTH_PENSEL : RUTH_PEKA, 22, 186);
  panel(c, 60, 62, 114, 15); text(c, 'Klippkusten', 66, 66); text(c, 'Plats ' + S.plats.nr, 168, 66, { align: 'r', color: '#9cd8d0' });
  if(S.plats.klar){ const bl = Math.floor(T.tid * 3) % 2; knapp(c, 66, 82, 102, 18, 0x4aa8a0, { ram: bl ? '#fff0a0' : true }); text(c, 'Ny utgrävning', 117, 87, { align: 'c', shadow: '#1c2240' }); yta(66, 82, 102, 18, nyUtgravning); }
}
function ritaFaltPanel(){
  panel(c, 0, 410, W, 96, { guld: false }); fill(c, 0, 410, W, 1, GUL[2]);
  fill(c, 4, 414, 226, 22, NAT[3]); fill(c, 4, 414, 226, 1, NAT[1]);
  const nb = benIVaskan(), na = S.vaska.filter(v => v.typ === 'barn').length, ns = S.vaska.filter(v => v.typ === 'snacka').length;
  put(c, IK.ben, 7, 419); text(c, String(nb), 22, 421); put(c, IK.barn, 30, 418); text(c, String(na), 43, 421); put(c, IK.snacka, 50, 418); text(c, String(ns), 64, 421);
  ritaTrexRad(74, 100, 15, 13);
  const verk = [['hacka', 'Hacka', 0x55669c], ['pensel', 'Pensel', 0xe8783c], ['spade', 'Spade', 0x4aa8a0], ['sond', 'Sond', 0x6a5a88]];
  verk.forEach(([id, namn, col], i) => {
    const x = 4 + i * 57, vald = S.verktyg === id, last = id === 'sond' && !S.sond, trasig = id === 'hacka' && S.hacka.hall <= 0, d = vald ? 1 : 0;
    knapp(c, x, 440, 54, 22, last || trasig ? 0x3a3048 : col, { ram: vald, ned: vald });
    const ik = id === 'hacka' ? (trasig ? IK.trasig : S.hacka.niva === 2 ? IK.stalhacka : IK.hacka) : IK[id];
    put(c, ik, x + 3, 443 + d);
    const gra = last || trasig, tc = gra ? '#8a7a98' : '#fff8ec', sh = gra ? null : '#2a1c1e';
    if(id === 'hacka'){ text(c, namn, x + 21, 443 + d, { color: tc, shadow: sh }); stapel(c, x + 21, 453 + d, 30, S.hacka.hall / HACKA[S.hacka.niva].max, trasig ? [0xff6a5a, 0xc83a3a] : S.hacka.hall <= 3 ? [0xffc870, 0xe0902c] : [0x9cf0a0, 0x4ab868]); }
    else if(id === 'pensel'){ text(c, namn, x + 21, 443 + d, { color: tc, shadow: sh }); for(let l = 1; l <= 3; l++) fill(c, x + 22 + (l - 1) * 6, 454 + d, 4, 3, l <= S.pensel ? GUL[1] : NAT[4]); }
    else text(c, namn, x + 21, 447 + d, { color: tc, shadow: sh });
    if(last) put(c, IK.las, x + 43, 436);
    yta(x, 440, 54, 22, () => valjVerktyg(id));
  });
  nav([['museum', 'Museum', () => gaTill('museum')], ['karta', 'Karta', () => { T.modal = 'karta'; ljud('klick'); }], ['butik', 'Butik', () => { T.modal = 'butik'; ljud('klick'); }]]);
}
// T-rexens åtta delar som en rad: på plats (ben), i väskan (guld), saknas (mörk)
function ritaTrexRad(x0, tx, steg, bw){
  fill(c, x0, 416, 22, 18, NAT[4]); put(c, IK.skalle, x0, 417); text(c, 'T-rex', tx, 416, { color: '#f6d050' });
  const iVaskan = d => S.vaska.some(v => v.del === d) || S.nya.some(v => v.del === d);
  DELAR.forEach((d, i) => { const x = tx + i * steg, pa = S.museum.delar[d], va = iVaskan(d);
    fill(c, x, 427, bw, 6, K); fill(c, x + 1, 428, bw - 2, 4, pa ? BONE[1] : va ? GUL[2] : 0x4a3a40); if(pa) fill(c, x + 1, 428, bw - 2, 1, BONE[0]); if(va && !pa) fill(c, x + 1, 428, bw - 2, 1, GUL[0]); });
  text(c, antalBen() + '/8', 228, 416, { align: 'r' });
}
function nav(k){
  fill(c, 0, 467, W, 1, GUL[2]);
  k.forEach(([ik, s, fn], i) => { const x = 6 + i * 76, cx = x + 36; put(c, IK[ik], cx - 8, 471); text(c, s, cx, 488, { align: 'c', color: '#f6d050', shadow: '#1c2240' }); yta(x, 467, 72, 34, fn); });
}
function ritaHud(){
  panel(c, 0, 36, W, 22);
  put(c, IK.mynt, 5, 40); text(c, String(Math.round(T.visaMynt)), 21, 44, { color: '#f6d050' });
  put(c, IK.spade, 54, 39); const st = S.spadar + '/' + S.spadMax; text(c, st, 71, 44, { color: S.spadar <= 0 ? '#ff9a7a' : '#fff8ec' });
  const sx = 71 + FONT.textW(st) + 4; stapel(c, sx, 45, 34, S.spadar / S.spadMax, [0x9ad8f0, 0x5a9ae0]);
  if(S.spadar < S.spadMax){ const kvar = Math.max(0, SPAD_SEK - Math.floor((Date.now() - S.spadT) / 1000)); text(c, '+1 0:' + String(kvar).padStart(2, '0'), sx + 38, 44, { color: '#9aa4c8' }); }
  put(c, IK.stjarna, 178, 40); text(c, String(stjarnor()), 193, 44, { color: '#f6d050' });
  knapp(c, 210, 38, 21, 18, 0x3c4a7a); put(c, IK.meny, 212, 39); yta(206, 36, 28, 22, () => { T.modal = 'meny'; T.bekrafta = 0; ljud('klick'); });
}

// ---------- ritning: museet ----------
function ritaMuseum(){
  put(c, BG_MUS, 0, 0);
  const vantar = d => T.placera.some(p => p.del === d && p.t < 0);
  for(const [del, fn] of TREX_ORDNING) if(!S.museum.delar[del] || vantar(del)){ put(c, TREXBILD.sil[fn], 10, 210); put(c, TREXBILD.kant[fn], 10, 210); }
  for(const [del, fn] of TREX_ORDNING){ if(!S.museum.delar[del] || vantar(del)) continue;
    const a = T.placera.find(p => p.del === del), off = a ? -Math.round(16 * Math.max(0, 1 - a.t / 0.35)) : 0;
    put(c, TREXBILD.ben[fn], 10, 210 + off);
    if(a && a.t < 0.7){ c.globalAlpha = 0.7 * (1 - a.t / 0.7); c.globalCompositeOperation = 'lighter'; put(c, TREXBILD.ben[fn], 10, 210 + off); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; } }
  // skylt: vad som saknas
  const saknas = DELAR.filter(d => !S.museum.delar[d]);
  const s = saknas.length ? 'Saknas: ' + DEL_NAMN(saknas[0]) + (saknas.length > 1 ? ' och ' + (saknas.length - 1) + ' till' : '') : 'T-rexen är hel!';
  const tw = FONT.textW(s) + 10; pergament(c, 117 - tw / 2, 196, tw, 13); text(c, s, 117, 199, { align: 'c', color: saknas.length ? '#3a2620' : '#8a5a10' });
  // montern
  skugga(c, 30, 398, 15, 3); put(c, G.monter, 13, 354);
  if(S.museum.barn) put(c, FOSS.barn.im, 16, 361); if(S.museum.snacka) put(c, FOSS.snacka.im, 26, 364);
  // besökarna (bakifrån och fram)
  T.besok.sort((a, b) => a.y - b.y);
  for(const b of T.besok){ const B = G.BESOKARE[b.typ], fr = Math.floor(T.tid * 6 + b.typ) % 2;
    const im = b.lage === 'titta' ? B.titta : (b.lage === 'ut' ? B.v[fr] : B.h[fr]); figur(c, im, Math.round(b.x), b.y - (b.lage !== 'titta' && fr ? 1 : 0)); }
  // kassan med Ruth bakom disken
  figur(c, RUTH_MUS, 212, 374);
  put(c, G.disk, 184, 350);
  const n = Math.min(10, Math.ceil(S.museum.kassa / Math.max(1, kassaMax() / 10)));
  for(let i = 0; i < n; i++) put(c, IK.litetMynt, 187 + (i % 5) * 5, 352 - Math.floor(i / 5) * 3);
  if(S.museum.kassa >= kassaMax() && Math.floor(T.tid * 2) % 2) text(c, 'Full!', 207, 340, { align: 'c', color: '#ff9a7a', outline: '#2a1c1e' });
  else if(S.museum.kassa >= 1 && Math.floor(T.tid * 1.5) % 3 === 0) glimt(c, 196, 350, 2);
  yta(KASSA_RECT.x, KASSA_RECT.y, KASSA_RECT.w, KASSA_RECT.h, tomKassa);
  // bonusmynt över besökare som tittar
  for(const b of T.bonus){ const y = b.y - Math.round(Math.abs(Math.sin(T.tid * 4)) * 3); put(c, IK.mynt, b.x - 7, y - 7); if(Math.floor(T.tid * 4) % 2) glimt(c, b.x + 5, y - 6, 2);
    yta(b.x - 11, y - 11, 22, 22, () => { S.mynt += b.v; ljud('mynt'); flygMynt(b.x, y, 4); flytText('+' + b.v, b.x, y - 12, '#f6d050'); b.t = 99; }); }
  panel(c, 48, 62, 128, 15); text(c, 'Museet', 54, 66); text(c, 'Dinosauriesalen', 170, 66, { align: 'r', color: '#9cd8d0' });
}
function ritaMuseumPanel(){
  panel(c, 0, 410, W, 96, { guld: false }); fill(c, 0, 410, W, 1, GUL[2]);
  fill(c, 4, 414, 226, 22, NAT[3]); fill(c, 4, 414, 226, 1, NAT[1]);
  fill(c, 6, 416, 22, 18, NAT[4]); put(c, IK.skalle, 6, 417); text(c, 'T-rex', 32, 416, { color: '#f6d050' }); text(c, antalBen() + ' av 8 ben', 228, 416, { align: 'r' });
  DELAR.forEach((d, i) => { const x = 32 + i * 24, pa = S.museum.delar[d], va = S.nya.some(v => v.del === d); fill(c, x, 427, 22, 6, K); fill(c, x + 1, 428, 20, 4, pa ? BONE[1] : va ? GUL[2] : 0x4a3a40); if(pa) fill(c, x + 1, 428, 20, 1, BONE[0]); });
  const ny = S.nya.length, bl = Math.floor(T.tid * 3) % 2;
  knapp(c, 4, 440, 112, 22, ny ? 0xe8783c : 0x4a4a5a, { ram: ny ? (bl ? '#fff0a0' : true) : false }); put(c, IK.ben, 10, 445); text(c, 'Pussla in (' + ny + ')', 66, 447, { align: 'c', color: ny ? '#fff8ec' : '#9a90a8', shadow: ny ? '#2a1c1e' : null });
  yta(4, 440, 112, 22, pusslaIn);
  knapp(c, 120, 440, 110, 22, 0x4aa8a0); put(c, IK.mynt, 125, 444); text(c, 'Kassan ' + Math.floor(S.museum.kassa), 180, 447, { align: 'c', shadow: '#2a1c1e' });
  yta(120, 440, 110, 22, tomKassa);
  nav([['spade', 'Gräv', () => gaTill('grav')], ['karta', 'Karta', () => { T.modal = 'karta'; ljud('klick'); }], ['butik', 'Butik', () => { gaTill('grav'); T.modal = 'butik'; }]]);
}

// ---------- rutor ovanpå (butik, karta, meny) ----------
function dimma(a = 0.6){ c.fillStyle = 'rgba(12,10,24,' + a + ')'; c.fillRect(0, 0, W, H); }
function stang(x, y){ knapp(c, x, y, 16, 15, 0x8c3038); put(c, IK.kryss, x + 2, y + 1); yta(x - 4, y - 4, 24, 23, () => { T.modal = null; ljud('klick'); }, 1); }
function ritaButik(){
  dimma(); yta(0, 0, W, H, () => { T.modal = null; }, 1); yta(8, 66, 218, 336, () => {}, 1);
  panel(c, 8, 66, 218, 336); text(c, 'Fältbutik', 117, 73, { align: 'c', color: '#f6d050', scale: 1, shadow: '#1c2240' }); stang(205, 70);
  put(c, IK.mynt, 16, 86); text(c, String(S.mynt), 32, 90, { color: '#f6d050' }); text(c, 'Mynten tjänar du i museet', 220, 90, { align: 'r', color: '#9aa4c8' });
  varor().forEach((v, i) => {
    const y = 104 + i * 58;
    fill(c, 12, y, 210, 54, NAT[3]); fill(c, 12, y, 210, 1, NAT[1]);
    fill(c, 16, y + 5, 22, 22, NAT[4]); put(c, v.ik, 19, y + 8);
    text(c, v.namn, 44, y + 5, { color: '#f6d050' });
    FONT.para(c, v.text, 44, y + 16, 116, { color: '#dfe4f4', lh: 10 });
    const kan = !v.klar && S.mynt >= v.pris;
    knapp(c, 166, y + 17, 52, 20, v.klar ? 0x3a4a6a : kan ? 0x4aa8a0 : 0x6a5a6a);
    if(v.klar) text(c, v.klar, 192, y + 23, { align: 'c', color: '#9aa4c8' });
    else { put(c, IK.litetMynt, 172, y + 22); text(c, String(v.pris), 198, y + 23, { align: 'c', color: kan ? '#fff8ec' : '#c8b8c8', shadow: '#1c2240' }); }
    yta(166, y + 15, 52, 24, () => { T.butikY = y + 10; kop(v); }, 1);
  });
}
function ritaKarta(){
  dimma(); yta(0, 0, W, H, () => { T.modal = null; }, 1); yta(14, 88, 206, 262, () => {}, 1);
  panel(c, 14, 88, 206, 262); text(c, 'Bonevale', 117, 95, { align: 'c', color: '#f6d050', shadow: '#1c2240' }); stang(199, 92);
  const platser = [['Klippkusten', 0], ['Röda öknen', 5], ['Träsket', 12], ['Glaciären', 20], ['Vulkanön', 30]];
  platser.forEach(([namn, krav], i) => {
    const y = 112 + i * 46, oppen = i === 0;
    fill(c, 18, y, 198, 42, oppen ? 0x3c5a6a : NAT[3]); fill(c, 18, y, 198, 1, NAT[1]);
    text(c, namn, 26, y + 6, { color: oppen ? '#fff0a0' : '#c8d0e8' });
    if(oppen){
      text(c, 'Plats ' + S.plats.nr + (S.plats.klar ? ' · tömd' : ''), 26, y + 18, { color: '#9cd8d0' });
      knapp(c, 132, y + 6, 78, 15, 0x4aa8a0); text(c, 'Gräv här', 171, y + 10, { align: 'c', shadow: '#1c2240' }); yta(132, y + 4, 78, 19, () => { gaTill('grav'); T.modal = null; }, 1);
      if(S.guide.klar){ knapp(c, 132, y + 24, 78, 15, 0x55669c); text(c, 'Ny utgrävning', 171, y + 28, { align: 'c', shadow: '#1c2240' }); yta(132, y + 23, 78, 17, nyUtgravning, 1); }
    } else {
      const ok = stjarnor() >= krav; put(c, IK.las, 196, y + 6);
      text(c, ok ? 'Öppnar i nästa prov' : 'Kräver ' + krav + ' ★ (du har ' + stjarnor() + ')', 26, y + 20, { color: ok ? '#9cf0a0' : '#9aa4c8' });
    }
  });
  text(c, 'Stjärnor får du för ben i museet.', 117, 344 - 8, { align: 'c', color: '#9aa4c8' });
}
function ritaMeny(){
  dimma(); yta(0, 0, W, H, () => { T.modal = null; }, 1); yta(30, 150, 174, 140, () => {}, 1);
  panel(c, 30, 150, 174, 140); text(c, 'Meny', 117, 157, { align: 'c', color: '#f6d050', shadow: '#1c2240' }); stang(183, 154);
  const rader = [['Visa guiden igen', () => { S.guide = { steg: 0, klar: false, kassa: false }; S.verktyg = null; gaTill('grav'); T.modal = null; }],
    [T.bekrafta ? 'Säker? Tryck igen' : 'Börja om provet', () => { if(!T.bekrafta){ T.bekrafta = 1; return; } S = nyttLage(); S.plats = forstaPlats(); T.besok = []; T.placera = []; T.bonus = []; T.visaMynt = S.mynt; T.modal = null; }],
    ['Stäng', () => { T.modal = null; }]];
  rader.forEach(([s, fn], i) => { const y = 176 + i * 34; knapp(c, 44, y, 146, 24, i === 1 && T.bekrafta ? 0xc8443a : 0x55669c); text(c, s, 117, y + 8, { align: 'c', shadow: '#1c2240' }); yta(44, y, 146, 24, () => { ljud('klick'); fn(); }, 1); });
  text(c, 'Provet sparas i webbläsaren.', 117, 280, { align: 'c', color: '#9aa4c8' });
}
function ritaHel(){
  dimma(0.5); yta(0, 0, W, H, () => {}, 1);
  panel(c, 24, 150, 186, 120); text(c, 'T-rexen är hel!', 117, 164, { align: 'c', color: '#f6d050', scale: 2, outline: '#1c2240' });
  FONT.para(c, 'Besökarna strömmar till, entrén höjs och du får två stjärnor till.', 36, 192, 162, { color: '#dfe4f4', lh: 10 });
  for(let i = 0; i < 3; i++) put(c, IK.stjarna, 94 + i * 16, 222);
  knapp(c, 72, 242, 90, 20, 0x4aa8a0, { ram: true }); text(c, 'Härligt!', 117, 248, { align: 'c', shadow: '#1c2240' }); yta(72, 242, 90, 20, () => { T.modal = null; ljud('kop'); }, 1);
}

// ---------- Ruth pratar: guiden eller ett tips ----------
const pratar = () => !!(aktivGuide() || (T.tips && !T.modal));
function ritaPrat(){
  const g = aktivGuide(), s = g ? g.s : (T.tips && !T.modal ? T.tips.s : null); if(!s) return;
  if(g){
    const m = g.malRect;
    if(m){ c.fillStyle = 'rgba(12,10,24,0.62)'; c.fillRect(0, 0, W, m.y); c.fillRect(0, m.y + m.h, W, H - m.y - m.h); c.fillRect(0, m.y, m.x, m.h); c.fillRect(m.x + m.w, m.y, W - m.x - m.w, m.h);
      c.strokeStyle = Math.floor(T.tid * 3) % 2 ? '#fff0a0' : '#f6d050'; c.lineWidth = 1; c.strokeRect(m.x + 0.5, m.y + 0.5, m.w - 1, m.h - 1);
      // pil som studsar mot det utpekade
      const ax = Math.round(m.x + m.w / 2), up = m.y > 300, ay = up ? m.y - 6 - Math.round(Math.abs(Math.sin(T.tid * 5)) * 4) : m.y + m.h + 6;
      for(let i = 0; i < 4; i++) fill(c, ax - i, up ? ay - i : ay + i, i * 2 + 1, 1, '#fff0a0');
    } else dimma(0.62);
  }
  if(S.vy === 'grav'){ figur(c, RUTH_PEKA, 22, 186); bubbla(c, 30, 142, 176, s, 32); }
  else { figur(c, RUTH_MUS, 212, 374); put(c, G.disk, 184, 350); bubbla(c, 46, 326, 182, s, 200); }
  if(g){
    knapp(c, 178, 62, 54, 13, 0x3c4a7a); text(c, 'Hoppa över', 205, 65, { align: 'c', color: '#c8d0e8' }); yta(180, 58, 54, 20, () => { S.guide.klar = true; ljud('klick'); }, 2);
    if(g.nasta){ const by = S.vy === 'grav' ? 146 : 330; knapp(c, 156, by, 50, 16, 0x4aa8a0, { ram: true }); text(c, 'Nästa', 181, by + 4, { align: 'c', shadow: '#1c2240' });
      yta(150, by - 4, 62, 24, () => { S.guide.steg++; ljud('klick'); guideSteg(); }, 2); }
  }
}

// ---------- loopen ----------
let senast = performance.now(), sparT = 0;
function uppdatera(dt){
  T.tid += dt;
  // spadarna fylls på
  if(S.spadar >= S.spadMax) S.spadT = Date.now();
  else while(S.spadar < S.spadMax && Date.now() - S.spadT >= SPAD_SEK * 1000){ S.spadar++; S.spadT += SPAD_SEK * 1000; }
  // besökare och kassa
  T.acc += dt * takt();
  while(T.acc >= 1){ T.acc -= 1; if(S.vy === 'museum' && T.besok.length < 8) nyBesokare(); else betala(); }
  S.museum.t = Date.now();
  for(const b of T.besok){
    b.t += dt;
    if(b.lage === 'in'){ if(b.x < 0 && b.x + dt * 22 >= 0) betala(b.x + 10, b.y - 50); b.x += dt * 22; if(b.x >= b.mal){ b.lage = 'titta'; b.t = 0; b.tid = 3 + R_() * 4;
      if(antalBen() > 0 && R_() < 0.35 && T.bonus.length < 2) T.bonus.push({ x: Math.round(b.x), y: b.y - 54, t: 0, v: entre() * 2 }); } }
    else if(b.lage === 'titta'){ if(b.t > b.tid){ b.lage = 'ut'; } }
    else b.x -= dt * 26;
  }
  T.besok = T.besok.filter(b => b.x > -20);
  for(const b of T.bonus) b.t += dt; T.bonus = T.bonus.filter(b => b.t < 6);
  for(const a of T.placera){ const fore = a.t; a.t += dt; if(fore < 0 && a.t >= 0){ const [x, y] = TREX_MITT[a.del]; puff(x, y, DAMM_F, 16, 34); T.skak = 0.12; ljud('hitta'); flytText(DEL_NAMN(a.del), x, y - 12, '#fff0a0'); } }
  T.placera = T.placera.filter(a => a.t < 1.2);
  if(T.helNar && T.tid >= T.helNar){ T.helNar = 0; T.modal = 'hel'; T.skak = 0.5; ljud('krasch'); }
  for(const p of T.partiklar){ p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 90 * dt; } T.partiklar = T.partiklar.filter(p => p.t < p.life);
  for(const t of T.texter) t.t += dt; T.texter = T.texter.filter(t => t.t < t.life);
  for(const f of T.flyg) f.t += dt; T.flyg = T.flyg.filter(f => f.t < f.life);
  if(T.tips){ T.tips.t += dt; if(T.tips.t > T.tips.sek) T.tips = null; }
  if(T.stor){ T.stor.t += dt; if(T.stor.t > 1.6) T.stor = null; }
  if(T.slag){ T.slag.t += dt; if(T.slag.t > 0.2) T.slag = null; }
  T.skak = Math.max(0, T.skak - dt);
  T.visaMynt += (S.mynt - T.visaMynt) * Math.min(1, dt * 8); if(Math.abs(S.mynt - T.visaMynt) < 0.5) T.visaMynt = S.mynt;
  guideSteg();
  sparT += dt; if(sparT > 2){ sparT = 0; spara(); }
}
function rita(){
  KN = [];
  c.save();
  if(T.skak > 0) c.translate(Math.round((R_() - 0.5) * 3), Math.round((R_() - 0.5) * 3));
  if(S.vy === 'grav') ritaFalt(); else ritaMuseum();
  if(T.slag){ const im = IK[T.slag.ik] || IK.spade, k = T.slag.t / 0.2; put(c, im, T.slag.x - 2 + Math.round(k * 4), T.slag.y - 18 + Math.round(Math.sin(k * Math.PI) * 8)); }
  for(const p of T.partiklar) fill(c, p.x, p.y, p.s, p.s, p.col);
  c.restore();
  for(const t of T.texter){ const k = t.t / t.life; c.globalAlpha = k > 0.7 ? (1 - k) / 0.3 : 1; text(c, t.s, t.x, t.y - k * 16, { align: 'c', color: t.col, outline: '#2a1c1e' }); c.globalAlpha = 1; }
  ritaHud();
  if(S.vy === 'grav') ritaFaltPanel(); else ritaMuseumPanel();
  if(T.modal === 'butik') ritaButik(); else if(T.modal === 'karta') ritaKarta(); else if(T.modal === 'meny') ritaMeny(); else if(T.modal === 'hel') ritaHel();
  ritaPrat();
  if(T.stor){ const k = T.stor.t / 1.6, y = 168 - Math.round((1 - Math.min(1, T.stor.t * 6)) * 10); c.globalAlpha = k > 0.75 ? (1 - k) / 0.25 : 1;
    text(c, T.stor.s, 117, y, { align: 'c', color: '#ffb08a', scale: 2, outline: '#2a1c1e' }); c.globalAlpha = 1; }
  for(const f of T.flyg){ if(f.t < 0) continue; const k = Math.min(1, f.t / f.life), e = k * k, x = f.x0 + (f.x1 - f.x0) * e, y = f.y0 + (f.y1 - f.y0) * e - Math.sin(k * Math.PI) * 30;
    if(f.ik){ c.globalAlpha = 1 - k * 0.4; put(c, f.ik, x, y); c.globalAlpha = 1; } else put(c, IK.litetMynt, x - 4, y - 4); }
}
function loop(nu){
  const dt = Math.min(0.1, (nu - senast) / 1000); senast = nu;
  uppdatera(dt); rita(); requestAnimationFrame(loop);
}
document.addEventListener('visibilitychange', () => { if(document.hidden) spara(); });
requestAnimationFrame(loop);
window.SPEL = { S: () => S, T };
