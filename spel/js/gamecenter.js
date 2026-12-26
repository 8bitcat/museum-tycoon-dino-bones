// Game Center i iPhone-appen: en topplista för stjärnor och prestationer för skeletten, platserna, samlingen, guldskyltarna
// och parken. Den nativa delen är pluginen app/plugins/museum-gamecenter. Id:na är samma som i app/gamecenter.json, som
// tools/asc-gamecenter.mjs skapar i App Store Connect ur. (Kopierad från School Tycoon 2026-12-26.)
// Allt är tyst på webben, i äldre appar utan pluginen, utloggad och utan nät. Inget här kastar eller håller upp spelet.
const PFX = 'io.eightbitcat.museumtycoondinobones.', KEY = 'dinobones.gc', TID = 8000;
const plug = () => { try { if(window.__gcTest) return window.__gcTest; const C = window.Capacitor; return C?.isNativePlatform?.() ? C.Plugins?.GameCenter || null : null; } catch { return null; } };
const med = (fn, ms, reserv) => new Promise(res => { let klar = false; const ut = v => { if(!klar){ klar = true; clearTimeout(t); res(v); } }, t = setTimeout(() => ut(reserv), ms);
  try { Promise.resolve(fn()).then(ut, () => ut(reserv)); } catch { ut(reserv); } });
const las = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; } };
let inne = false, namn = '', lofte = null, lyssnar = false, senast = null, tommer = false;
export const gcFinns = () => !!plug();
function lage(s){ inne = !!s?.authenticated; namn = inne ? String(s.displayName || '?').toLowerCase() : ''; if(inne) skicka(); }
export function gcStart(){
  const P = plug(); if(!P?.login) return Promise.resolve(null);
  if(!lyssnar && P.addListener){ lyssnar = true; try { Promise.resolve(P.addListener('authChanged', lage)).catch(() => {}); } catch { /* ok */ } }
  return lofte ||= med(() => P.login(), TID, null).then(s => { if(s) lage(s); else lofte = null; return s; });
}
// läget nu: { stjarnor, ach: { 'djur.trex': 0–100, … } }. Bara det som har ökat sedan sist skickas, per Game Center-spelare.
export function gcLage(l){ senast = l; if(inne) skicka(); }
async function skicka(){
  const P = plug(); if(tommer || !P || !inne || !senast) return; tommer = true; const l0 = senast;
  try {
    const vem = namn, l = senast, s = las(), har = (s[vem] ||= { st: 0, ach: {} }), spara = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ok */ } };
    if(l.stjarnor > har.st){ const r = await med(() => P.submitScore({ leaderboardId: PFX + 'stjarnor', value: l.stjarnor }), TID, null); if(!r?.ok) return; har.st = l.stjarnor; spara(); }
    for(const [k, p] of Object.entries(l.ach)){ if(p <= (har.ach[k] || 0)) continue; const r = await med(() => P.reportAchievement({ achievementId: PFX + k, percent: p }), TID, null); if(!r?.ok) return; har.ach[k] = p; spara(); }
  } finally { tommer = false; } if(senast !== l0) skicka();
}
export async function gcVisa(){
  const P = plug(); if(!P?.show) return false;
  if(!inne) await med(() => gcStart(), 2500, null);
  const r = await med(() => P.show({ kind: 'dashboard' }), 4000, null); return !!r?.shown;
}
