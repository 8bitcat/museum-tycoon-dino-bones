// Ritar Game Centers prestationsbilder ur spelets egen grafik: app/store/gamecenter/<bild>.png (1024×1024, RGB utan alfa).
// 256 bildpunkter ×4. Game Center visar bilden i en cirkel, så allt viktigt ligger innanför guldringen.   node tools/gcbilder.cjs
const fs = require('fs'), path = require('path'), http = require('http'); const { execFileSync } = require('child_process');
const { chromium } = require('D:/Qisy/QISYFrontend/QISYFrontend-1/node_modules/playwright');
const ROT = path.resolve(__dirname, '../spel'), UT = path.resolve(__dirname, '../app/store/gamecenter'); fs.mkdirSync(UT, { recursive: true });
const srv = http.createServer((q, s) => { const u = decodeURIComponent(q.url.split('?')[0]); if(u === '/prov.html'){ s.writeHead(200, { 'Content-Type': 'text/html' }); return s.end('<!doctype html><meta charset=utf-8><script src="js/kit.js"></script><body>'); }
  const f = path.join(ROT, u); if(!f.startsWith(ROT) || !fs.existsSync(f)){ s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': f.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' }); s.end(fs.readFileSync(f)); }).listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch({ channel: 'msedge' }), p = await b.newPage(); p.on('pageerror', e => console.log('FEL', String(e.stack).slice(0, 500)));
  await p.goto(`http://127.0.0.1:${srv.address().port}/prov.html`);
  const ut = await p.evaluate(async () => {
    const D = await import('/js/djur.js'), S = await import('/js/sal.js'), M = await import('/js/smafynd.js'), P = await import('/js/park.js'), out = {};
    const duk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return x; };
    // mörk museibotten i platsens färg, strålkastare i steg och en guldring
    const TON = { kust: [70, 110, 150], oken: [160, 92, 56], trask: [70, 104, 70], glaciar: [92, 130, 170], vulkan: [130, 58, 62], havet: [44, 104, 130], moln: [120, 116, 176] };
    const bas = (t) => { const c = duk(256, 256), I = c.createImageData(256, 256);
      for(let y = 0; y < 256; y++) for(let x = 0; x < 256; x++){ const r = Math.hypot(x - 127.5, y - 127.5), i = (y * 256 + x) * 4; let f;
        const lj = Math.hypot((x - 120) / 1.25, y - 96); f = lj < 46 ? 1.22 : lj < 78 ? 1 : lj < 112 ? 0.8 : 0.62; if(y > 194) f *= 0.72; if(y === 194) f *= 1.35;
        let q = t.map(v => v * f);
        if(r > 119){ const sida = (127.5 - x) + (127.5 - y); q = r > 125 ? [58, 34, 26] : r < 120 ? [96, 58, 24] : sida > 90 ? [255, 236, 150] : sida > -40 ? [240, 190, 72] : [186, 124, 42]; }
        if(r > 127) q = [58, 34, 26];
        I.data.set([...q.map(v => Math.max(0, Math.min(255, Math.round(v)))), 255], i); }
      c.putImageData(I, 0, 0); return c; };
    const skugga = (c, x, y, rx, ry) => { c.fillStyle = 'rgba(30,16,24,.35)'; for(let j = -ry; j <= ry; j++){ const w = Math.round(rx * Math.sqrt(1 - j * j / (ry * ry + 0.01))); c.fillRect(x - w, y + j, w * 2, 1); } };
    const trim = cv => { const x = cv.getContext('2d'), d = x.getImageData(0, 0, cv.width, cv.height).data; let a = 1e9, b2 = 1e9, e = 0, f = 0; for(let y = 0; y < cv.height; y++) for(let q = 0; q < cv.width; q++) if(d[(y * cv.width + q) * 4 + 3] > 60){ a = Math.min(a, q); b2 = Math.min(b2, y); e = Math.max(e, q); f = Math.max(f, y); } return { x: a, y: b2, w: e - a + 1, h: f - b2 + 1 }; };
    const mitt = (c, cv, cx, cy, sk = 1) => { const t = trim(cv); c.drawImage(cv, t.x, t.y, t.w, t.h, Math.round(cx - t.w * sk / 2), Math.round(cy - t.h * sk / 2), t.w * sk, t.h * sk); };
    const bygg = d => { const B = D.skelett(d.id), c = duk(D.SAL_W, D.SAL_H); for(const [, fn] of d.ordning) c.drawImage(B.ben[fn], 0, 0); return c.canvas; };
    for(const d of D.DJUR){ const c = bas(TON[d.plats]), cv = bygg(d), t = trim(cv); skugga(c, 128, 200, Math.round(t.w / 2) - 6, 5); const y = Math.max(127 - t.h / 2, 0); c.drawImage(cv, t.x, t.y, t.w, t.h, Math.round(128 - t.w / 2), Math.round(Math.min(y + 8, 200 - t.h)), t.w, t.h); out['djur-' + d.id] = c.canvas; }
    { const c = bas([84, 74, 120]), l = M.__alla; void l; out.__sma = null; void c; }
    delete out.__sma;
    return { bilder: Object.fromEntries(Object.entries(out).map(([k, c]) => { const x = duk(1024, 1024); x.drawImage(c, 0, 0, 1024, 1024); return [k, x.canvas.toDataURL()]; })), sma: Object.keys(M), sal: Object.keys(S), park: Object.keys(P) };
  });
  for(const [k, d] of Object.entries(ut.bilder)) fs.writeFileSync(path.join(UT, k + '.png'), Buffer.from(d.split(',')[1], 'base64'));
  console.log(Object.keys(ut.bilder).length, ut.sma, ut.sal, ut.park); await b.close(); process.exit(0);
});
