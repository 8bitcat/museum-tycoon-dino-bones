// Museum Tycoon: Dino Bones – i Pixel Heroes-stilen (en logisk skärm på 234×506 bildpunkter, allt ritat i kod).
// Loopen: gräv fram ben (spade, pensel, hacka, sond) på en grävplats → åk hem och pussla in dem på skelettet i salen →
// besökarna betalar entré i kassan → köp bättre verktyg i Fältbutiken och bygg ut museet → nya platser och djur öppnas
// med stjärnorna. Sju platser och elva djur (djur.js, djur2.js), 21 småfynd (smafynd.js). Siffrorna ligger i balans.js.
import * as G from './grafik.js';
import { DJUR, DJUR_AV, skelett, FYND, SAL_X, SAL_Y } from './djur.js';
import { L, LANG, LANGS, setLang, langName } from './i18n.js';
import { ljudStart, ljud, musik, harMusik, installning, satt as sattLjud } from './ljud.js';
import * as P from './plattform.js';
import { VERSION as VERSION_TEXT } from './config.js';
import { SMAFYND } from './smafynd.js';
import { gcFinns, gcStart, gcLage, gcVisa } from './gamecenter.js';
import { STEG, GROP, SMA_CHANS, byggPris, kassaSek, korgPris, KISTA, DUBBLETT_SEK, VERKTYG, PARK } from './balans.js';
import { ritaParkbild } from './park.js';
import { UPPDRAG, LON, LEDTRAD, dagensUppdrag, helgId, onskan } from './idag.js';
import { vanner } from './vanner.js';
const { A, W, H, FONT, fill, put, text, panel, pergament, kort, nisch, knapp, stapel, bubbla, IK, glimt, skugga, figur, NAT, GUL, K, BONE, FOSS, RUTA, GX, GY, N } = G;
Object.assign(FOSS, FYND, SMAFYND);
// stora tal kortas: 12 400 → 12,4k, 3 500 000 → 3,5M
const DEC = LANG === 'en' || LANG === 'ms' ? '.' : ',';
function tal(n){ n = Math.floor(n); if(n < 10000) return String(n); let e = 0; while(n >= 1000 && e < 5){ n /= 1000; e++; } const v = n >= 100 ? Math.floor(n) : Math.floor(n * 10) / 10; return String(v).replace('.', DEC) + ['', 'k', 'M', 'G', 'T', 'P'][e]; }

// ---------- skärmen ----------
// Spelet är ritat 234×506. Skalan är alltid ett helt antal skärmpixlar per bildpunkt. Får det plats en lägre bild i ett
// steg större skala (iPhone SE) kortas landskapet, och är skärmen större än spelet fylls resten av mer himmel, mark och vägg.
// V = lagrens förskjutning i höjdled: scen (gropen och salen), topp (raden med mynt), pnl (panelen längst ner), mod (rutorna).
const cv = document.getElementById('spel'), c = cv.getContext('2d'), HMIN = 440, CWMAX = W + 2 * G.E - 4, CHMAX = 616;
const V = { cw: W, ch: H, ox: 0, topp: 0, scen: 0, pnl: 0, mod: 0, skala: 1 };
function passa(){
  const dpr = devicePixelRatio || 1, pw = innerWidth * dpr, ph = innerHeight * dpr; let s = Math.min(pw / W, ph / HMIN); if(s >= 1) s = Math.floor(s);
  V.cw = Math.min(CWMAX, Math.max(W, Math.round(pw / s))); V.ch = Math.min(CHMAX, Math.max(HMIN, Math.round(ph / s))); V.ox = Math.floor((V.cw - W) / 2); V.skala = s / dpr;
  const matt = document.getElementById('safe'), safe = Math.ceil((matt ? matt.offsetHeight : 0) * dpr / s), e = V.ch - H;
  if(e >= 0){ const b = Math.min(14, Math.round(e * 0.16)), g = Math.min(22, Math.round(e * 0.25)); V.pnl = e - b; V.scen = V.pnl - g; V.topp = Math.max(Math.round(e * 0.1), safe - 34); V.mod = Math.round(e / 2); }
  else { V.pnl = V.scen = e; V.topp = Math.max(-26, safe - 34); V.mod = Math.round(e * 0.72); }
  cv.width = V.cw; cv.height = V.ch; c.imageSmoothingEnabled = false; cv.style.width = V.cw * V.skala + 'px'; cv.style.height = V.ch * V.skala + 'px';
}
// rita och registrera knappar i ett lager. XO används när salarna glider förbi varandra
let DY = 0, XO = 0;
const bas = () => c.setTransform(1, 0, 0, 1, V.ox + XO, DY);
function lag(dy, fn){ const o = DY; DY = dy; bas(); fn(); DY = o; bas(); }
const bred = (y, h, o) => panel(c, -V.ox, y, V.cw, h, o);
addEventListener('resize', passa); passa();

// ---------- platserna ----------
const PLATSER = [
  { id: 'kust', namn: ['Cliff Coast', 'Klippkusten'], sma: ['ammonit', 'trilobit', 'hajtand'] },
  { id: 'oken', namn: ['Red Desert', 'Röda öknen'], sma: ['agg', 'oros', 'fotspar'] },
  { id: 'trask', namn: ['The Swamp', 'Träsket'], sma: ['ormbunke', 'slanda', 'kotte'] },
  { id: 'glaciar', namn: ['The Glacier', 'Glaciären'], sma: ['isblomma', 'isfisk', 'stenyxa'] },
  { id: 'vulkan', namn: ['Volcano Isle', 'Vulkanön'], sma: ['obsidian', 'olivin', 'lavablad'] },
  { id: 'havet', namn: ['The Sea Floor', 'Havsbotten'], sma: ['sjostjarna', 'sjolilja', 'krabba'] },
  { id: 'moln', namn: ['Cloud Peaks', 'Molntopparna'], sma: ['fjader', 'skalbagge', 'ginkgo'] },
];
for(const p of PLATSER) p.djur = DJUR.filter(d => d.plats === p.id).map(d => d.id);
const SMA_NAMN = { ammonit: ['Ammonite', 'Ammonit'], trilobit: ['Trilobite', 'Trilobit'], hajtand: ['Shark tooth', 'Hajtand'], agg: ['Dino egg', 'Dinoägg'], oros: ['Desert rose', 'Ökenros'], fotspar: ['Footprint', 'Fotspår'],
  ormbunke: ['Fern', 'Ormbunke'], slanda: ['Dragonfly', 'Trollslända'], kotte: ['Stone cone', 'Stenkotte'], isblomma: ['Ice flower', 'Isblomma'], isfisk: ['Frozen fish', 'Frusen fisk'], stenyxa: ['Stone axe', 'Stenyxa'],
  obsidian: ['Obsidian', 'Obsidian'], olivin: ['Olivine', 'Olivin'], lavablad: ['Lava leaf', 'Lavablad'],
  sjostjarna: ['Sea star', 'Sjöstjärna'], sjolilja: ['Sea lily', 'Sjölilja'], krabba: ['Crab', 'Krabba'], fjader: ['Feather', 'Fjäder'], skalbagge: ['Beetle', 'Skalbagge'], ginkgo: ['Ginkgo leaf', 'Ginkgoblad'] };
const PLATS = Object.fromEntries(PLATSER.map(p => [p.id, p]));
const BG = {}, bakgrund = id => BG[id] || (BG[id] = G.faltBakgrund(id, L(['Shop', 'Butik'])));
const RUTH_PEKA = G.RUTH('peka'), RUTH_PENSEL = G.RUTH('pensel'), RUTH_MUS = G.RUTH('peka', true);

// ---------- regler ----------
const SPAD_SEK = 240;                                    // en ny spade var 4:e minut (2 med Dubbla spadar)
const HACKA = [null, { max: 10, kraft: 1, laga: 25 }, { max: 25, kraft: 2, laga: 40 }, { max: 60, kraft: 3, laga: 90 }];
const PENSEL_DRAG = [0, 3, 2, 1];
const UTBYGG = {
  skyltar: { namn: ['Signs & posters', 'Skyltar och affischer'], text: ['Each level: entry fee +25%.', 'Varje nivå: entrén +25 %.'] },
  kassa: { namn: ['Bigger till', 'Större kassa'], text: ['Each level: the till holds more.', 'Varje nivå: kassan rymmer mer.'] },
  guide: { namn: ['Museum guide', 'Museiguide'], text: ['Each level: 30% more visitors.', 'Varje nivå: 30 % fler besökare.'] },
  souvenir: { namn: ['Gift shop', 'Souvenirbutik'], text: ['Visitors drop more bonus coins.', 'Besökarna tappar fler bonusmynt.'] },
};
const NYCKEL = 'dinobones.spel';
const idag = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const dagMellan = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);

function rng(seed){ let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const delInfo = (dj, del) => DJUR_AV[dj].delar.find(d => d[0] === del);
const delNamn = (dj, del) => L(delInfo(dj, del)[2]);
const djurNamn = dj => L(DJUR_AV[dj].namn);
const platsNamn = id => L(PLATS[id].namn);
const smaNamn = k => L(SMA_NAMN[k]);
const fyndNamn = f => f.typ === 'ben' ? delNamn(f.djur, f.del) : f.typ === 'sma' ? smaNamn(f.sort) : f.typ === 'barn' ? L(['Amber', 'Bärnsten']) : L(['Seashell', 'Snäcka']);

// ---------- grävplatser ----------
function tomPlats(id, nr){ return { id, nr, celler: Array.from({ length: N * N }, () => ({ L: [{ m: 'jord' }], f: -1, drag: 0, sond: null })), fynd: [], klar: false }; }
function ryms(p, foss, x, y){ const F = FOSS[foss]; if(x < 0 || y < 0 || x + F.w > N || y + F.h > N) return false;
  for(let r = y; r < y + F.h; r++) for(let k = x; k < x + F.w; k++) if(p.celler[r * N + k].f >= 0) return false; return true; }
function lagg(p, f, x, y){
  const i = p.fynd.length, F = FOSS[f.foss]; p.fynd.push({ ...f, x, y, sprickor: 0, tagen: false, trasig: false, syns: false });
  for(let r = y; r < y + F.h; r++) for(let k = x; k < x + F.w; k++) p.celler[r * N + k].f = i;
}
const benFynd = (dj, del) => ({ typ: 'ben', djur: dj, del, foss: delInfo(dj, del)[1] });
const BARN = { typ: 'barn', foss: 'barn' }, SNACKA = { typ: 'snacka', foss: 'snacka' };
// Första platsen är lätt och bestämd i förväg: fyra ben nära ytan, glitter syns från start, stenar går sönder på ett slag.
function forstaPlats(){
  const p = tomPlats('kust', 1);
  lagg(p, benFynd('trex', 'kake'), 2, 2); lagg(p, benFynd('trex', 'revben'), 1, 4); lagg(p, benFynd('trex', 'hals'), 5, 4); lagg(p, benFynd('trex', 'ben'), 4, 6); lagg(p, BARN, 7, 6); lagg(p, SNACKA, 1, 7);
  for(const cell of p.celler) if(cell.f >= 0) cell.L = [{ m: 'lera' }, { m: 'jord' }];
  p.celler[6 * N + 7].L = [{ m: 'lera' }, { m: 'sten', hp: 1 }];
  for(const [k, r] of [[5, 1], [7, 3], [0, 5], [3, 8], [8, 0]]) p.celler[r * N + k].L.push({ m: 'sten', hp: 1 });
  return p;
}
const smaFynd = k => ({ typ: 'sma', sort: k, foss: k });
function nyPlats(id, nr){
  const PL = PLATS[id], GR = GROP[id], dj = platsDjur(id), R = rng((Date.now() ^ (nr * 7919) ^ (GR.svar * 104729)) >>> 0), p = tomPlats(id, nr), d = nr + GR.svar;
  const vaskan = [...S.vaska, ...S.nya], iVaskan = del => vaskan.some(v => v.djur === dj && v.del === del);
  const saknas = DJUR_AV[dj].delId.filter(del => !harDel(dj, del) && !iVaskan(del)).sort(() => R() - 0.5);
  const val = saknas.slice(0, GR.ben).map(del => benFynd(dj, del));
  const nyaSma = PL.sma.filter(k => !S.museum.sma[k] && !vaskan.some(v => v.sort === k)).sort(() => R() - 0.5);
  if(nyaSma.length && (nr % 2 === 0 || R() < SMA_CHANS)) val.push(smaFynd(nyaSma[0])); else if(R() < 0.4) val.push(smaFynd(PL.sma[Math.floor(R() * 3)]));
  // allt på plats: då ligger helst ett ben som kan byta ut ett sprucket
  if(!saknas.length){ const sp = PL.djur.filter(a => S.museum.hela[a]).flatMap(a => spruckna(a).filter(del => !vaskan.some(v => v.djur === a && v.del === del && !v.sprickor)).map(del => [a, del])); val.push(benFynd(...(sp.length ? sp[Math.floor(R() * sp.length)] : [dj, DJUR_AV[dj].delId[Math.floor(R() * 8)]]))); }
  while(val.length < 3) val.push(R() < 0.5 ? BARN : SNACKA); if(R() < 0.5) val.push(R() < 0.5 ? BARN : SNACKA);
  for(const f of val) for(let t = 0; t < 120; t++){ const x = Math.floor(R() * N), y = Math.floor(R() * N); if(ryms(p, f.foss, x, y)){ lagg(p, f, x, y); break; } }
  for(const cell of p.celler){
    let dj2 = 1 + (R() < 0.4 ? 1 : 0) + (d >= 3 && R() < 0.3 ? 1 : 0); if(cell.f >= 0) dj2 = Math.max(dj2, 2) + (d >= 3 ? 1 : 0);
    if(GR.djup) dj2 = cell.f >= 0 ? GR.djup : GR.djup - (R() < 0.5 ? 1 : 0);      // de djupa platserna: marken avslöjar inte var fynden ligger
    cell.L = []; for(let i = 0; i < dj2 - 1; i++) cell.L.push({ m: 'lera' }); cell.L.push({ m: 'jord' });
  }
  const stenar = Math.min(26, 6 + d * 3);
  for(let i = 0, t = 0; i < stenar && t < 200; t++){ const cell = p.celler[Math.floor(R() * N * N)]; if(cell.L[cell.L.length - 1].m === 'sten') continue; cell.L.push({ m: 'sten', hp: d >= 2 ? 2 : 1 }); i++; }
  return p;
}

// ---------- läget ----------
function nyttLage(){ return { v: 2, mynt: 30, spadar: 40, spadT: Date.now(), hacka: { niva: 1, hall: 10 }, pensel: 1, sond: false, verktyg: null, vy: 'grav', platsId: 'kust',
  gravning: { kust: forstaPlats() }, vaska: [], nya: [],
  museum: { delar: {}, hela: {}, sma: {}, barn: 0, snacka: 0, kassa: 0, t: Date.now(), sal: 'trex', utbygg: { skyltar: 0, kassa: 0, guide: 0, souvenir: 0 } },
  oppnade: { kust: true }, guide: { steg: 0, klar: false }, sett: {},
  dag: { senast: null, svit: 0, i: 0 }, st: { dagar: 0, sessioner: 0, forsta: idag(), sistDag: null },
  kop: { own: {}, tx: [], erbj: null, evig: false }, exp: {}, korg: { d: null, n: 0 } }; }
// gamla sparfiler får det som kommit till. Inget tas bort och inget låses.
function fyllPa(s){ s.exp ||= {}; s.korg ||= { d: null, n: 0 }; s.museum.sma ||= {}; s.museum.guld ||= {}; s.museum.park ||= {}; s.affisch |= 0; s.stamplar |= 0; for(const d of DJUR) s.museum.delar[d.id] ||= {}; return s; }
function ladda(){ try{ const j = JSON.parse(localStorage.getItem(NYCKEL)); if(j && j.v === 2 && j.gravning) return fyllPa(j); }catch(e){} return null; }
function spara(){ try{ localStorage.setItem(NYCKEL, JSON.stringify(S)); }catch(e){} }
let S = ladda();
const befintlig = !!S;
if(!S) S = fyllPa(nyttLage());
const T = { tid: 0, partiklar: [], texter: [], flyg: [], besok: [], bonus: [], skak: 0, tips: null, stor: null, acc: 0, placera: [], visaMynt: S.mynt, modal: null, slag: null, helNar: 0, helDjur: null,
  kassaFullSagt: 0, flik: 'verktyg', svar: null, slutSagt: -99, iapVisad: false, slutIap: false, nyPlats: null, nyDjur: null, dagGava: null, scroll: 0, blad: 0,
  ruth: { x: 22, y: 186, tx: 22, ty: 186, flip: false, v: null, slag: 0, sist: 9 }, bitar: [], vagor: [], svarRad: null, resa: null, byt: null, bygge: null, byggt: null, borta: null, stilla: 0, malSkak: 0, passT: 0 };
const grav = () => S.gravning[S.platsId];

// ---------- ekonomin ----------
const harDel = (dj, del) => !!S.museum.delar[dj][del];
const spruckna = dj => DJUR_AV[dj].delId.filter(del => S.museum.delar[dj][del]?.sprickor > 0);
const antalBen = dj => Object.keys(S.museum.delar[dj]).length;
const totBen = () => DJUR.reduce((s, d) => s + antalBen(d.id), 0);
const antalHela = () => DJUR.filter(d => S.museum.hela[d.id]).length;
const ub = k => S.museum.utbygg[k] | 0;
const entre = () => Math.round((1 + totBen() + Math.min(3, S.museum.barn) + Math.min(3, S.museum.snacka) + 6 * antalHela()) * (1 + 0.25 * ub('skyltar')) * (helgAktiv() ? LON.entre : 1));
const helgAktiv = () => !!S.helg?.stallt && S.helg.id === helgId();
const antalPark = () => Object.keys(PARK.pris).filter(k => S.museum.park[k]).length;
const takt = () => (0.08 + 0.04 * totBen() + 0.15 * antalHela()) * (1 + 0.3 * ub('guide')) * (1 + PARK.lockar * antalPark());
const inkomst = () => takt() * entre();                    // mynt i sekunden
const kassaMax = () => Math.round(Math.max((100 + 30 * totBen() + 150 * antalHela()) * (1 + 0.6 * ub('kassa')), inkomst() * kassaSek(ub('kassa'))));
const stjarnor = () => DJUR.reduce((s, d) => s + Math.floor(antalBen(d.id) / 2) + (S.museum.hela[d.id] ? 2 : 0), 0) + antalSma();
const SMA_ALLA = PLATSER.flatMap(p => p.sma);
// sorterna i samlingen: femton småfynd, bärnsten och snäcka. Varje sort ger en stjärna.
// Game Center: hur långt varje prestation har kommit i procent (id:na i app/gamecenter.json)
const gcKoll = () => { const del = (n, av) => Math.min(100, Math.floor(n / av * 100)); gcLage({ stjarnor: stjarnor(), ach: { ...Object.fromEntries(DJUR.map(d => ['djur.' + d.id, S.museum.hela[d.id] ? 100 : del(antalBen(d.id), 9)])),
  platser: del(PLATSER.filter(p => oppen(p.id)).length, PLATSER.length), samlingen: del(antalSma(), SMA_ALLA.length + 2), guld: del(Object.keys(S.museum.guld).length, DJUR.length), parken: del(antalPark(), Object.keys(PARK.pris).length) } }); };
const antalSma = () => SMA_ALLA.filter(k => S.museum.sma[k]).length + (S.museum.barn ? 1 : 0) + (S.museum.snacka ? 1 : 0);
// djuret är öppnat: stjärnorna räcker och expeditionen är utrustad
const uppe = dj => stjarnor() >= STEG[dj].krav && (!STEG[dj].pris || !!S.exp[dj]);
// djuret man gräver efter på en plats, och nästa som väntar där (när det förra är helt)
const platsDjur = id => { const l = PLATS[id].djur; return l.find(d => uppe(d) && !S.museum.hela[d]) || l.filter(uppe).at(-1) || l[0]; };
const nastaDjur = id => { const l = PLATS[id].djur, i = l.findIndex(d => !uppe(d)); return i < 0 || (i > 0 && !S.museum.hela[l[i - 1]]) ? null : l[i]; };
const korgNu = () => S.korg.d === idag() ? S.korg.n : 0, korgKostar = () => korgPris(korgNu());
function kopKorg(){ S.korg = { d: idag(), n: korgNu() + 1 }; S.spadar += 10; }
const kistMynt = k => Math.round(Math.max(KISTA[k][0], inkomst() * 60 * KISTA[k][1]));
const dubbla = () => !!(S.kop.own.dubbla || S.kop.own.bonevale);
const spadMax = () => dubbla() ? 80 : 40;
const spadSek = () => dubbla() ? SPAD_SEK / 2 : SPAD_SEK;
const benIVaskan = () => S.vaska.filter(v => v.typ === 'ben').length;
const hintDjup = () => grav().nr === 1 && grav().id === 'kust' ? 9 : S.pensel;
const dragBehov = () => Math.max(1, PENSEL_DRAG[S.pensel] - (grav().nr === 1 && grav().id === 'kust' ? 2 : 0));
const oppen = id => uppe(PLATS[id].djur[0]);
const speldagar = () => S.st.dagar;
// medan man var borta: kassan fylls
function varitBorta(){
  const dt = Math.max(0, (Date.now() - S.museum.t) / 1000), fore = S.museum.kassa; S.museum.t = Date.now();
  S.museum.kassa = Math.max(fore, Math.min(kassaMax(), fore + dt * takt() * entre() * 0.5));
  const spad = Math.max(0, Math.min(spadMax() - S.spadar, Math.floor((Date.now() - S.spadT) / 1000 / spadSek()))), mynt = Math.floor(S.museum.kassa - fore);
  if(dt > 1800 && S.guide.klar && (mynt > 0 || spad > 0)) T.borta = { mynt, spad };
}
varitBorta();

// ---------- knappar (ritas och registreras varje bildruta) ----------
let KN = [];
const yta = (x, y, w, h, fn, lager = 0) => KN.push({ x, y: y + DY, w, h, fn, lager, dy: DY });
const overallt = (fn, lager = 1) => KN.push({ x: -V.ox, y: 0, w: V.cw, h: V.ch, fn, lager, dy: 0 });
const inne = (b, x, y) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h;
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); ljudStart(); musik(S.vy === 'museum' ? 'museum' : 'falt');
  const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * V.cw / r.width - V.ox, y = (e.clientY - r.top) * V.ch / r.height;
  if(T.resa){ T.resa = null; return; }                       // resan går att trycka bort
  if(T.bygge){ if(y - V.pnl < 465){ T.bygge.t = 99; return; } T.bygge = null; }   // menyn längst ner svarar direkt, andra tryck hoppar över animationen
  for(const b of KN.filter(b => b.lager === 2).reverse()) if(inne(b, x, y)) return b.fn(x, y - b.dy);
  const g = aktivGuide();
  if(g){ if(!g.malRect || g.nasta || !inne(g.malRect, x, y)){ if(g.malRect){ T.malSkak = 0.35; T.stilla = Math.max(T.stilla, 7); ljud('klonk'); } return; } }
  const lager = T.modal ? 1 : 0;
  for(const b of KN.filter(b => b.lager === lager).reverse()) if(inne(b, x, y)) return b.fn(x, y - b.dy);
});
const oppnaModal = m => { if(m === 'karta') T.blad = bladAv((PLATSER.find(p => redoSteg(p.id)) || PLATS[S.platsId]).id); if(m === 'samling') T.blad = bladAv(S.platsId); T.modal = m; ljud('klick'); };

