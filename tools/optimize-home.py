"""Turns tools/.shots/home/*.png into public/home/*.webp (transparent corners kept). Needs Pillow."""
import glob
import os

from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "public", "home")
os.makedirs(OUT, exist_ok=True)
for f in sorted(glob.glob(os.path.join(ROOT, "tools", ".shots", "home", "*.png"))):
    name = os.path.splitext(os.path.basename(f))[0]
    im = Image.open(f).convert("RGBA")
    width = 640 if "-phone-" in name else 1500
    im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    path = os.path.join(OUT, name + ".webp")
    im.save(path, "WEBP", quality=80, method=6)
    print(name, im.size, os.path.getsize(path) // 1024, "KB")
