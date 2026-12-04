"""One-off helper: turn the original gym photos and logo into web-sized WebP files.

Usage (from the repo root):  python scripts/optimise_images.py
Needs Pillow (pip install pillow). Originals live in assets-source/ and are
never shipped; the optimised copies in src/assets/gym/ are what the site uses.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-source"
OUT = ROOT / "src" / "assets" / "gym"
PUBLIC = ROOT / "public"

PHOTOS = {
    "gym-image-1.png": "weights-floor",
    "gym-image-2.png": "studio",
    "gym-image-3.png": "strength-floor",
    "gym-image-4.png": "recovery-room",
}

OUT.mkdir(parents=True, exist_ok=True)
for source, name in PHOTOS.items():
    im = Image.open(SRC / source).convert("RGB")
    for width in (1080, 640):
        h = round(im.height * width / im.width)
        im.resize((width, h), Image.LANCZOS).save(OUT / f"{name}-{width}.webp", "WEBP", quality=80, method=6)
    print(name, im.size)

# The logo file has a wide transparent margin: crop to the badge itself first
logo = Image.open(SRC / "gym-logo.png").convert("RGBA")
left, top, right, bottom = logo.split()[3].getbbox()
side = max(right - left, bottom - top)
cx, cy = (left + right) // 2, (top + bottom) // 2
logo = logo.crop((cx - side // 2, cy - side // 2, cx - side // 2 + side, cy - side // 2 + side))

for size in (96, 192, 384, 512):
    logo.resize((size, size), Image.LANCZOS).save(OUT / f"logo-{size}.webp", "WEBP", quality=92, method=6)
logo.resize((48, 48), Image.LANCZOS).save(PUBLIC / "favicon.png", optimize=True)
logo.resize((48, 48), Image.LANCZOS).save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])

# Home-screen icon: badge on the site's dark background, with a little padding
touch = Image.new("RGBA", (180, 180), (29, 26, 22, 255))
badge = logo.resize((156, 156), Image.LANCZOS)
touch.alpha_composite(badge, (12, 12))
touch.convert("RGB").save(PUBLIC / "apple-touch-icon.png", optimize=True)

# Social preview image (1200x630) cut from the strength floor photo
im = Image.open(SRC / "gym-image-3.png").convert("RGB")
scale = 1200 / im.width
im = im.resize((1200, round(im.height * scale)), Image.LANCZOS)
top = (im.height - 630) // 2
im.crop((0, top, 1200, top + 630)).save(PUBLIC / "og-image.jpg", "JPEG", quality=82, optimize=True)
print("done")
