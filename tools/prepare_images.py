"""
Берёт картинки из ~/Desktop/PetSafe/assets-raw, убирает белый фон,
обрезает пустые края, делает квадрат и кладёт в app/public/img.

Запуск:  ~/Desktop/PetSafe/tools/.venv/bin/python ~/Desktop/PetSafe/tools/prepare_images.py
Можно указать конкретные файлы:  ... prepare_images.py icon-heart pet-cat-hero
"""
import sys
from pathlib import Path

from PIL import Image
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "assets-raw"
OUT = ROOT / "app" / "public" / "img"

KNOWN = {
    # имя: (размер стороны, отступ в долях)
    **{n: (1024, 0.02) for n in [
        "pet-cat-avatar", "pet-dog-avatar", "pet-cat-hero", "pet-dog-hero", "pets-duo",
        "pet-cat-sitting", "pet-dog-sitting", "pet-cat-sleeping", "collar-product", "collar-module",
    ]},
    **{f"icon-{n}": (512, 0.04) for n in [
        "heart", "thermometer", "location", "activity", "sleep", "battery", "shield", "status-ok",
        "warning", "sos", "bell", "vet", "calendar", "signal", "sound", "search", "home",
    ]},
    "app-icon": (512, 0.0),
}

# аватары кадрируются по голове: оставляем верх
AVATARS = {"pet-cat-avatar", "pet-dog-avatar"}


def process(src: Path, session) -> None:
    name = src.stem.lower().strip()
    if name not in KNOWN:
        print(f"  ⚠ пропускаю {src.name}: такого имени нет в списке PROMPTS.md")
        return
    size, pad = KNOWN[name]
    img = Image.open(src).convert("RGBA")
    cut = remove(img, session=session, post_process_mask=True)
    bbox = cut.getbbox()
    if bbox:
        cut = cut.crop(bbox)
    w, h = cut.size
    side = int(max(w, h) * (1 + pad * 2))
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    # аватар прижимаем к низу (плечи у края круга), остальное по центру
    y = side - h if name in AVATARS else (side - h) // 2
    canvas.paste(cut, ((side - w) // 2, y), cut)
    canvas = canvas.resize((size, size), Image.LANCZOS)
    OUT.mkdir(parents=True, exist_ok=True)
    dst = OUT / f"{name}.png"
    canvas.save(dst, optimize=True)
    print(f"  ✓ {src.name} → app/public/img/{dst.name} ({dst.stat().st_size // 1024} КБ)")


def main() -> None:
    only = {a.lower() for a in sys.argv[1:]}
    files = sorted(p for p in RAW.iterdir() if p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"})
    if only:
        files = [p for p in files if p.stem.lower() in only]
    if not files:
        print(f"В {RAW} нет картинок.")
        return
    print(f"Обрабатываю {len(files)} файл(ов)… (первый запуск скачает модель, ~170 МБ)")
    session = new_session("isnet-general-use")
    for f in files:
        try:
            process(f, session)
        except Exception as e:  # noqa: BLE001
            print(f"  ✗ {f.name}: {e}")
    missing = [n for n in KNOWN if not (OUT / f"{n}.png").exists()]
    if missing:
        print(f"\nЕщё нет ({len(missing)}): " + ", ".join(missing))
    else:
        print("\nВсе картинки на месте 🎉")


if __name__ == "__main__":
    main()
