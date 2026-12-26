// Spelar igenom spelet som en ny spelare i iPhone-storlek och tar bilder av alla skärmar: node spel/testa.cjs [--lang de]
// Bilderna hamnar i spel/bilder/ (git ignorerar dem). Skriver ut läget efter varje steg och alla fel i konsolen.
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('D:/Qisy/QISYFrontend/QISYFrontend-1/node_modules/playwright');
const ROT = __dirname, UT = path.join(ROT, 'bilder');
const LANG = (process.argv.find((a, i) => process.argv[i - 1] === '--lang')) || 'sv';
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.json': 'application/json', '.m4a': 'audio/mp4' };
setTimeout(() => { console.error('tidsgräns'); process.exit(2); }, 300000);
const srv = http.createServer((q, s) => { const f = path.join(ROT, decodeURIComponent(q.url.split('?')[0])); if(!f.startsWith(ROT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); }).listen(0, '127.0.0.1', async () => {
  const port = srv.address().port; fs.mkdirSync(UT, { recursive: true });
  for(const f of fs.readdirSync(UT)) if(f.startsWith(LANG + '-')) fs.unlinkSync(path.join(UT, f));
  const b = await chromium.launch({ channel: 'msedge' }), p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 }), fel = [];
  p.on('pageerror', e => fel.push(String(e.stack || e).slice(0, 700))); p.on('console', m => { if(m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) fel.push(m.text()); });
  // egen klocka: provet går lika bra på en belastad dator, och spelets tid går bara när provet stegar den
  await p.addInitScript(() => { let t = Date.now(), ko = []; const t0 = t; Date.now = () => t; performance.now = () => t - t0; window.requestAnimationFrame = f => ko.push(f); window.__steg = ms => { for(let i = 0; i < Math.max(1, ms / 33); i++){ t += 33; const l = ko; ko = []; for(const f of l) f(t - t0); } }; });
  const vanta = async ms => { await p.evaluate(ms => window.__steg(ms), ms); await new Promise(r => setTimeout(r, 25)); await p.evaluate(() => window.__steg(33)); };
  await p.goto(`http://127.0.0.1:${port}/index.html?lang=${LANG}&testkop=1&testnotis=1`);
  await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.waitForFunction(() => window.SPEL, null, { timeout: 60000, polling: 100 });
  const box = await p.locator('#spel').boundingBox();
  const tap = async (x, y, vant = 120) => { await vanta(66); await p.mouse.click(box.x + x * box.width / 234, box.y + y * box.height / 506); await vanta(vant); };
  let n = 0; const bild = async (namn) => { n++; fs.writeFileSync(path.join(UT, LANG + '-' + String(n).padStart(2, '0') + '-' + namn + '.png'), Buffer.from((await p.evaluate(() => document.getElementById('spel').toDataURL())).split(',')[1], 'base64')); };
  const cell = (k, r) => [9 + k * 24 + 12, 186 + r * 24 + 12];
  const verktyg = i => [4 + i * 57 + 27, 451];
  const nav = (i, n) => { const w = Math.floor(226 / n); return [4 + i * w + w / 2, 484]; };
  const S = () => p.evaluate(() => { const s = window.SPEL.S(), T = window.SPEL.T; return { steg: s.guide.steg, klar: s.guide.klar, mynt: s.mynt, spadar: s.spadar, vaska: s.vaska.length, nya: s.nya.length,
    ben: Object.fromEntries(Object.entries(s.museum.delar).map(([k, v]) => [k, Object.keys(v).length])), kassa: Math.floor(s.museum.kassa), hacka: s.hacka.hall, vy: s.vy, plats: s.platsId, modal: T.modal }; });
  await vanta(600); await bild('start');
  await tap(...cell(5, 5)); console.log('tryck utanför under guiden:', (await S()).steg === 0 ? 'ignorerat ✓' : 'FEL');
  await tap(...verktyg(2)); await bild('guide-2');
  for(const k of [2, 3, 4]) await tap(...cell(k, 2)); await vanta(400); await bild('guide-3');
  await tap(...verktyg(1)); await bild('guide-4');
  for(const k of [2, 3, 4]) await tap(...cell(k, 2)); await vanta(500); await bild('kaken-framme');
  await tap(...cell(3, 2)); await vanta(700);
  console.log('efter käken:', await S());
  const fynd = [[1, 4], [2, 4], [5, 4], [6, 4], [7, 4], [4, 6], [5, 6]];
  await tap(...verktyg(2)); for(const c of fynd) await tap(...cell(...c));
  await tap(...verktyg(1)); for(const c of fynd) await tap(...cell(...c));
  await vanta(400); await bild('tre-ben-framme');
  await tap(...verktyg(2)); await tap(...cell(5, 1), 200); await bild('klonk');
  await tap(...verktyg(0)); await tap(...cell(5, 1), 200);
  for(const c of [[1, 4], [5, 4], [4, 6]]) await tap(...cell(...c), 300);
  await vanta(500); console.log('i fält:', await S()); await bild('guide-5-hem');
  await tap(...nav(0, 3)); await vanta(1500); await bild('museum-guide-6');
  await tap(60, 451); await vanta(5200); await bild('pusslat');
  console.log('i museet:', await S());
  // fyll kassan och töm den
  await p.evaluate(() => { window.SPEL.S().museum.kassa = 60; window.SPEL.T.tips = null; }); await vanta(300);
  let s = await S(); if(s.modal) { console.log('ruta i museet:', s.modal); await bild('ruta-' + s.modal); await p.evaluate(() => { window.SPEL.T.modal = null; }); }
  await tap(205, 366, 400); await bild('kassan-tommd'); console.log('efter kassan:', await S());
  // bygg ut
  await tap(...nav(2, 4), 300); await bild('bygg-ut'); await tap(189, 109 + 29, 300); await bild('bygg-kopt'); await vanta(1500); await tap(214, 90, 200);
  // butiken: verktyg och skatter
  await tap(...nav(3, 4), 300); await bild('butik-verktyg'); await tap(153, 87, 200); await bild('butik-skatter');
  await tap(190, 115 + 19, 400); console.log('efter testköp spadkorg:', await S()); await p.evaluate(() => { window.SPEL.T.modal = null; });
  // kartan
  await tap(...nav(1, 4), 300); await bild('karta');
  await p.evaluate(() => { window.SPEL.T.modal = null; });
  // menyn och fler spel
  await tap(220, 46, 300); await bild('meny'); await tap(117, 90 + 4 * 32 + 12, 400); await bild('fler-spel'); await p.evaluate(() => { window.SPEL.T.modal = null; });
  // T-rex hel → Röda öknen öppnas
  await p.evaluate(() => { const s = window.SPEL.S(); for(const d of ['skalle', 'armar', 'backen', 'svans']) s.nya.push({ typ: 'ben', djur: 'trex', del: d, sprickor: 0 }); s.vy = 'museum'; window.SPEL.T.modal = null; });
  await tap(60, 451); await vanta(4500); await bild('trex-hel'); s = await S(); console.log('trex hel:', s);
  if(s.modal !== 'hel') fel.push('rutan om hel T-rex och ny plats kom inte: ' + s.modal);
  await tap(164, 312, 1800); s = await S(); if(s.plats !== 'oken' || s.vy !== 'grav') fel.push('Åk dit tog inte spelaren till öknen'); await bild('roda-oknen'); console.log('öknen:', await S());
  await p.evaluate(() => { const s = window.SPEL.S(); s.museum.sal = 'trike'; for(const d of ['skalle', 'horn', 'krage', 'hals', 'revben', 'framben', 'bakben', 'svans']) s.museum.delar.trike[d] = { sprickor: 0 }; s.museum.hela.trike = true; s.vy = 'museum'; });
  await vanta(500); await bild('trike-hel');
  await p.evaluate(() => { const s = window.SPEL.S(); s.museum.sal = 'stego'; for(const d of ['skalle', 'plattor', 'hals', 'revben', 'framben', 'bakben', 'svans', 'taggar']) s.museum.delar.stego[d] = { sprickor: 0 }; s.museum.hela.stego = true; window.SPEL.T.modal = null; window.SPEL.T.nyPlats = null; });
  await vanta(500); await bild('stego-hel');
  await p.evaluate(() => { const s = window.SPEL.S(); s.museum.delar.stego = { skalle: {}, hals: {} }; s.museum.hela.stego = false; });
  await vanta(300); await bild('stego-halv');
  await p.evaluate(() => { const s = window.SPEL.S(); s.platsId = 'trask'; s.gravning.trask = null; window.SPEL.T.modal = null; window.SPEL.T.nyPlats = null; });
  await p.evaluate(() => { const s = window.SPEL.S(); s.oppnade.trask = true; });
  await tap(...nav(1, 4), 300); await bild('karta-alla'); await tap(140, 85 + 2 * 61 + 41, 1700); s = await S(); if(s.plats !== 'trask' || s.vy !== 'grav') fel.push('Gräv här tog inte spelaren till träsket'); await bild('trasket'); console.log('träsket:', await S());
  // Glaciären och Vulkanön: expeditionerna köps på kartan, sedan grävs det i den nya gropen
  await p.evaluate(() => { const s = window.SPEL.S(); window.SPEL.T.modal = null; window.SPEL.T.nyPlats = null; s.guide.klar = true; s.spadar = 300; s.pensel = 3; s.sond = true; s.hacka = { niva: 3, hall: 60 };
    for(const d of window.SPEL.djur().slice(0, 3)) { for(const b of d.delar) s.museum.delar[d.id][b] = { sprickor: 0 }; s.museum.hela[d.id] = true; }
    for(const k of ['ammonit', 'trilobit', 'hajtand', 'agg', 'oros', 'fotspar', 'ormbunke']) s.museum.sma[k] = 1; s.museum.barn = s.museum.snacka = 1; s.mynt = 900e6; s.vy = 'museum'; });
  const plats = async (dj, id, i) => {
    await p.evaluate(() => { window.SPEL.T.modal = null; window.SPEL.T.nyPlats = null; window.SPEL.T.tips = null; window.SPEL.S().vy = 'museum'; });
    await p.evaluate(([id, dj]) => { window.SPEL.T.nyPlats = id; window.SPEL.T.nyDjur = dj; window.SPEL.T.helDjur = 'trex'; window.SPEL.T.modal = 'hel'; }, [id, dj]); await vanta(300); await bild('hittad-' + dj);
    await tap(164, 312, 300); if((await S()).modal !== 'karta') fel.push('Karta-knappen öppnar inte kartan: ' + dj); await bild('karta-' + dj);
    const fore = (await S()).mynt; await tap(180, 85 + i * 61 + 41, 1700); const nu = await S(); if(nu.plats !== id || nu.vy !== 'grav' || nu.mynt >= fore) fel.push('expeditionen gick inte att köpa: ' + dj + JSON.stringify(nu));
    await bild('grop-' + dj); await tap(...verktyg(3)); await tap(...cell(4, 4), 200); await tap(...verktyg(2)); for(let n = 0; n < 7; n++) await tap(...cell(4, 4), 60); for(let n = 0; n < 3; n++) await tap(...cell(5, 4), 60);
    await p.evaluate(() => { const g = window.SPEL.S().gravning[window.SPEL.S().platsId]; g.celler.forEach(c => { if(c.f >= 0) c.L = []; }); g.fynd.forEach(f => { f.syns = true; }); }); await vanta(300); await bild('fynd-' + dj);
    await p.evaluate(dj => { const s = window.SPEL.S(); s.vy = 'museum'; s.museum.sal = dj; const l = window.SPEL.djur().find(d => d.id === dj).delar; for(const b of l.slice(0, 7)) s.museum.delar[dj][b] = { sprickor: 0 }; s.nya = [{ typ: 'ben', djur: dj, del: l[7], sprickor: 0 }]; window.SPEL.T.tips = null; }, dj); await vanta(300); await bild('nastan-' + dj);
    await tap(60, 451); await vanta(3500); await bild('hel-' + dj); await p.evaluate(() => { window.SPEL.T.modal = null; window.SPEL.T.nyPlats = null; window.SPEL.T.tips = null; }); await vanta(300); await bild('sal-' + dj);
  };
  await plats('mammut', 'glaciar', 3); await p.evaluate(() => { const s = window.SPEL.S().museum.sma; for(const k of ['slanda', 'kotte', 'isblomma', 'isfisk', 'stenyxa']) s[k] = 1; });
  await plats('sabel', 'glaciar', 3); await plats('anky', 'vulkan', 4); await plats('spino', 'vulkan', 4);
  await p.evaluate(() => { window.SPEL.S().mynt = 45e6; window.SPEL.T.modal = 'samling'; }); await vanta(200); await bild('samlingen');
  await p.evaluate(() => { const s = window.SPEL.S(); s.museum.utbygg = { skyltar: 33, kassa: 30, guide: 8, souvenir: 14 }; window.SPEL.T.modal = 'bygg'; }); await vanta(200); await bild('bygg-sent');
  await p.evaluate(() => { window.SPEL.T.modal = null; }); await tap(...nav(3, 4), 300); await tap(60, 87, 200); await bild('butik-sen'); await tap(153, 87, 200); await bild('skatter-sena'); await p.evaluate(() => { window.SPEL.T.modal = null; });
  // slut på spadar
  await p.evaluate(() => { window.SPEL.S().vy = 'grav'; window.SPEL.S().spadar = 0; window.SPEL.S().verktyg = 'spade'; window.SPEL.T.modal = null; }); await tap(...cell(0, 0), 400); await bild('slut-pa-spadar');
  // dagens fynd och erbjudandet
  await p.evaluate(() => { const s = window.SPEL.S(), T = window.SPEL.T; T.modal = 'gava'; T.dagGava = { dag: 3, spadar: 25, mynt: 60 }; s.dag.svit = 3; }); await vanta(200); await bild('dagens-fynd');
  await p.evaluate(() => { window.SPEL.T.modal = 'erbj'; }); await vanta(200); await bild('startpaket');
  await p.evaluate(() => { const T = window.SPEL.T, S = window.SPEL.S(); T.modal = 'borta'; T.borta = { mynt: 1240, spad: 22 }; S.vy = 'museum'; }); await vanta(200); await bild('valkommen-tillbaka');
  const fore = await p.evaluate(() => window.SPEL.S().mynt); await p.evaluate(() => { window.SPEL.S().museum.kassa = 1240; }); await tap(117, 295, 200); s = await S(); if(s.mynt < fore + 1240 || s.modal === 'borta') fel.push('Hämta mynten gav inte mynten');
  await p.evaluate(() => { window.SPEL.T.nyGrop = 'trask'; window.SPEL.T.modal = 'nygrop'; }); await vanta(200); await bild('borja-om'); await tap(165, 250, 1700); s = await S(); if(s.plats !== 'trask' || s.vy !== 'grav') fel.push('Ny utgrävning efter frågan gick inte');
  // i dag: uppdragen räknas, lönen ger spadar och en bit, helgens utställning och guldskylten
  await p.evaluate(() => { const s = window.SPEL.S(), T = window.SPEL.T; T.modal = null; T.dagGava = null; T.nyPlats = null; s.vy = 'museum'; T.resa = null; window.SPEL.dag(); s.idag.lista.forEach(u => { u.n = 99; }); s.idag.hamtat = false; s.affisch = 5; s.helg = null; }); await tap(219, 92, 300); await bild('i-dag');
  let i0 = await p.evaluate(() => window.SPEL.S().spadar); await tap(145, 215, 300); let i1 = await p.evaluate(() => { const s = window.SPEL.S(); return { m: window.SPEL.T.modal, sp: s.spadar, a: s.affisch, h: s.idag.hamtat }; });
  if(i1.m !== 'idag' || i1.sp !== i0 + 10 || i1.a !== 6 || !i1.h) fel.push('dagens lön: ' + JSON.stringify(i1)); await bild('i-dag-hamtat'); await tap(145, 215, 100); if((await p.evaluate(() => window.SPEL.S().affisch)) !== 6) fel.push('lönen gick att hämta två gånger');
  await p.evaluate(() => { const s = window.SPEL.S(); window.SPEL.T.modal = null; s.museum.delar.trex.kake = { sprickor: 2 }; delete s.museum.guld.trex; s.nya = [{ typ: 'ben', djur: 'trex', del: 'kake', sprickor: 0 }]; s.museum.sal = 'trex'; }); await tap(60, 451, 1500); await bild('guldskylt');
  if(!(await p.evaluate(() => { const s = window.SPEL.S(); return s.museum.guld.trex && s.museum.delar.trex.kake.sprickor === 0; }))) fel.push('det spruckna benet byttes inte eller guldskylten kom inte');
  console.log('fel i konsolen:', fel.length ? fel : 'inga');
  setTimeout(() => process.exit(fel.length ? 1 : 0), 3000); await b.close(); process.exit(fel.length ? 1 : 0);
});
