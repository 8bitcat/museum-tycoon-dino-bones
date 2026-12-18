// Spelar igenom provet som en ny spelare i iPhone-storlek och tar bilder: node spel/testa.cjs
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('D:/Qisy/QISYFrontend/QISYFrontend-1/node_modules/playwright');
const ROT = __dirname, UT = path.join(ROT, 'bilder');
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png' };
setTimeout(() => { console.error('tidsgräns'); process.exit(2); }, 240000);
const srv = http.createServer((q, s) => { const f = path.join(ROT, decodeURIComponent(q.url.split('?')[0])); if(!f.startsWith(ROT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); }).listen(0, '127.0.0.1', async () => {
  const port = srv.address().port; fs.mkdirSync(UT, { recursive: true });
  const b = await chromium.launch({ channel: 'msedge' }), p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 }), fel = [];
  p.on('pageerror', e => fel.push(String(e))); p.on('console', m => { if(m.type() === 'error') fel.push(m.text()); });
  await p.goto(`http://127.0.0.1:${port}/index.html`);
  await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.waitForFunction(() => window.SPEL, null, { timeout: 60000 });
  const box = await p.locator('#spel').boundingBox();
  const tap = async (x, y, vant = 120) => { await p.mouse.click(box.x + x * box.width / 234, box.y + y * box.height / 506); await p.waitForTimeout(vant); };
  let n = 0; const bild = async (namn) => { n++; await p.locator('#spel').screenshot({ path: path.join(UT, String(n).padStart(2, '0') + '-' + namn + '.png') }); };
  const cell = (k, r) => [9 + k * 24 + 12, 186 + r * 24 + 12];
  const verktyg = i => [4 + i * 57 + 27, 451];
  const S = () => p.evaluate(() => { const s = window.SPEL.S(); return { steg: s.guide.steg, klar: s.guide.klar, mynt: s.mynt, spadar: s.spadar, vaska: s.vaska.length, nya: s.nya.length, ben: Object.keys(s.museum.delar).length, kassa: Math.floor(s.museum.kassa), hacka: s.hacka.hall, vy: s.vy }; });
  await p.waitForTimeout(500); await bild('start');
  await tap(...cell(5, 5)); console.log('tryck utanför under guiden:', await S());
  await tap(...verktyg(2)); await bild('spade-vald');
  for(const k of [2, 3, 4]) await tap(...cell(k, 2)); await p.waitForTimeout(400); await bild('jord-bort');
  await tap(...verktyg(1));
  for(const k of [2, 3, 4]) for(let i = 0; i < 2; i++) await tap(...cell(k, 2)); await p.waitForTimeout(500); await bild('kaken-framme');
  await tap(...cell(3, 2)); await p.waitForTimeout(700); await bild('kaken-i-vaskan');
  console.log('efter käken:', await S());
  await tap(181, 154); await p.waitForTimeout(300); await bild('fritt-spel');
  // gräv fram revbenen, ryggkotorna och benen: spade på jorden, pensel på leran
  const fynd = [[1, 4], [2, 4], [5, 4], [6, 4], [7, 4], [4, 6], [5, 6]];
  await tap(...verktyg(2)); for(const c of fynd) await tap(...cell(...c));
  await bild('glitter');
  await tap(...verktyg(1)); for(const c of fynd) for(let i = 0; i < 2; i++) await tap(...cell(...c));
  await p.waitForTimeout(400); await bild('tre-ben-framme');
  // hackan på en sten, spaden på en sten
  await tap(...verktyg(2)); await tap(...cell(5, 1), 200); await bild('klonk');
  await tap(...verktyg(0)); await tap(...cell(5, 1), 200); await tap(...cell(7, 3), 50); await bild('hackan');
  for(const c of [[1, 4], [5, 4], [4, 6]]) await tap(...cell(...c), 300);
  console.log('i fält:', await S());
  await p.waitForTimeout(1500); await bild('guide-museum');
  await tap(42, 484, 600); await bild('museet');
  await tap(60, 451, 400); await p.waitForTimeout(2600); await bild('pusslat');
  console.log('i museet:', await S());
  await p.waitForTimeout(7000); await bild('besokare');
  await tap(207, 366, 500); await bild('kassan-tomd');
  console.log('kassan:', await S());
  await tap(181, 338, 300); await bild('guide-klar');
  await tap(194, 484, 400); await bild('butik');
  await tap(192, 104 + 2 * 58 + 27, 400); await bild('kopt-pensel');
  await tap(10, 20, 300); await tap(117, 484, 300); await bild('karta');
  await tap(10, 20, 300);
  // hackan går sönder
  await p.evaluate(() => { window.SPEL.S().hacka.hall = 1; });
  await tap(...verktyg(0)); await tap(...cell(0, 5), 300); await bild('hackan-sonder');
  console.log('slut:', await S());
  await p.waitForTimeout(2000); await tap(220, 46, 300); await bild('meny');
  await tap(10, 400, 300); await tap(117, 484, 400); await tap(171, 143, 600); await bild('plats-2');
  await p.evaluate(() => { const s = window.SPEL.S(); s.hacka.hall = 10; });
  await tap(...verktyg(2)); for(let r = 0; r < 9; r++) await tap(...cell(r, r), 60); await p.waitForTimeout(400); await bild('plats-2-gravd');
  console.log('plats 2:', await p.evaluate(() => { const s = window.SPEL.S(); return { nr: s.plats.nr, fynd: s.plats.fynd.map(f => f.del), stenar: s.plats.celler.filter(c => c.L.length && c.L[c.L.length - 1].m === 'sten').length }; }));
  console.log('fel:', fel.length ? fel : 'inga');
  await b.close(); srv.close(); process.exit(0);
});
