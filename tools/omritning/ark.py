# Kontaktark: python tools/omritning/ark.py <ut.png> <höjd> <bild> <bild> …
import sys
from PIL import Image
ut, h, fs = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
im = [Image.open(f).convert('RGB') for f in fs]; im = [i.resize((round(i.width*h/i.height), h), Image.LANCZOS) for i in im]
A = Image.new('RGB', (sum(i.width+8 for i in im), h), (90,90,90)); x = 0
for i in im: A.paste(i, (x, 0)); x += i.width+8
A.save(ut)
