// Siffrorna som styr hur länge innehållet räcker (balansrundan 2026-12-23). Mäts med balansagenten:
// node agent.mjs museumtycoondinobones. Målet: något nytt varje dag i två veckor och allt klart tidigast dag 21 med 20 min om dagen.

// Djuren i tur och ordning. krav = stjärnor, pris = expeditionen i mynt (0 = öppnas av sig själv när stjärnorna räcker).
export const STEG = {
  trex: { krav: 0, pris: 0 }, trike: { krav: 6, pris: 0 }, stego: { krav: 12, pris: 0 },
  mammut: { krav: 22, pris: 3e6 }, sabel: { krav: 32, pris: 10e6 }, anky: { krav: 40, pris: 20e6 }, spino: { krav: 49, pris: 30e6 },
  // de fjärran platserna: 30 dagar till för den som är klar med de fem första (balansplanen i BESLUT.md, 2026-12-26)
  plesio: { krav: 57, pris: 60e6 }, mosa: { krav: 63, pris: 900e6 }, ptera: { krav: 70, pris: 2.4e9 }, quetzal: { krav: 78, pris: 3.1e9 },
};
// ben = nya ben per grop, djup = lager över fynden (0 = platsens gamla regel), svar = hur svår första gropen är
export const GROP = {
  kust: { ben: 3, djup: 0, svar: 0 }, oken: { ben: 1, djup: 0, svar: 2 }, trask: { ben: 1, djup: 6, svar: 4 },
  glaciar: { ben: 1, djup: 9, svar: 6 }, vulkan: { ben: 1, djup: 14, svar: 7 },
  havet: { ben: 1, djup: 16, svar: 8 }, moln: { ben: 1, djup: 18, svar: 8 },
};
export const SMA_CHANS = 0.4;                             // en ny sort i gropen. Varannan grop har alltid en, så länge någon saknas

// Utbyggnaden: de första nivåerna har sina gamla priser, sedan växer priset med samma faktor för varje nivå.
export const NIVAER = {
  skyltar: { pris: [80, 200, 500, 1200, 3000], x: 1.3, max: 50 },
  kassa: { pris: [60, 250, 800, 2400], x: 1.45, max: 30 },
  guide: { pris: [150, 450, 1300, 3500], x: 1.3, max: 50 },
  souvenir: { pris: [300, 1000, 3000], x: 1.9, max: 15 },
};
export function byggPris(k, n){
  const U = NIVAER[k]; if(n >= U.max) return null; if(n < U.pris.length) return U.pris[n];
  const p = U.pris[U.pris.length - 1] * Math.pow(U.x, n - U.pris.length + 1), d = Math.pow(10, Math.max(0, Math.floor(Math.log10(p)) - 1)); return Math.round(p / d) * d;
}
export const kassaSek = n => 90 + 15 * n;                 // kassan rymmer minst så många sekunders inkomst
// Spadknippet: de första varje dag kostar 20, sedan sex gånger så mycket för varje. Nollställs nästa dag.
export const korgPris = n => 20 * Math.pow(6, Math.min(18, Math.max(0, n - 4)));
// Mynten i köpen är minst det som alltid stått, men aldrig mindre än så här många minuters inkomst.
export const KISTA = { myntkista: [6000, 20], expedition: [10000, 30], bonevale: [20000, 60] };
export const DUBBLETT_SEK = 6;                            // en dubblett säljs för minst så många sekunders inkomst
// Museiparken: sex saker att bygga utanför museet när man har fått stjärnorna. Var och en ger tio procent fler besökare.
export const PARK = { krav: 57, lockar: 0.1, pris: { fontan: 300e6, rutschkana: 420e6, kafe: 520e6, vaxthus: 1.3e9, tag: 1.9e9, ballong: 2.8e9 } };
export const VERKTYG = { titan: 500e3, djupsond: 60e6 };
