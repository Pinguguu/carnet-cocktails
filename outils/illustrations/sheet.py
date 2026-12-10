# planche contact des ids donnés
import sys
from PIL import Image, ImageDraw
ids = sys.argv[1].split(","); n = len(ids); cols = min(n, 8); rows = (n + cols - 1) // cols
S = Image.new("RGB", (cols * 200, rows * 230), "white"); d = ImageDraw.Draw(S)
for k, i in enumerate(ids):
    im = Image.open(f"/home/user/carnet-cocktails/images/{i}.webp"); im.thumbnail((200, 210))
    x, y = (k % cols) * 200, (k // cols) * 230; S.paste(im, (x, y)); d.text((x + 5, y + 212), i, fill="black")
S.save(sys.argv[2])
