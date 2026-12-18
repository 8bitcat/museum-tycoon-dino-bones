// Tar exempelbilder av grafikprovet: node prov/ta-bilder.cjs  (startar en egen liten webbserver för modulerna)
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('D:/Qisy/QISYFrontend/QISYFrontend-1/node_modules/playwright');
const ROT = __dirname, UT = path.join(ROT, 'bilder');
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.png': 'image/png' };
setTimeout(() => { console.error('tidsgräns'); process.exit(2); }, 120000);
const srv = http.createServer((q, s) => { const f = path.join(ROT, decodeURIComponent(q.url.split('?')[0])); if(!f.startsWith(ROT) || !fs.existsSync(f)){ s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); }).listen(0, '127.0.0.1', async () => {
  const port = srv.address().port; fs.mkdirSync(UT, { recursive: true });
  const b = await chromium.launch({ channel: 'msedge' }), p = await b.newPage({ viewport: { width: 1800, height: 1000 }, deviceScaleFactor: 3 }), fel = [];
  p.on('pageerror', e => fel.push(String(e))); p.on('console', m => { if(m.type() === 'error' || m.type() === 'warning') fel.push(m.text()); });
  await p.goto(`http://127.0.0.1:${port}/index.html`);
  await p.waitForFunction(() => window.KLAR_PH !== undefined, null, { timeout: 60000 }).catch(() => fel.push('PH blev aldrig klar'));
  await p.evaluate(() => window.KLAR_DG).catch(e => fel.push('DG: ' + e));
  await p.waitForTimeout(300);
  for(const id of ['dg1', 'dg2', 'ph1', 'ph2']) await p.locator('#' + id).screenshot({ path: path.join(UT, id + '.png') });
  await p.screenshot({ path: path.join(UT, 'alla.png'), fullPage: true });
  console.log('fel:', fel.length ? fel : 'inga');
  await b.close(); srv.close(); process.exit(0);
});
