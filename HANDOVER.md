# Överlämning – Museum Tycoon: Dino Bones (2026-12-23 14:25)

## Läget 26 december 2026 (gäller före äldre text nedan)

- Rapportens förslag är byggda. Självuppdatering 1.6.0 är live.
- App Store: 1.1 är ute. **1.6 bygge 4 väntar på granskning** (`d96802ad`), med Game Center i samma inskick. Händelsen om Havsbotten väntar i ett eget inskick (`cae7aaaa`).
- Medan 1.6 granskas: ingen självuppdatering. Nya ändringar byggs till TestFlight som 1.6 bygge 5.
- **När 1.6 är ute (READY_FOR_SALE):** starta ikontestet (p6) med `node asc/asc-ppo.mjs skapa`, `skicka` och, när det är godkänt, `starta`. Markera s6, p5 och p6 med framsteg.mjs `--klar`.
- **Väntar på Carls ja:** musik och ljud (p7). Slå inte på AI-ljudet innan dess.
- Balansagentens adapter och kopia för spelet är ändrade men inte committade i `C:\GamesProjects\balansagenten`.

## Balansrundan 2026-12-23
- **Väntar hos Apple:** 1.1 bygge 3 (inskickad 23 dec). Självuppdateringen 1.2.0 går ut först när 1.1 är godkänd. `tools/slapp.mjs` stoppar annars.
- **Klart att släppas:** grenen `balans` med Glaciären, Vulkanön, fyra nya djur och samlingen. Den bygger på master 2f28ed8.
- **Släpp:** slå ihop `balans` med master i spelets mapp (`git merge --ff-only balans`) och kör `node tools/slapp.mjs 1.2.0 "Glaciären och Vulkanön är öppna"`. `slapp-gren.mjs` i balansagenten fungerar inte här, eftersom den inte hittar `spel/js/config.js`.
- **Med nästa appversion:** App Store-texterna på 15 språk säger att Glaciären och Vulkanön «kommer» (`app/appstore*.md`). Ändra till att de finns. Köptexterna nämner fasta mynt, vilket är det minsta köpen ger.
- **Tempot:** ändra bara i `spel/js/balans.js` och mät med `node agent.mjs museumtycoondinobones --fron 3 --samtidigt 2` i `C:\GamesProjects\balansagenten`.
- **Prov:** `node spel/testa.cjs [--lang de]` spelar nu också igenom de nya platserna, djuren och samlingen.


## Läget nu
- **App Store:** 1.0 är ute (godkänd 22 dec). 1.1 bygge 3 är inskickad till App Review 23 dec (inskick `aeffa4eb-dd66-427b-a06d-30ee5ec8fd1c`, AFTER_APPROVAL) med ny appikon, 210 nya bilder och Nyheter på 15 språk. Köpen och priserna är orörda.
- **Självuppdateringen 1.0.1** är ute sedan 23 dec 09:01: den omritade grafiken, utan AI-ljud. Kontrollerad på webben.
- **TestFlight:** 1.1 (3) är IN_BETA_TESTING, och Carl är INSTALLED.
- **AI-ljudet väntar på Carl.** Se «Öppet».
- App Store-bilderna byts när 1.1 går ut. Siffrorna före och efter det datumet går inte att jämföra rakt av.

## Nästa steg
- **1.1 godkänd:**
  1. `node asc/asc-app.mjs laget` ska visa 1.1 READY_FOR_SALE.
  2. Kör klart.mjs `--typ slappt`.
  3. Gör bonusen enligt grundreglerna 11–15: In-App Event, Game Center och PPO. Spelet har inget Game Center än, så det finns inga gamla bilder att byta.
- **1.1 avslagen:** se «När tornet väcker mig».
- **Nästa självuppdatering** måste vara högre än 1.1.0 (`spel/js/config.js`): `node tools/slapp.mjs 1.1.1 "…"`. Den stoppas så länge en version ligger i granskning.
- **Apples timkvot** delas av alla spel. Vid 429: vänta till nästa timme. `laget` gör två anrop, `koll` ett hundratal.

