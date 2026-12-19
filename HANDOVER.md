# Överlämning – Museum Tycoon: Dino Bones (2026-12-19 14:10)

## Läget nu
Inget arbete pågår. Apple, byggkön och grafikkortet har inget jobb för spelet.
Spelet finns inte i App Store Connect än, utom det reserverade namnet (Apple ID 6849155141, bundle-id
io.eightbitcat.museumtycoondinobones).
Det spelbara provet är klart och testat och väntar på att Carl testar det och säger vad han tycker.
Det går inte att skicka in något förrän iOS-appen finns.

## Klart
- **Grafikprov i båda stilarna:** `prov/` har 4 telefonskärmar i Drömgården- och Pixel Heroes-stilen.
  Jämförelsesidan finns som artefakt: https://claude.ai/artifact/9Hndh24EL4izU21bYhLLqA (commit 3623822)
- **Spelbart prov i Pixel Heroes-stilen** (`spel/`, commit 89002e7 och 80a4a2b). Det har:
  - **Grävplatsen:** spade, pensel och hacka. Pensel och hacka går att uppgradera.
  - **Hackan:** stenblock måste hackas bort, och hackan slits och går sönder.
  - **Museet:** «Pussla in», besökare som betalar entré i kassan och bonusmynt.
  - **Fältbutiken:** laga hackan 25, stålhacka 120, pensel nivå 2 för 60 och nivå 3 för 180, ljudsond 150, spadkorg 20.
  - **Platserna:** den första är fast och lätt. Från plats 2 slumpas de och blir svårare, och de ger 3 skelettdelar
    som saknas i museet först.
  - **Guide** i 10 steg som går vidare när spelaren trycker på rätt sak.
  - **Sparning** i webbläsaren.
  - Spelbar artefakt: https://claude.ai/artifact/P2zRMyjevrBNLYPnEto38d
- Regler, priser och siffror står i `BESLUT.md` under 2026-12-19.

## Väntar
- **På Carl:** att han testar provet och svarar på frågorna nedan.
- Inget väntar på Apple, byggkön eller grafikkortet.

## Bevis
- Genomspelningen körs med `node spel/testa.cjs`. Den använder Playwright med Edge i måtten 390×844 och sparar bilderna i
  `spel/bilder/`, som git ignorerar.
- Körningen 2026-12-19 14:05 gick igenom hela loopen: guide, käken, fyra ben, museet, kassan (41 mynt), butiken, hackan som
  går sönder och plats 2.
  - Plats 2 gav svans, bäcken och armar, som saknades i museet, plus ett barnfynd. Den hade 12 stenar.
  - De enda felen var 2 × 404 på favicon, före och efter omladdningen. Commit a5ed716.

## Nästa steg (när Carl har testat)
1. Rätta det Carl tycker efter testet. Kör sedan `node spel/testa.cjs` och publicera om artefakten med samma `url`.
2. Ändra spadarnas påfyllning tillbaka till 6 minuter (`SPAD_SEK` i `spel/js/spel.js`, 30 s i provet).
3. Stilen: Carl sa «gör både och» (BESLUT.md 2026-12-18). Tolkningen är att båda stilarna ska finnas som val i inställningarna.
4. Bygg vidare mot appen:
   - riktiga ljud och fler besökaranimationer;
   - fler dinosaurier än T-rex och de låsta platserna på kartan;
   - de sex köpen i appen (KONCEPT.md);
   - guiden på alla språk;
   - iOS-bygget hemma via xtool, sedan TestFlight (Carls inbjudan) och inskick (se `~/.claude/rules/appstore.md`).

## Öppna frågor till Carl
- Är första platsen lagom lätt, och går hackan sönder lagom ofta?
- Stämmer tolkningen av «gör både och», alltså båda stilarna som val i inställningarna?
