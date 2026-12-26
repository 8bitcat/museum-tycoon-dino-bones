// Skärmbilder till App Store ur det riktiga spelet (aldrig startbilden, APPLE-FEL B 2.3.3), stående, utan rubriker.
//   node tools/storebilder.cjs [en|sv|de,fr,…] [iphone69|iphone65]   (utan språk: alla 15)
//   → app/store/skarmbilder/<språk>/iphone69-N.png (1320×2868) och iphone65-N.png (1242×2688)
//   node tools/storebilder.cjs iap   → app/store/iap/granskning.jpg (butiken, fliken Skatter, 1242×2208)
// Bilderna: 1 Klippkusten med T-rex-ben framme, 2 T-rex-salen, 3 Havsbotten, 4 Spinosaurus-salen, 5 Vulkanön,
// 6 Quetzalcoatlus-salen, 7 Museiparken, 8 kartan. Läget sätts med window.SPEL; ritningen är spelets egen.
const fs = require('fs'), path = require('path'), http = require('http'), { execFileSync } = require('child_process');
const { chromium } = require('D:/Qisy/QISYFrontend/QISYFrontend-1/node_modules/playwright');
const ROOT = path.resolve(__dirname, '..'), SPEL = path.join(ROOT, 'spel');
const IAP = process.argv[2] === 'iap';
const ALLA = ['en', 'sv', 'de', 'fr', 'es', 'it', 'pt', 'nl', 'da', 'nb', 'fi', 'pl', 'tr', 'id', 'ms'];
const ARG = process.argv.slice(2).filter(a => !a.startsWith('--'));
const SPRAK = IAP ? ['en'] : ARG[0] ? ARG[0].split(',') : ALLA;
const ENHET = { iphone69: [440, 956], iphone65: [414, 896], iap: [414, 736] };
const ENHETER = IAP ? ['iap'] : ARG[1] ? [ARG[1]] : ['iphone69', 'iphone65'];
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.json': 'application/json', '.m4a': 'audio/mp4' };
const fel = [];

// ett sparat läge som en spelare som kommit en bit: guiden klar, dagens gåva tagen, notisfrågan ställd
const LAGE = () => {
  const d = new Date(), idag = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  localStorage.setItem('dinobones.notis', JSON.stringify({ fragad: true, av: false, token: '', timme: 18 }));
  localStorage.setItem('dinobones.ljud', JSON.stringify({ ljud: false, musik: false }));
  return idag;
};
// före varje bild: inga rutor, inga tips, inga flygande saker
const lugn = (p) => p.evaluate(() => { const T = window.SPEL.T; T.modal = null; T.tips = null; T.stor = null; T.nyPlats = null; T.helDjur = null; T.placera = []; T.flyg = []; T.texter = []; T.dagGava = null; });
// gräv fram fynden på platsen: ben helt framme (utom ett som bara glittrar), jorden runt delvis bortgrävd
const gravFram = (p, plats, antal) => p.evaluate(([plats, antal]) => {
  const s = window.SPEL.S(); s.platsId = plats; s.vy = 'grav'; s.oppnade[plats] = true;
  const g = s.gravning[plats]; if (!g) return false;
  const ben = g.fynd.map((f, i) => ({ f, i })).filter(x => x.f.typ === 'ben' && !x.f.tagen);
  const visa = new Set(ben.slice(0, antal).map(x => x.i));
  const N = Math.round(Math.sqrt(g.celler.length));
  g.celler.forEach((c, j) => {
    const k = j % N, r = Math.floor(j / N);
    if (c.f >= 0 && visa.has(c.f)) { c.L = []; return; }
    // runt de visade fynden: ett lager bort, så att det ser utgrävt ut
    const nara = [[-1, 0], [1, 0], [0, -1], [0, 1]].some(([dk, dr]) => { const kk = k + dk, rr = r + dr; if (kk < 0 || rr < 0 || kk >= N || rr >= N) return false; const o = g.celler[rr * N + kk]; return o.f >= 0 && visa.has(o.f); });
    if (nara && c.L.length > 1 && c.L[c.L.length - 1].m !== 'sten') c.L.pop();
  });
  for (const i of visa) g.fynd[i].syns = true;
  return true;
}, [plats, antal]);
const fyllSal = (p, djur, delar, besok) => p.evaluate(([djur, delar, besok]) => {
  const s = window.SPEL.S(), T = window.SPEL.T; s.vy = 'museum'; s.museum.sal = djur;
  for (const d of delar) s.museum.delar[djur][d] = { sprickor: 0 };
  s.museum.hela[djur] = delar.length === 8;
  T.besok = []; for (let i = 0; i < besok; i++) { const mal = 40 + i * (128 / Math.max(1, besok - 1)); T.besok.push({ typ: i % 6, x: mal, y: 384 + (i * 7) % 20, mal, lage: 'titta', t: 0, tid: 999 }); }
}, [djur, delar, besok]);

