"""Blur licence numbers, signatures and QR codes on the certificate images.

Usage: python redact.py <original image dir> <output dir> <boxes.json>
Boxes are [x0, y0, x1, y1] in percent of the image. Each area is pixelated
(so it can't be sharpened back) and then softened so it looks like a blur.
"""
import json
import sys
from pathlib import Path
from PIL import Image, ImageFilter

src, out, boxes = Path(sys.argv[1]), Path(sys.argv[2]), json.loads(Path(sys.argv[3]).read_text())
out.mkdir(parents=True, exist_ok=True)
for f in sorted(src.glob("cert-*.webp")):
    im = Image.open(f).convert("RGB")
    W, H = im.size
    for x0, y0, x1, y1 in boxes.get(f.stem.split("-")[1], []):
        box = (round(x0 * W / 100), round(y0 * H / 100), round(x1 * W / 100), round(y1 * H / 100))
        region = im.crop(box)
        block = 16
        small = region.resize((max(1, region.width // block), max(1, region.height // block)), Image.BILINEAR)
        region = small.resize(region.size, Image.NEAREST).filter(ImageFilter.GaussianBlur(block * 0.6))
        im.paste(region, box)
    im.save(out / f.name, "WEBP", quality=80, method=6)
    print(f.name, len(boxes.get(f.stem.split("-")[1], [])), "areas")