// ---------- effekter ----------
const R_ = Math.random;
function puff(x, y, cols, n = 8, spd = 30){ for(let i = 0; i < n; i++) T.partiklar.push({ x, y, vx: (R_() - 0.5) * spd * 2, vy: -R_() * spd - 8, t: 0, life: 0.35 + R_() * 0.4, col: cols[Math.floor(R_() * cols.length)], s: R_() < 0.3 ? 2 : 1 }); }
const flytText = (s, x, y, col = '#fff8ec') => T.texter.push({ s, x, y, t: 0, life: 1.1, col });
const flygMynt = (x0, y0, n) => { for(let i = 0; i < n; i++) T.flyg.push({ x0: x0 + (R_() - 0.5) * 12, y0: y0 + V.scen + (R_() - 0.5) * 8, x1: 10, y1: 46 + V.topp, t: -i * 0.05, life: 0.6 }); };
// svaret på ett tryck i en öppen ruta (köpt, byggt, saknar mynt): ligger ovanpå rutan. fn = vad ett tryck på raden gör
function svara(s, o = {}){ T.svarRad = { s, t: 0, ok: !!o.ok, fn: o.fn || null, pris: o.pris }; }
function saknarMynt(pris){
  ljud('klonk'); const n = tal(Math.ceil(pris - S.mynt)), k = Math.floor(S.museum.kassa);
  if(k >= 1) svara(L(['You need {0} more coins. The till holds {1}. Tap here to go there.', 'Du saknar {0} mynt. Kassan har {1}. Tryck här för att gå dit.'], n, tal(k)), { pris, fn: () => { T.modal = null; T.svarRad = null; gaTill('museum'); } });
  else svara(L(['You need {0} more coins. Visitors pay in the museum.', 'Du saknar {0} mynt. Besökarna betalar i museet.'], n), { pris });
}
function tips(s, sek = 4.5){ if(T.modal) svara(s); if(T.tips && T.tips.s === s && T.tips.t < 1.2) return; T.tips = { s, t: 0, sek }; }
function engang(nyckel, s, sek){ if(S.sett[nyckel]) return; S.sett[nyckel] = 1; tips(s, sek); }
const STEN_F = [0xb0aaa0, 0x8a8478, 0x6a645c], DAMM_F = [0xfff0d0, 0xeedcb4, 0xd8c090], BEN_F = [0xf6eedc, 0xddd0b0, 0xb8a888];
const farg = m => { const R = G.TEMA[S.platsId][m]; return R ? [R[1], R[2], R[3]] : STEN_F; };

// ---------- grävandet ----------
const cellAv = (k, r) => grav().celler[r * N + k];
const cellerI = f => { const F = FOSS[f.foss], out = []; for(let r = f.y; r < f.y + F.h; r++) for(let k = f.x; k < f.x + F.w; k++) out.push(cellAv(k, r)); return out; };
const framme = f => cellerI(f).every(cell => cell.L.length === 0);
const hojd = (k, r) => (k < 0 || r < 0 || k >= N || r >= N) ? 2 : cellAv(k, r).L.length;
// Ruth går till rutan och använder verktyget, och går tillbaka till kanten när hon har stått stilla en stund
const RUTH_HEM = [22, 186];
function ruthTill(k, r, V){ const R = T.ruth, [mx, my] = cellMitt(k, r), hoger = k >= 2; R.tx = mx + (hoger ? -15 : 15); R.ty = my + 6; R.flip = !hoger; R.v = V; R.slag = 0; R.sist = 0; T.stilla = 0; }
// en bild går sönder i bitar som faller
function sonder(im, x, y, nx = 4, ny = 2){ const w = im.width / nx, h = im.height / ny; for(let i = 0; i < nx; i++) for(let j = 0; j < ny; j++) T.bitar.push({ im, sx: Math.floor(i * w), sy: Math.floor(j * h), sw: Math.ceil(w), sh: Math.ceil(h), x: x + i * w, y: y + j * h, vx: (i - (nx - 1) / 2) * 16 + (R_() - 0.5) * 24, vy: -40 - R_() * 50, t: 0 }); }
const cellMitt = (k, r) => [GX + k * RUTA + 12, GY + r * RUTA + 12];
const spendera = () => { if(S.spadar >= spadMax()) S.spadT = Date.now(); S.spadar--; };

function valjVerktyg(id){
  if(id === 'sond' && !S.sond){ tips(L(['The sound probe is sold in the Field Shop by the tent.', 'Ljudsonden finns i Fältbutiken vid tältet.'])); return; }
  if(id === 'hacka' && S.hacka.hall <= 0){ tips(L(['The pick is broken. Earn coins in the museum and buy a new one in the Field Shop.', 'Hackan är trasig. Tjäna mynt i museet och köp en ny i Fältbutiken.'])); return; }
  S.verktyg = id; ljud('klick');
}
function gravCell(k, r){
  const cell = cellAv(k, r), Ls = cell.L, topp = Ls[Ls.length - 1], V = S.verktyg, [mx, my] = cellMitt(k, r);
  if(!topp){
    if(cell.f >= 0){ const f = grav().fynd[cell.f]; if(!f.tagen && !f.trasig){ if(framme(f)) taUpp(f); else tips(L(['Dig out the whole find first, then you can pick it up.', 'Gräv fram hela fyndet först, sedan kan du ta upp det.'])); } }
    return;
  }
  if(!V){ tips(L(['Pick a tool at the bottom first.', 'Välj ett verktyg längst ner först.'])); return; }
  if(S.spadar <= 0) return slutSpadar();
  ruthTill(k, r, V);
  if(V === 'sond'){
    const v = S.sond2 ? 2 : 1; let n = 0; for(let dr = -v; dr <= v; dr++) for(let dk = -v; dk <= v; dk++){ const kk = k + dk, rr = r + dr; if(kk < 0 || rr < 0 || kk >= N || rr >= N) continue; const cc = cellAv(kk, rr);
      if(cc.f >= 0 && cc.L.length > 0){ const f = grav().fynd[cc.f]; if(!f.tagen && !f.trasig){ n++; if(S.sond2) f.avsl = true; } } }
    T.vagor.push({ k, r, v, t: 0 }); cell.sond = n; spendera(); ljud('hitta'); flytText(n === 1 ? L(['1 piece nearby', '1 bit nära']) : n ? L(['{0} pieces nearby', '{0} bitar nära'], n) : L(['Quiet here', 'Tyst här']), mx, my - 10, n ? '#fff0a0' : '#c0c8d8'); return;
  }
  if(topp.m === 'sten'){
    if(V !== 'hacka'){ ljud('klonk'); T.skak = 0.12; flytText(L(['Clonk!', 'Klonk!']), mx, my - 8, '#d8dce8'); tips(L(['That is rock. Use the pick!', 'Det är sten. Ta hackan!']), 3); return; }
    if(S.hacka.hall <= 0) return valjVerktyg('hacka');
    slit(); topp.hp -= HACKA[S.hacka.niva].kraft; puff(mx, my, STEN_F, 10, 40); T.skak = 0.15; ljud('hacka');
    if(topp.hp > 0){ flytText(L(['Crack', 'Krack']), mx, my - 8, '#d8dce8'); hackaKoll(); return; }
    taBort(k, r, 'hacka');
    if(S.hacka.niva >= 3) for(const [dk, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]){ const kk = k + dk, rr = r + dr; if(kk < 0 || rr < 0 || kk >= N || rr >= N) continue; const g = cellAv(kk, rr); if(g.L[g.L.length - 1]?.m === 'sten'){ g.L.pop(); puff(...cellMitt(kk, rr), STEN_F, 10, 36); } }   // titanhackan tar grannstenarna på köpet
    hackaKoll(); return;
  }
  if(V === 'hacka'){ if(S.hacka.hall <= 0) return valjVerktyg('hacka'); slit(); T.skak = 0.1; taBort(k, r, 'hacka'); hackaKoll(); return; }
  if(V === 'spade'){ taBort(k, r, 'spade'); return; }
  if(V === 'pensel'){
    cell.drag++; puff(mx + (R_() - 0.5) * 10, my, DAMM_F, 4, 16); ljud('borste');
    if(cell.drag >= dragBehov()){ cell.drag = 0; taBort(k, r, 'pensel'); }
  }
}
const slit = () => { if(!S.kop.evig) S.hacka.hall--; };
function taBort(k, r, V){
  const cell = cellAv(k, r), lager = cell.L.pop(), [mx, my] = cellMitt(k, r);
  cell.drag = 0; cell.sond = null; spendera(); rakna('lager'); if(lager.m === 'sten') rakna('sten'); else if(V === 'pensel') rakna('borsta');
  puff(mx, my, lager.m === 'sten' ? STEN_F : farg(lager.m), lager.m === 'sten' ? 14 : 9, 36); if(V !== 'pensel') ljud(lager.m === 'sten' ? 'krasch' : 'grav');
  if(cell.f >= 0){
    const f = grav().fynd[cell.f];
    if(!f.tagen && !f.trasig && cell.L.length === 0 && V !== 'pensel'){
      f.sprickor += V === 'hacka' ? 2 : 1; ljud('spricka'); T.skak = 0.2;
      if(f.sprickor >= 3){ f.trasig = true; puff(mx, my, BEN_F, 18, 50); { const F = FOSS[f.foss], [fx, fy] = fyndMitt(f); sonder(F.im, fx - F.im.width / 2, fy - F.im.height / 2); } T.stor = { s: L(['It broke!', 'Det gick sönder!']), t: 0 }; S.sett.trasiga = (S.sett.trasiga | 0) + 1;
        tips(L(['Ouch! {0} broke. Use the brush next to finds.', 'Aj! {0} gick sönder. Använd penseln närmast fynden.'], fyndNamn(f)), 5); platsKoll(); return; }
      flytText(L(['Cracked!', 'Sprack!']), mx, my - 10, '#ff9a7a'); engang('spricka', L(['Ouch, it cracked! The shovel and the pick crack bones. The brush is gentle.', 'Aj, det sprack! Spaden och hackan spräcker ben. Penseln är varsam.']), 5);
    }
    if(!f.tagen && !f.trasig && framme(f) && !f.syns){ f.syns = true; ljud('hitta'); const fm = fyndMitt(f); puff(fm[0], fm[1], [0xfff8ec, 0xffe890], 14, 30);
      flytText(fyndNamn(f) + '!', fm[0], fm[1] - 14, '#fff0a0'); engang('framme', L(['There! Tap the find to put it in your bag.', 'Där! Tryck på fyndet så hamnar det i väskan.']), 4); }
  } else if(V !== 'pensel'){
    for(let dr = -1; dr <= 1; dr++) for(let dk = -1; dk <= 1; dk++){ const kk = k + dk, rr = r + dr; if(kk < 0 || rr < 0 || kk >= N || rr >= N) continue; const cc = cellAv(kk, rr);
      if(cc.f >= 0 && cc.L.length > 0){ const f = grav().fynd[cc.f]; if(!f.tagen && !f.trasig){ puff(mx, my - 4, DAMM_F, 10, 24); flytText('Puff!', mx, my - 10, '#fff0d0');
        engang('nara', L(['Puff! Something lies close. Switch to the brush where it glitters.', 'Puff! Något ligger nära. Byt till penseln där det glittrar.']), 4.5); dr = dk = 2; } } }
  }
}
function hackaKoll(){
  if(S.hacka.hall > 0) return;
  S.hacka.hall = 0; S.verktyg = null; { const im = hackIkon(), x = T.ruth.tx + (T.ruth.flip ? -22 : 8), y = T.ruth.ty - 34; T.bitar.push({ im, sx: 0, sy: 0, sw: im.width, sh: 8, x, y, vx: T.ruth.flip ? -34 : 34, vy: -95, t: 0, stor: 1 }, { im, sx: 0, sy: 8, sw: im.width, sh: im.height - 8, x, y: y + 8, vx: T.ruth.flip ? 8 : -8, vy: -30, t: 0, stor: 1 }); puff(x + 8, y + 6, [0xe8eef4, 0x8c96a6, 0xfff0a0], 12, 50); } T.stor = { s: L(['The pick broke!', 'Hackan gick sönder!']), t: 0 }; ljud('trasig');
  tips(L(['The pick broke! Repair it in the Field Shop by the tent.', 'Hackan gick sönder! Laga den i Fältbutiken vid tältet.']), 6);
}
function slutSpadar(){
  ljud('klonk');
  if(T.tid - T.slutSagt > 45){ T.slutSagt = T.tid; T.modal = 'slut';
    // köpet visas högst en gång per pass, spadarna för mynt alltid. Första passet spadarna tar slut är det Spadkorgen, sedan Dubbla spadar
    const nytt = S.st.slutPass !== S.st.sessioner, forr = S.st.slutPass != null && nytt; if(nytt){ S.st.slutPass = S.st.sessioner; P.h('spadar_slut', { plats: S.platsId }); if(forr) S.st.slutIgen = 1; }
    T.slutIap = T.iapVisad ? false : S.st.slutIgen && !dubbla() ? 'dubbla' : 'spadkorg';
    if(T.slutIap){ T.iapVisad = true; P.h('erbjudande_visat', { plats: 'slut_pa_spadar' }); try { window.stats8?.butik('slut_pa_spadar'); } catch { /* ok */ } } }
  else tips(L(['Out of shovels. They refill by themselves.', 'Spadarna är slut. De fylls på av sig själva.']), 4);
}
const fyndMitt = f => { const F = FOSS[f.foss]; return [GX + f.x * RUTA + F.w * 12, GY + f.y * RUTA + F.h * 12]; };
function taUpp(f){
  f.tagen = true; rakna('fynd'); if(!f.sprickor) rakna('hela'); S.vaska.push({ typ: f.typ, djur: f.djur, del: f.del, sort: f.sort, sprickor: f.sprickor }); ljud('mynt');
  if(f.typ === 'ben'){ const d = idag(); if(S.dag.fyndDag !== d){ S.dag.fyndDag = d; S.dag.fynd = 0; } S.dag.fynd++; }
  const [x, y] = fyndMitt(f); puff(x, y, [0xfff8ec, 0xffe890], 10, 30);
  T.flyg.push({ ik: FOSS[f.foss].im, x0: x - 10, y0: y - 8 + V.scen, x1: 14, y1: 415 + V.pnl, t: 0, life: 0.6 });
  flytText(L(['In the bag', 'I väskan']), x, y - 12, '#9cd8d0'); if(!S.sett.fynd1){ S.sett.fynd1 = 1; P.h('forsta_fynd'); }
  if(!S.guide.klar && f.typ === 'ben'){ const [n, av] = guideBen(); if(n === 1 && av > 1) tips(L(['The first bone! Dig at the next glitter. {0} more, then we drive home.', 'Första benet! Gräv vid nästa glitter. {0} till, sedan åker vi hem.'], av - n), 7);
    else if(n === 2 && av > 2) engang('kostnad', L(['Every layer costs one shovel, whichever tool you use. They refill by themselves.', 'Varje lager kostar en spade, vilket verktyg du än använder. De fylls på av sig själva.']), 6); }
  platsKoll();
}
function platsKoll(){
  const p = grav(); if(p.klar || !p.fynd.every(f => f.tagen || f.trasig)) return;
  p.klar = true; rakna('grop'); P.h('grop_tomd', { plats: p.id + p.nr }); S.spadar += 8; flytText(L(['+8 shovels', '+8 spadar']), 117, 170, '#9ad8f0');
  tips(L(['The site is empty! Ruth adds 8 shovels. Go home and fit the bones, or start a new dig.', 'Platsen är tömd! Ruth bjuder på 8 spadar. Åk hem och pussla in benen, eller börja en ny utgrävning.']), 6);
}
function nyUtgravning(id = S.platsId){
  const g0 = S.gravning[id]; if(S.vy !== 'grav' || S.platsId !== id) res('grav', id); S.gravning[id] = nyPlats(id, g0 ? g0.nr + 1 : 1); S.platsId = id; S.vy = 'grav'; ruthHem();
  if(S.verktyg === 'hacka' && S.hacka.hall <= 0) S.verktyg = null; T.modal = null; ljud('kop'); musik('falt');
  tips(L(['New dig at {0}. Fossils lie deeper here, and the rocks are harder.', 'Ny utgrävning vid {0}. Här ligger fossilen djupare och stenarna är hårdare.'], platsNamn(id)), 5);
}
function gaTillPlats(id){
  if(!oppen(id)) return;
  if(S.vy === 'grav' && S.platsId !== id) res('grav', id); S.platsId = id; ruthHem(); S.oppnade[id] = true; if(!S.gravning[id]) S.gravning[id] = nyPlats(id, 1);
  gaTill('grav'); T.modal = null;
}
// expeditionen till nästa djur: kostar mynt en gång, sedan är djuret öppet för alltid
function kopSteg(dj){
  const ST = STEG[dj], D = DJUR_AV[dj]; if(uppe(dj) || stjarnor() < ST.krav) return;
  if(S.mynt < ST.pris){ saknarMynt(ST.pris); return; }
  S.mynt -= ST.pris; S.exp[dj] = true; S.oppnade[D.plats] = true; P.h('expedition', { plats: dj });
  if(paborjad(D.plats)){ gaTillPlats(D.plats); tips(L(['Finish this dig first. The next one hides bones of a {0}.', 'Gräv klart den här gropen först. I nästa ligger ben av en {0}.'], djurNamn(dj)), 6); } else nyUtgravning(D.plats);
  ljud('fanfar'); T.stor = { s: djurNamn(dj) + '!', t: 0 };
  engang('djupt', L(['Finds lie deep here and do not glitter at first. The sound probe shows where to dig.', 'Här ligger fynden djupt och glittrar inte från början. Ljudsonden visar var du ska gräva.']), 7);
}
// en grop där man har börjat gräva men inte är klar. Den kastas aldrig utan fråga
const paborjad = id => { const g = S.gravning[id]; return !!g && !g.klar && (g.fynd.some(f => f.tagen) || g.celler.some(q => !q.L.length)); };
const fastnat = id => paborjad(id) && S.hacka.hall <= 0 && !S.kop.evig && S.gravning[id].celler.some(q => q.L.at(-1)?.m === 'sten');
function ruthHem(){ Object.assign(T.ruth, { x: RUTH_HEM[0], y: RUTH_HEM[1], tx: RUTH_HEM[0], ty: RUTH_HEM[1], sist: 9, v: null }); }
// den korta resan med jeepen. Bytet är redan gjort när den visas
function res(vy, id){ const last = vy === 'museum' ? [...S.vaska, ...S.nya].filter(v => v.typ === 'ben').map(v => FOSS[delInfo(v.djur, v.del)[1]].im) : []; S.st.resor = (S.st.resor | 0) + 1; T.resa = { t: 0, tid: S.st.resor <= 3 ? 1.05 : 0.7, hem: vy === 'museum', id, last }; }
function gaTill(vy){
  if(vy === S.vy) return;
  res(vy, S.platsId); ruthHem(); T.svarRad = null;
  if(vy === 'museum' && S.vaska.length){ S.nya.push(...S.vaska); S.vaska = []; }
  if(vy === 'museum'){ const dj = S.nya.find(v => v.typ === 'ben')?.djur || platsDjur(S.platsId); if(dj) S.museum.sal = dj; }
  S.vy = vy; ljud('klick'); musik(vy === 'museum' ? 'museum' : 'falt');
  if(vy === 'museum' && S.guide.klar && S.nya.length) tips(L(['Welcome home! Tap Fit bones.', 'Välkommen hem! Tryck på Pussla in.']));
}

