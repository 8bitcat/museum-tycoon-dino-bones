# Ljud i Museum Tycoon: Dino Bones

Effekterna och musiken är gjorda med vår lokala AI på grafikkortet: **Stable Audio Open 1.0** för effekterna och **ACE-Step v1 3.5B** för musiken. Inget är köpt, stock eller från molnet.

Varje effekt genererades i tre varianter och varje låt i två. Den bästa valdes på mått (ingen tystnad, rätt längd, inga klipp, sömmen i slingan). Effekterna är trimmade, jämnade till ungefär samma ljudstyrka och kodade som mono AAC 96 kbit/s; musiken är stereo AAC 128 kbit/s, klippt där ackorden och takten liknar början och korsövertonad, så att den går att loopa. Inga toppar över -1 dBFS.

`manifest.json` listar filerna (relativa sökvägar).

## Musik (music/)

| Fil | Längd | Prompt |
|---|---|---|
| music/falt.m4a | 61.4 s (slinga) | instrumental, original melody, no vocals, video game soundtrack for a cozy pixel art fossil digging and dinosaur museum tycoon game, high quality, calm adventurous excavation theme on a sunny seaside cliff, warm fingerpicked acoustic guitar melody with bright wooden marimba, soft shaker and light hand percussion, gentle sea breeze, relaxed curiosity and discovery, seamless loop, G major, 96 bpm |
| music/museum.m4a | 62.4 s (slinga) | instrumental, original melody, no vocals, video game soundtrack for a cozy pixel art fossil digging and dinosaur museum tycoon game, high quality, warm wondrous museum hall theme, playful pizzicato strings, twinkling celesta melody, soft nylon string guitar chords, gentle upright bass, cozy amazement looking up at giant dinosaur skeletons, seamless loop, D major, 84 bpm |

## Effekter (sfx/)

| Fil | Längd | Prompt |
|---|---|---|
| sfx/grav.m4a | 0.60 s | A metal shovel digging into soft dry earth, one short scoop of soil and gravel being lifted, crunchy dirt, close up foley, isolated |
| sfx/borste.m4a | 0.90 s | A soft paint brush sweeping fine dust and sand off a stone, light quick dry brushing strokes, gentle swish, close up foley, isolated |
| sfx/klonk.m4a | 0.28 s | A metal shovel hitting a hard rock, one short dull metallic clonk with a little ring, close up foley, isolated |
| sfx/krasch.m4a | 0.53 s | A pickaxe smashing a rock apart, stone cracking and breaking into pieces with small rubble falling, short, close up foley |
| sfx/hacka.m4a | 0.08 s | A pickaxe striking solid rock, one sharp metallic chink and a few tiny stone chips, the rock does not break, close up foley, isolated |
| sfx/spricka.m4a | 0.28 s | An old dry bone cracking, a short brittle snap and crackle, close up foley, isolated |
| sfx/hitta.m4a | 1.30 s | A bright magical discovery sparkle, twinkling glockenspiel and shimmering chimes rising quickly, treasure found, video game, isolated |
| sfx/trasig.m4a | 0.58 s | A wooden tool handle snapping in two with a metal head clattering onto stones, short, close up foley |
| sfx/mynt.m4a | 0.58 s | A single gold coin dropped onto a small pile of coins, bright metallic clink and short jingle, close up foley |
| sfx/kassa.m4a | 1.20 s | An old cash register ringing: a bright bell ding and the drawer sliding open with a pile of coins jingling, close up foley |
| sfx/kop.m4a | 0.90 s | Short happy purchase chime, two bright rising marimba notes with a light coin sparkle, cheerful, video game, isolated |
| sfx/klick.m4a | 0.06 s | A single soft short wooden tap, a fingertip clicking a small wooden button, crisp tiny click, close up, isolated |
| sfx/pussla.m4a | 0.12 s | A small bone piece snapping into place in a wooden display stand, one short satisfying hollow click and a soft knock, close up foley, isolated |
| sfx/vral.m4a | 2.20 s | A huge friendly cartoon dinosaur giving one mighty majestic roar, deep warm powerful rumble that rises and fades, proud and awe-inspiring, not scary, video game creature |
| sfx/oh.m4a | 0.79 s | A delighted museum visitor saying a short soft amazed ooh, one warm happy gasp of wonder, single person, close up |
| sfx/fanfar.m4a | 1.84 s | Short cheerful fanfare jingle, bright trumpet and marimba playing a quick rising happy melody ending on a major chord, new place unlocked, adventure video game |

Skripten ligger i `tools/ljud/` (se `tools/ljud/README.md`).
