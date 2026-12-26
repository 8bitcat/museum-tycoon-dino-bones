# Beslut – Museum Tycoon: Dino Bones

- 2026-12-18: Grafikprov i båda sparade stilarna (`prov/`, öppnas med `node prov/ta-bilder.cjs` som tar bilderna i `prov/bilder/`).
  Drömgården: 1 bildpunkt = 2×2, kit.js + figur.js från Farm Dreams (Ruth = halmhatt, dunväst, silverknut, glasögon).
  Pixel Heroes: logisk skärm 234×506 (som Pixel Heroes på iPhone, skala 5 på 3×-skärm), form.js + font.js.
  Skärmar: grävplatsen (Klippkusten, lager 2) och museet med T-rexen där saknade ben syns som skugga. Carl väljer stil.
- 2026-12-18: Carl: «gör både och». Tolkning: spelet behåller båda stilarna (t.ex. stilval i inställningarna), all grafik ritas
  i båda och stilarna blandas aldrig på samma skärm. Jämförelsesidan `prov/artefakt.html` finns som privat artefakt
  https://claude.ai/artifact/9Hndh24EL4izU21bYhLLqA. Carl kan rätta tolkningen.
- 2026-12-19: Carl: spelbart prov i Pixel Heroes-stilen (`spel/`). Loopen: gräv på Klippkusten (spade tar jord, pensel tar
  lagret närmast benet utan att spräcka, hacka krossar sten och slits/går sönder) → åk hem och pussla in benen → besökarna
  betalar entré i kassan → köp i Fältbutiken vid tältet (laga hackan 25, stålhacka 120, pensel nivå 2/3 60/180, ljudsond 150,
  spadkorg 20). Plats 1 är bestämd och lätt (4 ben, glitter syns direkt, stenar går sönder på ett slag, penseln 2 drag).
  Plats 2+ slumpas med djupare lager och hårdare sten. Spadarna fylls på var 30:e sekund i provet (6 min i spelet).
  Guiden pekar på riktiga knappar och går vidare först när spelaren trycker. Testas med `node spel/testa.cjs`.
  Spelbar artefakt (privat): https://claude.ai/artifact/P2zRMyjevrBNLYPnEto38d (källa `spel/artefakt.html`).
- 2026-12-20: Väckt utan svar från Carl på provet → rekommenderat val: bygg 1.0 och skicka in. **En stil: Pixel Heroes-stilen**
  (provet var redan i den, och App Store-läget kräver en enda pixelstil utan blandning). «Gör både och» blir alltså inte ett
  stilval i inställningarna; Drömgården-provet ligger kvar i `prov/` som referens.
- 2026-12-20: Innehåll i 1.0: tre platser och djur (Klippkusten/T. rex, Röda öknen/Triceratops 6★, Träsket/Stegosaurus 12★),
  Glaciären och Vulkanön syns låsta som «kommande uppdatering». Varje djur 8 delar, skelett och fynd ritade i kod (`djur.js`).
  Spadar: 40 st, en ny var 4:e minut (konceptet sa 6 min; kortare för att «första veckan ska ge gott om tag»), +8 när en
  grop är tömd. Guiden har 6 steg (tidigare 10). Myntsänkor: Bygg ut museet (skyltar, kassa, guide, souvenirbutik).
  Dagens fynd (7-dagarscykel, förlåtande svit: en missad dag bryter inte). Köpen i appen (priserna från konceptets butik):
  Fältväska 12 kr (startpaket, från session 3 efter 4 ben, 72 h), Spadkorg ×60 29 kr, Dubbla spadar 49 kr (engång),
  Myntkista 79 kr, Expeditionskista 119 kr (Bäst värde), Hela Bonevale 249 kr (engång, Allt). Ljudsonden och Glaciärsalen
  ur konceptet blev inte köp: sonden finns för mynt, och Glaciären kommer först i en uppdatering.