// ---------- museet ----------
const KASSA_RECT = { x: 180, y: 336, w: 54, h: 60 };
function pusslaIn(){
  if(!S.nya.length){ tips(L(['Your bag is empty. Dig up some bones first.', 'Väskan är tom. Gräv fram några ben först.'])); return; }
  let i = 0, salt = 0, nyaSma = 0, bytta = 0; rakna('pussla', S.nya.length); const fore = stjarnor();
  for(const v of S.nya){
    if(v.typ === 'ben'){ const gam = S.museum.delar[v.djur][v.del]; if(gam && gam.sprickor > v.sprickor){ gam.sprickor = v.sprickor; bytta++; if(v.djur === S.museum.sal) T.placera.push({ djur: v.djur, del: v.del, t: -i++ * 0.55 }); } else if(!gam){ S.museum.delar[v.djur][v.del] = { sprickor: v.sprickor }; if(v.djur === S.museum.sal) T.placera.push({ djur: v.djur, del: v.del, t: -i * 0.55 }); i++; } else salt++; }
    else if(v.typ === 'sma'){ if(S.museum.sma[v.sort]) salt++; else { flytText(smaNamn(v.sort) + '!', 60, 336 - nyaSma++ * 12, '#fff0a0'); P.h('smafynd', { plats: v.sort }); } S.museum.sma[v.sort] = (S.museum.sma[v.sort] | 0) + 1; }
    else { if(S.museum[v.typ] >= 3) salt++; S.museum[v.typ]++; }
  }
  S.nya = []; if(bytta) flytText(L(['Cracked bone replaced!', 'Sprucket ben utbytt!']), 117, 214, '#9cf0a0');
  if(nyaSma) engang('samling', L(['A new kind for the collection! Tap the display case to see it. Each new kind gives a star.', 'En ny sort till samlingen! Tryck på montern för att se den. Varje ny sort ger en stjärna.']), 6);
  if(salt){ const v = salt * Math.max(15, Math.round(inkomst() * DUBBLETT_SEK)); S.mynt += v; flytText(L(['Duplicates sold +{0}', 'Dubbletter sålda +{0}'], tal(v)), 117, 200, '#f6d050'); }
  if(!i) ljud('kop'); else ljud('pussla');
  if(!S.sett.pussel1){ S.sett.pussel1 = 1; P.h('forsta_pussel'); }
  for(const d of DJUR) if(antalBen(d.id) === 8 && !S.museum.hela[d.id]){ S.museum.hela[d.id] = true; S.museum.sal = d.id; T.helDjur = d.id; T.helNar = T.tid + i * 0.55 + 1; P.h('skelett_klart', { plats: d.id }); }
  guldKoll(); gcKoll(); const efter = stjarnor();
  for(const d of DJUR){ const ST = STEG[d.id], l = PLATS[d.plats].djur, i = l.indexOf(d.id), redo = !i || S.museum.hela[l[i - 1]]; if(efter >= ST.krav && redo && ST.krav && !S.exp[d.id] && !(S.sett.steg ||= {})[d.id]){ S.sett.steg[d.id] = 1; if(ST.pris || fore < ST.krav){ T.nyPlats = d.plats; T.nyDjur = d.id; P.h('plats_oppnad', { plats: d.id }); } } }
}
function tomKassa(){
  const n = Math.floor(S.museum.kassa);
  if(n <= 0){ tips(L(['The till is empty. Visitors pay when they come in.', 'Kassan är tom än. Besökarna betalar när de kommer in.'])); return; }
  if(n >= entre()) rakna('kassa');
  S.mynt += n; S.museum.kassa -= n; flygMynt(205, 352, Math.min(12, 3 + Math.floor(n / 10))); flytText('+' + tal(n), 205, 334, '#f6d050'); ljud('kassa');
  if(!S.sett.kassa1){ S.sett.kassa1 = 1; tips(L(['Spend the coins in the Field Shop or on museum upgrades under Build.', 'Mynten handlar du för i Fältbutiken, eller bygger ut museet under Bygg ut.']), 6); }
}
function nyBesokare(){
  const typ = Math.floor(R_() * G.BESOKARE.length);
  // lediga platser framför skelettet: ingen ställer sig framför montern till vänster eller disken till höger
  const fria = [74, 92, 110, 128, 146, 164].filter(m => !T.besok.some(b => b.lage !== 'ut' && Math.abs(b.mal - m) < 9)), m = fria.length ? fria[Math.floor(R_() * fria.length)] : 74 + R_() * 92;
  T.besok.push({ typ, x: -14 - V.ox, y: 382 + Math.floor(R_() * 22), mal: m + Math.round((R_() - 0.5) * 6), lage: 'in', t: 0 });
}
function betala(x, y){
  const max = kassaMax(), e = entre();
  if(S.museum.kassa >= max){ if(S.vy === 'museum' && T.tid - T.kassaFullSagt > 20){ T.kassaFullSagt = T.tid; tips(L(['The till is full! Empty it, or visitors pay nothing.', 'Kassan är full! Töm den, annars betalar besökarna inget.'])); } return; }
  S.museum.kassa = Math.min(max, S.museum.kassa + e);
  if(x != null) flytText('+' + tal(e), x, y, '#f6d050');
}
function bytSal(steg){ { const im = document.createElement('canvas'); im.width = V.cw; im.height = V.ch; im.getContext('2d').drawImage(cv, 0, 0); T.byt = { im, dir: steg, t: 0 }; }
  const i = DJUR.findIndex(d => d.id === S.museum.sal); S.museum.sal = DJUR[(i + steg + DJUR.length) % DJUR.length].id; T.placera = []; ljud('klick'); }
function bygg(k){
  const n = ub(k), pris = byggPris(k, n); if(pris == null) return;
  if(S.mynt < pris) return saknarMynt(pris);
  S.mynt -= pris; S.museum.utbygg[k] = n + 1; rakna('bygg'); ljud('kop');
  // syns det nya i salen stängs rutan en stund så att man ser bygget, annars räcker svaret i rutan
  const syns = k === 'skyltar' ? n < 5 : k === 'kassa' ? G.kassaSteg(n) !== G.kassaSteg(n + 1) : k === 'guide' ? G.guideAntal(n) !== G.guideAntal(n + 1) : n < 3;
  if(syns && T.modal === 'bygg' && S.vy === 'museum'){ T.modal = null; T.tips = null; T.bygge = { k, n, t: 0, slag: 0 }; } else { T.byggt = { k, t: 0 }; svara(L(['Built! {0}, level {1}.', 'Byggt! {0}, nivå {1}.'], L(UTBYGG[k].namn), n + 1), { ok: true }); }
 if(n < 9 || (n + 1) % 5 === 0) P.h('utbyggnad', { plats: k + (n + 1) });
}

// Museiparken: köps en gång, syns i målningen och lockar fler besökare
const PARKNAMN = { fontan: ['Fountain', 'Fontän'], rutschkana: ['Dino slide', 'Dinorutschkana'], kafe: ['Museum café', 'Museikafé'], vaxthus: ['Greenhouse', 'Växthus'], tag: ['Park train', 'Parktåg'], ballong: ['Balloon', 'Luftballong'] };
function kopPark(k){
  const pris = PARK.pris[k]; if(S.museum.park[k] || stjarnor() < PARK.krav) return;
  if(S.mynt < pris) return saknarMynt(pris);
  S.mynt -= pris; S.museum.park[k] = 1; gcKoll(); rakna('bygg'); T.parkNy = { k, t: 0 }; ljud('fanfar'); P.h('park', { plats: k });
  svara(L(['{0} is ready! More visitors are coming.', '{0} är klar! Fler besökare kommer.'], L(PARKNAMN[k])), { ok: true });
}

// ---------- Fältbutiken (mynt) och köpen (App Store) ----------
const hackIkon = () => [IK.hacka, IK.hacka, IK.stalhacka, IK.titanhacka][S.hacka.niva];
function varor(){
  const h = HACKA[S.hacka.niva], v = [];
  if(!S.kop.evig) v.push({ ik: S.hacka.hall <= 0 ? IK.trasig : hackIkon(), namn: S.hacka.hall <= 0 ? L(['New pick', 'Ny hacka']) : L(['Repair the pick', 'Laga hackan']),
    text: L(['Full strength again. Now {0} of {1} blows.', 'Hållbarheten blir full igen. Nu {0} av {1} slag.'], S.hacka.hall, h.max), pris: h.laga, klar: S.hacka.hall >= h.max ? L(['Whole', 'Hel']) : null, kop: () => { S.hacka.hall = h.max; } });
  if(S.hacka.niva >= 2) v.push({ ik: IK.titanhacka, namn: L(['Titanium pick', 'Titanhacka']), text: L(['60 blows, and the rocks right next to it break too.', '60 slag, och stenarna intill går sönder på köpet.']), pris: VERKTYG.titan, klar: S.hacka.niva >= 3 ? L(['Owned', 'Köpt']) : null, kop: () => { S.hacka = { niva: 3, hall: 60 }; } });
  else v.push({ ik: IK.stalhacka, namn: L(['Steel pick', 'Stålhacka']), text: L(['25 blows, and rocks break in a single blow.', '25 slag, och sten går sönder med ett enda slag.']), pris: 120, kop: () => { S.hacka = { niva: 2, hall: 25 }; } });
  v.push(S.pensel < 3 ? { ik: IK.pensel, namn: L(['Brush level {0}', 'Pensel nivå {0}'], S.pensel + 1), text: S.pensel === 1 ? L(['Fewer strokes per layer, and glitter shows one layer earlier.', 'Färre drag per lager, och glittret syns ett lager tidigare.']) : L(['One stroke per layer: the gold brush.', 'Ett drag per lager: guldpenseln.']),
    pris: S.pensel === 1 ? 60 : 180, kop: () => { S.pensel++; } } : { ik: IK.pensel, namn: L(['Gold brush', 'Guldpensel']), text: L(['The best brush. One stroke per layer.', 'Bästa penseln. Ett drag per lager.']), pris: 0, klar: L(['Owned', 'Köpt']) });
  if(S.sond) v.push({ ik: IK.djupsond, namn: L(['Deep probe', 'Djupsond']), text: L(['Reaches two squares and makes every find it hears glitter.', 'Når två rutor bort och får alla fynd den hör att glittra.']), pris: VERKTYG.djupsond, klar: S.sond2 ? L(['Owned', 'Köpt']) : null, kop: () => { S.sond2 = true; } });
  else v.push({ ik: IK.sond, namn: L(['Sound probe', 'Ljudsond']), text: L(['Tap a square with it: shows how many finds lie around it.', 'Tryck med den på en ruta: visar hur många fynd som ligger runt.']), pris: 150, kop: () => { S.sond = true; } });
  v.push({ ik: IK.korg, namn: L(['Shovel basket', 'Spadknippe']), text: L(['10 shovels right away. The price rises with each one you buy today.', '10 spadar direkt. Priset stiger för varje knippe du köper i dag.']), pris: korgKostar(), kop: kopKorg });
  return v;
}
function kopMynt(v, y){
  if(v.klar) return;
  if(S.mynt < v.pris) return saknarMynt(v.pris);
  S.mynt -= v.pris; v.kop(); ljud('kop'); svara(L(['Bought: {0}', 'Köpt: {0}'], v.namn), { ok: true });
}
// ett köp i App Store ges här (anropas av plattform.js när köpet gått igenom eller återställts)
const stalhacka = () => { const niva = Math.max(2, S.hacka.niva); S.hacka = { niva, hall: HACKA[niva].max }; };      // ett köp gör aldrig hackan sämre
function geProdukt(k){
  const ge = { faltvaska: () => { stalhacka(); S.spadar += 30; S.mynt += 1000; S.kop.erbj = { ...(S.kop.erbj || { t: Date.now() }), kopt: true }; },
    spadkorg: () => { S.spadar += 60; }, dubbla: () => { S.kop.own.dubbla = true; }, myntkista: () => { S.mynt += kistMynt('myntkista'); },
    expedition: () => { S.pensel = 3; S.spadar += 200; S.mynt += kistMynt('expedition'); },
    bonevale: () => { const forsta = !S.kop.own.bonevale; S.kop.own.bonevale = true; S.kop.evig = true; stalhacka(); S.pensel = 3; if(forsta) S.mynt += kistMynt('bonevale'); } }[k];
  if(!ge) return false;
  if(P.PRODUKTER[k].once && S.kop.own[k] && k !== 'bonevale') return false;
  ge(); spara(); ljud('fanfar'); T.stor = { s: L(['Thank you!', 'Tack!']), t: 0 }; return true;
}
P.kopKopplingar({ ge: geProdukt, harTx: id => S.kop.tx.includes(id), sparaTx: id => { S.kop.tx.push(id); if(S.kop.tx.length > 300) S.kop.tx.splice(0, 100); spara(); }, agt: k => !!S.kop.own[k] });
async function kopApp(k, plats){
  if(T.svar === 'vantar') return;
  T.svar = 'vantar';
  const r = await P.kop(k, plats); T.svar = null;
  if(r === 'web') tips(L(['Purchases work in the iPhone app.', 'Köp fungerar i iPhone-appen.']), 4);
  else if(r === 'vantar') tips(L(['The purchase is waiting for approval.', 'Köpet väntar på godkännande.']), 4);
  else if(r === 'fel') tips(L(['The purchase did not go through. Try again later.', 'Köpet gick inte igenom. Försök igen senare.']), 4);
  else if(r === 'ok' && T.modal === 'slut') T.modal = null;
}
const erbjudandeAktivt = () => S.kop.erbj && !S.kop.erbj.kopt && Date.now() - S.kop.erbj.t < 72 * 3600e3;
function appVaror(){ return Object.keys(P.PRODUKTER).filter(k => (k !== 'faltvaska' || erbjudandeAktivt()) && !(P.PRODUKTER[k].once && S.kop.own[k])); }

// ---------- i dag: tre uppdrag, affischen och helgens utställning (reglerna i idag.js) ----------
const alltKlart = () => !!S.idag && S.idag.lista.every(u => u.n >= UPPDRAG[u.k].mal);
function nyaUppdrag(){
  const d = idag(), h = helgId();
  if(S.idag?.d !== d){ if(S.idag && alltKlart() && !S.idag.hamtat) hamtaUppdrag(); S.idag = { d, lista: dagensUppdrag(d), hamtat: false }; }   // gårdagens lön går aldrig förlorad
  if(h && S.helg?.id !== h){ const o = onskan(h, DJUR.map(x => x.id).filter(x => antalBen(x) >= 4), PLATSER.flatMap(p => p.sma.filter(k => S.museum.sma[k]).map(k => ({ k, plats: p.id }))), rng(Math.round(new Date(h) / 864e5) * 7919)); if(o) S.helg = o; }
}
function rakna(k, n = 1){
  if(!S.guide.klar || S.idag?.d !== idag()) return; const u = S.idag.lista.find(u => u.k === k), mal = UPPDRAG[k].mal; if(!u || u.n >= mal) return;
  u.n = Math.min(mal, u.n + n); if(u.n < mal) return;
  T.idagPuls = 1.5; ljud('pussla'); flytText(alltKlart() ? L(['All three done! Tap the calendar.', 'Alla tre klara! Tryck på kalendern.']) : L(['Task done!', 'Uppdrag klart!']), 117, 130, '#9cf0a0'); P.h('uppdrag_klart', { plats: k });
}
function hamtaUppdrag(){
  if(!alltKlart() || S.idag.hamtat) return; S.idag.hamtat = true; const nytt = S.affisch < PLATSER.length * LON.bitar; S.spadar += LON.spadar + (nytt ? 0 : LON.extra); if(nytt) S.affisch++;
  P.h('uppdrag_alla', { plats: 'dag' + S.st.dagar }); ljud('fanfar'); T.nyBit = nytt ? T.tid : 0;
  if(nytt && S.affisch % LON.bitar === 0){ T.stor = { s: L(['New poster!', 'Ny affisch!']), t: 0 }; P.h('affisch', { plats: PLATSER[S.affisch / LON.bitar - 1].id }); }
}
function stallUt(id){
  const H = S.helg; if(!H || H.stallt || H.id !== helgId() || H.fel.includes(id)) return;
  if(id !== H.mal){ H.fel.push(id); ljud('klonk'); svara(L(['Not that one. Read the clue again.', 'Inte den. Läs ledtråden igen.'])); return; }
  H.stallt = true; S.stamplar++; ljud('fanfar'); if(H.typ === 'djur') S.museum.sal = id; P.h('helg_stalld', { plats: id });
  const bonus = S.stamplar % LON.stampel === 0; if(bonus) S.spadar += LON.stampelSpadar;
  svara(bonus ? L(['That is the one! Four stamps: +{0} shovels.', 'Den var det! Fyra stämplar: +{0} spadar.'], LON.stampelSpadar) : L(['That is the one! Visitors pay 25% more until Sunday night.', 'Den var det! Besökarna betalar 25 % mer till söndag kväll.']), { ok: true });
}
// ett helt skelett utan sprickor får en guldskylt på podiet, en gång per djur
function guldKoll(){
  for(const d of DJUR) if(S.museum.hela[d.id] && !S.museum.guld[d.id] && !spruckna(d.id).length){ S.museum.guld[d.id] = 1; S.spadar += LON.spadar; P.h('guldskylt', { plats: d.id }); T.guldNy = { dj: d.id, t: T.tid };
    tips(L(['Not a single crack! {0} gets a gold plaque, and you get {1} shovels.', 'Inte en enda spricka! {0} får en guldskylt, och du får {1} spadar.'], djurNamn(d.id), LON.spadar), 6); }
}

// ---------- dagens fynd (daglig gåva med förlåtande svit), sessioner, erbjudandet och notisfrågan ----------
function nyDag(){
  const d = idag();
  if(S.st.sistDag !== d){ S.st.sistDag = d; S.st.dagar++; }
  nyaUppdrag();
  if(!S.guide.klar || S.dag.senast === d) return;
  const gap = S.dag.senast ? dagMellan(S.dag.senast, d) : 99;
  S.dag.svit = gap <= 2 ? S.dag.svit + 1 : 1; S.dag.senast = d; S.dag.i = (S.dag.i % 7) + 1;
  T.dagGava = { dag: S.dag.i, spadar: 10 + 5 * S.dag.i, mynt: Math.max(20 * S.dag.i, Math.round(inkomst() * 8 * S.dag.i)) }; T.modal = 'gava';
}
function hamtaGava(){ const g = T.dagGava; if(!g) return; S.spadar += g.spadar; S.mynt += g.mynt; flygMynt(117, 300, 8); ljud('mynt'); T.dagGava = null; T.modal = null; }
function nySession(){ guldKoll(); T.iapVisad = false; T.passT = Date.now(); S.st.sessioner++; nyDag(); if(T.borta) T.modal = 'borta'; }
function passSlut(){ if(!T.passT) return; const m = (Date.now() - T.passT) / 6e4; T.passT = 0; P.h('pass_langd', { plats: m < 1 ? '0-1min' : m < 3 ? '1-3min' : m < 5 ? '3-5min' : m < 10 ? '5-10min' : m < 20 ? '10-20min' : '20min' }); }
let doldSedan = 0;
document.addEventListener('visibilitychange', () => { if(document.hidden){ doldSedan = Date.now(); passSlut(); spara(); return; } if(doldSedan){ varitBorta(); if(Date.now() - doldSedan > 30 * 60e3) return nySession(); } T.passT ||= Date.now(); nyDag(); });
function kollaErbjudanden(){
  if(T.modal || T.resa || T.bygge || aktivGuide()) return;
  if(T.dagGava){ T.modal = 'gava'; return; }
  if(T.helNar || T.placera.length) return;                  // först sätts benen på plats och firas
  if(S.sett.kassa1 && !S.sett.idag && !T.tips && S.vy === 'museum') engang('idag', L(['Three small tasks wait for you every day. Tap the calendar up here.', 'Tre små uppdrag väntar varje dag. Tryck på kalendern här uppe.']), 6);
  if(T.nyPlats){ T.modal = 'oppnad'; ljud('fanfar'); P.gladtOgonblick('plats', speldagar()); return; }
  if(!S.kop.erbj && !T.iapVisad && (antalHela() > 0 || (S.st.sessioner >= 3 && totBen() >= 4)) && S.vy === 'museum'){ S.kop.erbj = { t: Date.now() }; T.iapVisad = true; T.modal = 'erbj'; P.h('erbjudande_visat', { plats: 'startpaket' }); return; }
}

