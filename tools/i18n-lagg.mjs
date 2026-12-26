// Lägger in nya översättningar och tar bort det som inte används längre: node tools/i18n-lagg.mjs <fil.json>
// fil.json = { "English": ["de", "fr", "es", "it", "pt", "nl", "da", "nb", "fi", "pl", "tr", "id", "ms"] }. Kör tools/texter.mjs först.
import fs from 'fs';
const ORD = ['de', 'fr', 'es', 'it', 'pt', 'nl', 'da', 'nb', 'fi', 'pl', 'tr', 'id', 'ms'];
const EN = JSON.parse(fs.readFileSync('tools/texter.json', 'utf8')), NY = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
for (const [k, v] of Object.entries(NY)) { if (!(k in EN)) console.log('finns inte i spelet:', k); if (v.length !== ORD.length) throw new Error('fel antal språk: ' + k); }
for (const [i, id] of ORD.entries()) {
  const f = `spel/js/i18n/${id}.js`, D = (await import('../' + f)).default, ut = {};
  for (const k of Object.keys(EN)) { const t = NY[k]?.[i] ?? D[k]; if (t != null) ut[k] = t; }
  fs.writeFileSync(f, 'export default ' + JSON.stringify(ut, null, 2) + ';\n');
}
console.log('klart');
