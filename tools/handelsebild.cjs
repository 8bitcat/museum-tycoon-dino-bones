// Händelsen «Havsbotten är öppen» i App Store: app/store/event/havet/kort.jpg (1920×1080, 320×180 bildpunkter ×6) och
// sida.jpg (1080×1920, 270×480 ×4), ritade ur spelets egna landskap och skelett. Ingen text i bilden.  node tools/handelsebild.cjs
const fs = require('fs'), path = require('path'), http = require('http'), { execFileSync } = require('child_process');
const { chromium } = require('D:/Qisy/QISYFrontend/QISYFrontend-1/node_modules/playwright');
const ROT = path.resolve(__dirname, '../spel'), UT = path.resolve(__dirname, '../app/store/event/havet'); fs.mkdirSync(UT, { recursive: true });
const srv = http.createServer((q, s) => { const u = decodeURIComponent(q.url.split('?')[0]); if(u === '/prov.html'){ s.writeHead(200, { 'Content-Type': 'text/html' }); return s.end('<!doctype html><meta charset=utf-8><script src="js/kit.js"></script><body>'); }
  const f = path.join(ROT, u); if(!f.startsWith(ROT) || !fs.existsSync(f)){ s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': f.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' }); s.end(fs.readFileSync(f)); }).listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch({ channel: 'msedge' }), p = await b.newPage(); p.on('pageerror', e => console.log('FEL', String(e.stack).slice(0, 500))); await p.goto(`http://127.0.0.1:${srv.address().port}/prov.html`);
  const ut = await p.evaluate(async () => {
    const D = await import('/js/djur.js'), L = await import('/js/landskap.js'), G = await import('/js/grafik.js'), { ramp } = await import('/js/form.js'), { A, tone, vn, fbm } = G;
    const duk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return x; };
    const bygg = id => { const B = D.skelett(id), c = duk(D.SAL_W, D.SAL_H); for(const [, fn] of D.DJUR_AV[id].ordning) c.drawImage(B.ben[fn], 0, 0); const d = c.getImageData(0, 0, D.SAL_W, D.SAL_H).data; let x0 = 999, y0 = 999, x1 = 0, y1 = 0; for(let y = 0; y < D.SAL_H; y++) for(let x = 0; x < D.SAL_W; x++) if(d[(y * D.SAL_W + x) * 4 + 3] > 60){ x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return { im: c.canvas, x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1 }; };
    const SAND = ramp(0xd8b878, 6, { cool: 30 }), BLA = ramp(0x3c7890, 6, { cool: 230 }), DJUP = ramp(0x1c3a54, 6, { cool: 240 });
    // horisont: raden där landskapet slutar. halor: [cx, cy, rx, ry]
    const scen = (w, h, horisont, landX, landY, halor, djur, ruth) => { const c = duk(w, h), v = L.levande('havet'); c.drawImage(v.him, landX, landY); for(const m of v.moln) c.drawImage(m.im, landX + L.E + m.x, landY + L.U + m.y); c.drawImage(v.fram, landX, landY + L.U);
      const P = A.Pix(w, h), hal = (x, y) => Math.min(...halor.map(([cx, cy, rx, ry]) => Math.hypot((x - cx) / rx, (y - cy) / ry))) + (vn(x, y, 9, 3) - 0.5) * 0.12;
      for(let x = 0; x < w; x++){ const t = horisont + Math.round(Math.sin(x * 0.05) * 2 + vn(x, 1, 9, 4) * 3); for(let y = t; y < h; y++){ const d = y - t, e = hal(x, y); let R = d < 14 ? SAND : BLA, l = (d < 14 ? 0.2 : 0.05 - d * 0.0012) + (fbm(x, y * 1.5, 5) - 0.5) * 0.5; if(d === 0) l = 0.8; if(d === 14) l = -0.6; if(d === 15) l += 0.2;
        if(e < 1){ R = DJUP; l = e > 0.96 ? 0.9 : e > 0.91 ? -0.8 : -0.35 + (vn(x, y, 8, 8) - 0.5) * 0.2; } P.px(x, y, tone(R, l)); } }
      c.drawImage(P.canvas(), 0, 0);
      for(const [id, cx, cy] of djur){ const s = bygg(id); c.drawImage(s.im, s.x0, s.y0, s.w, s.h, Math.round(cx - s.w / 2), Math.round(cy - s.h / 2), s.w, s.h); }
      for(const [im, x, y] of ruth) c.drawImage(im, x, y);
      return c; };
    const S = (await import('/js/smafynd.js')).SMAFYND, sma = (k, x, y) => [S[k].im, x, y], RU = G.RUTH ? G.RUTH('upp') : null; void RU;
    const kort = scen(320, 180, 62, -4, -190, [[160, 122, 118, 50]], [['mosa', 160, 122]], [sma('sjostjarna', 14, 96), sma('krabba', 286, 140), sma('sjolilja', 20, 146)]);
    const sida = scen(270, 480, 206, -30, -60, [[135, 286, 118, 54], [135, 410, 116, 60]], [['mosa', 135, 286], ['plesio', 135, 412]], [sma('sjostjarna', 8, 344), sma('krabba', 240, 346), sma('sjolilja', 8, 446)]);
    const stor = (c, k) => { const x = duk(c.canvas.width * k, c.canvas.height * k); x.drawImage(c.canvas, 0, 0, x.canvas.width, x.canvas.height); return x.canvas.toDataURL(); };
    return { kort: stor(kort, 6), sida: stor(sida, 4) };
  });
  for(const [k, d] of Object.entries(ut)){ const f = path.join(UT, k + '.png'); fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); execFileSync('python', ['-c', "from PIL import Image\nimport sys\nImage.open(sys.argv[1]).convert('RGB').save(sys.argv[2], quality=95, subsampling=0)", f, path.join(UT, k + '.jpg')]); fs.rmSync(f); }
  console.log('✓ app/store/event/havet'); await b.close(); process.exit(0);
});