// ---------- guiden: spelaren trycker på det utpekade för att komma vidare (6 steg) ----------
const verktygRect = i => ({ x: 2 + i * 57, y: 429, w: 58, h: 32 });
const navRect = (i, n) => { const w = Math.floor((W - 8) / n); return { x: 4 + i * w, y: 467, w: w - 2, h: 34 }; };
const iLag = (r, dy) => ({ ...r, y: r.y + dy });
// under guiden: benen i väskan och hur många som går att hitta innan det är dags att åka hem
function guideBen(){ const b = grav().fynd.filter(f => f.typ === 'ben' && !f.trasig); return [benIVaskan(), Math.max(benIVaskan(), Math.min(4, b.length))]; }
const kakeF = () => (S.platsId === 'kust' && grav().nr === 1) ? grav().fynd[0] : null;
const kakeRect = () => { const f = kakeF(), F = FOSS[f.foss]; return { x: GX + f.x * RUTA - 3, y: GY + f.y * RUTA - 3, w: F.w * RUTA + 6, h: F.h * RUTA + 6 }; };
const kakeBorta = () => !kakeF() || kakeF().tagen || kakeF().trasig;
const GUIDE = [
  { vy: 'grav', s: () => L(['Welcome to Cliff Coast! I am Ruth. Tap the Shovel.', 'Välkommen till Klippkusten! Jag heter Ruth. Tryck på Spade.']), mal: () => iLag(verktygRect(2), V.pnl), klar: () => S.verktyg === 'spade' },
  { vy: 'grav', hoppa: kakeBorta, s: () => L(['Something glitters there. Dig away the soil on the three squares.', 'Det glittrar där något ligger. Gräv bort jorden på de tre rutorna.']), mal: () => iLag(kakeRect(), V.scen), klar: () => cellerI(kakeF()).every(cc => cc.L.length <= 1) },
  { vy: 'grav', hoppa: kakeBorta, s: () => L(['The bone is right underneath, and the shovel can crack it. Tap the Brush.', 'Nu ligger benet precis under, och spaden kan spräcka det. Tryck på Pensel.']), mal: () => iLag(verktygRect(1), V.pnl), klar: () => S.verktyg === 'pensel' },
  { vy: 'grav', hoppa: kakeBorta, s: () => L(['Brush each square until the jaw shows, then tap it to put it in your bag.', 'Borsta varje ruta tills käken syns, och tryck sedan på den så hamnar den i väskan.']), mal: () => iLag(kakeRect(), V.scen), klar: kakeBorta },
  { vy: 'grav', vanta: () => S.vy === 'museum' || ((benIVaskan() >= 4 || grav().klar) && !grav().fynd.some(f => f.syns && !f.tagen && !f.trasig)), s: () => L(['Great digging! Head home to the museum with your finds.', 'Bra grävt! Åk hem till museet med fynden.']), mal: () => iLag(navRect(0, 3), V.pnl), klar: () => S.vy === 'museum' },
  { vy: 'museum', vanta: () => S.nya.length > 0 || totBen() > 0, s: () => L(['Tap Fit bones and I will put them on the skeleton.', 'Tryck på Pussla in så sätter jag benen på skelettet.']), mal: () => ({ x: 2, y: 429 + V.pnl, w: 116, h: 32 }), klar: () => S.nya.length === 0 && totBen() > 0 },
];
function guideSteg(){
  while(!S.guide.klar){
    const g = GUIDE[S.guide.steg]; if(!g){ S.guide.klar = true; P.h('intro_klar'); if(!S.dag.senast){ S.dag.senast = idag(); S.dag.svit = 1; } return; }
    if((g.hoppa && g.hoppa()) || (g.klar && (!g.vanta || g.vanta()) && g.klar())){ S.guide.steg++; T.stilla = 0; P.h('guide_steg', { plats: 'steg' + S.guide.steg }); continue; }
    return;
  }
}
function aktivGuide(){
  if(S.guide.klar || T.modal || T.resa) return null;
  const g = GUIDE[S.guide.steg]; if(!g || g.vy !== S.vy || (g.vanta && !g.vanta())) return null;
  return { ...g, s: g.s(), malRect: g.mal ? g.mal() : null };
}

// ---------- ritning: grävplatsen ----------
function ritaSprickor(x, y, w, h, n, seed){
  for(let s = 0; s < n; s++){ let cx = Math.round(x + w * (0.3 + 0.35 * s)), cy = Math.round(y + h * 0.25);
    for(let i = 0; i < h * 0.5; i++){ fill(c, cx, cy + i, 1, 1, 0x4a2a22); if(A.hash(i, s, seed) < 0.4) cx += A.hash(i, s, seed + 3) < 0.5 ? -1 : 1; } }
}
function ritaGrop(){
  const p = grav(), R = RUTA, t = S.platsId, TM = G.TEMA[t];
  for(let r = 0; r < N; r++) for(let k = 0; k < N; k++) if(!cellAv(k, r).L.length) put(c, G.ruta('botten', k, r, t), GX + k * R, GY + r * R);
  p.fynd.forEach((f, i) => { if(f.tagen || f.trasig) return; const F = FOSS[f.foss], x = GX + f.x * R + Math.round((F.w * R - F.im.width) / 2), y = GY + f.y * R + Math.round((F.h * R - F.im.height) / 2);
    skugga(c, x + F.im.width / 2, y + F.im.height - 3, Math.round(F.im.width * 0.46), 3, 0.3); put(c, F.im, x, y); if(f.sprickor) ritaSprickor(x, y, F.im.width, F.im.height, f.sprickor, i); });
  const ytan = (k, r) => { const Ls = cellAv(k, r).L; let i = Ls.length - 1; while(i >= 0 && Ls[i].m === 'sten') i--; return i < 0 ? 'botten' : Ls[i].m; };
  for(let r = 0; r < N; r++) for(let k = 0; k < N; k++){
    const cell = cellAv(k, r); if(!cell.L.length) continue; const x = GX + k * R, y = GY + r * R;
    put(c, G.ruta(ytan(k, r), k, r, t), x, y);
    if(cell.drag){ for(let i = 0; i < 5 + cell.drag * 3; i++) fill(c, x + 3 + (i * 7) % 16, y + 4 + ((i * 5) % 16), 4 - (i % 2), 1, i % 3 ? 'rgba(255,240,210,0.35)' : 'rgba(60,30,24,0.3)'); }
  }
  // kanterna mellan nivåerna: skärning mot norr, skugga från väster och ljus läpp på det högre
  for(let r = 0; r < N; r++) for(let k = 0; k < N; k++){
    const n = hojd(k, r), nn = hojd(k, r - 1), wn = hojd(k - 1, r), on = hojd(k + 1, r), x = GX + k * R, y = GY + r * R;
    if(wn > n){ fill(c, x, y, 1, R, 'rgba(28,14,18,0.6)'); fill(c, x + 1, y, 2, R, 'rgba(28,14,18,0.3)'); for(let i = 1; i < R; i += 3) if(A.hash(k, r * R + i, 4) < 0.5) fill(c, x + 3, y + i, 1, 2, 'rgba(28,14,18,0.3)'); }
    if(on > n){ fill(c, x + R - 1, y, 1, R, 'rgba(28,14,18,0.45)'); if(k < N - 1) fill(c, x + R, y, 1, R, A.css(TM[ytan(k + 1, r)][0])); }
    if(nn > n){ const hh = Math.min(13, 3 + 4 * (nn - n)), m = r === 0 ? 'jord' : ytan(k, r - 1); c.drawImage(G.vagg(m, t, k), 0, 0, R, hh, x, y, R, hh);
      for(let i = 0; i < R; i++){ const d = A.hash(x + i, r, 9) < 0.35 ? 1 : 0; fill(c, x + i, y + hh + d - 1, 1, 1, A.css(A.mix(TM[m][4], K, 0.4))); fill(c, x + i, y + hh + d, 1, 3 - d, 'rgba(28,14,18,0.34)'); }
      if(wn > n) fill(c, x, y, 1, hh, 'rgba(28,14,18,0.5)'); }
  }
  for(let r = 0; r < N; r++) for(let k = 0; k < N; k++){
    const cell = cellAv(k, r), Ls = cell.L, x = GX + k * R, y = GY + r * R, topp = Ls[Ls.length - 1];
    if(topp && topp.m === 'sten'){ skugga(c, x + 13, y + 20, 11, 3); const stor = topp.hp >= 2; put(c, G.stenbild(t, k * 5 + r * 3, stor), x, y); if(topp.hp === 1 && p.nr + GROP[t].svar > 1) ritaSprickor(x + 4, y + 4, 14, 14, 1, k * 9 + r); }
    if(cell.f >= 0 && Ls.length && (Ls.length <= hintDjup() || p.fynd[cell.f].avsl)){ const f = p.fynd[cell.f]; if(!f.tagen && !f.trasig){
      const ph = (T.tid * 1.4 + A.hash(k, r, 3) * 3) % 1.8; if(ph < 0.9) glimt(c, x + 5 + Math.floor(A.hash(k, r, 5) * 14), y + 5 + Math.floor(A.hash(k, r, 6) * 12), Ls.length === 1 ? 3 : 2); } }
    if(cell.sond != null && Ls.length){ text(c, String(cell.sond), x + 12, y + 8, { align: 'c', color: cell.sond ? '#fff0a0' : '#c0c8d8', outline: '#2a1c1e' }); }
  }
  for(const f of p.fynd) if(f.syns && !f.tagen && !f.trasig){ const [fx, fy] = fyndMitt(f), ph = (T.tid * 2) % 1; if(ph < 0.5) glimt(c, fx - 8 + Math.round(ph * 30), fy - 6, 2);
    fill(c, fx - 1, fy - 18 - Math.round(Math.abs(Math.sin(T.tid * 5)) * 3), 3, 3, 0xfff0a0); }
  G.rep(c);
  for(const [x, y] of [[GX - 7, GY - 17], [GX + N * R - 5, GY - 17], [GX - 7, GY + N * R - 20], [GX + N * R - 5, GY + N * R - 20]]) put(c, G.pinne, x, y);
  yta(GX, GY, N * R, N * R, (x, y) => gravCell(Math.min(N - 1, Math.floor((x - GX) / R)), Math.min(N - 1, Math.floor((y - GY) / R))));
}
// nästa mål, så att det alltid finns ett skäl att gräva en grop till: benet som saknas, stjärnorna till nästa plats eller samlingen
function nastaMal(){
  const dj = platsDjur(S.platsId), iV = del => [...S.vaska, ...S.nya].some(v => v.djur === dj && v.del === del), saknas = DJUR_AV[dj].delId.filter(d => !harDel(dj, d) && !iV(d)), st = stjarnor();
  const nd = DJUR.find((d, i) => !uppe(d.id) && STEG[d.id].krav > st), kvar = nd ? STEG[nd.id].krav - st : 99, redo = PLATSER.map(p => nastaDjur(p.id)).find(d => d && STEG[d].pris && st >= STEG[d].krav);
  if(redo) return L(['Next: expedition, {0} coins', 'Nästa: expedition, {0} mynt'], tal(STEG[redo].pris));
  if(saknas.length === 1) return L(['Missing: {0}', 'Saknas: {0}'], delNamn(dj, saknas[0]));
  if(kvar === 1) return L(['1 star to {0}', '1 stjärna till {0}'], platsNamn(nd.plats));
  if(kvar <= 3) return L(['{0} stars to {1}', '{0} stjärnor till {1}'], kvar, platsNamn(nd.plats));
  if(saknas.length) return L(['{0}: {1} bones left', '{0}: {1} ben kvar'], djurNamn(dj), saknas.length);
  if(st >= PARK.krav && antalPark() < 6 && T.tid % 12 > 6) return L(['The museum park: {0} of {1}', 'Museiparken: {0} av {1}'], antalPark(), 6);
  if(antalSma() < SMA_ALLA.length + 2) return L(['The collection: {0} of {1}', 'Samlingen: {0} av {1}'], antalSma(), SMA_ALLA.length + 2);
  if(st >= PARK.krav && antalPark() < 6) return L(['The museum park: {0} of {1}', 'Museiparken: {0} av {1}'], antalPark(), 6);
  return '';
}
// en smal remsa under namnet
function remsa(s, y, o = {}){ if(!s) return; const w = FONT.textW(s) + (o.ik ? 26 : 12), x = Math.round(117 - w / 2); fill(c, x, y, w, 13, 0x12162c); fill(c, x + 1, y + 1, w - 2, 11, NAT[3]); fill(c, x + 1, y + 1, w - 2, 1, NAT[1]); fill(c, x + 1, y + 12, w - 2, 1, GUL[3]); if(o.ik) put(c, o.ik, x + 4, y - 1); text(c, s, x + (o.ik ? 20 : 6), y + 3, { color: o.color || '#d8e0f4' }); }
function ritaRuth(){
  const R = T.ruth, borta = Math.abs(R.x - RUTH_HEM[0]) + Math.abs(R.y - RUTH_HEM[1]) > 2, gar = Math.abs(R.x - R.tx) + Math.abs(R.y - R.ty) > 1;
  if(pratar() && (!borta || aktivGuide())) return;          // då står hon vid kanten och pratar
  if(gar){ const fr = Math.floor(T.tid * 14) % 4, v = R.tx < R.x; figur(c, G.ruthBild(null, v, [-1, 0, 1, 0][fr]), Math.round(R.x), Math.round(R.y) - (fr % 2)); return; }
  if(!borta){ figur(c, S.verktyg === 'pensel' ? RUTH_PENSEL : RUTH_PEKA, R.x, R.y); return; }
  // tre lägen per slag: lyft, i marken, lyft
  const ner = R.slag > 0.05 && R.slag < 0.24 || (R.v === 'pensel' && Math.floor(R.slag * 9) % 2 && R.slag < 0.5); figur(c, G.ruthBild(R.v + (ner ? 1 : 0), R.flip), Math.round(R.x), Math.round(R.y) + (ner && R.v !== 'pensel' ? 1 : 0));
}
function ritaVagor(){
  for(const w of T.vagor){ const k = Math.min(1, w.t / 0.55), [mx, my] = cellMitt(w.k, w.r), r = Math.round(k * (w.v + 0.5) * RUTA), a = Math.max(0, 1 - Math.max(0, w.t - 0.45) / 0.45);
    c.save(); c.beginPath(); c.rect(GX, GY, N * RUTA, N * RUTA); c.clip();
    c.globalAlpha = 0.22 * a; fill(c, mx - r, my - r, r * 2, r * 2, 0xfff0a0); c.globalAlpha = a;
    for(const [q, col] of [[r, 0xfff0a0], [Math.round(r * 0.62), 0x9ad8f0]]) if(q > 3){ fill(c, mx - q, my - q, q * 2, 2, col); fill(c, mx - q, my + q - 2, q * 2, 2, col); fill(c, mx - q, my - q, 2, q * 2, col); fill(c, mx + q - 2, my - q, 2, q * 2, col); }
    c.restore(); c.globalAlpha = 1; }
}
// guidens fria del: handen mot nästa glitter när man har stått stilla en stund, och en puls efter åtta sekunder
function ritaGuideHand(){
  if(S.guide.klar || S.guide.steg !== 4 || aktivGuide() || T.modal || T.stilla < 2 || grav().klar) return;
  const f = grav().fynd.find(f => f.typ === 'ben' && !f.tagen && !f.trasig && framme(f)) || grav().fynd.find(f => f.typ === 'ben' && !f.tagen && !f.trasig); if(!f) return;
  const F = FOSS[f.foss], x = GX + f.x * RUTA, y = GY + f.y * RUTA, w = F.w * RUTA, h = F.h * RUTA, g = Math.round(Math.abs(Math.sin(T.tid * 4)) * 4);
  if(T.stilla > 8){ const p = Math.floor(T.tid * 4) % 3; c.strokeStyle = p ? '#fff0a0' : '#f6d050'; c.lineWidth = 1; c.strokeRect(x - p + 0.5, y - p + 0.5, w + p * 2 - 1, h + p * 2 - 1); }
  put(c, G.HAND, x + w / 2 - 3, y + h / 2 - 2 + g);
}
function ritaFalt(){
  G.ritaHimmel(c, S.platsId, T.tid); put(c, bakgrund(S.platsId), -G.E, 0); G.ritaVimpel(c, T.tid);
  yta(146, 134, 76, 56, () => oppnaButik('talt'));
  ritaGrop(); ritaVagor(); ritaRuth(); G.ritaVader(c, S.platsId, T.tid); ritaGuideHand();
}
function ritaFaltTopp(){
  panel(c, 46, 62, 142, 15); text(c, platsNamn(S.platsId), 52, 66); text(c, L(['Dig {0}', 'Grop {0}'], grav().nr), 182, 66, { align: 'r', color: '#9cd8d0' });
  if(grav().klar){ const bl = Math.floor(T.tid * 3) % 2, tw = Math.max(102, FONT.textW(L(['New dig', 'Ny utgrävning'])) + 12); knapp(c, 117 - tw / 2, 81, tw, 20, 0x4aa8a0, { ram: bl ? '#fff0a0' : true }); text(c, L(['New dig', 'Ny utgrävning']), 117, 87, { align: 'c', shadow: '#1c2240' }); yta(117 - tw / 2, 77, tw, 28, () => nyUtgravning()); }
  else if(!S.guide.klar){ if(S.guide.steg === 4 && !aktivGuide()){ const [n, av] = guideBen(); remsa(L(['{0} of {1} bones', '{0} av {1} ben'], n, av), 79, { ik: IK.ben, color: '#fff0a0' }); } }
  else if(!pratar()) remsa(nastaMal(), 79);
  if(S.guide.klar) ritaKalender();
}
function oppnaButik(plats){ oppnaModal('butik'); try { window.stats8?.butik(plats); } catch { /* ok */ } }
const panelBotten = () => V.ch - V.pnl - 404;               // panelen fyller ut ner till skärmens kant
function ritaFaltPanel(){
  bred(404, panelBotten(), { guld: false }); fill(c, -V.ox, 404, V.cw, 1, GUL[2]);
  lag(DY - 7, () => {
    fill(c, 4, 414, 226, 22, NAT[3]); fill(c, 4, 414, 226, 1, NAT[1]);
    const nb = benIVaskan(), na = S.vaska.filter(v => v.typ === 'barn').length, ns = S.vaska.filter(v => v.typ === 'snacka' || v.typ === 'sma').length;
    put(c, IK.ben, 7, 419); text(c, String(nb), 22, 421); put(c, IK.barn, 30, 418); text(c, String(na), 43, 421); put(c, IK.snacka, 50, 418); text(c, String(ns), 64, 421);
    ritaDelRad(platsDjur(S.platsId), 74, 100, 15, 13, S.vaska);
  });
  const verk = [['hacka', L(['Pick', 'Hacka']), 0x55669c], ['pensel', L(['Brush', 'Pensel']), 0xe8783c], ['spade', L(['Shovel', 'Spade']), 0x4aa8a0], ['sond', L(['Probe', 'Sond']), 0x6a5a88]];
  verk.forEach(([id, namn, col], i) => {
    const x = 4 + i * 57, vald = S.verktyg === id, last = id === 'sond' && !S.sond, trasig = id === 'hacka' && S.hacka.hall <= 0, d = vald ? 1 : 0;
    knapp(c, x, 431, 54, 28, last || trasig ? 0x3a3048 : col, { ram: vald, ned: vald });
    const ik = id === 'hacka' ? (trasig ? IK.trasig : hackIkon()) : id === 'sond' && S.sond2 ? IK.djupsond : IK[id];
    put(c, ik, x + 3, 436 + d);
    const gra = last || trasig, tc = gra ? '#8a7a98' : '#fff8ec', sh = gra ? null : '#2a1c1e';
    text(c, namn, x + 21, (last ? 441 : 435) + d, { color: tc, shadow: sh });
    if(id === 'hacka'){ if(S.kop.evig) text(c, '∞', x + 36, 446 + d, { color: '#9cf0a0' }); else stapel(c, x + 21, 447 + d, 30, S.hacka.hall / HACKA[S.hacka.niva].max, trasig ? [0xff6a5a, 0xc83a3a] : S.hacka.hall <= 3 ? [0xffc870, 0xe0902c] : [0x9cf0a0, 0x4ab868]); }
    else if(!last) text(c, '-1', x + 21, 446 + d, { color: '#d8f0ff', shadow: sh });
    if(id === 'pensel') for(let l = 1; l <= 3; l++) fill(c, x + 32 + (l - 1) * 6, 449 + d, 4, 3, l <= S.pensel ? GUL[1] : NAT[4]);
    if(last) put(c, IK.las, x + 43, 427);
    yta(x - 1, 429, 56, 32, () => valjVerktyg(id));
  });
  nav([['museum', L(['Museum', 'Museum']), () => gaTill('museum')], ['karta', L(['Map', 'Karta']), () => oppnaModal('karta')], ['butik', L(['Shop', 'Butik']), () => oppnaButik('nav')]]);
}
// djurets åtta delar som en rad: på plats (ben), i väskan (guld), saknas (mörk)
function ritaDelRad(dj, x0, tx, steg, bw, vaska){
  put(c, IK.skalle, x0, 417); text(c, djurNamn(dj), tx, 416, { color: '#f6d050' });
  const iV = del => vaska.some(v => v.djur === dj && v.del === del) || S.nya.some(v => v.djur === dj && v.del === del);
  DJUR_AV[dj].delId.forEach((d, i) => { const x = tx + i * steg, pa = harDel(dj, d), va = iV(d);
    fill(c, x, 427, bw, 6, K); fill(c, x + 1, 428, bw - 2, 4, pa ? BONE[1] : va ? GUL[2] : 0x4a3a40); if(pa) fill(c, x + 1, 428, bw - 2, 1, BONE[0]); if(va && !pa) fill(c, x + 1, 428, bw - 2, 1, GUL[0]); });
  text(c, antalBen(dj) + '/8', 228, 416, { align: 'r' });
}
function nav(k){
  fill(c, -V.ox, 465, V.cw, 1, GUL[2]);
  k.forEach(([ik, s, fn], i) => { const r = navRect(i, k.length), cx = r.x + r.w / 2; put(c, IK[ik], cx - 11, 469); text(c, s, cx, 490, { align: 'c', color: '#f6d050', shadow: '#1c2240' }); yta(r.x, r.y, r.w, r.h, fn); });
}
function ritaHud(){
  bred(36, 22);
  put(c, IK.mynt, 5, 40); text(c, tal(Math.round(T.visaMynt)), 21, 44, { color: '#f6d050' });
  const mx = 21 + Math.max(24, FONT.textW(tal(Math.round(T.visaMynt))) + 6);
  put(c, IK.spade, mx, 39); const st = S.spadar + '/' + spadMax(); text(c, st, mx + 17, 44, { color: S.spadar <= 0 ? '#ff9a7a' : '#fff8ec' });
  const sx = mx + 17 + FONT.textW(st) + 4; stapel(c, sx, 45, 26, Math.min(1, S.spadar / spadMax()), [0x9ad8f0, 0x5a9ae0]);
  if(S.spadar < spadMax()){ const kvar = Math.max(0, spadSek() - Math.floor((Date.now() - S.spadT) / 1000)); text(c, '+1 ' + Math.floor(kvar / 60) + ':' + String(kvar % 60).padStart(2, '0'), sx + 29, 44, { color: '#9aa4c8' }); }
  put(c, IK.stjarna, 170, 40); text(c, String(stjarnor()), 185, 44, { color: '#f6d050' });
  knapp(c, 210, 38, 21, 18, 0x3c4a7a); put(c, IK.meny, 212, 39); yta(204, 34, 30, 26, () => oppnaModal('meny'));
}

