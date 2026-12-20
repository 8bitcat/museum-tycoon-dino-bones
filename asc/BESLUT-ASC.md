# Museum Tycoon: Dino Bones – beslut i App Store Connect (ASC-agenten)

- 2026-12-20 Appen fanns redan (reserverat namn): «Museum Tycoon: Dino Bones», Apple ID **6849155141**, bundle io.eightbitcat.museumtycoondinobones, SKU museumtycoondinobones, primärspråk en-US, version 1.0. Ingen ny app skapad. App-id:t kontrollerat mot bundle-id:t med `GET /v1/apps?filter[bundleId]=…` (APPLE-FEL.md: kopierade verktyg pekar på fel app); asc/, ios-linux/asc-xtool.mjs och ios-linux/variant.sh har 6849155141.
- 2026-12-20 App ID (W22PMUGFUS): PUSH_NOTIFICATIONS påslagen (så att aps-environment inte ger ITMS-90163), IN_APP_PURCHASE fanns. Inget Game Center.
- 2026-12-20 Apple-sessionen var giltig (`apple-webb.rb koll` → SESSION_OK), så `apple-inloggning.ps1` behövde inte köras.
- 2026-12-20 DSA: `apple-webb.rb dsa` → traderAppOverride = false, så att appen syns i EU.
- 2026-12-20 App Privacy publicerad (7 rader, inget kopplat till identiteten, ingen spårning): GAMEPLAY_CONTENT + USER_ID (appens funktion; kompiskoden mot museum.8bitcat.io), DEVICE_ID (appens funktion: pushkoden; Analytics: stats8), PRODUCT_INTERACTION, OTHER_DIAGNOSTIC_DATA och PURCHASE_HISTORY (Analytics, stats8 format 2 via stats-server/tools/privacy-statistik.rb lagg-till). asc/apple-privacy.rb har samma sju rader.
- 2026-12-20 Kategori Spel → Simulering + Avslappnat (GAMES_SIMULATION, GAMES_CASUAL). Innehållsrättigheter: inget tredjepartsinnehåll.
- 2026-12-20 Åldersgränsen: alla 26 fält satta uttryckligen till NONE/false (inget våld, ingen skräck, inga slumplådor, ingen chatt, ingen reklam) → 4+. Dinosaurie-sökorden har många barnspel (KONCEPT.md G7).
- 2026-12-20 Gratis (basland Sverige), 174 länder, Kina (CHN) otillgänglig (`available:false`, CANNOT_SELL), nya länder automatiskt. Sverige: AVAILABLE_FOR_SALE_UNRELEASED_APP.
- 2026-12-20 Version 1.0: releaseType AFTER_APPROVAL, copyright «2026 8bitcat». Integritets-URL (en-US) https://8bitcat.github.io/museum-tycoon-dino-bones/spel/privacy.html; support-URL för texterna: …/spel/support.html (båda svarar 200 på GitHub Pages, repot 8bitcat/museum-tycoon-dino-bones, Pages från master /).
- 2026-12-20 TestFlight: intern grupp «Intern» (alla byggen) med Carl (bara ACCOUNT_HOLDER). Inbjudan kunde inte skickas än (409 NO_INSTALLABLE_BUILDS): kör `node asc/asc-testflight.mjs` igen när första bygget är VALID.
- 2026-12-20 Inte gjort (enligt uppdraget): texter, undertitel, nyckelord, skärmbilder, köp (asc/asc-iap.mjs har tom PRODUKTER), granskningsnoter. `node asc/asc-app.mjs grund` kör allt ovan igen utan texter.
