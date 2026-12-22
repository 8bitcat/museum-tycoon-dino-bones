#!/bin/bash
# alla efterbilder och kontaktark: bash tools/omritning/kor.sh [sv|de]
cd "$(dirname "$0")/../out/omritning"; L=${1:-sv}; S=""; [ "$L" != sv ] && S="-$L"
node ../../omritning/scener.cjs efter alla $L
A="python ../../omritning/ark.py"; e(){ for n in "$@"; do echo "$n-efter$S.png"; done; }
[ -n "$S" ] && { $A b1$S.png 1200 $(e karta butik-verktyg butik-skatter bygg-ut); $A b2$S.png 1200 $(e startpaket ny-plats notisfragan skelett-klart start); exit; }
$A a1.png 1200 $(e start klippkusten roda-oknen trasket) & $A a2.png 1200 $(e trex-salen trike-salen stego-salen stego-halv) &
$A a3.png 1200 $(e karta butik-verktyg butik-skatter bygg-ut) & $A a4.png 1200 $(e meny fler-spel dagens-fynd startpaket) & $A a5.png 1200 $(e slut-pa-spadar skelett-klart ny-plats notisfragan) & wait