const srv = http.createServer((q, s) => {
  const f = path.join(SPEL, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(SPEL) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s);
}).listen(0, '127.0.0.1', async () => {
  const port = srv.address().port;
  const br = await chromium.launch({ channel: 'msedge' });
  for (const lang of SPRAK) for (const enh of ENHETER) {
    const [w, h] = ENHET[enh];
    const p = await br.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 3 });
    p.on('pageerror', e => fel.push(`${lang} ${enh}: ${e}`));
    await p.route('**/stats.8bitcat.io/**', r => r.fulfill({ status: 204, body: '' }));
    await p.route('**/appar.8bitcat.io/**', r => r.fulfill({ status: 503, body: '' }));
    await p.route('**/museum.8bitcat.io/**', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"kod":"482915","vanner":[]}' }));
    await p.route('**/8bitcat.github.io/**', r => r.fulfill({ status: 404, body: '' }));
    const url = `http://127.0.0.1:${port}/index.html?lang=${lang}${IAP ? '&testkop=1' : ''}`;
    await p.goto(url); await p.evaluate(() => localStorage.clear());
    await p.evaluate(LAGE); await p.reload();
    await p.waitForFunction(() => window.SPEL, null, { timeout: 60000 });
    // en spelare som kommit en bit: T-rex 6 av 8, Triceratops hel, Stegosaurus på väg
    await p.evaluate(() => {
      const s = window.SPEL.S(), d = new Date(), idag = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      s.guide = { steg: 99, klar: true }; s.dag.senast = idag; s.dag.svit = 4; s.dag.i = 4; s.sett.notisFragad = 1;
      s.mynt = 2480; s.spadar = 40; s.spadT = Date.now(); s.hacka = { niva: 2, hall: 21 }; s.pensel = 2; s.sond = true; s.verktyg = 'pensel';
      s.st.sessioner = 2; s.kop.erbj = { t: Date.now() };
      s.museum.utbygg = { skyltar: 2, kassa: 1, guide: 1, souvenir: 0 }; s.museum.kassa = 186;
      for (const pl of ['kust', 'oken', 'trask']) s.oppnade[pl] = true;
    });
    const mapp = IAP ? path.join(ROOT, 'app', 'store', 'iap') : path.join(ROOT, 'app', 'store', 'skarmbilder', lang);
    fs.mkdirSync(mapp, { recursive: true });
    const ta = async (n) => { await p.waitForTimeout(350); await p.evaluate(() => new Promise(r => { const T = window.SPEL.T; T.texter = []; T.besok = T.besok.filter(b => b.lage !== "in"); requestAnimationFrame(() => requestAnimationFrame(r)); })); await p.screenshot({ path: path.join(mapp, `${enh}-${n}.png`) }); };
    // platserna skapas av spelet när man åker dit (S.gravning[id] = nyPlats)
    const aka = async (plats) => { await p.evaluate((pl) => { const s = window.SPEL.S(); s.platsId = pl; s.vy = 'museum'; }, plats); await p.evaluate(() => window.SPEL.T); };
    if (IAP) {
      await p.evaluate(() => { const s = window.SPEL.S(); s.vy = 'museum'; }); await lugn(p);
      await p.evaluate(() => { window.SPEL.T.modal = 'butik'; window.SPEL.T.flik = 'app'; }); await p.waitForTimeout(700);
      const png = path.join(mapp, 'granskning.png'); await p.screenshot({ path: png });
      execFileSync('python', ['-c', `from PIL import Image\nImage.open(r'${png}').convert('RGB').save(r'${path.join(mapp, 'granskning.jpg')}', quality=92)`]);
      fs.rmSync(png); console.log('✓ app/store/iap/granskning.jpg'); await p.close(); continue;
    }
    const delar = (dj) => p.evaluate((dj) => window.SPEL.djurAv[dj].delId, dj);
    // slår om gropen tills den har stora ben och få stenar (gropen slumpas)
    const skapa = (pl) => p.evaluate((pl) => { const s = window.SPEL.S(); let bast = null, b = -1e9; for (let i = 0; i < 60; i++) { window.SPEL.nyPlats(pl); const g = s.gravning[pl]; if (!g) return false; const t = Date.now(); while (Date.now() === t);
      const ben = g.fynd.filter(f => f.typ === 'ben'), v = ben.reduce((n, f) => n + g.celler.filter(c => c.f === g.fynd.indexOf(f)).length, 0) * 3 - g.celler.filter(c => c.L.some(l => l.m === 'sten')).length; if (v > b) { b = v; bast = g; } } s.gravning[pl] = bast; return !!bast; }, pl);
    for (const pl of ['kust', 'oken', 'trask']) if (!(await skapa(pl))) fel.push(`${lang}: platsen ${pl} skapades inte`);
    // 1 Klippkusten
    await fyllSal(p, 'trex', ['skalle', 'kake', 'hals', 'revben', 'ben', 'svans'], 0);
    await fyllSal(p, 'trike', ['skalle', 'horn', 'krage', 'hals', 'revben', 'framben', 'bakben', 'svans'], 0);
    await fyllSal(p, 'stego', ['skalle', 'plattor', 'hals', 'revben'], 0);
    await gravFram(p, 'kust', 2); await lugn(p); await ta(1);
    // 2 T-rex-salen hel
    await fyllSal(p, 'trex', ['skalle', 'kake', 'hals', 'revben', 'armar', 'backen', 'ben', 'svans'], 6); await lugn(p); await ta(2);
    // resten av bilderna: en spelare som har kommit långt (1.6). Alla djur hela utom Mosasaurus, som grävs fram på Havsbotten
    await p.evaluate(() => { const s = window.SPEL.S(); for (const [dj, D] of Object.entries(window.SPEL.djurAv)) { s.exp[dj] = true; if (dj !== 'mosa') { for (const d of D.delId) s.museum.delar[dj][d] = { sprickor: 0 }; s.museum.hela[dj] = true; if (dj === 'trex' || dj === 'spino') s.museum.guld[dj] = 1; } }
      for (const d of ['skalle', 'kake', 'hals', 'revben']) if (window.SPEL.djurAv.mosa.delId.includes(d)) s.museum.delar.mosa[d] = { sprickor: 0 };
      for (const pl of window.SPEL.PLATSER) { s.oppnade[pl.id] = true; for (const k of pl.sma.slice(0, pl.id === 'moln' ? 1 : 3)) s.museum.sma[k] = 1; }
      s.sond2 = true; s.hacka = { niva: 3, hall: 60 }; s.pensel = 3; s.mynt = 84.6e6; s.museum.kassa = 9.2e6; s.museum.utbygg = { skyltar: 38, kassa: 26, guide: 34, souvenir: 14 }; s.museum.park = { fontan: 1, rutschkana: 1, kafe: 1, vaxthus: 1, tag: 1, ballong: 1 }; });
    await p.evaluate(() => { const s = window.SPEL.S(); s.museum.delar.spino = {}; s.museum.hela.spino = false; });
    for (const pl of ['havet', 'vulkan']) if (!(await skapa(pl))) fel.push(`${lang}: platsen ${pl} skapades inte`);
    // 3 Havsbotten
    await gravFram(p, 'havet', 3); await p.evaluate(() => { window.SPEL.S().verktyg = 'pensel'; }); await lugn(p); await ta(3);
    // 5 Vulkanön (tas före salen, medan Spinosaurus fattas)
    await gravFram(p, 'vulkan', 3); await p.evaluate(() => { window.SPEL.S().verktyg = 'hacka'; }); await lugn(p); await ta(5);
    // 4 Spinosaurus-salen
    await fyllSal(p, 'spino', await delar('spino'), 6); await lugn(p); await ta(4);
    // 6 Quetzalcoatlus-salen
    await fyllSal(p, 'quetzal', await delar('quetzal'), 6); await lugn(p); await ta(6);
    // 7 Museiparken, 8 kartan med de sju platserna
    await p.evaluate(() => { window.SPEL.T.modal = 'park'; }); await ta(7);
    await lugn(p); await p.evaluate(() => { window.SPEL.T.blad = 0; window.SPEL.T.modal = 'karta'; }); await ta(8);
    console.log(`✓ ${lang} ${enh}`);
    await p.close();
  }
  await br.close(); srv.close();
  if (fel.length) { console.log(fel.join('\n')); process.exit(1); }
});
