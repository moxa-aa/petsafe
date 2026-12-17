"""QR-код на сайт с иконкой PetSafe в центре.
Запуск: tools/.venv/bin/python tools/make_qr.py
"""
from pathlib import Path

import qrcode
from PIL import Image, ImageDraw, ImageFont
from qrcode.image.styledpil import StyledPilImage
from qrcode.image.styles.colormasks import SolidFillColorMask
from qrcode.image.styles.moduledrawers.pil import RoundedModuleDrawer

URL = "https://moxa-aa.github.io/petsafe/"
ROOT = Path(__file__).resolve().parent.parent
ICON = ROOT / "app" / "public" / "img" / "app-icon.webp"

qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_H, box_size=40, border=2)
qr.add_data(URL)
qr.make(fit=True)
img = qr.make_image(
    image_factory=StyledPilImage,
    module_drawer=RoundedModuleDrawer(),
    color_mask=SolidFillColorMask(back_color=(255, 255, 255), front_color=(20, 20, 20)),
).convert("RGBA")

# иконка в центре на белой подложке (уровень коррекции H выдерживает ~30% перекрытия)
side = img.size[0]
icon_side = int(side * 0.22)
pad = int(icon_side * 0.12)
icon = Image.open(ICON).convert("RGBA").resize((icon_side, icon_side), Image.LANCZOS)
plate = Image.new("RGBA", (icon_side + pad * 2, icon_side + pad * 2), (0, 0, 0, 0))
ImageDraw.Draw(plate).rounded_rectangle([0, 0, *plate.size], radius=int(plate.size[0] * 0.28), fill="white")
plate.alpha_composite(icon, (pad, pad))
pos = ((side - plate.size[0]) // 2,) * 2
img.alpha_composite(plate, pos)

# 1) чистый QR для сайта
small = img.resize((480, 480), Image.LANCZOS)
small.save(ROOT / "app" / "public" / "img" / "qr.webp", "WEBP", quality=95)

# 2) карточка для печати/слайда: QR + подпись
W, H = side + 240, side + 520
card = Image.new("RGB", (W, H), "white")
draw = ImageDraw.Draw(card)
draw.rounded_rectangle([40, 40, W - 40, H - 40], radius=120, fill="#a7d8f2")
draw.rounded_rectangle([80, 80, W - 80, 80 + side + 80], radius=90, fill="white")
card.paste(img.convert("RGB"), (120, 120))
f_big = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 120)
f_small = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 66)
y = 80 + side + 80 + 70
for text, font, fill in [("PetSafe", f_big, "#141414"), ("moxa-aa.github.io/petsafe", f_small, "#2b4a5e")]:
    w = draw.textlength(text, font=font)
    draw.text(((W - w) / 2, y), text, font=font, fill=fill)
    y += 150
card.save(ROOT / "qr-petsafe.png", optimize=True)
img.convert("RGB").save(ROOT / "qr-petsafe-only.png", optimize=True)
print("ok", side, "→", ROOT / "qr-petsafe.png")
