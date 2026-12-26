// Prov av Game Center med en låtsasplugin: node tools/prov/gamecenter.cjs   (bilder i tools/out/gc-*.png)
const fs = require('fs'), path = require('path'), http = require('http'); const { chromium } = require('D:/Qisy/QISYFrontend/QISYFrontend-1/node_modules/playwright');
const ROT = path.resolve(__dirname, '../../spel'), UT = path.resolve(__dirname, '../out'), TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.json': 'application/json' };
const srv = http.createServer((q, s) => { const f = path.join(ROT, decodeURIComponent(q.url.split('?')[0])); if(!f.startsWith(ROT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); s.end(fs.readFileSync(f)); }).listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch({ channel: 'msedge' }); let fel = 0; const ok = (n, v) => { console.log((v ? '✓ ' : '✗ ') + n); if(!v) fel++; };
  for(const [vp, namn, lang] of [[{ width: 390, height: 844 }, 'std', 'sv'], [{ width: 375, height: 667 }, 'se', 'de']]){
    const p = await b.newPage({ viewport: vp, deviceScaleFactor: 2 }); p.on('pageerror', e => ok('fel i sidan: ' + e, false));
    await p.addInitScript(() => { window.__gc = []; window.__inne = false; const L = []; window.__gcTest = { login: async () => ({ authenticated: window.__inne, displayName: 'prov' }), addListener: async (n, f) => { L.push(f); }, submitScore: async a => { window.__gc.push(['s', a.leaderboardId, a.value]); return { ok: true }; }, reportAchievement: async a => { window.__gc.push(['a', a.achievementId, a.percent]); return { ok: true }; }, show: async a => { window.__gc.push(['v', a.kind]); return { shown: true }; } }; window.__loggaIn = () => { window.__inne = true; L.forEach(f => f({ authenticated: true, displayName: 'prov' })); }; });
    await p.goto(`http://127.0.0.1:${srv.address().port}/index.html?lang=${lang}&testkop=1&testnotis=1`); await p.waitForFunction(() => window.SPEL); await p.waitForTimeout(500);
    ok('inget skickas utloggad', (await p.evaluate(() => window.__gc.length)) === 0);
    await p.evaluate(() => { window.__loggaIn(); }); await p.waitForTimeout(400);
    let g = await p.evaluate(() => window.__gc); ok('nytt spel: bara de öppna platserna', g.length === 1 && g[0][1].endsWith('.platser'));
    // en spelare som har kommit en bit uppdaterar appen: allt skickas i efterhand, en gång
    await p.evaluate(() => { window.SPEL.satt(S => { S.guide.klar = true; S.museum.hela.trex = true; S.museum.sma.ammonit = 1; S.museum.guld.trex = 1; S.museum.park.fontan = 1; }); window.SPEL.T.modal = null; });
    await p.reload(); await p.waitForFunction(() => window.SPEL); await p.waitForTimeout(400); await p.evaluate(() => window.__loggaIn()); await p.waitForTimeout(500);
    g = await p.evaluate(() => window.__gc); console.log(JSON.stringify(g.map(x => [x[1].split('.').slice(3).join('.'), x[2]])));
    ok('stjärnorna skickas', g.some(x => x[0] === 's' && x[2] >= 3)); ok('T-rex 100 %', g.some(x => x[1].endsWith('djur.trex') && x[2] === 100)); ok('inga dubbletter', new Set(g.map(x => x[1])).size === g.length); ok('platserna skickas inte igen', !g.some(x => x[1].endsWith('.platser')));
    await p.evaluate(() => { window.SPEL.T.modal = 'meny'; }); await p.waitForTimeout(300); await p.screenshot({ path: path.join(UT, `gc-meny-${namn}.png`) });
    ok('öppnar Game Center', await p.evaluate(async () => (await (await import('/js/gamecenter.js')).gcVisa()) && window.__gc.some(x => x[0] === 'v')));
    await p.close();
  }
  await b.close(); console.log(fel ? fel + ' fel' : 'allt OK'); process.exit(fel ? 1 : 0);
});
