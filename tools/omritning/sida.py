# Tornsidan med före och efter: python tools/omritning/sida.py [bygge-text]
import os, sys
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); IN = os.path.join(H, '..', 'out', 'omritning')
UT = 'D:/GamesProjects/kontrolltorn/app/rapporter/museum-tycoon-dino-bones-omritning'; os.makedirs(UT + '/b', exist_ok=True)
LAGE = sys.argv[1] if len(sys.argv) > 1 else 'Bygget till TestFlight är på väg.'
DEL = [('falt', 'Utgrävningen', 'Ny himmel, klippor och växter på varje plats. Jorden har lager, stenar och riktiga hål, och fynden ligger i jorden.', [('start', 'Första starten'), ('klippkusten', 'Klippkusten'), ('roda-oknen', 'Röda öknen'), ('trasket', 'Träsket')]),
 ('museum', 'Museet', 'Nya skelett ben för ben, en väggmålning av platsen där skelettet hittades, och nya besökare, Ruth och disken.', [('tom-sal', 'Tom sal'), ('trex-halv', 'T-rex, halvfärdig'), ('trex-salen', 'T-rex-salen'), ('trike-salen', 'Triceratops-salen'), ('stego-halv', 'Stegosaurus, halvfärdig'), ('stego-salen', 'Stegosaurus-salen')]),
 ('butik', 'Karta, butik och utbyggnad', 'Kartan har en bild av varje plats. Korten och ikonerna är nya, och texten får plats på alla 15 språk.', [('karta', 'Kartan'), ('butik-verktyg', 'Butiken: verktyg'), ('butik-skatter', 'Butiken: skatter'), ('bygg-ut', 'Bygg ut')]),
 ('rutor', 'Rutorna', 'Samma ram, skylt och knappar överallt. Alla knappar är minst 44 punkter höga.', [('meny', 'Menyn'), ('dagens-fynd', 'Dagens fynd'), ('startpaket', 'Fältväskan'), ('slut-pa-spadar', 'Slut på spadar'), ('skelett-klart', 'Skelettet är klart'), ('ny-plats', 'Ny plats'), ('notisfragan', 'Notisfrågan'), ('fler-spel', 'Fler spel')]),
 ('ikon', 'Appikonen', 'Samma T-rex-skalle som i spelet. Hemskärmen visar den i det nya bygget. App Store visar den från nästa appversion.', [('ikon', 'Appikonen')])]
def bild(n):
    i = Image.open(f'{IN}/{n}.png').convert('RGB')
    if i.width != i.height: i = i.resize((780, round(i.height * 780 / i.width)), Image.LANCZOS)
    else: i = i.resize((512, 512), Image.LANCZOS)
    i.save(f'{UT}/b/{n}.jpg', quality=88, optimize=True); return i.size
ut, nav, antal = '', '', 0
for id, rubrik, text, sc in DEL:
    nav += f'<a href="#{id}">{rubrik}</a> '; ut += f'<section id="{id}"><h2>{rubrik}</h2><p class="om">{text}</p><div class="gal">'
    for s, namn in sc:
        antal += 1; fig = ''
        for t, tn in (('fore', 'Före'), ('efter', 'Efter')):
            w, h = bild(f'{s}-{t}'); fig += f'<figure><img loading="lazy" width="{w}" height="{h}" src="b/{s}-{t}.jpg" alt="{namn}, {tn.lower()}"><figcaption class="{t}">{tn}</figcaption></figure>'
        ut += f'<div class="ruta"><h3>{namn}</h3><div class="par">{fig}</div></div>'
    ut += '</div></section>'
html = f'''<!doctype html><html lang="sv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Museum Tycoon: Dino Bones – omritningen, före och efter</title>
<style>
body{{margin:0;background:#1c2240;color:#f6ecd2;font:16px/1.5 system-ui,sans-serif}}
header{{background:#2a3568;padding:18px 20px;border-bottom:3px solid #e8a83a}} h1{{margin:0 0 6px;font-size:22px;line-height:1.25}} header p{{margin:0 0 4px;color:#d3d8ee;max-width:70ch}}
nav{{position:sticky;top:0;background:#1c2240f2;padding:4px 12px;overflow-x:auto;white-space:nowrap;z-index:2;border-bottom:1px solid #3a4680}} nav a{{display:inline-block;padding:11px 8px;color:#ffc860;text-decoration:none;font-size:14px}}
main{{max-width:1400px;margin:0 auto;padding:12px}} section{{margin:0 0 32px;scroll-margin-top:52px}} h2{{font-size:20px;margin:12px 0 2px}} .om{{margin:0 0 12px;color:#bcc4e4;max-width:70ch}}
.gal{{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,420px),1fr));gap:14px}} .ruta{{background:#263060;padding:10px;border-radius:8px}} h3{{margin:0 0 6px;font-size:16px}}
.par{{display:grid;grid-template-columns:1fr 1fr;gap:8px}} figure{{margin:0}} img{{width:100%;height:auto;display:block;border-radius:4px}} figcaption{{font-size:13px;color:#bcc4e4;padding-top:3px}} figcaption.efter{{color:#8fd88a;font-weight:600}}
</style></head><body><header><h1>Museum Tycoon: Dino Bones – all grafik är omritad</h1><p>{antal} vyer, före till vänster och efter till höger. Allt är ritat i kod i Pixel Heroes-stilen.</p><p>{LAGE}</p></header><nav>{nav}</nav><main>{ut}</main></body></html>'''
open(UT + '/index.html', 'w', encoding='utf-8', newline='\n').write(html); print(antal, 'vyer')
