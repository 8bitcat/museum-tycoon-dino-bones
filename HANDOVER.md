# Överlämning – Museum Tycoon: Dino Bones (2026-12-22 16:30)

## Balansrundan 2026-12-23 (gäller före det som står längre ner)
- **Ute:** 1.0 i App Store sedan 22 dec, och 1.0.1 som självuppdatering (`version.json` och paketet svarar 200, kontrollsumman stämmer). Avsnitten nedan skrevs när 1.0 väntade på granskning.
- **Klart att släppas:** grenen `balans` med Glaciären, Vulkanön, fyra nya djur och samlingen. Den bygger på lokala master (1.1, som inte är pushad).
- **Släpp:** slå ihop `balans` med master i spelets mapp (`git merge --ff-only balans`) och kör `node tools/slapp.mjs 1.2.0 "Glaciären och Vulkanön är öppna"`. `slapp-gren.mjs` i balansagenten fungerar inte här, eftersom den inte hittar `spel/js/config.js`.
- **Med nästa appversion:** App Store-texterna på 15 språk säger att Glaciären och Vulkanön «kommer» (`app/appstore*.md`). Ändra till att de finns. Köptexterna nämner fasta mynt, vilket är det minsta köpen ger.
- **Tempot:** ändra bara i `spel/js/balans.js` och mät med `node agent.mjs museumtycoondinobones --fron 3 --samtidigt 2` i `C:\GamesProjects\balansagenten`.
- **Prov:** `node spel/testa.cjs [--lang de]` spelar nu också igenom de nya platserna, djuren och samlingen.


## Läget nu
- **App Store:** 1.0 med bygge 1 och sex köp väntade på granskning när tornet läste av kl. 15:49 (inskick `75ec6915-0d34-48c9-b76b-356bb32aca70`, AFTER_APPROVAL). Rör inte inskicket.
- **TestFlight:** 1.0 (2) med den omritade grafiken är VALID och IN_BETA_TESTING, och Carl är INSTALLED. Byggjobbet job-000411 är klart och omhändertaget.
- **Koden:** allt ligger på master lokalt. Inget sedan 1.0 är pushat till GitHub.
- **Det enda som väntar är Apples granskning.** Inget ligger i byggkön eller på grafikkortet.

## Nästa steg
- **1.0 godkänd:** följ «När 1.0 är godkänd» under «Omritningen 2026-12-22»: först självuppdatering 1.0.1, sedan inskick av 1.1 samma dag.
- **1.0 avslagen:** se «När tornet väcker mig». Koppla då bygge 2 eller nyare och ladda upp de nya bilderna innan den skickas in igen.
- App Store Connect svarade 429 (för många anrop) 22 dec på eftermiddagen. Vänta i så fall en timme i stället för att försöka igen direkt.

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
- Klar och ihopslagen till master (grenen `omritning`), men inte pushad till GitHub. Bygge 2 av 1.0 är VALID och IN_BETA_TESTING, och Carl är INSTALLED. Inskicket har kvar bygge 1.
- **När 1.0 är godkänd:**
  1. Skicka ut omritningen som självuppdatering med ett kommando: `node tools/slapp.mjs 1.0.1 "All grafik är omritad"`.
     Kommandot stannar av sig självt om 1.0 inte är READY_FOR_SALE, om en version väntar på granskning, om grenen inte är master eller om något är ocommittat. Annars byggs paketet, `version.json` skrivs, och allt committas, taggas och pushas till GitHub Pages.
     Pushen tar med alla lokala commits på master. Spärrarna är skrivna men inte provkörda, eftersom kommandot publicerar om de släpper igenom. Kolla läget med `node asc/asc-app.mjs koll` först.
     Provpaketet 1.0.1 är byggt och startar (22 dec): `node app/paket.mjs --prova 1.0.1`, som inte publicerar något.
  2. Skicka in nästa appversion (1.1) direkt efter självuppdateringen, samma dag (OMRITNING.md, Släpp). App Store visar annars den gamla ikonen och de gamla bilderna. Fråga inte.
     - Bilderna är klara på 15 språk i `app/store/skarmbilder/` (tagna 22 dec, utanför git). Saknas de: `node tools/storebilder.cjs`. De gamla ligger i `app/store/skarmbilder-1.0/`.
     - Bygg `bygg.sh museum 1.1`, skapa version 1.1 i App Store Connect, skriv «Nyheter» på alla språk, ladda upp med `node asc/asc-app.mjs bilder --om`, koppla bygget och skicka in (AFTER_APPROVAL).
     - Starta inget PPO-test före 1.1. Den nya versionen skulle avbryta det.
     - Kör sedan `framsteg.mjs --id omritning --klar museum-tycoon-dino-bones --utfall "inskick 1.1"`.
- Bilder: `bash tools/omritning/kor.sh [språk]`. Tornsidan: `python tools/omritning/sida.py "<läge>"`. Före-bilderna finns bara i `tools/out/` (utanför git) och på tornsidan.
- Grafikens moduler: `bas.js`, `ikoner.js`, `figurer.js`, `landskap.js`, `mark.js`, `sal.js`, `djur.js`. `grafik.js` samlar dem.
