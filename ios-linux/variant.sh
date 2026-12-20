# Varianten för bygget i WSL (kopierat från heroes-tycoon/ios-linux 2026-12-20, som kom från mobilfabriken).
# Museum Tycoon: Dino Bones har bara en variant.
#   . ios-linux/variant.sh [museum]     sätter VARIANT APPNAMN BUNDLE APPID NAMN SCHEMA
# APPNAMN = SwiftPM-produkten (körbara filen, modulen, ~/xt/<APPNAMN>, ~/xt/ut-<APPNAMN>/<APPNAMN>.ipa).
# APPID = appens Apple ID i App Store Connect.
VARIANT=${1:-museum}
case "$VARIANT" in
  museum) APPNAMN=MuseumTycoon; BUNDLE=io.eightbitcat.museumtycoondinobones; APPID=6849155141; NAMN="Museum Tycoon: Dino Bones"; SCHEMA=museumtycoon ;;
  *) echo "okänd variant «$VARIANT» (museum)" >&2; return 1 2>/dev/null || exit 1 ;;
esac
export VARIANT APPNAMN BUNDLE APPID NAMN SCHEMA