- 2026-12-20: Likhetskoll (4.3) mot alla tycoon-spel, Pixel Heroes och Dino Zoo: högst 22 % (Pixel Heroes, gemensamt
  typsnitt och form.js), under gränsen 30 %.

## 2026-12-21 – 1.0 till App Store (rekommenderade val, utan att fråga)
- Bygge 1 (1.0) byggt hemma med xtool och VALID. Inskickskollen gav 0 fel. Carl är INSTALLED i TestFlight.
- Likhetskollen på slutkoden: högst 21 % (mot pixel-heroes, utan hjälpfiler). Gränsen är 30 %.
- Köpen ligger i ASC med dollarpriserna från spelets butik: 0,99 / 2,99 / 4,99 / 7,99 / 11,99 / 24,99. De följer med 1.0 i samma inskick.
- Namnet är «Museum Tycoon: Dino Bones» på alla språk, eftersom museum, tycoon, dino och bones är ord folk söker på. Undertiteln är översatt per språk.
- Kompislistan får inget gränssnitt i 1.0. Servern används för kom tillbaka-push efter 3, 7 och 14 dagar, och då stängs de lokala 3- och 7-dagarsnotiserna av.
- Myntvaran i Fältbutiken heter «Spadknippe» på svenska, så att den inte förväxlas med köpet «Spadkorg».

## 2026-12-22 – Omritningen (Carls uppdrag, OMRITNING.md, Opus 5.6)
- All grafik är omritad i kod i Pixel Heroes-stilen: platserna, gropen, museet, skeletten, figurerna, ikonerna, rutorna, appikonen och startbilden.
- Före och efter (23 vyer): https://kingensdator.taildec823.ts.net/rapport/museum-tycoon-dino-bones-omritning/
- 1.0 väntade på granskning. Omritningen går därför som bygge 2 av 1.0 till TestFlight. Inskicket har kvar bygge 1.
- Knapparna är minst 44 punkter höga. Butikskorten får tätare rader på språk med lång text (nederländska och tyska).
- Likhetskollen: högst 19 % (pixel-heroes), gränsen är 30 %. Kör den mot `museum-tycoon-dino-bones/spel`. Mot rotmappen läser den 0 filer och svarar «ok».
- 23 dec: AI-ljudet stängdes av i 1.0.1 och 1.1 tills Carl har godkänt det. Det gick ut i 1.0 (bygge 1) utan nedskrivet godkännande.
- Nya App Store-bilder och ny appikon skickas in som 1.1 direkt när 1.0 är godkänd (tillägget i OMRITNING.md 22 dec). 1.0 låg kvar i granskning, så inget skickades in den 22 dec.

## 2026-12-23 – Balansrundan: Glaciären och Vulkanön (grenen `balans`, tänkt som 1.2.0)
- Innehållet tog slut dag 1–2. Nu finns två nya platser, fyra nya djur (mammut, sabeltand, ankylosaurus, spinosaurus), femton småfynd med en samling i montern, titanhacka och djupsond. Allt är ritat i kod i Pixel Heroes-stilen.
- Alla siffror för tempot ligger i `spel/js/balans.js`. En ny plats eller ett nytt djur kräver stjärnor och en expedition som köps med mynt en gång.
- Djupet är det som styr takten: ett nytt ben per grop från Röda öknen, och fynden ligger 6 (Träsket), 9 (Glaciären) och 14 lager ner (Vulkanön). Ljudsonden visar var de finns.
- Spadknippet kostar 20 mynt för de fem första varje dag, sedan sex gånger mer för varje. Förut kostade det alltid 20 mynt, och då räckte allt innehåll bara en dag.
- Utbyggnaden fortsätter efter de gamla sista nivåerna. De gamla nivåernas priser är oförändrade.
- Myntkista, Expeditionskista och Hela Bonevale ger minst 6 000, 10 000 och 20 000 mynt som förut, och 20, 30 eller 60 minuters inkomst när det är mer. Priserna är orörda.
- Spadkorgen visas av sig själv högst en gång per pass. Guidens penseldrag på första platsen är ett i stället för två.
## 2026-12-23 – 1.0.1 och 1.1 (Carl: «du kan skicka in alla som har rittats klar»)
- 1.0.1 som självuppdatering kl. 09:01 och 1.1 (3) inskickad kl. 14:23. Namnet behålls (står inte i NAMNVAL.md), inga priser ändrade, Kina avstängt (174 länder).
- Spelversionen i 1.1 är 1.1.0, så att självuppdateringen 1.0.1 inte ersätter den.
- Kontrollerat: inskickskoll 0 fel, likhetskoll högst 19 %, spelproven på sv och de utan fel, 0 ljudfiler i paketet och i ipa:n. Spelet använder inte Pixelify Sans.
- 2026-12-26: Apprapport klar på version 1.2.1, med alla sex flikar och 30 förslag:
  https://kingensdator.taildec823.ts.net/rapport/museum-tycoon-dino-bones/ (verktygen ligger i
  `kontrolltorn/app/rapporter/_verktyg/museum/`). Balansen: I BALANS, 16 av 20 mål klaras och 4 är inte aktuella.
  Alla förslag byggs när tornet skickar listan, utom musik och ljud (p7) som väntar på Carls ja. Förslag som ändrar
  ekonomin (s1, s2, s3, p1, p2) mäts om före släpp.