// kalendern uppe till höger: antal klara uppdrag, och en röd prick när något väntar
function ritaKalender(){
  if(!S.idag) return; const n = S.idag.lista.filter(u => u.n >= UPPDRAG[u.k].mal).length, vantar = (n === 3 && !S.idag.hamtat) || (S.helg && !S.helg.stallt && S.helg.id === helgId()), hopp = T.idagPuls > 0 || (vantar && T.tid % 4 < 0.5) ? -Math.round(Math.abs(Math.sin(T.tid * 12)) * 3) : 0;
  put(c, IK.kalender, 212, 82 + hopp); text(c, n + '/3', 221, 99, { align: 'c', color: S.idag.hamtat ? '#9cf0a0' : '#fff8ec', outline: '#2a1c1e' });
  if(vantar){ fill(c, 226, 80 + hopp, 6, 6, 0x6a1420); fill(c, 227, 81 + hopp, 4, 4, 0xf0483c); fill(c, 227, 81 + hopp, 2, 1, 0xffb0a0); }
  yta(203, 79, 31, 30, () => { nyaUppdrag(); oppnaModal('idag'); });
}
const bock = (x, y) => { for(const [a, b] of [[0, 3], [1, 4], [2, 5], [3, 4], [4, 3], [5, 2], [6, 1], [7, 0]]){ fill(c, x + a, y + b, 2, 3, 0x1f6a34); fill(c, x + a, y + b, 2, 2, 0x4ab868); } };
function ritaIdag(){
  const H = S.helg && S.helg.id === helgId() ? S.helg : null, hh = H && !H.stallt ? 106 : 46;
  ruta(10, 72, 214, 186 + hh, L(['Today', 'I dag']));
  S.idag.lista.forEach((u, i) => { const U = UPPDRAG[u.k], y = 90 + i * 29, klar = u.n >= U.mal, s = L(U.text, U.mal); kort(c, 16, y, 202 - (i ? 0 : 20), 27, klar ? 'guld' : 'vanlig');
    const h = i ? 0 : 20; FONT.para(c, s, 23, y + (FONT.wrap(s, 134 - h).length > 1 ? 5 : 10), 134 - h, { color: BL, lh: 9 });
    if(klar) bock(184 - h, y + 9); else { text(c, u.n + '/' + U.mal, 210 - h, y + 5, { align: 'r', color: BR }); stapel(c, 168 - h, y + 16, 42, u.n / U.mal, [0x9cf0a0, 0x4ab868]); } });
  // affischen: sex bitar, en per dag
  const alla = PLATSER.length, fardiga = Math.floor(S.affisch / LON.bitar), nyss = S.affisch && T.nyBit && T.tid - T.nyBit < 2, sist = nyss && S.affisch % LON.bitar === 0, nr = Math.min(alla - 1, sist ? fardiga - 1 : fardiga), har = sist || fardiga >= alla ? LON.bitar : S.affisch % LON.bitar;
  kort(c, 16, 179, 202, 56, 'guld'); fill(c, 21, 183, 50, 48, 0x54301e); fill(c, 22, 184, 48, 46, 0xd8a030); put(c, G.vinjett(PLATSER[nr].id, false), 23, 185);
  for(let i = har; i < LON.bitar; i++){ const x = 23 + [0, 16, 31][i % 3], w = [16, 15, 15][i % 3], y = 185 + (i > 2 ? 22 : 0); fill(c, x, y, w, 22, 0x232c52); fill(c, x, y, w - 1, 21, 0x35427a); text(c, '?', x + 8, y + 7, { align: 'c', color: '#7a8cc0' }); }
  if(nyss){ const i = har - 1; for(let q = 0; q < 3; q++) glimt(c, 23 + [0, 16, 31][i % 3] + 4 + q * 4, 190 + (i > 2 ? 22 : 0) + (q * 7) % 14, 2 + Math.floor(T.tid * 6 + q) % 2); }
  text(c, L(['Poster {0} of {1}', 'Affisch {0} av {1}'], nr + 1, alla), 78, 185, MORK); text(c, har + '/' + LON.bitar, 212, 185, { align: 'r', color: BR });
  if(alltKlart() && !S.idag.hamtat) knappRad(78, 204, 134, 23, L(['Collect the reward', 'Hämta belöningen']), 0xe8783c, hamtaUppdrag, { ram: true });
  else FONT.para(c, S.idag.hamtat ? L(['Done for today! New tasks tomorrow.', 'Klart för i dag! Nya uppdrag i morgon.']) : L(['Do all three: {0} shovels and a piece of the poster.', 'Klara alla tre: {0} spadar och en bit till affischen.'], LON.spadar), 78, 198, 134, { color: BR, lh: 10 });
  // helgens utställning
  kort(c, 16, 238, 202, hh + 12); text(c, L(['Weekend exhibition', 'Helgens utställning']), 23, 244, MORK);
  for(let i = 0; i < LON.stampel; i++){ const on = i < (S.stamplar % LON.stampel || (H?.stallt && S.stamplar ? LON.stampel : 0)); fill(c, 173 + i * 10, 243, 8, 8, on ? 0x8c2636 : 0xc8a468); fill(c, 174 + i * 10, 244, 6, 6, on ? 0xd8483c : 0xe8d4a4); }
  if(H && !H.stallt){
    FONT.para(c, L(['Visitors want to see: {0}.', 'Besökarna vill se: {0}.'], H.typ === 'djur' ? L(LEDTRAD[H.mal]) : L(['a small find from {0}', 'ett litet fynd från {0}'], platsNamn(H.plats))), 23, 257, 188, { color: BR, lh: 10 });
    H.val.forEach((id, i) => { const x = 19 + i * 66, fel = H.fel.includes(id), im = H.typ === 'djur' ? IK.skalle : SMAFYND[id].im; knapp(c, x, 291, 64, 56, fel ? 0x8a7c80 : 0x3e9c92); put(c, im, x + 32 - Math.round(im.width / 2), 307 - Math.round(im.height / 2));
      FONT.wrap(H.typ === 'djur' ? djurNamn(id) : smaNamn(id), 60).slice(0, 2).forEach((s, q) => text(c, s, x + 32, 324 + q * 9, { align: 'c', color: fel ? '#d8d0d0' : '#fff8ec', shadow: '#1c2240' })); if(!fel) yta(x, 291, 64, 56, () => stallUt(id), 1); });
  } else FONT.para(c, H ? L(['On show! Visitors pay 25% more until Sunday night.', 'Utställd! Besökarna betalar 25 % mer till söndag kväll.']) : helgId() ? L(['Fit four bones on a skeleton, and next weekend visitors come for it.', 'Sätt fyra ben på ett skelett, så kommer besökarna för det nästa helg.']) : L(['Opens on Saturday. {0} stamps give {1} shovels. Missing a weekend costs nothing.', 'Öppnar på lördag. {0} stämplar ger {1} spadar. En missad helg kostar inget.'], LON.stampel, LON.stampelSpadar), 23, 257, 188, { color: BR, lh: 10 });
}

// ---------- vänner: koden, vännens salar och småfynd i gåva (servern: museum.8bitcat.io) ----------
const NAMN = ['Ada', 'Bo', 'Cleo', 'Dino', 'Echo', 'Fern', 'Gus', 'Hugo', 'Iris', 'Juno', 'Kit', 'Luna', 'Milo', 'Nova', 'Otto', 'Pip', 'Quinn', 'Rex', 'Sol', 'Tove', 'Uma', 'Vera', 'Wren', 'Ziggy'];
const VANFEL = { kod: ['No museum has that code.', 'Inget museum har den koden.'], egen: ['That is your own code.', 'Det är din egen kod.'], full: ['The list is full. 30 friends is the limit.', 'Listan är full. 30 vänner är gränsen.'],
  grans: ['Three gifts a day is the limit. Try again tomorrow.', 'Tre gåvor om dagen är gränsen. Försök igen i morgon.'], tomt: ['This friend has not opened the museum yet.', 'Den här vännen har inte öppnat sitt museum än.'], nat: ['No connection right now. Try again soon.', 'Ingen kontakt just nu. Försök igen snart.'] };
const vanFel = f => svara(L(VANFEL[f] || VANFEL.nat));
const dubbletter = () => SMA_ALLA.filter(k => (S.museum.sma[k] | 0) > 1);
// det vännerna får se: delarna som bitar, guldskyltar, småfynd, stjärnor, affischer och skyltar
const museumBild = () => ({ d: Object.fromEntries(DJUR.filter(d => antalBen(d.id)).map(d => [d.id, d.delId.reduce((n, del, i) => n | (harDel(d.id, del) ? 1 << i : 0), 0)])), g: Object.keys(S.museum.guld), s: SMA_ALLA.filter(k => S.museum.sma[k]), st: stjarnor(), a: Math.floor(S.affisch / LON.bitar), u: ub('skyltar') });
async function skickaMuseum(){ if(!S.guide.klar || !vanner.kod()) return; const m = museumBild(), n = JSON.stringify(m); if(n !== T.senastMuseum && await vanner.sattMuseum(m)) T.senastMuseum = n; }
async function taGavor(){
  if(!S.guide.klar || !vanner.cachad()?.vanner.length) return; const l = (await vanner.hamtaGavor()).filter(g => SMA_ALLA.includes(g.sort)); if(!l.length) return;
  for(const g of l) S.museum.sma[g.sort] = (S.museum.sma[g.sort] | 0) + 1; spara(); ljud('fanfar'); P.h('gava_fatt', { plats: l[0].sort });
  tips(l.length === 1 ? L(['{0} gave you a find: {1}!', '{0} gav dig ett fynd: {1}!'], l[0].namn, smaNamn(l[0].sort)) : L(['Your friends gave you {0} finds!', 'Dina vänner gav dig {0} fynd!'], l.length), 7);
}
async function hamtaVanner(){ T.vanLaddar = true; await vanner.reg({ namn: S.namn, rang: stjarnor() }); T.vanLista = await vanner.lista(); T.vanLaddar = false; skickaMuseum(); }
function oppnaVanner(){ S.namn ||= NAMN[Math.floor(Math.random() * NAMN.length)]; T.vanLista = vanner.cachad(); T.vanSida = 0; T.vanBort = null; oppnaModal('vanner'); hamtaVanner(); }
async function laggTillVan(kod){
  if(T.vanVantar) return; T.vanVantar = true; const r = await vanner.laggTill(kod); T.vanVantar = false; T.kodText = '';
  if(!r.ok){ ljud('klonk'); return vanFel(r.fel); }
  T.vanLista = vanner.cachad(); T.modal = 'vanner'; ljud('fanfar'); P.h('van_tillagd'); svara(L(['New friend! Tap Visit to look around.', 'Ny vän! Tryck på Besök för att titta in.']), { ok: true });
}
async function besok(v){
  if(T.vanVantar) return; T.vanVantar = true; const r = await vanner.museum(v.kod); T.vanVantar = false; if(!r.ok) return vanFel(r.fel);
  const L_ = fyllPa(nyttLage()), m = r.museum; L_.guide.klar = true;
  for(const d of DJUR){ const n = m.d?.[d.id] | 0; if(!n) continue; L_.exp[d.id] = true; d.delId.forEach((del, i) => { if(n & (1 << i)) L_.museum.delar[d.id][del] = { sprickor: 0 }; }); if(n === 255) L_.museum.hela[d.id] = true; }
  for(const k of m.s || []) if(SMA_ALLA.includes(k)) L_.museum.sma[k] = 1; for(const k of m.g || []) L_.museum.guld[k] = 1; L_.affisch = Math.min(PLATSER.length, m.a | 0) * LON.bitar; L_.museum.utbygg.skyltar = m.u | 0;
  L_.museum.sal = (DJUR.filter(d => L_.museum.hela[d.id]).at(-1) || DJUR.find(d => m.d?.[d.id]) || DJUR[0]).id; T.hos = { ...v, namn: r.namn || v.namn, stj: m.st | 0, s: L_ }; T.modal = 'besok'; T.svarRad = null; ljud('klick'); P.h('van_besok');
}
async function geTill(sort){
  const H = T.hos; if(!H || T.vanVantar || (S.museum.sma[sort] | 0) < 2) return; T.vanVantar = true; const r = await vanner.ge(H.kod, sort); T.vanVantar = false;
  if(!r.ok) return vanFel(r.fel); S.museum.sma[sort]--; H.s.museum.sma[sort] = (H.s.museum.sma[sort] | 0) + 1; spara(); ljud('kop'); P.h('gava_skickad', { plats: sort }); svara(L(['Sent to {0}!', 'Skickat till {0}!'], H.namn), { ok: true });
}
// knappen i museet, spegelvänt mot kalendern
function ritaVanKnapp(){ put(c, IK.vanner, 3, 84); yta(0, 79, 31, 30, oppnaVanner); }
const kodMellan = k => k ? k.slice(0, 3) + ' ' + k.slice(3) : '... ...';
function ritaVanner(){
  ruta(7, 66, 220, 340, L(['Friends', 'Vänner'])); const l = T.vanLista?.vanner || [], per = 5, sidor = Math.max(1, Math.ceil(l.length / per)), kod = vanner.kod(); T.vanSida = Math.min(T.vanSida | 0, sidor - 1);
  kort(c, 13, 84, 208, 58, 'guld'); text(c, L(['Your code', 'Din kod']), 20, 90, { color: BR }); text(c, kodMellan(kod), 20, 103, { color: BL, scale: 2 });
  knappRad(132, 92, 84, 21, L(['Share', 'Dela']), 0xe8783c, async () => { if(!vanner.kod()) return vanFel('nat'); const r = await P.delaKod(); if(r === 'kopierad') svara(L(['The link is copied.', 'Länken är kopierad.']), { ok: true }); });
  text(c, L(['Your name: {0}', 'Ditt namn: {0}'], S.namn), 20, 127, { color: BL }); knappRad(172, 120, 44, 18, L(['Change', 'Byt']), 0x55669c, () => { S.namn = NAMN[(NAMN.indexOf(S.namn) + 1) % NAMN.length]; ljud('klick'); clearTimeout(T.namnT); T.namnT = setTimeout(() => vanner.reg({ namn: S.namn }), 1200); });
  knappRad(13, 148, 208, 23, L(['Add a friend with a code', 'Lägg till en vän med kod']), 0x3e9c92, () => { T.kodText = ''; T.modal = 'vankod'; ljud('klick'); });
  if(!l.length) FONT.para(c, T.vanLaddar ? L(['Loading...', 'Hämtar...']) : L(['Share your code with a friend. Then you can look around in each other\'s museums and give away finds you have two of.', 'Dela din kod med en vän. Sedan kan ni titta in i varandras museer och ge bort fynd som ni har två av.']), 20, 184, 194, { color: '#dfe4f4', lh: 11 });
  l.slice(T.vanSida * per, T.vanSida * per + per).forEach((v, i) => { const y = 177 + i * 37; kort(c, 13, y, 208, 34);
    text(c, v.namn, 20, y + 6, MORK); put(c, IK.stjarna, 18, y + 16); text(c, String(v.rang ?? 0), 34, y + 21, { color: BR }); if(v.idag?.stjarnor) text(c, L(['Today: {0} bones', 'I dag: {0} ben'], v.idag.stjarnor), 58, y + 21, { color: TE });
    if(T.vanBort === v.kod){ knappRad(134, y + 6, 82, 22, L(['Remove?', 'Ta bort?']), 0xb03c44, async () => { T.vanBort = null; const r = await vanner.taBort(v.kod); if(!r.ok) return vanFel(r.fel); T.vanLista = vanner.cachad(); }); }
    else { knappRad(134, y + 6, 58, 22, L(['Visit', 'Besök']), 0x4aa8a0, () => besok(v)); knapp(c, 196, y + 6, 20, 22, 0x8a7c80); put(c, IK.kryss, 200, y + 11); yta(194, y + 3, 26, 28, () => { T.vanBort = v.kod; }, 1); } });
  if(sidor > 1){ knappRad(82, 365, 30, 18, '<', 0x55669c, () => { T.vanSida = (T.vanSida + sidor - 1) % sidor; }); knappRad(122, 365, 30, 18, '>', 0x55669c, () => { T.vanSida = (T.vanSida + 1) % sidor; }); }
  const nolla = T.vanNolla; knappRad(47, 385, 140, 16, nolla ? L(['Tap again to erase', 'Tryck igen för att radera']) : L(['Reset my friend code', 'Nollställ min kompiskod']), nolla ? 0xb03c44 : 0x3c4a7a, async () => { if(!T.vanNolla){ T.vanNolla = true; setTimeout(() => { T.vanNolla = false; }, 4000); return; } T.vanNolla = false; const r = await vanner.nollstall(); T.senastMuseum = null; if(!r.ok) return vanFel(r.fel); T.vanLista = vanner.cachad(); svara(L(['Done. You have a new code.', 'Klart. Du har en ny kod.']), { ok: true }); });
}
function ritaVanKod(){
  ruta(37, 92, 160, 236, L(['Friend code', 'Kompiskod'])); const s = T.kodText || '';
  for(let i = 0; i < 6; i++){ const x = 52 + i * 20 + (i > 2 ? 10 : 0); nisch(c, x, 116, 18, 24); text(c, s[i] || '', x + 9, 121, { align: 'c', color: '#f6d050', scale: 2 }); }
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '<'].forEach((k, i) => { if(!k) return; const x = 52 + (i % 3) * 44, y = 152 + Math.floor(i / 3) * 34; knapp(c, x, y, 42, 30, k === '<' ? 0xb03c44 : 0x55669c); text(c, k, x + 21, y + 8, { align: 'c', scale: 2, shadow: '#1c2240' });
    yta(x - 1, y - 2, 44, 34, () => { if(T.vanVantar) return; ljud('klick'); T.kodText = k === '<' ? s.slice(0, -1) : (s + k).slice(0, 6); if(T.kodText.length === 6 && k !== '<') laggTillVan(T.kodText); }, 1); });
  text(c, T.vanVantar ? L(['Looking...', 'Letar...']) : L(['Six digits', 'Sex siffror']), 117, 300, { align: 'c', color: '#b8c4e8' });
}
// småfynd man har två eller fler av. De som vännen saknar kommer först
function ritaGe(){
  const H = T.hos; if(!H){ T.modal = 'vanner'; return; } const l = dubbletter().sort((a, b) => !!H.s.museum.sma[a] - !!H.s.museum.sma[b]).slice(0, 9);
  ruta(7, 90, 220, 280, L(['Give a find', 'Ge ett fynd']));
  FONT.para(c, l.length ? L(['Pick one of your duplicates for {0}.', 'Välj en av dina dubbletter till {0}.'], H.namn) : L(['You need two of a kind to give one away. Keep digging!', 'Du behöver två av samma sort för att ge bort en. Gräv vidare!']), 18, 112, 196, { color: '#dfe4f4', lh: 10 });
  l.forEach((k, i) => { const x = 13 + (i % 3) * 70, y = 136 + Math.floor(i / 3) * 64, saknar = !H.s.museum.sma[k]; knapp(c, x, y, 67, 60, saknar ? 0x3e9c92 : 0x55669c, { ram: saknar }); put(c, SMAFYND[k].im, x + 33 - Math.round(SMAFYND[k].im.width / 2), y + 17 - Math.round(SMAFYND[k].im.height / 2));
    FONT.wrap(smaNamn(k), 62).slice(0, 2).forEach((s, q) => text(c, s, x + 34, y + 32 + q * 9, { align: 'c', shadow: '#1c2240' })); if(saknar) text(c, L(['New!', 'Ny!']), x + 34, y + 50, { align: 'c', color: '#fff0a0', shadow: '#1c2240' }); yta(x, y, 67, 60, () => geTill(k), 1); });
  knappRad(57, 338, 120, 22, L(['Back', 'Tillbaka']), 0x55669c, () => { T.modal = 'besok'; });
}
// hemma hos en vän: samma sal, ritad med vännens fynd. Egna knappar ligger ovanpå, resten går inte att trycka på
function hosScen(){ const egen = S, bes = T.besok, pl = T.placera, bo = T.bonus; S = T.hos.s; T.besok = []; T.placera = []; T.bonus = []; try { ritaMuseum(); } finally { S = egen; T.besok = bes; T.placera = pl; T.bonus = bo; } }
function ritaHos(){
  const H = T.hos, M = H.s.museum, steg = n => { const i = DJUR.findIndex(d => d.id === M.sal); M.sal = DJUR[(i + n + DJUR.length) % DJUR.length].id; ljud('klick'); }; KN = []; lag(V.scen, hosScen); KN = [];
  lag(V.topp, () => { bred(36, 22); text(c, L(['{0}\'s museum', '{0}: museet'], H.namn), 10, 44, { color: '#f6d050' }); put(c, IK.stjarna, 196, 40); text(c, String(H.stj), 211, 44, { color: '#f6d050' });
    panel(c, 30, 62, 174, 15); text(c, L(['{0} hall', '{0}-salen'], djurNamn(M.sal)), 117, 66, { align: 'c', color: '#fff0a0' });
    for(const [x, s, n] of [[10, '<', -1], [206, '>', 1]]){ knapp(c, x, 61, 18, 17, 0x55669c); text(c, s, x + 9, 66, { align: 'c', shadow: '#1c2240' }); yta(x - 6, 56, 28, 26, () => steg(n), 1); }
    DJUR.forEach((d, i) => fill(c, 118 - Math.floor(DJUR.length * 9 / 2) + i * 9, 80, 6, 3, d.id === M.sal ? GUL[1] : M.hela[d.id] ? BONE[1] : NAT[3])); });
  lag(V.pnl, () => { bred(404, panelBotten(), { guld: false }); fill(c, -V.ox, 404, V.cw, 1, GUL[2]); const n = Object.keys(M.delar[M.sal]).length;
    lag(DY - 7, () => { fill(c, 4, 414, 226, 22, NAT[3]); fill(c, 4, 414, 226, 1, NAT[1]); put(c, IK.skalle, 6, 417); text(c, djurNamn(M.sal), 32, 416, { color: '#f6d050' }); text(c, L(['{0} of 8 bones', '{0} av 8 ben'], n), 228, 416, { align: 'r' });
      DJUR_AV[M.sal].delId.forEach((d, i) => { const x = 32 + i * 24, pa = !!M.delar[M.sal][d]; fill(c, x, 427, 22, 6, K); fill(c, x + 1, 428, 20, 4, pa ? BONE[1] : 0x4a3a40); if(pa) fill(c, x + 1, 428, 20, 1, BONE[0]); }); });
    knapp(c, 4, 437, 112, 40, 0xe8783c, { ram: true }); put(c, IK.gava, 10, 448); text(c, L(['Give a find', 'Ge ett fynd']), 70, 453, { align: 'c', shadow: '#2a1c1e' }); yta(4, 437, 112, 40, () => { T.modal = 'ge'; ljud('klick'); }, 1);
    knapp(c, 120, 437, 110, 40, 0x4aa8a0); put(c, IK.museum, 125, 448); text(c, L(['Go home', 'Åk hem']), 183, 453, { align: 'c', shadow: '#2a1c1e' }); yta(120, 437, 110, 40, () => { T.modal = 'vanner'; ljud('klick'); }, 1); });
  lag(V.mod, ritaSvar);
}

