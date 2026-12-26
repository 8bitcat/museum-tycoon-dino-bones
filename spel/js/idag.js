// Dagens tre uppdrag, affischerna och helgens utställning. Bara reglerna och texterna: spel.js räknar, delar ut och ritar.
export const UPPDRAG = {
  lager: { mal: 20, text: ['Dig away {0} layers', 'Gräv bort {0} lager'] },
  sten: { mal: 3, text: ['Break {0} rocks', 'Slå sönder {0} stenar'] },
  borsta: { mal: 8, text: ['Brush away {0} layers', 'Borsta bort {0} lager'] },
  fynd: { mal: 3, text: ['Pick up {0} finds', 'Ta upp {0} fynd'] },
  hela: { mal: 2, text: ['Pick up {0} finds without cracks', 'Ta upp {0} fynd utan sprickor'] },
  grop: { mal: 1, text: ['Empty a dig site', 'Töm en grop'] },
  kassa: { mal: 2, text: ['Empty the till {0} times', 'Töm kassan {0} gånger'] },
  bonus: { mal: 4, text: ['Tap {0} coins that visitors drop', 'Ta {0} mynt som besökarna tappar'] },
  pussla: { mal: 3, text: ['Bring {0} finds home to the museum', 'Ta hem {0} fynd till museet'] },
  bygg: { mal: 1, text: ['Upgrade the museum once', 'Bygg ut museet en gång'] },
};
const DEL = [['lager', 'sten', 'borsta'], ['fynd', 'hela', 'grop'], ['kassa', 'bonus', 'pussla', 'bygg']];
// samma dag ger samma uppdrag för alla: ett med verktygen, ett om fynden och ett i museet
export function dagensUppdrag(dag){ const n = Math.round(new Date(dag + 'T12:00') / 864e5); return [DEL[0][n % 3], DEL[1][(n + Math.floor(n / 3)) % 3], DEL[2][n % 4]].map(k => ({ k, n: 0 })); }
export const LON = { spadar: 10, bitar: 6, extra: 5, stampel: 4, stampelSpadar: 25, entre: 1.25 };   // fyra stämplar ger 25 spadar

// Helgen räknas från lördag till söndag och heter som sin lördag. Null på vardagar.
export function helgId(t = Date.now()){ const d = new Date(t), v = d.getDay(); if(v !== 6 && v !== 0) return null; if(v === 0) d.setDate(d.getDate() - 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
export const LEDTRAD = {
  trex: ['Huge jaws and tiny arms', 'Stora käkar och pyttesmå armar'], trike: ['Three horns and a frill of bone', 'Tre horn och en krage av ben'],
  stego: ['Plates on its back and spikes on its tail', 'Plattor på ryggen och taggar på svansen'], mammut: ['Long tusks and a warm coat', 'Långa betar och varm päls'],
  sabel: ['Teeth like daggers', 'Tänder som dolkar'], anky: ['Armour, and a club on its tail', 'Pansar och en klubba på svansen'], spino: ['A tall sail on its back', 'Ett högt segel på ryggen'],
  plesio: ['A neck as long as its body', 'En hals lika lång som kroppen'], mosa: ['King of the sea, with a mouth full of teeth', 'Havets kung med munnen full av tänder'],
  ptera: ['A long crest and wide wings', 'En lång kam och breda vingar'], quetzal: ['As tall as a giraffe, and it could fly', 'Lång som en giraff, och kunde flyga'],
};
// Vad besökarna vill se: bara sådant spelaren redan har. djur = [id], sma = [{ k, plats }]. Null om det inte finns något att visa.
export function onskan(helg, djur, sma, R){
  const n = Math.round(new Date(helg + 'T12:00') / 6048e5), blanda = l => l.map(x => [R(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const vill = djur.length && (n % 2 === 0 || sma.length < 2) ? 'djur' : sma.length ? 'sma' : null; if(!vill) return null;
  if(vill === 'djur'){ const l = blanda(djur); return { id: helg, typ: 'djur', mal: l[0], val: blanda(l.slice(0, 3)), fel: [], stallt: false }; }
  const l = blanda(sma), mal = l[0], andra = l.filter(x => x.plats !== mal.plats); return { id: helg, typ: 'sma', mal: mal.k, plats: mal.plats, val: blanda([mal, ...andra.slice(0, 2)]).map(x => x.k), fel: [], stallt: false };
}