## Klart
- **Spelet 1.0 (commit 1909297 m.fl.):**
  - tre djur och platser: Klippkusten/T-rex, Röda öknen/Triceratops, Träsket/Stegosaurus
  - guide i 6 steg, Dagens fynd, Bygg ut och sex köp
  - lokala notiser och push från servern (museum.8bitcat.io), betygsfråga, Fler spel, dela och anonym statistik
  - 15 språk (7ebfb2a)
  - musik och effekter från den lokala AI:n (ef403c3)
  - ikon och startbild ritade i kod (fde2697)
- **App Store Connect:**
  - texterna på 15 språk (ef11b91, 0595f10)
  - 7 skärmbilder per språk i 6,9 och 6,5 tum
  - köpen med granskningsbild och priser 0,99–24,99 $
  - App Privacy, åldersgräns 4+, alla länder utom Kina
- **Bygge 1:** VALID och inskickskollen gav 0 fel. Carl är INSTALLED i TestFlight (gruppen Intern).
- **Avbockat före inskick:** APPLE-FEL.md och grundreglerna 0–10. Likhetskollen gav högst 21 % (gränsen är 30 %), och inga prisord finns i undertitlar, reklamtexter, nyckelord eller köpnamn.

## När tornet väcker mig (Apples läge ändras)
- **Godkänd:**
  - Kör `node asc/asc-app.mjs koll` och kontrollera att 1.0 står som READY_FOR_SALE.
  - Kör klart.mjs `--typ slappt`.
  - Gör sedan bonusen enligt grundreglerna 11–15: In-App Event, Game Center och PPO.
- **Avslag:**
  - Läs mejlet och rätta det som går att rätta.
  - Har avslaget regeln 4.3: svara inte och skicka inte in igen förrän Carl har sett en plan.
  - Skicka annars om med `node asc/asc-app.mjs skicka`, som markerar avslaget som åtgärdat.

## Öppet (inte stopp)
- **AI-ljudet väntar på Carl (23 dec).** 2 låtar och 16 effekter är avstängda från 1.0.1 och 1.1, och syntljuden används. Inget godkännande finns nedskrivet. Ljudet har redan gått ut till spelarna i 1.0 (bygge 1).
  - Filerna ligger kvar i `spel/audio/`. `manifest.json` listar det godkända (tomt nu) och `manifest-vantar.json` det som väntar. `app/build.mjs` tar bara med det som står i `manifest.json`.
  - När Carl har godkänt ett ljud: flytta raden till `manifest.json` och släpp en ny självuppdatering. Musikknappen i menyn kommer då tillbaka av sig själv.
- Effekten `hacka` är 0,08 s lång. Gör om den med `tools/ljud` (se README där) om den låter tunn.
- Kompislistan har inget gränssnitt i 1.0 (servern stöder den). Den kan komma i 1.1.
- Självuppdateringen är förberedd (`app/paket.mjs` och `tools/slapp.mjs`), se «Omritningen 2026-12-22».

## Bevis
- Genomspelning: `node spel/testa.cjs [--lang de]` gav inga konsolfel på sv och de.
- Skärmbilderna: `node tools/storebilder.cjs`. App Store-texterna: `app/appstore*.md`. Köpen: `asc/asc-iap.mjs` och `app/iap-*.json`.
- Besluten står i BESLUT.md under 2026-12-21.

## Omritningen 2026-12-22
- Klar och ihopslagen till master (grenen `omritning`), och pushad till GitHub. Bygge 2 av 1.0 är VALID och IN_BETA_TESTING, och Carl är INSTALLED.
- 1.0.1 (självuppdatering) och inskicket av 1.1 är gjorda 23 dec. Spärren mot släpp medan något ligger i granskning finns i `tools/slapp.mjs`.
- Prova ett paket utan att publicera: `node app/paket.mjs --prova X.Y.Z`.
- Bilder: `bash tools/omritning/kor.sh [språk]`. Tornsidan: `python tools/omritning/sida.py "<läge>"`. Före-bilderna finns bara i `tools/out/` (utanför git) och på tornsidan.
- Grafikens moduler: `bas.js`, `ikoner.js`, `figurer.js`, `landskap.js`, `mark.js`, `sal.js`, `djur.js`. `grafik.js` samlar dem.