// ---------- ritning: museet ----------
function ritaDisk(){ skugga(c, 208, 399, 26, 3); put(c, G.disk, 180, 350); for(let i = 0; i < Math.min(3, ub('souvenir')); i++){ const a = T.bygge?.k === 'souvenir' && T.bygge.n === i ? T.bygge.t : 9; if(a > 0.3) put(c, G.gosedino[i], 184 + i * 16, 382 - (a < 0.7 ? Math.round((0.7 - a) * 90) : a < 1.2 ? Math.round(Math.abs(Math.sin((a - 0.7) * 12)) * 4) : 0)); } }
function ritaMuseum(){
  const dj = S.museum.sal, D = DJUR_AV[dj], B = skelett(dj), las = !uppe(dj);
  put(c, G.museumBakgrund(dj, D.plats), -G.E, -G.U);
  // affischer på väggen, en per nivå av Skyltar och affischer
  for(let i = 0; i < Math.min(5, ub('skyltar')); i++){ const nyss = T.bygge?.k === 'skyltar' && T.bygge.n === i, a = nyss ? T.bygge.t : 9, x = i % 2 ? W - 16 : 1, y = 112 + Math.floor(i / 2) * 24; if(a < 0.3) continue;
    put(c, G.affisch[i], x, y - (a < 0.5 ? 8 - Math.round((a - 0.3) * 40) : 0)); if(nyss && a > 0.5 && a < 1.5){ const ner = Math.floor(a * 6) % 2; put(c, G.HAMMARE, x + (i % 2 ? -8 : 8), y - 8 + (ner ? 3 : -2)); } }
  { const n = Math.floor(S.affisch / LON.bitar); if(n) put(c, G.storAffisch[n - 1], W - 16, 160); }
  if(helgAktiv()) put(c, G.VIMPLAR, 33, 100);
  put(c, B.stall, SAL_X, SAL_Y);
  const vantar = d => T.placera.some(p => p.djur === dj && p.del === d && p.t < 0);
  for(const [del, fn] of D.ordning) if(!harDel(dj, del) || vantar(del)){ put(c, B.sil[fn], SAL_X, SAL_Y); if(!las) put(c, B.kant[fn], SAL_X, SAL_Y); }
  for(const [del, fn] of D.ordning){ if(!harDel(dj, del) || vantar(del)) continue;
    const a = T.placera.find(p => p.djur === dj && p.del === del), off = a ? -Math.round(16 * Math.max(0, 1 - a.t / 0.35)) : 0;
    put(c, B.ben[fn], SAL_X, SAL_Y + off);
    if(a && a.t < 0.7){ c.globalAlpha = 0.7 * (1 - a.t / 0.7); c.globalCompositeOperation = 'lighter'; put(c, B.ben[fn], SAL_X, SAL_Y + off); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; } }
  const saknas = D.delId.filter(d => !harDel(dj, d));
  const ST = STEG[dj], fore = PLATS[D.plats].djur[PLATS[D.plats].djur.indexOf(dj) - 1];
  const s = las ? (stjarnor() < ST.krav ? L(['Opens at {0} stars. You have {1}.', 'Öppnas vid {0} stjärnor. Du har {1}.'], ST.krav, stjarnor()) : fore && !S.museum.hela[fore] ? L(['Finish the {0} first', 'Gör klart {0} först'], djurNamn(fore)) : L(['The expedition is ready on the map', 'Expeditionen väntar på kartan'])) : saknas.length > 1 ? L(['Missing: {0} and {1} more', 'Saknas: {0} och {1} till'], delNamn(dj, saknas[0]), saknas.length - 1) : saknas.length ? L(['Missing: {0}', 'Saknas: {0}'], delNamn(dj, saknas[0])) : L(['{0} is complete!', '{0} är hel!'], djurNamn(dj));
  const tw = FONT.textW(s) + 10; pergament(c, 117 - tw / 2, 196, tw, 13); text(c, s, 117, 199, { align: 'c', color: saknas.length ? '#3a2620' : '#8a5a10' });
  skugga(c, 38, 402, 19, 3); put(c, G.monter, 20, 354);
  if(S.museum.barn) put(c, IK.barn, 25, 364); if(S.museum.snacka) put(c, IK.snacka, 39, 364);
  text(c, antalSma() + '/' + (SMA_ALLA.length + 2), 39, 387, { align: 'c', color: '#f6d050', shadow: '#2a1c1e' }); yta(16, 350, 46, 50, () => oppnaModal('samling'));
  T.besok.sort((a, b) => a.y - b.y);
  for(const b of T.besok){ const Bs = G.BESOKARE[b.typ], fr = Math.floor(T.tid * 7 + b.typ) % 4;
    const im = b.lage === 'titta' ? ((T.tid * 0.5 + b.typ * 0.37) % 1 < 0.6 ? Bs.titta : Bs.sta) : (b.lage === 'ut' ? Bs.v[fr] : Bs.h[fr]); figur(c, im, Math.round(b.x), b.y - (b.lage !== 'titta' && fr % 2 ? 1 : 0)); }
  figur(c, RUTH_MUS, 212, 374);
  // museiguiderna, den nya går in från porten när man just har byggt
  for(let i = 0; i < G.guideAntal(ub('guide')); i++){ const B2 = G.GUIDER[i], mal = i ? 58 : 188, nyss = T.bygge?.k === 'guide' && G.guideAntal(T.bygge.n) === i, x = nyss ? Math.min(mal, -14 - V.ox + T.bygge.t * 150) : mal, gar = x < mal; figur(c, gar ? B2.ga[Math.floor(T.tid * 9) % 4] : (T.tid * 0.3 + i * 0.4) % 1 < 0.5 ? B2.sta : B2.sta2, Math.round(x), 372 + i * 2); }
  if(S.museum.guld[dj]){ const ny = T.guldNy?.dj === dj && T.tid - T.guldNy.t < 3; put(c, G.GULDSKYLT, 117 - Math.round(G.GULDSKYLT.width / 2), 346); if(Math.floor(T.tid * (ny ? 6 : 1)) % (ny ? 2 : 3) === 0) glimt(c, 104 + (Math.floor(T.tid * 5) * 7) % 26, 350, 2); }
  if(S.kop.own.bonevale) put(c, G.GULDREX, 18, 321);
  ritaDisk();
  { const st = G.kassaSteg(ub('kassa')), nyss = T.bygge?.k === 'kassa', a = nyss ? T.bygge.t : 9, visa = nyss && a < 0.7 ? G.kassaSteg(T.bygge.n) : st, dy = nyss && a >= 0.7 && a < 0.95 ? -Math.round((0.95 - a) * 80) : 0, dx = nyss && a < 0.7 ? (Math.floor(a * 16) % 2 ? 1 : -1) : 0; if(visa) put(c, G.KASSOR[visa], 208 + dx, 343 + dy); }
  const n = Math.min(10, Math.ceil(S.museum.kassa / Math.max(1, kassaMax() / 10)));
  for(let i = 0; i < n; i++) put(c, IK.litetMynt, 181 + (i % 5) * 4, 356 - Math.floor(i / 5) * 4);
  if(S.museum.kassa >= kassaMax() && Math.floor(T.tid * 2) % 2) text(c, L(['Full!', 'Full!']), 207, 340, { align: 'c', color: '#ff9a7a', outline: '#2a1c1e' });
  else if(S.museum.kassa >= 1 && Math.floor(T.tid * 1.5) % 3 === 0) glimt(c, 196, 350, 2);
  yta(KASSA_RECT.x, KASSA_RECT.y, KASSA_RECT.w, KASSA_RECT.h, tomKassa);
  for(const b of T.bonus){ const y = b.y - Math.round(Math.abs(Math.sin(T.tid * 4)) * 3); put(c, IK.mynt, b.x - 7, y - 7); if(Math.floor(T.tid * 4) % 2) glimt(c, b.x + 5, y - 6, 2);
    yta(b.x - 11, y - 11, 22, 22, () => { S.mynt += b.v; rakna('bonus'); ljud('mynt'); flygMynt(b.x, y, 4); flytText('+' + tal(b.v), b.x, y - 12, '#f6d050'); b.t = 99; }); }
}
function ritaMuseumTopp(){
  const dj = S.museum.sal;
  panel(c, 30, 62, 174, 15); text(c, L(['{0} hall', '{0}-salen'], djurNamn(dj)), 117, 66, { align: 'c', color: '#fff0a0' });
  knapp(c, 10, 61, 18, 17, 0x55669c); text(c, '<', 19, 66, { align: 'c', shadow: '#1c2240' }); yta(4, 56, 28, 26, () => bytSal(-1));
  knapp(c, 206, 61, 18, 17, 0x55669c); text(c, '>', 215, 66, { align: 'c', shadow: '#1c2240' }); yta(202, 56, 28, 26, () => bytSal(1));
  DJUR.forEach((d, i) => fill(c, 118 - Math.floor(DJUR.length * 9 / 2) + i * 9, 80, 6, 3, d.id === dj ? GUL[1] : S.museum.hela[d.id] ? BONE[1] : NAT[3]));
  if(S.guide.klar){ remsa(nastaMal(), 87); ritaKalender(); ritaVanKnapp(); }
}
function ritaMuseumPanel(){
  bred(404, panelBotten(), { guld: false }); fill(c, -V.ox, 404, V.cw, 1, GUL[2]);
  const dj = S.museum.sal, D = DJUR_AV[dj];
  lag(DY - 7, () => {
    fill(c, 4, 414, 226, 22, NAT[3]); fill(c, 4, 414, 226, 1, NAT[1]);
    put(c, IK.skalle, 6, 417); text(c, djurNamn(dj), 32, 416, { color: '#f6d050' }); text(c, L(['{0} of 8 bones', '{0} av 8 ben'], antalBen(dj)), 228, 416, { align: 'r' });
    D.delId.forEach((d, i) => { const x = 32 + i * 24, pa = harDel(dj, d), va = S.nya.some(v => v.djur === dj && v.del === d); fill(c, x, 427, 22, 6, K); fill(c, x + 1, 428, 20, 4, pa ? BONE[1] : va ? GUL[2] : 0x4a3a40); if(pa) fill(c, x + 1, 428, 20, 1, BONE[0]); if(S.museum.delar[dj][d]?.sprickor > 0) for(let q = 0; q < 4; q++) fill(c, x + 10 + (q % 2) * 2, 428 + q, 2, 1, 0x8c2636); });
  });
  // finns inget att pussla in visar knappen vad man ska göra i stället
  const ny = S.nya.length, bl = Math.floor(T.tid * 3) % 2, kvar = 8 - antalBen(dj), exp = !uppe(dj) && stjarnor() >= STEG[dj].krav && nastaDjur(D.plats) === dj;
  const [s, ik, col, fn] = ny ? [L(['Fit bones ({0})', 'Pussla in ({0})'], ny), IK.ben, 0xe8783c, pusslaIn] : exp ? [L(['Expedition', 'Expedition']), IK.karta, 0x3e9c92, () => oppnaModal('karta')]
    : S.museum.hela[dj] && spruckna(dj).length ? [L(['Dig: {0} cracked', 'Gräv: {0} spruckna'], spruckna(dj).length), IK.spade, 0x3e9c92, () => gaTillPlats(D.plats)]
    : uppe(dj) && kvar ? [kvar === 1 ? L(['Dig: 1 bone left', 'Gräv: 1 ben kvar']) : L(['Dig: {0} bones left', 'Gräv: {0} ben kvar'], kvar), IK.spade, 0x3e9c92, () => gaTillPlats(D.plats)] : [L(['Dig', 'Gräv']), IK.spade, 0x3e9c92, () => gaTill('grav')];
  knapp(c, 4, 431, 112, 28, col, { ram: ny ? (bl ? '#fff0a0' : true) : false }); put(c, ik, 9, 445 - Math.round(ik.height / 2)); text(c, s, 68, 441, { align: 'c', shadow: '#2a1c1e' });
  yta(3, 429, 114, 32, fn);
  knapp(c, 120, 431, 110, 28, 0x4aa8a0); put(c, IK.mynt, 125, 437); text(c, L(['Till {0}', 'Kassan {0}'], tal(S.museum.kassa)), 181, 441, { align: 'c', shadow: '#2a1c1e' });
  yta(119, 429, 112, 32, tomKassa);
  nav([['grav', L(['Dig', 'Gräv']), () => gaTill('grav')], ['karta', L(['Map', 'Karta']), () => oppnaModal('karta')], ['museum', L(['Build', 'Bygg ut']), () => oppnaModal('bygg')], ['butik', L(['Shop', 'Butik']), () => oppnaButik('museum')]]);
}

// ---------- rutor ovanpå ----------
function dimma(a = 0.6){ c.fillStyle = 'rgba(12,10,24,' + a + ')'; c.fillRect(-V.ox, -DY, V.cw, V.ch); }
function stang(x, y){ knapp(c, x, y, 18, 17, 0xb03c44); put(c, IK.kryss, x + 3, y + 2); yta(x - 6, y - 6, 30, 29, () => { T.modal = null; ljud('klick'); }, 1); }
// en stor ruta: panel med guldlist och en träskylt med rubriken
function titelSkylt(s, cx, y, scale = 1){ const w = FONT.textW(s) * scale + 22, h = 8 * scale + 8, x = Math.round(cx - w / 2); fill(c, x + 1, y + h, w - 2, 2, 'rgba(10,8,20,0.5)');
  fill(c, x, y, w, h, 0x2a1810); fill(c, x + 1, y + 1, w - 2, h - 2, 0x8e5a36); fill(c, x + 1, y + 1, w - 2, 1, 0xd8a068); fill(c, x + 1, y + h - 2, w - 2, 1, 0x54301e); for(let i = 4; i < h - 3; i += 4) for(let k = x + 4 + (i * 7) % 9; k < x + w - 10; k += 17) fill(c, k, y + i, 8, 1, 0x744628);
  for(const nx of [x + 3, x + w - 5]){ fill(c, nx, y + h / 2 - 1, 2, 2, GUL[2]); fill(c, nx, y + h / 2 - 1, 1, 1, GUL[0]); } text(c, s, cx, y + 4 + (scale > 1 ? 1 : 0), { align: 'c', color: '#fff0b0', shadow: '#3a2014', scale }); }
