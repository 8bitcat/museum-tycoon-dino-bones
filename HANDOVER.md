# Överlämning – Museum Tycoon: Dino Bones (2026-12-21 11:25)

## Läget nu
Version 1.0 bygge 1 och sex köp är inskickade till App Review som inskick `75ec6915-0d34-48c9-b76b-356bb32aca70`.
Inskicket och alla delar står som WAITING_FOR_REVIEW. Versionen släpps när den är godkänd (AFTER_APPROVAL).
Inget arbete pågår. Inget väntar i byggkön eller på grafikkortet.
**Det enda som väntar är Apples granskning.**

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
- Carl bör lyssna på musiken i TestFlight-bygget (APPLE-FEL C, status 0-fällan). Koden tål status 0.
- Effekten `hacka` är 0,08 s lång. Gör om den med `tools/ljud` (se README där) om den låter tunn.
- Kompislistan har inget gränssnitt i 1.0 (servern stöder den). Den kan komma i 1.1.
- Självuppdateringen saknar `app/paket.mjs`. Kopiera den från heroes-tycoon när det första OTA-paketet behövs.

## Bevis
- Genomspelning: `node spel/testa.cjs [--lang de]` gav inga konsolfel på sv och de.
- Skärmbilderna: `node tools/storebilder.cjs`. App Store-texterna: `app/appstore*.md`. Köpen: `asc/asc-iap.mjs` och `app/iap-*.json`.
- Besluten står i BESLUT.md under 2026-12-21.
