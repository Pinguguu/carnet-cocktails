# usage: prep.py in.png out.webp  — rogne le blanc, recentre sur fond blanc 800x840
import sys
from PIL import Image, ImageChops
src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
bg = Image.new("RGB", im.size, (255, 255, 255))
diff = ImageChops.difference(im, bg).convert("L").point(lambda v: 255 if v > 18 else 0)
box = diff.getbbox() or (0, 0, *im.size)
im = im.crop(box)
W, H, m = 800, 840, 0.07
s = min(W * (1 - 2 * m) / im.width, H * (1 - 2 * m) / im.height)
im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
out = Image.new("RGB", (W, H), (255, 255, 255))
out.paste(im, ((W - im.width) // 2, (H - im.height) // 2))
out.save(dst, "WEBP", quality=80, method=6)
print(dst, out.size)