## 2026-12-26 – 1.3.0: apprapportens första del (u1–u9, m1–m2, a1–a6, p1–p4)
- UX: spelet fyller hela skärmen på alla telefoner, knapparna sitter lågt, nästa mål syns alltid, butiken svarar på varje tryck och säger hur många mynt som saknas, språket går att välja, rutan «Välkommen tillbaka» visar vad kassan har samlat.
- Spelmoment: guiden räknar benen («1 av 4 ben») och pekar med en hand. T-rexens firande och nästa plats ligger i samma ruta. En påbörjad grop kastas aldrig utan fråga.
- Animationer: Ruth går till rutan och gräver, jeepen kör mellan gropen och museet, ben går i bitar, hackan bryts, det man bygger syns i salen, salarna glider.
- Köp: Fältväskan visas efter första hela skelettet, Dubbla spadar andra passet spadarna tar slut. Fortfarande högst ett erbjudande per pass. Inga priser är ändrade.
- Rättat: spelet slutade rita om första bildrutan fick negativ tid (långsam telefon).
- Mätt med balansagenten före släppet: 16 av 20 mål klaras, 4 är inte aktuella, 6 av 6 gränser. Allt upplåst dag 23 (målet är tidigast dag 21), något nytt 14 av 14 dagar, köparen kommer fram högst 1,4 gånger fortare.
- Provat: spelprovet på sv och de utan fel, bilder i 390×844, SE, mini och Pro Max. Köpskyddet är version 3 från kopkollen.

## 2026-12-26 – 1.4.0: dagens uppdrag, helgens utställning och guldskyltar (s1, s2, s3)
- Kalendern uppe till höger öppnar «I dag». Tre uppdrag om dagen ger 10 spadar och en bit till en affisch: fem affischer med sex bitar var. Gårdagens lön hämtas av sig själv om man glömde den.
- Helgens utställning: besökarna ger en ledtråd, rätt djur eller småfynd ger 25 % mer entré till söndag kväll och en stämpel. Fyra stämplar ger 25 spadar. En missad helg kostar ingenting, och fel svar kostar ingenting.
- Guldskylt för ett helt skelett utan sprickor, 10 spadar en gång per djur. Spruckna ben kan grävas fram igen och byts ut. De syns i benraden och på knappen «Gräv: 2 spruckna».
- Mätt före släppet, adaptern hämtar nu uppdragen och ställer ut: I BALANS, 16 av 20 mål klaras och 4 är inte aktuella. Allt upplåst dag 21 (målet är tidigast dag 21, alltså utan marginal), något nytt 14 av 14 dagar. Lägg inte på fler gratis spadar utan ny mätning.
- Servern (museum.8bitcat.io) har fått vännernas museer och gåvor, 102 kontroller godkända. Skärmen i spelet kommer i nästa version.

