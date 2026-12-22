// Före- och efterbilder till omritningen: node tools/omritning/scener.cjs fore|efter [scen,scen] [sv|de]
// → tools/out/omritning/<scen>-<fore|efter>.png (390×844 i 3×). Scenerna är bestämda (fast slump) och tas fyra i taget.
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('D:/Qisy/QISYFrontend/QISYFrontend-1/node_modules/playwright');
const ROT = path.resolve(__dirname, '..', '..', 'spel'), UT = path.resolve(__dirname, '..', 'out', 'omritning');
const NAMN = process.argv[2] || 'efter', VAL = process.argv[3] && process.argv[3] !== 'alla' ? process.argv[3].split(',') : null, LANG = process.argv[4] || 'sv';
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.json': 'application/json', '.m4a': 'audio/mp4' };
setTimeout(() => { console.error('tidsgräns'); process.exit(2); }, 120000).unref();
const HEL = { trex: ['skalle', 'kake', 'hals', 'revben', 'armar', 'backen', 'ben', 'svans'], trike: ['skalle', 'horn', 'krage', 'hals', 'revben', 'framben', 'bakben', 'svans'], stego: ['skalle', 'plattor', 'hals', 'revben', 'framben', 'bakben', 'svans', 'taggar'] };
const falt = (pl, v, antal = 2) => ({ falt: pl, verktyg: v, antal }), sal = (dj, n, besok = 5) => ({ sal: dj, delar: HEL[dj].slice(0, n), besok }), ruta = (m, extra = {}) => ({ ...sal('trex', 8, 4), modal: m, ...extra });
const SCENER = {
  'start': { orord: true }, 'klippkusten': falt('kust', 'pensel', 3), 'roda-oknen': falt('oken', 'hacka', 3), 'trasket': falt('trask', 'spade', 3),
  'trex-salen': sal('trex', 8, 6), 'trike-salen': sal('trike', 8), 'stego-salen': sal('stego', 8, 6), 'trex-halv': sal('trex', 3, 3), 'stego-halv': sal('stego', 4, 3), 'tom-sal': sal('trike', 0, 1),
  'karta': ruta('karta'), 'butik-verktyg': ruta('butik', { flik: 'verktyg' }), 'butik-skatter': ruta('butik', { flik: 'app' }), 'bygg-ut': ruta('bygg'), 'meny': ruta('meny'), 'fler-spel': ruta('fler'),
  'dagens-fynd': ruta('gava'), 'startpaket': ruta('erbj'), 'slut-pa-spadar': { ...falt('kust', 'spade', 2), modal: 'slut' }, 'skelett-klart': ruta('hel'), 'ny-plats': ruta('oppnad'), 'notisfragan': ruta('notis'),
};
const srv = http.createServer((q, s) => { const f = path.join(ROT, decodeURIComponent(q.url.split('?')[0])); if(!f.startsWith(ROT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); }).listen(0, '127.0.0.1', async () => {
  fs.mkdirSync(UT, { recursive: true });
  const b = await chromium.launch({ channel: 'msedge' }), fel = [], ko = Object.entries(SCENER).filter(([n]) => !VAL || VAL.includes(n));
  const ta = async ([namn, sc]) => {
    const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 })).newPage();
    p.on('pageerror', e => fel.push(namn + ': ' + e)); await p.route(u => u.hostname !== '127.0.0.1', r => r.abort());
    await p.addInitScript(() => { let a = 12345; Math.random = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; });
    await p.goto(`http://127.0.0.1:${srv.address().port}/index.html?lang=${LANG}&testkop=1&testnotis=1`);
    await p.waitForFunction(() => window.SPEL, null, { timeout: 60000 });
    if(!sc.orord) await p.evaluate(sc => { const s = window.SPEL.S(), T = window.SPEL.T, d = new Date(), idag = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      s.guide = { steg: 99, klar: true }; s.dag.senast = idag; s.dag.svit = 4; s.dag.i = 4; s.sett.notisFragad = 1; s.mynt = 1480; s.spadar = 32; s.spadT = Date.now(); s.hacka = { niva: 1, hall: 7 }; s.pensel = 2; s.sond = true;
      s.kop.erbj = { t: Date.now() }; s.museum.utbygg = { skyltar: 3, kassa: 1, guide: 2, souvenir: 1 }; s.museum.kassa = 186; s.museum.barn = 2; s.museum.snacka = 1;
      const dd = window.SPEL.DELAR; void dd; for(const pl of ['kust', 'oken', 'trask']) s.oppnade[pl] = true;
      const fyll = (dj, l) => { s.museum.delar[dj] = {}; for(const x of l) s.museum.delar[dj][x] = { sprickor: 0 }; s.museum.hela[dj] = l.length === 8; };
      fyll('trex', ['skalle', 'kake', 'hals', 'revben', 'ben', 'svans', 'backen']); fyll('trike', ['skalle', 'horn', 'krage', 'hals', 'revben', 'framben', 'bakben', 'svans']); fyll('stego', ['skalle', 'plattor', 'hals', 'revben']);
      if(sc.falt){ if(sc.falt !== 'kust'){ const D = Date.now; Date.now = () => 1766400000000 + 5e6; window.SPEL.nyPlats(sc.falt); Date.now = D; } s.platsId = sc.falt; s.vy = 'grav'; s.verktyg = sc.verktyg; const g = s.gravning[sc.falt], N = 9, visa = new Set(g.fynd.map((f, i) => i).filter(i => g.fynd[i].typ === 'ben').slice(0, sc.antal));
        g.celler.forEach((c, j) => { const k = j % N, r = Math.floor(j / N); if(c.f >= 0 && visa.has(c.f)){ c.L = []; return; } const nara = [[-1, 0], [1, 0], [0, -1], [0, 1]].some(([dk, dr]) => { const kk = k + dk, rr = r + dr; if(kk < 0 || rr < 0 || kk >= N || rr >= N) return false; const o = g.celler[rr * N + kk]; return o.f >= 0 && visa.has(o.f); }); if(nara && c.L[c.L.length - 1].m !== 'sten') c.L.pop(); });
        for(const i of visa) g.fynd[i].syns = true; s.vaska.push({ typ: 'ben', djur: 'trex', del: 'armar', sprickor: 0 }); }
      if(sc.sal){ s.vy = 'museum'; s.museum.sal = sc.sal; fyll(sc.sal, sc.delar); T.besok = []; for(let i = 0; i < sc.besok; i++){ const x = 44 + i * (124 / Math.max(1, sc.besok - 1)); T.besok.push({ typ: i % 6, x, y: 384 + (i * 7) % 20, mal: x, lage: 'titta', t: 0, tid: 999 }); } }
      T.tips = null; if(sc.modal){ T.flik = sc.flik || T.flik; if(sc.modal === 'gava') T.dagGava = { dag: 4, spadar: 30, mynt: 80 }; if(sc.modal === 'oppnad') T.nyPlats = 'oken'; if(sc.modal === 'hel') T.helDjur = 'trex'; T.modal = sc.modal; } else T.modal = null; }, sc);
    await p.waitForTimeout(500); await p.screenshot({ path: path.join(UT, `${namn}-${NAMN}${LANG === 'sv' ? '' : '-' + LANG}.png`) }); await p.context().close();
  };
  await Promise.all([0, 1, 2, 3].map(async () => { while(ko.length) await ta(ko.shift()); }));
  console.log('bilder klara', fel.length ? fel : 'inga fel'); await b.close(); srv.close(); process.exit(fel.length ? 1 : 0);
});
