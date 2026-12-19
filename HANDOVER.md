# Överlämning – Museum Tycoon: Dino Bones (2026-12-19)

## Läget nu
Inget arbete pågår. Inget väntar på Apple, byggkön eller grafikkortet. Spelet finns inte i App Store Connect än.
Det spelbara provet är klart och väntar på att Carl testar det och säger vad han tycker.

## Klart
- **Grafikprov i båda stilarna:** `prov/` har 4 telefonskärmar i Drömgården- och Pixel Heroes-stilen.
  Jämförelsesidan finns som artefakt: https://claude.ai/artifact/9Hndh24EL4izU21bYhLLqA (commit 3623822)
- **Spelbart prov i Pixel Heroes-stilen** (`spel/`, commit 89002e7 och 80a4a2b). Det har:
  - **Grävplatsen:** spade, pensel och hacka. Pensel och hacka går att uppgradera.
  - **Hackan:** stenblock måste hackas bort, och hackan slits och går sönder.
  - **Museet:** «Pussla in», besökare som betalar entré i kassan och bonusmynt.
  - **Fältbutiken:** laga hackan 25, stålhacka 120, pensel nivå 2 för 60 och nivå 3 för 180, ljudsond 150, spadkorg 20.
  - **Platserna:** den första är fast och lätt. Från plats 2 slumpas de och blir svårare.
  - **Guide** i 10 steg som går vidare när spelaren trycker på rätt sak.
  - **Sparning** i webbläsaren.
  - Spelbar artefakt: https://claude.ai/artifact/P2zRMyjevrBNLYPnEto38d
- Regler, priser och siffror står i `BESLUT.md` under 2026-12-19.

## Bevis
- Genomspelningen körs med `node spel/testa.cjs`. Den använder Playwright med Edge i måtten 390×844 och sparar bilderna i `spel/bilder/`, som git ignorerar.
- Senaste körningen gick igenom hela loopen: guide, käken, fyra ben, museet, kassan (41 mynt), butiken, hackan som går sönder och plats 2.
  Inga fel syntes utom favicon-404.
- 2026-12-19 14:05: ändringen att plats 2 och senare tar 3 saknade delar först (`nyPlats`, `slice(0,3)`) är testad.
  Museet hade käke, revben, hals och ben, och plats 2 gav svans, bäcken och armar plus ett barnfynd. Den hade 12 stenar.
  `node spel/testa.cjs` gick igenom med 2 × 404 (favicon före och efter omladdningen) och inga andra fel.

## Nästa steg (när Carl har testat)
1. Rätta det Carl tycker efter testet. Kör sedan `node spel/testa.cjs` och publicera om artefakten med samma `url`.
2. Ändra spadarnas påfyllning tillbaka till 6 minuter (`SPAD_SEK` i `spel/js/spel.js`, 30 s i provet).
3. Ta beslut om stilen: Drömgården, Pixel Heroes eller båda som val (se BESLUT.md).
4. Bygg vidare mot appen:
   - riktiga ljud och fler besökaranimationer;
   - fler dinosaurier än T-rex och de låsta platserna på kartan;
   - köp i appen;
   - guiden på alla språk;
   - iOS-bygget hemma via xtool (se `~/.claude/rules/appstore.md`).

## Öppna frågor till Carl
- Är första platsen lagom lätt, och går hackan sönder lagom ofta?
- Vilken stil ska spelet ha, eller ska båda finnas som val?