function ruta(x, y, w, h, titel){ dimma(); overallt(() => { T.modal = null; }); yta(x, y, w, h, () => {}, 1); panel(c, x, y, w, h); titelSkylt(titel, x + w / 2, y - 5); stang(x + w - 22, y + 4); }
// liten ruta med stor rubrik (belöningar och frågor)
function firaRuta(x, y, w, h, titel){ overallt(() => {}); panel(c, x, y, w, h); let sc = 2; if(FONT.textW(titel) * 2 + 22 > w - 4) sc = 1; titelSkylt(titel, x + w / 2, y - (sc > 1 ? 9 : 5), sc); }
// guldstrålar bakom något som firas
function stralar(cx, cy, r){ for(let i = 0; i < 12; i++){ const a = i * Math.PI / 6 + T.tid * 0.25; for(let d = 8; d < r; d += 1.5){ const b = d * 0.11; if(((d * 2) | 0) % 3 === 0) continue; for(let k = -b; k <= b; k += 1.4) fill(c, cx + Math.cos(a) * d - Math.sin(a) * k, cy + Math.sin(a) * d + Math.cos(a) * k, 1, 1, d < r * 0.55 ? 'rgba(246,208,80,0.5)' : 'rgba(216,160,48,0.32)'); } } }
const BL = '#3a2418', BR = '#74503a', TE = '#1f6a64', MORK = { color: BL }, BRUN = { color: BR, lh: 10 };   // bläck på pergament
function knappRad(x, y, w, h, s, bas, fn, o = {}){ knapp(c, x, y, w, h, bas, o); text(c, s, x + w / 2, y + Math.floor((h - 8) / 2), { align: 'c', shadow: '#1c2240', color: o.color || '#fff8ec' }); const th = Math.max(27, h + 4); yta(x, y + (h - th) / 2, w, th, fn, 1); }
// prisknapp i mynt
function prisKnapp(x, y, w, pris, kan){ const nej = !kan && T.svarRad?.pris === pris && T.svarRad.t < 0.6; knapp(c, x, y, w, 21, nej ? 0xb03c44 : kan ? 0x3e9c92 : 0x8a7c80); put(c, IK.litetMynt, x + 5, y + 5); text(c, tal(pris), x + w / 2 + 6, y + 6, { align: 'c', color: kan ? '#fff8ec' : '#e0d4d4', shadow: '#1c2240' }); }
const klarMarke = (s, x, y, w) => { fill(c, x + 1, y + 2, w - 2, 17, 0xc8a468); fill(c, x + 2, y + 3, w - 4, 15, 0xe8d4a4); text(c, s, x + w / 2, y + 7, { align: 'c', color: TE }); };
const kopText = k => L(P.PRODUKTER[k].text, KISTA[k] ? tal(kistMynt(k)) : '');
function ritaButik(){
  ruta(6, 66, 222, 340, L(['Field Shop', 'Fältbutik']));
  const flikar = [['verktyg', L(['Tools', 'Verktyg'])], ['app', L(['Treasure', 'Skatter'])]];
  flikar.forEach(([id, s], i) => { const x = 12 + i * 95, vald = T.flik === id; knapp(c, x, 78, 92, 18, vald ? 0xe8a83a : 0x4a5a90, { ned: vald }); text(c, s, x + 46, 83, { align: 'c', color: vald ? '#2a1c1e' : '#d8e0f4', shadow: vald ? null : '#1c2240' }); yta(x, 73, 93, 27, () => { T.flik = id; ljud('klick'); if(id === 'app') P.h('butik_skatter'); }, 1); });
  put(c, IK.mynt, 13, 99); text(c, tal(S.mynt), 31, 103, { color: '#f6d050' });
  if(T.flik === 'verktyg'){
    text(c, L(['Coins come from the museum', 'Mynten tjänar du i museet']), 221, 103, { align: 'r', color: '#b8c4e8' });
    varor().forEach((v, i) => {
      const y = 116 + i * 57;
      kort(c, 11, y, 212, 53); nisch(c, 16, y + 6, 27, 27); put(c, v.ik, 16 + Math.round((27 - v.ik.width) / 2), y + 6 + Math.round((27 - v.ik.height) / 2));
      text(c, v.namn, 49, y + 6, MORK); FONT.para(c, v.text, 49, y + 18, 110, BRUN);
      const kan = !v.klar && S.mynt >= v.pris;
      if(v.klar) klarMarke(v.klar, 164, y + 15, 54); else prisKnapp(164, y + 15, 54, v.pris, kan);
      yta(164, y + 12, 54, 27, () => kopMynt(v, y + 10), 1);
    });
  } else {
    const lista = appVaror(), rader = lista.map(k => FONT.wrap(kopText(k), 112).length), lh = rader.reduce((m, n) => m + Math.max(38, 19 + n * 9) + 1, 0) > 264 ? 8 : 9, beh = rader.map(n => 19 + n * lh), lucka = Math.max(1, Math.min(4, Math.floor((264 - beh.reduce((s, h) => s + Math.max(h, 38), 0)) / Math.max(1, lista.length))));
    let y = 115;
    if(k_tid()) text(c, L(['Starter offer ends in {0}', 'Starterbjudandet slutar om {0}'], k_tid()), 221, 103, { align: 'r', color: '#ffc090' });
    lista.forEach((k, i) => {
      const p = P.PRODUKTER[k], h = Math.max(beh[i], 38);
      kort(c, 11, y, 212, h, k === 'faltvaska' || k === 'bonevale' ? 'guld' : 'vanlig');
      const ik = { faltvaska: IK.vaska, spadkorg: IK.korg, dubbla: IK.spade, myntkista: IK.kista, expedition: IK.expedition, bonevale: IK.dal }[k];
      nisch(c, 15, y + 5, 25, 25); put(c, ik, 15 + Math.round((25 - ik.width) / 2), y + 5 + Math.round((25 - ik.height) / 2));
      text(c, L(p.namn), 46, y + 5, MORK);
      if(p.marke){ const ms = L(p.marke), mw = FONT.textW(ms) + 6, mx = 46 + FONT.textW(L(p.namn)) + 5; if(mx + mw < 162){ fill(c, mx, y + 3, mw, 11, 0x8c2636); fill(c, mx, y + 3, mw, 10, 0xc8443a); text(c, ms, mx + 3, y + 5, { color: '#fff8ec' }); } }
      FONT.para(c, kopText(k), 46, y + (lh === 8 ? 15 : 16), 112, { color: BR, lh });
      knappRad(162, y + Math.floor((h - 21) / 2), 56, 21, T.svar === 'vantar' ? '…' : P.prisText(k), 0xe8783c, () => kopApp(k, 'butik'));
      y += h + lucka;
    });
    knappRad(50, 382, 134, 18, L(['Restore purchases', 'Återställ köp']), 0x4a5a90, async () => { const n = await P.aterstall(false); tips(n === 'web' ? L(['Purchases work in the iPhone app.', 'Köp fungerar i iPhone-appen.']) : typeof n === 'number' ? L(['Restored: {0}', 'Återställda: {0}'], n) : L(['Could not reach the App Store.', 'Kunde inte nå App Store.'])); });
  }
}
const k_tid = () => { if(!erbjudandeAktivt()) return null; const ms = 72 * 3600e3 - (Date.now() - S.kop.erbj.t), h = Math.floor(ms / 3600e3), m = Math.floor(ms / 60e3) % 60; return h + ':' + String(m).padStart(2, '0'); };
// kartan och samlingen har fem platser per blad
const BLAD = 5, bladAv = id => Math.floor(PLATSER.findIndex(p => p.id === id) / BLAD);
const redoSteg = id => { const nd = nastaDjur(id); return !!nd && !!STEG[nd].pris && stjarnor() >= STEG[nd].krav; };
function bladKnapp(y, lys){ const n = T.blad ? 0 : 1; knappRad(37, y, 160, 15, n ? L(['Distant lands', 'Fjärran platser']) + ' >' : '< Bonevale', lys ? 0xe8783c : 0x55669c, () => { T.blad = n; ljud('klick'); }, lys ? { ram: true } : {}); }
function ritaKarta(){
  ruta(7, 66, 220, 340, T.blad ? L(['Distant lands', 'Fjärran platser']) : 'Bonevale');
  PLATSER.slice(T.blad * BLAD, (T.blad + 1) * BLAD).forEach((p, i) => {
    const y = 85 + i * 61, op = oppen(p.id), har = S.platsId === p.id, nd = nastaDjur(p.id), ST = nd && STEG[nd], redo = nd && ST.pris && stjarnor() >= ST.krav;
    kort(c, 12, y, 210, 57, op ? (har ? 'guld' : 'vanlig') : 'last'); put(c, G.vinjett(p.id, !op), 16, y + 6);
    const utrusta = x => { prisKnapp(x, y + 31, 73, ST.pris, S.mynt >= ST.pris); yta(x, y + 28, 73, 27, () => kopSteg(nd), 1); };
    if(op){ const dj = platsDjur(p.id), s = djurNamn(dj) + ' ' + antalBen(dj) + '/8', n = p.sma.filter(k => S.museum.sma[k]).length;
      text(c, L(p.namn), 68, y + 6, MORK);
      if(S.gravning[p.id]) text(c, L(['Dig {0}', 'Grop {0}'], S.gravning[p.id].nr) + (S.gravning[p.id].klar ? ' · ' + L(['empty', 'tömd']) : ''), 216, y + 6, { align: 'r', color: BR });
      if(nd){ text(c, L(['Next: {0}', 'Nästa: {0}'], djurNamn(nd)), 68, y + 18, { color: '#8a4a10' }); if(!redo){ const ks = String(ST.krav); text(c, ks, 216, y + 18, { align: 'r', color: '#8a4a10' }); put(c, IK.stjarna, 216 - FONT.textW(ks) - 16, y + 14); } }
      else { text(c, s, 68, y + 18, { color: TE }); if(S.museum.hela[dj]) put(c, IK.stjarna, 70 + FONT.textW(s), y + 14); put(c, IK.snacka, 184, y + 15); text(c, n + '/3', 216, y + 18, { align: 'r', color: n < 3 ? BR : TE }); }
      // en påbörjad grop går bara att fortsätta i. Ny utgrävning finns när gropen är tömd, eller efter en fråga när hackan är trasig
      const tomd = S.gravning[p.id]?.klar && S.guide.klar, fast = S.guide.klar && fastnat(p.id), bw = redo || fast ? 72 : 148;
      if(tomd) knappRad(68, y + 31, bw, 20, L(['New dig', 'Ny utgrävning']), 0x3e9c92, () => nyUtgravning(p.id));
      else knappRad(68, y + 31, bw, 20, paborjad(p.id) && bw > 100 ? L(['Keep digging', 'Fortsätt gräva']) : L(['Dig here', 'Gräv här']), 0x3e9c92, () => gaTillPlats(p.id));
      if(redo) utrusta(144); else if(fast) knappRad(144, y + 31, 73, 20, L(['New dig', 'Ny utgrävning']), 0x55669c, () => { T.nyGrop = p.id; T.modal = 'nygrop'; });
    } else {
      put(c, IK.las, 205, y + 5); text(c, L(p.namn), 68, y + 9, { color: '#241c34' });
      if(redo){ FONT.para(c, L(['Equip an expedition', 'Utrusta en expedition']), 68, y + 23, 74, { color: '#3c3450', lh: 9 }); utrusta(144); }
      else FONT.para(c, L(['Needs {0} stars (you have {1})', 'Kräver {0} stjärnor (du har {1})'], ST ? ST.krav : 0, stjarnor()), 68, y + 23, 146, { color: '#3c3450', lh: 10 });
    }
  });
  if(T.blad){ text(c, L(['Bones and new finds give you stars.', 'Ben och nya småfynd ger stjärnor.']), 117, 222, { align: 'c', color: '#b8c4e8' }); IK.stjarna && put(c, IK.stjarna, 100, 240); text(c, String(stjarnor()), 119, 244, { color: '#f6d050' }); }
  bladKnapp(388, PLATSER.some(p => bladAv(p.id) !== T.blad && redoSteg(p.id)));
}
// samlingen i montern: tre småfynd per plats, bärnsten och snäcka
function ritaSamling(){
  ruta(7, 66, 220, 340, L(['The collection', 'Samlingen']));
  const fack = (im, namn, x, y, har) => { nisch(c, x, y, 28, 27); if(har) put(c, im, x + Math.round((28 - im.width) / 2), y + Math.round((27 - im.height) / 2)); else text(c, '?', x + 14, y + 10, { align: 'c', color: '#7a8cc0' }); FONT.para(c, har ? namn : '...', x + 31, y + 5, 38, { color: har ? BL : '#a08868', lh: 9 }); };
  // småfynden: namnet står under rutan, så att det får plats på alla språk
  const ruta3 = (im, namn, x, y, har) => { nisch(c, x + 20, y, 28, 24); if(har) put(c, im, x + 20 + Math.round((28 - im.width) / 2), y + Math.round((24 - im.height) / 2)); else text(c, '?', x + 34, y + 8, { align: 'c', color: '#7a8cc0' }); text(c, har ? namn : '...', x + 34, y + 26, { align: 'c', color: har ? BL : '#a08868' }); };
  PLATSER.slice(T.blad * BLAD, (T.blad + 1) * BLAD).forEach((p, i) => { const y = 84 + i * 50; kort(c, 11, y, 212, 48, oppen(p.id) ? 'vanlig' : 'last'); text(c, L(p.namn), 17, y + 3, MORK);
    p.sma.forEach((k, n) => ruta3(SMAFYND[k].im, smaNamn(k), 14 + n * 69, y + 12, S.museum.sma[k])); });
  if(!T.blad){ kort(c, 11, 334, 212, 34); fack(IK.barn, L(['Amber', 'Bärnsten']), 14, 337, S.museum.barn); fack(IK.snacka, L(['Seashell', 'Snäcka']), 118, 337, S.museum.snacka); }
  text(c, L(['{0} of {1} kinds', '{0} av {1} sorter'], antalSma(), SMA_ALLA.length + 2), 117, 373, { align: 'c', color: '#f6d050' }); if(T.blad) text(c, L(['Each new kind gives a star.', 'Varje ny sort ger en stjärna.']), 117, 200, { align: 'c', color: '#b8c4e8' });
  bladKnapp(385, false);
}
function ritaBygg(){
  ruta(7, 78, 220, 328, L(['Build the museum', 'Bygg ut museet']));
  put(c, IK.mynt, 14, 90); text(c, tal(S.mynt), 32, 94, { color: '#f6d050' });
  Object.entries(UTBYGG).forEach(([k, U], i) => {
    const y = 109 + i * 65, n = ub(k), pris = byggPris(k, n), max = pris == null, steg = n % 10, ik = { skyltar: IK.affisch, kassa: IK.kassa, guide: IK.guide, souvenir: IK.gose }[k];
    kort(c, 12, y, 210, 61); nisch(c, 17, y + 7, 28, 28); put(c, ik, 22, y + 12);
    text(c, L(U.namn), 51, y + 7, MORK);
    for(let l = 0; l < 10; l++){ const pa = max || l < steg, nyss = T.byggt?.k === k && l === (steg + 9) % 10 && T.byggt.t < 0.5; if(nyss) fill(c, 49 + l * 6, y + 16, 9, 9, 0xfff0a0); fill(c, 51 + l * 6, y + 18, 5, 5, 0x6a4630); fill(c, 52 + l * 6, y + 19, 3, 3, pa ? GUL[2] : 0xc8b088); if(pa) fill(c, 52 + l * 6, y + 19, 3, 1, GUL[0]); }
    text(c, L(['Level {0}', 'Nivå {0}'], n), 115, y + 17, { color: BR });
    FONT.para(c, L(U.text), 51, y + 28, 106, BRUN);
    if(max) klarMarke(L(['Max', 'Max']), 161, y + 19, 56); else prisKnapp(161, y + 19, 56, pris, S.mynt >= pris);
    yta(161, y + 16, 56, 27, () => bygg(k), 1);
  });
  text(c, L(['Entry {0} · till holds {1}', 'Entré {0} · kassan rymmer {1}'], tal(entre()), tal(kassaMax())), 117, 373, { align: 'c', color: '#9ce0d4' });
  const st = stjarnor(), kan = st >= PARK.krav && Object.entries(PARK.pris).some(([k, p]) => !S.museum.park[k] && S.mynt >= p);
  if(st >= PARK.krav) knappRad(37, 385, 160, 17, L(['The museum park', 'Museiparken']) + ' >', kan ? 0xe8783c : 0x55669c, () => { T.modal = 'park'; ljud('klick'); }, kan ? { ram: true } : {});
  else { const s = L(['The museum park', 'Museiparken']) + ': ' + PARK.krav, w = FONT.textW(s) + 18; text(c, s, 117 - w / 2, 390, { color: '#9aa8d8' }); put(c, IK.stjarna, 117 + w / 2 - 15, 386); }
}
function ritaPark(){
  ruta(7, 66, 220, 340, L(['The museum park', 'Museiparken'])); ritaParkbild(c, 14, 84, T.tid, S.museum.park, T.parkNy);
  Object.entries(PARK.pris).forEach(([k, pris], i) => { const y = 223 + i * 27, har = S.museum.park[k]; kort(c, 12, y, 210, 25, har ? 'guld' : 'vanlig'); text(c, L(PARKNAMN[k]), 20, y + 9, MORK);
    if(har) put(c, IK.stjarna, 200, y + 5); else { prisKnapp(158, y + 2, 60, pris, S.mynt >= pris); yta(120, y - 1, 102, 27, () => kopPark(k), 1); } });
  text(c, L(['Each one brings 10% more visitors.', 'Var och en ger 10 % fler besökare.']), 117, 390, { align: 'c', color: '#b8c4e8' });
}
let menyRader = [];
function ritaMeny(){
  const I = installning();
  menyRader = [
    [L(['Sound effects: {0}', 'Ljudeffekter: {0}'], I.effekter ? L(['On', 'På']) : L(['Off', 'Av'])), () => sattLjud('effekter', !I.effekter)],
    harMusik() && [L(['Music: {0}', 'Musik: {0}'], I.musik ? L(['On', 'På']) : L(['Off', 'Av'])), () => sattLjud('musik', !I.musik)],
    [L(['Reminders: {0}', 'Påminnelser: {0}'], P.notisPa() ? L(['On', 'På']) : L(['Off', 'Av'])), () => P.satNotis(!P.notisPa())],
    [L(['Language: {0}', 'Språk: {0}'], langName()), () => { T.modal = 'sprak'; }],
    [L(['Show the guide again', 'Visa guiden igen']), () => { S.guide = { steg: S.platsId === 'kust' && grav().nr === 1 && !kakeBorta() ? 0 : 4, klar: false }; S.verktyg = null; gaTill('grav'); T.modal = null; }],
    [L(['Friends', 'Vänner']), () => oppnaVanner()],
    gcFinns() && ['Game Center', async () => { P.h('gamecenter'); T.modal = null; if(!(await gcVisa())) tips(L(['Sign in to Game Center in Settings.', 'Logga in på Game Center i Inställningar.'])); }],
    [L(['More games from 8bitcat', 'Fler spel från 8bitcat']), () => { T.modal = 'fler'; }],
    [L(['Rate the game', 'Betygsätt spelet']), () => P.betygKnapp()],
    [L(['Share with a friend', 'Dela med en vän']), () => P.dela()],
    [L(['Restore purchases', 'Återställ köp']), async () => { const n = await P.aterstall(false); tips(n === 'web' ? L(['Purchases work in the iPhone app.', 'Köp fungerar i iPhone-appen.']) : typeof n === 'number' ? L(['Restored: {0}', 'Återställda: {0}'], n) : L(['Could not reach the App Store.', 'Kunde inte nå App Store.'])); T.modal = null; }],
    [L(['Privacy', 'Integritet']), () => P.oppna(P.integritetUrl())],
  ].filter(Boolean);
  const antal = menyRader.length, steg = Math.min(32, Math.floor(294 / antal)), hg = Math.min(24, steg - 2);
  ruta(20, 66, 194, 334, L(['Menu', 'Meny']));
  menyRader.forEach(([s, fn], i) => knappRad(32, 88 + i * steg, 170, hg, s, i < antal - 6 ? 0x3e8c88 : 0x55669c, () => { ljud('klick'); fn(); }));
  text(c, 'v' + VERSION_TEXT, 117, 385, { align: 'c', color: '#9aa8d8' });
}
function ritaFler(){
  ruta(13, 66, 208, 336, L(['More games', 'Fler spel']));
  const l = P.flerSpel().slice(0, 9);
  l.forEach((a, i) => { const y = 88 + i * 34; kort(c, 20, y, 194, 31);
    const ik = P.flerIkon(a); nisch(c, 24, y + 3, 24, 24); if(ik) put(c, ik, 25, y + 4); else put(c, IK.stjarna, 29, y + 8);
    text(c, String(a.namn).slice(0, 30), 54, y + 11, MORK); yta(20, y, 194, 30, () => P.oppnaSpel(a), 1); });
}
function ritaHel(){
  dimma(0.62); const dj = T.helDjur || S.museum.sal, plats = T.nyPlats, nd = plats && (T.nyDjur || PLATS[plats].djur[0]), ny = plats && nd === PLATS[plats].djur[0], pris = plats && STEG[nd].pris;
  stralar(117, 96, 80); const D = DJUR_AV[dj], B = skelett(dj); for(const [, fn] of D.ordning) put(c, B.ben[fn], 14, 34);
  firaRuta(16, 174, 202, plats ? 156 : 122, L(['{0} is complete!', '{0} är hel!'], djurNamn(dj)));
  FONT.para(c, L(['Visitors flock to see it, the entry fee goes up and you get two more stars.', 'Besökarna strömmar till, entrén höjs och du får två stjärnor till.']), 30, 193, 174, { color: '#dfe4f4', lh: 10 });
  for(let i = 0; i < 2; i++) put(c, IK.stjarna, 99 + i * 20, (plats ? 226 : 234) - Math.round(Math.abs(Math.sin(T.tid * 3 + i * 0.7)) * 3));
  const klar = () => { T.modal = null; ljud('kop'); P.gladtOgonblick('skelett', speldagar()); };
  if(!plats){ knappRad(62, 262, 110, 24, L(['Wonderful!', 'Härligt!']), 0x4aa8a0, klar); return; }
  // den nya platsen i samma ruta
  kort(c, 24, 245, 186, 48, 'guld'); put(c, G.vinjett(plats, false), 27, 247); text(c, L(PLATS[plats].namn), 80, 252, MORK);
  FONT.para(c, ny ? L(['New dig site: here lies a {0}.', 'Ny grävplats: här ligger en {0}.'], djurNamn(nd)) : L(['New tracks: a {0}!', 'Nya spår: en {0}!'], djurNamn(nd)), 80, 264, 126, { color: TE, lh: 10 });
  knappRad(26, 300, 84, 24, L(['Stay here', 'Stanna här']), 0x55669c, () => { T.nyPlats = null; klar(); });
  knappRad(118, 300, 92, 24, pris ? L(['Map', 'Karta']) : L(['Go there', 'Åk dit']), 0xe8783c, () => { T.nyPlats = null; klar(); if(pris){ T.blad = bladAv(plats); T.modal = 'karta'; } else gaTillPlats(plats); }, { ram: true });
}
// en ny utgrävning när hackan är trasig: frågan innan gropen kastas
function ritaNyGrop(){
  dimma(0.55); firaRuta(16, 160, 202, 112, L(['Start over?', 'Börja om?']));
  FONT.para(c, L(['The finds left in this pit stay in the ground. You can also repair the pick in the shop and keep digging.', 'Fynden som är kvar i gropen stannar i marken. Du kan också laga hackan i butiken och gräva vidare.']), 28, 182, 178, { color: '#dfe4f4', lh: 10 });
  knappRad(24, 238, 92, 24, L(['Keep digging', 'Fortsätt gräva']), 0x3e9c92, () => { T.modal = null; gaTillPlats(T.nyGrop); });
  knappRad(120, 238, 90, 24, L(['New dig', 'Ny utgrävning']), 0x55669c, () => nyUtgravning(T.nyGrop));
}
// medan man var borta: vad museet har tjänat, spadarna och nästa mål
function ritaBorta(){
  const b = T.borta; if(!b){ T.modal = null; return; }
  dimma(0.55); firaRuta(14, 140, 206, 176, L(['Welcome back!', 'Välkommen tillbaka!'])); put(c, G.RUTH_BILD, 24, 166);
  FONT.para(c, L(['While you were away, the museum took care of itself.', 'Medan du var borta skötte museet sig självt.']), 66, 170, 146, { color: '#dfe4f4', lh: 10 });
  const rader = [b.mynt > 0 && [IK.mynt, L(['The till: +{0} coins', 'Kassan: +{0} mynt'], tal(b.mynt))], b.spad > 0 && [IK.spade, S.spadar >= spadMax() ? L(['Your shovels are full', 'Spadarna är fulla']) : L(['+{0} shovels', '+{0} spadar'], b.spad)], [IK.skalle, nastaMal()]].filter(r => r && r[1]);
  rader.forEach(([ik, s], i) => { const y = 212 + i * 21; kort(c, 24, y, 186, 19); put(c, ik, 37 - Math.round(ik.width / 2), y + 9 - Math.round(ik.height / 2)); text(c, s, 54, y + 6, MORK); });
  const stang = () => { T.borta = null; T.modal = null; };
  knappRad(42, 282, 150, 26, b.mynt > 0 ? L(['Collect the coins', 'Hämta mynten']) : L(['Go on', 'Fortsätt']), 0xe8783c, () => { stang(); if(b.mynt > 0){ const n = Math.floor(S.museum.kassa); S.mynt += n; S.museum.kassa -= n; flygMynt(117, 290, 10); ljud('kassa'); } }, { ram: true });
}
function ritaSprak(){
  ruta(13, 66, 208, 336, L(['Language', 'Språk']));
  LANGS.forEach(([id, namn], i) => { const x = 22 + (i % 2) * 97, y = 92 + (i >> 1) * 37, v = id === LANG; knappRad(x, y, 93, 28, namn.replace('Bahasa ', ''), v ? 0xe8a83a : 0x55669c, () => { ljud('klick'); if(v){ T.modal = null; return; } spara(); setLang(id); }, { ram: v }); });
}
function ritaOppnad(){
  dimma(0.55); const p = PLATS[T.nyPlats], dj = T.nyDjur || p.djur[0], ST = STEG[dj];
  firaRuta(16, 122, 202, 172, dj === p.djur[0] ? L(['New dig site!', 'Ny grävplats!']) : L(['New tracks!', 'Nya spår!'])); put(c, G.vy(p.id), 24, 142);
  text(c, L(p.namn), 117, 210, { align: 'c', color: '#fff0a0', shadow: '#1c2240' });
  FONT.para(c, L(['Ruth has found a map. Bones of a {0} are said to lie here.', 'Ruth har hittat en karta. Här ska det ligga ben av en {0}.'], djurNamn(dj)), 30, 224, 174, { color: '#dfe4f4', lh: 10 });
  knappRad(26, 262, 88, 23, L(['Later', 'Senare']), 0x55669c, () => { T.nyPlats = null; T.modal = null; });
  knappRad(120, 262, 88, 23, ST.pris ? L(['Map', 'Karta']) : L(['Go there', 'Åk dit']), 0x4aa8a0, () => { const id = T.nyPlats; T.nyPlats = null; if(ST.pris){ T.blad = bladAv(id); T.modal = 'karta'; ljud('klick'); } else gaTillPlats(id); });
}
function ritaGava(){
  dimma(0.55);
  const g = T.dagGava; if(!g){ yta(0, 0, W, H, () => {}, 1); T.modal = null; return; }
  firaRuta(14, 140, 206, 168, L(['Find of the day', 'Dagens fynd']));
  for(let i = 1; i <= 7; i++){ const x = 21 + (i - 1) * 28, y = 168 - (i === g.dag ? 2 : 0), nu = i === g.dag, tagen = i < g.dag; kort(c, x, y, 25, 38, nu ? 'guld' : tagen ? 'last' : 'vanlig'); text(c, String(i), x + 13, y + 4, { align: 'c', color: tagen ? '#4a4260' : BL }); put(c, i === 7 ? IK.kista : IK.spade, x + (i === 7 ? 4 : 5), y + 15);
    if(tagen){ for(const [a, b] of [[0, 0], [1, 1], [2, 2], [3, 1], [4, 0], [5, -1], [6, -2], [7, -3]]) fill(c, x + 9 + a, y + 24 + b, 2, 3, 0x9cf0a0); } }
  text(c, L(['Day {0}: {1} shovels and {2} coins', 'Dag {0}: {1} spadar och {2} mynt'], g.dag, g.spadar, tal(g.mynt)), 117, 218, { align: 'c', color: '#fff0a0' });
  if(S.dag.svit > 1) text(c, L(['{0} days in a row!', '{0} dagar i rad!'], S.dag.svit), 117, 232, { align: 'c', color: '#9cd8d0' });
  knappRad(52, 262, 130, 26, L(['Collect', 'Hämta']), 0xe8783c, hamtaGava, { ram: true });
}
function ritaErbj(){
  dimma(0.55); const p = P.PRODUKTER.faltvaska;
  firaRuta(16, 126, 202, 188, L(p.namn));
  [[IK.stalhacka, '+1'], [IK.spade, '+30'], [IK.mynt, '+1000']].forEach(([ik, s], i) => { const x = 40 + i * 53; kort(c, x, 156, 48, 44, 'guld'); put(c, ik, x + 24 - Math.round(ik.width / 2), 164); text(c, s, x + 24, 186, { align: 'c', color: BL }); });
  FONT.para(c, L(['A thank-you from Ruth for your first bones: a steel pick, 30 shovels and 1,000 coins. Only once, for 72 hours.', 'Ett tack från Ruth för dina första ben: en stålhacka, 30 spadar och 1 000 mynt. Bara en gång, i 72 timmar.']), 28, 210, 178, { color: '#dfe4f4', lh: 10 });
  knappRad(26, 278, 84, 25, L(['No thanks', 'Nej tack']), 0x55669c, () => { T.modal = null; });
  knappRad(118, 278, 90, 25, T.svar === 'vantar' ? '…' : P.prisText('faltvaska'), 0xe8783c, () => kopApp('faltvaska', 'startpaket'), { ram: true });
}
function ritaSlut(){
  const iap = T.slutIap && T.slutIap !== true ? T.slutIap : null, fraga = P.kanFraga(), hojd = 108 + (iap ? 47 : 0) + (fraga ? 34 : 0), y0 = 150; let y = y0 + 46;
  ruta(16, y0, 202, hojd + 38, L(['Out of shovels', 'Spadarna är slut']));
  const kvar = Math.max(0, spadSek() - Math.floor((Date.now() - S.spadT) / 1000));
  FONT.para(c, L(['A new shovel in {0}. Or get more right away:', 'En ny spade om {0}. Eller skaffa fler direkt:'], Math.floor(kvar / 60) + ':' + String(kvar % 60).padStart(2, '0')), 26, y0 + 20, 170, { color: '#dfe4f4', lh: 10 });
  const pris = korgKostar(), kan = S.mynt >= pris;
  kort(c, 22, y, 190, 40); nisch(c, 27, y + 7, 25, 25); put(c, IK.spade, 31, y + 11); text(c, L(['10 shovels', '10 spadar']), 58, y + 8, MORK); text(c, L(['for coins', 'för mynt']), 58, y + 20, { color: BR });
  prisKnapp(150, y + 9, 56, pris, kan); { const p = pris; yta(150, y + 6, 56, 27, () => { if(!kan) return saknarMynt(p); S.mynt -= p; kopKorg(); ljud('kop'); T.modal = null; }, 1); } y += 45;
  if(iap){ kort(c, 22, y, 190, 42, 'guld'); nisch(c, 27, y + 8, 25, 25); put(c, iap === 'dubbla' ? IK.spade : IK.korg, 31, y + 12); text(c, L(P.PRODUKTER[iap].namn) + (iap === 'spadkorg' ? ' ×60' : ''), 58, y + 6, MORK);
    FONT.para(c, iap === 'dubbla' ? L(['Room for 80, and twice as fast. Forever.', 'Plats för 80, dubbelt så fort. För alltid.']) : L(['60 shovels', '60 spadar']), 58, y + 18, 90, { color: BR, lh: 9 });
    knappRad(150, y + 10, 56, 21, T.svar === 'vantar' ? '…' : P.prisText(iap), 0xe8783c, () => kopApp(iap, 'slut_pa_spadar')); y += 47; }
  if(fraga){ kort(c, 22, y, 190, 30); FONT.para(c, L(['Tell me when they are full', 'Säg till när de är fulla']), 30, y + 6, 116, { color: BL, lh: 9 }); knappRad(160, y + 5, 46, 19, L(['Yes', 'Ja']), 0x3e9c92, () => { P.fragaNotis(); T.modal = null; }); y += 34; }
  knappRad(57, y + 4, 120, 24, L(['I will wait', 'Jag väntar']), 0x55669c, () => { T.modal = null; });
}
// raden med svaret på ett tryck, ovanpå rutan
function ritaSvar(){
  const s = T.svarRad; if(!s) return; const n = FONT.wrap(s.s, 160).length, h = n * 10 + 10, y = 402 - h - Math.round(Math.max(0, 0.12 - s.t) * 60);
  fill(c, 17, y + 3, 200, h, 'rgba(10,8,20,0.5)'); kort(c, 17, y, 200, h, s.ok ? 'guld' : 'vanlig'); put(c, s.ok ? IK.stjarna : IK.mynt, 23, y + Math.round(h / 2) - 8); FONT.para(c, s.s, 43, y + 6, 160, { color: s.fn ? TE : BL, lh: 10 });
  if(s.fn){ text(c, '>', 209, y + Math.round(h / 2) - 4, { align: 'c', color: TE }); yta(17, y - 3, 200, h + 6, s.fn, 1); }
}