## 2026-12-26 – 1.5.0: vännernas museer och småfynd i gåva (s4)
- Menyn → «Vänner», eller knappen till vänster i museet. Man delar en sexsiffrig kod, tittar in i vännens salar och ger bort ett småfynd man har två av. Tre gåvor om dagen. Mottagaren får det när spelet öppnas.
- Smeknamnet slumpas ur en färdig lista och går att byta där. Ingen fri text skickas. Integritetssidan nämner nu salarna och gåvorna.
- Mätt före släppet: I BALANS, 16 av 20 mål klaras, 4 är inte aktuella. Allt upplåst dag 21, något nytt 14 av 14 dagar. Gåvorna är inte med i mätningen, de kräver en vän.
- Provat: två spelare mot riktiga servern på sv, fi och ms, och spelprovet på sv och de utan fel.

## 2026-12-26 – 1.6.0: Havsbotten, Molntopparna, Museiparken och Game Center (s5, s6)
- Två nya grävplatser med två skelett var: Plesiosaurus och Mosasaurus på Havsbotten, Pteranodon och Quetzalcoatlus på Molntopparna. Sex nya småfynd. Kartan och samlingen har två blad.
- Museiparken i «Bygg ut»: fontän, dinorutschkana, kafé, växthus, tåg och ballong. Varje sak ger 10 % fler besökare.
- Balansplan för 30 dagar: Havsbotten vid 57 stjärnor och 60 M, Mosasaurus 63 och 330 M, Molntopparna 70 och 600 M, Quetzalcoatlus 78 och 850 M. Parken 120, 170, 230, 320, 420 och 540 M.
- Första priserna (900 M, 2,4 och 3,1 miljarder, parken upp till 2,8 miljarder) gav elva dagar utan nytt skelett i fullmätningen. De sänktes före släppet. Inget pris på riktiga köp är ändrat.
- Mätt före släppet, 40 dagar i stället för 24 eftersom spelet räcker längre: I BALANS, 16 av 20 mål klaras och 4 är inte aktuella. Allt upplåst dag 37, något nytt 14 av 14 dagar, köparen kommer fram högst 1,2 gånger fortare. Efter dag 21 kommer något nytt varje eller varannan dag.
- Game Center: topplista för stjärnor och 15 prestationer (elva skelett, alla platser, samlingen, guldskyltarna, parken). Raden i menyn syns bara i appar som har pluginen, alltså från App Store-versionen 1.6. Den som redan har kommit långt får sina prestationer i efterhand.
- App Store-versionen heter 1.6 så att den följer spelets nummer. Nya skärmbilder (åtta), ny beskrivning och Nytt i versionen på 15 språk. NAMNVAL.md har ingen rad för appen, så namnet är kvar.
- Händelsen i App Store (p5) handlar om Havsbotten i stället för Glaciären. Apple avvisar händelser om innehåll som redan fanns, och Glaciären kom i 1.2.
- Ikontestet (p6): T-rexens skalle nära och T-rexen halvt framgrävd, mot dagens ikon. Ikonerna följer med i 1.6, så testet kan skapas först när 1.6 är ute.

- 2026-12-26 App Store 1.6 (bygge 4) och händelsen om Havsbotten är inskickade till Apple. Rekommenderade val: händelsen handlar om Havsbotten i stället för Glaciären (nyast), namnet behålls (ingen rad i NAMNVAL.md). Musik och ljud (p7) är fortfarande avstängda och väntar på Carls ja.
- 2026-12-26 05:44 Tornet väckte för s6, p5, p6 och p7. Kontrollerat: 1.6 och händelsen står som WAITING_FOR_REVIEW, ikontestet kräver att 1.6 är ute. p7 är satt som väntande i tornet, eftersom ljudet kräver Carls ja.