// ---------- Ruth pratar: guiden eller ett tips ----------
const pratar = () => !!(aktivGuide() || (T.tips && !T.modal));
function ritaPrat(){
  const g = aktivGuide(), s = g ? g.s : (T.tips && !T.modal && !T.bygge ? T.tips.s : null); if(!s) return;
  if(g){
    const m = g.malRect;
    if(m){ const L0 = -V.ox, sk = T.malSkak > 0 ? Math.round(Math.sin(T.malSkak * 50) * 2) : 0; c.fillStyle = 'rgba(12,10,24,0.62)'; c.fillRect(L0, 0, V.cw, m.y); c.fillRect(L0, m.y + m.h, V.cw, V.ch - m.y - m.h); c.fillRect(L0, m.y, m.x - L0, m.h); c.fillRect(m.x + m.w, m.y, V.cw + L0 - m.x - m.w, m.h);
      c.strokeStyle = Math.floor(T.tid * 3) % 2 ? '#fff0a0' : '#f6d050'; c.lineWidth = 1; c.strokeRect(m.x + sk + 0.5, m.y + 0.5, m.w - 1, m.h - 1);
      if(T.stilla > 8){ const p = 2 + Math.floor(T.tid * 4) % 3; c.strokeRect(m.x - p + 0.5, m.y - p + 0.5, m.w + p * 2 - 1, m.h + p * 2 - 1); }
      const ax = Math.round(m.x + m.w / 2) + sk, up = m.y > 300 + V.scen, ay = up ? m.y - 6 - Math.round(Math.abs(Math.sin(T.tid * 5)) * 4) : m.y + m.h + 6;
      if(T.stilla > 6) put(c, G.HAND, ax - 3, m.y + m.h / 2 - 2 + Math.round(Math.abs(Math.sin(T.tid * 4)) * 4)); else for(let i = 0; i < 4; i++) fill(c, ax - i, up ? ay - i : ay + i, i * 2 + 1, 1, '#fff0a0');
    } else dimma(0.62);
  }
  lag(V.scen, () => {
    const kort2 = V.scen < -20;                             // låg skärm: bubblan bredvid Ruth i stället för ovanför
    if(S.vy === 'grav'){ const borta = !g && Math.abs(T.ruth.x - RUTH_HEM[0]) + Math.abs(T.ruth.y - RUTH_HEM[1]) > 2; if(!borta) figur(c, RUTH_PEKA, 22, 186);
      if(kort2) bubbla(c, 44, 182, 186, s, 48); else bubbla(c, 30, 142, 176, s, borta ? Math.max(36, Math.min(194, Math.round(T.ruth.x))) : 32); }
    else { figur(c, RUTH_MUS, 212, 374); ritaDisk(); bubbla(c, 46, 326, 182, s, 200); }
  });
  if(g) lag(V.topp, () => {
    const hs = L(['Skip', 'Hoppa över']), hw = FONT.textW(hs) + 10;
    knapp(c, W - hw - 2, 82, hw, 17, 0x3c4a7a); text(c, hs, W - hw / 2 - 2, 87, { align: 'c', color: '#c8d0e8' }); yta(W - hw - 6, 77, hw + 8, 28, () => { S.guide.klar = true; ljud('klick'); P.h('intro_hoppad', { plats: 'steg' + S.guide.steg }); if(!S.dag.senast){ S.dag.senast = idag(); S.dag.svit = 1; } }, 2);
  });
}

// ---------- loopen ----------
let senast = performance.now(), sparT = 0;
function uppdatera(dt){
  T.tid += dt;
  if(Date.now() - S.museum.t > 60e3) varitBorta();           // appen låg i bakgrunden: kassan har fyllts på
  if(T.resa){ T.resa.t += dt; if(T.resa.t > T.resa.tid) T.resa = null; } else T.stilla += dt;
  if(T.byt){ T.byt.t += dt; if(T.byt.t > 0.24) T.byt = null; }
  T.malSkak = Math.max(0, T.malSkak - dt); T.idagPuls = Math.max(0, (T.idagPuls || 0) - dt);
  if(T.svarRad){ T.svarRad.t += dt; if(!T.modal || T.svarRad.t > (T.svarRad.ok ? 1.8 : 4)) T.svarRad = null; }
  if(T.parkNy && (T.parkNy.t += dt) > 1) T.parkNy = null;
  if(T.byggt){ T.byggt.t += dt; if(T.byggt.t > 0.6) T.byggt = null; }
  if(T.bygge){ const b = T.bygge, fore = b.t; b.t += dt; const nu = t => fore < t && b.t >= t;
    if(b.k === 'skyltar'){ const x = b.n % 2 ? 226 : 8, y = 116 + Math.floor(b.n / 2) * 24; if(nu(0.52) || nu(0.86) || nu(1.2)){ ljud('hacka'); puff(x, y, [0xfff0a0, 0xd8a030], 5, 18); } if(nu(1.5)) puff(x, y + 8, [0xfff8ec, 0xffe890], 14, 30); }
    else if(b.k === 'kassa'){ if(nu(0.7)){ puff(221, 354, DAMM_F, 18, 34); ljud('krasch'); } if(nu(0.95)){ puff(221, 350, [0xfff8ec, 0xffe890], 14, 30); T.skak = 0.12; ljud('kassa'); } }
    else if(b.k === 'souvenir'){ if(nu(0.7)){ puff(190 + b.n * 16, 392, [0xfff8ec, 0xffe890], 12, 26); ljud('pussla'); } }
    else if(nu(1.35)) ljud('oh');
    if(nu(1.0)) flytText(L(['Built!', 'Byggt!']), b.k === 'skyltar' ? (b.n % 2 ? 200 : 40) : b.k === 'guide' ? 150 : 205, b.k === 'skyltar' ? 140 : 326, '#9cf0a0');
    if(b.t > 1.9){ T.bygge = null; if(!T.modal && S.vy === 'museum') T.modal = 'bygg'; } }
  { const R = T.ruth, hem = R.sist > 1.1, v = hem && R.tx === RUTH_HEM[0] ? 130 : 420; R.sist += dt; R.slag += dt; if(hem && R.tx !== RUTH_HEM[0]){ R.tx = RUTH_HEM[0]; R.ty = RUTH_HEM[1]; }
    const dx = R.tx - R.x, dy = R.ty - R.y, d = Math.hypot(dx, dy), steg = v * dt; if(d <= steg){ R.x = R.tx; R.y = R.ty; } else { R.x += dx / d * steg; R.y += dy / d * steg; R.slag = Math.min(R.slag, 0.04); } }
  for(const w of T.vagor) w.t += dt; T.vagor = T.vagor.filter(w => w.t < 0.9);
  for(const b of T.bitar){ b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 230 * dt; } T.bitar = T.bitar.filter(b => b.t < 0.9);
  if(S.spadar >= spadMax()) S.spadT = Date.now();
  else while(S.spadar < spadMax() && Date.now() - S.spadT >= spadSek() * 1000){ S.spadar++; S.spadT += spadSek() * 1000; }
  T.acc += dt * takt();
  while(T.acc >= 1){ T.acc -= 1; if(S.vy === 'museum' && T.besok.length < 8) nyBesokare(); else betala(); }
  S.museum.t = Date.now();
  for(const b of T.besok){
    b.t += dt;
    if(b.lage === 'in'){ if(b.x < 0 && b.x + dt * 22 >= 0) betala(b.x + 10, b.y - 50); b.x += dt * 22; if(b.x >= b.mal){ b.lage = 'titta'; b.t = 0; b.tid = 3 + R_() * 4;
      if(totBen() > 0 && R_() < 0.3 + 0.1 * ub('souvenir') && T.bonus.length < 2){ T.bonus.push({ x: Math.round(b.x), y: b.y - 54, t: 0, v: Math.round(Math.max(entre() * 2, inkomst() * 0.12 * ub('souvenir'))) }); if(R_() < 0.4) ljud('oh'); } } }
    else if(b.lage === 'titta'){ if(b.t > b.tid) b.lage = 'ut'; }
    else b.x -= dt * 26;
  }
  T.besok = T.besok.filter(b => b.x > -20 - V.ox);
  for(const b of T.bonus) b.t += dt; T.bonus = T.bonus.filter(b => b.t < 6);
  for(const a of T.placera){ const fore = a.t; a.t += dt; if(fore < 0 && a.t >= 0){ const [x, y] = DJUR_AV[a.djur].mitt[a.del]; puff(x, y, DAMM_F, 16, 34); T.skak = 0.12; ljud('pussla'); flytText(delNamn(a.djur, a.del), x, y - 12, '#fff0a0'); } }
  T.placera = T.placera.filter(a => a.t < 1.2);
  if(T.helNar && T.tid >= T.helNar){ T.helNar = 0; T.modal = 'hel'; T.skak = 0.5; ljud('vral'); }
  for(const p of T.partiklar){ p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 90 * dt; } T.partiklar = T.partiklar.filter(p => p.t < p.life);
  for(const t of T.texter) t.t += dt; T.texter = T.texter.filter(t => t.t < t.life);
  for(const f of T.flyg) f.t += dt; T.flyg = T.flyg.filter(f => f.t < f.life);
  if(T.tips && !T.resa){ T.tips.t += dt; if(T.tips.t > T.tips.sek) T.tips = null; }
  if(T.stor){ T.stor.t += dt; if(T.stor.t > 1.6) T.stor = null; }
  T.skak = Math.max(0, T.skak - dt);
  T.visaMynt += (S.mynt - T.visaMynt) * Math.min(1, dt * 8); if(Math.abs(S.mynt - T.visaMynt) < 0.5) T.visaMynt = S.mynt;
  guideSteg(); kollaErbjudanden();
  sparT += dt; if(sparT > 2){ sparT = 0; spara(); }
}
const MODALER = { butik: ritaButik, karta: ritaKarta, samling: ritaSamling, meny: ritaMeny, hel: ritaHel, bygg: ritaBygg, park: ritaPark, fler: ritaFler, oppnad: ritaOppnad, gava: ritaGava, erbj: ritaErbj, slut: ritaSlut, borta: ritaBorta, idag: ritaIdag, vanner: ritaVanner, vankod: ritaVanKod, ge: ritaGe, sprak: ritaSprak, nygrop: ritaNyGrop };
function ritaScen(){
  if(T.skak > 0) c.translate(Math.round((R_() - 0.5) * 3), Math.round((R_() - 0.5) * 3));
  if(S.vy === 'grav') ritaFalt(); else ritaMuseum();
  for(const b of T.bitar){ c.globalAlpha = b.t > 0.65 ? Math.max(0, (0.9 - b.t) / 0.25) : 1; c.drawImage(b.im, b.sx, b.sy, b.sw, b.sh, Math.round(b.x), Math.round(b.y), b.sw, b.sh); } c.globalAlpha = 1;
  for(const p of T.partiklar) fill(c, p.x, p.y, p.s, p.s, p.col);
  bas();
  for(const t of T.texter){ const k = t.t / t.life; c.globalAlpha = k > 0.7 ? (1 - k) / 0.3 : 1; const hb = Math.ceil(FONT.textW(t.s) / 2) + 3; text(c, t.s, Math.max(hb - V.ox, Math.min(V.cw - V.ox - hb, t.x)), t.y - k * 16, { align: 'c', color: t.col, outline: '#2a1c1e' }); c.globalAlpha = 1; }
}
function rita(){
  KN = []; DY = 0; XO = 0; bas();
  if(T.resa){ c.setTransform(1, 0, 0, 1, 0, 0); G.ritaResa(c, V.cw, V.ch, T.resa.id, T.resa.t / T.resa.tid, T.resa.hem, T.resa.last); return; }
  if(T.modal === 'besok' && T.hos) return ritaHos();
  if(T.byt){ const k = T.byt.t / 0.24, e = 1 - (1 - k) * (1 - k); XO = Math.round(T.byt.dir * (1 - e) * V.cw); lag(V.scen, ritaScen); XO = 0; bas(); c.drawImage(T.byt.im, Math.round(-T.byt.dir * e * V.cw) - V.ox, 0); }
  else lag(V.scen, ritaScen);
  lag(V.topp, () => { ritaHud(); if(S.vy === 'grav') ritaFaltTopp(); else ritaMuseumTopp(); });
  lag(V.pnl, S.vy === 'grav' ? ritaFaltPanel : ritaMuseumPanel);
  if(T.modal && MODALER[T.modal]) lag(V.mod, () => { MODALER[T.modal](); ritaSvar(); });
  ritaPrat();
  if(T.stor){ const k = T.stor.t / 1.6, y = 168 + V.scen - Math.round((1 - Math.min(1, T.stor.t * 6)) * 10); c.globalAlpha = k > 0.75 ? (1 - k) / 0.25 : 1;
    text(c, T.stor.s, 117, y, { align: 'c', color: '#ffb08a', scale: 2, outline: '#2a1c1e' }); c.globalAlpha = 1; }
  for(const f of T.flyg){ if(f.t < 0) continue; const k = Math.min(1, f.t / f.life), e = k * k, x = f.x0 + (f.x1 - f.x0) * e, y = f.y0 + (f.y1 - f.y0) * e - Math.sin(k * Math.PI) * 30;
    if(f.ik){ c.globalAlpha = 1 - k * 0.4; put(c, f.ik, x, y); c.globalAlpha = 1; } else put(c, IK.litetMynt, x - 4, y - 4); }
}
function loop(nu){
  const dt = Math.max(0, Math.min(0.1, (nu - senast) / 1000)); senast = nu;
  uppdatera(dt); rita(); requestAnimationFrame(loop);
}

// ---------- start ----------
P.startaStats(befintlig);
P.startaUppdatering();
P.startaButik(() => spara());
gcStart(); gcKoll();
P.startaNotiser({
  lage: () => {
    const fulla = S.spadar >= spadMax() ? null : S.spadT + (spadMax() - S.spadar) * spadSek() * 1000;
    const kvar = Math.max(0, kassaMax() - S.museum.kassa), r = takt() * entre() * 0.5, kassaFull = r > 0 && kvar > 0 ? Date.now() + kvar / r * 1000 : null;
    const nastan = DJUR.map(d => ({ d, n: 8 - antalBen(d.id) })).find(x => uppe(x.d.id) && x.n > 0 && x.n <= 3);
    return { spadarFulla: fulla, kassaFull, platsNamn: platsNamn(S.platsId), saknas: nastan ? { djur: djurNamn(nastan.d.id), antal: nastan.n } : null };
  },
  serverInfo: () => ({ namn: S.namn, stjarnor: stjarnor(), ben: totBen(), svit: S.dag.svit, idag: S.dag.fyndDag === idag() ? S.dag.fynd | 0 : 0 }),
  oppnad: () => { if(S.vy !== 'museum') gaTill('museum'); },
});
nySession();
document.addEventListener('visibilitychange', () => { if(document.hidden){ spara(); skickaMuseum(); } else setTimeout(taGavor, 1500); });
setTimeout(() => { skickaMuseum(); taGavor(); }, 5000);
P.lyssnaLank(kod => { if(S.guide.klar){ oppnaVanner(); laggTillVan(kod); } });
requestAnimationFrame(loop);
window.SPEL = { S: () => S, T, V, djurAv: DJUR_AV, dag: nyaUppdrag, besok, vannerApi: vanner, PLATSER, ny: () => { S = fyllPa(nyttLage()); T.modal = null; T.resa = null; ruthHem(); T.besok = []; T.placera = []; T.bonus = []; T.visaMynt = S.mynt; }, satt: (f) => { f(S); }, nyPlats: (id) => { S.gravning[id] = nyPlats(id, 1); }, stjarnor, inkomst, platsDjur, djur: () => DJUR.map(d => ({ id: d.id, delar: d.delId })) };
